/* Exercise zone content and media normalization. Stable exercise identities stay unchanged. */
(function(root){
'use strict';
function safeUrl(value){
 try{const u=new URL(String(value||'').trim());if(!['https:','http:'].includes(u.protocol)||!u.hostname||u.username||u.password)return '';if(/(^|\.)(youtube\.com|youtube-nocookie\.com|youtu\.be|vimeo\.com)$/.test(u.hostname))u.protocol='https:';return u.href;}catch{return '';}
}
function youtubeId(value){
 const safe=safeUrl(value);if(!safe)return '';const u=new URL(safe),host=u.hostname.toLowerCase();let id='';
 if(host==='youtu.be'||host==='www.youtu.be')id=u.pathname.split('/').filter(Boolean)[0]||'';
 else if(/(^|\.)(youtube\.com|youtube-nocookie\.com)$/.test(host))id=u.searchParams.get('v')||u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)(?:\/|$)/)?.[1]||'';
 return /^[A-Za-z0-9_-]{11}$/.test(id)?id:'';
}
function videoSeconds(value){
 const text=String(value??'').trim().toLowerCase();if(!text)return null;
 if(/^\d+(?:\.\d+)?$/.test(text))return Math.floor(Number(text));
 const match=text.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+(?:\.\d+)?)s)?$/);if(!match||!match.slice(1).some(Boolean))return null;
 return Math.floor(Number(match[1]||0)*3600+Number(match[2]||0)*60+Number(match[3]||0));
}
function mediaInfo(value){
 const url=safeUrl(value);if(!url)return null;const u=new URL(url),host=u.hostname.toLowerCase(),id=youtubeId(url);
 if(root.document?.baseURI){const demo=new URL('exercise-demo.html',root.document.baseURI);if(u.origin===demo.origin&&u.pathname===demo.pathname&&/^#[a-z][a-z0-9-]+$/.test(u.hash))return {kind:'illustration',url,embed:url};}
 if(id){
  const fragment=new URLSearchParams(u.hash.replace(/^#/,'')),start=videoSeconds(u.searchParams.get('start')??u.searchParams.get('t')??fragment.get('t')),end=videoSeconds(u.searchParams.get('end')),query=new URLSearchParams();
  if(start!==null&&start>0)query.set('start',String(start));if(end!==null&&end>(start||0))query.set('end',String(end));
  return {kind:'youtube',id,url:'https://www.youtube.com/watch?v='+id,embed:'https://www.youtube-nocookie.com/embed/'+id+(query.size?'?'+query:'')};
 }
 if(/(^|\.)vimeo\.com$/.test(host)){
  // Collection IDs can precede the video ID in showcase, album and group URLs.
  const match=u.pathname.match(/\/(?:videos?|review)\/(\d+)(?:\/|$)/)||u.pathname.match(/^\/(\d+)(?:\/[A-Za-z0-9]+)?\/?$/)||u.pathname.match(/\/(\d+)\/?$/);
  if(match){const hash=u.searchParams.get('h')||u.pathname.match(new RegExp('/'+match[1]+'/([A-Za-z0-9]+)(?:/|$)'))?.[1]||'',fragment=new URLSearchParams(u.hash.replace(/^#/,'')),start=videoSeconds(u.searchParams.get('t')??fragment.get('t'));
   return {kind:'vimeo',id:match[1],url,embed:'https://player.vimeo.com/video/'+match[1]+(hash?'?h='+encodeURIComponent(hash):'')+(start!==null&&start>0?'#t='+start+'s':'')};
  }
 }
 if(u.protocol==='https:'&&/\.(mp4|webm)$/i.test(u.pathname))return {kind:'video',url};return {kind:'link',url};
}
function canonicalMediaUrl(value){const info=mediaInfo(value);return info?.url||'';}
function correction(record){const data=root.LZExerciseQualityData||{},id=record?.id||record?.exerciseId;return data[id]||((record?.provider==='core'||String(id||'').startsWith('exercise:'))?data[root.LZIdentity?.resolve(record)?.id]:null)||null;}
function applyRecord(record){const c=correction(record);if(!c)return record;const canonical=c.name&&c.preserveOriginalIdentity===true&&record?.provider==='core'?root.LZIdentity?.resolve(record):null;return {...record,...(canonical?.id?{exerciseId:canonical.id}:{}),...(c.name?{name:c.name}:{}),...(['exercise','related','other'].includes(c.kind)?{kind:c.kind}:{}),aliases:[...new Set([...(record.aliases||[]),...(c.aliases||[])])]};}
function displayName(record){return correction(record)?.name||root.LZIdentity?.displayName(record)||record?.name||'';}
function matches(record,query){if(root.LZIdentity?.matches(record,query))return true;const n=root.LZIdentity?.normalize||((v)=>String(v||'').toLowerCase()),tokens=n(query).split(' ').filter(Boolean),aliases=correction(record)?.aliases||[];return aliases.some(value=>{const words=n(value).split(' ');return tokens.every(token=>words.some(word=>word.startsWith(token)));});}
function guide(record,g,d){const c=correction(record);return {g:c?.guide?{...(g||{}),...c.guide}:g,d:{...d,...(c?.explanation?{explanation:c.explanation}:{}),...Object.fromEntries(['video','source','creator','title','playbackStatus','embedIssue','definitionStatus','definitionNote','contentIssue','videoIssue'].filter(k=>c&&Object.hasOwn(c,k)).map(k=>[k,c[k]])),...(c?.illustration&&root.document?.baseURI?{video:new URL('exercise-demo.html?v=20261127-hip-hinge#'+c.illustration,root.document.baseURI).href}:{})}};}
function unavailable(value){const id=youtubeId(value),entries=root.LZExerciseUnavailableVideos||[];return entries.some(row=>typeof row==='string'?(row===id||canonicalMediaUrl(row)===canonicalMediaUrl(value)):row.videoId===id&&Boolean(id));}
function excludedVideo(record,value){const key=canonicalMediaUrl(value);return (correction(record)?.excludeVideos||[]).some(url=>canonicalMediaUrl(url)===key);}
// These pairs have the same explanation and demonstration. Original records and saved IDs remain addressable.
const equivalentGuides={
 'exercise:hollow-hold':'exercise:hollow-body-hold',
 'source:catalyst-exercise-135':'exercise:ab-wheel-rollout',
 'exercise:knee-extension':'exercise:leg-extension',
 'source:catalyst-exercise-86':'exercise:stiff-leg-deadlift'
};
function browseKey(record){
 const key=correction(record)?.browseAs||(record?.provider==='core'&&root.LZIdentity?.resolve(record)?.id)||record?.id;
 return Object.hasOwn(equivalentGuides,key)?equivalentGuides[key]:key;
}
// Collections are browsing descriptors. Never rewrite an exercise identity or saved record.
const categories=[['all','All Exercises'],['weightlifting','Weightlifting'],['gymnastics','Gymnastics'],['weights','External Weights'],['bodyweight','Bodyweight'],['jumps','Jumps And Plyometrics'],['mobility','Mobility And Warm Up'],['conditioning','Conditioning']];
const collectionIds=new Set(categories.map(([id])=>id).filter(id=>id!=='all'));
function memberships(record,classification){
 const e=record||{};
 // Read legacy personal "other" collections through the same rules without changing user data.
 if(collectionIds.has(e.collection))return [e.collection];
 const reviewed=correction(e)?.collections;if(reviewed)return reviewed;
 const normalize=root.ExerciseTaxonomy?.name||root.LZIdentity?.normalize||((v)=>String(v||'').toLowerCase());
 const n=normalize(e.name||e.exerciseName||e.title),s=normalize([...(e.sections||[]),e.category,e.sourceCategory,e.subpattern].filter(Boolean).join(' ')),c=classification||root.ExerciseLens?.classify(e)||{},out=[];
 const add=id=>{if(!out.includes(id))out.push(id);};
 const mobilityGuide=root.LZMobilityGuides?.[e.name];
 const mobility=!!mobilityGuide||/mobility|stretch|warm up|flexibility|foam roll|prehab|rehab|opener|floss|pigeon|world.?s greatest|elephant walk|squat to stand/.test(s+' '+n);
 const external=/\b(?:barbell|dumbbell|kettlebell|machine|cable|band|banded|weighted|landmine|trap bar|plate|medicine ball|med ball|sandbag|sled|theraband)\b/.test(n)||/\b(?:bench press|chest press|deadlift|\brdl\b|back squat|front squat|goblet|zercher|hack squat|belt squat|safety bar|smith|anderson squat|pin squat|pendulum squat|box squat|tempo squat|pause squat|cyclist squat|hatfield squat|kang squat|first pull squat|good morning|hip thrust|leg press|pulldown|pull down|face pull|bent over row|chest supported row|meadows row|pendlay row|push press|strict press|arnold press|overhead press|shoulder press|pallof|farmer|suitcase carry|front rack carry|overhead carry|rack pull|block pull|leg curl|knee extension|leg extension|hip abduction|hip adduction|biceps curl|hammer curl|preacher curl|concentration curl|triceps|lateral raise|front raise|rear delt fly|chest fly|windmill|jefferson curl)\b/.test(n)||c.pattern==='carry';
 const body=/\b(?:bodyweight|push up|pull up|chin up|dip|plank|hollow|sit up|inverted row|trx row|air squat|pistol|shrimp squat|skater squat|sissy squat|calf raise|tibialis raise|nordic|harop|razor|ring|handstand|handstannd|hspu|lever|planche|wall walk|dead bug|bird dog|arch|crunch|leg raise|knee raise|leg lift|toes to bar|tuck up|v up|dragon flag|hamstring slider|glute bridge|back extension|hip extension|dead hang|chin hold|german hang|rope climb|superman|flutter kick|knees to elbow)\b/.test(n);
 if(c.pattern==='weightlifting'||/\b(?:weightlifting|snatch|clean|jerk)\b/.test(s+' '+n))add('weightlifting');
 if(c.pattern==='skills'||/\b(?:ring|gymnastic|gymnastics|muscle up|handstand|handstannd|hspu|planche|lever|nordic|harop|razor curl|false grip|l sit|skin the cat|german hang|rope climb|dead hang|chin hold|candlestick|parallette|parallete|iron cross)\b/.test(n))add('gymnastics');
 if(c.pattern==='jump'||!(/\b(?:no|without)(?: a)? jump\b/.test(n))&&/\b(?:jump|plyometric|pogo|bound|hop|landing|deceleration|single under|double under)\b/.test(s+' '+n))add('jumps');
 if(mobility)add('mobility');
 if(c.pattern==='locomotion'||c.pattern==='throw'||/\b(?:conditioning|running|sprint|sled|ergometer|rowing|cycling|burpee|battle rope|crawl|crab walk|medicine ball|med ball|scoop toss)\b/.test(s+' '+n))add('conditioning');
 if(external||/\baccessory\b/.test(s)&&!body)add('weights');
 if(body&&!external)add('bodyweight');
 // An unweighted squat, lunge, step or trunk drill remains a bodyweight option.
 if(!external&&(['squat','hinge','core'].includes(c.pattern)||/\b(?:lunge|split squat|step up|step down|squat|trunk|abs|ab|back extension|cross chop|floor wiper|rolling pin|full moon|halfmoon|half moon)\b/.test(s+' '+n)))add('bodyweight');
 if(!out.length){
  // Provider context keeps non-exercise source videos reachable in their existing collection.
  if(e.kind&&e.kind!=='exercise')add(e.provider==='catalyst'?'weightlifting':e.provider==='monkey'?'gymnastics':'conditioning');
  else if(/\b(?:strength|general exercise|accessory)\b/.test(s)||['horizontal-pull','horizontal-push','vertical-pull','vertical-push'].includes(c.pattern)||c.muscle&&c.muscle!=='core')add('weights');
  else add('bodyweight');
 }
 return out;
}
root.LZExerciseQuality={safeUrl,youtubeId,mediaInfo,canonicalMediaUrl,correction,applyRecord,displayName,matches,guide,unavailable,excludedVideo,browseKey,categories,memberships};
})(typeof window==='undefined'?globalThis:window);
