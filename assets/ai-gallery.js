(()=>{const g=document.querySelector('#ai-gallery');if(!g)return;
const allCards=[...g.querySelectorAll('.reel-card')],stage=g.querySelector('.reel-stage'),dialog=g.querySelector('dialog'),video=dialog.querySelector('video'),pic=dialog.querySelector('img'),problem=dialog.querySelector('.reel-error'),title=g.querySelector('.reel-title'),kind=g.querySelector('.reel-kind'),desc=g.querySelector('.reel-note'),reduced=matchMedia('(prefers-reduced-motion: reduce)'),prev=g.querySelector('[data-prev]'),next=g.querySelector('[data-next]'),filters=g.querySelector('.reel-filters');
let cards=allCards,ix=0,last,slide,swiped=0,busy=false,queued=0,motions=[];
const mod=n=>(n+cards.length)%cards.length;
const position=(i,index)=>i===index?1:i===mod(index+1)?2:i===mod(index-1)?0:null;
function pose(p){
 const s=p<1?-1:p>1?1:0,far=p===-1||p===3;
 const x=far?'var(--arc-far)':s?'var(--arc-side)':'0%';
 return 'translateX(calc('+s+' * '+x+')) translateY('+(far?'-21px':s?'-11px':'var(--arc-center-y)')+') perspective(850px) rotateY('+(-s*(far?24:18))+'deg) rotateZ('+(s*(far?10:7))+'deg) scale('+(far?'var(--arc-far-scale)':s?'var(--arc-side-scale)':'var(--arc-center-scale)')+')';
}
function apply(c,p,{visible=true}={}){
 const off=p===null||p===-1||p===3;
 c.hidden=!visible||p===null;
 c.dataset.position=p===null?'off':p;
 c.tabIndex=p===1?0:-1;
 if(off)c.setAttribute('aria-hidden','true');else c.removeAttribute('aria-hidden');
 c.setAttribute('aria-label',p===1?c.dataset.open:c.dataset.select);
 if(p!==null){c.style.setProperty('--reel-pose',pose(p));c.style.opacity=off?'0':'1';}
}
function updateCaption(){const c=cards[ix];title.textContent=c.dataset.title;kind.textContent=(ix+1)+' / '+cards.length+' · '+c.dataset.kind;desc.textContent=c.dataset.desc;}
function renderStatic(){allCards.forEach(c=>apply(c,position(cards.indexOf(c),ix)));updateCaption();prev.disabled=next.disabled=cards.length<2;}
function step(direction, selectFocus=false){
 if(cards.length<2)return;
 if(busy){queued=Math.max(-3,Math.min(3,queued+direction));return;}
 const onCard=selectFocus||cards.includes(document.activeElement);
 const old=ix;
 ix=mod(ix+direction);
 if(reduced.matches||typeof stage.animate!=='function'){renderStatic();if(onCard)cards[ix].focus({preventScroll:true});return;}
 busy=true;
 const currentMotions=motions=cards.map((c,i)=>{
   const a=position(i,old),b=position(i,ix);
   if(a===null&&b===null)return null;
   const start=a??(direction>0?3:-1),end=b??(direction>0?-1:3);
   apply(c,end);
   return c.animate([{transform:pose(start),opacity:a===null?0:1},{transform:pose(end),opacity:b===null?0:1}],{duration:500,easing:'cubic-bezier(.26,.08,.24,1)',fill:'both'});
 }).filter(Boolean);
 updateCaption();
 if(onCard)cards[ix].focus({preventScroll:true});
 Promise.allSettled(currentMotions.map(a=>a.finished)).then(()=>{
   if(motions!==currentMotions)return;
   renderStatic();currentMotions.forEach(a=>a.cancel());motions=[];busy=false;
   if(queued){const n=Math.sign(queued);queued-=n;step(n);}
 });
}
function clearMedia(){video.pause();video.removeAttribute('src');video.removeAttribute('poster');video.load();pic.removeAttribute('src');}
// A previous close event can arrive after the next card has opened.
function open(c){if(dialog.open)return;if(last)clearMedia();queued=0;last=c;problem.hidden=true;dialog.querySelector('h3').textContent=c.dataset.title;pic.hidden=Boolean(c.dataset.src);video.hidden=!c.dataset.src;if(c.dataset.src){video.poster=c.querySelector('img').src;video.src=c.dataset.src;}else{pic.src=c.querySelector('img').src;pic.alt=c.dataset.alt;}dialog.showModal();if(c.dataset.src)video.play().catch(()=>{});}
allCards.forEach(c=>c.addEventListener('click',e=>{
 const i=cards.indexOf(c);
 if(i<0)return;
 if((e.pointerType==='touch'&&Date.now()-swiped<240)||c.getAttribute('aria-hidden')==='true')return;
 if(ix!==i)step(c.dataset.position==='2'?1:-1,true);
 else if(!busy||c.dataset.src)open(c);
}));
prev.onclick=()=>step(-1);next.onclick=()=>step(1);
if(filters){
 const buttons=[...filters.querySelectorAll('[data-reel-filter]')];
 for(const button of buttons){
   const type=button.dataset.reelFilter;
   const subset=allCards.filter(c=>type==='all'||(type==='video')===Boolean(c.dataset.src));
   button.disabled=!subset.length;
   button.addEventListener('click',()=>{
     if(!subset.length||button.getAttribute('aria-pressed')==='true')return;
     const previous=cards[ix];
     motions.forEach(a=>a.cancel());motions=[];busy=false;queued=0;slide=null;
     cards=subset;ix=Math.max(0,cards.indexOf(previous));
     buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
     renderStatic();
   });
 }
 filters.hidden=false;
}
g.addEventListener('keydown',e=>{if(!filters?.contains(e.target)&&!dialog.open&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();step(e.key==='ArrowRight'?1:-1);}});
stage.addEventListener('touchstart',e=>{const t=e.touches[0];slide=e.touches.length===1?[t.clientX,t.clientY]:null;},{passive:true});
stage.addEventListener('touchcancel',()=>slide=null,{passive:true});
stage.addEventListener('touchend',e=>{if(!slide)return;const t=e.changedTouches[0],dx=t.clientX-slide[0],dy=t.clientY-slide[1];slide=null;if(Math.abs(dx)>32&&Math.abs(dx)>Math.abs(dy)*1.4){swiped=Date.now();step(dx>0?-1:1);}},{passive:true});
dialog.querySelector('.reel-close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
pic.addEventListener('error',()=>{if(dialog.open&&pic.hasAttribute('src'))problem.hidden=false;});
video.addEventListener('error',()=>{if(dialog.open&&video.hasAttribute('src'))problem.hidden=false;});
dialog.addEventListener('close',()=>{if(dialog.open)return;clearMedia();const trigger=last;last=null;trigger?.focus({preventScroll:true});});renderStatic();
})();

