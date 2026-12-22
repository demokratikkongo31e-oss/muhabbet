const C='muhabbet-v1';
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png','https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Önce internetten al, internet yoksa önbellekten ver
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!(r.url.startsWith(self.registration.scope)||F.includes(r.url)))return;
  e.respondWith(fetch(r).then(a=>{if(a.ok){const k=a.clone();caches.open(C).then(c=>c.put(r,k))}return a})
    .catch(()=>caches.match(r,{ignoreSearch:true})));
});
