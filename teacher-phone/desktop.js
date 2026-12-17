import {call,photo} from './common.js';
export async function waitForPhone(endpoint,key,challenge,isCurrent) {
 const dialog=document.createElement('dialog');
 dialog.setAttribute('aria-label','Teacher sign in');
 const title=document.createElement('h2'),hint=document.createElement('p'),cancel=document.createElement('button');
 title.textContent='Check your phone';
 hint.textContent='Open the Learning Zone notification and tap this photo. This request expires in two minutes.';
 cancel.textContent='Cancel sign in';
 dialog.append(title,hint,photo(challenge.target),document.createElement('br'),cancel);
 document.body.append(dialog);
 let cancelled=false;
 cancel.onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{cancelled=true;});
 dialog.showModal();
 const expires=Date.parse(challenge.expires_at);
 try {
  while(Date.now()<expires){
   if(cancelled||!dialog.open||!isCurrent())throw Error('Sign in cancelled.');
   const reply=await call(endpoint,key,'phone-poll',{id:challenge.id,poll:challenge.poll});
   if(cancelled||!dialog.open||!isCurrent())throw Error('Sign in cancelled.');
   if(reply.state==='complete')return reply;
   if(reply.state==='denied')throw Error('Your phone declined this sign in.');
   if(reply.state!=='pending')break;
   await new Promise(resolve=>setTimeout(resolve,1600));
  }
  throw Error('Phone approval expired. Sign in again for a new photo.');
 }finally{dialog.remove();}
}
