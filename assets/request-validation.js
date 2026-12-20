(function(root){
  const validName=/^\p{L}[\p{L}\p{M} .’'\-]*$/u;
  function validateName(value){
    const name=value.trim();
    if(!name) return 'Введите ваше имя.';
    if(name.length>60) return 'Имя должно быть не длиннее 60 символов.';
    return validName.test(name)?'':'Используйте буквы. Можно добавить пробел, дефис или апостроф.';
  }
  function inspectContact(value){
    const v=value.trim();
    if(!v)return {kind:'',error:'Укажите телефон или имя пользователя Telegram.'};
    const telegram = /^(?:@|(?:https?:\/\/)?t\.me\/)/i.test(v)||/^\p{L}/u.test(v);
    if(telegram){
      const u=v.replace(/^(?:@|(?:https?:\/\/)?t\.me\/)/i,'').replace(/\/$/,'');
      const error=/^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(u)&&!u.endsWith('_')?'':'Введите имя Telegram вида @almaz_dev: 5–32 символа латиницей, цифры или подчёркивание.';
      return {kind:'telegram',error};
    }
    const phone = /^[+\d(]/.test(v);
    if(phone){
      const digits=v.replace(/\D/g,'');
      const ok=/^\+?[\d ().\-]+$/.test(v)&&digits.length>=7&&digits.length<=15&&!(v.startsWith('+')&&digits.startsWith('0'))&&/[1-9]/.test(digits);
      return {kind:'phone',error:ok?'':'Введите от 7 до 15 цифр, например +996 555 123 456.'};
    }
    return {kind:'',error:'Введите телефон или имя Telegram, например @almaz_dev.'};
  }
  const api={validateName,inspectContact};
  if(typeof module==='object') module.exports=api;
  else root.RequestValidation=api;
})(globalThis);
