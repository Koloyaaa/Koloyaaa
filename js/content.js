document.addEventListener('contextmenu', e => e.preventDefault());

const USER_DATA = {
  name: "Léo WEE",
  avatar: "https://github.com/Koloyaaa.png",
  tagline: "上海交通大学 · 2025级本科 · 信息工程方向",
  taglineEn: ["Shanghai Jiao Tong University", "Information Engineering (Class of 2025)"],
  languagesEn: ["English CET-4", "French DELF B2+"],
  tags: ["请输入文本"],
  email: "leowee2007@outlook.com",
  github: "https://github.com/Koloyaaa",
  githubId: "Koloyaaa",
  about: `<div data-language-content="zh"><p>男，汉族，2007年2月生，福建厦门人。现就读于上海交通大学，大二，信息工程专业，辅修法语，本硕连读。</p><p><a href="#edu">2025-2026学年专业排名第11</a>。含人工智能课程在内的<strong>5</strong>门核心课程满绩点，另有<strong>5</strong>门课程接近满绩点。</p><p><a href="#honors" data-honor-tab="achievements">2026年上海交通大学三好学生</a>，获<a href="#honors" data-honor-tab="scholarship">上海交通大学本科生优秀奖学金</a>。<a href="#experience">巴黎卓越工程师学院科创中心成员</a>。<a href="#experience">担任实践部部长</a>、<a href="#honors" data-honor-tab="achievements">优秀干事</a>，积极参与将信息技术落地、服务学院建设发展的各项开发任务。<a href="#honors" data-honor-tab="innovation">上海交通大学本科生研究计划国家级科研项目组成员</a>。<a href="#honors" data-honor-tab="competition">在多项理工类竞赛中获奖</a>，并在<a href="#projects" data-project-tab="opensource">GitHub</a>上积极参与开源协作。</p><p>目前对AIGC、AI Agent等AI前沿应用有较浓厚兴趣，未来希望进入相关方向行业工作。</p></div><div data-language-content="en" hidden><p>Male, born in February 2007 in Xiamen, Fujian. I am a second-year student at Shanghai Jiao Tong University and am pursuing a combined bachelor's and master's program in Information Engineering, with a minor in French. </p><p><a href="#edu">I ranked 11th in my major in the 2025-2026 academic year</a>. I earned full grade points in <strong>5</strong> core courses, including artificial intelligence, and near-full grade points in another <strong>5</strong> courses.</p><p>In 2026, I was named an <a href="#honors" data-honor-tab="achievements">Outstanding Student of SJTU</a> and received the <a href="#honors" data-honor-tab="scholarship">SJTU Undergraduate Excellence Scholarship</a>. <a href="#experience">I am a member of the Innovation Center at the Paris Elite Institute of Technology</a>. <a href="#experience">I serve as <a href="#experience">Head of the Practice Department</a> and was recognized as an <a href="#honors" data-honor-tab="achievements">Outstanding Officer</a></a>, developing technology to support the institute. I am also <a href="#honors" data-honor-tab="innovation">a member of a national-level research team under the SJTU Undergraduate Research Program</a>. <a href="#honors" data-honor-tab="competition">I have won awards in several science and engineering competitions</a> and actively contribute to open-source projects on <a href="#projects" data-project-tab="opensource">GitHub</a>.</p><p>I am especially interested in emerging AI applications such as AIGC and AI agents, and hope to build a career in this field.</p></div>`,
  honors: [
    { title: "2026年上海交通大学三好学生（<3%）", titleEn: "2026 SJTU Merit Student (<3%)" },
    { title: "“青马工程”优秀学员", titleEn: "Outstanding participant, Qingma Project" },
    { title: "连续2年作为学生代表出席学院学生代表大会", titleEn: "Attended the school’s student congress as a representative for two consecutive years" },
    { title: "实践部优秀干事", titleEn: "Outstanding Officer, Practice Department" },
  ],
  projects: [
    {
      category: 'research',
      title: "基于简单机器学习的核反应堆燃料破损检测方案",
      overview: "在巴黎卓越工程师学院龚禾林老师指导下，围绕核反应堆燃料破损检测问题，使用 KNN、随机森林等经典机器学习算法进行分类判断。",
      work: "使用 Python 完成数据处理与实验，采用 KNN、随机森林等算法对核反应堆破损状况进行分类；大一下进一步完善核反应数据分析机制，并实现 GUI 与可视化。",
      duty: "参与核心算法实现、实验验证、结果整理与文章撰写。",
      knowledge: "锻炼了 Python 编程、机器学习基础、数据分析与可视化能力，也提升了学术写作与项目复盘能力。",
      knowledgeLink: "https://github.com/Koloyaaa/Universal-KNN",
      tech: ["Python", "KNN", "随机森林", "数据分析", "GUI", "可视化"]
    },
    {
      category: 'campus',
      title: "留法勤工俭学运动 3D VR 展馆",
      overview: "在上海交通大学巴黎卓越工程师学院党建研究会实践部，与部员合作制作关于留法勤工俭学运动的 Unity 3D VR 展馆。",
      work: "使用 Unity 参与 3D VR 展馆开发，结合 3D 建模工具进行场景与内容搭建，与团队成员协作推进项目。",
      duty: "作为实践部部长和成员参与项目开发与协作。",
      knowledge: "了解了 Unity 与 3D 引擎的基本使用，积累了 VR 项目、3D 建模与团队协作经验。",
      tech: ["Unity", "3D 引擎", "VR", "MagicaVoxel", "团队协作"]
    },
    {
      category: 'games',
      title: '怪物快递',
      status: '闭源，未上架',
      overview: '一款以怪物与货物协同配送为主题的 3D 物流解谜游戏。玩家在咕噜港规划传送带、怪物岗位与货物发车顺序，将物资送达目的地并让怪物安全回收。游戏按四个章节展开，共创作品获得<a href="#honors" data-honor-tab="competition"><strong>上海交大×网易雷火游戏设计比赛第三名（铜奖）</strong></a>。',
      work: '与团队共同参与游戏设计与 Unity 开发，围绕关卡剧情与对话、配送货物表现、选关和关卡界面、场景转场及游戏体验进行制作与完善。',
      knowledge: '在游戏项目中运用 Unity、C#、交互设计与关卡规划知识，结合 3D 场景、剧情和界面开展团队协作与调试。',
      tech: ['Unity', 'C#', '3D 场景', '关卡设计', 'UI', '团队协作']
    }
  ],
  nav: [
    { label: "个人简介", href: "#about" },
    { label: "发展意向", href: "#intent" },
    { label: "项目经历", href: "#projects" },
    { label: "技术能力", href: "#skills" },
    { label: "教育背景", href: "#edu" },
    { label: "荣誉成果", href: "#honors" },
    { label: "胜任力", href: "#experience" }
  ],
  footer: { copyright: "© 2026 Léo WEE", slogan: "Built with care" }
};

