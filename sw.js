const PREFIX='cena-github:'+self.registration.scope+':';
const CACHE=PREFIX+'v8.9-final';
const FILES=['./','./index.html','./app.js','./manifest.webmanifest','./tog-icon-192.png','./tog-icon-512.png','./tog-icon-maskable.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;if(e.request.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match('./index.html')||fetch(e.request)})());return}e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(e.request)||fetch(e.request)})())});
