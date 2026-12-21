(()=>{
'use strict';
const get=(id)=>document.getElementById(id);
const form=get('request'), fields=[get('name'),get('contact-field')], kind=get('kind');
const submit=get('submit'), label=get('submit-text'), spinner=submit.querySelector('.spinner'), done=get('done'), statusLine=get('status');
const successContact=get('request-success-contact'), requestDirect=get('request-direct');
const V=globalThis.RequestValidation, project=get('project'), deliveryError=get('request-error');
const en=document.documentElement.lang==='en', inKy=document.documentElement.lang==='ky', trap=form.elements.namedItem('company_website');
const kyText = {
  "Enter your name.": "Атыңызды жазыңыз.",
  "Use no more than 60 characters.": "Атыңыз 60 белгиден ашпасын.",
  "Use letters. Spaces, hyphens and apostrophes are allowed.": "Тамгаларды колдонуңуз. Боштук, дефис жана апостроф кошсо болот.",
  "Enter your phone number or Telegram username.": "Телефон номериңизди же Telegram'дагы колдонуучу атыңызды жазыңыз.",
  "Enter a Telegram username like @almaz_dev: 5–32 Latin letters, digits or underscores.": "Telegram'дагы атыңызды @almaz_dev үлгүсүндө жазыңыз: 5–32 латын тамгасы, сан же астын сызуу белгиси.",
  "Enter 7 to 15 digits, for example +996 555 123 456.": "7ден 15ке чейин сан жазыңыз, мисалы, +996 555 123 456.",
  "Enter a phone number or Telegram username, for example @almaz_dev.": "Телефон номериңизди же Telegram'дагы атыңызды жазыңыз, мисалы, @almaz_dev.",
  "Phone": "Телефон",
  "Sending…": "Жөнөтүлүүдө…",
  "Send request": "Жөнөтүү",
  "Sending the request.": "Өтүнмө жөнөтүлүүдө.",
  "Sending is unavailable in the local file preview. Use the Telegram link below.": "Бул жергиликтүү нускадан өтүнмө жөнөтүлбөйт. Төмөнкү Telegram шилтемеси аркылуу жазыңыз.",
  "Too many attempts. Wait a minute and try again.": "Аракеттер өтө көп болду. Бир мүнөт күтүп, кайра аракет кылыңыз.",
  "The form is unavailable for now. Use the Telegram link below.": "Форма азыр иштебей жатат. Төмөнкү Telegram шилтемеси аркылуу жазыңыз.",
  "Delivery could not be confirmed. Your text is still here; you can message me in Telegram.": "Өтүнмө жеткенин ырастай алган жокпуз. Текстиңиз формада калды. Мага Telegram'дан жазсаңыз болот."
};
const ui=(english,russian)=>inKy?(kyText[english]||russian):en?english:russian;
const translations={
'Введите ваше имя.':'Enter your name.',
'Имя должно быть не длиннее 60 символов.':'Use no more than 60 characters.',
'Используйте буквы. Можно добавить пробел, дефис или апостроф.':'Use letters. Spaces, hyphens and apostrophes are allowed.',
'Укажите телефон или имя пользователя Telegram.':'Enter your phone number or Telegram username.',
'Введите имя Telegram вида @almaz_dev: 5–32 символа латиницей, цифры или подчёркивание.':'Enter a Telegram username like @almaz_dev: 5–32 Latin letters, digits or underscores.',
'Введите от 7 до 15 цифр, например +996 555 123 456.':'Enter 7 to 15 digits, for example +996 555 123 456.',
'Введите телефон или имя Telegram, например @almaz_dev.':'Enter a phone number or Telegram username, for example @almaz_dev.'};

const directions=get('request-directions'), choices=[...directions.querySelectorAll('[data-request-direction]')];
let direction=null;
function selectDirection(value){
  direction=value;
  choices.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.requestDirection===value)));
}
choices.forEach(button=>button.addEventListener('click',()=>{
  if(!busy)selectDirection(direction===button.dataset.requestDirection?null:button.dataset.requestDirection);
}));
let busy=false,submitted=false;
const touched=new Set();
function paint(field){
  const c=field.id==='contact-field'?V.inspectContact(field.value):null;
  const error=c?c.error:V.validateName(field.value);
  if(c){
    kind.textContent=c.kind==='phone'?(ui('Phone','Телефон')):c.kind==='telegram'?'Telegram':'';
    kind.hidden=!c.kind;
  }
  const show=submitted||touched.has(field)||field.value.trim().length>0;
  const message=show?(ui(translations[error]||error,error)):'';
  const feedback=get(field.id+'-error');
  if(feedback.textContent!==message)feedback.textContent=message;
  if(message)field.setAttribute('aria-invalid','true');
  else field.removeAttribute('aria-invalid');
  return !error;
}
for(const f of fields){
  f.addEventListener('input',()=>paint(f));
  f.addEventListener('blur',()=>{if(f.value.trim()||submitted){touched.add(f);paint(f);}});
}
function setBusy(value){
  busy=value;
  submit.disabled=value;
  directions.disabled=value;
  for(const field of [...fields,get('project')])field.readOnly=value;
  if(value)form.setAttribute('aria-busy','true');else form.removeAttribute('aria-busy');
  label.textContent=value?(ui('Sending…','Отправляем…')):(ui('Send request','Отправить'));
  spinner.hidden=!value;
  statusLine.textContent=value?(ui('Sending the request.','Отправляем заявку.')):'';
}
form.addEventListener('submit',async(event)=>{
  event.preventDefault();
  if(busy)return;
  deliveryError.textContent='';
  submitted=true;
  const firstInvalid=fields.filter(f=>!paint(f))[0];
  if(firstInvalid){firstInvalid.focus();return;}
  if(location.protocol==='file:'){
    deliveryError.textContent=ui('Sending is unavailable in the local file preview. Use the Telegram link below.','Из локального файла заявка не отправляется. Для связи есть ссылка на Telegram ниже.');
    return;
  }
  const contact=fields[1].value.trim();
  const contactKind=V.inspectContact(contact).kind;
  setBusy(true);
  const abort=new AbortController(), timeout=setTimeout(()=>abort.abort(),13000);
  try{
    const response=await fetch(form.action,{method:'POST',credentials:'same-origin',signal:abort.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({name:fields[0].value.trim(),contact,project:project.value.trim(),company_website:trap.value,...(direction?{direction}:{})})});
    const data=await response.json();
    if(!response.ok||data.ok!==true||data.code!=='sent'){
      if(response.status===429)throw new Error('rate');
      if(response.status===503)throw new Error('unavailable');
      throw new Error('delivery');
    }
    form.hidden=true;
    form.reset();
    selectDirection(null);
    submitted=false;
    touched.clear();
    fields.forEach(paint);
    successContact.textContent=`${successContact.dataset[contactKind]} ${contact}`;
    if(requestDirect)requestDirect.hidden=true;
    done.hidden=false;
    done.querySelector('h3').focus();
  }catch(error){
    deliveryError.textContent=error.message==='rate'?(ui('Too many attempts. Wait a minute and try again.','Слишком много попыток. Подожди минуту и попробуй снова.')):error.message==='unavailable'?(ui('The form is unavailable for now. Use the Telegram link below.','Форма пока недоступна. Можно написать напрямую по ссылке ниже.')):(ui('Delivery could not be confirmed. Your text is still here; you can message me in Telegram.','Не удалось подтвердить отправку. Текст остался в форме. Можно написать напрямую в Telegram.'));
  }finally{clearTimeout(timeout);setBusy(false);}
});
get('reset').addEventListener('click',()=>{
  done.hidden=true;
  if(requestDirect)requestDirect.hidden=false;
  successContact.textContent='';
  form.hidden=false;
  fields[0].focus();
});
form.hidden=false;
})();
