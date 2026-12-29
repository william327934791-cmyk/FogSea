'use strict';
// File pages cannot rely on fetch() or a service worker. Classic scripts seed
// an optional IndexedDB blob store. A missing/blocked store only costs a local read.
const MistArt=(()=>{
 const base=new URL('.',document.currentScript.src);
 const pending=new Map(),jobs=new Map(),urls=new Map();
 const dbReady=new Promise(resolve=>{
  let done=false;
  function end(db){if(done){db?.close();return}done=true;resolve(db)}
  try{
   const q=indexedDB.open('mistwatch.art.v1',1);
   q.onupgradeneeded=()=>q.result.createObjectStore('images');
   q.onerror=q.onblocked=()=>end(null);
   q.onsuccess=()=>{q.result.onversionchange=()=>q.result.close();end(q.result)};

  }catch{end(null)}
 });
 async function cache(key,put){
  const db=await dbReady;
  if(!db)return null;
  return new Promise(resolve=>{
   try{
    const tx=db.transaction('images',put?'readwrite':'readonly'),store=tx.objectStore('images');
    const req=put?store.put({version:MIST_IMAGES[key],blob:put},key):store.get(key);
    tx.onabort=req.onerror=()=>resolve(null);
    tx.oncomplete=()=>resolve(!put&&req.result?.version===MIST_IMAGES[key]?req.result.blob:null);
   }catch{resolve(null)}
  })
 }
 function install(name,version,encoded){
  const accept=pending.get(name);if(!accept)return;
  if(version!==MIST_IMAGES[name]){accept(null);return}
  const raw=atob(encoded),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  accept(new Blob([bytes],{type:'image/jpeg'}))
 }
 function disk(name){
  return new Promise(resolve=>{
   const node=document.createElement('script');
   pending.set(name,resolve);
   node.src=new URL('art/'+name+'.js',base).href;
   node.onload=node.onerror=()=>{pending.delete(name);resolve(null);node.remove()};
   document.head.appendChild(node)
  })
 }
 async function valid(blob){
  if(!(blob instanceof Blob)||blob.type!=='image/jpeg')return null;
  const u=URL.createObjectURL(blob),img=new Image();
  return new Promise(resolve=>{
   img.onload=()=>resolve(u);
   img.onerror=()=>{URL.revokeObjectURL(u);resolve(null)};
   img.src=u
  })
 }
 async function load(name){
  let url=await valid(await cache(name)),write;
  if(!url){
   const blob=await disk(name);
   url=await valid(blob);
   if(url)write=cache(name,blob)
  }
  if(!url)url=new URL(name+'.png',base).href;
  urls.set(name,url);
  document.documentElement.style.setProperty('--mw-'+name,'url("'+url+'")');
  document.querySelector('image#'+name)?.setAttribute('href',url);
  if(name==='atlas')document.getElementById('heroPortrait')?.setAttribute('href',url);
  if(write)await write;
  return url
 }
 function need(name){
  if(!Object.hasOwn(MIST_IMAGES,name))return;
  if(!jobs.has(name))jobs.set(name,load(name));
  return jobs.get(name)
 }
 return {install,need,urls}
})();