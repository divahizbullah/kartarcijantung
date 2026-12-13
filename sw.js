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
// Push dari server: tetap muncul walau aplikasi tertutup
self.addEventListener('push',e=>{
  let m={};try{m=e.data.json().data||{}}catch(x){}
  e.waitUntil(self.registration.showNotification(m.judul||'Karuna Cijantung',{body:m.isi||'Ada pemberitahuan baru',tag:m.tag,data:m.d?JSON.parse(m.d):{t:'dash'},vibrate:[200,100,200]}));
});
