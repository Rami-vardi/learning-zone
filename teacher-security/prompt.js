export async function askForCode(message){
 if(!document.querySelector('link[data-lz-auth-style]')){
  const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('./security.css',import.meta.url).href;css.dataset.lzAuthStyle='';document.head.append(css);
 }
 const dialog=document.createElement('dialog');dialog.className='lz-code';dialog.setAttribute('aria-labelledby','lz-auth-title');
 dialog.innerHTML='<form method="dialog"><h2 id="lz-auth-title">Teacher verification</h2><p></p><label for="lz-auth-code">Six digit code</label><input id="lz-auth-code" name="code" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" autocomplete="one-time-code" required><button value="verify">Verify and sign in</button><button value="cancel" formnovalidate>Cancel</button></form>';
 dialog.querySelector('p').textContent=message;
 document.body.append(dialog);
 try{
  const closed=new Promise(resolve=>dialog.addEventListener('close',resolve,{once:true}));
  dialog.showModal();dialog.querySelector('input').focus();await closed;
  if(dialog.returnValue!=='verify')throw Error('Teacher sign in cancelled.');
  return dialog.querySelector('input').value;
 }finally{dialog.remove();}
}
