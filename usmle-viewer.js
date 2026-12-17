export async function mount(auth,ownerHash,host,endpoint=''){
 const user=auth.currentUser
 const enc=new TextEncoder()
 const email=user?.email?.toLowerCase()
 const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('')
 if(!user?.emailVerified||!email||await hash(email)!==ownerHash)return
 const valid=()=>auth.currentUser?.uid===user.uid&&auth.currentUser?.emailVerified&&auth.currentUser.email.toLowerCase()===email
 const identity=async()=>{const result=await user.getIdTokenResult(true);if(!valid()||result.signInProvider!=='google.com'||result.claims.email_verified!==true||result.claims.email?.toLowerCase()!==email)throw Error('identity');return result.token}
 try{await identity()}catch{return}
 if(!valid())return
 const launch=document.createElement('button');launch.textContent='USMLE';launch.type='button';host.append(launch)
 const dialog=document.createElement('dialog');document.body.append(dialog)
 dialog.style='width:min(960px,94vw);max-height:92dvh;padding:0;border:none;border-radius:16px;background:#f3f6fa;color:#142a44'
 const container=document.createElement('div');dialog.append(container);const root=container.attachShadow({mode:'open'})
 root.innerHTML=`<style>
 *{box-sizing:border-box}section{font:16px/1.55 system-ui;padding:clamp(14px,3vw,32px)}header,.row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header{justify-content:space-between;margin-bottom:20px}h2,h3,p{margin:0 0 12px}small{color:#49647a}button,input,select{font:inherit;border:1px solid #bdcbd6;border-radius:8px;padding:9px;background:white;color:inherit;max-width:100%;min-width:0}select,input{flex:1 1 155px}button{cursor:pointer}button:hover{border-color:#087a78}button:disabled{cursor:default;opacity:.65}button.primary{background:#056663;color:white;border-color:#056663}label{display:block;margin-bottom:16px}article,form{background:white;padding:20px;border-radius:12px;margin:18px 0}form{max-width:580px;margin:auto}p{white-space:pre-wrap;overflow-wrap:anywhere}img{display:block;max-width:100%;height:auto;margin:12px auto}button.choice{display:block;text-align:left;width:100%;margin:8px 0;white-space:pre-wrap}button.right{background:#d4f6ec;border-color:#19805c}button.wrong{background:#ffe5df;border-color:#af4634}strong{color:#096863}.warning{color:#a43925}[hidden]{display:none!important}
 </style><section><header><div><small>JJ QBANK / PRIVATE STUDY</small><h2>USMLE</h2></div><button id="close">Lock & close</button></header>
 <form><h3>Mehlman · Step 1</h3><p id="saved" role="status"></p><button hidden id="forget" type="button">Remove saved vault</button><label id="parts">First use · Select all four USMLE-Vault ZIPs together, without extracting them.<br><input type="file" multiple accept=".zip" id="files"></label><label id="rememberRow"><input id="remember" type="checkbox" checked> Save encrypted files on this device (about 1 GB). Leave unchecked on shared devices.</label><label>Choose your separate key file<br><input type="file" id="key" required></label><button class="primary" id="unlock">Unlock</button><p role="status" id="status"></p></form>
 <div id="study" hidden><p id="notice" role="status"></p><div class="row"><select aria-label="Subject" id="subject"></select><select aria-label="System" id="system"></select><select aria-label="Topic" id="topic"></select></div>
 <div class="row" style="margin-top:10px"><input type="search" id="search" placeholder="Search text or #ID"><select aria-label="Image status" id="mode"><option>Practice · hide missing prompts</option><option>All questions</option><option>Missing images</option></select><button id="shuffle">Shuffle</button></div>
 <article></article><div class="row"><button id="prev">Previous</button><small id="count"></small><button id="next" class="primary">Next</button></div></div></section>`
 const $=s=>root.querySelector(s),el=(p,t,x)=>{let a=document.createElement(t);a.textContent=x;p.append(a);return a}
 let rows=[],pool=[],index=0,key,epoch=0,urls=[],files=new Map(),timer,session=0
 const clear=()=>{epoch++;urls.forEach(x=>URL.revokeObjectURL(x));urls=[];$('article').replaceChildren()}
 function lock(){session++;clearTimeout(timer);clear();key=null;rows=[];pool=[];files.clear();$('form').reset();$('#status').textContent='';$('#study').hidden=true;$('form').hidden=false;$('#search').value='';$('#mode').selectedIndex=0;for(let a of filters)a.replaceChildren();$('#count').textContent='';if(dialog.open)dialog.close()}
 function reset(){clearTimeout(timer);if(dialog.open)timer=setTimeout(lock,600000)}
 const filters=['#subject','#system','#topic'].map($)
 dialog.oncancel=lock;$('#close').onclick=lock;launch.onclick=()=>{if(valid()){dialog.showModal();reset();checkLocal()}}
 dialog.addEventListener('pointerdown',reset);dialog.addEventListener('keydown',reset);window.addEventListener('pagehide',lock)
 auth.onAuthStateChanged(()=>{if(!valid()){lock();dialog.remove();launch.remove()}})
 // Store only the encrypted volumes, never the key or decrypted records.
 async function vaultCache(op,volumes){
  const db=await new Promise((resolve,reject)=>{
   const request=indexedDB.open('jj-usmle-encrypted-v1',1)
   request.onupgradeneeded=()=>request.result.createObjectStore('vault')
   request.onerror=request.onblocked=()=>reject(Error('Unavailable'))
   request.onsuccess=()=>resolve(request.result)
  })
  try{
   return await new Promise((resolve,reject)=>{
    const tx=db.transaction('vault',op==='read'?'readonly':'readwrite')
    const store=tx.objectStore('vault')
    const req=op==='read'?store.get('step1'):op==='delete'?store.delete('step1'):store.put(volumes,'step1')
    tx.oncomplete=()=>resolve(req.result)
    tx.onabort=tx.onerror=()=>reject(Error('Storage unavailable'))
   })
  }finally{db.close()}
 }

 let local=false
 function localState(ready,message){
  local=ready
  $('#saved').textContent=message
  $('#forget').hidden=!ready
  $('#parts').hidden=$('#rememberRow').hidden=!!endpoint||ready
 }
 async function checkLocal(){
  const ver=session
  localState(false,endpoint?'':'Checking this browser…')
  if(endpoint)return
  $('#unlock').disabled=true
  try{
   const saved=await vaultCache('read')
   if(ver===session)localState(saved?.length===4,saved?.length===4?'Encrypted vault saved in this browser. Select your key to unlock.':'Only encrypted ZIPs are saved. Your key is never stored.')
  }catch{if(ver===session)localState(false,'Browser storage unavailable. You can still open the ZIPs for this session.')}
  finally{if(ver===session)$('#unlock').disabled=false}
 }
 $('#forget').onclick=async()=>{
  if(!valid()||!confirm('Remove the encrypted copy from this browser? You will need the four ZIPs again.'))return
  try{await vaultCache('delete');localState(false,'Saved copy removed. Your original files are unchanged.')}
  catch{$('#saved').textContent='Could not remove the saved copy. Try again.'}
 }
 async function addZip(f,target){
  const view=async(a,b)=>new DataView(await f.slice(a,b).arrayBuffer())
  const end=await view(-22);if(end.getUint32(0,true)!==0x06054b50)throw Error()
  let start=end.getUint32(16,true),c=await view(start,start+end.getUint32(12,true)),pos=0
  for(let j=0;j<end.getUint16(10,true);j++){
   if(c.getUint32(pos,true)!==0x02014b50||c.getUint16(pos+10,true)!==0)throw Error()
   let n=c.getUint16(pos+28,true),name=new TextDecoder().decode(new Uint8Array(c.buffer,pos+46,n)),offset=c.getUint32(pos+42,true),size=c.getUint32(pos+20,true)
   if(!/^usmle\/vault\/(bank|[a-f0-9]{32})$/.test(name)||target.has(name.slice(12)))throw Error()
   target.set(name.slice(12),async()=>{let h=await view(offset,offset+30),s=offset+30+h.getUint16(26,true)+h.getUint16(28,true);return f.slice(s,s+size).arrayBuffer()})
   pos+=46+n+c.getUint16(pos+30,true)+c.getUint16(pos+32,true)
  }
 }
 async function read(id,k,map){
  if(!valid())throw Error()
  let raw
  if(endpoint){let res=await fetch(endpoint+'/'+id,{headers:{Authorization:'Bearer '+await user.getIdToken()},cache:'no-store',redirect:'error'});if(!res.ok)throw Error();raw=await res.arrayBuffer()}
  else raw=await map.get(id)()
  return crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12),additionalData:enc.encode(id)},k,raw.slice(12))
 }
 $('form').onsubmit=async e=>{
  e.preventDefault();const ver=++session;$('#unlock').disabled=true;$('#forget').disabled=true;$('#status').textContent='Checking access and decrypting…'
  try{
   await identity();let map=new Map()
   const imported=!endpoint&&!local
   const volumes=endpoint?[]:local?await vaultCache('read'):Array.from($('#files').files)
   if(!endpoint){
    if(volumes?.length!==4)throw Error()
    for(const f of volumes)await addZip(f,map)
    if(map.size!==1836||!map.has('bank'))throw Error()
   }
   let kfile=$('#key').files[0];if(kfile.size!==43)throw Error()
   const bytes=Uint8Array.from(atob((await kfile.text()).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
   const k=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt']);bytes.fill(0)
   let bank=JSON.parse(new TextDecoder().decode(await read('bank',k,map)))
   if(ver!==session||!valid()||!dialog.open)return
   let note=''
   if(imported&&$('#remember').checked){
    $('#status').textContent='Saving encrypted files in this browser. Keep this window open…'
    try{
     const blobs=volumes.map(f=>f.slice(0,f.size))
     await vaultCache('write',blobs)
     note='Encrypted vault saved. Next time, select only your key.'
    }catch{note='Session only. Browser storage was unavailable or full. Keep all four ZIPs.'}
   }
   if(ver!==session||!valid()||!dialog.open)return
   $('#notice').textContent=note
   files=map;key=k;rows=bank;$('form').reset();$('form').hidden=true;$('#study').hidden=false;filter(0)
  }catch{if(ver===session)$('#status').textContent='Unable to unlock. Check your account, vault files and key.'}finally{$('#unlock').disabled=false;$('#forget').disabled=false}
 }
 function filter(start){
  let a=rows
  for(const [i,f] of filters.entries()){
   let field=f.id
   if(i>=start){f.replaceChildren(new Option('All '+['subjects','systems','topics'][i],''));for(let val of [...new Set(a.map(x=>x[field]))].sort())f.add(new Option(val,val))}
   if(f.value)a=a.filter(r=>r[field]===f.value)
  }
  let q=$('#search').value.toLowerCase().trim(),m=$('#mode').selectedIndex
  pool=a.filter(r=>(m===0?!r.question_image_missing:m===1||r.question_image_missing||r.explanation_image_missing)&&(q.startsWith('#')?r.id===q.slice(1):r.question.toLowerCase().includes(q)))
  index=0;draw()
 }
 filters.forEach((f,i)=>f.onchange=()=>filter(i+1));$('#mode').onchange=$('#search').oninput=()=>filter(3)
 $('#shuffle').onclick=()=>{for(let i=pool.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}index=0;draw()}
 $('#prev').onclick=()=>{index--;draw()};$('#next').onclick=()=>{index++;draw()}
 async function picture(p,im,ver){
  let box=el(p,'div','Loading figure…')
  try{if(!im.asset)throw Error();let data=await read(im.asset,key,files);if(ver!==epoch)return
   const url=URL.createObjectURL(new Blob([data]));urls.push(url);box.replaceChildren();let img=el(box,'img','');img.alt='Embedded figure';img.src=url;img.onerror=()=>{box.textContent='Figure could not be displayed.'}
  }catch{box.className='warning';box.textContent='Figure unavailable. Review before use.'}
 }
 function draw(){
  clear();dialog.scrollTop=0;const a=$('article'),r=pool[index]
  $('#prev').disabled=index<=0;$('#next').disabled=index+1>=pool.length;$('#count').textContent=(r?index+1:0)+' of '+pool.length+' · '+rows.length+' total'
  if(!r){el(a,'p','No matching questions.');return}
  el(a,'small','#'+r.id+' · '+r.subject+' / '+r.system);el(a,'h3',r.topic);el(a,'p',r.question)
  r.question_images.forEach(im=>picture(a,im,epoch))
  const choices=[]
  function reveal(choice){
   for(let [letter,b] of choices){b.onclick=null;b.classList.add(letter===r.answer?'right':letter===choice?'wrong':'done')}
   show.remove();el(a,'strong','Correct answer: '+r.answer);el(a,'p',r.explanation);r.explanation_images.forEach(im=>picture(a,im,epoch))
  }
  for(let [letter,value] of Object.entries(r.options)){let b=el(a,'button',letter+'. '+value);b.className='choice';choices.push([letter,b]);b.onclick=()=>reveal(letter)}
  const show=el(a,'button','Show explanation');show.onclick=()=>reveal(null)
 }
}
