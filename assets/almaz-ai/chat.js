(()=>{
'use strict'
const base=new URL('.',document.currentScript.src)
const root=new URL('../../',base)
const staticDemo=document.currentScript.dataset.mode==='demo'
const api=document.currentScript.dataset.api||new URL('/api/chat',location.href).href
const projects=window.AlmazCatalog, locales=window.AlmazText
const tg='https://t.me/Bish_kgz', wa='https://wa.me/996702666699'
const page=document.documentElement.lang
const storage=(key,v)=>{try{
 const s=key==='lang'?localStorage:sessionStorage,k='almaz1-'+key
 if(v===undefined)return JSON.parse(s.getItem(k))
 s.setItem(k,JSON.stringify(v))
}catch{}}
let lang=storage('lang')||page,t=locales[lang]||locales.ru,history=storage('messages')||[]
let checking=false,mode='demo',running,selected,opener
function el(tag,parent,cls,text){
 const n=document.createElement(tag)
 if(cls)n.className=cls
 if(text)n.textContent=text
 parent?.append(n)
 return n
}
const paths={
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7h.01',
 new:'M3 12a9 9 0 1 1 2.64 6.36M3 12V6m0 6h6',close:'M6 6l12 12M6 18L18 6',full:'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6',
 send:'M12 20V4m-7 7 7-7 7 7',stop:'M6 6h12v12H6Z',down:'M12 4v16m-7-7 7 7 7-7',
 about:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
 skills:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
 projects:'M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z',
 services:'M3 8h18v12H3zM9 8V4h6v4M3 12q9 5 18 0',
 brief:'M4 4h16v13H9l-5 4zM8 9h8M8 13h5',contact:'M4 20 20 4M6 4h14v14'
}
function icon(b,k){
 b.title=t[k];b.setAttribute('aria-label',t[k])
 b.innerHTML='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
}
function btn(parent,text,fn,cls=''){
 const b=el('button',parent,cls,text);b.type='button';b.onclick=fn;return b
}
function link(parent,url,text){
 const a=el('a',parent,'',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a
}
function logo(p){const i=el('img',p,'crystal');i.src=base+'logo.svg';i.alt='';return i}
const header=btn(document.querySelector('.bar nav'),'',()=>open(),'almaz-ai-entry')
const pageText=locales[page]||locales.ru
header.setAttribute('aria-label',pageText.openLabel);logo(header);el('span',header,'',pageText.name)
const fab=btn(document.body,'',()=>open(),'almaz-ai-fab')
logo(fab);fab.title=pageText.openLabel;fab.setAttribute('aria-label',pageText.openLabel)
for(const id of Object.keys(projects)){
 const actions=document.querySelector(id==='calculator'?'.calc-actions':'.case.'+(id==='cheksiz'?'cheksyz':id)+' .actions')
 if(actions)btn(actions.parentElement,locales[page].ask,()=>open(id),'almaz-ai-ask')
}
const dialog=el('dialog',document.body,'almaz-ai')
dialog.setAttribute('aria-labelledby','almaz-assistant-title')
dialog.innerHTML='<div class="ai-top"><div class="identity"><b id="almaz-assistant-title"></b><small></small></div><select><option>RU</option><option>KY</option><option>EN</option></select></div><div class="log" role="log" aria-live="polite"></div><div class="bottom"><div class="notice"></div><div class="ai-tools"><div class="ai-suggestions" role="group" hidden></div></div><div class="input"><textarea rows="1" maxlength="1600"></textarea></div><small></small></div>'
const $=q=>dialog.querySelector(q),top=$('.ai-top'),log=$('.log'),input=$('textarea'),select=$('select')
top.prepend(logo(null))
const info=btn(top,'',()=>toggleHelp(help.hidden),'help-toggle')
top.insertBefore(info,select)
const help=el('section',null,'ai-help');help.id='almaz-ai-help';help.hidden=true
help.setAttribute('aria-labelledby','almaz-ai-help-title')
help.tabIndex=0
const helpTitle=el('h2',help);helpTitle.id='almaz-ai-help-title'
const helpUse=el('p',help),helpHow=el('h3',help),helpMode=el('p',help)
dialog.insertBefore(help,log);info.setAttribute('aria-controls',help.id);info.setAttribute('aria-expanded','false')
function toggleHelp(show){help.hidden=!show;info.setAttribute('aria-expanded',String(show))}
dialog.addEventListener('cancel',e=>{if(!help.hidden){e.preventDefault();toggleHelp(false);info.focus()}})
const reset=el('dialog',document.body,'almaz-ai-reset')
reset.setAttribute('aria-labelledby','almaz-reset-title')
reset.setAttribute('aria-describedby','almaz-reset-message')
const resetTitle=el('h2',reset);resetTitle.id='almaz-reset-title'
const resetMessage=el('p',reset);resetMessage.id='almaz-reset-message'
const resetActions=el('div',reset,'reset-actions')
const resetCancel=btn(resetActions,'',()=>reset.close(),'reset-cancel')
resetCancel.autofocus=true
const resetConfirm=btn(resetActions,'',()=>{
 reset.close()
 history=[];save();render();input.focus()
},'reset-confirm')

function placeReset(){
 if(!reset.open)return
 const v=window.visualViewport,viewTop=v?.offsetTop||0,viewLeft=v?.offsetLeft||0
 const viewRight=viewLeft+(v?.width||innerWidth),viewBottom=viewTop+(v?.height||innerHeight)
 const chatLeft=dialog.offsetLeft,chatRight=chatLeft+dialog.offsetWidth
 const leftEdge=Math.max(viewLeft,chatLeft)+10,rightEdge=Math.min(viewRight,chatRight)-10
 const buttonTop=dialog.offsetTop+dialog.clientTop+$('.bottom').offsetTop+fresh.offsetTop
 reset.style.setProperty('--reset-width',Math.max(0,Math.min(360,rightEdge-leftEdge))+'px')
 reset.style.setProperty('--reset-height',Math.max(0,viewBottom-viewTop-16)+'px')
 const left=Math.max(leftEdge,rightEdge-reset.offsetWidth)
 const y=Math.max(viewTop+8,Math.min(buttonTop-reset.offsetHeight-8,viewBottom-reset.offsetHeight-8))
 reset.style.setProperty('--reset-x',left+'px')
 reset.style.setProperty('--reset-y',y+'px')
}
const fresh=btn($('.ai-tools'),'',()=>{
 if(!history.length||running||reset.open)return
 reset.lang=lang
 resetTitle.textContent=t.new;resetMessage.textContent=t.clear
 resetCancel.textContent=t.resetCancel;resetConfirm.textContent=t.resetConfirm
 fresh.focus({preventScroll:true})
 reset.showModal();placeReset();refreshHint()
},'fresh-chat')
const full=btn(top,'',()=>dialog.classList.toggle('wide'))
const close=btn(top,'',()=>dialog.close())
const down=btn($('.bottom'),'',()=>scrollEnd(),'down')
const send=btn($('.input'),'',()=>running?running.abort():ask(input.value),'send')
function save(){history=history.slice(-40);storage('messages',history)}
function scrollEnd(){log.scrollTop=log.scrollHeight;down.hidden=true}
log.onscroll=()=>down.hidden=log.scrollHeight-log.scrollTop-log.clientHeight<70
function resize(){
 input.style.height='auto';input.style.height=Math.min(input.scrollHeight,110)+'px'
}

const quietHints=matchMedia('(prefers-reduced-motion: reduce)')
let hintTimer,hintIndex=0
function refreshHint(resetHint=false){
 clearTimeout(hintTimer)
 if(resetHint||quietHints.matches||document.activeElement===input){
  hintIndex=0;input.placeholder=t.writeQuestion
 }
 if(!dialog.open||document.hidden||quietHints.matches||document.activeElement===input||input.value||reset.open)return
 hintTimer=setTimeout(()=>{
  if(!dialog.open||document.hidden||quietHints.matches||document.activeElement===input||input.value||reset.open)return
  const hints=[t.writeQuestion,...t.suggestions]
  hintIndex=(hintIndex+1)%hints.length
  input.placeholder=hints[hintIndex]
  refreshHint()
 },3600)
}
input.addEventListener('focus',()=>refreshHint(true))
input.addEventListener('blur',()=>queueMicrotask(()=>refreshHint()))
quietHints.addEventListener('change',()=>refreshHint(true))
document.addEventListener('visibilitychange',()=>refreshHint())
reset.addEventListener('close',()=>refreshHint())
input.oninput=()=>{resize();refreshHint()}
input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();ask(input.value)}}
select.onchange=()=>{lang=select.value.toLowerCase();storage('lang',lang);t=locales[lang];render()}
function labels(){
 $('#almaz-assistant-title').textContent=t.name
 dialog.lang=lang;select.value=lang.toUpperCase();select.setAttribute('aria-label',t.lang)
 for(const [b,k] of [[fresh,'new'],[full,'full'],[close,'close'],[down,'down'],[send,running?'stop':'send']])icon(b,k)
 input.setAttribute('aria-label',t.placeholder)
 fresh.hidden=history.length===0
 suggestions.hidden=false
 for(const chip of suggestions.querySelectorAll('button'))chip.setAttribute('aria-disabled',String(checking||Boolean(running)))
 icon(info,'info')
 helpTitle.textContent=t.info;helpUse.textContent=t.helpUse;helpHow.textContent=t.helpHow
 helpMode.textContent=mode==='api'?t.helpApi:t.helpDemo
 const subtitle=$('.identity small')
 subtitle.textContent=mode==='demo'?t.subtitle:t[mode]
 subtitle.classList.toggle('is-online',mode==='demo')
 $('.notice').textContent=mode==='api'?t.privacy:''
 $('.bottom small').textContent=mode==='api'?t.warn:t.localFooter
 select.disabled=fresh.disabled=!!running
 for(const b of dialog.querySelectorAll('.project-followup'))b.hidden=mode!=='api'
}
async function check(){
 if(location.protocol==='file:'||staticDemo)return
 checking=true;send.disabled=true;labels()
 try{
  const r=await fetch(api,{signal:AbortSignal.timeout(4500)})
  const data=await r.json()
  if(!r.ok||!['api','demo'].includes(data.mode))throw Error()
  mode=data.mode;input.maxLength=data.max||1600
 }catch{mode='offline'}
 checking=false;send.disabled=false
 labels()
}
function open(id){
 opener=document.activeElement
 dialog.showModal();render();viewport();if(!checking)check()
 if(id)prefill(id)
}
function prefill(id){
 selected=id;input.value=t.topic+' '+projects[id].name;resize();input.focus()
}
function viewport(){
 if(!dialog.open)return
 const v=window.visualViewport
 dialog.style.setProperty('--vh',(v?.height||innerHeight)+'px')
 dialog.style.setProperty('--offset',(v?.offsetTop||0)+'px')
 placeReset()
}
window.visualViewport?.addEventListener('resize',viewport)
window.visualViewport?.addEventListener('scroll',placeReset)
window.addEventListener('resize',viewport)
dialog.onclose=()=>{clearTimeout(hintTimer);if(reset.open)reset.close();toggleHelp(false);running?.abort();opener?.focus({preventScroll:true})}
for(const entry of document.querySelectorAll('[data-almaz-contact],[data-almaz-faq]')){
 entry.addEventListener('click',()=>{open();opener=entry});entry.hidden=false
}
const topics=['about','skills','projects','services','brief','contact']
function quick(parent){
 const grid=el('div',parent,'quick')
 for(const k of topics){
  const b=btn(grid,'',()=>ask(t[k],k))
  icon(b,k);b.append(t[k])
 }
 return grid
}
const suggestions=$('.ai-suggestions')
function renderSuggestions(){
 suggestions.replaceChildren();suggestions.setAttribute('aria-label',t.suggestionsLabel)
 for(const question of t.suggestions)btn(suggestions,question,()=>{
  if(!checking&&!running)ask(question,undefined,undefined,true)
 })
}
function render(){
 renderSuggestions();labels();log.replaceChildren();input.value='';selected=null;resize();refreshHint(true)
 if(!history.length){
  const intro=el('div',log,'intro-ai')
  logo(intro);el('h2',intro,'',t.hi);el('p',intro,'',t.intro);quick(intro)
 }else for(const m of history)bubble(m)
 scrollEnd()
}
function markdown(p,text){
 p.replaceChildren()
 for(const part of text.split(/(\*\*[^*\n]+\*\*|https:\/\/[^\s)]+|#[a-z][a-z0-9-]*)/g)){
  if(part.startsWith('**')&&part.endsWith('**'))el('strong',p,'',part.slice(2,-2))
  else if([tg,wa,'https://github.com/WebAlmaz',...Object.values(projects).flatMap(x=>[x.url,x.git])].includes(part)&&part.startsWith('https://'))link(p,part,part)
  else if(/^#[a-z][a-z0-9-]*$/.test(part)&&document.getElementById(part.slice(1))?.closest('main')){
   const a=el('a',p,'',part);a.href=part;a.onclick=()=>dialog.close()
  }else p.append(part)
 }
}
function card(p,id){
 const x=projects[id],c=el('div',p,'project')
 const img=el('img',c);img.src=new URL('assets/'+x.img,root);img.alt=x.name;img.loading='lazy'
 el('b',c,'',x.name);el('small',c,'',x.tech);el('p',c,'',x[lang])
 const row=el('div',c,'row')
 link(row,new URL(x.url,root),t.open)
 if(x.lovable)link(row,x.lovable,t.lovableLink)
 if(x.git)link(row,x.git,'GitHub')
 const follow=btn(row,t.more,()=>prefill(id),'project-followup');follow.hidden=mode!=='api'
}
function copy(p,get){
 const b=btn(p,t.copy,async()=>{
  try{await navigator.clipboard.writeText(get());b.textContent=t.copied;setTimeout(()=>b.textContent=t.copy,1800)}
  catch{const field=p.querySelector('.copy-fallback')||el('textarea',p,'copy-fallback');field.readOnly=true;field.setAttribute('aria-label',t.copyManual);field.value=get();field.select()}
 })
}
function draft(p,m,focus=false){
 const box=el('div',p,'draft')
 el('small',box,'',t.review)
 const area=el('textarea',box);area.value=m.draft??m.content;area.rows=6;area.setAttribute('aria-label',t.share)
 const row=el('div',box,'row')
 copy(row,()=>area.value)
 const links=[link(row,wa,'WhatsApp'),link(row,tg,'Telegram')]
 const sync=()=>links.forEach((a,i)=>a.href=[wa,tg][i]+'?text='+encodeURIComponent(area.value))
 area.maxLength=4500
 area.oninput=()=>{m.draft=area.value;sync();save()}
 sync()
 if(focus){area.focus();scrollEnd()}
}
function bubble(m,focusDraft=false){
 const p=el('div',log,m.role)
 if(m.role==='assistant')el('small',p,'by',m.demo?t.demo:t.name)
 const body=el('div',p,'text')
 const isLocalDraft=m.key==='brief'&&m.demo&&!m.id
 const isFallback=m.role==='assistant'&&m.demo&&!m.key&&!m.id&&!m.failure
 markdown(body,isLocalDraft?t.draftIntro:isFallback?t.unknown:m.content)
 if(m.role==='user')return
 for(const grid of log.querySelectorAll('.recovery'))grid.remove()
 if(m.failure){
  el('small',p,'',t[m.failure])
  btn(p,t.retry,()=>{
   if(running||checking)return
   if(history.at(-1)===m&&history.at(-2)?.role==='user'){
    history.splice(-2);p.previousElementSibling?.remove();p.remove()
   }
   ask(m.question,m.key,m.id)
  },'retry')
  return
 }
 for(const id of m.cards||[])if(Object.hasOwn(projects,id))card(p,id)
 if(isFallback){
  const row=el('div',p,'row recovery')
  link(row,wa,'WhatsApp');link(row,tg,'Telegram');return
 }
 if(isLocalDraft||typeof m.draft==='string'){draft(p,m,focusDraft);return}
 if(m.key==='contact'||m.key==='services'||m.key==='request'||m.key==='pricing'||m.key==='timeline'||m.key==='ai'||m.key==='redesign'){
  const row=el('div',p,'row')
  link(row,wa,'WhatsApp');link(row,tg,'Telegram')
 }
 if(!m.demo){
  const row=el('div',p,'row')
  copy(row,()=>m.content)
  if(m.key==='brief')btn(row,t.share,e=>{e.target.remove();m.draft=m.content;save();draft(p,m,true)})
 }
}
// Everyday phrases, checked only when no other topic matches.
function smallTalk(s){
 const has=words=>new RegExp('(?<![\\p{L}\\p{N}])(?:'+words+')(?![\\p{L}\\p{N}])','u').test(s)
 return has('учил[\\p{L}]*|учёб[\\p{L}]*|учеб[\\p{L}]*|обучал[\\p{L}]*|образовани[\\p{L}]*|курс[\\p{L}]*|study|studied|learn(?:ed)?|course|education|окуган[\\p{L}]*|окуду[\\p{L}]*|үйрөн[\\p{L}]*')?'study':
 has('wordpress|вордпресс|joomla|джумла|figma|фигм[\\p{L}]*|html|css|javascript|photoshop|фотошоп[\\p{L}]*|canva|github|git|mysql|vercel|netlify|codex|claude|умеет[\\p{L}]*|умеешь')?'skills':
 has('работы|работ|портфолио|кейс[\\p{L}]*|portfolio|works?|иштер[\\p{L}]*')?'projects':
 has('кто (?:ты|вы|это|он)|(?:как )?(?:тебя|вас|его) зовут|о себе|о н[её]м|about (?:you|him|yourself)|who are you|your name|(?:сен|сиз) ким[\\p{L}]*|атың[\\p{L}]*')?'about':
 has('спасибо|благодарю|thanks|thank you|рахмат|ыракмат')?'thanks':
 has('привет[\\p{L}]*|здравствуй[\\p{L}]*|добр(?:ый|ое|ого) (?:день|дня|утро|утра|вечер|вечера)|салам[\\p{L}]*|саламатсыз[\\p{L}]*|hi|hello|hey')?'greet':''
}
function classify(q){
 const s=q.toLowerCase()
 const id=Object.keys(projects).find(k=>s.includes(k))||(/малин/.test(s)?'malina':/кальк/.test(s)?'calculator':/cheksyz/.test(s)?'cheksiz':null)
 const wantsProject=/(?:хочу|нужен|нужна|нужно|ищу|want|need|needs).{0,28}(?:сайт|лендинг|редизайн|приложени|видео|website|site|landing|redesign|app|video)|(?:сайт|website).{0,24}керек/.test(s)
 const asksForm=!id&&/(?<![\p{L}\p{N}])(?:форм(?:а|у|ы|е|ой)|заявк[\p{L}]*|request form|contact form|submit.{0,12}(?:form|request)|өтүнм[өөн][\p{L}]*)(?![\p{L}\p{N}])/u.test(s)
 const pricing=/(?<![\p{L}\p{N}])(?:цен(?:а|ы|у|е|ой|ам|ами|ах|ник[\p{L}]*)|стоимост[\p{L}]*|сто(?:ит|ят|ил[\p{L}]*|ить)|скольк[\p{L}]*\s+(?:денег|сом[\p{L}]*|бер[её]те|обойд[её]т[\p{L}]*)|расценк[\p{L}]*|бюджет[\p{L}]*|pricing|prices?|costs?|б[а]ас[\p{L}]*|канча\s+турат)(?![\p{L}\p{N}])/u.test(s)
 const timeline=/(?<![\p{L}\p{N}])(?:срок[\p{L}]*|быстр[\p{L}]*|дедлайн[\p{L}]*|дн(?:я|ей|и|ям|ями|ях)|недел[\p{L}]*|как\s+долго|скольк[\p{L}]*\s+времени|когда\s+(?:будет\s+готов[\p{L}]*|сможете)|how long|timeline|deadlines?|turnaround|мөөнөт[\p{L}]*|канча\s+(?:күн|убакыт))(?![\p{L}\p{N}])/u.test(s)
 const ai=/(?<![\p{L}\p{N}])(?:(?:чат[ -]?)?бот(?:а|у|ом|е|ы|ов|ам|ами|ах)?|нейросет[\p{L}]*|нейронн[\p{L}]*\s+сет[\p{L}]*|ии|ai|bots?|chatbots?|автоматизац[\p{L}]*|automation|автоматташтыр[\p{L}]*)(?![\p{L}\p{N}])/u.test(s)
 const reach=/(?<![\p{L}\p{N}])(?:контакт[\p{L}]*|связ(?:ь|и|ью|аться|ат[\p{L}]+|ыв[\p{L}]*)|свяж[\p{L}]*|как\s+(?:вам\s+)?написать|contact[\p{L}]*|get in touch|байланыш[\p{L}]*)(?![\p{L}\p{N}])/u.test(s)
 const channel=/(?<![\p{L}\p{N}])(?:телеграм[\p{L}]*|ватсап[\p{L}]*|вотсап[\p{L}]*|уотсап[\p{L}]*|telegram|whats\s*app)(?![\p{L}\p{N}])/u.test(s)
 const noBrief=/(?<![\p{L}\p{N}])(?:нет\s+(?:готового\s+)?(?:тз|тех(?:нического)?\s*задания)|без\s+(?:тз|технического\s+задания)|don['’]t have (?:a |the )?brief|without (?:a )?brief|техникалык тапшырма(?:м)? жок|техникалык тапшырмасыз)(?![\p{L}\p{N}])/u.test(s)
 const redesign=/(?<![\p{L}\p{N}])(?:обнов[\p{L}]*|передел[\p{L}]*|редизайн[\p{L}]*|update|refresh|redesign|rebuild|жаңырт[\p{L}]*)(?![\p{L}\p{N}])/u.test(s)&&/(?<![\p{L}\p{N}])(?:сайт[\p{L}]*|websites?|site|барак[\p{L}]*)(?![\p{L}\p{N}])/u.test(s)
 const key=topics.find(k=>s===t[k].toLowerCase())||(asksForm?'request':!id&&pricing?'pricing':!id&&timeline?'timeline':!id&&reach?'contact':!id&&/(?<![\p{L}\p{N}])(?:галере[\p{L}]*|gallery|openai\s+(?:vs\.?|против|менен)\s+anthropic|codex\s+(?:vs\.?|против|менен)\s+claude\s+[cс]ode)(?![\p{L}\p{N}])/u.test(s)?'gallery':!id&&ai?'ai':!id&&channel?'contact':!id&&noBrief?'noBrief':!id&&redesign?'redesign':!id&&/(?<![\p{L}\p{N}])(?:seo|search\s+console|веб[\s-]?мастер[\p{L}]*|yandex\s+webmaster)(?![\p{L}\p{N}])/u.test(s)?'skills':wantsProject?'brief':'')||
 (/стоим|цен|сколько стоит|услуг|ребрендинг|дизайн сайта|анимаци.{0,12}сайт|баа|price|cost|service|rebranding|website design|website animation|сайттын дизайны/.test(s)?'services':
 /контакт|связ|телеграм|telegram|whatsapp|байланыш|contact/.test(s)?'contact':
 /навык|технолог|skill|көндүм/.test(s)?'skills':
 /нужен|заказ|бриф|need|керек/.test(s)?'brief':
 /проект|долбоор|projects/.test(s)?'projects':
 /кто такой|об алмаз|алмаз жөнүндө|who is/.test(s)?'about':smallTalk(s))
 return {id:wantsProject?null:id,key}
}
function directory(id,key){
 return id?projects[id][lang]:({greet:t.hi+' '+t.intro,thanks:t.thanksReply,study:t.studyReply,about:t.bio,skills:t.skillSummary,projects:t.projectIntro,gallery:t.galleryReply,services:t.offer,contact:t.contactReply,brief:t.template,request:t.requestReply,pricing:t.pricingReply,timeline:t.timelineReply,ai:t.aiReply,noBrief:t.noBriefReply,redesign:t.redesignReply})[key]||t.unknown
}
async function ask(text,key,id,keepDraft=false){
 const q=text.trim()
 if(checking){input.value=q;resize();return}
 if(!q||running)return
 if(q.length>input.maxLength){input.focus();input.reportValidity();return}
 const info=classify(q)
 id=id||info.id||(!keepDraft&&selected&&q.includes(projects[selected].name)?selected:null);if(!keepDraft)selected=null;key=key||info.key
 const m={role:'assistant',content:'',question:q,key,id,cards:id?[id]:key==='projects'?Object.keys(projects):[]}
 const user={role:'user',content:q,demo:mode!=='api'}
 if(!keepDraft){input.value='';resize();refreshHint()}
 history.push(user);bubble(user)
 const pending=el('div',log,'assistant',t.wait)
 running=new AbortController();dialog.dataset.state='thinking';labels();scrollEnd()
 try{
  if(mode!=='api'){m.demo=true;m.content=directory(id,key);return}
  const messages=history.filter(x=>!x.failure&&!x.demo).slice(-7).map(x=>({role:x.role,content:x.content.slice(0,x.role==='user'?input.maxLength:2500)}))
  const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages,lang,project:id}),signal:AbortSignal.any([running.signal,AbortSignal.timeout(55000)])})
  if(!r.ok)throw Error(String(r.status))
  let buffer='',done=false
  const reader=r.body.pipeThrough(new TextDecoderStream()).getReader()
  while(true){
   const part=await reader.read()
   if(part.done)break
   buffer+=part.value
   const lines=buffer.split('\n');buffer=lines.pop()
   for(const line of lines){
    const event=JSON.parse(line)
    if(event.done)done=true
    if(event.delta){dialog.dataset.state='responding';m.content+=event.delta;pending.textContent=m.content;if(down.hidden)scrollEnd()}
   }
  }
  if(!done||!m.content)throw Error()
  if(!m.cards.length)m.cards=Object.keys(projects).filter(k=>m.content.toLowerCase().includes(projects[k].name.toLowerCase()))
 }catch(e){m.failure=running.signal.aborted?'stopped':e.message==='429'?'limit':'error'}
 finally{
  running=null;dialog.dataset.state=m.failure?'error':'idle';pending.remove()
  history.push(m);save();bubble(m,dialog.open);labels();scrollEnd()
 }
}
})()
