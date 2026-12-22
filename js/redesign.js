(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const savedTheme = root.dataset.theme === 'dark' ? 'dark' : 'light';
  themeButton?.setAttribute('aria-pressed', String(savedTheme === 'dark'));
  themeButton?.setAttribute('aria-label', savedTheme === 'dark' ? '切换浅色模式' : '切换深色模式');

  themeButton?.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nextTheme;
    themeButton.setAttribute('aria-pressed', String(nextTheme === 'dark'));
    themeButton.setAttribute('aria-label', nextTheme === 'dark' ? '切换浅色模式' : '切换深色模式');
    try { localStorage.setItem('leo-theme', nextTheme); } catch (error) { /* Storage may be disabled. */ }
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
  } else {
    document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
  }

  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const original = button.textContent;
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = '已复制';
        window.setTimeout(() => { button.textContent = original; }, 1600);
      } catch (error) {
        window.location.href = 'mailto:' + button.dataset.copy;
      }
    });
  });

  const navLinks = [...document.querySelectorAll('.main-nav a')];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle('active', link.hash === '#' + entry.target.id));
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach((section) => navObserver.observe(section));
  }

  const projectRecords = {
    ml: {
      category: '01 / MACHINE LEARNING',
      status: 'RESEARCH PRACTICE',
      title: '核反应堆燃料破损检测',
      summary: '围绕燃料破损识别问题，使用经典机器学习算法完成数据处理与分类实验，并逐步完善分析机制与可视化界面。',
      role: '使用 Python 完成数据处理与实验；参与算法实现、实验验证、结果整理，并继续完善 GUI 与数据分析流程。',
      context: '在巴黎卓越工程师学院龚禾林老师指导下，探索核反应堆燃料破损情况的分类判断。',
      steps: ['整理数据', '训练模型', '验证结果', '可视化'],
      tags: ['Python', 'KNN', '随机森林', '数据分析', 'GUI'],
      mark: 'ML / 001'
    },
    vr: {
      category: '02 / IMMERSIVE EXPERIENCE',
      status: 'TEAM BUILD / VR EXHIBIT',
      title: '留法勤工俭学运动 3D VR 展馆',
      summary: '与团队合作制作主题展馆，使用 Unity 参与场景与内容搭建，结合 3D 建模工具呈现历史主题。',
      role: '使用 Unity 参与 3D VR 展馆开发，结合 3D 建模工具进行场景与内容搭建，与团队成员协作推进项目。',
      context: '在上海交通大学巴黎卓越工程师学院党建研究会实践部，与部员共同制作展馆。',
      steps: ['梳理主题', '搭建场景', '制作内容', 'VR 展示'],
      tags: ['Unity', '3D 引擎', 'VR', 'MagicaVoxel', '团队协作'],
      mark: 'VR / 002'
    }
  };
  const panel = document.getElementById('project-panel');
  function selectProject(id) {
    const record = projectRecords[id];
    if (!record || !panel) return;
    document.querySelectorAll('[data-project-select]').forEach((button) => {
      const active = button.dataset.projectSelect === id;
      button.classList.toggle('is-active', active);
      if (button.matches('[role="tab"]')) button.setAttribute('aria-selected', String(active));
      if (button.matches('.map-node')) button.setAttribute('aria-pressed', String(active));
    });
    const choice = document.getElementById('choice-' + id);
    panel.setAttribute('aria-labelledby', choice ? choice.id : 'choice-ml');
    document.getElementById('file-category').textContent = record.category;
    document.getElementById('file-status').textContent = record.status;
    document.getElementById('file-title').textContent = record.title;
    document.getElementById('file-summary').textContent = record.summary;
    document.getElementById('file-role').textContent = record.role;
    document.getElementById('file-context').textContent = record.context;
    document.getElementById('file-mark').textContent = record.mark;
    document.getElementById('process-map').innerHTML = record.steps.map((step, index) =>
      (index ? '<i aria-hidden="true">→</i>' : '') + '<div class="process-step"><span>' + String(index + 1).padStart(2, '0') + '</span><b>' + step + '</b></div>'
    ).join('');
    document.getElementById('file-tags').innerHTML = record.tags.map((tag) => '<span>' + tag + '</span>').join('');
  }
  document.querySelectorAll('[data-project-select]').forEach((button) => {
    button.addEventListener('click', () => {
      selectProject(button.dataset.projectSelect);
      if (button.classList.contains('map-node')) {
        document.getElementById('projects').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    });
  });
  document.querySelectorAll('.project-choice').forEach((tab, index, tabs) => {
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
      event.preventDefault();
      const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      selectProject(next.dataset.projectSelect);
    });
  });
  selectProject('ml');

  async function loadGithubStats() {
    const reposEl = document.getElementById('gh-repos');
    const contributedEl = document.getElementById('gh-contrib-repos');
    const starsEl = document.getElementById('gh-stars');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    const api = 'https://api.github.com';
    const request = async (url) => {
      const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' }, signal: controller.signal });
      if (!response.ok) throw new Error('GitHub API request failed');
      return response.json();
    };
    const keyFor = (repo) => repo && (repo.id != null ? String(repo.id) : repo.full_name || repo.name);

    try {
      const ownedRepos = [];
      for (let page = 1; page <= 10; page += 1) {
        const items = await request(`${api}/users/Koloyaaa/repos?type=owner&per_page=100&sort=updated&page=${page}`);
        if (!Array.isArray(items)) throw new Error('Unexpected GitHub response');
        ownedRepos.push(...items);
        if (items.length < 100) break;
      }

      const owned = new Map(ownedRepos.map((repo) => [keyFor(repo), repo]));
      const contributions = new Map();
      reposEl.textContent = String(owned.size);
      starsEl.textContent = String(ownedRepos.reduce((total, repo) => total + (repo.stargazers_count || 0), 0));

      try {
        let page = 1;
        let count = 0;
        while (page <= 10 && count < 1000) {
          const result = await request(`${api}/search/commits?q=author:Koloyaaa&per_page=100&page=${page}`);
          if (!Array.isArray(result.items) || !result.items.length) break;
          result.items.forEach((item) => {
            const repo = item.repository;
            const key = keyFor(repo);
            if (key && !owned.has(key)) contributions.set(key, repo);
          });
          count += result.items.length;
          if (count >= result.total_count || result.items.length < 100) break;
          page += 1;
        }
      } catch (error) { /* Recent public events remain a useful fallback. */ }

      try {
        const events = await request(`${api}/users/Koloyaaa/events/public?per_page=100`);
        if (Array.isArray(events)) events.forEach((event) => {
          if (!['PushEvent', 'PullRequestEvent', 'PullRequestReviewEvent', 'IssuesEvent', 'IssueCommentEvent', 'CreateEvent'].includes(event.type)) return;
          const repo = event.repo;
          const key = keyFor(repo);
          if (key && !owned.has(key) && !contributions.has(key)) contributions.set(key, repo);
        });
      } catch (error) { /* Keep any repositories found through commit search. */ }

      const missingDetails = [...contributions.entries()].filter(([, repo]) => !Number.isFinite(repo.stargazers_count) && repo.url).slice(0, 30);
      await Promise.allSettled(missingDetails.map(async ([key, repo]) => contributions.set(key, await request(repo.url))));
      contributedEl.textContent = String(contributions.size);
      starsEl.textContent = String([...owned.values(), ...contributions.values()].reduce((total, repo) => total + (repo.stargazers_count || 0), 0));
    } catch (error) {
      // Leave placeholders or the owned-repository values visible if GitHub is unavailable.
    } finally {
      window.clearTimeout(timeout);
    }
  }

  loadGithubStats();
})();
