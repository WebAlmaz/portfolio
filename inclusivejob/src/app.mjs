import {jobs as seedJobs} from './jobs.mjs';
const jobs=[...seedJobs];
let newJobNumber=0, activeSkill='';
import {filterJobs,buildDraft,validateDemoAuth,skillKey} from './domain.mjs';
const $=id=>document.getElementById(id);
const mode={remote:'Удалённо',hybrid:'Гибрид',onsite:'В офисе'};
const stages={yes:'Есть очный этап',no:'Нет очных этапов',unknown:'Не указано. Уточните у работодателя.'};
let current=null, opener=null, authMode='login', signedIn=false, accountOpener=null;
const authKeys=['name','email','password'];
const drafts=new Map();
const visionKey='inclusivejob:vision';
function setVision(enabled){
 document.documentElement.classList.toggle('vision-mode',enabled);
 $('vision-mode').setAttribute('aria-pressed',String(enabled));
}
function saveDraft(){
 if(!current)return;
 const experience=$('experience').value,draft=$('draft').value,generated=!$('result').hidden;
 if(experience||generated)drafts.set(current.id,{experience,draft,generated});
 else drafts.delete(current.id);
}
function jobButton(id){return [...$('cards').querySelectorAll('[data-job]')].find(button=>button.dataset.job===id);}
function focus(id){const target=$(id);target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'});}
function filters(){return {remoteOnly:$('remote').checked,flexibleOnly:$('flexible').checked,noVisitOnly:$('no-visit').checked,region:$('region').value,query:$('job-search').value,skill:activeSkill};}
function render(){
 const state=filters(),found=filterJobs(jobs,state);
 $('count').textContent='Вакансий: '+found.length;
 $('empty').hidden=!!found.length;
 const active=Number(state.remoteOnly)+Number(state.flexibleOnly)+Number(state.noVisitOnly)+Number(Boolean(state.region))+Number(Boolean(state.query.trim()))+Number(Boolean(activeSkill));
 $('clear-skill').hidden=!activeSkill;
 $('active-skill-label').textContent=activeSkill;
 $('search-clear').hidden=!state.query;
 $('reset').disabled=!active;
 $('cards').replaceChildren(...found.map(j=>{
  const li=document.createElement('li'), card=$('job-template').content.cloneNode(true);
  const article=card.querySelector('article');
  for(const [key,value] of Object.entries({title:j.title,company:j.employer==='Демовакансия'?j.location:j.employer+' · '+j.location,mode:mode[j.workMode],schedule:j.flexible?'Гибкий график':'Фиксированный график',salary:j.salary,summary:j.summary}))card.querySelector('.'+key).textContent=value;
  const tags=card.querySelector('.skill-tags');
  for(const skill of j.skills??[]){
   const item=document.createElement('span');item.setAttribute('role','listitem');
   const tag=document.createElement('button');tag.type='button';tag.className='skill-tag';tag.textContent=skill;
   tag.dataset.skill=skillKey(skill);tag.dataset.skillJob=j.id;
   tag.setAttribute('aria-pressed',String(Boolean(activeSkill)&&skillKey(activeSkill)===skillKey(skill)));
   item.append(tag);tags.append(item);
   tag.addEventListener('click',()=>toggleSkill(skill,j.id));
  }
  tags.hidden=!tags.childElementCount;
  const b=card.querySelector('button.plain');b.setAttribute('aria-label','Подробнее: '+j.title);b.dataset.job=j.id;
  if(current?.id===j.id){article.classList.add('selected-job');b.setAttribute('aria-current','true');}
  b.addEventListener('click',()=>openVacancy(j,b));li.append(card);return li;
 }));
 if(current)opener=jobButton(current.id);
}
function clearDraft(){
 $('experience').value='';$('draft').value='';$('result').hidden=true;$('copy-feedback').textContent='';clearError();
}
function openVacancy(j,b){
 if(history.state?.inclusiveJobVacancy!==j.id){
  const method=history.state?.inclusiveJobVacancy?'replaceState':'pushState';
  history[method]({...history.state,inclusiveJobVacancy:j.id},'');
 }
 show(j,b);
}
function show(j,b){
 if(current?.id===j.id){focus('job-title');return;}
 saveDraft();
 current=j;opener=b;
 for(const card of $('cards').querySelectorAll('.selected-job'))card.classList.remove('selected-job');
 for(const previous of $('cards').querySelectorAll('[aria-current]'))previous.removeAttribute('aria-current');
 b.closest('article').classList.add('selected-job');b.setAttribute('aria-current','true');
 $('job-title').textContent=j.title;$('job-company').textContent=j.employer+' · '+j.location;
 $('job-summary').textContent=j.summary;$('job-mode').textContent=mode[j.workMode];
 $('job-schedule').textContent=j.schedule;$('job-salary').textContent=j.salary;
 $('job-interview').textContent=j.interview;$('job-stages').textContent=stages[j.inPersonStages];
 $('job-accessibility').textContent=j.accessibility;
 clearDraft();
 const saved=drafts.get(j.id);
 if(saved){$('experience').value=saved.experience;$('draft').value=saved.draft;$('result').hidden=!saved.generated;}
 $('detail').hidden=false;$('workspace').dataset.view='detail';focus('job-title');
}
function hideDetail(returnFocus=false){
 const button=opener;
 saveDraft();
 current=null;opener=null;$('detail').hidden=true;$('workspace').dataset.view='catalog';clearDraft();
 for(const card of $('cards').querySelectorAll('.selected-job'))card.classList.remove('selected-job');
 for(const previous of $('cards').querySelectorAll('[aria-current]'))previous.removeAttribute('aria-current');
 if(returnFocus){if(button?.isConnected)button.focus();else focus('main-title');}
}
function closeVacancy(returnFocus=false){
 const hasHistoryEntry=Boolean(history.state?.inclusiveJobVacancy);
 hideDetail(returnFocus);
 if(hasHistoryEntry)history.back();
}
function onFilter(){
 if(current&&!filterJobs(jobs,filters()).some(job=>job.id===current.id))closeVacancy();
 render();
}
function restoreVacancy(){
 const id=history.state?.inclusiveJobVacancy;
 const button=id&&jobButton(id);
 if(button){
  const job=jobs.find(entry=>entry.id===id);
  screen('jobs');show(job,button);
 }else if(current){
  screen('jobs');hideDetail(true);
 }
}
addEventListener('popstate',restoreVacancy);
function clearFilters(){ activeSkill='';$('remote').checked=false;$('flexible').checked=false;$('no-visit').checked=false;$('region').value='';$('job-search').value=''; }
function reset(){ clearFilters();onFilter();focus('remote'); }
function toggleSkill(skill,id){
 const key=skillKey(skill);
 activeSkill=skillKey(activeSkill)===key?'':skill;
 $('catalog-feedback').textContent='';
 onFilter();
 const tag=[...$('cards').querySelectorAll('.skill-tag')].find(button=>button.dataset.skillJob===id&&button.dataset.skill===key);
 if(tag){tag.focus({preventScroll:true});tag.scrollIntoView({block:'nearest'});}
 else focus('job-search');
}
$('clear-skill').addEventListener('click',()=>{activeSkill='';onFilter();focus('job-search');});
$('job-search').addEventListener('input',()=>{$('catalog-feedback').textContent='';onFilter();});
$('search-clear').addEventListener('click',()=>{$('job-search').value='';$('catalog-feedback').textContent='';onFilter();$('job-search').focus();});
const newFields=['title','region','mode','summary'];
const regionChoices=new Map([...$('region').options].filter(option=>option.value).map(option=>[option.value,option.textContent]));
for(const [value,label] of regionChoices)$('new-region').add(new Option(label,value));
function newError(key,message=''){
 const field=$('new-'+key),hint=$('new-'+key+'-error');
 if(message)field.setAttribute('aria-invalid','true');else field.removeAttribute('aria-invalid');
 hint.textContent=message;hint.hidden=!message;
}
for(const key of newFields)$('new-'+key).addEventListener('input',()=>{newError(key);$('new-validation').textContent='';});
$('add-job').addEventListener('click',()=>{
 $('new-job-form').reset();for(const key of newFields)newError(key);
 $('new-validation').textContent='';$('job-dialog').showModal();
});
$('new-cancel').addEventListener('click',()=>$('job-dialog').close());
$('job-dialog').addEventListener('close',()=>{$('add-job').focus();});
$('new-job-form').addEventListener('submit',event=>{
 event.preventDefault();
 const value=(key,max=600)=>$('new-'+key).value.trim().slice(0,max);
 const title=value('title',90),region=value('region'),workMode=value('mode'),summary=value('summary');
 const errors={
  title:title?'':'Введите название должности.',
  region:regionChoices.has(region)?'':'Выберите регион работы.',
  mode:Object.hasOwn(mode,workMode)?'':'Выберите формат работы.',
  summary:summary?'':'Коротко опишите задачи.'
 };
 for(const key of newFields)newError(key,errors[key]);
 const first=newFields.find(key=>errors[key]);
 if(first){$('new-validation').textContent='Проверьте обязательные поля.';$('new-'+first).focus();return;}
 const flexible=$('new-flexible').checked;
 const stage=value('stages');
 const skills=[...new Map(value('skills',150).split(',').map(item=>item.trim().slice(0,45)).filter(Boolean).map(item=>[item.toLowerCase(),item])).values()].slice(0,3);
 const job={id:'local-demo-'+(++newJobNumber),title,region,workMode,summary,flexible,skills,
  employer:value('employer',80)||'Демовакансия',location:regionChoices.get(region),
  salary:value('salary',70)||'Оплата не указана',schedule:flexible?'Гибкий график':'Подробности графика не указаны',
  interview:'Подробности собеседования не указаны.',inPersonStages:Object.hasOwn(stages,stage)?stage:'unknown',
  accessibility:value('accessibility',350)||'Условия доступности не указаны.'};
 const hadFilters=$('reset').disabled===false;
 jobs.unshift(job);
 clearFilters();if(current)closeVacancy();render();
 $('job-dialog').close();
 $('catalog-feedback').textContent='Вакансия добавлена в начало списка.'+(hadFilters?' Поиск и фильтры сброшены.':'');
});
function clearError(){ $('form-error').textContent='';$('experience').removeAttribute('aria-invalid'); }
function clearAuthError(key){
 $('auth-'+key).removeAttribute('aria-invalid');$('auth-'+key+'-error').textContent='';
 $('auth-summary').textContent='';
}
function clearAuth(){
 $('auth-form').reset();
 $('auth-password').type='password';$('password-toggle').textContent='Показать';$('password-toggle').setAttribute('aria-pressed','false');
 for(const k of authKeys)clearAuthError(k);
}
function screen(view){
 $('workspace').hidden=view!=='jobs';$('auth').hidden=view!=='auth';$('profile').hidden=view!=='profile';
 $('preferences').open=false;
 $('auth-open').textContent=signedIn?'Профиль':'Войти';
}
function openAuth(mode,openerButton=null){
 if(openerButton)accountOpener=openerButton;
 authMode=mode;const reg=mode==='register';clearAuth();
 $('name-row').hidden=!reg;$('auth-name').required=reg;
 $('auth-title').textContent=reg?'Создать аккаунт':'Вход';
 $('auth-intro').textContent=reg?'Попробуйте, как выглядит регистрация.':'Попробуйте, как выглядит вход в профиль.';
 $('auth-submit').textContent=reg?'Создать демопрофиль':'Войти в демопрофиль';
 $('auth-switch-hint').textContent=reg?'Уже есть аккаунт?':'Нет аккаунта?';
 $('auth-switch').textContent=reg?'Войти':'Зарегистрироваться';
 screen('auth');focus('auth-title');
}
function returnToJobs(returnAccountFocus=false){
 clearAuth();screen('jobs');
 if(returnAccountFocus&&accountOpener?.isConnected)accountOpener.focus();else focus(current?'job-title':'main-title');
}
$('remote').addEventListener('change',onFilter);$('flexible').addEventListener('change',onFilter);$('no-visit').addEventListener('change',onFilter);$('region').addEventListener('change',onFilter);
$('reset').addEventListener('click',reset);$('empty-reset').addEventListener('click',reset);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){
 if($('preferences').open){$('preferences').open=false;$('preferences').querySelector('summary').focus();}
}});
$('back').addEventListener('click',()=>closeVacancy(true));
$('draft-jump').addEventListener('click',()=>focus('experience'));
$('theme-control').addEventListener('change',()=>{document.documentElement.dataset.theme=$('theme-control').value;});
$('vision-mode').addEventListener('click',()=>{
 const enabled=!document.documentElement.classList.contains('vision-mode');
 setVision(enabled);
 try{
  if(enabled)localStorage.setItem(visionKey,'1');
  else localStorage.removeItem(visionKey);
 }catch{/* If storage is unavailable, the setting still works on this page. */}
});
$('transparency').addEventListener('change',()=>{document.documentElement.classList.toggle('solid-controls',$('transparency').checked);});
$('to-top').addEventListener('click',()=>{
 $('home').focus({preventScroll:true});
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 window.scrollTo({top:0,behavior:calm?'instant':'smooth'});
});
$('home').addEventListener('click',()=>{closeVacancy();returnToJobs();});
$('auth-open').addEventListener('click',()=>{if(signedIn){screen('profile');focus('profile-title');}else openAuth('login',$('auth-open'));});
$('auth-switch').addEventListener('click',()=>openAuth(authMode==='login'?'register':'login'));
$('guest').addEventListener('click',()=>returnToJobs(true));
$('profile-jobs').addEventListener('click',()=>returnToJobs());
$('logout').addEventListener('click',()=>{signedIn=false;returnToJobs(true);});
$('password-toggle').addEventListener('click',()=>{
 const showing=$('auth-password').type==='password';
 $('auth-password').type=showing?'text':'password';$('password-toggle').setAttribute('aria-pressed',String(showing));
 $('password-toggle').textContent=showing?'Скрыть':'Показать';
});
$('fill-demo').addEventListener('click',()=>{
 if(authMode==='register')$('auth-name').value='Айдана';
 $('auth-email').value='demo@example.com';$('auth-password').value='Demo-2026';
 for(const k of authKeys)clearAuthError(k);
 $('auth-submit').focus();
});
for(const k of authKeys)$('auth-'+k).addEventListener('input',()=>clearAuthError(k));
$('auth-form').addEventListener('submit',e=>{
 e.preventDefault();for(const k of authKeys)clearAuthError(k);
 const errors=validateDemoAuth(authMode,Object.fromEntries(authKeys.map(k=>[k,$('auth-'+k).value])));
 const first=Object.keys(errors)[0];
 if(first){
  for(const [k,msg] of Object.entries(errors)){$('auth-'+k).setAttribute('aria-invalid','true');$('auth-'+k+'-error').textContent=msg;}
  $('auth-summary').textContent='Проверьте поля формы.';focus('auth-'+first);return;
 }
 clearAuth();signedIn=true;screen('profile');focus('profile-title');
});

