(() => {
  'use strict';


  const expandedAlternatives=new WeakSet(),collapsedResults=new WeakSet();

  // Sheet cells and the progression dialog use the same planned and actual rows.
  function sheetExercise(exercise,api){
    const model=window.LZProgression;
    function alternatives(){
      return exercise.progression?.alternatives?.length?model.forExercise(exercise).alternatives:[];
    }
    const initial=alternatives();
    let altId=(initial.find(track=>track.id===Number(exercise.selectedAlternativeId))||initial[0])?.id;
    function track(key,write=false){
      const main=model.forExercise(exercise);
      if(write)exercise.progression=main;
      if(key==='weeks')return main;
      let alt=main.alternatives.find(t=>t.id===altId)||main.alternatives[0];
      if(!alt&&write){alt=model.addAlternative(main);model.setWeeks(alt,1);}
      if(alt){altId=alt.id;if(write)exercise.selectedAlternativeId=alt.id;}
      return alt;
    }
    const tag=key=>key==='weeks'?'main':'alt'+(altId||exercise.progression?.nextAlternative||1);
    const signature=t=>t?JSON.stringify([t.weeks,...t.rows.slice(0,t.weeks).map(r=>r.planned)]):'';
    function display(t,key){
      if(!t||(key==='alternative'&&t.weeks===1&&!t.rows[0].planned))return '';
      return Array.from({length:t.weeks},(_,i)=>'Week '+(i+1)+': '+(t.rows[i]?.planned||'')).join('\n');
    }
    function read(key){
      const t=track(key),draft=exercise.sheetDrafts?.[tag(key)];
      if(draft){
        if(draft.signature===signature(t))return draft.text;
        // Retain incomplete text typed in the previous spreadsheet while its original rows still match.
        if(key==='weeks'&&!exercise.weeklyPrescription&&exercise.progression&&
          draft.signature===signature(model.create(exercise.progression,exercise.mode))&&
          (parse(draft.text).pending||parse(draft.text).issue))return draft.text;
      }
      return display(t,key);
    }
    function parse(value){
      const weeks=new Map();let index=null,pending=false;
      for(const line of value.split('\n')){
        const match=/^\s*week\s+(\d+)\s*:\s?(.*)$/i.exec(line);
        if(match){
          index=Number(match[1]);
          if(index<1||index>52||weeks.has(index))return {issue:'Use each week number once, from 1 to 52.'};
          weeks.set(index,match[2]);
        }else if(/^\s*w(?:e(?:e(?:k(?:\s+\d*)?)?)?)?\s*$/i.test(line)){pending=true;index=null;}
        else if(index!==null)weeks.set(index,weeks.get(index)+'\n'+line);
        else if(line.trim()){index=1;weeks.set(1,line);}
      }
      return {weeks,pending};
    }
    function write(key,value){
      const parsed=parse(value),prior=track(key);
      const previousWeeks=prior?.weeks;
      let t=prior;
      if(parsed.weeks&&(prior||value.trim())&&(!parsed.pending||parsed.weeks.size)){
        t=track(key,true);
        const count=Math.max(parsed.pending?t.weeks:1,...parsed.weeks.keys());
        model.setWeeks(t,count);
        for(let i=0;i<count;i++){
          if(!parsed.pending||parsed.weeks.has(i+1))t.rows[i].planned=parsed.weeks.get(i+1)||'';
        }
        if(key==='weeks')exercise.weeklyPrescription=true;
      }
      const id=tag(key);
      if(value===display(t,key)){
        if(exercise.sheetDrafts)delete exercise.sheetDrafts[id];
      }else{
        (exercise.sheetDrafts||={})[id]={signature:signature(t),text:value};
      }
      if(previousWeeks!==t?.weeks)api.refreshWeekOptions();
      api.schedule();
    }
    return {
      id:'e'+exercise.id,source:exercise,track,tag,
      hasDraft(key){
        const t=track(key),draft=exercise.sheetDrafts?.[tag(key)];
        if(!draft||read(key)===display(t,key))return false;
        const raw=read(key);
        if(t&&/^\s*week +1\s*:?\s*$/i.test(raw)&&!t.rows[0].planned)return false;
        const parsed=parse(raw);
        return !!(parsed.issue||parsed.pending||!t||[...parsed.weeks].some(([n,value])=>n>t.weeks||value!==(t.rows[n-1]?.planned||'')));
      },
      get goal(){return api.isGoalExercise(exercise);},
      get name(){return exercise.name;},set name(value){exercise.name=value;delete exercise.exerciseId;api.schedule();},

      get weeks(){return read('weeks');},set weeks(value){write('weeks',value);},
      get alternative(){return read('alternative');},set alternative(value){write('alternative',value);},
      get alternatives(){return alternatives();},
      get alternativeId(){return altId;},
      selectAlternative(id){
        if(id==='new'){
          const main=model.forExercise(exercise);
          const alt=model.addAlternative(main);
          model.setWeeks(alt,1);
          exercise.progression=main;
          id=alt.id;
        }
        altId=id;
        exercise.selectedAlternativeId=id;
        api.schedule();
      },
      issue(key){return parse(read(key)).issue||'';}
    };
  }

class AthleteSpreadsheet extends HTMLElement {
  disconnectedCallback(){this.observer?.disconnect();}
  focusPrescription(id,key){
    const row=this.shadowRoot?.querySelector('[data-row="e'+id+'"]');
    if(key==='alternative')row?.closest('.wp-unit')?.querySelector('.wp-alt-toggle[aria-expanded="false"]')?.click();
    const cell=this.shadowRoot?.querySelector('[data-track-ex="e'+id+'"][data-track-key="'+key+'"]');
    const field=cell?.querySelector(':scope > .wp-scheme-draft textarea')||cell?.querySelector('.wp-week-line:not([hidden]) textarea');
    (field||cell?.closest('td')?.querySelector('.wp-alt-select')||this.shadowRoot?.querySelector('[data-grip="e'+id+'"]'))?.focus({preventScroll:true});
  }
  mount(athlete,api){
    const shadow=this.attachShadow({mode:'open'});
    shadow.innerHTML="<link rel=\"stylesheet\" href=\"athlete-sheet.css?v=results-toggle-focus\"><div id=\"workout-sheet\">\n  <div data-placement hidden></div>\n  <div data-workouts></div>\n  <span class=\"wp-sr\" role=\"status\" aria-live=\"polite\" data-status></span>\n</div>\n";
    const root=shadow.querySelector('#workout-sheet'),stage=root.querySelector('[data-workouts]');
    const style=shadow.querySelector('link');
    this.layoutReady=new Promise(resolve=>{
      if(style.sheet){resolve();return;}
      root.style.visibility='hidden';
      style.onload=style.onerror=()=>{root.style.removeProperty('visibility');resolve();};
    });
  const fields=['name','weeks','results','alternative'],heads=['Exercise','Scheme','Results','Alt. Prog.'];
  const days=athlete.days.slice();
  const schedule=days.map((_,index)=>index);
  const workouts=days.map(day=>day.exercises.map(exercise=>sheetExercise(exercise,api)));
  const visible=new Set(schedule.filter(d=>api.includesWorkout(days[d])));
  const weeklyField=k=>k==='weeks'||k==='alternative';
  const workoutName=d=>days[d].name||'Workout '+(d+1);
  const dayName=d=>'Day '+(schedule.indexOf(d)+1);
  const locate=id=>workouts.findIndex(list=>list.some(e=>e.id===id));
  const details=id=>id.startsWith('w')?{d:Number(id.slice(1)),whole:true}:{d:locate(id),whole:false};
  function itemName(id){const {d,whole}=details(id);return whole?workoutName(d):workouts[d].find(e=>e.id===id).name;}
  let openMenu=null,drag=null;
  const placement=root.querySelector('[data-placement]');
  function status(msg){root.querySelector('[data-status]').textContent=msg;}
  function el(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!=null)node.textContent=text;return node;}
  function button(label,fn){const b=el('button','cursor-interaction',label);b.type='button';b.addEventListener('click',fn);return b;}
  const linesOf=str=>str.split('\n');
  const numberOf=line=>Number(/^\s*week\s+(\d+)\b/i.exec(line)?.[1])||0;
  const nextWeek=(lines,i)=>{const used=new Set(lines.map((s,j)=>j===i?0:numberOf(s)));let n=1+Math.max(0,...lines.slice(0,i).map(numberOf));while(used.has(n))n++;return n;};
  const lineAt=area=>area.value.slice(0,area.selectionStart).split('\n').length-1;
  const startAt=(lines,i)=>lines.slice(0,i).reduce((n,s)=>n+s.length+1,0);
  function dismiss(){
    if(!openMenu)return;
    const {area,list}=openMenu;openMenu=null;list.remove();area.setAttribute('aria-expanded','false');area.removeAttribute('aria-controls');area.removeAttribute('aria-activedescendant');
  }
  stage.addEventListener('scroll',dismiss,{passive:true});
  function sync(area){area.parentElement.dataset.copy=area.value||area.placeholder;area.dispatchEvent(new Event('input',{bubbles:true}));}
  function suggest(area){
    dismiss();if(shadow.activeElement!==area || area.selectionEnd!==area.selectionStart)return;
    const lines=linesOf(area.value),index=lineAt(area),prefix=lines[index];
    if(!/^\s*we(?:e(?:k)?)?\s*$/i.test(prefix)||area.selectionStart!==startAt(lines,index)+prefix.length)return;
    if(nextWeek(lines,index)>52)return;
    const text='Week '+nextWeek(lines,index),id='wp-option-'+area.dataset.weekId;
    const list=el('div','wp-picks'),pick=button(text,accept);list.id=id+'-list';list.setAttribute('role','listbox');pick.id=id;pick.setAttribute('role','option');pick.setAttribute('aria-selected','true');pick.append(el('kbd','', 'Enter'));list.append(pick);area.parentElement.append(list);
    pick.addEventListener('pointerdown',e=>e.preventDefault());
    area.setAttribute('aria-controls',list.id);area.setAttribute('aria-expanded','true');area.setAttribute('aria-activedescendant',id);
    openMenu={area,list,accept};
    function accept(){
      dismiss();const from=startAt(lines,index);
      area.focus();area.setRangeText(text+': ',from,from+prefix.length,'end');sync(area);
    }
  }
  function nameSuggestions(area,e){
    area.setAttribute('role','combobox');area.setAttribute('aria-autocomplete','list');area.setAttribute('aria-expanded','false');
    let selected=0;
    function show(){
      dismiss();
      area.parentElement.dataset.copy=area.value||area.placeholder;
      const records=window.LZIdentity.search(area.value,30);
      if(!records.length)return;
      const list=el('div','wp-picks wp-name-picks');list.id='wp-names-'+e.id;list.setAttribute('role','listbox');
      selected=0;
      const accept=()=>{
        const record=records[selected];area.value=record.name;e.name=record.name;
        area.parentElement.dataset.copy=area.value;area.dispatchEvent(new Event('change'));dismiss();
      };
      records.forEach((record,i)=>{
        const option=button(record.name,()=>{selected=i;accept();});
        option.id=list.id+'-'+i;option.setAttribute('role','option');option.setAttribute('aria-selected',String(i===0));list.append(option);
      });
      list.onpointerdown=ev=>ev.preventDefault();root.append(list);
      const b=area.getBoundingClientRect(),width=Math.min(300,innerWidth-12);list.style.width=width+'px';
      list.style.left=Math.max(4,Math.min(b.left,innerWidth-width-6))+'px';
      if(innerHeight-b.bottom<140&&b.top>145){list.style.top='auto';list.style.bottom=(innerHeight-b.top)+'px';}else list.style.top=b.bottom+'px';
      area.setAttribute('aria-controls',list.id);area.setAttribute('aria-expanded','true');area.setAttribute('aria-activedescendant',list.firstChild.id);
      openMenu={area,list,accept};
    }
    area.addEventListener('input',show);area.addEventListener('focus',show);area.addEventListener('blur',dismiss);
    area.addEventListener('keydown',ev=>{
      if(ev.isComposing)return;
      if(openMenu?.area!==area){
        if(ev.key==='Enter'){ev.preventDefault();area.blur();}
        return;
      }
      if(['ArrowUp','ArrowDown'].includes(ev.key)){
        ev.preventDefault();const list=openMenu.list;selected=Math.min(list.children.length-1,Math.max(0,selected+(ev.key==='ArrowUp'?-1:1)));
        [...list.children].forEach((item,i)=>item.setAttribute('aria-selected',String(i===selected)));
        const item=list.children[selected];item.scrollIntoView({block:'nearest'});area.setAttribute('aria-activedescendant',item.id);
      }else if(ev.key==='Enter'){ev.preventDefault();openMenu.accept();}else if(ev.key==='Escape'){ev.preventDefault();dismiss();}
    });
  }
  function columnWidths(day,open){
    let canonical=day.sheetWidths||[26,29,23,22];
    if(canonical.length===3){
      const [name,scheme,alternative]=canonical;
      canonical=[name,scheme*.55,scheme*.45,alternative];
    }
    if(open)return canonical;
    const [name,scheme,results,alternative]=canonical;
    const factor=1+alternative/(scheme+results);
    return [name,scheme*factor,results*factor];
  }
  function visibleWidths(widths,collapsed){
    if(!collapsed)return widths;
    const [name,scheme,results,...alternative]=widths;
    return [name,scheme+results,...alternative];
  }
  function applyWidths(part,widths,custom){
    const total=widths.reduce((a,b)=>a+b,0);
    if(custom)part.style.flex='0 0 '+(total+2)+'px';
    part.style.setProperty('--week-columns','minmax(0,'+widths[1]+'fr) minmax(0,'+widths[2]+'fr)');
    const shown=visibleWidths(widths,part.hasAttribute('data-results-collapsed'));
    part.querySelectorAll('col').forEach((col,i)=>col.style.width=(100*shown[i]/total)+'%');
  }
  function resizer(d,column,heading){
    const handle=el('button','wp-resize');handle.type='button';handle.dataset.resize=column;
    handle.title=column<0?'Resize workout table':'Resize '+heading;handle.setAttribute('aria-label',handle.title);
    const part=()=>handle.closest('.wp-unit');
    function widths(){
      const th=[...part().querySelectorAll('th')];return th.length?th.map(h=>h.getBoundingClientRect().width):visibleWidths(columnWidths(days[d],expandedAlternatives.has(days[d])),collapsedResults.has(days[d])).map((w,_,all)=>part().clientWidth*w/all.reduce((a,b)=>a+b,0));
    }
    function adjust(initial,dx){
      const total=initial.reduce((a,b)=>a+b);
      const next=initial.map((w,i)=>Math.max(65,Math.min(1800,Math.round(column<0?w*(total+dx)/total:w+(i===column?dx:0)))));
      if(collapsedResults.has(days[d])){
        const [,scheme,results]=columnWidths(days[d],true);
        const combined=next[1],schemeWidth=combined*scheme/(scheme+results);
        next.splice(1,1,schemeWidth,combined-schemeWidth);
      }
      if(next.length===4)days[d].sheetWidths=next;
      else{
        const [,s,r,a]=columnWidths(days[d],true),fraction=a/(s+r+a);
        days[d].sheetWidths=[next[0],next[1]*(1-fraction),next[2]*(1-fraction),(next[1]+next[2])*fraction];
      }
      applyWidths(part(),next,true);
    }
    let start;
    handle.onpointerdown=ev=>{if(ev.button!==0)return;ev.preventDefault();dismiss();start={x:ev.clientX,widths:widths()};handle.setPointerCapture(ev.pointerId);};
    handle.onpointermove=ev=>{if(start)adjust(start.widths,ev.clientX-start.x);};
    handle.onlostpointercapture=()=>{if(start){start=null;api.schedule();}};
    handle.onkeydown=ev=>{if(['ArrowRight','ArrowLeft'].includes(ev.key)){ev.preventDefault();adjust(widths(),ev.key==='ArrowRight'?20:-20);api.schedule();}};
    return handle;
  }
  const model=window.LZProgression;
  const entriesById=new Map(workouts.flat().map(e=>[e.id,e]));
  const exerciseById=id=>entriesById.get(id);
  function applyWeekFilter(){
    const week=api.week;
    for(const cell of stage.querySelectorAll('.wp-track')){
      const lines=cell.querySelectorAll('.wp-week-line');
      for(const line of lines)line.hidden=!!week&&Number(line.dataset.index)!==week-1;
      cell.querySelector('.wp-missing-week')?.remove();
      if(week&&lines.length&&week>lines.length)cell.append(el('small','wp-missing-week','No week '+week));
    }
  }
  function focusTrack(e,key,i,result=false){
    const cell=stage.querySelector('[data-track-ex="'+e.id+'"][data-track-key="'+key+'"]');
    if(!cell)return;
    const target=i??Math.max(0,api.week-1);
    if(i==null&&target>=cell.querySelectorAll('.wp-week-line').length){
      (cell.querySelector('.wp-scheme-draft textarea')||cell.closest('td')?.querySelector('.wp-alt-select'))?.focus({preventScroll:true});return;
    }
    if(api.week&&api.week!==target+1){api.focusWeek(target+1);applyWeekFilter();}
    (cell.querySelector('[data-index="'+target+'"] '+(result?'[data-result-week]':'textarea'))||cell.querySelector('textarea'))?.focus({preventScroll:true});
  }
  function saveTrack(e,key){
    if(e.source.sheetDrafts)delete e.source.sheetDrafts[e.tag(key)];
    if(key==='weeks')e.source.weeklyPrescription=true;
    api.schedule();
  }
  function weekChange(e,key,task,syncSets=true){
    const t=e.track(key,true),previousWeeks=t.weeks;
    task(t);saveTrack(e,key);
    if(t.weeks!==previousWeeks)api.refreshWeekOptions();
    if(key==='weeks'&&syncSets)api.applyWeekToSets(e.source);
  }
  function trackHandle(e,key,i){
    const node=el('button',i===null?'wp-grip wp-track-grip':'wp-week-word',i===null?'':'Week');
    node.type='button';node.dataset.trackGrip=i===null?'alternative':'week';node.dataset.ex=e.id;node.dataset.key=key;
    if(i!==null)node.dataset.index=i;
    node.title=i===null?'Move alternative to another exercise':'Move week '+(i+1);
    node.setAttribute('aria-label',node.title);return node;
  }
  function drawWeeks(e,key,td){
    const cell=el('div','wp-track');cell.dataset.trackEx=e.id;cell.dataset.trackKey=key;td.append(cell);
    const draft=e.hasDraft(key);
    if(draft){
      const legacy=el('div','wp-scheme-draft');editor(e,key,legacy);cell.append(legacy);
      legacy.addEventListener('change',()=>requestAnimationFrame(()=>{
        if(cell.isConnected&&!e.hasDraft(key)){cell.remove();drawWeeks(e,key,td);applyWeekFilter();}
      }));
      if(key!=='weeks')return;
    }
    const track=e.track(key);
    const count=track?.weeks||1;
    for(let i=0;i<count;i++){
      const row=el('div','wp-week-line'),chip=el('span','wp-week-chip'),num=el('input'),box=el('div','wp-box'),area=el('textarea');
      row.dataset.index=i;
      num.inputMode='numeric';num.value=String(i+1);num.setAttribute('aria-label','Week number');num.dataset.weekNumber='';
      let labelRemoved=!!track?.rows[i]?.sheetHideWeek;
      chip.append(trackHandle(e,key,i),num);chip.hidden=labelRemoved;
      area.rows=1;area.value=track?.rows[i]?.planned||'';area.dataset.weekId=e.id+'-'+key;
      labelWeekField(area,e,key,i);
      box.dataset.copy=area.value;box.append(area);
      if(key==='weeks'){
        const scheme=el('div','wp-scheme-entry');scheme.append(chip,box);if(draft){box.hidden=true;}
        row.classList.add('wp-paired-week');row.append(scheme);
        const resultBox=el('div','wp-box wp-result-entry'),result=el('textarea');
        result.rows=1;result.dataset.resultWeek=i;result.dataset.resultEx=e.id;result.value=track.rows[i].actual;
        resultBox.dataset.copy=result.value;labelWeekField(result,e,key,i);
        let completed=false;
        result.oninput=event=>{
          if(!event.isComposing){
            // The shared Week chip labels both entries. Accept a typed prefix in either field.
            const heading=/^week +\d+ *: */i;
            if(heading.test(result.value))result.value=result.value.replace(heading,'');
            else if(!completed&&result.value.toLowerCase()==='we'){
              result.value='';completed=true;
            }else if(completed&&/^ek *\d{0,2} *: */i.test(result.value)){
              result.value=result.value.replace(/^ek *\d{0,2} *: */i,'');completed=false;
            }else if(completed&&result.value&&!/^e(?:k(?: *\d{0,2})? *)?$/i.test(result.value)){
              if(/^[a-z]/i.test(result.value))result.value='we'+result.value;
              completed=false;
            }
          }
          resultBox.dataset.copy=result.value;
          e.track('weeks',true).rows[i].actual=result.value;
          api.schedule();
        };
        result.onkeydown=ev=>{
          if(ev.isComposing||ev.key!=='Enter'||ev.shiftKey)return;
          ev.preventDefault();
          const t=e.track('weeks');
          if(i+1>=t.weeks){
            if(t.weeks>=52){status('Maximum 52 weeks.');return;}
            model.setWeeks(e.track('weeks',true),t.weeks+1);
            api.refreshWeekOptions();api.schedule();render();
          }
          focusTrack(e,'weeks',i+1,true);
        };
        result.addEventListener('paste',ev=>pasteWeeks(ev,true));
        resultBox.append(result);row.append(resultBox);
      }else row.append(chip,box);
      cell.append(row);
      let expanded=false,startedEmpty=!area.value;
      function input(){
        if(!area.value)startedEmpty=true;
        if(expanded){
          // Accept typing out the rest of the week label after its automatic completion.
          if(/^ek\s*\d{0,2}\s*:\s?/i.test(area.value)){area.value=area.value.replace(/^ek\s*\d{0,2}\s*:\s?/i,'');expanded=false;}
          else if(area.value&&!/^e(?:k(?:\s*\d{0,2})?\s*)?$/i.test(area.value)){
            if(/^[a-z]/i.test(area.value))area.value='we'+area.value;
            expanded=false;
          }
        }
        if(/^week\s+\d+\s*:\s?/i.test(area.value)){area.value=area.value.replace(/^week\s+\d+\s*:\s?/i,'');labelRemoved=false;chip.hidden=false;num.value=String(i+1);}
        if((startedEmpty||chip.hidden)&&area.value.toLowerCase()==='we'){
          expanded=true;labelRemoved=false;chip.hidden=false;num.value=String(i+1);area.value='';
        }else if(!chip.hidden||!/^w(?:e(?:e(?:k)?)?)?$/i.test(area.value)){
          if(chip.hidden&&!labelRemoved&&area.value.trim()){chip.hidden=false;num.value=String(i+1);}
        }else if(/^we(?:e|k)?$/i.test(area.value)){
          expanded=area.value.toLowerCase()==='we';
          labelRemoved=false;chip.hidden=false;num.value=String(i+1);area.value='';
        }else{
          if(e.track(key))weekChange(e,key,t=>{t.rows[i].planned=area.value;},false);
          else e[key]=area.value;
          box.dataset.copy=area.value;return;
        }
        weekChange(e,key,t=>{t.rows[i].planned=area.value;if(!labelRemoved)delete t.rows[i].sheetHideWeek;},false);
        if(area.value&&area.value.toLowerCase()!=='w')startedEmpty=false;
        box.dataset.copy=area.value||area.placeholder;
      }
      area.oninput=input;
      area.onchange=()=>{
        if(key==='weeks'&&i===0){api.applyWeekToSets(e.source);api.schedule();}
        if(!track&&e.alternatives.length&&!td.querySelector('.wp-alt-select')){
          // The first typed alternative creates its track immediately.
          td.querySelector('.wp-add-alt')?.remove();
          td.prepend(alternativeToolbar(e));
        }
      };
      function erase(){
        const t=e.track(key);
        if(t&&t.weeks>1&&!area.value&&!t.rows[i].actual){
          weekChange(e,key,t=>{t.rows.splice(i,1);model.setWeeks(t,t.weeks-1);});
          render();focusTrack(e,key,Math.max(0,i-1));
        }else{
          labelRemoved=true;chip.hidden=true;
          if(t)weekChange(e,key,t=>{t.rows[i].sheetHideWeek=true;},false);
          area.focus();area.setSelectionRange(0,0);
        }
      }
      function backspace(ev){
        const target=ev.target;
        if(chip.hidden||target.selectionStart!==target.selectionEnd||target.selectionStart!==0)return;
        if(target===num&&num.value)return;
        ev.preventDefault();
        if(target===area&&num.value){num.value=num.value.slice(0,-1);num.focus();num.setSelectionRange(num.value.length,num.value.length);}
        else erase();
      }
      row.addEventListener('beforeinput',ev=>{if(ev.inputType==='deleteContentBackward'&&(ev.target===num||ev.target===area))backspace(ev);});
      row.addEventListener('keydown',ev=>{
        if(ev.isComposing)return;
        if(ev.key==='Backspace'&&(ev.target===num||ev.target===area)){backspace(ev);return;}
        if(ev.target!==area||ev.key!=='Enter'||ev.shiftKey)return;
        ev.preventDefault();if((e.track(key)?.weeks||1)>=52){status('Maximum 52 weeks.');return;}
        const prefix=area.value.slice(0,area.selectionStart),suffix=area.value.slice(area.selectionEnd);
        weekChange(e,key,t=>{t.rows[i].planned=prefix;t.rows.splice(i+1,0,model.row({planned:suffix},t.format));model.setWeeks(t,t.weeks+1);});
        render();const next=stage.querySelector('[data-track-ex="'+e.id+'"][data-track-key="'+key+'"] .wp-week-line[data-index="'+(i+1)+'"]');
        next.querySelector('.wp-week-chip').hidden=!suffix;focusTrack(e,key,i+1);
      });
      num.onblur=()=>{if(!num.value.trim())num.value=String(i+1);};
      num.onchange=()=>{
        const t=e.track(key),j=Number(num.value)-1;
        if(!t||!Number.isInteger(j)||j<0||j>=t.weeks){num.value=String(i+1);return;}
        if(j===i)return;
        weekChange(e,key,t=>{t.rows.splice(j,0,t.rows.splice(i,1)[0]);});render();focusTrack(e,key,j);
      };
      area.addEventListener('paste',ev=>pasteWeeks(ev,false));
      function pasteWeeks(ev,result){
        const field=result?'actual':'planned';
        const text=ev.clipboardData.getData('text/plain').replace(/\r\n?/g,'\n').trimEnd();
        if(!/^\s*week\s+[+-]?\d+\s*:/i.test(text))return;
        ev.preventDefault();
        const plans=new Map();
        let week;
        for(const line of text.trimStart().split('\n')){
          const heading=/^\s*week\s+([+-]?\d+)\s*:\s?(.*)$/i.exec(line);
          if(heading){
            week=Number(heading[1]);
            if(week<1||week>52||plans.has(week)){
              api.notify('Paste canceled. Use each week number once, from 1 to 52.');
              return;
            }
            plans.set(week,heading[2]);
          }else{
            if(/^\s*week\s+(?:[+-]?\d|[^:]*:)/i.test(line)){
              api.notify('Paste canceled. Give each week its own numbered label, such as Week 3:.');
              return;
            }
            plans.set(week,plans.get(week)+'\n'+line);
          }
        }
        const current=e.track(key),replaced=[];
        for(const [number,plan] of plans){
          const old=current?.rows[number-1]?.[field];
          if(old&&old!==plan)replaced.push(number);
        }
        if(replaced.length&&(plans.size>1||week!==i+1)&&
           !window.confirm('Replace existing '+(result?'results':'prescriptions')+' for '+(replaced.length===1?'week ':'weeks ')+replaced.join(', ')+'?'))return;
        const put=t=>{
          model.setWeeks(t,Math.max(t.weeks,...plans.keys()));
          for(const [number,plan] of plans){
            t.rows[number-1][field]=plan;
            if(!result)delete t.rows[number-1].sheetHideWeek;
          }
        };
        if(result){put(e.track(key,true));api.refreshWeekOptions();api.schedule();}
        else weekChange(e,key,put);
        render();focusTrack(e,key,plans.keys().next().value-1,result);
      }
    }
  }
  function trackDestination(x,y,source){
    const hit=shadow.elementFromPoint(x,y);if(!hit)return null;
    if(source.dataset.trackGrip==='alternative')return hit.closest('[data-alt-destination]');
    return hit.closest('.wp-week-line');
  }
  function moveTrack(source,dest,after){
    const data=source.dataset;
    const a=exerciseById(data.ex),cell=dest.closest('.wp-track'),whole=data.trackGrip==='alternative';
    const b=exerciseById(whole?dest.dataset.altDestination:cell.dataset.trackEx);
    if(whole&&a===b)return;
    const mainA=model.forExercise(a.source),mainB=a===b?mainA:model.forExercise(b.source);
    const alt=(e,p)=>p.alternatives.find(t=>t.id===e.alternativeId);
    if(whole){
      const old=alt(a,mainA);if(!old)return;
      const fresh=model.addAlternative(mainB),id=fresh.id;Object.assign(fresh,old,{id});
      mainA.alternatives.splice(mainA.alternatives.indexOf(old),1);
      const draft=a.source.sheetDrafts?.['alt'+old.id];
      if(draft){(b.source.sheetDrafts||={})['alt'+id]=draft;delete a.source.sheetDrafts['alt'+old.id];}
      a.source.selectedAlternativeId=mainA.alternatives[0]?.id;b.source.selectedAlternativeId=id;
    }else{
      const from=data.key==='weeks'?mainA:alt(a,mainA),toKey=cell.dataset.trackKey;
      let to=toKey==='weeks'?mainB:alt(b,mainB);
      if(!from)return;
      if(!to){to=model.addAlternative(mainB);to.rows=[];to.weeks=0;b.source.selectedAlternativeId=to.id;}
      const i=+data.index,j=+dest.dataset.index;
      if(from===to&&i===j)return;
      if(from!==to&&to.weeks>=52){status('Maximum 52 weeks.');return;}
      const pos=Math.min(to.weeks,j+(after?1:0));
      const moved=from.rows.splice(i,1)[0];to.rows.splice(pos-(from===to&&i<pos?1:0),0,moved);
      if(from!==to){
        if(from.weeks===1)from.rows.unshift(model.row({},from.format));
        model.setWeeks(from,Math.max(1,from.weeks-1));model.setWeeks(to,to.weeks+1);
      }
      if(data.key==='weeks')a.source.weeklyPrescription=true;if(toKey==='weeks')b.source.weeklyPrescription=true;
    }
    a.source.progression=mainA;b.source.progression=mainB;
    if(!whole){if(data.key==='weeks')api.applyWeekToSets(a.source);if(cell.dataset.trackKey==='weeks')api.applyWeekToSets(b.source);}
    // Remount wrappers so selected alternative IDs follow the transferred tracks.
    api.refreshSheet();api.schedule();
  }
  let trackDrag=null,clickSource=null;
  function markTrack(){
    root.querySelector('[data-track-drop]')?.removeAttribute('data-track-drop');
    trackDestination(trackDrag.clientX,trackDrag.clientY,trackDrag.handle)?.setAttribute('data-track-drop','');
  }
  function scrollTrack(){
    if(!trackDrag?.active||!root.isConnected)return;
    trackDrag.frame=0;
    if(scrollAtEdge(trackDrag.clientX,trackDrag.clientY)){markTrack();trackDrag.frame=requestAnimationFrame(scrollTrack);}
  }
  root.addEventListener('pointerdown',ev=>{
    const handle=ev.target.closest('[data-track-grip]');if(!handle||!ev.isPrimary||ev.button!==0)return;
    trackDrag={handle,x:ev.clientX,y:ev.clientY,pointer:ev.pointerId};handle.setPointerCapture(ev.pointerId);
  });
  root.addEventListener('pointermove',ev=>{
    if(!trackDrag||trackDrag.pointer!==ev.pointerId)return;
    if(!trackDrag.active&&Math.hypot(ev.clientX-trackDrag.x,ev.clientY-trackDrag.y)<5)return;
    trackDrag.active=true;trackDrag.clientX=ev.clientX;trackDrag.clientY=ev.clientY;
    markTrack();if(!trackDrag.frame)trackDrag.frame=requestAnimationFrame(scrollTrack);
  });
  root.addEventListener('pointerup',ev=>{
    if(!trackDrag||trackDrag.pointer!==ev.pointerId)return;
    const gesture=trackDrag;trackDrag=null;if(!gesture.active)return;
    cancelAnimationFrame(gesture.frame);
    const dest=trackDestination(ev.clientX,ev.clientY,gesture.handle);root.querySelector('[data-track-drop]')?.removeAttribute('data-track-drop');
    suppressClick=true;clickSource=null;
    if(dest){const box=dest.getBoundingClientRect();requestAnimationFrame(()=>{if(root.isConnected)moveTrack(gesture.handle,dest,ev.clientY>box.top+box.height/2);});}
  });
  root.addEventListener('pointercancel',()=>{trackDrag=null;root.querySelector('[data-track-drop]')?.removeAttribute('data-track-drop');});
  root.addEventListener('keydown',ev=>{if(ev.key==='Escape'){clickSource=null;status('');}});
  root.addEventListener('click',ev=>{
    const source=ev.target.closest('[data-track-grip]');
    if(clickSource?.isConnected){
      const dest=clickSource.dataset.trackGrip==='week'?ev.target.closest('.wp-week-line'):ev.target.closest('[data-alt-destination]');
      if(dest){const previous=clickSource;clickSource=null;status('');if(previous!==source)moveTrack(previous,dest,false);return;}
    }
    clickSource=source;if(source)status(source.title+' · select a destination, or press Escape');
  });
  function labelEditor(area,e,key){
    area.setAttribute('aria-label',(e.name||'Unnamed exercise')+', '+heads[fields.indexOf(key)]+(e.goal&&key==='name'?', goal exercise':''));
  }
  function labelWeekField(area,e,key,index){
    area.setAttribute('aria-label',(e.name||'Exercise')+' '+(area.hasAttribute('data-result-week')?'results':key==='weeks'?'main progression':'alternative')+' week '+(index+1));
  }
  function editor(e,key,parent){
    const box=el('div','wp-box'),area=el('textarea'),hasWeeks=weeklyField(key);area.rows=1;
    if(key==='name'){area.dataset.nameId=e.id;nameSuggestions(area,e);}
    if(key==='alternative')area.placeholder='Week 1';
    area.value=e[key];
    labelEditor(area,e,key);
    box.dataset.copy=area.value||area.placeholder;box.append(area);parent.append(box);
    let initialWeek;
    area.addEventListener('focus',()=>{
      if(key==='weeks')initialWeek=window.LZProgression.forExercise(e.source).rows[0].planned;
    });
    area.addEventListener('input',event=>{
      if(key==='alternative'&&!event.isComposing&&event.inputType?.startsWith('insert')&&
         area.value.trim()&&!/\n|^\s*(?:w|we|wee|week\b.*)$/i.test(area.value)&&
         /^(?:w|we|wee)?$/i.test(e.alternative)){
        area.setRangeText('Week 1: ',0,0,'preserve');
      }
      e[key]=area.value;
      box.dataset.copy=area.value||area.placeholder;
      if(hasWeeks){
        suggest(area);
        const issue=e.issue(key);
        area.setAttribute('aria-invalid',String(!!issue));
        warning.textContent=issue;
      }
    });
    if(key==='weeks')area.addEventListener('change',()=>{
      if(window.LZProgression.forExercise(e.source).rows[0].planned!==initialWeek){
        api.applyWeekToSets(e.source);api.schedule();
      }
    });
    if(key==='name')area.addEventListener('change',()=>{api.bindExerciseName(e.source,area.value);api.automaticRoles();area.value=e.name;box.dataset.copy=e.name;area.closest('tr').toggleAttribute('data-goal',e.goal);const role=area.closest('tr').querySelector('.wp-role');if(role)role.value=e.source.role;api.schedule();api.refreshProgramNames();});
    if(!hasWeeks)return area;
    const warning=el('small','wp-warning',e.issue(key));warning.setAttribute('role','status');parent.append(warning);area.setAttribute('aria-invalid',String(!!e.issue(key)));
    area.dataset.weekId=e.id+'-'+key;area.setAttribute('role','combobox');area.setAttribute('aria-autocomplete','list');area.setAttribute('aria-expanded','false');area.spellcheck=false;
    area.addEventListener('click',()=>{suggest(area);});
    area.addEventListener('keyup',ev=>{if(['ArrowUp','ArrowDown','Home','End','ArrowLeft','ArrowRight'].includes(ev.key)){suggest(area);}});
    area.addEventListener('blur',dismiss);
    area.addEventListener('keydown',ev=>{
      if(openMenu?.area!==area||ev.isComposing)return;
      if((ev.key==='Enter'||ev.key==='Tab')&&!ev.shiftKey){ev.preventDefault();openMenu.accept();}
      else if(ev.key==='Escape'){ev.preventDefault();dismiss();}
    });
    return area;
  }
  function alternativeToolbar(e){
    const toolbar=el('div','wp-track-toolbar'),chooser=el('select','wp-alt-select'),alternatives=e.alternatives;
    chooser.setAttribute('aria-label',e.name+' alternative track');
    for(const t of alternatives)chooser.add(new Option(model.trackName(alternatives,t.id),String(t.id)));
    chooser.add(new Option('Add Alternative','new'));chooser.value=String(e.alternativeId);
    chooser.onchange=()=>{e.selectAlternative(chooser.value==='new'?'new':Number(chooser.value));render();focusTrack(e,'alternative');};
    const label=el('span','wp-alt-label','Alt '+(chooser.selectedIndex+2));label.setAttribute('aria-hidden','true');
    const wrap=el('div','wp-alt-control');wrap.append(chooser,label);toolbar.append(trackHandle(e,'alternative',null),wrap);
    return toolbar;
  }
  function alternativeCell(td,e){
    td.classList.add('wp-alternative');td.dataset.altDestination=e.id;
    if(e.alternatives.length){td.append(alternativeToolbar(e));
    }else{
      const add=button('+ Alternative',()=>{e.selectAlternative('new');render();focusTrack(e,'alternative');});
      add.classList.add('wp-add-alt');td.append(add);
    }
    drawWeeks(e,'alternative',td);
  }
  function labelGrip(g,id){
    const label='Actions for '+(itemName(id)||'Unnamed exercise');
    g.setAttribute('aria-label',label);g.setAttribute('data-tooltip',label);
  }
  function grip(id){
    const g=button('',()=>openPlacement(id));g.classList.add('wp-grip');g.dataset.grip=id;
    labelGrip(g,id);return g;
  }
  function unit(d){
    const part=el('section','wp-unit'),tools=el('div','wp-tools');part.dataset.workout=d;tools.dataset.destination=d;
    const h=el('h3','',workoutName(d)+' ');if(workoutName(d)!==dayName(d))h.append(el('span','',dayName(d)));
    tools.dataset.context=api.pinState(days[d]);
    tools.append(grip('w'+d),h);tools.insertAdjacentHTML('beforeend',api.workoutTypeControl(days[d]));
    const type=tools.querySelector('[data-day-type]');if(type.closest('[data-legacy]'))type.selectedIndex=-1;
    type.onchange=()=>api.updateWorkoutType(days[d],type.value);
    const trash=button('',()=>api.removeWorkout(days[d]));
    trash.classList.add('wp-delete-day');
    trash.title='Delete '+workoutName(d);
    trash.setAttribute('aria-label',trash.title);
    trash.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/></svg>';
    const open=expandedAlternatives.has(days[d]),collapsed=collapsedResults.has(days[d]);
    part.toggleAttribute('data-results-collapsed',collapsed);
    const resultsToggle=button(collapsed?'Show Results':'Results',()=>{
      if(collapsed)collapsedResults.delete(days[d]);else collapsedResults.add(days[d]);
      render();stage.querySelector('[data-workout="'+d+'"] .wp-results-toggle')?.focus({preventScroll:true});
    });
    resultsToggle.classList.add('wp-results-toggle');
    resultsToggle.setAttribute('aria-expanded',String(!collapsed));
    resultsToggle.title=(collapsed?'Show':'Hide')+' Results for '+workoutName(d);
    resultsToggle.setAttribute('aria-label',resultsToggle.title);
    if(collapsed&&workouts[d].length)tools.append(resultsToggle);
    const toggle=button('Alt. Prog.',()=>{
      if(open)expandedAlternatives.delete(days[d]);else expandedAlternatives.add(days[d]);
      render();stage.querySelector('[data-workout="'+d+'"] .wp-alt-toggle')?.focus({preventScroll:true});
    });
    toggle.classList.add('wp-alt-toggle');toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',(open?'Hide':'Show')+' Alternative Progressions for '+workoutName(d));
    part.toggleAttribute('data-alt-open',open);tools.append(toggle,trash,resizer(d,-1));part.append(tools);
    const addExercise=button('+ Exercise',()=>api.addExercise(days[d]));
    addExercise.classList.add('wp-add-exercise');addExercise.setAttribute('aria-label','Add exercise to '+workoutName(d));
    if(!workouts[d].length){part.append(addExercise);return part;}
    const table=el('table');table.setAttribute('aria-label',workoutName(d)+' weekly progression');
    const cg=el('colgroup');const columns=(open?fields:fields.slice(0,3)).filter(key=>key!=='results'||!collapsed);columns.forEach(()=>cg.append(el('col')));table.append(cg);
    const head=table.createTHead().insertRow();columns.forEach((key,i)=>{const txt=heads[fields.indexOf(key)];
      const th=el('th');th.scope='col';th.setAttribute('aria-label',txt);
      th.append(key==='results'?resultsToggle:el('span','',txt));
      th.append(resizer(d,i,txt));head.append(th);
    });
    const body=table.createTBody();workouts[d].forEach(e=>{const tr=body.insertRow();tr.dataset.row=e.id;tr.dataset.context=api.pinState(days[d],e.source);if(e.goal)tr.dataset.goal='';
      columns.filter(key=>key!=='results').forEach(key=>{const td=tr.insertCell();if(key==='name'){td.className='wp-name';
        const content=el('div','wp-name-content'),wrap=el('div','wp-name-wrap');
        wrap.append(grip(e.id));content.append(wrap);td.append(content);editor(e,key,wrap);
        const picker=el('span','wp-role-picker');td.append(picker);drawRole(e,picker);
        }else if(key==='alternative'){
        alternativeCell(td,e);
      }else{
        td.colSpan=collapsed?1:2;drawWeeks(e,key,td);
      }});});
    part.append(table,addExercise);return part;
  }
  function drawRole(e,picker){
    const source=e.source,support=['Secondary','Tertiary'].includes(source.role);
    picker.innerHTML=api.roleBadge(source);
    const role=el(support?'button':'select','wp-role');role.setAttribute('aria-label','Exercise role for '+(e.name||'new exercise'));
    if(support){
      role.type='button';role.setAttribute('aria-haspopup','dialog');
      role.onclick=()=>api.editRole(source,source.role,picker);
    }else{
      for(const v of ['Choose','Goal','Primary','Secondary','Tertiary'])role.add(new Option(v==='Choose'?'Unassigned':v,v));
      role.value=source.role||'Choose';role.onchange=()=>{const v=role.value;role.value=source.role;api.editRole(source,v,picker);};
    }
    picker.append(role);
    const td=picker.closest('td');td.querySelector('.wp-goal-link')?.remove();
    if(e.goal){
      const target=button('',()=>api.showRelated(source));
      target.classList.add('wp-goal-link');target.dataset.relatedGoal=source.id;
      target.title='Show goal relationships for '+(e.name||'goal');
      target.setAttribute('aria-label',target.title);target.setAttribute('aria-pressed',String(api.goalFocus===String(source.id)));
      target.append(picker.querySelector('[data-badge="Goal"] svg').cloneNode(true));
      td.querySelector('.wp-name-wrap').append(target);
    }
    td.toggleAttribute('data-linked',support&&!!api.goalFocus&&api.pinState(days[locate(e.id)],source)==='match');
  }
  this.refreshRoles=refreshRoles;
  function refreshRoles(){
    for(const part of stage.querySelectorAll('.wp-unit')){
      const d=Number(part.dataset.workout);
      part.querySelector('.wp-tools').dataset.context=api.pinState(days[d]);
      for(const tr of part.querySelectorAll('[data-row]')){
        const e=exerciseById(tr.dataset.row);drawRole(e,tr.querySelector('.wp-role-picker'));
        labelGrip(tr.querySelector('[data-grip]'),e.id);
        labelEditor(tr.querySelector('[data-name-id]'),e,'name');
        tr.querySelector('.wp-alt-select')?.setAttribute('aria-label',e.name+' alternative track');
        for(const cell of tr.querySelectorAll('[data-track-key]')){
          for(const area of cell.querySelectorAll('textarea')){
            const line=area.closest('.wp-week-line'),key=cell.dataset.trackKey;
            if(line)labelWeekField(area,e,key,Number(line.dataset.index));
            else labelEditor(area,e,key);
          }
        }
        tr.toggleAttribute('data-goal',e.goal);tr.dataset.context=api.pinState(days[d],e.source);
      }
    }
  }
  function pin(id){
    const {d,whole}=details(id);
    api.pinExercise(whole?'w'+days[d].id:id);
  }
  function render(){
    const left=stage.scrollLeft;
    dismiss();placement.hidden=true;
    const shown=schedule.filter(d=>visible.has(d));
    if(api.grouped)shown.sort((a,b)=>Number(days[b].type==='Upper')-Number(days[a].type==='Upper'));
    if(!shown.length){stage.replaceChildren(el('p','wp-empty',schedule.length?'Choose a workout above.':'Add a day to start your program.'));return;}
    stage.replaceChildren(...shown.map(d=>{
      const part=unit(d);
      applyWidths(part,columnWidths(days[d],expandedAlternatives.has(days[d])),!!days[d].sheetWidths);
      return part;
    }));
    if(shown.length===1)stage.firstElementChild.style.minWidth='100%';
    applyWeekFilter();stage.scrollLeft=left;
  }
  function relocate(id,d,anchor=null,after=false,swap=false){
    const source=details(id);if(source.whole){
      if(source.d===d)return;const a=schedule.indexOf(source.d),b=schedule.indexOf(d);
      if(api.grouped&&days[source.d].type!==days[d].type){api.notify('Turn off Group Upper And Lower in Days to move a day between pairs.');return;}
      if(swap||api.grouped||visible.size<schedule.length)[schedule[a],schedule[b]]=[schedule[b],schedule[a]];
      else schedule.splice(b,0,schedule.splice(a,1)[0]);
    }else{
      if(anchor===id)return;const list=workouts[source.d],idx=list.findIndex(e=>e.id===id);
      const [e]=list.splice(idx,1),target=workouts[d],place=target.findIndex(x=>x.id===anchor);
      target.splice(place<0?target.length:place+(after?1:0),0,e);
    }
    athlete.days.splice(0,athlete.days.length,...schedule.map(index=>days[index]));
    workouts.forEach((list,index)=>{days[index].exercises=list.map(entry=>entry.source);});
    api.schedule();
    if(!source.whole&&api.revealMovedExercise(days[d],id))return;
    api.refreshWorkoutFilter();
    render();status(itemName(id)+' moved to '+dayName(source.whole?source.d:d));
  }
  function openPlacement(id){
    dismiss();const {d,whole}=details(id);placement.replaceChildren();placement.hidden=false;
    placement.append(el('strong','',itemName(id)));
    const select=el('select'),label=el('label','',whole?'Swap With':'Move To');
    schedule.forEach(dest=>{if(whole&&(dest===d||(api.grouped&&days[dest].type!==days[d].type)))return;const opt=el('option','',dayName(dest)+' · '+workoutName(dest));opt.value=dest;select.append(opt);});
    if(!whole)select.value=d;label.append(select);placement.append(label);
    const pos=el('select'),posLabel=el('label','','Position');posLabel.append(pos);
    function positions(){pos.replaceChildren();const end=el('option','','At End');end.value='';pos.append(end);
      for(const e of workouts[Number(select.value)])if(e.id!==id){const opt=el('option','','Before '+e.name);opt.value=e.id;pos.append(opt);}}
    if(!whole){positions();select.addEventListener('change',positions);placement.append(posLabel);}
    const done=()=>{placement.hidden=true;root.querySelector('[data-grip="'+id+'"]')?.focus({preventScroll:true});};
    const move=button(whole?'Swap Days':'Move',()=>{relocate(id,Number(select.value),pos.value,false,whole);done();});move.disabled=whole&&!select.options.length;placement.append(move);
    if(!whole){
      const exercise=workouts[d].find(entry=>entry.id===id).source;
      placement.append(button('Exercise Settings',()=>{done();api.editExerciseSettings(exercise);}),button('Edit Progression',()=>{done();api.openProgression(exercise.id);}),
        button('Add Alternative Progression',()=>{done();api.openProgression(exercise.id,true);}),
        button('Delete Exercise',()=>{done();api.removeExercise(days[d],exercise);}));
    }
    if(whole){
      const name=el('input');name.value=days[d].name;name.setAttribute('aria-label','Workout name');
      placement.append(name,button('Save Name',()=>{done();api.updateDay(days[d],name.value.trim(),days[d].type);}));

    }
    placement.append(button('Cancel',done));placement.onkeydown=ev=>{if(ev.key==='Escape'){ev.preventDefault();done();}};
    select.focus();
  }
  function destination(x,y,id){
    const hit=document.elementFromPoint(x,y);
    const bin=hit?.closest('[data-sheet-bin]');
    if(bin&&id.startsWith('e'))return {type:'delete',node:bin};
    const filter=hit?.closest('.workout-filter');
    if(filter?.matches('.compare-picker'))return {node:filter,type:'compare'};
    if(filter){
      filter.open=true;
      const label=document.elementFromPoint(x,y)?.closest('[data-workout-destination]');
      const d=label?days.findIndex(day=>day.id===Number(label.dataset.workoutDestination)):-1;
      return d<0||(details(id).whole&&details(id).d===d)?null:{node:label,type:'move',d};
    }
    const target=shadow.elementFromPoint(x,y);if(!target||!root.contains(target))return null;
    const dest=target.closest('[data-destination],[data-workout]');if(!dest)return null;
    const d=Number(dest.dataset.destination??dest.dataset.workout),source=details(id);
    if(source.whole&&source.d===d)return null;
    const row=target.closest('[data-row]');
    if(row&&!source.whole){
      if(row.dataset.row===id)return null;const bounds=row.getBoundingClientRect(),after=y>bounds.top+bounds.height/2;
      return {node:row,type:'move',d,anchor:row.dataset.row,after};
    }
    return {node:dest,type:'move',d};
  }
  function clearDrag(){
    root.querySelector('[data-drop]')?.removeAttribute('data-drop');
    document.querySelector('.athlete-nav [data-drop]')?.removeAttribute('data-drop');
    if(drag){const last=drag;drag=null;cancelAnimationFrame(last.frame);delete last.handle.dataset.dragActive;if(last.handle.hasPointerCapture(last.pointer))last.handle.releasePointerCapture(last.pointer);}
  }
  function markDrop(){
    root.querySelector('[data-drop]')?.removeAttribute('data-drop');
    document.querySelector('.athlete-nav [data-drop]')?.removeAttribute('data-drop');
    const dest=destination(drag.clientX,drag.clientY,drag.id);
    if(dest)dest.node.dataset.drop=dest.anchor?(dest.after?'after':'before'):'target';
  }
  function scrollEdge(){
    if(!drag?.active)return;drag.frame=0;
    if(scrollAtEdge(drag.clientX,drag.clientY)){markDrop();drag.frame=requestAnimationFrame(scrollEdge);}
  }
  function scrollAtEdge(x,y){
    const h=window.innerHeight,edge=54,dy=y<edge?y-edge:y>h-edge?y-h+edge:0;
    const box=stage.getBoundingClientRect();
    const dx=x<box.left+edge?-12:x>box.right-edge?12:0,left=stage.scrollLeft;
    if(dx)stage.scrollLeft+=dx;
    const old=window.scrollY;if(dy)window.scrollBy(0,Math.sign(dy)*Math.min(15,Math.ceil(Math.abs(dy)/3)));
    return window.scrollY!==old||stage.scrollLeft!==left;
  }
  let suppressClick=false;
  root.addEventListener('pointerdown',ev=>{
    suppressClick=false;const handle=ev.target.closest('[data-grip]');if(!handle||!ev.isPrimary||ev.button!==0)return;
    clearDrag();drag={handle,id:handle.dataset.grip,x:ev.clientX,y:ev.clientY,pointer:ev.pointerId,active:false};handle.setPointerCapture(ev.pointerId);
  });
  root.addEventListener('pointermove',ev=>{
    if(!drag||drag.pointer!==ev.pointerId)return;
    if(!drag.active&&Math.hypot(ev.clientX-drag.x,ev.clientY-drag.y)<5)return;
    drag.active=true;drag.clientX=ev.clientX;drag.clientY=ev.clientY;drag.handle.dataset.dragActive='';ev.preventDefault();placement.hidden=true;
    markDrop();if(!drag.frame)drag.frame=requestAnimationFrame(scrollEdge);
  });
  root.addEventListener('pointerup',ev=>{
    if(!drag||drag.pointer!==ev.pointerId)return;
    const {active,id}=drag,dest=active&&destination(ev.clientX,ev.clientY,id);clearDrag();suppressClick=active;
    if(!dest)return;
    // Keep the touch target mounted through the browser's final touch event.
    requestAnimationFrame(()=>{if(!root.isConnected)return;if(dest.type==='delete'){const d=locate(id);api.removeExercise(days[d],workouts[d].find(e=>e.id===id).source);}else if(dest.type==='compare')pin(id);else relocate(id,dest.d,dest.anchor,dest.after);});
  });
  root.addEventListener('pointercancel',clearDrag);
  root.addEventListener('lostpointercapture',ev=>{if(drag&&ev.pointerId===drag.pointer)clearDrag();});
  root.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&drag)clearDrag();});
  root.addEventListener('click',ev=>{if(suppressClick&&ev.detail){suppressClick=false;ev.stopImmediatePropagation();ev.preventDefault();}},true);
  render();

  }
}
customElements.define('athlete-spreadsheet',AthleteSpreadsheet);
})();
