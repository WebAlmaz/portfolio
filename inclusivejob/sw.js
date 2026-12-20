const NAME='portfolio-inclusivejob-static-v34';
const scope=self.registration.scope;
const asset=path=>new URL(path,scope).href;
const shell=asset('index.html');
const assets=new Set(['index.html','styles.css','src/app.mjs','src/domain.mjs','src/jobs.mjs','pwa.mjs','local-loader.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable.png','icons/apple-touch-icon.png','partners/nextmind.png','partners/htp.png','partners/ai-academy.png','partners/htp-light.png','partners/ai-academy-light.png'].map(asset));
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(cache=>cache.addAll([...assets]))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys()) if(key.startsWith('portfolio-inclusivejob-static-')&&key!==NAME) await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const target=new URL(e.request.url);
 if(target.origin!==new URL(scope).origin)return;
 target.search='';target.hash='';
 const isStart=e.request.mode==='navigate'&&(target.href===scope||target.href===shell);
 if(!isStart&&!assets.has(target.href))return;
 e.respondWith((async()=>{
   const cache=await caches.open(NAME);
   const key=isStart?shell:target.href;
   const hit=await cache.match(key);
   return hit||fetch(e.request);
 })());
});
