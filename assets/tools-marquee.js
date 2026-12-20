(() => {
  const strip = document.getElementById('tools-strip');
  if (!strip) return;
  const viewport = strip.querySelector('.tools-marquee__window');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const rows = Array.from(strip.querySelectorAll('.tools-marquee__track'), track => {
    const list = track.querySelector('ul');
    return {track, list, original:Array.from(list.children), repeats:0};
  });
  function clone(node) {
    const copy = node.cloneNode(true);
    copy.dataset.copy = '';
    copy.setAttribute('aria-hidden', 'true');
    return copy;
  }
  const desc = ["Стрелки влево и вправо прокручивают ряд.","Use the Left and Right arrow keys to move the row."];

  function scrub(row, pixels) {
    const animation = row.track.getAnimations().find(a => a.animationName === 'tools-marquee-move');
    if (!animation || animation.currentTime === null) return;
    const duration = animation.effect.getTiming().duration;
    const width = row.list.getBoundingClientRect().width;
    if (!(duration > 0 && width > 0)) return;
    const direction = animation.effect.getTiming().direction === 'reverse' ? 1 : -1;
    const time = animation.currentTime + pixels * direction * duration / width;
    animation.currentTime = ((time % duration) + duration) % duration;
  }
  for (const row of rows) {
    const surface = row.track.parentElement;
    let gesture = null;
    function finish(id) {
      if (gesture?.id !== id) return;
      gesture = null;
      surface.removeAttribute('data-grabbing');
      strip.removeAttribute('data-dragging');
      if (surface.hasPointerCapture(id)) surface.releasePointerCapture(id);
    }
    surface.addEventListener('pointerdown', event => {
      if (calm.matches || !event.isPrimary || event.button !== 0 || gesture) return;
      gesture = {id:event.pointerId,x:event.clientX,y:event.clientY,dragging:false};
      if (event.pointerType === 'mouse') event.preventDefault();
    });
    surface.addEventListener('dragstart', event => event.preventDefault());
    window.addEventListener('pointermove', event => {
      if (gesture?.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x;
      if (!gesture.dragging) {
        const dy = event.clientY - gesture.y;
        if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 7) {
          finish(event.pointerId);
          return;
        }
        if (Math.abs(dx) < 5 || Math.abs(dx) <= Math.abs(dy)) return;
        gesture.dragging = true;
        surface.setPointerCapture(event.pointerId);
        surface.dataset.grabbing = '';
        strip.dataset.dragging = '';
      }
      scrub(row, dx);
      gesture.x = event.clientX;
    });
    for (const type of ['pointerup','pointercancel']) window.addEventListener(type, e => finish(e.pointerId));
    surface.addEventListener('lostpointercapture',e => finish(e.pointerId));
    window.addEventListener('blur',()=>{if (gesture) finish(gesture.id);});
    calm.addEventListener('change',()=>{if (calm.matches && gesture) finish(gesture.id);});
    surface.addEventListener('keydown',event=>{
      if (calm.matches || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      scrub(row,event.key === 'ArrowRight' ? -96 : 96);
    });
  }

  function sync() {
    strip.toggleAttribute('data-ready', !calm.matches);
    for (const row of rows) {
      const surface = row.track.parentElement;
      if (calm.matches) {
        surface.removeAttribute('tabindex');
        surface.removeAttribute('aria-description');
      } else {
        surface.tabIndex = 0;
        surface.setAttribute('aria-description', (document.documentElement.lang === "ky" ? "Сапты жылдыруу үчүн сол жана оң жебе баскычтарын колдонуңуз." : desc[document.documentElement.lang === 'ru' ? 0 : 1]));
      }
    }

    if (calm.matches || !viewport.clientWidth) return;
    for (const [index, row] of rows.entries()) {
      const gap = parseFloat(getComputedStyle(row.list).columnGap);
      const width = row.original.reduce((sum, li) => sum + li.getBoundingClientRect().width + gap, 0);
      if (!width) continue;
      const count = Math.ceil((viewport.clientWidth+1)/width);
      if (count !== row.repeats) {
        for (const copy of row.track.querySelectorAll('[data-copy]')) copy.remove();
        for (let n=1; n<count; n++) row.list.append(...row.original.map(clone));
        row.list.after(clone(row.list));
        row.repeats = count;
      }
      row.track.style.setProperty('--tools-duration', (width*count/(index === 0 ? 26 : 22)).toFixed(2)+'s');
    }
  }
  calm.addEventListener('change', sync);
  new ResizeObserver(sync).observe(viewport);
  document.fonts?.ready.then(sync);
  sync();
})();
