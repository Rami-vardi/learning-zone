const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.hash.slice(1));
let ticket=params.get('setup');
const student=params.get('student');
const username=student??'10autoset';
if(location.hash)history.replaceState(null,'',location.pathname+location.search);
params.delete('setup');
window.addEventListener('hashchange',()=>{if(location.hash)location.reload();});
let setupAttempt=0;
const endpoint='https://nxuhqqbiowfnnzyciybq.supabase.co/functions/v1/learning-zone-app';
async function api(action,code){
 const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_4qN9f5aAf7IeJjJa0Fpqlw_Utl2G23n'},body:JSON.stringify({op:'enter',username,totp_action:action,setup_ticket:ticket,totp:code}),credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(25000)});
 const body=await res.json();
 if(!res.ok)throw Error(body.error||'Could not reach Learning Zone.');
 return body;
}
function status(message){$('status').textContent=message;}
function clearKey(){
 $('qr').removeAttribute('src');$('secret').textContent='';$('code').value='';$('pair').hidden=true;
}
window.addEventListener('pagehide',()=>{
 setupAttempt++;
 ticket=null;
 clearKey();
 $('start').hidden=true;
 if(!$('account').hidden)status('Reopen your private link to continue setup.');
});
if(!username||!/^[a-f0-9]{64}$/.test(ticket||'')){
 status('Open your private Authenticator setup link. If you are a student, ask your teacher for a new link.');
}else{
 $('account').textContent='Username: '+username;
 $('start').hidden=false;
}
$('start').onsubmit=async event=>{
 event.preventDefault();
 const btn=$('start').querySelector('button');
 if(btn.disabled||!ticket)return;
 btn.disabled=true;
 const attempt=++setupAttempt;
 status('Checking your link…');
 try{
  const data=await api('setup');
  if(attempt!==setupAttempt)return;
  if(data.state!=='setup'||!/^([A-Z2-7]{32})$/.test(data.secret))throw Error('Reopen your private setup link.');
  const label=encodeURIComponent(username.replaceAll(':',' '));
  const uri='otpauth://totp/Learning%20Zone:'+label+'?secret='+data.secret+'&issuer=Learning%20Zone&algorithm=SHA1&digits=6&period=30';
  const qr=window.qrcode(0,'M');qr.addData(uri);qr.make();
  $('qr').src=qr.createDataURL(5,20);$('secret').textContent=data.secret;
  $('manual').open=matchMedia('(max-width:600px)').matches;
  $('start').hidden=true;$('pair').hidden=false;status('');
  if(!$('manual').open)$('code').focus({preventScroll:true});
 }catch(e){if(attempt===setupAttempt)status(e.message);}
 finally{if(attempt===setupAttempt)btn.disabled=false;}
};
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('secret').textContent);status('Setup key copied.');}
 catch{const r=document.createRange();r.selectNodeContents($('secret'));const s=window.getSelection();s.removeAllRanges();s.addRange(r);status('Copy the selected key.');}
};
$('confirm').onsubmit=async event=>{
 event.preventDefault();
 const btn=$('confirm').querySelector('button');
 if(btn.disabled||!ticket)return;
 btn.disabled=true;
 const attempt=setupAttempt, code=$('code').value;
 $('code').value='';
 status('Checking code…');
 try{
  const data=await api('activate',code);
  if(attempt!==setupAttempt)return;
  if(data.state!=='activated')throw Error('Could not confirm the Authenticator.');
  ticket=null;
  clearKey();$('account').hidden=true;
  document.querySelector('h1').textContent='Authenticator connected';
  status('Return to Learning Zone and sign in as '+username+' with the next code that appears in your app.');
 }catch(e){if(attempt===setupAttempt){status(e.message);$('code').focus();}}
 finally{if(attempt===setupAttempt)btn.disabled=false;}
};
