(() => {
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches) return;
  const active = new Set();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const node = entry.target;
      observer.unobserve(node);
      if (preference.matches || node.contains(document.activeElement)) return;
      const animation = node.animate(
        [{opacity: .64, translate: '0 10px'}, {opacity: 1, translate: '0 0'}],
        {duration: 360, easing: 'cubic-bezier(.2,.75,.25,1)'}
      );
      active.add(animation);
      animation.onfinish = animation.oncancel = () => active.delete(animation);
    });
  }, {threshold: .12});
  document.querySelectorAll('.section-head,.skill,.case,#contact').forEach(node => observer.observe(node));

  preference.addEventListener?.('change', event => {
    if (event.matches) {
      observer.disconnect();
      active.forEach(animation => animation.cancel());
    }
  });
})();

(() => {
  const orbit = document.querySelector('.creator-orbit');
  if (!orbit || !window.IntersectionObserver) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function createComet(head, direction, period, start) {
    const layers = [];
    // Each ellipse has pathLength=100. Shorter, brighter dashes build up the tail.
    for (let i = 0; i < 10; i++) {
      const trail = head.cloneNode(false);
      const length = 12 - i * 1.15;
      trail.style.strokeDasharray = length + ' ' + (100 - length);
      trail.style.strokeWidth = .45 + i * .2;
      trail.style.opacity = .075 + i * .022;
      head.before(trail);
      layers.push({ node: trail, offset: direction === 1 ? length : 0 });
    }
    head.classList.add('creator-comet--head');
    layers.push({ node: head, offset: 0 });
    return elapsed => {
      const distance = start + direction * (elapsed % period) * 100 / period;
      for (const layer of layers) {
        layer.node.style.strokeDashoffset = layer.offset - distance;
      }
    };
  }

  const outer = createComet(orbit.querySelector('.creator-comet--outer'), 1, 8, 20);
  const inner = createComet(orbit.querySelector('.creator-comet--inner'), -1, 6.3, 68);
  let visible = false;
  let hovering = false;
  let speed = 1;
  let elapsed = 0;
  let previous = 0;
  let frame = 0;

  function tick(now) {
    const dt = Math.min(.05, (now - previous) / 1000);
    previous = now;
    const target = hovering ? 2.35 : 1;
    speed += (target - speed) * (1 - Math.exp(-dt * 4));
    elapsed += dt * speed;
    outer(elapsed);
    inner(elapsed);
    frame = requestAnimationFrame(tick);
  }

  function updatePlayback() {
    cancelAnimationFrame(frame);
    const playing = visible && !reduced.matches && !document.hidden;
    orbit.classList.toggle('is-visible', playing);
    if (playing) {
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    } else {
      hovering = false;
    }
  }

  orbit.addEventListener('pointerenter', () => { hovering = true; });
  orbit.addEventListener('pointerleave', () => { hovering = false; });
  orbit.addEventListener('pointercancel', () => { hovering = false; });
  orbit.addEventListener('pointerup', event => {
    if (event.pointerType === 'touch') hovering = false;
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(orbit);
  reduced.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
  outer(0);
  inner(0);
})();


(() => {
  const line = document.querySelector('#process .process-steps');
  if (!line?.children?.length || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

  const steps = [...line.children];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width:860px)');
  const segmentMs = 290;
  const active = new Set();
  let desktopPlaying = false;
  line.style.setProperty('--line-segment', segmentMs + 'ms');
  steps.forEach((step, index) => step.style.setProperty('--line-order', index));

  function reveal(step, delay) {
    if (step.contains(document.activeElement)) return;
    for (const content of step.children) {
      const frames = [{opacity: .12, translate: '0 9px'}, {opacity: 1, translate: '0 0'}];
      const animation = content.animate(frames, {
        delay, duration: 410, easing: 'cubic-bezier(.2,.72,.24,1)', fill:'backwards'
      });
      active.add(animation);
      animation.onfinish = animation.oncancel = () => active.delete(animation);
    }
  }

  function reset() {
    desktopPlaying = false;
    line.removeAttribute('data-line-active');
    steps.forEach(step => step.removeAttribute('data-line-stage'));
    active.forEach(animation => animation.cancel());
    active.clear();
  }

  const sectionObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) { reset(); return; }
    if (mobile.matches || reduced.matches || desktopPlaying || entry.intersectionRatio < .16) return;
    desktopPlaying = true;
    line.setAttribute('data-line-active', '');
    steps.forEach((step, index) => reveal(step, (index + .5) * segmentMs));
  }, {threshold: [0, .16]});

  const stepObserver = new IntersectionObserver(entries => {
    if (!mobile.matches || reduced.matches) return;
    for (const {target, intersectionRatio} of entries) {
      if (intersectionRatio < .22 || target.hasAttribute('data-line-stage')) continue;
      target.setAttribute('data-line-stage', '');
      reveal(target, 0);
    }
  }, {threshold: .22});

  function resubscribe() {
    sectionObserver.disconnect();
    stepObserver.disconnect();
    reset();
    if (reduced.matches) return;
    sectionObserver.observe(line);
    if (mobile.matches) steps.forEach(step => stepObserver.observe(step));
  }
  reduced.addEventListener?.('change', resubscribe);
  mobile.addEventListener?.('change', resubscribe);
  resubscribe();
})();
