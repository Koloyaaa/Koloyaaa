(() => {
  const list = document.querySelector('.project-tabs');
  const panel = document.getElementById('project-panel');
  if (!list || !panel) return;
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const cards = [...panel.querySelectorAll('[data-project-category]')];
  const empty = panel.querySelector('.project-empty');
  const repoList = document.createElement('div');
  repoList.className = 'repo-list';
  repoList.hidden = true;
  panel.append(repoList);
  let activeCategory = 'research';
  let repositoryStats = {};
  fetch('assets/github-repositories.json').then(response => response.ok ? response.json() : {}).then(data => {
    repositoryStats = data;
    if (activeCategory === 'opensource' || activeCategory === 'games') loadRepos(activeCategory);
  }).catch(() => {});
  const { demos, extraDemos } = window.projectMedia;
  function renderRepos(projects) {
    repoList.replaceChildren();
    projects.forEach(snapshot => {
      const latestStats = repositoryStats[snapshot.name] || {};
      const repo = { ...snapshot, stars: latestStats.stars ?? snapshot.stars, forks: latestStats.forks ?? snapshot.forks };
      if (!repo.name || !Number.isFinite(repo.stars) || repo.stars < 30 || !['Author', 'Contributor'].includes(repo.role)) return;
      const chinese = document.documentElement.lang.startsWith('zh');
      const card = document.createElement('article'); card.className = 'p-card repo-card visible';
      card.id = 'project-' + repo.name.toLowerCase().replace('/', '-');
      const body = document.createElement('div'); body.className = 'p-body';
      const header = document.createElement('div'); header.className = 'repo-header';
      const identity = document.createElement('div'); identity.className = 'repo-identity';
      const titleRow = document.createElement('div'); titleRow.className = 'repo-title-row';
      const title = document.createElement('h3'); title.className = 'p-title';
      title.textContent = repo.name.split('/').pop();
      const link = document.createElement('a'); link.className = 'repo-path'; link.href = 'https://github.com/' + repo.name; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = repo.name;
      const info = document.createElement('div'); info.className = 'p-stack repo-info';
      const stats = document.createElement('div'); stats.className = 'p-stack repo-stats';
      const language = document.documentElement.lang;
      const role = chinese ? { Author: '作者', Contributor: '贡献者' }[repo.role] : repo.role;
      const license = (chinese ? repo.license : repo.licenseEn || repo.license) || (chinese ? '协议未识别' : 'License not identified');
      [[role, 'role'], [license, 'license'], ['★ ' + repo.stars.toLocaleString(language), 'stars'], [repo.forks.toLocaleString(language), 'forks']].forEach(([value, kind]) => {
        const chip = document.createElement('span'); chip.className = 'chip repo-stat repo-stat--' + kind;
        if (kind === 'forks') {
          chip.setAttribute('aria-label', (chinese ? '派生数：' : 'Forks: ') + value);
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svg.setAttribute('viewBox', '0 0 16 16'); svg.setAttribute('aria-hidden', 'true'); svg.classList.add('repo-fork-icon');
          const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('fill', 'currentColor'); path.setAttribute('d', 'M5 3.25a1.75 1.75 0 1 0-2.5 1.58v2.42A2.75 2.75 0 0 0 5.25 10H7.25v1.17a1.75 1.75 0 1 0 1.5 0V10h2a2.75 2.75 0 0 0 2.75-2.75V4.83a1.75 1.75 0 1 0-1.5 0v2.42a1.25 1.25 0 0 1-1.25 1.25h-5A1.25 1.25 0 0 1 4.5 7.25V4.83A1.75 1.75 0 0 0 5 3.25ZM3.25 2.5a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm9.5 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5ZM8 12.5a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z');
          svg.append(path); chip.append(svg);
        }
        chip.append(document.createTextNode(value)); (kind === 'role' || kind === 'license' ? info : stats).append(chip);
      });
      titleRow.append(title, info); identity.append(titleRow, link);
      header.append(identity, stats); body.append(header);
      const fields = document.createElement('div'); fields.className = 'p-fields';
      [[chinese ? '项目概述' : 'Overview', chinese ? repo.overviewZh : repo.overviewEn], [chinese ? '我的工作' : 'My contribution', chinese ? repo.workZh : repo.workEn]].forEach(([label, value], index) => {
        const row = document.createElement('div'); row.className = 'p-field';
        const heading = document.createElement('span'); heading.className = 'p-label'; heading.textContent = label;
        const text = document.createElement(index === 1 && repo.pullRequests?.length ? 'div' : 'p'); text.className = 'p-text';
        if (index === 1 && repo.pullRequests?.length) {
          const contributions = document.createElement('ul'); contributions.className = 'repo-contributions';
          repo.pullRequests.forEach(snapshotPr => {
            const pr = { ...snapshotPr, ...latestStats.pullRequests?.[snapshotPr.number] };
            const item = document.createElement('li'); item.className = 'repo-contribution';
            const reference = document.createElement('a'); reference.className = 'repo-pr-link'; reference.href = 'https://github.com/' + repo.name + '/pull/' + pr.number; reference.target = '_blank'; reference.rel = 'noopener noreferrer'; reference.textContent = 'PR #' + pr.number;
            if (pr.status === 'draft') reference.textContent += chinese ? '（草稿）' : ' (draft)';
            const description = document.createElement('span'); description.className = 'repo-pr-description'; description.textContent = chinese ? pr.zh : pr.en;
            const changes = document.createElement('span'); changes.className = 'repo-pr-changes';
            const added = document.createElement('span'); added.className = 'repo-pr-added'; added.textContent = '+' + pr.additions.toLocaleString();
            const removed = document.createElement('span'); removed.className = 'repo-pr-removed'; removed.textContent = '−' + pr.deletions.toLocaleString();
            changes.append(added, document.createTextNode(' / '), removed);
            const meta = document.createElement('div'); meta.className = 'repo-pr-meta'; meta.append(reference, changes);
            item.append(meta, description); contributions.append(item);
          });
          text.append(contributions);
        } else {
          text.textContent = value || '';
        }
        row.append(heading, text); fields.append(row);
      });
      const knowledgeText = REPO_KNOWLEDGE[repo.name];
      if (knowledgeText) {
        const row = document.createElement('div'); row.className = 'p-field';
        const heading = document.createElement('span'); heading.className = 'p-label'; heading.textContent = chinese ? '知识应用' : 'Knowledge applied';
        const text = document.createElement('p'); text.className = 'p-text'; text.textContent = knowledgeText[chinese ? 0 : 1];
        row.append(heading, text); fields.append(row);
      }
      body.append(fields);
      const demo = demos[repo.name];
      if (demo) {
        const slides = [demo, ...(extraDemos[repo.name] || [])];
        const figure = document.createElement('figure'); figure.className = 'repo-demo';
        const stage = document.createElement('div'); stage.className = 'repo-demo-stage';
        const imageLink = document.createElement('a'); imageLink.target = '_blank'; imageLink.rel = 'noopener noreferrer';
        const image = document.createElement('img'); image.loading = 'lazy'; image.decoding = 'async';
        imageLink.append(image); stage.append(imageLink); figure.append(stage);
        let current = 0;
        let requested = 0;
        let requestId = 0;
        const dots = [];
        function updateIndicators() {
          dots.forEach((dot, i) => { dot.classList.toggle('is-active', i === current); dot.setAttribute('aria-current', String(i === current)); });
        }
        async function show(index, direction = 0) {
          const target = (index % slides.length + slides.length) % slides.length;
          requested = target;
          const id = ++requestId;
          if (target === current) return;
          // Keep the displayed image in place until the next one is fully ready.
          const cachedImage = window.projectMedia.images.get(slides[target][0]);
          const nextImage = cachedImage || new Image();
          nextImage.decoding = 'async';
          nextImage.alt = slides[target][chinese ? 1 : 2];
          try {
            if (!cachedImage) {
              await new Promise((resolve, reject) => {
                nextImage.onload = resolve;
                nextImage.onerror = reject;
                nextImage.src = slides[target][0];
              });
            }
            if (nextImage.decode) await nextImage.decode().catch(() => {});
          } catch {
            if (id === requestId) requested = current;
            return;
          }
          if (id !== requestId) return;
          const shift = direction || (target > current ? 1 : -1);
          imageLink.replaceChildren(nextImage);
          imageLink.href = slides[target][0];
          current = target;
          updateIndicators();
          if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && nextImage.animate) {
            nextImage.animate([{ opacity: .55, transform: 'translateX(' + (shift < 0 ? '-8px' : '8px') + ')' }, { opacity: 1, transform: 'translateX(0)' }], { duration: 260, easing: 'ease-out' });
          }
        }
        image.addEventListener('error', () => { if (slides.length === 1) figure.hidden = true; });
        if (slides.length > 1) {
          [-1, 1].forEach(step => {
            const button = document.createElement('button'); button.type = 'button'; button.className = 'repo-demo-arrow ' + (step < 0 ? 'is-prev' : 'is-next');
            const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); icon.setAttribute('viewBox', '0 0 24 24'); icon.setAttribute('aria-hidden', 'true'); icon.classList.add('repo-demo-arrow-icon');
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path'); path.setAttribute('d', step < 0 ? 'M15 5 8 12l7 7' : 'M9 5l7 7-7 7'); path.setAttribute('fill', 'none'); path.setAttribute('stroke', 'currentColor'); path.setAttribute('stroke-width', '2.5'); path.setAttribute('stroke-linecap', 'round'); path.setAttribute('stroke-linejoin', 'round'); icon.append(path); button.append(icon);
            button.setAttribute('aria-label', step < 0 ? (chinese ? '上一张图片' : 'Previous image') : (chinese ? '下一张图片' : 'Next image'));
            button.addEventListener('click', () => show(requested + step, step)); stage.append(button);
          });
          const pagination = document.createElement('div'); pagination.className = 'repo-demo-dots'; pagination.setAttribute('role', 'group'); pagination.setAttribute('aria-label', chinese ? '选择图片' : 'Choose image');
          slides.forEach((slide, i) => {
            const dot = document.createElement('button'); dot.type = 'button'; dot.className = 'repo-demo-dot'; dot.setAttribute('aria-label', (chinese ? '第 ' + (i + 1) + ' 张图片' : 'Image ' + (i + 1))); dot.addEventListener('click', () => show(i)); dots.push(dot); pagination.append(dot);
          });
          figure.append(pagination);
        }
        image.src = slides[0][0]; image.alt = slides[0][chinese ? 1 : 2]; imageLink.href = slides[0][0];
        updateIndicators(); body.append(figure);
      }
      const knowledge = document.createElement('div'); knowledge.className = 'p-stack repo-knowledge';
      (chinese ? repo.tags : repo.tagsEn).forEach(value => {
        const chip = document.createElement('span'); chip.className = 'chip'; chip.textContent = value; knowledge.append(chip);
      });
      body.append(knowledge);
      card.append(body);
      repoList.append(card);
    });
  }
  function loadRepos(category) {
    renderRepos(OPEN_SOURCE_PROJECTS.filter(repo => (repo.category || 'opensource') === category));
  }
  function activate(tab, focus = false) {
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    let count = 0;
    cards.forEach(card => {
      card.hidden = card.dataset.projectCategory !== tab.dataset.category;
      if (!card.hidden) { count++; card.classList.add('visible'); }
    });
    activeCategory = tab.dataset.category;
    const hasRepoCards = activeCategory === 'opensource' || activeCategory === 'games';
    repoList.hidden = !hasRepoCards;
    if (hasRepoCards) loadRepos(activeCategory);
    empty.hidden = count > 0 || (hasRepoCards && repoList.children.length > 0);
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      activate(tabs[next], true);
    });
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-project-tab]');
    if (!link) return;
    const tab = tabs.find(item => item.dataset.category === link.dataset.projectTab);
    if (tab) activate(tab);
  });
  document.addEventListener('languagechange', () => { if (activeCategory === 'opensource' || activeCategory === 'games') loadRepos(activeCategory); });
  const initialTarget = location.hash.slice(1);
  const initialRepo = OPEN_SOURCE_PROJECTS.find(repo => 'project-' + repo.name.toLowerCase().replace('/', '-') === initialTarget);
  const initialCategory = initialRepo ? (initialRepo.category || 'opensource') :
    cards.find(card => card.id === initialTarget)?.dataset.projectCategory;
  activate(tabs.find(tab => tab.dataset.category === initialCategory) || tabs[0]);
  if (initialCategory) requestAnimationFrame(() => document.getElementById(initialTarget)?.scrollIntoView());
})();
