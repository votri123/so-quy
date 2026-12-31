/* Có mạng thì luôn lấy bản mới, mất mạng thì mở bản đã lưu. */
const C='so-quy-app-2';
const F=['./','style.css?v=2','export.js?v=2','app.js?v=2','manifest.webmanifest','icons/192.png','icons/180.png',...['latin','vietnamese'].flatMap(s=>[400,500,600,700].map(w=>`fonts/${s}-${w}.woff2`))];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('so-quy-app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,x)))}return r}).catch(async()=>await caches.match(e.request)||(e.request.mode==='navigate'?caches.match('./'):Response.error())));
});
