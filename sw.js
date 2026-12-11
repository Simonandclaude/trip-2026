const CACHE='trip-47666a63';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "img/esim-1-mobile-service.png", "img/esim-2-ee-roaming-off.png", "img/esim-3-roamless-line-on.png", "img/esim-4-roamless-roaming-on.png", "img/esim-5-mobile-data-roamless.png", "private/meta.json", "private/index.bin", "private/d01.bin", "private/d02.bin", "private/d03.bin", "private/d04.bin", "private/d05.bin", "private/d06.bin", "private/d07.bin", "private/d08.bin", "private/d09.bin", "private/d10.bin", "private/d11.bin", "private/d12.bin", "private/d13.bin", "private/d14.bin", "private/d15.bin", "private/d16.bin", "private/d17.bin", "private/d18.bin", "private/d19.bin", "private/d20.bin", "private/d21.bin", "private/q01.bin", "private/q02.bin", "private/q03.bin", "private/q04.bin", "private/b01.bin", "private/b02.bin", "private/b03.bin", "private/b04.bin", "private/b05.bin", "private/b06.bin", "private/b07.bin", "private/b08.bin"];
const FONT_HOSTS=['fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!=='trip-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(FONT_HOSTS.includes(u.hostname)){
    // fonts: cache first, saved the first time they load
    e.respondWith(caches.open('trip-fonts').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n;}))));
    return;
  }
  if(u.origin!==location.origin)return;
  // page: network first so updates show when online, cache when offline
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
