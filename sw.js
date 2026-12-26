const root=self.registration.scope,cacheName='morrow-'+root+'-2',urls=['./','index.html','app.webmanifest','180.png','192.png','512.png'].map(s=>new URL(s,root).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(urls.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&urls.includes(e.request.url))e.respondWith(caches.open(cacheName).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
