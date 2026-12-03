import {call,photo,labels} from './common.js';
const endpoint='https://nxuhqqbiowfnnzyciybq.supabase.co/functions/v1/learning-zone-app';
const key='sb_publishable_4qN9f5aAf7IeJjJa0Fpqlw_Utl2G23n';
const api=(op,data={})=>call(endpoint,key,op,data);
const el=id=>document.getElementById(id),status=el('status'),pair=el('pair'),action=el('action');
const params=new URLSearchParams(location.hash.slice(1));
history.replaceState(null,'',location.pathname);
const storageKey='learning-zone:approval-device';
function device(){const value=localStorage.getItem(storageKey);if(!value)throw Error('Open this request on your paired phone.');return value;}
function closed(message){action.hidden=true;status.textContent=message;}
async function decision(choice) {
 const buttons=[...action.querySelectorAll('button')];buttons.forEach(b=>b.disabled=true);
 try{
  const response=await api('phone-decide',{id:params.get('login'),device:device(),choice});
  closed(response.state==='approved'?'Approved. Return to your computer.':response.state==='denied'?'Sign in denied.':'This request has closed.');
 }catch(e){status.textContent=e.message;}finally{buttons.forEach(b=>b.disabled=false);}
}
async function init(){
 if(params.has('pair')){
  device();action.hidden=false;el('activate').hidden=false;
  status.textContent='Confirm only if you requested to use this phone for teacher sign in.';
  el('activate').onclick=async()=>{
   el('activate').disabled=true;
   try{await api('phone-activate',{device:device(),receipt:params.get('pair')});closed('Phone connected. You can now sign in on your computer.');}
   catch(e){status.textContent=e.message;}finally{el('activate').disabled=false;}
  };
  el('deny').onclick=()=>closed('Setup cancelled.');return;
 }
 if(params.has('login')){
  const data=await api('phone-choices',{id:params.get('login'),device:device()});
  if(data.state!=='pending'){closed('This request has closed.');return;}
  status.textContent='Tap the photo on your computer. If you did not start this sign in, deny the request.';
  action.hidden=false;
  for(const name of data.choices){
   const button=document.createElement('button');button.append(photo(name),labels[name]);
   button.onclick=()=>decision(name);el('photos').append(button);
  }
  el('deny').onclick=()=>decision(null);return;
 }
 if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window)){
  status.textContent='This browser cannot receive phone notifications here. On iPhone, add this page to your Home Screen and open it there.';return;
 }
 const config=await api('phone-config');
 if(!config.key)throw Error('Phone notifications have not been configured for this installation.');
 await navigator.serviceWorker.register('./sw.js');
 const registration=await navigator.serviceWorker.ready;
 status.textContent='To pair or replace your teacher phone, enter your private setup code. For login requests, open the notification.';
 pair.hidden=false;
 pair.onsubmit=async event=>{
  event.preventDefault();const submit=pair.querySelector('button');submit.disabled=true;
  try{
   if(await Notification.requestPermission()!=='granted')throw Error('Allow notifications for this app to connect your phone.');
   const sub=await registration.pushManager.getSubscription()||await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob(config.key.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))});
   if(!localStorage.getItem(storageKey))localStorage.setItem(storageKey,Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join(''));
   await api('phone-pair',{device:device(),setup:el('code').value.trim(),subscription:sub.toJSON()});
   el('code').value='';status.textContent='Open the notification and confirm this phone to finish pairing.';
  }catch(e){status.textContent=e.message;}finally{submit.disabled=false;}
 };
}
init().catch(e=>{closed(e.message);});
