// Generated from the exact production asset set. No user data is cached here.
const CACHE='huizhou-0e7c7c557a60';
const ASSETS=["./","./index.html","./public/illustrations/hero.webp","./public/illustrations/scenes.webp","./public/illustrations/villages.webp","./public/mark.svg","./src/components/map.js","./src/components/pages.js","./src/components/ui.js","./src/data/reference.json","./src/data/trip.js","./src/data/types.d.ts","./src/main.js","./src/store/journal.js","./src/store/state.js","./src/styles/style.css"];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('huizhou-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)));});
