import {archive,seal,open} from './amboss-codec.mjs'
const enc=new TextEncoder(),dec=new TextDecoder(),release='r18'
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
function encode(b){let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)}
export function questionText(part){
 const labels=new Set(part.pics.map(p=>p.caption?.trim()).filter(Boolean))
 return part.text.split('\n').filter(line=>!labels.has(line.trim())&&line.trim()!=='Contains overlay').join('\n').trim()
}
export async function connect(base,uid,check){
 const root=base.root.child('amboss/r18')
 const raw=decode((await root.child('active').get()).val()||'')
 if(!check()||raw.length!==32)throw Error('Inactive')
 const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt'])
 const master=await crypto.subtle.importKey('raw',raw,'HKDF',false,['deriveKey'])
 raw.fill(0)
 const privateKey=await crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:enc.encode('jj-notes-r18'),info:enc.encode(uid)},master,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 const progress=root.child('progress/'+uid)
 return {key,privateKey,store:{
 async read(path){
 if(!check())throw Error()
 if(path==='ambossNotes/'+uid+'/sessions/current'){
 const row=(await progress.get()).val()
 return row?{iv:decode(row.iv),ciphertext:decode(row.ciphertext),rev:row.rev}:null
 }
 if(!/^ambossStage[/]r18[/](questions|media|manifest)[/][a-z0-9-]+$/.test(path))throw Error()
 const data=decode((await root.child('parts/'+path.split('/').slice(2).join('_')).get()).val())
 return {iv:data.slice(0,12),ciphertext:data.slice(12)}
 },
 async save(path,d,rev){
 if(!check()||path!=='ambossNotes/'+uid+'/sessions/current')throw Error()
 const row={iv:encode(d.iv),ciphertext:encode(d.ciphertext),rev:rev+1}
 // A one-shot get() releases its cached value before transaction() runs.
 // Retain this account's snapshot through the CAS or returning users see
 // a null local row, abort on revision mismatch, and cannot start a test.
 let listener,timer
 try{
  await new Promise((resolve,reject)=>{
   listener=()=>resolve()
   timer=setTimeout(()=>reject(Error('Offline')),20000)
   progress.on('value',listener,reject)
  })
  clearTimeout(timer)
  if(!check())throw Error('Expired')
  const res=await progress.transaction(old=>{
   if(!check()||(old===null?0:old.rev)!==rev)return
   return row
  },undefined,false)
  if(!res.committed)throw Error('Conflict')
 }finally{
  clearTimeout(timer)
  if(listener)progress.off('value',listener)
 }
 }
 }}
}

function richPart(parent,p,{el,mark=false,placedFigure=null}={}){
 const labels=new Set((p.pics||[]).map(pic=>pic.caption?.trim()).filter(Boolean))
 const text=(p.text||'').split('\n').filter(line=>line.trim()!=='Contains overlay'&&!labels.has(line.trim())).join('\n')
 const ranges=[]
 if(mark){
  let cursor=0
  for(const phrase of p.marks||[]){
   if(!phrase)continue
   let start=text.indexOf(phrase,cursor)
   if(start<0)start=text.indexOf(phrase)
   if(start<0)continue
   cursor=start+phrase.length
   ranges.push([start,cursor])
  }
  ranges.sort((a,b)=>a[0]-b[0]||b[1]-a[1])
 }
 function write(target,value,start){
  let at=0
  if(start>=0)for(const [left,right] of ranges){
   const from=Math.max(at,left-start),to=Math.min(value.length,right-start)
   if(to<=from)continue
   if(from>at)target.append(value.slice(at,from))
   el(target,'mark',value.slice(from,to))
   at=to
  }
  if(at<value.length)target.append(value.slice(at))
 }
 function paragraph(start,end){
  if(text[start]==='\n')start++
  if(text[end-1]==='\n')end--
  if(end>start)write(el(parent,'p','','text'),text.slice(start,end),start)
 }
 // Tables in the capture also occur verbatim as TSV in the stem.
 let pos=0
 for(const rows of p.tables||[]){
  const tsv=rows.map(row=>row.join('\t')).join('\n')
  if(!tsv)continue
  const start=text.indexOf(tsv,pos)
  paragraph(pos,start<0?text.length:start)
  pos=start<0?text.length:start+tsv.length
  const table=el(el(parent,'div','','scrollTable'),'table')
  let offset=start
  for(const row of rows){
   const tr=el(table,'tr')
   for(const cell of row){
    write(el(tr,'td'),cell,start<0?-1:offset)
    offset+=cell.length+1
   }
  }
 }
 paragraph(pos,text.length)
}

// Opt-in stem search only. Keep IDB values encrypted and scoped to this release and account.
async function stemIndex({api,index,privateKey,uid,allowed,signal,progress}){
 const cancelled=()=>new DOMException('Search stopped','AbortError')
 const check=()=>{if(signal?.aborted||!allowed())throw cancelled()}
 check()
 if(!uid||!privateKey||privateKey.extractable)throw Error('Search access')
 const ids=[...new Set(index.map(row=>row.id))].sort(),texts=new Map(),size=60
 const report=()=>progress?.(texts.size,ids.length)
 report()
 if(!ids.length)return texts
 const tag='amboss-stems-r18-v1',utf=new TextEncoder(),decoder=new TextDecoder()
 const scope=btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',utf.encode(tag+'/'+uid)))))
 check()
 // Private browsing, quota exhaustion and unavailable storage must not block in-memory search.
 let db=await new Promise(resolve=>{
  let req,done=false
  function finish(value){if(done){value?.close();return}done=true;clearTimeout(timer);resolve(value)}
  const timer=setTimeout(()=>finish(null),1800)
  try{
   req=indexedDB.open('jj-amboss-search-v1',1)
   req.onupgradeneeded=()=>req.result.createObjectStore('stems')
   req.onsuccess=()=>finish(req.result)
   req.onerror=req.onblocked=()=>finish(null)
  }catch{finish(null)}
 })
 function cache(path,doc){
  return new Promise(resolve=>{
   let tx
   const stop=()=>{clearTimeout(timer);db?.close();db=null;resolve(null)}
   const timer=setTimeout(()=>{try{tx?.abort()}catch{}stop()},1800)
   try{
    tx=db.transaction('stems',doc?'readwrite':'readonly')
    const store=tx.objectStore('stems'),req=doc?store.put(doc,path):store.get(path)
    tx.oncomplete=()=>{clearTimeout(timer);resolve(req.result)}
    tx.onabort=stop
   }catch{stop()}
  })
 }
 function fetchStem(id){
  return new Promise((resolve,reject)=>{
   const abort=()=>reject(cancelled())
   signal?.addEventListener('abort',abort,{once:true})
   Promise.resolve().then(()=>{check();return api.question(id)}).then(resolve,reject)
    .finally(()=>signal?.removeEventListener('abort',abort))
  })
 }
 try{
  if(db)db.onversionchange=()=>{db?.close();db=null}
  for(let offset=0;offset<ids.length;offset+=size){
   check()
   const batch=ids.slice(offset,offset+size),path=scope+'/'+offset
   const doc=db&&await cache(path)
   check()
   if(doc){
    try{
     const rows=JSON.parse(decoder.decode(await open(privateKey,tag,path,doc)))
     if(Array.isArray(rows))for(const row of rows){
      if(Array.isArray(row)&&batch.includes(row[0])&&typeof row[1]==='string')texts.set(row[0],row[1])
     }
    }catch{} // Stale or unreadable cache entries can be rebuilt from the archive.
    check();report()
   }
   const todo=batch.filter(id=>!texts.has(id))
   if(!todo.length)continue
   let cursor=0,error
   async function worker(){
    try{
     while(!error&&cursor<todo.length){
      check()
      const id=todo[cursor++],q=await fetchStem(id)
      check()
      if(q.id!==id)throw Error('Search item mismatch')
      texts.set(id,questionText(q.stem));report()
     }
    }catch(e){error??=e||Error('Search failed')}
   }
   await Promise.all(Array.from({length:Math.min(6,todo.length)},worker))
   // Save a partial batch on user cancellation or a failed read, but never after sign-out.
   if(db&&allowed()&&todo.some(id=>texts.has(id))){
    const rows=batch.filter(id=>texts.has(id)).map(id=>[id,texts.get(id)])
    const sealed=await seal(privateKey,tag,path,utf.encode(JSON.stringify(rows)))
    if(db&&allowed())await cache(path,sealed)
   }
   check()
   if(error)throw error
  }
  check()
  return texts
 }finally{db?.close()}
}

// Both optional supplements load concurrently. Neither is on the critical
// path to start or resume a session, even when a server request hangs.
async function optionalIndex(read){
 if(!read)return null
 let timer
 try{
  return await Promise.race([read(),new Promise(resolve=>{timer=setTimeout(()=>resolve(null),10000)})])
 }catch{return null}
 finally{clearTimeout(timer)}
}
async function loadRatings(catalog,key,sealed){
 try{
  if(!Array.isArray(catalog)||catalog.length!==2846||typeof sealed!=='string'||sealed.length!==3832)return new Map()
  const buf=decode(sealed)
  if(buf.length!==catalog.length+28)return new Map()
  const levels=await open(key,release,'manifest/difficulty-v1',{iv:buf.slice(0,12),ciphertext:buf.slice(12)})
  if(levels.length!==catalog.length||levels.some(n=>n<1||n>5))return new Map()
  return new Map(catalog.map(({id},i)=>[id,levels[i]]))
 }catch{return new Map()}
}

async function loadCategories(catalog,key,sealed){
 try{
  if(!Array.isArray(catalog)||catalog.length!==2846||typeof sealed!=='string'||sealed.length>1000000||sealed.length%4)return null
  const bytes=decode(sealed)
  if(bytes.length<=28||encode(bytes)!==sealed)return null
  const plain=await open(key,release,'manifest/categories-v1',{iv:bytes.subarray(0,12),ciphertext:bytes.subarray(12)})
  const text=new TextDecoder('utf-8',{fatal:true}).decode(plain)
  const data=JSON.parse(text)
  const exact=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k))
  if(!exact(data,['systems','disciplines','rows']))return null
  const {systems,disciplines,rows}=data
  for(const [names,max] of [[systems,18],[disciplines,55]]){
   if(!Array.isArray(names)||names.length!==max||new Set(names).size!==max||names.some(s=>typeof s!=='string'||!s.trim()||s.length>256||/[\u0000-\u001f\u007f]/.test(s)))return null
  }
  const known=new Set(catalog.map(row=>row.id))
  if(known.size!==catalog.length||[...known].some(id=>typeof id!=='string'||!/^\d+$/.test(id)))return null
  if(!rows||typeof rows!=='object'||Array.isArray(rows))return null
  const entries=Object.entries(rows)
  if(!entries.length||entries.length>catalog.length)return null
  // JSON.parse drops repeated keys. Match the publisher's check.
  if(text.replace(/"(?:[^"\\]|\\.)*"/g,'').split(':').length!==4+3*entries.length)return null
  for(const [id,row] of entries){
   if(!known.has(id)||!exact(row,['s','d']))return null
   for(const [list,max] of [[row.s,18],[row.d,55]]){
    if(!Array.isArray(list)||list.length>max||new Set(list).size!==list.length||list.some(n=>!Number.isInteger(n)||n<0||n>=max))return null
   }
   if(!row.s.length&&!row.d.length)return null
  }
  return {systems,disciplines,rows:new Map(entries)}
 }catch{return null}
}