/* Dismiss non-modal overlays when keyboard focus moves away. */
document.addEventListener('focusin',e=>{
 const prefs=$('preferences');
 if(prefs.open&&!prefs.contains(e.target))prefs.open=false;
});

$('experience').addEventListener('input',clearError);
$('draft').addEventListener('input',()=>{$('copy-feedback').textContent='';});
$('reply-form').addEventListener('submit',e=>{
 e.preventDefault();if(!current)return;
 const answer=buildDraft(current,$('experience').value);
 if(!answer.ok){$('form-error').textContent=answer.error;$('experience').setAttribute('aria-invalid','true');focus('experience');return;}
 clearError();$('draft').value=answer.text;$('result').hidden=false;$('copy-feedback').textContent='';focus('draft');
});
$('copy').addEventListener('click',async()=>{
 const d=$('draft');
 if(!d.value.trim()){$('copy-feedback').textContent='Черновик пуст.';d.focus();return;}
 try{await navigator.clipboard.writeText(d.value);$('copy-feedback').textContent='Черновик скопирован.';}
 catch{d.focus();d.select();$('copy-feedback').textContent='Текст выделен. Нажмите Ctrl+C или ⌘C.';}
});
try{setVision(localStorage.getItem(visionKey)==='1');}catch{}
render();
restoreVacancy();
