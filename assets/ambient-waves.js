(() => {
  const canvas = document.getElementById('ambient-waves');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  let width, height, heroHeight, heroTop;
  let time = 0;
  let previous = 0;
  let frame = 0;
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, inside: false };

  // The background is fixed to the viewport, so scrolling needs no coordinate adjustment.
  function track(event) {
    if (motion.matches || !event.isPrimary) return;
    pointer.targetX = event.clientX;
    pointer.targetY = event.clientY;
    if (pointer.strength < .01) {
      pointer.x = pointer.targetX;
      pointer.y = pointer.targetY;
    }
    pointer.inside = true;
  }

  function release() {
    pointer.inside = false;
  }

  function followPointer(dt) {
    const ease = 1 - Math.exp(-dt * 10);
    pointer.x += (pointer.targetX - pointer.x) * ease;
    pointer.y += (pointer.targetY - pointer.y) * ease;
    const target = pointer.inside ? 1 : 0;
    const response = pointer.inside ? 6 : 3.8;
    pointer.strength += (target - pointer.strength) * (1 - Math.exp(-dt * response));
  }

  window.addEventListener('pointermove', track, { passive: true });
  window.addEventListener('pointerdown', track, { passive: true });
  window.addEventListener('pointerup', event => {
    if (event.pointerType === 'touch') release();
  });
  window.addEventListener('pointercancel', release);
  document.documentElement.addEventListener('pointerleave', release);
  window.addEventListener('blur', release);

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    heroTop = document.querySelector('.top').offsetHeight;
    heroHeight = Math.min(hero.offsetHeight, height - heroTop);
    const ratio = Math.min(window.devicePixelRatio || 1, 1.6);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  }

  const { sin, cos } = Math;

  function ribbon(yBase,amplitude,phase,twist){
    const rows=30,cols=86;
    const points=[];
    const tilt = pointer.strength * (pointer.x / width - .5);
    const angle = time * .24 + phase + tilt * twist * 1.1;
    const radius = Math.min(350, width * .48);
    const vertical = pointer.strength * Math.tanh((pointer.y - yBase) / 240);
    for(let i=0;i<=cols;i++){
      const u=i/cols;
      const bend = twist * u * 5.2 + angle + vertical * .65;
      const axis=yBase+amplitude*(.75*sin(u*5.7+angle)+.32*cos(u*8.3-angle*.71));
      const column=[];
      for(let j=0;j<=rows;j++){
        const v=j/rows*2-1;
        const depth=v*cos(bend)+.46*sin(u*7+angle);
        const perspective=1/(1-.15*depth);
        const x = width * (.5 + (u - .5) * 1.32 * perspective) + tilt * depth * 48;
        const y = axis + amplitude * (v * sin(bend) + .22 * v * v * cos(u * 8 + angle)) * perspective;
        const dx = pointer.x - x;
        const dy = pointer.y - y;
        const pull = pointer.strength * Math.exp(-(dx * dx + dy * dy) / (radius * radius));
        column.push({
          x: x + pull * (dx * .21 + dy * .12 * twist),
          y: y + vertical * amplitude * .18 + pull * (dy * .58 - dx * .14 * twist + amplitude * .21 * v),
          depth: depth + pull * .55
        });
      }
      points.push(column);
    }
    for(let j=0;j<=rows;j++){
      ctx.beginPath();
      for(let i=0;i<=cols;i++){
        const p=points[i][j];
        ctx.lineTo(p.x,p.y);
      }
      ctx.lineWidth=j%5===0?1:.65;
      ctx.strokeStyle=j===rows?'rgba(200,255,165,.48)':j%5===0?'rgba(167,175,255,.36)':'rgba(141,147,255,.24)';
      ctx.stroke();
    }
    ctx.lineWidth=.6;
    for(let i=0;i<=cols;i+=2){
      ctx.beginPath();
      for(const p of points[i])ctx.lineTo(p.x,p.y);
      ctx.strokeStyle='rgba(148,162,255,.12)';
      ctx.stroke();
    }
    for(let k=0;k<13;k++){
      const u=((time*.026+k*.618+phase)%1)*cols;
      const i=Math.floor(u),j=(k*17)%31;
      const a=points[i][j],b=points[i+1][j];
      const x=a.x+(b.x-a.x)*(u-i),y=a.y+(b.y-a.y)*(u-i);
      ctx.fillStyle=k%4?'#c4cbff':'#caffad';
      ctx.globalAlpha = Math.min(1, .57 + .2 * a.depth);
      ctx.beginPath();
      ctx.arc(x,y,1.4+.45*a.depth,0,Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha=1;
  }

  function draw() {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    if (pointer.strength > .01) {
      const radius = Math.min(290, width * .48);
      const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, radius);
      glow.addColorStop(0, 'rgba(182,232,219,.22)');
      glow.addColorStop(.42, 'rgba(127,116,255,.20)');
      glow.addColorStop(1, 'rgba(96,96,220,0)');
      ctx.globalAlpha = pointer.strength;
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
    }
    const amplitude = Math.min(137, width * .15, height * .18);
    ribbon(heroTop + heroHeight * .16, amplitude, 1.8, 1);
    ribbon(heroTop + heroHeight * .93, amplitude, 3.3, -1);
    if (height > heroTop + heroHeight + 320) {
      ribbon(height - 160, amplitude, 1.1, 1);
    }

    const veil = ctx.createLinearGradient(0, 0, width, 0);
    veil.addColorStop(0, 'rgba(10,12,21,.24)');
    veil.addColorStop(.13, 'rgba(10,12,21,.72)');
    veil.addColorStop(.39, 'rgba(10,12,21,.57)');
    veil.addColorStop(.65, 'rgba(10,12,21,0)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, width, height);
  }

  function animate(now) {
    if (now - previous >= (pointer.inside ? 15 : 32)) {
      const dt = Math.min(65, now - previous) / 1000;
      followPointer(dt);
      time += dt;
      previous = now;
      draw();
    }
    frame = requestAnimationFrame(animate);
  }

  function updatePlayback() {
    cancelAnimationFrame(frame);
    if (motion.matches || document.hidden) {
      release();
      pointer.strength = 0;
      draw();
      return;
    }
    frame = requestAnimationFrame(animate);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  observer.observe(hero);
  motion.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
  resize();
  updatePlayback();
})();
