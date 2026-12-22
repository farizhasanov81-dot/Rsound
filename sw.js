const F=['./','index.html','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open('v1').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('v1').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request))));
