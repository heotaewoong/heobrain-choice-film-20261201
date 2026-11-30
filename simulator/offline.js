const prefix='heobrain-institute-simulator-';
const cacheName=prefix+'11752a4b5a11f6e5';
const relativeFiles=["./index.html", "./licenses/BabylonJS-LICENSE", "./licenses/BabylonJS-NOTICE.md", "./licenses/Puppeteer-LICENSE", "./licenses/dependencies.json", "./src/architecture.js", "./src/main.js", "./src/sim.css", "./src/traces.js", "./src/trial.js", "./vendor/babylon.js"];
const absoluteFiles=relativeFiles.map(path=>new URL(path,self.registration.scope).href);
const entry=new URL('./index.html',self.registration.scope).href;
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    await cache.addAll(absoluteFiles.map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  if(url.origin!==location.origin)return;
  url.search='';url.hash='';
  const key=url.href===self.registration.scope?entry:url.href;
  if(!absoluteFiles.includes(key))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    return await cache.match(key)||await fetch(event.request);
  })());
});
