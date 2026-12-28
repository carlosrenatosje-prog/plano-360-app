// Keeps the screen on the device so it opens at once. Never stores financial data.
const V='p360-61f573dc34',SHELL=['./','manifest.webmanifest','icons/180.png','icons/192.png','icons/512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('p360-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;const page=r.mode==='navigate';e.respondWith(caches.open(V).then(c=>c.match(page?'./':r).then(x=>x||fetch(r).then(n=>{if(n.ok&&u.pathname.includes('/pdf/'))c.put(r,n.clone());return n;}))));});
