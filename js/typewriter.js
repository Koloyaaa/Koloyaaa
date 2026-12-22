(() => {
  const heading = document.querySelector('.cover-message');
  const first = heading.querySelector('.typing-first');
  const second = heading.querySelector('.typing-second');
  const firstNode = first.firstChild;
  const secondNode = second.firstChild;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let timer;
  let lines;
  let counts;
  let phase;
  let openingFinished = false;
  let openingFallback;
  function enabled() { return !reduced.matches && !document.body.classList.contains('an-off'); }
  function draw() {
    firstNode.nodeValue = lines[0].slice(0, counts[0]).join('');
    secondNode.nodeValue = lines[1].slice(0, counts[1]).join('');
    heading.dataset.caret = phase === 0 || phase === 3 ? 'first' : 'second';
  }
  function tick() {
    if (!enabled()) { restore(); return; }
    let delay = 65;
    if (phase === 0) { counts[0]++; if (counts[0] >= lines[0].length) { phase = 1; delay = 230; } }
    else if (phase === 1) { counts[1]++; if (counts[1] >= lines[1].length) { phase = 2; delay = 1800; } }
    else if (phase === 2) { counts[1]--; delay = 35; if (!counts[1]) { phase = 3; delay = 200; } }
    else { counts[0]--; delay = 35; if (!counts[0]) { phase = 0; delay = 450; } }
    draw();
    timer = setTimeout(tick, delay);
  }
  function restore() {
    clearTimeout(timer);
    if (lines) { firstNode.nodeValue = lines[0].join(''); secondNode.nodeValue = lines[1].join(''); }
    heading.classList.remove('is-typing');
  }
  function start() {
    clearTimeout(timer);
    lines = [Array.from(firstNode.nodeValue), Array.from(secondNode.nodeValue)];
    heading.setAttribute('aria-label', lines.map(line => line.join('')).join(' '));
    first.setAttribute('aria-hidden', 'true'); second.setAttribute('aria-hidden', 'true');
    if (!enabled()) { restore(); return; }
    counts = [0, 0]; phase = 0;
    heading.classList.add('is-typing'); draw();
    tick();
  }
  function schedule() {
    clearTimeout(timer);
    lines = [Array.from(firstNode.nodeValue), Array.from(secondNode.nodeValue)];
    heading.setAttribute('aria-label', lines.map(line => line.join('')).join(' '));
    first.setAttribute('aria-hidden', 'true'); second.setAttribute('aria-hidden', 'true');
    heading.classList.remove('is-typing');
    if (openingFinished && enabled()) timer = setTimeout(start, 500);
  }
  function openingDone() {
    if (openingFinished) return;
    openingFinished = true;
    clearTimeout(openingFallback);
    schedule();
  }
  document.addEventListener('openingcomplete', openingDone);
  document.addEventListener('languagechange', schedule);
  reduced.addEventListener('change', () => { restore(); schedule(); });
  document.getElementById('anim-toggle').addEventListener('click', () => { restore(); schedule(); });
  schedule();
  openingFallback = setTimeout(openingDone, 6500);
})();
