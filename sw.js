// Service worker notifikasi Karuna Cijantung. Letakkan satu folder dengan index.html.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{
    const c=l.find(x=>x.url.startsWith(self.registration.scope));
    if(c){await c.focus();c.postMessage({kcBuka:e.notification.data})}
    else await self.clients.openWindow(self.registration.scope);
  }));
});
