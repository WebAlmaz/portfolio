/* Local file preview of GitHub Pages 25507a2fc1de550e3a2a9363db4b280859d92e5c; original modules unchanged. */
(()=>{'use strict';
const seedJobs=(()=>{const jobs = [
  {
    "id": "support",
    "skills": ["Поддержка в чате","Обработка обращений"],
    "title": "Специалист поддержки в чате",
    "employer": "Демовакансия",
    "location": "Бишкек",
    "workMode": "remote",
    "flexible": true,
    "inPersonStages": "yes",
    "salary": "32 000–42 000 сом/мес.",
    "schedule": "Смены по 6 часов, время можно выбрать",
    "summary": "Отвечать клиентам в чате и передавать сложные вопросы команде. Звонков нет.",
    "interview": "Переписка, затем встреча в офисе в Бишкеке.",
    "accessibility": "Есть ли безбарьерный вход в офис, не подтверждено.",
    "category": "general",
    "region": "bishkek"
  },
  {
    "id": "editor",
    "skills": ["Редактура","База знаний"],
    "title": "Редактор базы знаний",
    "employer": "Демовакансия",
    "location": "Кыргызстан",
    "workMode": "remote",
    "flexible": true,
    "inPersonStages": "unknown",
    "salary": "28 000–38 000 сом/мес.",
    "schedule": "20 часов в неделю, время можно выбирать",
    "summary": "Обновлять инструкции и переписывать ответы на частые вопросы.",
    "interview": "Письменное задание. Формат финального собеседования пока не указан.",
    "accessibility": "Задание можно выполнить из дома. Нужен ли визит на финальном этапе, неизвестно.",
    "category": "general",
    "region": "nationwide"
  },
  {
    "id": "qa",
    "skills": ["Чек-листы","Проверка вёрстки","Баг-репорты"],
    "title": "Тестировщик сайтов",
    "employer": "Демовакансия",
    "location": "Кыргызстан",
    "workMode": "remote",
    "flexible": true,
    "inPersonStages": "no",
    "salary": "40 000–52 000 сом/мес.",
    "schedule": "5/2 с гибким началом дня",
    "summary": "Проверять формы, меню и мобильную вёрстку, описывать ошибки со скриншотами.",
    "interview": "Короткое задание и онлайн-беседа.",
    "accessibility": "Вместо видеозвонка можно выбрать переписку.",
    "category": "general",
    "region": "nationwide"
  },
  {
    "id": "catalog",
    "skills": ["Карточки товаров","Сверка цен"],
    "title": "Оператор интернет-каталога",
    "employer": "Демовакансия",
    "location": "Бишкек",
    "workMode": "onsite",
    "flexible": false,
    "inPersonStages": "yes",
    "salary": "27 000–34 000 сом/мес.",
    "schedule": "5/2, с 10:00 до 16:00",
    "summary": "Добавлять товары, проверять цены и размеры.",
    "interview": "Встреча в офисе, где предстоит работать.",
    "accessibility": "Вход с улицы без ступеней, рабочее место на первом этаже. Доступность санузла не подтверждена.",
    "category": "general",
    "region": "bishkek"
  },
  {
    "id": "accounting",
    "skills": ["Сверка счетов","Таблицы"],
    "title": "Помощник бухгалтера",
    "employer": "Демовакансия",
    "location": "Бишкек",
    "workMode": "hybrid",
    "flexible": false,
    "inPersonStages": "yes",
    "salary": "33 000–43 000 сом/мес.",
    "schedule": "Два дня в офисе, три дома",
    "summary": "Сверять счета и переносить данные в таблицы.",
    "interview": "Задание онлайн, затем встреча в офисе.",
    "accessibility": "У входа одна ступень; пандуса нет.",
    "category": "general",
    "region": "bishkek"
  },
  {
    "id": "content",
    "skills": ["Публикации","Alt-тексты","Субтитры"],
    "title": "Контент-менеджер",
    "employer": "Демовакансия",
    "location": "Кыргызстан",
    "workMode": "remote",
    "flexible": false,
    "inPersonStages": "no",
    "salary": "30 000–40 000 сом/мес.",
    "schedule": "4 часа в день",
    "summary": "Готовить публикации, добавлять описания к изображениям и субтитры к коротким видео.",
    "interview": "Портфолио и переписка.",
    "accessibility": "Звонков и визитов нет.",
    "category": "general",
    "region": "nationwide"
  },
  {
    "id": "designer",
    "skills": ["Дизайн карточек","Работа с шаблонами"],
    "title": "Дизайнер карточек товаров",
    "employer": "Демовакансия",
    "location": "Кыргызстан",
    "workMode": "remote",
    "flexible": true,
    "inPersonStages": "no",
    "salary": "1 500–2 500 сом за карточку",
    "schedule": "Проектная работа без фиксированного графика",
    "summary": "Собирать карточки по шаблону и готовить версии для сайта и соцсетей.",
    "interview": "Портфолио и письменный бриф.",
    "accessibility": "Обсуждения в чате.",
    "category": "general",
    "region": "nationwide"
  },
  {
    "id": "course-admin",
    "skills": ["Публикация уроков","Планирование","Поддержка в чате"],
    "title": "Администратор онлайн-курсов",
    "employer": "Демовакансия",
    "location": "Кыргызстан",
    "workMode": "remote",
    "flexible": false,
    "inPersonStages": "no",
    "salary": "29 000–37 000 сом/мес.",
    "schedule": "5/2, с 15:00 до 20:00",
    "summary": "Выкладывать уроки, обновлять расписание и отвечать участникам в чате.",
    "interview": "Онлайн-беседа.",
    "accessibility": "Вопросы можно получить заранее, отвечать голосом или текстом.",
    "category": "general",
    "region": "nationwide"
  },
  {
    "id": "ai-creator",
    "skills": ["Генерация изображений","AI-видео","Работа по брифу"],
    "title": "AI-креатор для интернет-магазина",
    "employer": "Демовакансия",
    "location": "Кыргызстан",
    "workMode": "remote",
    "flexible": true,
    "inPersonStages": "no",
    "salary": "35 000–48 000 сом/мес.",
    "schedule": "Гибкий график",
    "summary": "Создавать рекламные изображения и короткие ролики по брифу. Проверять, чтобы ИИ не искажал внешний вид товара.",
    "interview": "Портфолио и переписка.",
    "accessibility": "Звонки не обязательны.",
    "category": "ai",
    "region": "nationwide"
  },
  {
    "id": "ai-editor",
    "skills": ["Проверка фактов","Редактура","Оценка ответов ИИ"],
    "title": "Редактор ответов ИИ-ассистента",
    "employer": "Демовакансия",
    "location": "Кыргызстан",
    "workMode": "remote",
    "flexible": true,
    "inPersonStages": "no",
    "salary": "30 000–42 000 сом/мес.",
    "schedule": "20 часов в неделю, время по договорённости",
    "summary": "Сверять ответы ассистента с базой знаний, отмечать выдуманные факты и исправлять неясные формулировки. Программировать не нужно.",
    "interview": "Короткое письменное задание.",
    "accessibility": "Инструкции и обратная связь в тексте.",
    "category": "ai",
    "region": "nationwide"
  },
  {
    "id": "ai-automation",
    "skills": ["n8n","Автоматизация заявок"],
    "title": "Помощник по AI-автоматизации",
    "employer": "Демовакансия",
    "location": "Кыргызстан",
    "workMode": "remote",
    "flexible": true,
    "inPersonStages": "no",
    "salary": "42 000–58 000 сом/мес.",
    "schedule": "5/2 с гибким началом дня",
    "summary": "Настраивать в n8n простые сценарии: разобрать входящие заявки, подготовить черновик ответа и передать его человеку на проверку.",
    "interview": "Разобрать пример сценария.",
    "accessibility": "Обсуждение на выбор: видеозвонок с субтитрами или переписка.",
    "category": "ai",
    "region": "nationwide"
  },
  {
    "id": "region-osh-city",
    "skills": ["Редактура материалов","Субтитры"],
    "title": "Редактор учебных материалов",
    "employer": "Демовакансия",
    "location": "Ош (город)",
    "workMode": "hybrid",
    "flexible": true,
    "inPersonStages": "no",
    "salary": "30 000–38 000 сом/мес.",
    "schedule": "Два дня в учебном центре, остальное время дома",
    "summary": "Обновлять рабочие листы и проверять субтитры к урокам.",
    "interview": "Портфолио и переписка.",
    "accessibility": "Очного отбора нет. Доступность входа в учебный центр не подтверждена.",
    "category": "general",
    "region": "osh-city"
  },
  {
    "id": "region-batken",
    "skills": ["Учёт остатков","Карточки товаров"],
    "title": "Оператор учёта товаров",
    "employer": "Демовакансия",
    "location": "Баткен",
    "workMode": "onsite",
    "flexible": false,
    "inPersonStages": "yes",
    "salary": "24 000–31 000 сом/мес.",
    "schedule": "5/2, с 09:00 до 16:00",
    "summary": "Сверять остатки и обновлять карточки товаров.",
    "interview": "Встреча на рабочем месте.",
    "accessibility": "Вход без ступеней. Ширина дверного проёма не указана.",
    "category": "general",
    "region": "batken"
  },
  {
    "id": "region-jalal-abad",
    "skills": ["Документооборот","Электронный архив"],
    "title": "Помощник по документообороту",
    "employer": "Демовакансия",
    "location": "Кара-Куль, Джалал-Абадская область",
    "workMode": "hybrid",
    "flexible": true,
    "inPersonStages": "no",
    "salary": "27 000–35 000 сом/мес.",
    "schedule": "Три дня дома, два дня в офисе",
    "summary": "Проверять документы и вести электронный архив.",
    "interview": "Письменное задание и онлайн-беседа.",
    "accessibility": "Собеседование можно пройти в чате. Офис на первом этаже.",
    "category": "general",
    "region": "jalal-abad"
  },
  {
    "id": "region-issyk-kul",
    "skills": ["Бронирование","Поддержка в чате"],
    "title": "Специалист по бронированию",
    "employer": "Демовакансия",
    "location": "Каракол, Иссык-Кульская область",
    "workMode": "hybrid",
    "flexible": false,
    "inPersonStages": "yes",
    "salary": "30 000–40 000 сом/мес.",
    "schedule": "5/2, один день в офисе",
    "summary": "Обрабатывать заявки на проживание и отвечать гостям в чате.",
    "interview": "Задание онлайн, затем встреча в офисе.",
    "accessibility": "На входе две ступени. Наличие пандуса не подтверждено.",
    "category": "general",
    "region": "issyk-kul"
  },
  {
    "id": "region-naryn",
    "skills": ["Сканирование","Электронный архив"],
    "title": "Оператор электронного архива",
    "employer": "Демовакансия",
    "location": "Нарын",
    "workMode": "onsite",
    "flexible": false,
    "inPersonStages": "unknown",
    "salary": "24 000–32 000 сом/мес.",
    "schedule": "5/2, с 10:00 до 16:00",
    "summary": "Сканировать документы и проверять записи в архиве.",
    "interview": "Первый этап письменный. Финальный формат не указан.",
    "accessibility": "Доступность рабочего места и входа не подтверждена.",
    "category": "general",
    "region": "naryn"
  },
  {
    "id": "region-osh-region",
    "skills": ["Сверка заявок","Таблицы"],
    "title": "Ассистент отдела закупок",
    "employer": "Демовакансия",
    "location": "Кара-Суу, Ошская область",
    "workMode": "onsite",
    "flexible": false,
    "inPersonStages": "yes",
    "salary": "28 000–37 000 сом/мес.",
    "schedule": "5/2, полный день",
    "summary": "Сверять заявки и вести таблицу поставок.",
    "interview": "Встреча в офисе после короткого задания.",
    "accessibility": "Без ступеней до рабочего места. Доступность санузла не подтверждена.",
    "category": "general",
    "region": "osh-region"
  },
  {
    "id": "region-talas",
    "skills": ["Обработка обращений","Поддержка в чате"],
    "title": "Координатор заявок",
    "employer": "Демовакансия",
    "location": "Талас",
    "workMode": "hybrid",
    "flexible": true,
    "inPersonStages": "no",
    "salary": "26 000–34 000 сом/мес.",
    "schedule": "Один день в офисе, время остальных смен согласуется",
    "summary": "Принимать заявки в чате и уточнять детали у клиентов.",
    "interview": "Письменный пример и онлайн-беседа.",
    "accessibility": "Вместо звонка можно выбрать переписку. У входа в офис есть ступень.",
    "category": "general",
    "region": "talas"
  },
  {
    "id": "region-chuy",
    "skills": ["Чек-листы","Проверка вёрстки","Навигация с клавиатуры"],
    "title": "Тестировщик интерфейсов",
    "employer": "Демовакансия",
    "location": "Токмок, Чуйская область",
    "workMode": "hybrid",
    "flexible": true,
    "inPersonStages": "no",
    "salary": "35 000–45 000 сом/мес.",
    "schedule": "Два дня в офисе, гибкое начало дня",
    "summary": "Проверять формы, навигацию с клавиатуры и мобильную вёрстку.",
    "interview": "Тестовое задание и обратная связь письменно.",
    "accessibility": "Вход в офис без ступеней. Высота рабочего стола не указана.",
    "category": "general",
    "region": "chuy"
  },
  {
    "id": "region-other",
    "skills": ["Обработка обращений","База знаний"],
    "title": "Ассистент службы поддержки",
    "employer": "Демовакансия",
    "location": "Регион не указан",
    "workMode": "hybrid",
    "flexible": false,
    "inPersonStages": "unknown",
    "salary": "28 000–36 000 сом/мес.",
    "schedule": "5/2, время начала по договорённости с работодателем",
    "summary": "Разбирать входящие обращения и обновлять ответы на частые вопросы.",
    "interview": "Первый этап письменный. Формат финального этапа уточняется.",
    "accessibility": "Адрес офиса и условия входа пока не указаны.",
    "category": "general",
    "region": "other"
  }
];

return jobs;})();
const {filterJobs,buildDraft,validateDemoAuth,skillKey}=(()=>{const normalize=value=>String(value??'').normalize('NFC').toLowerCase().replaceAll('ё','е');
const skillKey=value=>normalize(value).trim();
const modeTerms={remote:'удалённо удалёнка',hybrid:'гибрид',onsite:'в офисе'};
function filterJobs(jobs,{remoteOnly=false,flexibleOnly=false,noVisitOnly=false,region="",query="",skill=""}={}) {
 const selectedSkill=skillKey(skill);
 const terms=normalize(query).trim().split(/\s+/).filter(Boolean);
 return jobs.filter(j=>{
  if((remoteOnly&&j.workMode!=='remote')||(flexibleOnly&&!j.flexible)||(noVisitOnly&&j.inPersonStages!=='no')||(region&&(j.region||'other')!==region))return false;
  if(selectedSkill&&!(j.skills??[]).some(tag=>skillKey(tag)===selectedSkill))return false;
  if(!terms.length)return true;
  const text=normalize([j.title,j.employer,j.location,j.summary,j.schedule,modeTerms[j.workMode],j.accessibility,...(j.skills??[])].join(' '));
  return terms.every(term=>text.includes(term));
 });
}
function buildDraft(job,experience) {
 const input=String(experience??"");
 if (!input.trim()) return {ok:false,error:"Напиши пару слов об опыте, который пригодится на этой работе."};
 if (input.length>600) return {ok:false,error:"Сократи описание до 600 символов."};
 return {ok:true,text:"Здравствуйте! Хочу откликнуться на вакансию «"+job.title+"».\n\nМой опыт: "+input.trim()+"\n\nБуду рад(а) обсудить детали вакансии."};
}

function validateDemoAuth(mode,{name='',email='',password=''}={}) {
 const errors={};const clean=String(email).trim();
 if(mode==='register'&&(!String(name).trim()||String(name).trim().length>60))errors.name='Введите имя: от 1 до 60 символов.';
 if(clean.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean))errors.email='Введите почту в формате demo@example.com.';
 if(String(password).trim().length<8||String(password).length>128)errors.password='Введите пароль от 8 до 128 символов.';
 return errors;
}

return {filterJobs,buildDraft,validateDemoAuth,skillKey};})();
const jobs=[...seedJobs];
let newJobNumber=0, activeSkill='';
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

})();
