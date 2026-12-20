const normalize=value=>String(value??'').normalize('NFC').toLowerCase().replaceAll('ё','е');
export const skillKey=value=>normalize(value).trim();
const modeTerms={remote:'удалённо удалёнка',hybrid:'гибрид',onsite:'в офисе'};
export function filterJobs(jobs,{remoteOnly=false,flexibleOnly=false,noVisitOnly=false,region="",query="",skill=""}={}) {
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
export function buildDraft(job,experience) {
 const input=String(experience??"");
 if (!input.trim()) return {ok:false,error:"Напиши пару слов об опыте, который пригодится на этой работе."};
 if (input.length>600) return {ok:false,error:"Сократи описание до 600 символов."};
 return {ok:true,text:"Здравствуйте! Хочу откликнуться на вакансию «"+job.title+"».\n\nМой опыт: "+input.trim()+"\n\nБуду рад(а) обсудить детали вакансии."};
}

export function validateDemoAuth(mode,{name='',email='',password=''}={}) {
 const errors={};const clean=String(email).trim();
 if(mode==='register'&&(!String(name).trim()||String(name).trim().length>60))errors.name='Введите имя: от 1 до 60 символов.';
 if(clean.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean))errors.email='Введите почту в формате demo@example.com.';
 if(String(password).trim().length<8||String(password).length>128)errors.password='Введите пароль от 8 до 128 символов.';
 return errors;
}
