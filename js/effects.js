const fxCanvas = document.getElementById('fx');
const fxCtx = fxCanvas.getContext('2d');
const fxParticles = [];
const fxRipples = [];
let fxRunning = false;
let fxLastX = null, fxLastY = null, fxAcc = 0, fxMouseX = 0, fxMouseY = 0, fxDragging = false, fxSubAcc = 0, fxSubT = 0, fxGen = 0, fxLeaving = false, fxAmbientTimer = null, fxAmbientStopped = false;
function fxAmbientStart(){
  if (fxAmbientTimer !== null) return;
  if (!(finePointer.matches && window.innerWidth > 900 && !reduceMotion)) return;
  fxAmbientStopped = false;
  fxAmbientTimer = setInterval(fxAmbientTick, 4000 + Math.random() * 4000);
}
function fxAmbientStop(){
  if (fxAmbientTimer !== null) { clearInterval(fxAmbientTimer); fxAmbientTimer = null; }
  fxAmbientStopped = true;
}
window.fxAmbientStop = fxAmbientStop;
window.fxAmbientStart = fxAmbientStart;
function fxRippleStruct(x, y, delays, speed, maxR, alpha, lineWidth) {
  const factors = [1, 0.72, 0.5];
  fxRipples.push({ x: x, y: y, layers: delays.map((dd, i) => ({ delay: dd, maxR: maxR * factors[i], done: false })), t: 0, speed: speed, alpha: alpha, lineWidth: lineWidth });
}
function fxResize(){
  fxCanvas.width = document.documentElement.clientWidth || window.innerWidth;
  fxCanvas.height = document.documentElement.clientHeight || window.innerHeight;
}
function fxLoop(){
  fxRunning = true;
  if (!fxParticles.length && !fxRipples.length) { fxRunning = false; fxLeaving = false; return; }
  fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  const accentRgb = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim();
  for (let i = fxRipples.length - 1; i >= 0; i--) {
    const rp = fxRipples[i];
    rp.t += fxLeaving ? 4 : 1;
    const fullR = rp.layers[0].maxR;
    for (let li = 0; li < rp.layers.length; li++) {
      const layer = rp.layers[li];
      const d = rp.t - layer.delay;
      if (d <= 0) continue;
      const r = d * rp.speed;
      if (r >= layer.maxR) continue;
      const a = rp.alpha * Math.pow(0.72, li) * (1 - r / layer.maxR);
      fxCtx.strokeStyle = 'rgba(' + accentRgb + ',' + a.toFixed(3) + ')';
      fxCtx.lineWidth = rp.lineWidth * Math.max(0.85, 1 - 0.3 * r / fullR);
      fxCtx.beginPath();
      fxCtx.arc(rp.x, rp.y, r, 0, Math.PI * 2);
      fxCtx.stroke();
    }
    const lastDelay = rp.layers[rp.layers.length - 1].delay;
    if (rp.t > lastDelay + fullR / rp.speed + 10) { fxRipples.splice(i, 1); }
  }
  for (let i = fxParticles.length - 1; i >= 0; i--) {
    const p = fxParticles[i];
    if (fxLeaving) p.max = Math.min(p.max, p.life + 14);
    p.life++;
    if (p.life >= p.max) { fxParticles.splice(i, 1); continue; }
    p.x += (((fxLeaving || p.tx !== undefined) ? (p.tx === undefined ? p.x : p.tx) : fxMouseX) - p.x) * (p.k || 0.075) + p.vx;
    p.y += (((fxLeaving || p.ty !== undefined) ? (p.ty === undefined ? p.y : p.ty) : fxMouseY) - p.y) * (p.k || 0.075) + p.vy;
    const fa = ((1 - p.life / p.max) * 0.45).toFixed(3);
    const s = p.size * (1 - (p.life / p.max) * 0.5);
    if (p.type === 'stroke') {
      fxCtx.strokeStyle = 'rgba(' + accentRgb + ',' + (fa * 0.85).toFixed(3) + ')';
      fxCtx.lineWidth = 1.2;
      fxCtx.strokeRect(p.x - s / 2, p.y - s / 2, s, s);
    } else {
      fxCtx.fillStyle = 'rgba(' + accentRgb + ',' + (fa * 0.5).toFixed(3) + ')';
      fxCtx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }
  }
  window.requestAnimationFrame(fxLoop);
}
function fxStart(){
  if (!fxRunning && (fxParticles.length || fxRipples.length)) {
    window.requestAnimationFrame(fxLoop);
  }
}
if (finePointer.matches && window.innerWidth > 900 && !reduceMotion) {
  fxResize();
  window.addEventListener('resize', fxResize);
  window.addEventListener('mousemove', (e) => {
    if (fxLeaving) return;
    fxMouseX = e.clientX; fxMouseY = e.clientY;
    if (fxLastX === null) { fxLastX = e.clientX; fxLastY = e.clientY; }
    const dx = e.clientX - fxLastX, dy = e.clientY - fxLastY;
    fxLastX = e.clientX; fxLastY = e.clientY;
    fxAcc += Math.sqrt(dx * dx + dy * dy);
    if (fxAcc >= 10) {
      fxAcc = 0;
      if (fxParticles.length >= 70) fxParticles.shift();
      fxParticles.push({
        x: e.clientX, y: e.clientY,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        size: 5 + Math.random() * 4,
        life: 0, max: 34 + Math.random() * 14,
        type: (fxGen++ % 2 === 0) ? 'stroke' : 'fill',
        k: 0.075
      });
      fxStart();
    }
    if (fxDragging) {
      const now = Date.now();
      fxSubAcc += now - (fxSubT || now);
      fxSubT = now;
      if (fxSubAcc >= 90) {
        fxSubAcc = 0;
        if (fxRipples.length >= 10) fxRipples.shift();
        fxRippleStruct(e.clientX, e.clientY, [0, 5], 1.9, 30 + Math.random() * 16, 0.38, 1.6);
        fxStart();
      }
    }
  });
  window.addEventListener('mousedown', (e) => {
    fxDragging = true;
    fxSubAcc = 0; fxSubT = Date.now();
    if (fxRipples.length >= 6) fxRipples.shift();
    fxRippleStruct(e.clientX, e.clientY, [0, 6], 1.6, 56 + Math.random() * 28, 0.62, 1.6);
    for (let i = 0; i < 6; i++) {
      if (fxParticles.length >= 70) fxParticles.shift();
      const ang = (Math.PI * 2 / 6) * i;
      fxParticles.push({
        x: e.clientX, y: e.clientY,
        vx: Math.cos(ang) * 3,
        vy: Math.sin(ang) * 3,
        size: 4 + Math.random() * 6,
        life: 0, max: 30 + Math.random() * 12,
        type: (fxGen++ % 2 === 0) ? 'stroke' : 'fill',
        k: 0.15
      });
    }
    fxStart();
  });
  window.addEventListener('mouseup', () => { fxDragging = false; });
  document.addEventListener('mouseleave', () => {
    fxLeaving = true;
    fxDragging = false;
    fxSubAcc = 0;
  });
  document.addEventListener('mouseenter', () => { fxLeaving = false; });
  if (!document.body.classList.contains('an-off')) fxAmbientStart();
}
function fxAmbientTick(){
  if (fxAmbientStopped || document.hidden) return;
  if (fxRipples.length >= 14) fxRipples.shift();
  const rxP = 60 + Math.random() * (innerWidth - 120), ryP = 90 + Math.random() * (innerHeight - 200);
  const rMaxR = 40 + Math.random() * 66;
  fxRippleStruct(rxP, ryP, [0, 7, 14], 1.0, rMaxR, 0.40, 1.6);
  for (let i = 0; i < 2; i++) {
    if (fxParticles.length >= 70) fxParticles.shift();
    fxParticles.push({
      x: rxP, y: ryP,
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 1.4,
      size: 5 + Math.random() * 3,
      life: 0, max: 20 + Math.random() * 8,
      type: i === 0 ? 'stroke' : 'fill',
      k: 0.10 + Math.random() * 0.04,
      tx: rxP, ty: ryP
    });
  }
  if (Math.random() < 0.3) {
    const cnt = (Math.random() < 0.7) ? 1 : 2;
    for (let c = 0; c < cnt; c++) {
      setTimeout(() => {
        if (fxAmbientStopped || fxLeaving || document.hidden) return;
        if (fxRipples.length >= 14) return;
        const ang = Math.random() * Math.PI * 2;
        const dist = 40 + Math.random() * 70;
        fxRippleStruct(rxP + Math.cos(ang) * dist, ryP + Math.sin(ang) * dist, [0, 7, 14], 1.0, 40 + Math.random() * 66, 0.40, 1.6);
        fxStart();
      }, 200 + Math.random() * 800);
    }
  }
  fxStart();
}