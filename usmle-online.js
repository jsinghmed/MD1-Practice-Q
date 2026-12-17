const url='https://jj-qbank-default-rtdb.firebaseio.com'
const owners=new Set(['c7d9153f9ae648f1a03e67afba7a14247d17f3247e86ffd802d96ef6012a724c','871e1dd00a0338f65c3546f7f02f960f094b52ca1bc5d27166067487e1037f55'])
const enc=new TextEncoder()
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('')
const unpack=str=>Uint8Array.from(atob(str),c=>c.charCodeAt(0))
const aes=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt'])
async function read(ref,id,key,json=true){
 const value=(await ref.child(id).get()).val()
 if(typeof value!=='string')throw Error('Unavailable')
 const b=unpack(value)
 const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12),additionalData:enc.encode(id)},key,b.slice(12))
 return json?new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).json():raw
}
let sdk
async function database(){
 if(!firebase.database){
  if(!sdk)sdk=new Promise((ok,no)=>{let s=document.createElement('script');s.src='https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js';s.onload=ok;s.onerror=no;document.head.append(s)})
  await sdk
 }
 return firebase.app().database(url).ref('usmle')
}
const active=new WeakMap()
export async function mount(auth,host,admin=false){
 const user=auth.currentUser,email=user?.email?.toLowerCase()
 if(!user?.emailVerified||!email||!host)return
 if(active.has(host))active.get(host)()
 let disposed=false,cleanup=()=>{}
 const stop=()=>{disposed=true;cleanup();if(active.get(host)===stop)active.delete(host)}
 active.set(host,stop)
 const valid=()=>!disposed&&auth.currentUser?.uid===user.uid&&auth.currentUser.emailVerified&&auth.currentUser.email.toLowerCase()===email
 const owner=owners.has(await hash(email))
 if(admin&&!owner)return
 const token=await user.getIdTokenResult()
 if(!valid()||token.signInProvider!=='google.com'||token.claims.email_verified!==true)return
 const db=await database(),ref=db.child('v1'),grant=db.child('grants/'+user.uid)
 if(!valid())return
 const launch=document.createElement('button');launch.textContent='USMLE';launch.type='button';launch.hidden=true;if(owner)host.append(launch)
 const dialog=document.createElement('dialog');document.body.append(dialog)
 dialog.style='width:min(960px,94vw);max-height:92dvh;padding:0;border:none;border-radius:16px;background:#f3f6fa;color:#142a44'
 const container=document.createElement('div');dialog.append(container);const root=container.attachShadow({mode:'open'})
 root.innerHTML=`<style>
 *{box-sizing:border-box}section{font:16px/1.55 system-ui;padding:clamp(14px,3vw,32px)}header,.row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header{justify-content:space-between;margin-bottom:20px}h2,h3,p{margin:0 0 12px}small{color:#49647a}button,input,select{font:inherit;border:1px solid #bdcbd6;border-radius:8px;padding:9px;background:white;color:inherit;max-width:100%;min-width:0}select,input{flex:1 1 155px}button{cursor:pointer}button:hover{border-color:#087a78}button:disabled{cursor:default;opacity:.65}button.primary{background:#056663;color:white;border-color:#056663}label{display:block;margin-bottom:16px}article,form{background:white;padding:20px;border-radius:12px;margin:18px 0}form{max-width:580px;margin:auto}p{white-space:pre-wrap;overflow-wrap:anywhere}img{display:block;max-width:100%;height:auto;margin:12px auto}button.choice{display:block;text-align:left;width:100%;margin:8px 0;white-space:pre-wrap}button.right{background:#d4f6ec;border-color:#19805c}button.wrong{background:#ffe5df;border-color:#af4634}strong{color:#096863}.warning{color:#a43925}[hidden]{display:none!important}
 </style><section><header><div><small>JJ QBANK / PRIVATE STUDY</small><h2>USMLE</h2></div><button id="close">Lock & close</button></header>
 <form><h3>Mehlman · Step 1</h3><label id="keyRow">Select JJ-USMLE.key to unlock your online bank<br><input type="file" id="key"></label><button class="primary" id="unlock">Unlock</button><p role="status" id="status"></p></form>
 <div id="study" hidden><button id="manage" hidden>Student access</button><div id="panel" hidden></div><div class="row"><select aria-label="Subject" id="subject"></select><select aria-label="System" id="system"></select><select aria-label="Topic" id="topic"></select></div>
 <div class="row" style="margin-top:10px"><input type="search" id="search" placeholder="Subject, topic or #ID"><select aria-label="Image status" id="mode"><option>Practice · hide missing prompts</option><option>All questions</option><option>Missing images</option></select><button id="shuffle">Shuffle</button></div>
 <article></article><div class="row"><button id="prev">Previous</button><small id="count"></small><button id="next" class="primary">Next</button></div></div></section>`
 const $=s=>root.querySelector(s),el=(p,t,x)=>{let a=document.createElement(t);a.textContent=x;p.append(a);return a}
 let rows=[],pool=[],index=0,key,epoch=0,urls=[],files=new Map(),timer,session=0
 const clear=()=>{epoch++;urls.forEach(x=>URL.revokeObjectURL(x));urls=[];$('article').replaceChildren()}
 function lock(){rawKey="";panel.replaceChildren();panel.hidden=true;session++;clearTimeout(timer);clear();key=null;rows=[];pool=[];files.clear();$('form').reset();$('#status').textContent='';$('#study').hidden=true;$('form').hidden=false;$('#search').value='';$('#mode').selectedIndex=0;for(let a of filters)a.replaceChildren();$('#count').textContent='';if(dialog.open)dialog.close()}
 function reset(){clearTimeout(timer);if(dialog.open)timer=setTimeout(lock,600000)}
 const filters=['#subject','#system','#topic'].map($)
 dialog.oncancel=lock;$('#close').onclick=lock;
 dialog.addEventListener('pointerdown',reset);dialog.addEventListener('keydown',reset);window.addEventListener('pagehide',lock)
 let rawKey='',grantValue=null
 const assign=$('#manage'),panel=$('#panel')
 assign.hidden=!(admin&&owner)
 async function manage(){
  if(!owner||!admin||!valid()||!key)return
  const ver=session
  panel.hidden=false;panel.replaceChildren();el(panel,'p','Loading access list…')
  try{
   const [users,g]=await Promise.all([firebase.firestore().collection('users').get(),db.child('grants').get()])
   if(ver!==session||!valid())return
   const grants=g.val()||{},list=new Map()
   for(const doc of users.docs){
    let u=doc.data(),address=u.email?.trim().toLowerCase()
    if(!address||u.blocked||u.approved===false||!/^[-\w]{1,128}$/.test(doc.id)||owners.has(await hash(address)))continue
    list.set(doc.id,address)
   }
   if(ver!==session||!valid())return
   panel.replaceChildren()
   el(panel,'h3','Student access · '+Object.keys(grants).length+' granted')
   el(panel,'p','Access is separate from general JJQBank approval. Revoke here when removing a student. Saved copies cannot be recalled.')
   const close=el(panel,'button','Close list');close.onclick=()=>panel.hidden=true
   const search=el(panel,'input','');search.placeholder='Find by email';search.type='search'
   const group=el(panel,'div','')
   function render(){
    group.replaceChildren()
    for(const id of new Set([...Object.keys(grants),...list.keys()])){
     const existing=grants[id],address=existing?.email||list.get(id)
     if(!address||!address.toLowerCase().includes(search.value.toLowerCase().trim()))continue
     const row=el(group,'div','');row.className='row';row.style.margin='10px 0'
     el(row,'span',address);const b=el(row,'button',existing?'Revoke':'Grant access')
     b.onclick=async()=>{
      if(!valid()||ver!==session||!rawKey)return
      if(!confirm((existing?'Revoke USMLE access for ':'Grant all 7,273 USMLE questions to ')+address+'?'))return
      b.disabled=true
      try{
       const target=db.child('grants/'+id)
       if(existing)await target.remove()
       else{
        const check=await firebase.firestore().collection('users').doc(id).get(),u=check.data()
        if(!valid()||ver!==session||!rawKey||!u||u.blocked||u.approved===false||u.email?.trim().toLowerCase()!==address)throw Error()
        await target.set({email:address,key:rawKey})
       }
       await manage()
      }catch{b.disabled=false;el(row,'span','Update failed. Refresh and check access.')}
     }
    }
   }
   search.oninput=render;render()
  }catch{panel.textContent='Could not load access list.'}
 }
 assign.onclick=manage
 async function unlock(){
  const ver=++session
  $('#unlock').disabled=true;$('#status').textContent='Opening your bank…'
  try{
   let secret
   if(owner){
    const f=$('#key').files[0]
    if(f?.size!==43)throw Error()
    const bytes=unpack((await f.text()).replace(/-/g,'+').replace(/_/g,'/'))
    secret=new Uint8Array(await read(ref,'ownerKey',await aes(bytes),false));bytes.fill(0)
   }else secret=unpack(grantValue.key)
   const k=await aes(secret),bank=await read(ref,'index',k)
   if(ver!==session||!valid()||!dialog.open)return
   if(owner&&admin)rawKey=btoa(String.fromCharCode(...secret))
   secret.fill(0);key=k;rows=bank;$('form').reset();$('form').hidden=true;$('#study').hidden=false;filter(0)
  }catch{if(ver===session)$('#status').textContent='Unable to open USMLE. Check your access, key and connection.'}
  finally{$('#unlock').disabled=false}
 }
 $('form').onsubmit=e=>{e.preventDefault();unlock()}
 $('#keyRow').hidden=!owner;$('#key').required=owner
 launch.hidden=!owner
 launch.onclick=()=>{if(valid()&&(owner||grantValue)){dialog.showModal();reset();if(!owner)unlock()}}
 const hide=()=>{grantValue=null;launch.hidden=true;launch.remove();lock()}
 function changed(s){
  const value=s.val()
  if(!valid()||value?.email!==email||!value.key){hide();return}
  grantValue=value;if(!launch.isConnected)host.append(launch);launch.hidden=false
 }
 if(!owner)grant.on('value',changed,hide)
 const off=auth.onAuthStateChanged(()=>{if(!valid())stop()})
 cleanup=()=>{if(!owner)grant.off('value',changed);off();window.removeEventListener('pagehide',lock);hide();dialog.remove();launch.remove()}
 function filter(start){
  let a=rows
  for(const [i,f] of filters.entries()){
   let field=f.id
   if(i>=start){f.replaceChildren(new Option('All '+['subjects','systems','topics'][i],''));for(let val of [...new Set(a.map(x=>x[field]))].sort())f.add(new Option(val,val))}
   if(f.value)a=a.filter(r=>r[field]===f.value)
  }
  let q=$('#search').value.toLowerCase().trim(),m=$('#mode').selectedIndex
  pool=a.filter(r=>(m===0?!r.question_image_missing:m===1||r.question_image_missing||r.explanation_image_missing)&&(q.startsWith('#')?r.id===q.slice(1):[r.subject,r.topic,r.system].join(' ').toLowerCase().includes(q)))
  index=0;draw()
 }
 filters.forEach((f,i)=>f.onchange=()=>filter(i+1));$('#mode').onchange=$('#search').oninput=()=>filter(3)
 $('#shuffle').onclick=()=>{for(let i=pool.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}index=0;draw()}
 $('#prev').onclick=()=>{index--;draw()};$('#next').onclick=()=>{index++;draw()}
 async function picture(p,im,ver){
  let box=el(p,'div','Loading figure…')
  try{if(!im.asset)throw Error();let data=await read(ref,'i'+im.asset,key,false);if(ver!==epoch)return
   const url=URL.createObjectURL(new Blob([data]));urls.push(url);box.replaceChildren();let img=el(box,'img','');img.alt='Embedded figure';img.src=url;img.onerror=()=>{box.textContent='Figure could not be displayed.'}
  }catch{box.className='warning';box.textContent='Figure unavailable. Review before use.'}
 }
 async function draw(){
  clear();dialog.scrollTop=0;const a=$('article'),item=pool[index]
  $('#prev').disabled=index<=0;$('#next').disabled=index+1>=pool.length;$('#count').textContent=(item?index+1:0)+' of '+pool.length+' · '+rows.length+' total'
  if(!item){el(a,'p','No matching questions.');return}
  const ver=epoch
  a.textContent='Loading question…'
  let r
  try{r=await read(ref,'q'+item.id,key);if(ver!==epoch||!valid())return;if(r.id!==item.id)throw Error()}
  catch{if(ver===epoch)a.textContent='Question unavailable. Check your connection and access.';return}
  a.replaceChildren()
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
