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
 const res=await progress.transaction(old=>check()&&(old?.rev||0)===rev?row:undefined,undefined,false)
 if(!res.committed)throw Error('Conflict')
 }
 }}
}
export async function launch({uid,key,privateKey,store,allowed,onReady,onExit,testIndex}){
 if(!allowed()||!uid||uid.includes('/')||key.extractable)throw Error('Access')
 const host=document.createElement('dialog'),root=host.appendChild(document.createElement('div')).attachShadow({mode:'closed'})
 host.style='padding:0;border:none;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;background:#f2f5f8'
 document.body.append(host);host.showModal()
 const css=document.createElement('style'),view=document.createElement('div')
 css.textContent=`
 *{box-sizing:border-box}div{font:16px/1.55 Lato,Arial,sans-serif;color:#183349}header,footer,nav{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
 header,footer{padding:12px 3%;background:#1c5087;color:white}header strong{font-size:19px;margin-right:auto}header span{color:#91eadc}
 button,select,input,textarea{font:inherit;color:#195586;background:white;border:1px solid #ccdbe7;border-radius:7px;padding:8px 13px;cursor:pointer}
 button:hover,button.on{background:#e5f2ff;border-color:#2379bd}button:disabled{opacity:.55;cursor:default}
 button.primary{background:#206aa9;color:white;border-color:#206aa9}main{max-width:1000px;margin:28px auto;padding:0 18px}
 section,article,aside{background:white;border:1px solid #dfe7ed;border-radius:12px;padding:22px;margin-bottom:15px;overflow-wrap:anywhere}
 h1,h2,h3,p{margin:0 0 14px}small{color:#50718a}article p{white-space:pre-wrap}article{font-size:17px}
 .exam{display:grid;grid-template-columns:240px minmax(0,872px);gap:20px;justify-content:center;padding:18px 18px 95px}
 aside{align-self:start;max-height:72vh;overflow:auto;position:sticky;top:10px;padding:10px}
 aside button,.choice{display:block;text-align:left;width:100%;margin:6px 0}
 .choice.good{background:#dff5eb;border-color:#268064}.choice.bad{background:#ffebe9;border-color:#bc5047}
 footer{position:fixed;bottom:0;left:0;right:0;justify-content:space-between}img{max-width:100%;max-height:450px;display:block;margin:10px auto;cursor:zoom-in}
 table{border-collapse:collapse;display:block;overflow:auto;margin:12px 0}td{padding:5px 10px;border:1px solid #ccdbe7}
 textarea{width:100%;cursor:text}details{padding:10px;border-bottom:1px solid #ddd}summary{cursor:pointer;font-weight:bold}
 .zoom{position:fixed;inset:0;background:#102437f5;color:white;overflow:auto;padding:15px;z-index:2}.zoom nav{position:sticky;top:0}.zoom img{max-width:none;max-height:none}
 @media(max-width:720px){.exam{display:block;padding:8px 8px 135px}aside{position:static;white-space:nowrap;padding:4px}aside button{display:inline;width:auto}article,section{padding:13px}button{padding:7px}header,footer{font-size:14px}main{margin-top:14px}}
 `
 root.append(css,view)
 let noteTimer,alive=true,epoch=0,urls=[],revision=0,saving=Promise.resolve(),failed=false,tick,zoom,info=false
 onReady?.(destroy)
 function check(){if(!alive||!allowed()){destroy();throw Error('Expired')}}
 function clear(){host.onkeydown=e=>e.stopPropagation();epoch++;clearInterval(tick);urls.forEach(x=>URL.revokeObjectURL(x));urls=[];view.replaceChildren();zoom=null;host.scrollTop=0}
 function destroy(){clearTimeout(noteTimer);if(alive){alive=false;clear();host.remove();onExit?.()}}
 host.addEventListener('cancel',e=>{e.preventDefault();if(zoom){zoom.remove();zoom=null}else exit()})
 host.onkeydown=e=>e.stopPropagation()
 const path='ambossNotes/'+uid+'/sessions/current',api=archive({key,release,assertAccess:check,read:p=>store.read(p)})
 const el=(p,t,v='',cls='')=>{const a=document.createElement(t);a.textContent=v;a.className=cls;p.append(a);return a}
 function btn(p,label,fn,cls=''){const b=el(p,'button',label,cls);b.onclick=()=>{check();fn()};return b}
 function fail(){clearTimeout(noteTimer);if(!alive)return;clear();failed=true;const m=el(view,'main');el(m,'h2','Could not open or save this session');el(m,'p','Check access and connection. Another tab may have updated the session. Recent changes may be unsaved.');btn(m,'Close',destroy)}
 let state={tests:[],notes:{},flags:{}},index,active,indicator
 async function exit(){flush();await saving;if(!failed)destroy()}
 function flush(){if(noteTimer)save()}
 function save(){
 if(active&&state.tests.includes(active))active.updated=Date.now()
 clearTimeout(noteTimer);noteTimer=null
 const bytes=enc.encode(JSON.stringify(state))
 indicator.textContent='Saving…'
 const job=saving=saving.then(async()=>{
 if(failed)return
 check();if(bytes.length>900000)throw Error('Size')
 const d=await seal(privateKey,'progress-v1',path+'/'+(revision+1),bytes)
 check();await store.save(path,d,revision);revision++
 if(alive&&!noteTimer&&job===saving)indicator.textContent='Saved'
 }).catch(fail)
 }
 function top(){
 check();flush();clear();const h=el(view,'header');el(h,'strong','JJ QBank   /   AMBOSS');el(h,'span','Owner preview')
 indicator=el(h,'small','');indicator.style.color='white';btn(h,'Question banks',exit)
 return h
 }
 const answered=t=>Object.keys(t.responses).length
 const grade=t=>Object.values(t.responses).filter(r=>r.correct).length
 function dash(){
 top();const m=el(view,'main');el(m,'h1','Step 1')
 const latest={}
 for(const t of state.tests)if(t.done||!t.timed)Object.assign(latest,t.responses)
 const ids=Object.keys(latest),right=ids.filter(id=>latest[id].correct).length
 const s=el(m,'section');el(s,'h2',index.length.toLocaleString('en-US')+' review questions')
 el(s,'p',ids.length+' attempted   ·   '+(ids.length?Math.round(100*right/ids.length)+'% correct':'No answers yet')+'   ·   '+Object.keys(state.flags).length+' marked')
 el(s,'small','Latest answer per question. Timed results appear when the block ends.')
 const b=el(m,'section');el(b,'h2','Create test');const row=el(b,'nav')
 function select(title,options){const a=el(row,'select');a.ariaLabel=title;for(const o of options)el(a,'option',o);return a}
 const filter=select('Pool',['Unused','All','Incorrect','Marked','Answered','With images','With tables'])
 const mode=select('Mode',['Tutor','Timed'])
 const count=el(row,'input');Object.assign(count,{type:'number',min:1,max:40,value:10,ariaLabel:'Questions'});count.style.width='80px'
 const search=el(row,'input');search.placeholder='Question ID';search.style.width='140px'
 const msg=el(b,'p')
 btn(row,'Start test',()=>{
 let pool=index.filter(({id,figure,table})=>(!search.value||id===search.value.trim())&&[!latest[id],true,latest[id]?.correct===false,state.flags[id],latest[id],figure,table][filter.selectedIndex])
 if(!count.value||!count.checkValidity()||!pool.length){msg.textContent='Choose 1–40 questions from a matching pool.';return}
 for(let i=pool.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 const list=pool.slice(0,+count.value).map(x=>x.id),timed=mode.selectedIndex===1
 active={list,timed,pos:0,responses:{},draft:{},end:timed?Date.now()+90000*list.length:0,done:false}
 state.tests.push(active);save();show()
 },'primary')
 el(b,'small','Up to 40 per block. Timed mode allows 90 seconds per item and keeps running outside the exam.')
 const notes=el(m,'section');el(notes,'h2','Notebook')
 for(const [id,note] of Object.entries(state.notes)){btn(notes,'Open #'+id,()=>{active={list:[id],pos:0,done:true,responses:{},draft:{}};show()});el(notes,'p',note)}
 if(!Object.keys(state.notes).length)el(notes,'small','Notes will appear here with links to their questions.')
 const history=el(m,'section');el(history,'h2','Previous tests')
 state.tests.forEach((t,i)=>{
 const n=el(history,'nav');el(n,'p','Test '+(i+1)+' · '+(t.timed?'Timed':'Tutor')+' · '+answered(t)+'/'+t.list.length+' answered'+(t.done?' · '+grade(t)+' correct':''))
 btn(n,t.done?'Review':'Resume',()=>{active=t;show()})
 })
 }
 function enlarge(src,caption){
 zoom=el(view,'div','','zoom');const bar=el(zoom,'nav'),img=el(zoom,'img');img.src=src;img.alt=caption
 let size=100;const scale=n=>{size=Math.min(400,Math.max(35,n));img.style.width=size+'%'}
 scale(size);btn(bar,'−',()=>scale(size-25));btn(bar,'+',()=>scale(size+25));btn(bar,'Reset',()=>scale(100));btn(bar,'Close',()=>{zoom.remove();zoom=null}).focus();el(zoom,'p',caption)
 }
 async function show(){
 try{
 const t=active,id=t.list[t.pos],h=top(),gen=epoch
 const clock=el(h,'span')
 function finish(){t.done=true;save();dash()}
 if(t.timed&&!t.done){
 const update=()=>{const s=Math.ceil((t.end-Date.now())/1000);if(s<=0)return finish();clock.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
 tick=setInterval(update,500);update();if(t.done)return
 }
 el(view,'main','Opening question…')
 const q=await api.question(id),prev=q.preceding?await api.question(String(q.preceding)):null
 const pics=new Map()
 for(const part of [prev?.stem,q.stem,q.tip,...q.answers.flatMap(a=>[a.option,a.why])].filter(Boolean))
 for(const pic of part.pics)if(!pics.has(pic.hash))pics.set(pic.hash,await api.image(pic.hash,pic.chunks))
 check();if(gen!==epoch)return
 view.lastChild.remove()
 const frame=el(view,'div','','exam'),side=el(frame,'aside'),a=el(frame,'article'),r=t.responses[id],reveal=t.done||(!t.timed&&r)
 function go(i){t.pos=i;save();show()}
 t.list.forEach((x,i)=>btn(side,(i+1)+(state.flags[x]?' ★':'')+(t.responses[x]?' •':'')+(innerWidth>720?'   #'+x:''),()=>go(i),i===t.pos?'on':''))
 function part(parent,p,mark=false){
 const para=el(parent,'p');let text=questionText(p)
 if(info&&mark)for(const phrase of p.marks||[]){
 const i=text.indexOf(phrase);if(i<0||!phrase)continue
 para.append(text.slice(0,i));el(para,'mark',phrase);text=text.slice(i+phrase.length)
 }
 para.append(text)
 for(const rows of p.tables){const table=el(parent,'table');for(const cells of rows){const tr=el(table,'tr');for(const c of cells)el(tr,'td',c)}}
 for(const pic of p.pics){
 const img=el(parent,'img'),url=URL.createObjectURL(pics.get(pic.hash));urls.push(url);img.src=url;img.alt=(reveal&&pic.caption)||'Question figure';img.onclick=()=>enlarge(url,img.alt)
 if(reveal&&pic.caption)el(parent,'small',pic.caption)
 }
 }
 const tools=el(a,'nav');el(tools,'strong','Item '+(t.pos+1)+' of '+t.list.length+'   ·   #'+id)
 btn(tools,state.flags[id]?'★ Marked':'☆ Mark',()=>{if(state.flags[id])delete state.flags[id];else state.flags[id]=true;save();show()})
 if(q.stem.marks.length)btn(tools,'Key info',()=>{info=!info;show()},info?'on':'')
 if((q.tip.text||q.tip.pics.length||q.tip.tables.length)&&!t.timed){const tip=el(a,'details');el(tip,'summary','Attending tip');part(tip,q.tip)}
 if(prev){el(a,'h3','Earlier case');part(a,prev.stem)}
 part(a,q.stem,true)
 let chosen=t.draft[id]||r?.letter,buttons=[]
 for(const item of q.answers){
 const l=item.letter,b=btn(a,l+'. ',()=>{chosen=l;t.draft[id]=l;save();buttons.forEach(x=>x.classList.toggle('on',x===b));submit.disabled=false},'choice'+(reveal&&l===q.answer?' good':reveal&&l===r?.letter?' bad':l===chosen?' on':''))
 buttons.push(b);b.disabled=!!reveal;b.style.opacity='1';part(b,item.option)
 }
 function commit(){
 if(!chosen||reveal||gen!==epoch||zoom)return
 if(t.timed&&Date.now()>=t.end)return finish()
 t.responses[id]={letter:chosen,correct:chosen===q.answer};save()
 if(t.timed&&t.pos<t.list.length-1)go(t.pos+1);else show()
 }
 const submit=btn(a,t.timed?'Save answer':'Submit answer',commit,'primary');submit.disabled=!chosen;submit.hidden=!!reveal
 host.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&!e.repeat&&!['TEXTAREA','SUMMARY','INPUT'].includes(root.activeElement?.tagName)&&(!root.activeElement||buttons.includes(root.activeElement))){e.preventDefault();commit()}}
 if(reveal){
 el(a,'h3',(r?(r.correct?'Correct':'Incorrect'):'Review')+' · Answer '+q.answer)
 if(t.timed&&(q.tip.text||q.tip.pics.length||q.tip.tables.length))part(a,q.tip)
 btn(a,'Show all explanations',()=>a.querySelectorAll('details').forEach(d=>d.open=true))
 for(const item of q.answers){const d=el(a,'details');el(d,'summary','Choice '+item.letter);d.open=item.letter===q.answer||item.letter===r?.letter;part(d,item.why)}
 }
 el(a,'h3','My notes');const note=el(a,'textarea');note.maxLength=3000;note.value=state.notes[id]||''
 note.oninput=()=>{if(note.value.trim())state.notes[id]=note.value;else delete state.notes[id];clearTimeout(noteTimer);indicator.textContent="Editing…";noteTimer=setTimeout(save,600)}
 const f=el(view,'footer');btn(f,'Dashboard',dash);btn(f,'Previous',()=>go(t.pos-1)).disabled=!t.pos
 if(t.pos<t.list.length-1)btn(f,'Next',()=>go(t.pos+1))
 if(!t.done)btn(f,'End test',()=>{if(confirm('Finish with '+answered(t)+' of '+t.list.length+' answers submitted?'))finish()})
 }catch{if(alive)fail()}
 }
 try{
 top();el(view,'main','Opening encrypted bank…')
 const data=await store.read('ambossStage/r18/manifest/index')
 index=JSON.parse(dec.decode(await open(key,release,'manifest/index',data)))
 const doc=await store.read(path)
 if(doc){revision=doc.rev;state=JSON.parse(dec.decode(await open(privateKey,'progress-v1',path+'/'+revision,doc)))}
 check();if(Number.isInteger(testIndex)&&state.tests[testIndex]){active=state.tests[testIndex];await show()}else dash()
 }catch{fail()}
 return destroy
}
