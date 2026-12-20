document.addEventListener('DOMContentLoaded',()=>{
 if(location.protocol==='file:'){
  const script=document.createElement('script');script.src='file-preview.js';document.head.append(script);
 }else{
  import('./src/app.mjs');
  if('serviceWorker' in navigator){
   const setup=()=>navigator.serviceWorker.register(new URL('./sw.js',location.href)).catch(error=>console.warn(error.message));
   if(document.readyState==='complete')setup();else addEventListener('load',setup,{once:true});
  }
 }
});
