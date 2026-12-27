// Keeps the whole app on the phone. Change VERSION whenever any file changes.
const VERSION="hesabdari-3.1";
const FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(
  caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("hesabdari-")&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin) return;
  // Folders below this one hold other editions, with their own offline copy
  const rest=new URL(e.request.url).pathname.slice(new URL(registration.scope).pathname.length);
  if(rest.includes("/")||e.request.mode==="navigate"&&rest&&rest!=="index.html") return;
  e.respondWith(caches.open(VERSION).then(c=>c.match(e.request.mode==="navigate"?"index.html":e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