const GH_SVG = '<svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';

const $ = (id) => document.getElementById(id);

function renderHero() {
  const nameParts = USER_DATA.name.split(' / ');
  const mainName = nameParts[0] || '';
  const aliasName = nameParts[1] || '';
  $("hero").innerHTML =
    '<div class="hero-row">' +
      '<img class="avatar hero-in" style="animation-delay:0s" alt="" aria-hidden="true" loading="lazy" referrerpolicy="no-referrer" src="' + USER_DATA.avatar + '" onerror="this.onerror=function(){this.style.display=\'none\'};this.src=\'https://github.com/Koloyaaa.png\'">' +
      '<div class="hero-name-block hero-in" style="animation-delay:.08s">' +
        '<h1 class="hero-name">' + Array.from(mainName).map((c, i) => '<span class="char" style="animation-delay:' + (i * 0.03) + 's">' + (c === ' ' ? '\u00A0' : c) + '</span>').join('') + '</h1>' +
        (aliasName ? '<p class="hero-alias hero-in" style="animation-delay:.12s">' + aliasName + '</p>' : '') +
      '</div>' +
    '</div>' +
    '<p class="hero-tagline hero-in" style="animation-delay:.1s"><span class="i18n-line" data-language-content="zh">' + USER_DATA.tagline + '</span><span class="i18n-line" data-language-content="en" hidden>' + USER_DATA.taglineEn.join('<br>') + '</span></p>' +
    '<div class="hero-actions hero-in" style="animation-delay:.3s">' +
      '<a class="btn btn-solid magnetic" href="#projects">查看项目</a>' +
      '<a class="btn btn-ghost magnetic" href="mailto:' + USER_DATA.email + '">联系我</a>' +
    '</div>' +
    '<div class="hero-meta hero-in" style="animation-delay:.4s">' +
      '<div class="hm-row"><span class="hm-label">语言能力</span><span class="hm-value"><span class="i18n-line" data-language-content="zh">英语 CET-4 · 法语 DELF B2+</span><span class="i18n-line" data-language-content="en" hidden>' + USER_DATA.languagesEn.join(' · ') + '</span></span></div>' +
    '</div>';
  const profile = document.querySelector('.cover-card').cloneNode(true);
  profile.classList.add('sidebar-profile');
  profile.querySelector('.cover-affiliation[data-language-content="zh"]').innerHTML = '上海交通大学<br>2025级本科 · 信息工程专业';
  profile.querySelectorAll('.cover-contact').forEach(contact => contact.remove());
  profile.querySelector('.cover-rankings')?.remove();
  profile.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
  profile.querySelectorAll('.cover-stat-help').forEach((help, index) => {
    const tooltip = help.querySelector('[role="tooltip"]');
    if (tooltip) {
      tooltip.id = 'sidebar-stat-help-' + index;
      help.setAttribute('aria-describedby', tooltip.id);
    }
  });
  $("hero").replaceChildren(profile);
  $("side-nav").innerHTML = USER_DATA.nav
    .map((n, i) => '<a class="hero-in" style="animation-delay:' + (0.4 + i * 0.1) + 's" href="' + n.href + '"><small class="nav-index">' + String(i + 1).padStart(2, '0') + '</small><span>' + n.label + '</span></a>')
    .join('');
}

