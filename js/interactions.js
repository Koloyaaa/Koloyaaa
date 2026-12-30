const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  }
}, { threshold: 0.08, rootMargin: '-64px 0px -64px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer:fine)');
const clampN = (v, min, max) => Math.min(max, Math.max(min, v));

const secOrder = ['about', 'intent', 'projects', 'skills', 'edu', 'honors', 'experience'];
const navLinks = document.querySelectorAll('#side-nav a');
const discLinks = document.querySelectorAll('.cover-disc .disc-link');
const navSections = secOrder.map(id => document.getElementById(id));
function updateNav() {
  const probe = window.innerHeight * 0.38;
  let idx = 0;
  navSections.forEach((section, i) => {
    if (section && section.getBoundingClientRect().top <= probe) idx = i;
  });
  [...navLinks, ...discLinks].forEach(link => {
    const active = link.hash === '#' + secOrder[idx];
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
updateNav();

const glow = document.getElementById('cursor-glow');
let gx = 0, gy = 0, cx = 0, cy = 0, ticking = false;
function glowLoop() {
  cx += (gx - cx) * 0.12;
  cy += (gy - cy) * 0.12;
  glow.style.transform = 'translate(' + (cx - 260) + 'px,' + (cy - 260) + 'px)';
  if (Math.abs(gx - cx) > 0.5 || Math.abs(gy - cy) > 0.5) {
    requestAnimationFrame(glowLoop);
  } else {
    ticking = false;
  }
}
function onMouseMove(e) {
  gx = e.clientX;
  gy = e.clientY;
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(glowLoop);
  }
}
function setupGlow() {
  const fine = finePointer.matches && window.innerWidth > 900;
  document.body.classList.toggle('glow-on', fine);
  if (fine) {
    window.addEventListener('mousemove', onMouseMove);
  } else {
    window.removeEventListener('mousemove', onMouseMove);
    glow.style.transform = 'translate(-200px,-200px)';
  }
}

const progress = document.getElementById('progress');
const backTop = document.getElementById('back-top');
const scrollCue = document.getElementById('scroll-cue');
let pTick = false;
function doTick() {
  if (!reduceMotion) {
    const doc = document.documentElement;
    const total = doc.scrollHeight - doc.clientHeight;
    const pct = total > 0 ? (doc.scrollTop || document.body.scrollTop) / total * 100 : 0;
    progress.style.width = pct + '%';
  }
  const y = window.scrollY || document.documentElement.scrollTop || 0;
  backTop.classList.toggle('show', y > 480);
  if (scrollCue) scrollCue.classList.toggle('show', y < 40);
  updateNav();
  pTick = false;
}
function requestTick() {
  if (!pTick) {
    pTick = true;
    requestAnimationFrame(doTick);
  }
}
window.addEventListener('scroll', requestTick, { passive: true });
window.addEventListener('resize', requestTick);
document.addEventListener('languagechange', requestTick);
if ('ResizeObserver' in window) {
  const layoutObserver = new ResizeObserver(requestTick);
  const content = document.querySelector('.right-col');
  if (content) layoutObserver.observe(content);
  navSections.forEach(section => { if (section) layoutObserver.observe(section); });
}
doTick();

if (!reduceMotion) {
  function initMagnetic() {
    if (!finePointer.matches || window.innerWidth <= 900) return;
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mouseenter', () => { btn.style.transition = 'transform .15s ease'; });
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = clampN(e.clientX - (r.left + r.width / 2), -6, 6);
        const dy = clampN(e.clientY - (r.top + r.height / 2), -6, 6);
        btn.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transition = 'transform .25s ease';
        btn.style.transform = '';
      });
    });
  }
  initMagnetic();

  function initCursor() {
    if (!finePointer.matches) return;
    if (!window.matchMedia('(hover:hover)').matches) return;
    if (window.innerWidth <= 900) return;
    document.body.classList.add('custom-cursor');
    const dot = document.getElementById('cur-dot');
    const ring = document.getElementById('cur-ring');
    if (!dot || !ring) return;
    document.body.classList.add('cursor-ready');
    dot.style.transform = 'translate(-9999px,-9999px)';
    ring.style.transform = 'translate(-9999px,-9999px)';
    const targ = 'a,button,.p-card,.tag,.copy-btn,.side-nav a';
    const helpIcons = document.querySelectorAll('.cover-stat-help');
    let mx = -9999, my = -9999, rx = -9999, ry = -9999;
    let ringScale = 1, hovering = false, running = false, shown = false;
    function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      dot.style.transform = 'translate(' + (mx - 3) + 'px,' + (my - 3) + 'px)';
      ring.style.transform = 'translate(' + (rx - 18) + 'px,' + (ry - 18) + 'px) scale(' + ringScale + ')';
      helpIcons.forEach(icon => {
        const rect = icon.getBoundingClientRect();
        const farthestX = Math.max(Math.abs(rx - rect.left), Math.abs(rx - rect.right));
        const farthestY = Math.max(Math.abs(ry - rect.top), Math.abs(ry - rect.bottom));
        const covered = shown && !ring.classList.contains('removed') && rect.width > 0 &&
          Math.hypot(farthestX, farthestY) <= 18 * ringScale;
        icon.classList.toggle('ring-covered', covered);
      });
      requestAnimationFrame(loop);
    }
    const inSel = (el) => el && el.closest ? el.closest(targ) : null;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!shown) {
        shown = true;
        rx = mx; ry = my;
        dot.classList.remove('removed');
        ring.classList.remove('removed');
      }
      if (!running) {
        running = true;
        requestAnimationFrame(loop);
      }
    });
    document.addEventListener('mouseover', (e) => {
      if (inSel(e.target)) { hovering = true; ringScale = 1.55; document.body.classList.add('cur-hover'); }
    });
    document.addEventListener('mouseout', (e) => {
      if (inSel(e.target) && (!e.relatedTarget || !inSel(e.relatedTarget))) {
        hovering = false;
        ringScale = 1;
        document.body.classList.remove('cur-hover');
      }
    });
    window.addEventListener('mousedown', () => { ringScale = 0.82; });
    window.addEventListener('mouseup', () => { ringScale = hovering ? 1.55 : 1; });
    const hideCursor = () => { dot.classList.add('removed'); ring.classList.add('removed'); helpIcons.forEach(icon => icon.classList.remove('ring-covered')); };
    const showCursor = () => { dot.classList.remove('removed'); ring.classList.remove('removed'); };
    document.addEventListener('mouseleave', hideCursor);
    window.addEventListener('blur', hideCursor);
    document.addEventListener('mouseenter', showCursor);
    window.addEventListener('focus', showCursor);
  }
  initCursor();
}

