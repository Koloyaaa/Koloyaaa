(() => {
  const source = document.querySelector('.cover-card');
  const target = document.getElementById('hero');
  if (!source || !target) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value => Math.max(0, Math.min(1, value));
  let ticking = false;
  function update() {
    ticking = false;
    if (reduced.matches || document.body.classList.contains('an-off')) {
      source.style.opacity = '';
      target.style.opacity = '';
      return;
    }
    const sourceRect = source.getBoundingClientRect();
    source.style.opacity = String(clamp((sourceRect.bottom - innerHeight * .15) / Math.max(1, sourceRect.height * .8)));
    target.style.opacity = '';
  }
  function schedule() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  reduced.addEventListener('change', schedule);
  document.getElementById('anim-toggle')?.addEventListener('click', schedule);
  document.addEventListener('languagechange', schedule);
  update();
})();