function renderAbout() {
  $("about-copy").innerHTML = USER_DATA.about;
}

function renderHonors() {
  const escapeTitle = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  $("timeline").innerHTML = USER_DATA.honors
    .map(h =>
      '<li class="tl-item">' +
        '<div class="tl-title"><span data-language-content="zh">' + escapeTitle(h.title) + '</span>' +
        '<span data-language-content="en" hidden>' + escapeTitle(h.titleEn) + '</span></div>' +
      '</li>'
    ).join('');
}

function renderProjects() {
  $("projects-list").innerHTML = USER_DATA.projects
    .map((p, pi) =>
      '<article id="project-' + p.category + '" data-project-category="' + p.category + '" class="p-card reveal ' + (pi % 2 === 0 ? 'card-l' : 'card-r') + '">' +
        '<div class="p-body">' +
          '<h3 class="p-title">' + p.title + '</h3>' +
          (p.status ? '<p class="project-status">' + p.status + '</p>' : '') +
          '<div class="p-fields">' +
            '<div class="p-field"><span class="p-label">项目概述</span><p class="p-text">' + p.overview + '</p></div>' +
            '<div class="p-field"><span class="p-label">我的具体工作</span><p class="p-text">' + p.work + '</p></div>' +
            (p.duty ? '<div class="p-field"><span class="p-label">个人职责</span><p class="p-text">' + p.duty + '</p></div>' : '') +
            '<div class="p-field"><span class="p-label">知识应用</span><p class="p-text">' + p.knowledge + (p.knowledgeLink ? ' <span data-language-content="zh">将相关 KNN 知识迁移到表格数据分类与回归工具 <a class="project-knowledge-link" href="' + p.knowledgeLink + '" target="_blank" rel="noopener noreferrer">Universal-KNN ↗</a>。</span><span data-language-content="en" hidden>Applied related KNN knowledge to <a class="project-knowledge-link" href="' + p.knowledgeLink + '" target="_blank" rel="noopener noreferrer">Universal-KNN ↗</a>, a tool for tabular classification and regression.</span>' : '') + '</p></div>' +
          '</div>' +
          '<div class="p-stack">' + p.tech.map(t => '<span class="chip">' + t + '</span>').join('') + '</div>' +
        '</div>' +
      '</article>'
    ).join('');
}

function renderFooter() {
  $("footer").innerHTML =
    '<span>' + USER_DATA.footer.copyright + '</span>' +
    '<span class="foot-slogan">' + USER_DATA.footer.slogan + '</span>';
}
