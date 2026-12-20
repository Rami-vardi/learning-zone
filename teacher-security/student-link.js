export async function showStudentLink({ticket,username,expires_at}){
 const url=new URL('./',import.meta.url);
 url.search='?v=codes1';
 url.hash=new URLSearchParams({student:username,setup:ticket}).toString();
 const dialog=document.createElement('dialog');
 dialog.className='lz-private-link';
 const title=document.createElement('h2'),label=document.createElement('label'),input=document.createElement('input');
 const copy=document.createElement('button'),done=document.createElement('button'),info=document.createElement('p'),status=document.createElement('p');
 title.id='lz-student-setup-title';title.textContent='Authenticator setup for '+username;
 dialog.setAttribute('aria-labelledby',title.id);
 info.textContent='Share this link privately with '+username+'. It expires '+new Date(expires_at).toLocaleString()+'. Creating another link replaces this one.';
 label.textContent='Private setup link';input.readOnly=true;input.value=url.href;label.append(input);
 copy.type=done.type='button';copy.textContent='Copy link';done.textContent='Done';copy.className='primary';
 status.setAttribute('role','status');
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(url.href);status.textContent='Link copied.';}catch{input.focus();input.select();status.textContent='Copy the selected link.';}};
 done.onclick=()=>dialog.close();dialog.append(title,info,label,copy,done,status);
 document.querySelector('#student-learning-board').append(dialog);
 const onSession=event=>{if(!event.detail?.member||event.detail.fromAnotherTab)dialog.close();};
 window.addEventListener('lz-cloud-session-change',onSession);
 try{
  const closed=new Promise(resolve=>dialog.addEventListener('close',resolve,{once:true}));
  dialog.showModal();copy.focus();await closed;
 }finally{window.removeEventListener('lz-cloud-session-change',onSession);dialog.remove();}
}