let githubStatsRetryDelay = 60_000;
async function initGithubStats() {
  const reposEl = document.getElementById('gh-repos');
  const starsEl = document.getElementById('gh-stars');
  const repoEls = Array.from(document.querySelectorAll('.gh-repos-value'));
  const starEls = Array.from(document.querySelectorAll('.gh-stars-value'));
  if (!repoEls.length || !starEls.length) return;

  const cacheKey = 'my-cv:github-stats:v1';
  const cacheLifetime = 12 * 60 * 60 * 1000;
  const paintRepos = value => {
    repoEls.forEach(el => {
      el.textContent = String(value);
      el.classList.remove('gh-stat-loading');
      el.classList.add('gh-stat-loaded');
      el.removeAttribute('aria-label');
      delete el.dataset.state;
    });
  };
  const paintStars = value => {
    starEls.forEach(el => {
      el.textContent = String(value);
      el.classList.remove('gh-stat-loading');
      el.classList.add('gh-stat-loaded');
      el.removeAttribute('aria-label');
      delete el.dataset.state;
    });
  };
  // Prefer the periodically generated shared result, including on first visits.
  try {
    const response = await fetch('assets/github-stats.json', { cache: 'no-cache' });
    if (response.ok) {
      const stats = await response.json();
      if (Number.isFinite(stats.stars) && Number.isFinite(stats.repos)) {
        paintStars(stats.stars);
        paintRepos(stats.repos);
        window.setTimeout(initGithubStats, 2 * 60 * 60 * 1000);
        return;
      }
    }
  } catch (_) { /* Fall back to the existing browser-side calculation. */ }
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
    if (cached && Number.isFinite(cached.stars) && Number.isFinite(cached.repos)) {
      paintRepos(cached.repos);
      paintStars(cached.stars);
      const cacheAge = Date.now() - cached.updatedAt;
      if (Number.isFinite(cached.updatedAt) && cacheAge >= 0 && cacheAge < cacheLifetime) {
        window.setTimeout(initGithubStats, Math.max(60_000, cacheLifetime - cacheAge));
        return;
      }
    }
  } catch (_) { /* Continue with the live request when storage is unavailable. */ }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);
  const api = 'https://api.github.com';
  const headers = { Accept: 'application/vnd.github+json' };
  const requestJson = async (url) => {
    const response = await fetch(url, { headers, signal: controller.signal });
    if (!response.ok) {
      const error = new Error('GitHub API request failed: ' + response.status);
      error.status = response.status;
      const retryAfter = Number(response.headers.get('Retry-After'));
      const rateLimitReset = Number(response.headers.get('X-RateLimit-Reset'));
      error.retryDelay = retryAfter > 0
        ? retryAfter * 1000
        : rateLimitReset > Date.now() / 1000
          ? (rateLimitReset * 1000) - Date.now() + 2000
          : undefined;
      throw error;
    }
    if (response.status === 204) return [];
    return response.json();
  };

  try {
    const ownedRepos = [];
    for (let page = 1; page <= 10; page += 1) {
      const pageRepos = await requestJson(api + '/users/Koloyaaa/repos?type=owner&per_page=100&sort=updated&page=' + page);
      if (!Array.isArray(pageRepos)) throw new Error('Unexpected repository response');
      ownedRepos.push(...pageRepos);
      if (pageRepos.length < 100) break;
    }

    const personalRepos = ownedRepos.filter(repo => !repo.fork);
    paintRepos(personalRepos.length);
    let stars = personalRepos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
    // Public search and recent events cannot guarantee a complete repository list.
    // Show a lower bound while contributors are verified and when discovery is incomplete.
    const showStars = () => {
      paintStars(stars);
    };
    showStars();
    const owned = new Set(ownedRepos.map(repo => repo.full_name.toLowerCase()));
    const candidates = new Map();
    const addCandidate = repo => {
      const name = repo && (repo.full_name || repo.name);
      if (name && name.includes('/') && !owned.has(name.toLowerCase())) candidates.set(name.toLowerCase(), repo);
    };
    try {
      for (let page = 1; page <= 10; page++) {
        const result = await requestJson(api + '/search/commits?q=author:Koloyaaa&per_page=100&page=' + page);
        if (!Array.isArray(result.items)) break;
        result.items.forEach(item => addCandidate(item.repository));
        if (result.items.length < 100 || page * 100 >= result.total_count) break;
      }
    } catch (_) { /* Keep the confirmed subtotal if search is unavailable. */ }
    try {
      const events = await requestJson(api + '/users/Koloyaaa/events/public?per_page=100');
      if (Array.isArray(events)) events.forEach(event => {
        const pushed = event.type === 'PushEvent';
        const mergedPullRequest = event.type === 'PullRequestEvent' && event.payload &&
          event.payload.action === 'closed' && event.payload.pull_request && event.payload.pull_request.merged;
        if (pushed || mergedPullRequest) addCandidate(event.repo);
      });
    } catch (_) { /* Search results can still be verified. */ }
    const queue = Array.from(candidates.values());
    async function verifyCandidate() {
      while (queue.length && !controller.signal.aborted) {
        const candidate = queue.shift();
        const name = candidate.full_name || candidate.name;
        try {
          let confirmed = false;
          for (let page = 1; ; page++) {
            const contributors = await requestJson(api + '/repos/' + name + '/contributors?per_page=100&page=' + page);
            if (!Array.isArray(contributors)) break;
            if (contributors.some(user => user.login && user.login.toLowerCase() === 'koloyaaa')) { confirmed = true; break; }
            if (contributors.length < 100) break;
          }
          if (!confirmed) continue;
          const repo = Number.isFinite(candidate.stargazers_count)
            ? candidate
            : await requestJson(api + '/repos/' + name);
          if (Number.isFinite(repo.stargazers_count)) { stars += repo.stargazers_count; showStars(); }
        } catch (_) { /* Unverified or unavailable repositories are never counted. */ }
      }
    }
    await Promise.all(Array.from({ length: Math.min(4, queue.length) }, verifyCandidate));
    try {
      localStorage.setItem(cacheKey, JSON.stringify({ stars, repos: personalRepos.length, updatedAt: Date.now() }));
    } catch (_) { /* Keep the live result even when storage is unavailable. */ }
    githubStatsRetryDelay = 60_000;
  } catch (error) {
    // Keep the loader visible and retry later if GitHub is temporarily unavailable.
    starsEl.dataset.state = 'retrying';
    repoEls.forEach(el => { el.dataset.state = 'retrying'; });
    const retryDelay = error.retryDelay || githubStatsRetryDelay;
    window.setTimeout(initGithubStats, retryDelay);
    githubStatsRetryDelay = Math.min(Math.max(githubStatsRetryDelay * 2, retryDelay), 15 * 60_000);
  } finally {
    clearTimeout(timeout);
  }
}
initGithubStats();
