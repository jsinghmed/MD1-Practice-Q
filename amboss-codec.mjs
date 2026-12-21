const enc=new TextEncoder(),dec=new TextDecoder()
const aad=(release,path)=>enc.encode(JSON.stringify(['jj-amboss-v1',release,path]))
export async function seal(key,release,path,bytes){
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const ciphertext=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad(release,path)},key,bytes))
 return {iv,ciphertext}
}
export async function open(key,release,path,doc){
 const bytes=v=>v instanceof Uint8Array?v:v.toUint8Array()
 return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(doc.iv),additionalData:aad(release,path)},key,bytes(doc.ciphertext)))
}
export function archive({release,key,read,assertAccess}){
 if(!/^[a-zA-Z0-9_-]{1,80}$/.test(release))throw Error('Invalid release')
 async function load(path){
  await assertAccess()
  const doc=await read('ambossStage/'+release+'/'+path)
  const data=await open(key,release,path,doc)
  await assertAccess()
  return data
 }
 return {
 async question(id){
  if(typeof id!=='string'||!/^\d+$/.test(id))throw Error('Invalid ID')
  const q=JSON.parse(dec.decode(await load('questions/'+id)))
  if(q.id!==id||q.uid!=='coursology:amboss:step1:'+id)throw Error('Wrong identity')
  return q
 },
 async image(hash,count){
  if(!/^[0-9a-f]{64}$/.test(hash)||!Number.isInteger(count)||count<1||count>64)throw Error('Invalid media request')
  const chunks=[]
  for(let i=0;i<count;i++)chunks.push(await load('media/'+hash+'-'+i))
  const blob=new Blob(chunks)
  const h=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('')
  if(h!==hash)throw Error('Media integrity failure')
  await assertAccess()
  return blob
 }}
}
