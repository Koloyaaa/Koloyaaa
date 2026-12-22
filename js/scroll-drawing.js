(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const selector = [
    '.cover-eyebrow', '.cover-message', '.cover-card', '.cover-details-link', '.cover-disc',
    '.left-col .side-nav a', '.left-col .hero-foot a',
    '.sec-head > .sec-num', '.sec-head > .sec-title', '.sec-head > .sec-note',
    '#about .about-copy p',
    '.intent-card > .intent-label', '.intent-card > p',
    '#projects .p-card', '.p-body > .p-num', '.p-body > .p-title', '.repo-header', '.p-field > .p-label', '.p-field > .p-text',
    '.repo-demo', '.p-stack',
    '.skill-heading > span', '.skill-heading > h3', '.skill-heading > .skill-icon',
    '.skill-points > li', '.skill-tags > span',
    '.education-column > h3', '.education-column > p',
    '.honor-tabs > button', '.honor-panel .tl-title', '.honor-panel .tl-note',
    '.honor-footnote', '.honor-empty', '#experience .tl-title', '#experience .tl-note',
    '.contact-wrap > a', '.contact-wrap > button', '.foot-inner > span'
  ].join(',');
  const getTargets = () => [...document.querySelectorAll(selector)];

  const namespace = 'http://www.w3.org/2000/svg';
  const overlay = document.createElement('div');
  overlay.className = 'scroll-drawing';
  overlay.setAttribute('aria-hidden', 'true');
  const svg = document.createElementNS(namespace, 'svg');
  svg.classList.add('scroll-drawing-trails');
  overlay.append(svg);
  document.body.append(overlay);

  const active = new Map();
  const visited = new WeakSet();
  let lastY = scrollY;
  let frame = 0;
  let serial = 0;
  let nextStart = 0;
  const enabled = () => !motion.matches && !document.body.classList.contains('an-off')
    && !document.documentElement.classList.contains('opening-locked');
  const visible = rect => rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight;
  const clamp = value => Math.max(0, Math.min(1, value));

  function finish(element) {
    const drawing = active.get(element);
    if (!drawing) return;
    if (!drawing.card) drawing.surface.style.clipPath = drawing.originalClip;
    element.classList.remove('is-drawing-gallery', 'is-drawing-card');
    drawing.cursor.remove();
    drawing.trail.remove();
    drawing.label.remove();
    active.delete(element);
  }

  function finishAll() {
    [...active.keys()].forEach(finish);
    nextStart = 0;
  }

  function start(element, startTime) {
    if (active.has(element) || element.contains(document.activeElement)) return;
    for (let parent = element.parentElement; parent; parent = parent.parentElement) {
      if (parent.classList.contains('reveal')) parent.classList.add('visible');
    }
    const card = element.matches('.p-card');
    const trail = document.createElementNS(namespace, card ? 'rect' : 'path');
    trail.setAttribute('class', 'scroll-drawing-trail');
    const cursor = document.createElement('div');
    cursor.className = 'scroll-drawing-cursor';
    cursor.innerHTML = '<svg viewBox="0 0 16 20" width="16" height="20"><path d="M1 1 L14 8 L8 9 L6 17 Z" stroke="white" stroke-width="1.4"/></svg>';
    const color = ['var(--accent)', 'var(--pink)', '#70acd0'][serial++ % 3];
    cursor.style.setProperty('--drawing-color', color);
    trail.style.stroke = color;
    const label = document.createElement('span');
    label.className = 'scroll-drawing-label';
    label.style.background = color;
    overlay.append(label);
    svg.append(trail);
    overlay.append(cursor);
    const imageLink = element.matches('.repo-demo') ? element.querySelector('.repo-demo-stage > a') : null;
    const surface = imageLink || element;
    const originalClip = surface.style.clipPath;
    if (card) {
      trail.setAttribute('rx', parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0);
      element.classList.add('is-drawing-card');
    } else {
      surface.style.clipPath = 'inset(-4px 100% -4px -4px)';
    }
    if (imageLink) element.classList.add('is-drawing-gallery');
    active.set(element, {
      cursor, trail, label, surface, originalClip, card,
      start: startTime, duration: card ? 780 : imageLink ? 1150 : 850,
      side: serial % 2 ? -1 : 1
    });
  }

  function paint(now) {
    frame = 0;
    if (!enabled()) { finishAll(); return; }
    active.forEach((drawing, element) => {
      const rect = drawing.surface.getBoundingClientRect();
      const progress = clamp((now - drawing.start) / drawing.duration);
      if (!element.isConnected || !visible(rect) || progress >= 1) { finish(element); return; }
      if (drawing.card) {
        const { trail, cursor } = drawing;
        trail.setAttribute('x', rect.left + .75);
        trail.setAttribute('y', rect.top + .75);
        trail.setAttribute('width', Math.max(0, rect.width - 1.5));
        trail.setAttribute('height', Math.max(0, rect.height - 1.5));
        const length = trail.getTotalLength();
        const point = trail.getPointAtLength(length * progress);
        trail.style.strokeDasharray = `${length} ${length}`;
        trail.style.strokeDashoffset = length * (1 - progress);
        cursor.style.transform = `translate(${point.x}px, ${point.y}px)`;
        cursor.style.opacity = clamp(progress / .08);
        return;
      }
      const frameProgress = clamp((progress - 0.22) / 0.36);
      const revealProgress = clamp((progress - 0.58) / 0.28);
      drawing.surface.style.clipPath = `inset(-4px ${(1 - revealProgress) * 100}% -4px -4px)`;
      if (revealProgress >= 1) element.classList.remove('is-drawing-gallery');
      const enter = clamp(progress / 0.25);
      const ease = t => 1 - Math.pow(1 - t, 3);
      let x = rect.left + drawing.side * 130 * (1 - ease(enter));
      let y = rect.top + 65 * (1 - ease(enter));
      const perimeter = 2 * (rect.width + rect.height);
      if (progress >= 0.22 && progress < 0.58) {
        const distance = perimeter * frameProgress;
        x = rect.left + Math.min(distance, rect.width) - Math.min(rect.width, Math.max(0, distance - rect.width - rect.height));
        y = rect.top + Math.min(rect.height, Math.max(0, distance - rect.width)) - Math.max(0, distance - 2 * rect.width - rect.height);
      } else if (progress >= 0.58) {
        x = rect.left + rect.width * revealProgress;
        y = rect.top + rect.height / 2;
      }
      const opacity = Math.min(1, progress / 0.12, (1 - progress) / 0.12);
      drawing.cursor.style.transform = `translate(${x}px, ${y}px)`;
      drawing.cursor.style.opacity = opacity;
      drawing.trail.setAttribute('d', `M${rect.left},${rect.top} h${rect.width} v${rect.height} h${-rect.width} Z`);
      drawing.trail.style.strokeDasharray = `${perimeter} ${perimeter}`;
      drawing.trail.style.strokeDashoffset = perimeter * (1 - frameProgress);
      drawing.trail.style.opacity = opacity * 0.8;
      drawing.label.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
      drawing.label.style.transform = `translate(${rect.left}px, ${rect.bottom}px)`;
      drawing.label.style.opacity = progress > 0.4 ? opacity : 0;
    });
    if (active.size) frame = requestAnimationFrame(paint);
  }

  function scan(projectChanged = false) {
    const y = scrollY;
    const direction = Math.sign(y - lastY);
    lastY = y;
    if (direction < 0 && !projectChanged) finishAll();
    const entering = [];
    getTargets().forEach(element => {
      const rect = element.getBoundingClientRect();
      const current = visible(rect);
      if (!current) finish(element);
      if (rect.width <= 0 || rect.height <= 0) return;
      if (current && !visited.has(element)) {
        const shouldDraw = direction > 0 || (projectChanged && element.closest('#project-panel'));
        if (shouldDraw && enabled() && !element.contains(document.activeElement)) {
          entering.push({ element, top: rect.top, left: rect.left });
        }
        visited.add(element);
      } else if (rect.bottom <= 0) {
        visited.add(element);
      }
    });
    entering.sort((a, b) => a.top - b.top || a.left - b.left);
    const now = performance.now();
    const gap = Math.min(105, 620 / Math.max(1, entering.length - 1));
    const firstStart = Math.max(now, Math.min(nextStart, now + 200));
    entering.forEach(({ element }, index) => {
      const parent = active.get(element.parentElement?.closest('#projects .p-card'));
      const earliest = parent ? (parent.nextChildStart ?? parent.start + parent.duration) : now;
      const startTime = Math.max(earliest, firstStart + index * gap);
      start(element, startTime);
      if (parent) parent.nextChildStart = startTime + gap;
    });
    if (entering.length) nextStart = firstStart + entering.length * gap;
    if (active.size && !frame) frame = requestAnimationFrame(paint);
  }

  getTargets().forEach(element => {
    const rect = element.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0 && rect.top < innerHeight) visited.add(element);
  });
  let scanFrame = 0;
  function scheduleScan() {
    if (!scanFrame) scanFrame = requestAnimationFrame(() => { scanFrame = 0; scan(); });
  }
  // A tab can mount a card without moving the viewport.
  const observer = new MutationObserver(records => {
    if (!records.some(record => record.type === 'attributes'
      ? record.target.matches('.p-card, .repo-list')
      :
      [...record.addedNodes, ...record.removedNodes].some(node => node.nodeType === 1 &&
        (node.matches?.('.repo-list, .repo-card') || node.querySelector?.('.repo-card'))))) return;
    active.forEach((_, element) => { if (!element.isConnected || !visible(element.getBoundingClientRect())) finish(element); });
    scan(true);
  });
  const projectPanel = document.getElementById('project-panel');
  if (projectPanel) observer.observe(projectPanel, { childList: true, subtree: true, attributeFilter: ['hidden'] });
  addEventListener('scroll', scheduleScan, { passive: true });
  addEventListener('resize', () => { finishAll(); scheduleScan(); });
  motion.addEventListener('change', finishAll);
  document.getElementById('anim-toggle')?.addEventListener('click', () => { if (!enabled()) finishAll(); });
  document.addEventListener('focusin', event => {
    active.forEach((_, element) => { if (element.contains(event.target)) finish(element); });
  });
  addEventListener('pagehide', finishAll);
})();
