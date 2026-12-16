const C='coaching-v13',F=['./','index.html','datenschutz.html','anleitung.html','manifest.json','icons/logo.png','icons/wordmark-white.png','icons/icon-192.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Netz zuerst (damit Updates ankommen), nach 4 Sekunden oder ohne Netz aus dem Zwischenspeicher
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C);
const net=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res});net.catch(()=>{});
try{return await Promise.race([net,new Promise((_,j)=>setTimeout(j,4000))])}
catch(_){const hit=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html'):null);
if(hit)return hit;try{return await net}catch(__){return Response.error()}}})())});
