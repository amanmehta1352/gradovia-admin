// Keeps only the app shell. Data and keys are never cached.
const CACHE='gradovia-admin-v10',SHELL=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gradovia-admin-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
// Phone notification: the text comes from the owner's own database.
const PAGE=x=>/^[a-z]{2,12}$/.test(x||'')?x:'home';
self.addEventListener('push',e=>{let m={};try{m=e.data.json()}catch(x){}
e.waitUntil(self.registration.showNotification(String(m.title||'Gradovia Admin').slice(0,120),{body:String(m.body||'ऐप खोलकर देखें।').slice(0,300),icon:'icons/icon-192.png',tag:String(m.tag||'gradovia'),data:{page:PAGE(m.page)}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const page=PAGE((e.notification.data||{}).page);
e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>x.url.startsWith(self.registration.scope));return c?c.focus().then(x=>(x||c).postMessage({go:page})):self.clients.openWindow('./#'+page)}))});
