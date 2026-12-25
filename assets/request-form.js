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
  "Enter 7 to 15 digits, for example 0555 123 456.": "7ден 15ке чейин сан жазыңыз, мисалы, 0555 123 456.",
  "Enter a phone number or Telegram username, for example @almaz_dev.": "Телефон номериңизди же Telegram'дагы атыңызды жазыңыз, мисалы, @almaz_dev.",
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
'Введите от 7 до 15 цифр, например 0555 123 456.':'Enter 7 to 15 digits, for example 0555 123 456.',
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
// The name field gets the same confirmation mark as the contact field.
const nameRow=document.createElement('div'), nameMark=document.createElement('span');
nameRow.className='request-input-row';
nameMark.className='request-kind is-ready';
nameMark.setAttribute('aria-hidden','true');
nameMark.hidden=true;
fields[0].before(nameRow);
nameRow.append(fields[0],nameMark);
let busy=false,submitted=false;
const touched=new Set();
// Soft phone mask: groups the digits, never blocks input. Telegram names and foreign numbers stay as typed.
function formatPhone(value){
  if(!/^[+\d\s().-]+$/.test(value))return value;
  const digits=value.replace(/\D/g,''), plus=value.trim().startsWith('+');
  const split=(text,first)=>[text.slice(0,first),...(text.slice(first).match(/.{1,3}/g)||[])].join(' ');
  if(plus)return !digits.startsWith('996')?value:'+'+(digits.length<=12?split(digits,3):digits);
  if(digits.startsWith('0')&&digits.length<=10)return split(digits,4);
  if(digits.startsWith('996')&&digits.length<=12)return split(digits,3);
  return /^[2-79]/.test(digits)&&digits.length<=9?split(digits,3):digits;
}
function applyMask(field){
  const before=field.value, after=formatPhone(before);
  if(after===before)return;
  const caret=field.selectionStart??before.length, atEnd=caret===before.length;
  let left=before.slice(0,caret).replace(/[^+\d]/g,'').length, position=0;
  while(left&&position<after.length)if(/[+\d]/.test(after[position++]))left--;
  field.value=after;
  if(atEnd)position=after.length;
  field.setSelectionRange(position,position);
}
// Expected length is known only for numbers written the Kyrgyz way.
function phoneProgress(value){
  const digits=value.replace(/\D/g,''), total=digits.startsWith('0')?10:digits.startsWith('996')?12:0;
  return total&&digits.length<total?`${digits.length}/${total}`:'';
}
function paint(field){
  const c=field.id==='contact-field'?V.inspectContact(field.value):null;
  const error=c?c.error:V.validateName(field.value);
  if(c){
    const progress=c.kind==='phone'?phoneProgress(field.value):'', ready=Boolean(c.kind)&&!c.error&&!progress;
    kind.textContent=progress;
    kind.classList.toggle('is-ready',ready);
    kind.hidden=!progress&&!ready;
  }
  else nameMark.hidden=Boolean(error)||field.value.trim().length<2;
  const show=submitted||touched.has(field);
  const message=show?(ui(translations[error]||error,error)):'';
  const feedback=get(field.id+'-error');
  if(feedback.textContent!==message)feedback.textContent=message;
  if(message)field.setAttribute('aria-invalid','true');
  else field.removeAttribute('aria-invalid');
  return !error;
}
for(const f of fields){
  f.addEventListener('input',event=>{if(f.id==='contact-field'&&!event.isComposing)applyMask(f);paint(f);});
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
    deliveryError.textContent=error.message==='rate'?(ui('Too many attempts. Wait a minute and try again.','Слишком много попыток. Подождите минуту и попробуйте снова.')):error.message==='unavailable'?(ui('The form is unavailable for now. Use the Telegram link below.','Форма пока недоступна. Можно написать напрямую по ссылке ниже.')):(ui('Delivery could not be confirmed. Your text is still here; you can message me in Telegram.','Не удалось подтвердить отправку. Текст остался в форме. Можно написать напрямую в Telegram.'));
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
fields.forEach(field=>{if(field.value)paint(field);});
})();
