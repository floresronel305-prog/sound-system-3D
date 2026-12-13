/* offline support: own files are network-first (updates show up), versioned CDN scripts are cache-first */
const C='soundsim-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith('http'))return;
const keep=res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res};
e.respondWith(new URL(r.url).origin===location.origin?fetch(r).then(keep).catch(()=>caches.match(r)):caches.match(r).then(m=>m||fetch(r).then(keep)))});