// Only IDs in this release and valid category indexes contribute to coverage.
function categoryGroups(catalog,data){
 if(!(data?.rows instanceof Map))return []
 const groups=[]
 for(const [key,title] of [['s','Systems'],['d','Disciplines']]){
  const labels=data[title.toLowerCase()]
  if(!Array.isArray(labels)||!labels.length||labels.some(s=>typeof s!=='string'||!s.trim()))continue
  const counts=labels.map(()=>0),members=new Map()
  for(const {id} of catalog){
   const raw=data.rows.get(id)?.[key]
   if(!Array.isArray(raw))continue
   const ids=[...new Set(raw.filter(n=>Number.isInteger(n)&&n>=0&&n<labels.length))]
   if(!ids.length)continue
   members.set(id,ids)
   for(const n of ids)counts[n]++
  }
  groups.push({title,labels,members,counts})
 }
 return groups
}

const styles=`*{box-sizing:border-box} [hidden]{display:none!important}
.app{--blue:#1e5086;--action:#296fb1;--line:#e3e5e8;--ink:#202a36;--muted:#566471;--rail:clamp(250px,27vw,366px);--foot:40px;--top:62px;background:#f3f4f6;color:var(--ink);height:100dvh;overflow:auto;overscroll-behavior:contain;font:14px/1.46 Lato,"Segoe UI",Arial,sans-serif;text-align:left;overflow-wrap:anywhere}
button,input,textarea,select{font:inherit;color:inherit;min-width:0}
button{background:none;border:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;font-weight:600;padding:8px;line-height:1.35}
button:hover:enabled{background-color:#eaf2fc;color:var(--action)}
button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible{outline:2px solid #3986cd;outline-offset:-2px}
button:disabled{opacity:.44;cursor:default}
input,textarea,select{border:1px solid #d2d6da;border-radius:4px;background:white;padding:8px 12px;box-shadow:0 1px 3px #1725400a;width:100%;line-height:1.38}
textarea{resize:vertical;min-height:145px}select{white-space:nowrap;text-overflow:ellipsis}
svg{display:block;flex:none;width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
h1,h2,h3,h4,p,figure{margin:0}h1{font-size:24px;line-height:1.35;letter-spacing:-.5px}h2{font-size:20px}h3{font-size:16px;line-height:1.4;padding:18px 20px;border-bottom:1px solid var(--line)}h4{font-size:11px;text-transform:uppercase;color:#505d6a;letter-spacing:.4px;margin-bottom:8px}small{font-size:12px;color:var(--muted);line-height:1.45}
header,nav,.line,.right,.progress,.time,.idbar,.strip,.actions,.finder,footer{display:flex;align-items:center;gap:12px}
header{height:var(--top);background:var(--blue);color:white;padding:0 18px;gap:16px;position:sticky;top:0;z-index:6}
.brand{width:122px;height:42px;background-size:contain;background-position:left center;background-repeat:no-repeat;font-size:18px;font-weight:700;padding:0;white-space:nowrap}
.bank{font-size:16px;letter-spacing:.3px;border-left:1px solid #ffffff52;padding-left:16px}
.learning{background:#f3f7fc;color:var(--blue);align-self:end;padding:16px 18px;border-radius:5px 5px 0 0;margin-left:13px}
header button:hover:enabled{background-color:#ffffff16;color:white}
.right{margin-left:auto;gap:6px}.right small{color:#d9eaff;margin-right:10px}.right svg{width:19px;height:19px}.right .end{border:1px solid #ffffff66;border-radius:4px;font-size:12px;padding:7px 12px;margin-left:8px}
.finder{width:min(37vw,514px);margin:auto;background:#ffffff12;color:#cad8e9;gap:5px;padding:0 10px;border-radius:4px}
.finder input{background:none;box-shadow:none;color:white;border:none;padding:6px 0}
.finder input::placeholder{color:#d4dfea}.finder input:focus-visible{outline:0}.finder:focus-within{box-shadow:inset 0 0 0 1px #b3d4f2}
.sub{height:47px;background:#f2f7fd;justify-content:center;box-shadow:0 1px 4px #091c343d;position:relative;gap:22px}
.sub b{color:var(--blue);border-right:1px solid #d5dce4;padding-right:20px}
.sub button{height:100%;color:#576575;padding:3px 0 0;border-bottom:4px solid transparent;white-space:nowrap}
.sub .current{border-bottom-color:var(--action);color:var(--blue)}
main,.buildFoot .line{width:min(960px,calc(100% - 40px));margin:0 auto}
main{padding:32px 0 40px}main:has(.columns){padding-bottom:140px}
.paper{background:white;border-radius:8px;box-shadow:0 3px 7px #142f4b10,0 1px 2px #142f4b08;min-width:0;overflow:hidden}
.pad{padding:19px 24px}.pad p{margin-bottom:14px}.pad+.pad{border-top:1px solid var(--line)}
.primary,.outline{padding:8px 18px;border-radius:4px;box-shadow:0 1px 3px #17324c1c;min-height:34px}
.primary{background:var(--action);color:white}
.primary:hover:enabled,footer .next:hover:enabled{background-color:var(--blue);color:white}
.outline{border:1px solid #86939f;padding:7px 16px}
.link{color:var(--action);padding:5px 0}
.line{justify-content:space-between}
.tile{margin-top:23px;display:grid;grid-template-columns:30% 1fr;width:100%;padding:0;gap:0;text-align:left;color:#40505f;font-weight:400;line-height:1.45}
.tile:hover:enabled{background:white;box-shadow:0 4px 16px #162f4929}
.art{padding:28px 15%;display:grid;place-items:center}
.art svg{height:137px;width:100%;stroke:none}
.intro{padding:32px 36px 32px 16px}.intro strong{display:block;font-size:20px;margin-bottom:8px}
.arrow{grid-column:1/-1;padding:18px;border-top:1px solid var(--line);color:#98a4b0;display:flex;justify-content:center}.arrow svg{width:21px;height:21px}
.historyTitle{margin:40px 0 18px}.historyTitle:first-child{margin-top:0}.historyRow{padding:14px 20px 16px;border-bottom:1px solid var(--line)}
.historyRow .line button{padding:6px 3px;font-size:10px;letter-spacing:1.5px}
.progress{margin-top:7px}.progress svg{height:23px;width:23px;color:#536272}
.progress b{font-size:12px;color:var(--muted)}.meter{height:4px;background:#e6e8ea;flex:1}.meter>div{background:#3386c4;height:100%}
.group{display:inline-flex;border-radius:4px;box-shadow:0 1px 3px #222f4014}
.group button{border:1px solid var(--line);border-radius:3px;background:white;padding:10px 19px}
.group button+button{margin-left:-1px}
.group button.on{z-index:1;border-color:#629bd1;color:#215c96;background:#e1ebf6}
.buildTabs{margin:18px 0 32px}.step{color:#245f9a;text-decoration:underline}
.columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
.customGuide{grid-area:1/1}.field{padding:14px 25px;border-bottom:1px solid var(--line)}
.field:last-child{border:none}.field small{display:block;margin-top:9px}
.field input[type=number]{width:82px;padding:6px 11px}
.field input[inputmode]{width:calc(100% - 100px);margin-right:8px}
.field textarea{min-height:190px}.availability{margin-left:12px;color:var(--muted);font-size:13px}
.setup{display:flex;gap:10px;align-items:center;padding:8px 0 0}.setup button{flex:none}
.fold{border-bottom:1px solid var(--line)}.foldToggle,.switch,.radio{width:100%;display:flex;justify-content:flex-start;text-align:left;font-size:16px;min-height:52px;padding:10px 25px;gap:12px;font-weight:400}
.foldToggle:before{content:"+";color:#86939e;font-size:20px;font-weight:400}.foldToggle[aria-expanded=true]:before{content:"−"}
.foldToggle span{margin-left:auto;font-size:14px;color:#586675}.foldToggle .tag{background:#dceafa;color:#174c7e;font-size:12px;padding:4px 9px;border-radius:3px}
.options{background:#fafbfd;padding:8px 22px}
.radio,.switch{min-height:38px;padding:8px;font-size:14px}
.radio:before{content:"";width:13px;height:13px;border-radius:100%;border:1px solid #98a7b2}
.radio.on:before{background:var(--action);border-color:var(--action);box-shadow:inset 0 0 0 3px white}
.switch:after{content:"";margin-left:auto;width:32px;height:18px;border-radius:10px;background:radial-gradient(circle at 9px 50%,white 6px,transparent 7px),#96a2ae}
.switch[aria-checked=true]:after{background:radial-gradient(circle at 23px 50%,white 6px,transparent 7px),var(--action)}
.tool,.examFoot button{text-transform:uppercase;font-size:11px;letter-spacing:.12px;font-weight:700;color:#455360;gap:5px}
.more{width:100%;padding:25px 30px;justify-content:flex-start;border-bottom:1px solid var(--line)}
.more svg{width:12px}.examInfo{margin-top:16px;color:#475563}
footer{background:white;width:100%;border-top:1px solid var(--line);position:fixed;bottom:0;left:0;z-index:5;padding-bottom:env(safe-area-inset-bottom)}
.buildFoot{padding-top:12px;padding-bottom:calc(12px + env(safe-area-inset-bottom));box-shadow:0 -1px 8px #20445510}
.buildFoot b{font-size:13px;color:var(--muted);text-transform:uppercase}
.buildFoot .primary{min-width:101px}.warning{margin-right:auto;color:#735124}
.exam{height:calc(100dvh - var(--top) - var(--foot) - env(safe-area-inset-bottom));position:relative;display:flex}
aside{height:100%;width:var(--rail);flex:none;background:white;display:flex;flex-direction:column;border-right:1px solid var(--line);box-shadow:3px 0 9px #152f4b0b;z-index:3;position:relative}
.folded aside,.shade{display:none}
.railToggle{position:absolute;top:16px;left:calc(var(--rail) - 15px);width:29px;height:29px;border-radius:50%;background:#fafbfc;color:#75818d;border:1px solid var(--line);z-index:4}
.folded .railToggle{left:8px}
.sideTop{color:#445362;padding:20px 24px;position:relative}.sideTop p{margin-top:12px}
.sideTop .meter{position:absolute;bottom:0;left:0;width:100%}
.rail{flex:1;overflow:auto;scrollbar-width:thin;position:relative}
.rail button{font-weight:400;text-align:left;justify-content:flex-start;width:100%;padding:8px 16px;gap:8px;min-height:40px}
.rail .current{background:#f5f7fa;font-weight:700}
.number{width:22px;text-align:right;flex:none}
.short{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0}
.dot{width:16px;height:16px;line-height:16px;text-align:center;font-size:20px;color:#93a2ad;flex:none}
.dot.no,.dot.yes,.correct .verdict,.incorrect .verdict{color:white;background:#d23640;border-radius:50%;font-size:13px}
.dot.yes,.correct .verdict{background:#097965}.flag,.solid{color:#374b61}
.difficulty{display:flex;flex:none;gap:3px;color:#bdc4ca}.difficulty svg{width:14px;fill:currentColor}
.rail:has(.flag) .difficulty:last-child{margin-right:24px}
.levels .line{padding:0 7px 3px;gap:6px}.levels .link{font-size:13px}
.levelRow{display:grid;grid-template-columns:16px 1fr auto minmax(36px,auto);align-items:center;min-height:42px;gap:10px;padding:5px 8px;border-radius:4px;cursor:pointer}
.levelRow input{width:16px;height:16px;margin:0;box-shadow:none;accent-color:var(--action);cursor:inherit}
.levelRow:hover,.levelRow:has(:checked){background:#e5effa;color:#194e82}
.levelRow:has(:checked) .solid{color:var(--action)}
.levelRow:has(:disabled){opacity:.55;cursor:default;background:none}
.levelRow small{text-align:right;font-variant-numeric:tabular-nums}
@media(max-width:859px){.options.levels{padding-inline:9px}.levelRow{gap:7px;min-height:44px}.levelRow .difficulty{gap:2px}}
.time{height:72px;border-top:1px solid var(--line);gap:8%;padding-left:16px}
.time>svg{width:22px;height:22px}.time span{display:grid;gap:2px}
.time small{font-size:11px;text-transform:uppercase}.time button{border-left:1px solid var(--line);font-size:17px;height:100%;margin-left:auto;width:55px}
.content{flex:1;min-width:0;overflow:auto;overscroll-behavior:contain;padding:0 clamp(36px,4.5vw,64px) 40px}
.sheet{max-width:920px;margin:auto}
article.paper{border-radius:0 0 8px 8px;box-shadow:0 7px 18px #14385b18,0 2px 5px #14385b09;font-size:var(--size);line-height:1.5}
.idbar{height:49px;border-bottom:1px solid var(--line);padding:0 16px;justify-content:space-between;font-size:14px}
.mobileTime{display:none}
.stem{padding:32px 24px 24px}
.withFigure{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:24px}
.stem>div+div{margin-top:15px}.text,td{white-space:pre-wrap;overflow-wrap:anywhere}mark{background:linear-gradient(transparent 76%,#ffc82e 76%,#ffc82e 94%,transparent 94%);color:inherit}
.scrollTable{max-width:100%;overflow:auto;margin:10px 0 0}
table{border:1px solid #a1aab5;border-spacing:0;border-radius:5px;margin:0 auto;line-height:1.36;font-size:.82em;padding:5px 8px}
td{padding:1px 10px;vertical-align:top;min-width:30px}
.panel table{width:100%;border:none;font-size:14px}.panel td{border-bottom:1px solid var(--line);padding:5px 10px}
figure{text-align:center;align-self:start;font-size:13px}
.image{display:inline-block;position:relative;max-width:100%;cursor:zoom-in;padding:0}
.image span{position:absolute;bottom:3px;right:2px;background:#364956;color:white;padding:4px;border-radius:3px}
.image img{display:block;max-height:440px;max-width:100%;object-fit:contain}
figcaption{color:var(--muted);margin:4px 0}
.strip{border-bottom:1px solid var(--line);gap:15px;flex-wrap:wrap;min-height:44px;padding:0 24px}
.strip button{align-self:stretch;padding:10px 0 8px;border-bottom:3px solid transparent}
.strip button.on{border-bottom-color:#526578;color:#224567}
.spacer{flex:1}.tip{padding:17px 24px 23px;display:flex;align-items:flex-start;font-style:italic;gap:24px;border-bottom:1px solid var(--line)}
.tip svg{height:42px;width:42px;color:#2c7087;background:#eaf5f3;padding:8px;border-radius:50%}
.answer{display:flex;align-items:stretch;border-bottom:1px solid var(--line)}
.answer:last-of-type{border-bottom:none}
.choice{width:100%;padding:6px 20px;gap:24px;line-height:1.5;text-align:left;justify-content:flex-start;font-weight:400}
.letter,.verdict{flex:none;display:grid;place-items:center;border:1px solid currentColor;border-radius:50%;font-size:12px;font-weight:600;width:24px;height:24px;color:#60707e}
.choice.crossed .text{text-decoration:line-through;color:#778692}
.choice.picked{background:#e1eefa}
.choice.picked .letter{color:white;background:var(--action)}
.strike{padding:4px 22px;font-size:19px;color:#89929e;font-weight:400}
.strike[aria-pressed=true]{color:var(--ink)}.verdict{margin-left:auto;font-size:18px;width:18px;height:18px;border:none}
.correct,.incorrect,.neutral{border-left:4px solid #d83e46}
.neutral .letter,.neutral .verdict{color:#c23039}
.correct{background:#d3f2ea;border-color:#10816e;box-shadow:inset 0 1px #168473}
.correct .letter{color:#0a705e}
.incorrect{background:#ffd5d6;border-color:#ce353b;box-shadow:inset 0 1px #d83e46}.incorrect .letter{color:white;background:#c73840}
.why{padding:18px 36px 24px 72px;border-bottom:1px solid var(--line)}
.why figure{margin-top:10px}.actions{padding:10px 16px}.actions .primary{margin-left:auto}
.examFoot{display:grid;grid-template-columns:var(--rail) 1fr 1fr;gap:0}
.examFoot button{border-right:1px solid var(--line);height:var(--foot)}.examFoot .next{background:var(--action);color:white}
.overlay{position:fixed;inset:0;z-index:10;display:grid;place-items:center;background:#10243699;padding:14px}
.panel{padding:22px;display:grid;gap:16px;width:min(520px,100%);max-height:88dvh;overflow:auto}
.x{font-size:22px;padding:4px 9px;order:2}
.panel .primary{justify-self:end}.zoom{width:min(1080px,100%);max-height:95dvh;display:flex;flex-direction:column}.zoom h2{margin-right:auto}
.viewport{overflow:auto;background:#eff4f7;text-align:center}.viewport img{cursor:zoom-in;max-width:none;vertical-align:middle}
.notice{position:fixed;top:var(--top);z-index:20;left:0;right:0;background:#fff0da;display:flex;align-items:center;justify-content:center;gap:16px;padding:8px 18px;box-shadow:0 3px 8px #313d4d20}
.notice button{background:#fff;border:1px solid #a07c52;flex:none;border-radius:4px}
@media(max-width:1040px){
 .content{padding-inline:32px}.strip{gap:8px;padding-inline:15px}.strip .tool{font-size:10px}.strip .spacer{display:none}.strip{justify-content:space-between}
 .learning{display:none}.time{gap:7%}
}
@media(max-width:859px){
 .app{--rail:min(82vw,328px);--top:54px;--foot:48px}
 aside{position:absolute;inset:0 auto 0 0}.exam:not(.folded) .shade{display:block;position:absolute;inset:0;background:#071a2f77;z-index:2;width:100%}
 .examFoot{grid-template-columns:1fr 1fr 1fr}.mobileTime{display:inline}
 .idbar{padding-left:52px}.railToggle{top:10px}.content{padding:0 14px 24px}
 .finder{display:none}.tile{grid-template-columns:27% 1fr}
 .columns{gap:14px}.field{padding:14px 16px}.foldToggle{padding:9px 16px;font-size:15px}
 .sub{gap:16px}.group button{padding:10px 12px}.buildFoot .line{gap:8px}.buildFoot b{display:none}
}
@media(max-width:680px){
 .columns{grid-template-columns:1fr}.sub b,.bank,.right .saved:empty{display:none}
 .bank{display:block;font-size:12px;padding-left:8px}.brand{width:92px;height:34px;font-size:14px}
 header{padding:0 10px;gap:8px}.right{gap:3px}.right button{padding:6px}.right .end{padding:6px 7px;margin:0;font-size:11px}.right small{margin:0;font-size:10px}
 header:has(.end) .bank{display:none}.right button[aria-label="Full screen"]{display:none}
 .sub{font-size:12px;height:44px;overflow:auto;gap:12px}
 main,.buildFoot .line{width:calc(100% - 24px)}main{padding-top:21px}h1{font-size:20px}h2{font-size:18px}h3{font-size:15px;padding:14px 16px}
 .intro{padding:19px 16px 18px 4px;font-size:13px}.intro strong{font-size:16px}.art{padding:5px 10%}.arrow{padding:10px}
 .historyTitle{margin:24px 0 12px}.historyRow{padding:12px 14px}.progress{gap:8px}.progress b{font-size:11px}.progress>svg{width:17px}
 .buildTabs{margin:16px 0}.buildFoot .line{flex-wrap:wrap;justify-content:space-between}.warning:not(:empty){width:100%}.warning:empty{display:none}
 .group button{padding:10px 11px;font-size:13px}.buildFoot .primary{min-width:70px;padding:10px 16px}
 .withFigure{display:block}.withFigure figure{margin-top:10px}.image img{max-height:300px}
 .content{padding:0 6px 24px}.stem{padding:18px 14px}.strip{gap:4px 12px;justify-content:flex-start;padding:0 14px}.strip button{padding:8px 0}
 .choice{padding:9px 12px;gap:12px}.strike{padding:4px 15px}
 .tip,.why{padding:15px}.tip{gap:12px}.tip svg{width:25px;height:25px;padding:3px}.actions{padding:10px 0;gap:4px;flex-wrap:wrap}.actions .tool{font-size:10px}.panel{padding:15px}
 .notice{font-size:12px}.zoom h2{display:none}.zoom .line{gap:4px}.zoom button{padding:6px 10px}
}
@media(max-width:365px){.sub{gap:8px;font-size:11px}.buildFoot .line{justify-content:center}.group button{padding:8px}.content{padding-inline:0}.progress svg{display:none}.right .saved{max-width:55px}}

.presets{display:flex;flex-wrap:wrap;gap:6px;padding:10px 0}.presets button{font-size:12px;padding:5px 9px;background:white;min-height:28px}.choice:disabled{opacity:1;cursor:wait}.stem{user-select:text}.panel .radio{word-break:break-word}.choice>div{min-width:0}.app:has(.overlay){overflow:hidden}
main>.line:first-child>.tool,.step{white-space:nowrap;flex:none}
.categoryLink{border-bottom:1px solid var(--line)}.categoryLink:before{content:none}
.categoryLink>svg{width:13px;color:#65788c}.categoryLink small{display:block;margin-top:2px}
.categoryLink span{max-width:44%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.keywordTitle{margin:0;padding:13px 22px 9px;background:#f6f8fa;border-bottom:1px solid var(--line)}
.keywordBlock .foldToggle span{display:none}
.overlay:has(.categoryPanel){grid-template-columns:minmax(0,1fr)}
.panel.categoryPanel{display:flex;flex-direction:column;gap:0;width:min(620px,100%);max-height:calc(100dvh - 28px);padding:0;overflow:hidden;--pad:24px}
.categoryPanel>.line,.categorySearch,.categorySummary{padding:13px var(--pad);flex:none}
.categoryPanel .x{color:var(--muted);padding:3px 6px}
.categorySearch{position:relative;padding-top:0}
.categorySearch svg{position:absolute;left:calc(var(--pad) + 12px);top:12px;color:#617184}
.categorySearch input{padding:9px 12px 9px 36px;min-height:40px}
.categorySummary{padding-top:0}.categorySummary small{display:block;margin-top:3px}
.categoryPanel h4{background:#f3f6fa;border-block:1px solid var(--line);padding:10px var(--pad);margin:0}
.categoryList{min-height:0;max-height:344px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
.categoryList label{display:flex;align-items:center;gap:12px;min-height:47px;padding:9px var(--pad);cursor:pointer}
.categoryList label+label{border-top:1px solid #edf0f2}
.categoryList input{width:17px;height:17px;flex:none;margin:0;accent-color:var(--action);box-shadow:none;cursor:inherit}
.categoryList small{margin-left:auto;white-space:nowrap;font-variant-numeric:tabular-nums}
.categoryList label:hover,.categoryList label:has(:checked){background:#edf5ff;color:#185689}
.categoryList label:has(:disabled){cursor:default;color:#77838e;background:#fafbfc}
.categoryPanel>.line:last-child{border-top:1px solid var(--line);padding-bottom:calc(13px + env(safe-area-inset-bottom))}
.questionCategories{border-top:1px solid var(--line);padding:12px 18px;color:#516272;font-size:13px}
.questionCategories summary{cursor:pointer;font-weight:600}.questionCategories p{margin-top:6px}
@media(max-width:680px),(max-height:540px){
 .panel.categoryPanel{--pad:16px}.categoryPanel>.line,.categorySummary,.categorySearch{padding-bottom:9px}
 .categoryPanel>.line{padding-top:8px}.categorySearch input{font-size:16px}
}
@media(max-height:430px){.categoryPanel h4,.categorySummary small{display:none}.categoryPanel .line:last-child{padding-block:5px}}
`
export async function launch({uid,key,privateKey,store,allowed,onReady,onExit,testIndex,labs=[],readLevels,readCategories}){
 if(!allowed()||!uid||uid.includes('/')||key.extractable||privateKey.extractable)throw Error('Access')
 const host=document.createElement('dialog'),root=host.appendChild(document.createElement('div')).attachShadow({mode:'closed'})
 host.style='padding:0;border:none;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;background:#f3f4f6;overflow:hidden'
 host.setAttribute('aria-label','AMBOSS Step 1')
 document.body.append(host);host.showModal()
 const css=document.createElement('style'),view=document.createElement('div')
 css.textContent=styles;root.append(css,view);view.className='app'
 const path='ambossNotes/'+uid+'/sessions/current'
 const api=archive({key,release,assertAccess:check,read:p=>store.read(p)})
 let alive=true,epoch=0,revision=0,tick,editorTimer,request,back,indicator,notice,pop,active,clockStop
 let state,index,byId,stems,groups=[],railClosed=innerWidth<860,fontSize=16
 let metadataView,loadingCatalog
 const levelRequest=optionalIndex(readLevels),categoryRequest=optionalIndex(readCategories)
 let pending=Promise.resolve(),dirty=false,problem='',version=0,urls=[],questions=new Map(),pictures=new Map()
 const el=(p,t,v='',cls='')=>{const a=document.createElement(t);a.textContent=v;a.className=cls;p.append(a);return a}
 const label=(a,name)=>{a.setAttribute('aria-label',name);return a}
 const btn=(p,text,fn,cls='',name=text)=>{
  const b=label(el(p,'button',text,cls),name);b.type='button'
  b.onclick=e=>{if(!b.disabled&&alive&&allowed())fn(e)}
  return b
 }
 const icons={book:'M4 4h5l3 2 3-2h5v15h-5l-3 2-3-2H4z M12 6v15',flag:'M5 21V4c5-4 9 4 15 0v11c-6 4-10-4-15 0',clock:'M9 2h6M12 2v3M18 6l2-2M12 8v5l-3 2M21 13a9 9 0 1 1-18 0 9 9 0 0 1 18 0',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',note:'M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4M12 21h9',labs:'M9 4H5v17h14V4h-4M9 2v5h6V2zM9 12h6M9 16h6',tip:'M9 9a3 3 0 1 1 4 3l-1 2M12 17v.2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',key:'M3 5h18M3 10h12M3 15h18M3 20h10',expand:'M3 9V3h6M15 3h6v6M21 15v6h-6M3 15v6h6',home:'M3 11l9-8 9 8v10h-7v-7h-4v7H3z',stats:'M3 12Q12-2 21 12Q12 26 3 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',arrow:'M3 12h18m-8-8 8 8-8 8',more:'M7 10l5 5 5-5',reset:'M4 5v6h6M4 11a8 8 0 1 1 1 6',explain:'M8 5l4-4 4 4M8 19l4 4 4-4M4 9h16M4 15h16',hammer:'M4 21l-2-2L13 8l3 3zM8 4l3-3 12 12-3 3z'}
 function icon(a,name,after=false){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path')
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true')
  p.setAttribute('d',icons[name]);svg.append(p);after?a.append(svg):a.prepend(svg);return a
 }
 function hammers(parent,n){
  const group=el(parent,'span','','difficulty')
  group.setAttribute('aria-hidden','true')
  for(let j=0;j<5;j++)icon(el(group,'span','',j<n?'solid':''),'hammer')
 }
 const levelName=n=>n===0?'Unrated':n===1?'1 hammer':n+' hammers'
 function check(){if(!alive||!allowed()){destroy();throw Error('Expired')}}
 function clear(){
  epoch++;clearInterval(tick);request?.abort();request=null;clockStop?.();clockStop=null
  host.onkeydown=e=>e.stopPropagation()
  urls.forEach(u=>URL.revokeObjectURL(u));urls=[];pictures.clear()
  pop=null;notice=null;metadataView=null;view.replaceChildren();view.scrollTop=0
 }
 function destroy(){clearTimeout(editorTimer);if(!alive)return;alive=false;clear();stems=null;questions.clear();host.remove();onExit?.()}
 function closePop(){if(pop){const target=pop.returnFocus||host;pop.remove();pop=null;target.focus({preventScroll:true});return true}return false}
 host.addEventListener('cancel',e=>{e.preventDefault();if(!closePop())back?.()})
 onReady?.(destroy)
 function flush(){if(editorTimer)save()}
 async function exit(){
  flush();await pending
  if(alive&&(!dirty||confirm('Leave without saving changes on this device? The saved version will be kept.')))destroy()
 }
 function savedStatus(){
  if(!alive||!indicator)return
  indicator.textContent=problem?'Unsaved':editorTimer?'Editing…':dirty?'Saving…':'Saved'
  const start=view.querySelector('.buildFoot .primary')
  if(start&&problem)start.disabled=true
  if(!problem){notice?.remove();notice=null;return}
  if(!notice)notice=el(view,'div','','notice')
  notice.setAttribute('role','alert');notice.replaceChildren()
  const conflict=problem==='Conflict'
  el(notice,'span',conflict?'Another tab saved a newer version. Reload to use that version and discard unsaved changes here.':problem==='Size'?'Progress is too large to save. Shorten your last note and retry.':'Could not save. Keep this tab open and retry when connected.')
  if(conflict)btn(notice,'Reload session',()=>{if(confirm('Discard unsaved changes here and load the latest saved sessions?'))load()})
  else btn(notice,'Retry',()=>{problem='';save().then(()=>view.querySelector('.columns input')?.dispatchEvent(new Event('input')))})
 }
 function save(){
  if(!alive)return pending
  clearTimeout(editorTimer);editorTimer=null
  if(active&&state.tests.includes(active))active.updated=Date.now()
  dirty=true;version++;savedStatus()
  const n=version
  pending=pending.then(async()=>{
   if(problem||!alive||n!==version)return
   check()
   const bytes=enc.encode(JSON.stringify(state))
   if(bytes.length>900000)throw Error('Size')
   const d=await seal(privateKey,'progress-v1',path+'/'+(revision+1),bytes)
   check();await store.save(path,d,revision);revision++
   if(n===version&&!editorTimer)dirty=false
  }).catch(e=>{problem=e.message||'Save'}).finally(savedStatus)
  return pending
 }
 function overlay(title,cls=''){
  closePop()
  pop=el(view,'div','','overlay');const box=el(pop,'section','','paper panel '+cls)
  label(box,title);box.setAttribute('role','dialog')
  const bar=el(box,'div','','line');el(bar,'h2',title);btn(bar,'×',closePop,'x','Close '+title).focus()
  pop.onclick=e=>{if(e.target===pop)closePop()}
  return box
 }
 function top(tab=''){
  check();flush();clear();back=exit
  const h=el(view,'header'),brand=btn(h,'JJ QBank',exit,'brand','Question banks')
  const logo=document.querySelector('.jjWordmark')
  if(logo){brand.style.backgroundImage=getComputedStyle(logo).backgroundImage;brand.textContent=''}
  el(h,'strong','AMBOSS','bank')
  if(tab)el(h,'b','Learning','learning')
  const search=el(h,'div','','finder');icon(search,'search')
  const input=label(el(search,'input'),'Find content');input.placeholder=tab?'Find a question by ID':'Find in session';input.type='search'
  input.onkeydown=e=>{
   if(e.key!=='Enter'||!input.value.trim())return
   const value=input.value.trim()
   if(tab){if(byId.has(value))return builder(value)}
   else{
    const pos=active.list.findIndex(id=>id===value||stems?.get(id)?.toLowerCase().includes(value.toLowerCase())||questions.get(id)?.stem.text.toLowerCase().includes(value.toLowerCase()))
    if(pos!==-1)return jump(pos)
   }
   input.setCustomValidity(tab?'Enter a valid Step 1 question ID.':'Enter an ID or text from a loaded question.');input.reportValidity()
  }
  input.oninput=()=>input.setCustomValidity('')
  const right=el(h,'div','','right')
  indicator=el(right,'small','','saved');indicator.setAttribute('role','status');savedStatus()
  if(document.fullscreenEnabled)icon(btn(right,'',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{indicator.textContent='Fullscreen unavailable'}},'','Full screen'),'expand')
  icon(btn(right,'',exit,'','Return to all banks'),'home')
  if(!tab){btn(right,'End session',()=>end(),'end').hidden=active.done;return}
  const nav=el(view,'nav','','sub')
  el(nav,'b','USMLE Step 1')
  for(const [text,fn] of [['Qbank',()=>dash()],['Session History',()=>dash(true)],['Analysis',stats],['Notebook',notebook]]){
   const b=btn(nav,text,fn,text===tab?'current':'')
   if(text===tab)b.setAttribute('aria-current','page')
  }
  return el(view,'main')
 }
 const answered=t=>Object.keys(t.responses).length
 const grade=t=>Object.values(t.responses).filter(r=>r.correct).length
 const title=t=>t.title||'Test '+(state.tests.indexOf(t)+1)
 const mode=t=>t.timed?'Exam Mode':'Study Mode'
 const latest=()=>{
  const a=Object.create(null)
  for(const t of state.tests)if(t.done||!t.timed)Object.assign(a,t.responses)
  return a
 }
 function dash(all=false){
  const m=top(all?'Session History':'Qbank');active=null
  if(!all){
   el(m,'h1','Qbank')
   const tile=btn(m,'',()=>builder(),'paper tile','Create a Qbank Session')
   const art=el(tile,'span','','art');art.setAttribute('aria-hidden','true')
   art.innerHTML='<svg viewBox="0 0 180 140" fill="none"><ellipse fill="#eef0fc" cx="90" cy="74" rx="78" ry="49"/><path fill="#54bda7" d="M153 18l-7 6 9 3zM28 113l-8 8 11 1z"/><path stroke="#344657" stroke-width="7" d="M50 16v24a28 28 0 0 0 56 0V16M78 68v34a24 24 0 0 0 48 0V78"/><path stroke="#5bc7ad" stroke-width="3.6" d="M50 31v9a28 28 0 0 0 56 0v-9M78 68v34a24 24 0 0 0 48 0V78"/><path stroke="#344657" stroke-width="8" d="M50 16l5-3m51 3-5-3"/><circle fill="#fff" stroke="#344657" stroke-width="4" cx="126" cy="66" r="15"/><circle fill="#75d4be" stroke="#344657" stroke-width="3" cx="126" cy="66" r="8"/><path stroke="#ebb77b" stroke-width="2" d="M81 10v15m-7-7h14M25 44v10m-5-5h10"/></svg>'
   const txt=el(tile,'span','','intro')
   el(txt,'strong','Create a Qbank Session')
   el(txt,'span','Build a study or exam session from '+index.length.toLocaleString('en-US')+' Step 1 questions. Filter by previous answers, images and marks, or enter specific question IDs.')
   icon(el(tile,'span','','arrow'),'arrow')
  }
  const head=el(m,'div','','line historyTitle')
  el(head,all?'h1':'h2','Session History')
  if(!all&&state.tests.length>5)icon(btn(head,'See all',()=>dash(true),'link'),'right',true)
  const box=el(m,'section','','paper')
  el(box,'h3',all?'All question sessions':'Latest question sessions')
  if(!state.tests.length)el(box,'p','Your saved sessions will appear here.','pad')
  state.tests.map((t,i)=>({t,i})).sort((a,b)=>(b.t.updated||0)-(a.t.updated||0)||b.i-a.i).slice(0,all?undefined:5).forEach(({t,i})=>{
   const row=el(box,'div','','historyRow'),line=el(row,'div','','line')
   const l=el(line,'span');el(l,'b',mode(t)+' · ');l.append(title(t))
   const more=btn(line,'•••',()=>{
    const panel=overlay('Session #'+(i+1))
    el(panel,'p',title(t));el(panel,'h4','Question IDs')
    const field=label(el(panel,'textarea'),'Session question IDs');field.readOnly=true;field.value=t.list.join(', ');field.onfocus=()=>field.select()
    btn(panel,'Use these questions',()=>builder(field.value),'primary')
   },'','Session #'+(i+1)+' details')
   more.title='Session #'+(i+1)
   const r=el(row,'div','','progress');icon(r,'clock')
   const meter=el(r,'div','','meter');el(meter,'div').style.width=(answered(t)*100/t.list.length)+'%'
   el(r,'b',(t.done?grade(t)+' correct · ':'')+answered(t)+'/'+t.list.length)
   btn(r,t.done?'Review':'Resume',()=>{active=t;show()},t.done?'outline':'primary')
  })
 }
 function notebook(){
  const m=top('Notebook');active=null;el(m,'h1','Notebook')
  const box=el(m,'section','','paper')
  const entries=Object.entries(state.notes)
  if(!entries.length)el(box,'p','Choose Add notes in a session to save notes here.','pad')
  for(const [id,note] of entries){
   const row=el(box,'div','','historyRow')
   btn(row,'Question #'+id,()=>{
    const t=[...state.tests].reverse().find(s=>s.list.includes(id))
    if(t?.timed&&!t.done){active=t;jump(t.list.indexOf(id));return}
    active={list:[id],pos:0,title:'Notebook',responses:{},draft:{},done:true};show()
   },'link')
   el(row,'p',note,'text')
  }
 }
 function stats(){
  const m=top('Analysis');active=null;el(m,'h1','Analysis')
  const box=el(m,'section','','paper')
  el(box,'h3','USMLE Step 1')
  const a=Object.values(latest()),right=a.filter(x=>x.correct).length
  for(const [l,v] of [['Questions answered',a.length+' / '+index.length],['Correct answers',right+(a.length?' · '+Math.round(right*100/a.length)+'%':'')],['Incorrect answers',a.length-right],['Marked',Object.keys(state.flags).length],['Sessions',state.tests.length]]){
   const row=el(box,'div','','line pad');el(row,'span',l);el(row,'b',String(v))
  }
  el(m,'p','Your latest submitted answer per question. Exam Mode results appear when the session ends.','pad')
 }
 function supplements(catalog){
  loadingCatalog=catalog
  const current=()=>alive&&allowed()&&loadingCatalog===catalog
  levelRequest.then(async levels=>{
   if(!current())return
   const ratings=await loadRatings(catalog,key,levels)
   if(!current()||!ratings.size)return
   index=catalog.map(row=>{
    const n=ratings.get(row.id)
    return Number.isInteger(n)&&n>=1&&n<=5?{...row,hammerLevel:n}:row
   })
   byId=new Map(index.map(x=>[x.id,x]))
   metadataView?.('levels')
  })
  categoryRequest.then(async categoryDoc=>{
   if(!current())return
   const categories=await loadCategories(catalog,key,categoryDoc)
   if(!current()||!categories)return
   groups=categoryGroups(catalog,categories)
   metadataView?.('categories')
  })
 }
 async function load(){
  clearTimeout(editorTimer);editorTimer=null;clear();back=exit
  loadingCatalog=null
  const gen=epoch
  const m=el(view,'main','Opening AMBOSS…','loading')
  try{
   const [data,doc]=await Promise.all([store.read('ambossStage/r18/manifest/index'),store.read(path)])
   const catalog=JSON.parse(dec.decode(await open(key,release,'manifest/index',data)))
   const saved=doc?JSON.parse(dec.decode(await open(privateKey,'progress-v1',path+'/'+doc.rev,doc))):{tests:[],flags:{},notes:{}}
   check();if(gen!==epoch)return
   groups=[];index=catalog
   byId=new Map(index.map(x=>[x.id,x]));revision=doc?.rev||0;state=saved
   supplements(catalog)
   problem='';dirty=false;active=null
   if(Number.isInteger(testIndex)&&state.tests[testIndex]){active=state.tests[testIndex];testIndex=null;await show()}else dash()
  }catch{
   if(!alive||gen!==epoch)return
   m.textContent='Could not load this bank or its saved sessions. '
   btn(m,'Retry',load,'primary');btn(m,'Close',destroy)
  }
 }


 function builder(initial=''){
  const main=top('Qbank');active=null;back=()=>dash()
  const head=el(main,'div','','line')
  el(el(head,'h1','New Custom Session for '),'span','USMLE Step 1','step')
  icon(btn(head,'Reset',()=>builder(),'tool'),'reset')
  const tab=el(main,'div','','group buildTabs')
  const standard=btn(tab,'Standard',()=>swap(false)),custom=btn(tab,'Custom',()=>swap(true))
  const grid=el(main,'div','','columns')
  const left=el(grid,'section','','paper'),right=el(grid,'section','','paper')
  el(left,'h3','Set session topics');el(right,'h3','Session criteria')
  const bottom=el(view,'footer','','buildFoot'),bar=el(bottom,'div','','line'),warn=el(bar,'small','','warning')
  warn.setAttribute('role','status')
  el(bar,'b','Session type')
  const modes=el(bar,'div','','group')
  const study=btn(modes,'Study Mode',()=>setMode(false)),exam=btn(modes,'Exam Mode',()=>setMode(true))
  const start=btn(bar,'Start',begin,'primary')
  let timed=false,customMode=false,working=false,matched=[],pool='Not yet answered',source='All',prev=null
  const recent=latest(),time=new Date(),suggestion='Custom session from '+time.toLocaleDateString('en-US',{month:'short',day:'numeric'})+', '+time.toLocaleTimeString('en-US',{hour:'numeric'})
  function activate(b,flag){b.setAttribute('aria-pressed',flag);b.classList.toggle('on',flag)}
  function setMode(value){
   timed=value;activate(study,!value);activate(exam,value)
   examInfo.hidden=!timed
  }
  function field(a,name,kind='text',hint=''){
   const box=el(a,'div','','field')
   el(box,'h4',name)
   const input=label(el(box,kind==='textarea'?'textarea':'input'),name);input.placeholder=hint
   if(kind!=='textarea')input.type=kind
   return input
  }
  function fold(p,name,value,draw){
   const box=el(p,'div','','fold'),b=btn(box,name,()=>{body.hidden=!body.hidden;b.setAttribute('aria-expanded',!body.hidden)},'foldToggle')
   const tag=el(b,'span'),body=el(box,'div','','options')
   body.hidden=true;b.setAttribute('aria-expanded','false')
   const set=s=>{tag.textContent=s;tag.className=s==='All'?'':'tag';b.setAttribute('aria-label',name+' '+s)}
   set(value);draw(body,set)
  }
  function options(body,values,init,apply){
   const all=values.map(v=>{const b=btn(body,v,()=>{all.forEach(c=>activate(c,b===c));apply(v)},'radio');activate(b,v===init);return b})
  }
  const search=field(left,'Filter search','search','Search topics or enter a question ID')
  const setup=el(search.parentNode,'div','','setup'),help=el(setup,'small')
  const prepare=btn(setup,'Enable search',async()=>{
   if(request){request.abort();return}
   const job=request=new AbortController()
   try{
    label(prepare,prepare.textContent='Cancel')
    const map=await stemIndex({api,index,privateKey,uid,allowed:()=>alive&&allowed(),signal:job.signal,progress:(n,total)=>{help.textContent='Preparing private search · '+n+' / '+total}})
    if(!alive||job.signal.aborted||!allowed())return
    stems=map;refresh()
   }catch(e){if(alive&&request===job)help.textContent=e.name==='AbortError'?'Search paused. Resume to finish.':'Could not finish search. Retry when connected.'}
   finally{if(request===job){request=null;label(prepare,prepare.textContent='Resume search')}}
  },'link')
  search.oninput=()=>{if(!search.value.trim())request?.abort();refresh()}
  fold(left,'Exams','USMLE Step 1',body=>el(body,'small','This bank covers USMLE Step 1.'))
  const picked=new Map(),groupArea=el(left,'div')
  let categoryPool=[],searchPending=false
  const number=n=>n.toLocaleString('en-US')
  const accepts=(row,g,values)=>!values.size||g.members.get(row.id)?.some(n=>values.has(n))
  const acceptsOthers=(row,except)=>groups.every(g=>g===except||accepts(row,g,picked.get(g)))
  function addCategory(group){
   picked.set(group,new Set())
   const {title,labels,members,counts}=group
   const coverage=number(members.size)+' of '+number(index.length)+' mapped'
   const link=btn(groupArea,'',choose,'foldToggle categoryLink',title)
   link.setAttribute('aria-haspopup','dialog')
   const name=el(link,'div',title),tag=el(link,'span')
   el(name,'small',coverage);icon(link,'right',true)
   function summarize(){
    const ids=[...picked.get(group)]
    tag.textContent=ids.length>1?ids.length+' selected':ids.length?labels[ids[0]]:'All'
    tag.className=ids.length?'tag':''
    link.title=ids.map(i=>labels[i]).join(', ')
    link.setAttribute('aria-description',tag.textContent+' · '+coverage)
   }
   summarize()
   function choose(){
    const draft=new Set(picked.get(group))
    const box=overlay(title,'categoryPanel')
    pop.returnFocus=link;box.setAttribute('aria-modal','true')
    const find=el(box,'div','','categorySearch');icon(find,'search')
    const input=label(el(find,'input'),'Search '+title.toLowerCase())
    input.type='search';input.placeholder=input.getAttribute('aria-label')
    const summary=el(box,'div','','categorySummary'),status=el(summary,'b')
    status.setAttribute('role','status')
    const unmapped=index.length-members.size
    el(summary,'small',coverage+(unmapped?' · '+number(unmapped)+' unmapped. Leave all boxes unchecked to include both.':''))
    const head=el(box,'h4','Include questions from','line');el(head,'span','Available')
    const list=el(box,'div','','categoryList'),rows=[]
    list.style.height=Math.min(344,labels.length*50)+'px'
    for(const [i,text] of labels.entries()){
     const row=el(list,'label'),check=label(el(row,'input'),text)
     check.type='checkbox';check.checked=draft.has(i);check.disabled=!counts[i]
     el(row,'span',text)
     const total=el(row,'small')
     rows.push({row,check,total})
     check.onchange=()=>{if(check.checked)draft.add(i);else draft.delete(i);summaryText()}
    }
    const none=el(list,'p','No matching categories.','pad')
    const actions=el(box,'div','','line')
    const reset=icon(btn(actions,'Reset',()=>{
     draft.clear();input.value=''
     for(const {check} of rows)check.checked=false
     filter();input.focus()
    },'link'),'reset')
    const done=btn(actions,'Done',()=>{picked.set(group,draft);summarize();closePop();refresh()},'primary')
    let candidates=[]
    function summaryText(){
     const n=candidates.filter(row=>accepts(row,group,draft)).length
     status.textContent=(draft.size?draft.size+' selected':'All')+' · '+(searchPending?'Search pending':number(n)+' available')
     reset.disabled=!input.value&&!draft.size
    }
    function recount(){
     candidates=categoryPool.filter(row=>acceptsOthers(row,group)&&(!selectedLevels.size||selectedLevels.has(row.hammerLevel||0)))
     const live=labels.map(()=>0)
     for(const row of candidates)for(const i of members.get(row.id)||[])live[i]++
     rows.forEach(({check,total},i)=>{
      total.textContent=!counts[i]?'0 mapped':searchPending?'—':number(live[i])
      check.setAttribute('aria-description',!counts[i]?'0 mapped':searchPending?'Search pending':number(live[i])+' available')
     })
     summaryText()
    }
    function filter(){
     const text=input.value.trim().toLowerCase()
     rows.forEach(({row},i)=>row.hidden=!labels[i].toLowerCase().includes(text))
     none.hidden=rows.some(({row})=>!row.hidden)
     list.scrollTop=0;summaryText()
    }
    box.onkeydown=e=>{
     if(e.key!=='Tab')return
     const close=box.querySelector('.x')
     if(e.shiftKey&&root.activeElement===close){e.preventDefault();done.focus()}
     if(!e.shiftKey&&root.activeElement===done){e.preventDefault();close.focus()}
    }
    pop.recount=recount;input.oninput=filter;recount();filter();input.focus()
   }
  }
  const keywordBlock=el(left,'div')
  // These shortcuts show their exact query, without implying source classifications.
  function shortcuts(labelName,set){
   fold(keywordBlock,labelName,'Keywords',body=>{
    el(body,'small','Choose a search preset to fill in the editable stem search above.')
    const choices=el(body,'div','','presets')
    for(const [name,words] of Object.entries(set)){
     const item=btn(choices,name,()=>{
      search.value=words;refresh();search.focus({preventScroll:true});search.scrollIntoView({block:'center'})
     },'outline')
     item.title=words
    }
   })
  }
  shortcuts('Systems',{'Cardiovascular':'cardiac, heart, coronary, myocard, aortic, ventricular','Respiratory':'lung, pulmonary, bronch, alveol, respiratory','Renal':'kidney, renal, glomerul, nephro','Musculoskeletal':'bone, muscle, joint, tendon, fracture','Gastrointestinal':'gastric, intestine, bowel, liver, esophag, pancrea','Neurology':'brain, nerve, spinal, cerebr, neurolog','Endocrine':'thyroid, pituitary, adrenal, insulin, hormone','Hematology':'anemia, hemoglobin, erythrocyte, platelet, leukocyt','Reproductive':'ovary, ovarian, uter, testic, pregnancy, prostate','Dermatology':'skin, rash, cutaneous, dermat'})
  shortcuts('Symptoms',{'Chest pain':'chest pain, chest discomfort, chest pressure','Dyspnea':'shortness of breath, dyspnea, difficulty breathing','Cough':'cough','Headache':'headache','Abdominal pain':'abdominal pain, epigastric pain','Fever':'fever, febrile','Edema':'edema, swelling','Fatigue':'fatigue, tiredness','Syncope':'syncope, loss of consciousness'})
  fold(left,'Question format','All',(body,set)=>options(body,['All','With images','With tables','Text only'],'All',v=>{source=v;set(v);refresh()}))
  fold(left,'Previous sessions','All',(body,set)=>{
   const select=label(el(body,'select'),'Question source')
   select.add(new Option('All questions',''))
   state.tests.map((t,i)=>[t,i]).reverse().forEach(([t,i])=>select.add(new Option('#'+(i+1)+' · '+title(t),String(i))))
   select.onchange=()=>{prev=select.value===''?null:state.tests[+select.value];set(prev?'Session #'+(+select.value+1):'All');refresh()}
  })
  left.append(keywordBlock)
  const intro=el(left,'div','','pad')
  function showGroups(){
   if(!groups.length||groupArea.childElementCount)return
   groups.forEach(addCategory)
   keywordBlock.className='keywordBlock'
   keywordBlock.prepend(el(keywordBlock,'h4','Keyword presets','keywordTitle'))
   keywordBlock.querySelectorAll('.foldToggle').forEach((b,i)=>{
    const title=i?'Symptom keywords':'System keywords'
    b.firstChild.textContent=title;label(b,title)
   })
  }
  showGroups()
  el(intro,'small','Keyword presets search question stems. Separate alternatives with commas. Image and table filters include explanations.')
  const name=field(right,'Session title');name.value=suggestion;name.maxLength=90
  const fields=el(right,'div')
  fold(fields,'Status',pool,(body,set)=>options(body,['All','Not yet answered','Answered','Correct','Incorrect'],pool,v=>{pool=v;set(v);refresh()}))
  const selectedLevels=new Set(),levelRows=new Map()
  const levelArea=el(fields,'div')
  function showLevels(){
   if(levelRows.size||!index.some(row=>row.hammerLevel))return
   const levels=new Set(index.map(row=>row.hammerLevel||0))
   fold(levelArea,'Difficulty','All',drawLevels)
   function drawLevels(body,set){
    body.classList.add('levels');body.setAttribute('role','group');label(body,'Difficulty levels')
    const bar=el(body,'div','','line')
    el(bar,'small','Select one or more')
    const reset=btn(bar,'Clear',()=>{selectedLevels.clear();sync()},'link','Clear difficulty')
    function sync(){
     for(const [n,{box}] of levelRows)box.checked=selectedLevels.has(n)
     const count=selectedLevels.size
     reset.disabled=!count
     set(!count||count===levels.size?'All':count===1?levelName([...selectedLevels][0]):count+' selected')
     refresh()
    }
    reset.disabled=true
    for(const n of [1,2,3,4,5,0]){
     if(!levels.has(n))continue
     const row=el(body,'label','','levelRow'),box=label(el(row,'input'),levelName(n))
     box.type='checkbox';el(row,'span',levelName(n))
     if(n)hammers(row,n);else el(row,'span')
     levelRows.set(n,{box,total:el(row,'small')})
     box.onchange=()=>{if(box.checked)selectedLevels.add(n);else selectedLevels.delete(n);sync()}
    }
   }
  }
  showLevels()
  const more=btn(fields,'More',()=>{extra.hidden=!extra.hidden;more.setAttribute('aria-expanded',!extra.hidden)},'tool more')
  icon(more,'more',true);more.setAttribute('aria-expanded','false')
  const extra=el(fields,'div','','options');extra.hidden=true
  function toggle(name){
   const b=btn(extra,name,()=>{b.setAttribute('aria-checked',b.getAttribute('aria-checked')!=='true');refresh()},'switch')
   b.setAttribute('role','switch');b.setAttribute('aria-checked','false')
   return ()=>b.getAttribute('aria-checked')==='true'
  }
  const marked=toggle('Marked questions only'),images=toggle('Questions with images only'),notes=toggle('Questions with notes only')
  const count=field(fields,'Question count','number')
  Object.assign(count,{min:1,max:100,value:Math.min(20,index.length),step:1})
  count.oninput=refresh
  const availability=el(count.parentNode,'span','','availability')
  el(count.parentNode,'small','Max 100 questions per session')
  const customFields=el(right,'div')
  const retrieve=field(customFields,'Retrieve questions of a session #','text','Session number')
  retrieve.inputMode='numeric'
  const fetchIds=btn(retrieve.parentNode,'Retrieve',()=>{
   const t=state.tests[Number(retrieve.value)-1]
   if(!t){retrieve.setCustomValidity('Enter a session number from your JJ QBank history.');retrieve.reportValidity();return}
   ids.value=t.list.join(', ');refresh()
  },'primary')
  retrieve.oninput=()=>{retrieve.setCustomValidity('');fetchIds.disabled=!retrieve.value.trim()};retrieve.oninput()
  const ids=field(customFields,'Question IDs','textarea','Enter IDs separated by commas')
  ids.oninput=refresh;ids.value=initial
  const idCount=el(ids.parentNode,'small')
  const guide=el(grid,'section','','paper customGuide')
  el(guide,'h3','Create session by question IDs')
  const how=el(guide,'div','','pad')
  el(how,'h4','How it works')
  el(how,'p','Enter the question IDs in the order you want to study them. You can find each ID at the top of its question.')
  el(how,'p','To repeat a test, enter its JJ QBank session number. Find that number in the ••• menu next to a previous session.')
  el(how,'p','Duplicate and unavailable IDs are skipped. Linked cases include the earlier stem for context.')
  el(how,'b','Up to 100 questions per session.')
  const examInfo=el(main,'p','Exam Mode allows 90 seconds per question. The clock keeps running after you exit. Answers and explanations appear when the session ends.','examInfo')
  function swap(c){
   customMode=c
   if(c)request?.abort()
   activate(standard,!c);activate(custom,c)
   left.hidden=fields.hidden=c;guide.hidden=customFields.hidden=!c
   refresh()
  }
  function refresh(){
   const q=search.value.toLowerCase().trim()
   const terms=q.split(',').map(s=>s.trim()).filter(Boolean)
   const needs=!customMode&&!!q&&!/^\d+$/.test(q)
   setup.hidden=!needs||!!stems
   if(!setup.hidden&&!request)help.textContent='Enable private stem search on this browser. The first search reads the bank text (about 20 MB) and saves an encrypted index.'
   warn.textContent=''
   if(customMode){
    const input=[...new Set(ids.value.split(/[\s,;]+/).filter(Boolean))]
    matched=input.filter(x=>byId.has(x))
    idCount.textContent=matched.length+' / 100'+(input.length>matched.length?' · '+(input.length-matched.length)+' unavailable':'')
    if(matched.length>100)warn.textContent='Use up to 100 IDs.'
   }else{
    matched=index.filter(row=>{
     const {id,figure,table}=row,r=recent[id]
     if((marked()&&!state.flags[id])||(images()&&!figure)||(notes()&&!state.notes[id]))return false
     if(prev&&!prev.list.includes(id))return false
     if(source==='With images'&&!figure||source==='With tables'&&!table||source==='Text only'&&(figure||table))return false
     if(pool==='Not yet answered'&&r||pool==='Answered'&&!r||pool==='Correct'&&!r?.correct||pool==='Incorrect'&&r?.correct!==false)return false
     if(!q)return true
     if(!needs)return id===q
     return stems&&terms.some(term=>stems.get(id)?.toLowerCase().includes(term))
    })
    if(groups.length){
     categoryPool=matched;searchPending=needs&&!stems
     matched=categoryPool.filter(row=>acceptsOthers(row))
     pop?.recount?.()
    }
    if(levelRows.size){
     // Counts reflect the other criteria so further levels can always be added.
     const counts=[0,0,0,0,0,0]
     for(const row of matched)counts[row.hammerLevel||0]++
     for(const [n,{box,total}] of levelRows){
      total.textContent=counts[n].toLocaleString('en-US')
      box.disabled=!counts[n]&&!box.checked
      box.setAttribute('aria-description',total.textContent+' available')
     }
     if(selectedLevels.size)matched=matched.filter(row=>selectedLevels.has(row.hammerLevel||0))
    }
    matched=matched.map(x=>x.id)
    availability.textContent=needs&&!stems?'Search not ready':'of '+matched.length.toLocaleString('en-US')+' available'
    if(!count.value||!count.checkValidity())warn.textContent='Choose 1–100 questions.'
    else if(!matched.length&&!(needs&&!stems))warn.textContent='No questions match these filters.'
    else if(matched.length&&matched.length<+count.value)warn.textContent='Starting with all '+matched.length+' matches.'
   }
   start.disabled=working||!!problem||!matched.length||(customMode?matched.length>100:!count.value||!count.checkValidity())
  }
  function begin(){
   if(start.disabled||working||problem)return
   working=true;start.disabled=true
   const list=[...matched]
   if(!customMode){
    for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
    list.length=Math.min(list.length,Number(count.value))
    for(const id of list.slice()){
     const earlier=String(byId.get(id)?.preceding)
     if(list.includes(earlier)&&list.indexOf(earlier)>list.indexOf(id)){
      list.splice(list.indexOf(earlier),1);list.splice(list.indexOf(id),0,earlier)
     }
    }
   }
   const now=Date.now()
   active={title:name.value.trim()||suggestion,created:now,list,timed,pos:0,responses:{},draft:{},end:timed?now+90000*list.length:0,done:false}
   state.tests.push(active);save();show()
  }
  metadataView=kind=>{if(kind==='levels')showLevels();else showGroups();refresh()}
  swap(!!initial);setMode(false)
 }


 const item=async id=>{
  if(questions.has(id))return questions.get(id)
  const q=await api.question(id);check()
  questions.set(id,q)
  if(questions.size>120)questions.delete(questions.keys().next().value)
  return q
 }
 function jump(pos){
  if(!active||pos<0||pos>=active.list.length)return
  if(innerWidth<860)railClosed=true
  clockStop?.();active.pos=pos
  if(!active.done)save()
  show()
 }
 function end(skip=false){
  const t=active
  if(!t||t.done)return
  if(!skip&&!confirm('Finish this session with '+answered(t)+' of '+t.list.length+' submitted? Unsubmitted choices will not count.'))return
  clockStop?.();t.done=true;save();dash()
 }
 function enlarge(src,caption){
  const box=overlay('Image','zoom'),tools=box.firstChild
  const pic=el(el(box,'div','','viewport'),'img');pic.alt=caption;pic.src=src
  let factor=100
  function set(value){factor=Math.max(25,Math.min(500,value));pic.style.width=factor+'%'}
  btn(tools,'−',()=>set(factor-25),'outline','Zoom out')
  btn(tools,'+',()=>set(factor+25),'outline','Zoom in')
  btn(tools,'Reset',()=>set(100),'outline','Reset zoom')
  pic.onclick=()=>set(factor===100?200:100)
  set(factor);el(box,'small',caption)
 }
 async function figure(parent,pic,visible,gen){
  const target=el(parent,'figure','Opening image…')
  async function draw(){
   if(!alive||gen!==epoch)return
   target.textContent='Opening image…'
   try{
    if(!pictures.has(pic.hash))pictures.set(pic.hash,api.image(pic.hash,pic.chunks))
    const blob=await pictures.get(pic.hash)
    check();if(gen!==epoch)return
    const url=URL.createObjectURL(blob);urls.push(url)
    target.replaceChildren()
    const b=btn(target,'',()=>enlarge(url,img.alt),'image','Enlarge image')
    const img=el(b,'img');img.alt=visible&&pic.caption||'Question figure';img.src=url
    icon(el(b,'span'),'expand')
    await img.decode()
    if(visible&&pic.caption)el(target,'figcaption',pic.caption)
    return true
   }catch{
    if(gen!==epoch||!alive)return
    pictures.delete(pic.hash)
    target.textContent='Image unavailable. '
    btn(target,'Retry',()=>{if(visible)draw();else show()},'link')
    return false
   }
  }
  return draw()
 }
 function labPanel(){
  const box=overlay('Lab values')
  const search=label(el(box,'input'),'Find a lab test');search.placeholder='Search lab values'
  const table=el(box,'table')
  search.oninput=()=>{
   table.replaceChildren()
   for(const [test,value] of labs){
    if(!test.toLowerCase().includes(search.value.trim().toLowerCase()))continue
    const tr=el(table,'tr');el(tr,'td',test);el(tr,'td',value)
   }
  }
  search.oninput();search.focus()
  el(box,'small','JJ QBank reference ranges. Use values supplied in the question when provided.')
 }
 function editNote(id,b){
  const box=overlay('Question #'+id),note=label(el(box,'textarea'),'My notes')
  note.maxLength=3000;note.placeholder='Add your notes here…';note.value=state.notes[id]||''
  note.oninput=()=>{
   if(note.value.trim())state.notes[id]=note.value;else delete state.notes[id]
   b.classList.toggle('on',!!state.notes[id]);dirty=true
   clearTimeout(editorTimer);editorTimer=setTimeout(save,600);savedStatus()
  }
  btn(box,'Done',()=>{flush();closePop()},'primary');note.focus()
 }
 function time(n){n=Math.max(0,Math.floor(n/1000));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
 function clocks(t,id,side,small){
  const line=el(side,'div','','time')
  icon(line,'clock')
  const session=el(line,'span'),total=el(session,'strong')
  el(session,'small',t.timed&&!t.done?'Remaining':'Session')
  const question=el(line,'span'),duration=el(question,'strong')
  el(question,'small','Question')
  let at=Date.now(),paused=false,elapsed=t.spent?.[id]||0,base=Object.values(t.spent||{}).reduce((a,b)=>a+b,0)
  function delta(){return paused||t.done?0:Date.now()-at}
  function render(){
   const remaining=t.end-Date.now()
   total.textContent=t.timed&&!t.done?time(remaining+999):time(base+delta())
   duration.textContent=time(elapsed+delta())
   small.textContent=t.timed&&!t.done?total.textContent:(t.pos+1)+' / '+t.list.length
   if(t.timed&&!t.done&&remaining<=0)end(true)
  }
  if(!t.done){
   clockStop=()=>{
    if(!paused){const d=delta();elapsed+=d;base+=d;at=Date.now();(t.spent??={})[id]=elapsed}
   }
   if(!t.timed){
    const pause=btn(line,'Ⅱ',()=>{clockStop();at=Date.now();paused=!paused;pause.textContent=paused?'▶':'Ⅱ';label(pause,paused?'Resume timer':'Pause timer')},'','Pause timer')
   }
   tick=setInterval(render,500)
  }
  render()
 }
 async function show(){
  const t=active,id=t.list[t.pos]
  top();host.focus({preventScroll:true});back=()=>{clockStop?.();dash()}
  const gen=epoch
  if(t.timed&&!t.done&&Date.now()>=t.end){end(true);return}
  const layout=el(view,'div','','exam')
  const side=el(layout,'aside'),sideTop=el(side,'div','','sideTop')
  el(sideTop,'div',title(t));el(sideTop,'p',answered(t)+'/'+t.list.length)
  el(el(sideTop,'div','','meter'),'div').style.width=answered(t)/t.list.length*100+'%'
  const rail=el(side,'div','','rail')
  const toggle=btn(layout,'',()=>toggleRail(!railClosed),'railToggle','Hide sidebar')
  function toggleRail(hidden){
   railClosed=hidden;layout.classList.toggle('folded',hidden)
   toggle.replaceChildren();icon(toggle,hidden?'right':'left');label(toggle,hidden?'Show sidebar':'Hide sidebar')
   side.inert=hidden
  }
  toggleRail(railClosed)
  btn(layout,'',()=>toggleRail(true),'shade','Close sidebar')
  function list(){
   rail.replaceChildren()
   t.list.forEach((x,i)=>{
    const r=t.responses[x],rated=r&&(!t.timed||t.done),q=questions.get(x)
    const b=btn(rail,'',()=>jump(i),i===t.pos?'current':'','Question '+(i+1)+(state.flags[x]?' · Marked':''))
    if(i===t.pos)b.setAttribute('aria-current','step')
    el(b,'span',rated?(r.correct?'✓':'×'):(r?'●':q?'•':''),'dot '+(rated?(r.correct?'yes':'no'):''))
    el(b,'span',String(i+1),'number')
    el(b,'span',q?questionText(q.stem).replace(/\s+/g,' ').slice(0,78):'','short')
    const level=byId.get(x)?.hammerLevel
    if(Number.isInteger(level)&&level>=1&&level<=5){
     b.title='Difficulty · '+levelName(level)
     b.setAttribute('aria-description',b.title)
     hammers(b,level)
    }
    if(state.flags[x])icon(el(b,'span','','flag'),'flag')
   })
   const current=rail.querySelector('.current')
   if(current)rail.scrollTop=current.offsetTop-rail.clientHeight/2
  }
  list()
  metadataView=kind=>{if(kind==='levels')list()}
  const body=el(layout,'div','','content'),page=el(body,'div','','sheet')
  const card=el(page,'article','','paper')
  const line=el(card,'div','','idbar')
  el(line,'span','ID: '+id);const small=el(line,'span','','mobileTime')
  const size=btn(line,'ᴀA',()=>{fontSize=fontSize===16?18:fontSize===18?20:16;card.style.setProperty('--size',fontSize+'px')},'','Change text size')
  size.title='Change text size';card.style.setProperty('--size',fontSize+'px')
  const foot=el(view,'footer','','examFoot')
  btn(foot,'Exit session',back)
  icon(btn(foot,'Previous',()=>jump(t.pos-1)),'left').disabled=!t.pos
  const last=t.pos===t.list.length-1
  const next=btn(foot,last?(t.done?'Finish review':'Finish'):(t.responses[id]||t.done?'Next':'Skip'),()=>{if(!last)jump(t.pos+1);else if(t.done)back();else end()})
  if(!last)icon(next,'right',true)
  if(t.responses[id]||t.done)next.className='next'
  const loading=el(card,'div','Opening question…','pad')
  try{
   const q=await item(id),prev=q.preceding?await item(String(q.preceding)):null
   if(!alive||gen!==epoch)return
   loading.remove();list()
   const r=t.responses[id],reveal=!!(t.done||(!t.timed&&r))
   const textBox=el(card,'div','','stem')
   const media=[]
   function stem(p,main){
    const block=el(textBox,'div','',p.pics.length?'withFigure':'')
    const text=el(block,'div')
    const paint=on=>{
     text.replaceChildren()
     const custom=main?t.highlights?.[id]||[]:[]
     richPart(text,{...p,marks:[...(on?p.marks||[]:[]),...custom]},{el,mark:on||!!custom.length})
    }
    paint(reveal&&main&&hasMarks)
    for(const pic of p.pics)media.push(figure(block,pic,reveal,gen))
    return paint
   }
   const hasMarks=(q.stem.marks||[]).some(m=>m?.trim().length>1)
   if(prev){el(textBox,'h4','Earlier case');stem(prev.stem,false)}
   const paint=stem(q.stem,true)
   const strip=el(card,'div','','strip')
   const tool=(p,l,i,fn)=>icon(btn(p,l,fn,'tool'),i)
   let keyOn=reveal&&hasMarks
   const keyInfo=tool(strip,'Key info','key',()=>{keyOn=!keyOn;paint(keyOn);keyInfo.classList.toggle('on',keyOn);keyInfo.setAttribute('aria-pressed',keyOn)})
   keyInfo.hidden=t.timed&&!reveal;keyInfo.classList.toggle('on',keyOn);keyInfo.disabled=!hasMarks
   if(!hasMarks)keyInfo.hidden=true
   const highlight=tool(strip,'Highlight','note',()=>{
    const selection=root.getSelection?.()||window.getSelection()
    const value=selection?.toString().trim()||''
    const highlights=(t.highlights??={})[id]??=[]
    if(value&&value.length<=480&&q.stem.text.includes(value)&&!highlights.includes(value)&&highlights.length<30){
     highlights.push(value);selection.removeAllRanges();paint(keyOn);save();return
    }
    const box=overlay('Highlights')
    el(box,'p','Select text in the question, then choose Highlight. You can save up to 30 highlights per question.')
    if(highlights.length){
     const list=el(box,'div')
     for(const phrase of highlights)btn(list,'×  '+phrase,()=>{
      highlights.splice(highlights.indexOf(phrase),1);paint(keyOn);save();closePop()
     },'radio')
     btn(box,'Clear my highlights',()=>{highlights.length=0;paint(keyOn);save();closePop()},'outline')
    }
   })
   highlight.onmousedown=e=>e.preventDefault()
   const tip=tool(strip,'Attending tip','tip',()=>{help.hidden=!help.hidden;tip.classList.toggle('on',!help.hidden);tip.setAttribute('aria-expanded',!help.hidden)})
   tip.hidden=(!reveal&&t.timed)||!(q.tip.text||q.tip.pics.length||q.tip.tables.length)
   if(labs.length)tool(strip,'Labs','labs',labPanel)
   el(strip,'span','','spacer')
   const note=tool(strip,'Add notes','note',()=>editNote(id,note));note.classList.toggle('on',!!state.notes[id])
   const flag=tool(strip,'Mark','flag',()=>{
    if(state.flags[id])delete state.flags[id];else state.flags[id]=true
    flag.classList.toggle('on',!!state.flags[id]);flag.setAttribute('aria-pressed',!!state.flags[id]);list();save()
   })
   flag.classList.toggle('on',!!state.flags[id]);flag.setAttribute('aria-pressed',!!state.flags[id])
   const help=el(card,'div','','tip');help.hidden=!reveal||tip.hidden;tip.classList.toggle('on',!help.hidden)
   if(!tip.hidden){icon(help,'tip');richPart(el(help,'div'),q.tip,{el})}
   const answers=el(card,'div','','answers')
   let selected=t.draft[id]||r?.letter,submitted=false,ready=!media.length
   const buttons=[],panes=[],struck=new Set(t.cross?.[id]||[])
   function update(){
    for(const [b,l,cross] of buttons){
     b.disabled=!reveal&&!ready
     b.classList.toggle('picked',!reveal&&l===selected)
     b.classList.toggle('crossed',!reveal&&struck.has(l))
     b.setAttribute('aria-pressed',l===selected)
     if(cross)cross.setAttribute('aria-pressed',struck.has(l))
    }
    if(!reveal){submit.disabled=!selected||!ready||submitted;submit.title=ready?'':'Wait for the question image or retry it.'}
   }
   for(const a of q.answers){
    const l=a.letter
    const row=el(answers,'div','','answer'+(reveal?l===q.answer?' correct':l===r?.letter?' incorrect':' neutral':''))
    const choice=btn(row,'',()=>{
     if(reveal){toggleWhy(!details.hidden);return}
     if(!ready||submitted)return
     if(t.timed&&Date.now()>=t.end)return end(true)
     struck.delete(l);(t.cross??={})[id]=[...struck]
     t.draft[id]=selected=l;update();save()
    },'choice',l+'. '+questionText(a.option))
    el(choice,'span',l,'letter')
    richPart(el(choice,'div'),a.option,{el})
    if(reveal)el(choice,'span',l===q.answer?'✓':l===r?.letter?'×':'−','verdict')
    let cross
    if(!reveal){
     const strike=()=>{
      if(struck.has(l))struck.delete(l);else struck.add(l)
      if(struck.has(l)&&l===selected){delete t.draft[id];selected=null}
      ;(t.cross??={})[id]=[...struck];update();save()
     }
     cross=btn(row,'×',strike,'strike','Strike out '+l)
     choice.oncontextmenu=e=>{e.preventDefault();strike()}
    }
    buttons.push([choice,l,cross])
    const details=el(answers,'div','','why');details.hidden=true
    function toggleWhy(hide){
     if(!reveal)return
     details.hidden=hide;choice.setAttribute('aria-expanded',!hide)
     if(!hide&&!details.hasChildNodes()){
      richPart(details,a.why,{el})
      for(const pic of a.why.pics)figure(details,pic,true,gen)
     }
    }
    if(reveal){panes.push({details,toggleWhy});toggleWhy(l!==q.answer&&l!==r?.letter)}
   }
   const actions=el(page,'div','','actions')
   let submit
   if(!reveal){
    if(!t.timed)tool(actions,'Show answer','explain',()=>{
     if(!ready||!confirm('Reveal this answer? It will be recorded as an incorrect attempt.'))return
     selected=null;delete t.draft[id];commit(true)
    })
    submit=btn(actions,t.timed?'Save answer':'Submit answer',()=>commit(),'primary')
   }else{
    const all=tool(actions,'Show all explanations','explain',()=>{
     const hide=panes.every(x=>!x.details.hidden);panes.forEach(x=>x.toggleWhy(hide))
     all.lastChild.textContent=hide?'Show all explanations':'Hide explanations'
     label(all,all.lastChild.textContent)
    })
    el(actions,'span','','spacer')
    tool(actions,'Show stats','stats',()=>{
     const box=overlay('Question statistics')
     const attempts=state.tests.filter(s=>s.done||!s.timed).map(s=>s.responses[id]).filter(Boolean)
     el(box,'p',attempts.length+' submitted · '+attempts.filter(s=>s.correct).length+' correct')
     el(box,'p','Correct answer · '+q.answer+(r?.letter?'     Your answer · '+r.letter:''))
     el(box,'small','Your JJ QBank attempts only.')
    })
   }
   function attribution(){
    if(!reveal||!groups.length||card.querySelector('.questionCategories'))return
    const details=el(card,'details','','questionCategories')
    el(details,'summary','Question categories')
    for(const g of groups){
     const row=el(details,'p'),labels=g.members.get(id)?.map(i=>g.labels[i])
     el(row,'b',g.title+' · ');row.append(labels?.join(', ')||'Unmapped')
    }
   }
   attribution()
   metadataView=kind=>{if(kind==='levels')list();else attribution()}
   function commit(revealed=false){
    if(submitted||(!selected&&!revealed)||!ready||reveal||gen!==epoch||pop)return
    if(t.timed&&Date.now()>=t.end)return end(true)
    submitted=true;clockStop?.()
    t.responses[id]={letter:selected||'',correct:selected===q.answer}
    save()
    if(t.timed&&!last)jump(t.pos+1);else show()
   }
   update()
   host.onkeydown=e=>{
    e.stopPropagation()
    if(pop||gen!==epoch||['TEXTAREA','INPUT','SELECT'].includes(root.activeElement?.tagName)||e.metaKey||e.ctrlKey||e.altKey||e.repeat)return
    const focused=root.activeElement
    if(e.key==='Enter'&&(!focused||buttons.some(([b])=>b===focused))){
     e.preventDefault();if(reveal&&!last)jump(t.pos+1);else commit()
    }else if(e.key==='ArrowLeft'&&t.pos>0){e.preventDefault();jump(t.pos-1)}
    else if(e.key==='ArrowRight'&&!last){e.preventDefault();jump(t.pos+1)}
    else if(!reveal&&/^[a-l]$/i.test(e.key)){const b=buttons.find(([,l])=>l===e.key.toUpperCase())?.[0];b?.focus({preventScroll:true});b?.click()}
   }
   clocks(t,id,side,small)
   if(media.length){
    const results=await Promise.all(media)
    if(!alive||gen!==epoch)return
    ready=results.every(Boolean);update()
   }
  }catch{
   if(!alive||gen!==epoch)return
   card.replaceChildren()
   const text=el(card,'div','Could not load this question. Your session is still open. ','pad')
   btn(text,'Retry',show,'primary')
  }
 }
 await load()


}
