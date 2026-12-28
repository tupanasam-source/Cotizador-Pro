self.addEventListener('install',e=>{e.waitUntil(caches.open('cotizador-v2').then(c=>c.addAll(['.','index.html','manifest.json','icon-192.png','icon-512.png'])));self.skipWaiting();});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('cotizador-v2').then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));});
