const CACHE='finance-v18-privacy';
const CORE=['/','/index.html','/config.js','/manifest.webmanifest','/icons/icon-192.png','/icons/icon-512.png'];
const LIBS=new Set(['cdn.tailwindcss.com','cdn.jsdelivr.net','cdnjs.cloudflare.com']);
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k.startsWith('finance-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.pathname.startsWith('/api/')||u.pathname==='/api') return;
  if(u.origin===self.location.origin && (e.request.mode==='navigate'||CORE.includes(u.pathname))) {
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(async r=>{
      if(r.ok && !u.search) {const cache=await caches.open(CACHE);await cache.put(e.request,r.clone());}return r;
    }).catch(async()=>{const cached=await caches.match(e.request);return cached||(e.request.mode==='navigate'?await caches.match('/'):null)||Response.error();}));
  } else if(LIBS.has(u.hostname)&&['script','style','font'].includes(e.request.destination)) {
    e.respondWith(fetch(e.request).then(async r=>{if(r.ok||r.type==='opaque'){const c=await caches.open(CACHE);await c.put(e.request,r.clone());}return r;}).catch(async()=>await caches.match(e.request)||Response.error()));
  }
});
