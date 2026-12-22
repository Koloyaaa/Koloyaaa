(() => {
  const layer = document.getElementById('cursor-opening');
  const notifyComplete = () => document.dispatchEvent(new Event('openingcomplete'));
  if (!layer) { notifyComplete(); return; }
  let disabled = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { disabled ||= localStorage.getItem('anim') === 'off'; } catch (_) {}
  if (disabled) { window.projectMedia?.prepare(); layer.remove(); notifyComplete(); return; }
  const progress = document.createElement('div');
  progress.className = 'cursor-opening__progress';
  const progressTrack = document.createElement('div');
  progressTrack.className = 'cursor-opening__track';
  const progressFill = document.createElement('div');
  progressFill.className = 'cursor-opening__fill';
  progressTrack.append(progressFill);
  progress.append(progressTrack);
  layer.append(progress);
  const mediaReady = window.projectMedia?.prepare((completed, total) => {
    const percent = total ? Math.round(completed / total * 100) : 100;
    progressFill.style.width = `${percent}%`;
  }) || Promise.resolve();
  const root = document.documentElement;
  root.classList.add('opening-locked');
  const unlock = () => root.classList.remove('opening-locked');
  // Release the lock if the opening layer's CSS fallback hides it.
  const lockFallback = setTimeout(unlock, 12000);
  function releaseOpening() {
    clearTimeout(lockFallback);
    unlock();
  }

  let cancelCurrent = () => {};
  function start() {
  cancelCurrent();
    layer.replaceChildren(progress);
  layer.classList.remove('is-done', 'is-ready');
  // Reset the fallback timer when the opening begins.
  layer.style.animation = 'none';
  void layer.offsetWidth;
  layer.style.animation = '';

  // Select visible components throughout the page, not just the cover.
  const selectors = ['.cover-eyebrow', '.cover-message', '.cover-card', '.cover-card-top', '.cover-card h1', '.cover-card-focus', '.cover-contact', '.cover-contact-stats', '.cover-rankings', '.cover-details-link', '.cover-disc-center', '.ui-toggles .ui-btn', '#hero .hero-name', '#hero .hero-tagline', '#hero .hero-actions', '#hero .hm-row', '.side-nav a', '.hero-foot', '.sec-head', '.about-copy', '.intent-card', '#projects .p-card', '.repo-header', '.p-body > .p-title', '.p-field > .p-label', '.p-field > .p-text', '.repo-demo', '.p-stack', '.skill-row', '.education-column', '.course-summary', '.honor-tabs', '.honor-tabs button', '.tl-item', '.contact-wrap', '.contact-mailto', '.foot-inner'];
  const targets = selectors.flatMap(selector => [...document.querySelectorAll(selector)])
    .map(element => {
      const rect = element.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom,
        width: rect.width, height: rect.height, element };
    })
    .filter(rect => rect.width > 0 && rect.height > 0 && rect.top < innerHeight && rect.bottom > 0 && rect.left < innerWidth && rect.right > 0)
    .filter((rect, index, all) => !all.slice(0, index).some(other =>
      Math.abs(rect.left - other.left) < 8 && Math.abs(rect.top - other.top) < 8 &&
      Math.abs(rect.width - other.width) < 8 && Math.abs(rect.height - other.height) < 8));
  const nav = document.querySelector('.left-col .side-nav');
  if (nav) {
    const rect = nav.getBoundingClientRect();
    const container = nav.closest('.left-col').getBoundingClientRect();
    const top = Math.max(rect.top, container.top, 0);
    const bottom = Math.min(rect.bottom, container.bottom, innerHeight);
    const left = rect.left + 12;
    if (bottom > top && left >= 0 && left < innerWidth) {
      targets.push({ left, top, width: 1, height: bottom - top, axis: true });
    }
  }
  // The wheel links each contain a full-size SVG. Use their actual path geometry,
  // not the bounding box of the link (all seven link boxes overlap).
  document.querySelectorAll('.cover-disc .disc-shape path').forEach(path => {
    const rect = path.getBoundingClientRect();
    const matrix = path.getScreenCTM();
    if (!matrix || !rect.width || !rect.height || rect.top >= innerHeight || rect.bottom <= 0 || rect.left >= innerWidth || rect.right <= 0) return;
    targets.push({ left: rect.left, top: rect.top, width: rect.width, height: rect.height,
      wheelPath: path, matrix, length: path.getTotalLength() });
  });
  // Avatars in both the cover and the fixed sidebar have their own cursor.
  document.querySelectorAll('.cover-avatar, #hero .avatar').forEach(avatar => {
    const rect = avatar.getBoundingClientRect();
    const style = getComputedStyle(avatar);
    if (style.display === 'none' || style.visibility === 'hidden' || !rect.width || !rect.height ||
        rect.bottom <= 0 || rect.top >= innerHeight || rect.right <= 0 || rect.left >= innerWidth) return;
    targets.push({ left: rect.left, top: rect.top, width: rect.width, height: rect.height, avatar: true });
  });
  if (!targets.length) { layer.remove(); releaseOpening(); notifyComplete(); return; }
  targets.sort((first, second) => first.top - second.top || first.left - second.left);
  const projectCards = new Map();
  targets.forEach((target, index) => {
    target.start = 1050 + Math.min(index * 65, 1200);
    target.duration = 850;
    if (target.element?.matches('#projects .p-card')) {
      target.projectCard = true;
      target.duration = 600;
      projectCards.set(target.element, target);
    }
  });
  targets.forEach(target => {
    if (target.projectCard) return;
    const card = projectCards.get(target.element?.closest('#projects .p-card'));
    if (card) target.start = Math.min(2500, Math.max(target.start, card.start + card.duration));
  });

  const theme = getComputedStyle(document.documentElement);
  const colors = [theme.getPropertyValue('--accent').trim(), theme.getPropertyValue('--pink').trim(), '#9dcde8', '#e7a5c0'];
  // Distribute cursors evenly along the three strokes of the </> symbol.
  const segments = [
    [[-115, -54], [-175, 0]], [[-175, 0], [-115, 54]],
    [[39, -92], [-39, 92]],
    [[115, -54], [175, 0]], [[175, 0], [115, 54]]
  ];
  const lengths = segments.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]));
  const totalLength = lengths.reduce((sum, length) => sum + length, 0);
  const count = Math.max(48, targets.length);
  const scale = Math.min(1, (innerWidth - 40) / 370, (innerHeight - 40) / 210);
  const points = Array.from({ length: count }, (_, index) => {
    let distance = (index + .5) * totalLength / count;
    let segment = 0;
    while (segment < lengths.length - 1 && distance > lengths[segment]) distance -= lengths[segment++];
    const [start, end] = segments[segment];
    const progress = distance / lengths[segment];
    return { x: (start[0] + (end[0] - start[0]) * progress) * scale,
      y: (start[1] + (end[1] - start[1]) * progress) * scale };
  });
  // Each cursor has exactly one target, in the same order.
  const assignments = new Map(targets.map((_, index) => [index, index]));
  const cursors = Array.from({ length: count }, (_, index) => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-opening__cursor';
    cursor.innerHTML = `<svg viewBox="0 0 16 20" width="15" height="18"><path d="M1 1 L14 8 L8 9 L6 16 Z" fill="${colors[index % colors.length]}" stroke="white" stroke-width="1.3"/></svg>`;
    layer.append(cursor);
    return cursor;
  });
  // A mask uncovers each piece of the real page as its outline is drawn.
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('class', 'cursor-opening__screen');
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '100%');
  svg.innerHTML = '<defs><pattern id="opening-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--accent)" stroke-opacity="0.05" stroke-width="1"/></pattern><mask id="opening-mask"><rect width="100%" height="100%" fill="white"/></mask></defs><g mask="url(#opening-mask)"><rect width="100%" height="100%" fill="var(--bg)"/><rect width="100%" height="100%" fill="url(#opening-grid)"/></g>';
  layer.prepend(svg);
  projectCards.forEach(target => {
    const shape = document.createElementNS(svgNS, 'rect');
    shape.setAttribute('x', target.left + .75);
    shape.setAttribute('y', target.top + .75);
    shape.setAttribute('width', Math.max(0, target.width - 1.5));
    shape.setAttribute('height', Math.max(0, target.height - 1.5));
    shape.setAttribute('rx', parseFloat(getComputedStyle(target.element).borderTopLeftRadius) || 0);
    svg.querySelector('defs').append(shape);
    target.wheelPath = shape;
    target.matrix = new DOMMatrix();
    target.length = shape.getTotalLength();
  });
  // Trace the ellipse around each avatar and reveal its image inside that outline.
  targets.filter(target => target.avatar).forEach(target => {
    const path = document.createElementNS(svgNS, 'path');
    const cx = target.left + target.width / 2, cy = target.top + target.height / 2;
    const rx = target.width / 2, ry = target.height / 2;
    path.setAttribute('d', `M ${cx} ${cy - ry} A ${rx} ${ry} 0 1 1 ${cx} ${cy + ry} A ${rx} ${ry} 0 1 1 ${cx} ${cy - ry} Z`);
    svg.querySelector('defs').append(path);
    target.wheelPath = path;
    target.matrix = new DOMMatrix();
    target.length = path.getTotalLength();
  });
  const mask = svg.querySelector('mask');
  const revealRects = targets.map(rect => {
    if (rect.projectCard) return null;
    if (rect.axis) {
      const reveal = document.createElementNS(svgNS, 'rect');
      reveal.setAttribute('x', rect.left - 2);
      reveal.setAttribute('y', rect.top);
      reveal.setAttribute('width', '5');
      reveal.setAttribute('height', '0');
      reveal.setAttribute('fill', 'black');
      mask.append(reveal);
      return reveal;
    }
    if (rect.element?.matches('.cover-card')) {
      const clip = document.createElementNS(svgNS, 'clipPath');
      clip.id = `opening-card-wipe-${targets.indexOf(rect)}`;
      const wipe = document.createElementNS(svgNS, 'rect');
      wipe.setAttribute('x', rect.left); wipe.setAttribute('y', rect.top);
      wipe.setAttribute('width', '0'); wipe.setAttribute('height', rect.height);
      clip.append(wipe); svg.querySelector('defs').append(clip);
      const path = document.createElementNS(svgNS, 'path');
      const rectangle = r => `M ${r.left} ${r.top} h ${r.width} v ${r.height} h ${-r.width} Z`;
      const holes = targets.filter(target => target.element?.matches('.cover-contact-stats, .cover-rankings') && rect.element.contains(target.element));
      path.setAttribute('d', [rectangle(rect), ...holes.map(rectangle)].join(' '));
      path.setAttribute('fill', 'black');
      path.setAttribute('fill-rule', 'evenodd');
      path.setAttribute('clip-path', `url(#${clip.id})`);
      mask.append(path);
      return wipe;
    }
    if (rect.wheelPath) {
      const clip = document.createElementNS(svgNS, 'clipPath');
      clip.id = `opening-wheel-clip-${targets.indexOf(rect)}`;
      const wipe = document.createElementNS(svgNS, 'rect');
      wipe.setAttribute('x', rect.left); wipe.setAttribute('y', rect.top);
      wipe.setAttribute('width', '0'); wipe.setAttribute('height', rect.height);
      clip.append(wipe); svg.querySelector('defs').append(clip);
      const shape = document.createElementNS(svgNS, 'path');
      shape.setAttribute('d', rect.wheelPath.getAttribute('d'));
      shape.setAttribute('transform', `matrix(${rect.matrix.a} ${rect.matrix.b} ${rect.matrix.c} ${rect.matrix.d} ${rect.matrix.e} ${rect.matrix.f})`);
      const group = document.createElementNS(svgNS, 'g');
      group.setAttribute('clip-path', `url(#${clip.id})`);
      shape.setAttribute('fill', 'black'); group.append(shape); mask.append(group);
      return wipe;
    }
    const reveal = document.createElementNS(svgNS, 'rect');
    reveal.setAttribute('x', rect.left);
    reveal.setAttribute('y', rect.top);
    reveal.setAttribute('width', '0');
    reveal.setAttribute('height', rect.height);
    reveal.setAttribute('fill', 'black');
    mask.append(reveal);
    return reveal;
  });
  const boxes = targets.map((rect, index) => {
    if (rect.axis) {
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', rect.left); line.setAttribute('x2', rect.left);
      line.setAttribute('y1', rect.top); line.setAttribute('y2', rect.top);
      line.setAttribute('stroke', colors[index % colors.length]);
      line.setAttribute('stroke-width', '1.5');
      svg.append(line);
      return line;
    }
    if (rect.wheelPath) {
      const outline = rect.wheelPath.cloneNode(false);
      outline.setAttribute('transform', `matrix(${rect.matrix.a} ${rect.matrix.b} ${rect.matrix.c} ${rect.matrix.d} ${rect.matrix.e} ${rect.matrix.f})`);
      outline.setAttribute('fill', 'none');
      outline.setAttribute('stroke', colors[index % colors.length]);
      outline.setAttribute('stroke-width', '1.5');
      outline.setAttribute('vector-effect', 'non-scaling-stroke');
      outline.style.strokeDasharray = rect.length;
      outline.style.strokeDashoffset = rect.length;
      svg.append(outline);
      return outline;
    }
    const box = document.createElement('div');
    box.className = 'cursor-opening__box';
    box.style.setProperty('--opening-color', colors[index % colors.length]);
    Object.assign(box.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
    box.dataset.size = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
    layer.append(box);
    return box;
  });
  const ease = value => 1 - Math.pow(1 - Math.max(0, Math.min(1, value)), 3);
  const started = performance.now();
  let frame;
  let finished = false;
  let stopped = false;
  let imagesReady = false;
  let scatteredAt = null;
  mediaReady.then(() => { imagesReady = true; });
  cancelCurrent = () => {
    stopped = true;
    cancelAnimationFrame(frame);
    removeEventListener('resize', finish);
    document.getElementById('anim-toggle')?.removeEventListener('click', finish);
  };
  function finish() {
    if (finished) return;
    finished = true;
    cancelCurrent();
    layer.classList.add('is-done');
    setTimeout(() => { layer.remove(); releaseOpening(); notifyComplete(); }, 600);
    removeEventListener('resize', finish);
    document.getElementById('anim-toggle')?.removeEventListener('click', finish);
  }
  function pointOnScreen(path, distance, matrix) {
    const point = path.getPointAtLength(distance);
    return { x: point.x * matrix.a + point.y * matrix.c + matrix.e,
      y: point.x * matrix.b + point.y * matrix.d + matrix.f };
  }
  function tick(now) {
    if (stopped) return;
    const introElapsed = now - started;
    if (imagesReady && scatteredAt === null && introElapsed >= 350) {
      scatteredAt = now;
      progress.classList.add('is-complete');
    }
    const elapsed = scatteredAt === null ? 0 : now - scatteredAt;
    const cx = innerWidth / 2, cy = innerHeight / 2;
    cursors.forEach((cursor, index) => {
      const point = points[index];
      const x0 = cx + point.x;
      const y0 = cy + point.y;
      const assignment = assignments.get(index);
      const active = assignment !== undefined;
      const rect = targets[assignment ?? 0];
      const drawing = scatteredAt !== null;
      const travel = drawing ? ease((elapsed - index % 5 * 45) / 850) : 0;
      const start = rect.wheelPath ? pointOnScreen(rect.wheelPath, 0, rect.matrix) : { x: rect.left, y: rect.top };
      let x = x0 + (start.x - x0) * travel;
      let y = y0 + (start.y - y0) * travel;
      if (drawing && active && elapsed >= 1050) {
        const stroke = ease((elapsed - rect.start) / rect.duration);
        if (rect.axis) {
          x = rect.left; y = rect.top + rect.height * stroke;
        } else if (rect.wheelPath) {
          const point = pointOnScreen(rect.wheelPath, rect.length * stroke, rect.matrix);
          x = point.x; y = point.y;
        } else { x = rect.left + rect.width * stroke; y = rect.top; }
      }
      cursor.style.transform = `translate(${x}px, ${y}px)`;
      cursor.style.opacity = Math.min(1, introElapsed / 350) * (active || !drawing ? 1 : 1 - ease(elapsed / 450));
    });
    boxes.forEach((box, index) => {
      const target = targets[index];
      const progress = ease((elapsed - target.start) / target.duration);
      if (targets[index].axis) {
        box.setAttribute('y2', targets[index].top + targets[index].height * progress);
        revealRects[index].setAttribute('height', targets[index].height * progress);
      } else if (targets[index].wheelPath) box.style.strokeDashoffset = targets[index].length * (1 - progress);
      else {
        if (progress > 0) box.classList.add('is-visible');
        box.style.clipPath = `inset(0 ${100 - progress * 100}% -20px 0)`;
        box.dataset.size = `${Math.round(targets[index].width * progress)} × ${Math.round(targets[index].height)}`;
      }
      if (!target.axis) revealRects[index]?.setAttribute('width', target.width * progress);
    });
    if (scatteredAt !== null && elapsed > 3500) finish(); else frame = requestAnimationFrame(tick);
  }
  layer.classList.add('is-ready');
  addEventListener('resize', finish, { once: true });
  document.getElementById('anim-toggle')?.addEventListener('click', finish);
  frame = requestAnimationFrame(tick);
  }
  // Allow native fragment navigation to settle before restoring a reload.
  function prepare() {
    requestAnimationFrame(() => {
      if (Number.isFinite(window.openingRestoreY)) {
        window.scrollTo({ top: window.openingRestoreY, behavior: 'instant' });
      }
      requestAnimationFrame(start);
    });
  }
  prepare();
})();
