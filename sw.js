const C="budget-v14";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const req=e.request.mode==="navigate"?new Request(e.request.url.split("?")[0],{cache:"no-store"}):new Request(e.request,{cache:"no-cache"});
  e.respondWith(fetch(req).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request.mode==="navigate"?"./":e.request,cp))}return r})
    .catch(()=>caches.match(e.request.mode==="navigate"?"./":e.request)));
});
