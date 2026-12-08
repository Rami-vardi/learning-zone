const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.hash.slice(1));
const ticket=params.get('setup');
const student=params.get('student');
if(student){
 document.title='Student security | Learning Zone';
 document.querySelector('label[for=password]').textContent='Password for '+student;
 const help=document.createElement('p');help.textContent='Enter your student password. If you have never had one, choose a password of at least 12 characters.';
 $('start').before(help);
}
let password='';
let setupAttempt=0;
const endpoint='https://nxuhqqbiowfnnzyciybq.supabase.co/functions/v1/learning-zone-app';
async function api(action,code){
 const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_4qN9f5aAf7IeJjJa0Fpqlw_Utl2G23n'},body:JSON.stringify({op:'enter',username:student||'10autoset',password,totp_action:action,setup_ticket:ticket,totp:code}),credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(25000)});
 const body=await res.json();
 if(!res.ok)throw Error(body.error||'Could not reach Learning Zone.');
 return body;
}
function status(message){$('status').textContent=message;}
function clearKey(){$('qr').removeAttribute('src');$('secret').textContent='';password='';$('code').value='';}
window.addEventListener('pagehide',()=>{
 const interrupted=Boolean(password)||!$('pair').hidden;
 setupAttempt++;
 clearKey();
 $('password').value='';
 if(interrupted){
  $('pair').hidden=true;
  $('start').style.display='';
  for(const button of document.querySelectorAll('#start button,#confirm button'))button.disabled=false;
  status('Enter your password again to continue setting up your authenticator.');
 }
});
if(!/^[a-f0-9]{64}$/.test(ticket||'')){$('start').hidden=true;$('start').style.display='none';status('On your computer, open the original private setup link from your chat. On your phone, open Google Authenticator to scan the QR code shown on the computer.');}
$('start').onsubmit=async event=>{
 event.preventDefault();const btn=event.submitter;btn.disabled=true;
 const attempt=++setupAttempt;
 password=$('password').value;status('Checking account…');
 try{
  const data=await api('setup');if(attempt!==setupAttempt)return;
  if(data.state!=='setup'||!/^([A-Z2-7]{32})$/.test(data.secret))throw Error('Setup is unavailable. Reopen your private setup link.');
  const uri='otpauth://totp/Learning%20Zone:'+encodeURIComponent(student||'Teacher')+'?secret='+data.secret+'&issuer=Learning%20Zone&algorithm=SHA1&digits=6&period=30';
  const qr=window.qrcode(0,'M');qr.addData(uri);qr.make();
  $('qr').src=qr.createDataURL(5,20);$('secret').textContent=data.secret;
  $('password').value='';$('start').style.display='none';$('pair').hidden=false;status('');$('code').focus();
 }catch(e){if(attempt===setupAttempt){password='';status(e.message);}}finally{if(attempt===setupAttempt)btn.disabled=false;}
};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('secret').textContent);status('Setup key copied.');}catch{status('Select the setup key above and copy it.');}};
$('confirm').onsubmit=async event=>{
 event.preventDefault();const btn=event.submitter;btn.disabled=true;
 const attempt=setupAttempt;
 try{
  const data=await api('activate',$('code').value);
  if(attempt!==setupAttempt)return;
  if(data.state!=='activated')throw Error('Could not confirm the authenticator.');
  history.replaceState(null,'',location.pathname);
  clearKey();$('pair').hidden=true;document.querySelector('h1').textContent='Authenticator connected';
  status('Verification is active. Return to Learning Zone and use the next code shown on your phone to sign in.');
 }catch(e){if(attempt===setupAttempt){status(e.message);$('code').select();}}finally{if(attempt===setupAttempt)btn.disabled=false;}
};
