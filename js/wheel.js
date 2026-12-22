(() => {
  const ns = 'http://www.w3.org/2000/svg';
  const radii = [288, 225, 274, 215, 285, 230, 265];
  const inner = 124;
  const step = 360 / radii.length;
  const polar = (radius, degrees) => {
    const angle = (degrees - 90) * Math.PI / 180;
    return [300 + radius * Math.cos(angle), 300 + radius * Math.sin(angle)];
  };
  document.querySelectorAll('.cover-disc .disc-link').forEach((link, index) => {
    const center = index * step;
    // Offset each side by the same perpendicular distance from the sector
    // boundary, so the gap stays parallel from the inner arc to the outer arc.
    const halfGap = 11;
    const outerOffset = Math.asin(halfGap / radii[index]) * 180 / Math.PI;
    const innerOffset = Math.asin(halfGap / inner) * 180 / Math.PI;
    const start = center - step / 2;
    const end = center + step / 2;
    const [outerStart, outerEnd, innerEnd, innerStart] = [
      polar(radii[index], start + outerOffset),
      polar(radii[index], end - outerOffset),
      polar(inner, end - innerOffset),
      polar(inner, start + innerOffset)
    ];
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 600 600');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('disc-shape');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', `M ${outerStart.join(' ')} A ${radii[index]} ${radii[index]} 0 0 1 ${outerEnd.join(' ')} L ${innerEnd.join(' ')} A ${inner} ${inner} 0 0 0 ${innerStart.join(' ')} Z`);
    svg.appendChild(path);
    link.prepend(svg);
    const label = link.querySelector('.disc-label');
    const [x, y] = polar((inner + radii[index]) / 2 + 4, center);
    label.style.left = `${x / 6}%`;
    label.style.top = `${y / 6}%`;
  });

  const disc = document.querySelector('.cover-disc');
  const surprise = document.getElementById('wheel-surprise');
  const sparks = document.createElement('div');
  sparks.className = 'wheel-sparks';
  sparks.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 7; i++) {
    const spark = document.createElement('i');
    spark.style.setProperty('--angle', `${i * 360 / 7}deg`);
    spark.style.setProperty('--spark-delay', `${i * 55}ms`);
    sparks.appendChild(spark);
  }
  disc.appendChild(sparks);
  let timer;
  surprise.addEventListener('click', () => {
    if (document.body.classList.contains('an-off') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    disc.classList.remove('is-blooming');
    void disc.offsetWidth;
    disc.classList.add('is-blooming');
    clearTimeout(timer);
    timer = setTimeout(() => { disc.classList.remove('is-blooming'); }, 4200);
  });
  document.getElementById('anim-toggle')?.addEventListener('click', () => {
    if (document.body.classList.contains('an-off')) {
      clearTimeout(timer);
      disc.classList.remove('is-blooming');
    }
  });
})();
