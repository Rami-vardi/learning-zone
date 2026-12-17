self.addEventListener('push',event=>{
 let data;
 try{data=event.data.json();}catch{return;}
 const pair=data.kind==='pair';
 if(pair?!/^[0-9a-f]{64}$/.test(data.receipt):data.kind!=='login'||!/^[0-9a-f-]{36}$/.test(data.id))return;
 event.waitUntil(self.registration.showNotification(pair?'Connect your teacher phone':'Learning Zone teacher sign in',{
  body:pair?'Tap to confirm this phone.':'Tap to match the photo on your computer or deny the request.',
  icon:'./icon-192.png',tag:pair?'pair':data.id,data:pair?{pair:data.receipt}:{login:data.id}
 }));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const url=new URL('./',self.registration.scope);
 url.hash=new URLSearchParams(event.notification.data).toString();
 event.waitUntil(clients.openWindow(url.href));
});
