const CACHE='moduscast-v420-master-artwork';
const CORE=["./assets/moduscast-art.js","./fixed-bobber-rig.html","./shaky-head-rig.html","./ned-rig.html","./free-line-live-bait-rig.html","./sabiki-rig.html","./slip-bobber-rig.html","./wacky-rig.html","./free-rig.html","./assets/guides/moduscast-lure-selection.html","./assets/guides/carolina-rig-animation.html","./assets/guides/cast-and-retrieve-lure.html","./assets/guides/soft-plastic-lure.html","./assets/lures/soft-plastic-approved.webp","./assets/lures/soft-plastic-shrimp-reused.webp","./assets/fish/moduscast-speckled-trout-strike.webp","./assets/lures/cast-retrieve-approved.webp","./assets/guides/drop-shot-rig.html","./assets/guides/surf-claw-fish-finder-rig.html","./assets/guides/texas-rig.html","./","./index.html","./manifest.webmanifest","./assets/icons/icon.png","./assets/icons/apple-touch-icon.png","./assets/icons/favicon.ico","./assets/icons/icon-16.png","./assets/icons/icon-32.png","./assets/icons/icon-48.png","./assets/icons/icon-64.png","./assets/icons/icon-192.png","./assets/icons/icon-512.png","./assets/moduscast-header-CP046.png","./assets/guides/ModusCast_Lure_Selection_Field_Guide.pdf"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(async path=>{let last;for(let attempt=0;attempt<3;attempt++){try{const r=await fetch(path,{cache:'reload'});if(!r.ok)throw Error('HTTP '+r.status);await c.put(path,r);return;}catch(err){last=err;if(attempt<2)await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)));}}const previous=await caches.match(path);if(previous){await c.put(path,previous);return;}if(path==='./'||path==='./index.html'||path==='./manifest.webmanifest')throw Error('Failed to cache essential asset '+path+': '+last);console.warn('Offline asset unavailable; will cache on next successful visit:',path,last);}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin!==self.location.origin){
  if(u.hostname==='www.fws.gov'&&u.pathname==='/sites/default/files/styles/max_650x650/public/images/2005-05/25334.jpg'){
   e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(async res=>{if(res.ok||res.type==='opaque'){const c=await caches.open(CACHE);await c.put(r,res.clone());}return res;}).catch(()=>Response.error())));
  }
  return;
 }
 const base=new URL(self.registration.scope),isHome=u.pathname===base.pathname||u.pathname===base.pathname+'index.html';
 const key=isHome?new URL('index.html',base).href:u.origin+u.pathname;
 if(r.mode==='navigate'){
  e.respondWith(fetch(r,{cache:'no-store'}).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(key,res.clone());}return res;}).catch(async()=>await caches.match(key)||Response.error()));return;
 }
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(r,res.clone());}return res;}).catch(()=>Response.error())));
});
