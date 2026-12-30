(() => {
  const translations = {
    '保持好奇，':'Stay curious,', '继续探索。':'keep exploring.',
    '联系我':'Get in touch', '个人资料':'PROFILE', '兴趣':'Interests', '向下滚动，查看详细内容':'Scroll down for more details',
    '个人简介':'About', '发展意向':'Career goals', '教育背景':'Education', '技术能力':'Skills', '项目经历':'Projects', '胜任力':'Competency', '荣誉成果':'Honors', '联系方式':'Contact', '欢迎联系，交流机会与项目':'Get in touch about opportunities or projects',
    '求职方向与工作偏好':'Career goals and workplace preferences', '目标岗位':'Target roles', '发展方向':'Career direction', '期望工作地点':'Preferred work locations', '出差意向':'Business travel', '加班意向':'Overtime',
    '智能体框架 / AIGC 相关岗位':'Roles related to agent frameworks and AIGC', '围绕前述领域持续积累研发与项目实践经验。':'Continue building research and development experience through projects in these fields.',
    '在有明确通知和经由本人同意的情况下，接受中国（含大陆和港澳台）、美国、加拿大、欧洲国家、韩国、日本的任意城市的任意实习地点。':'With clear notice and my consent, open to internship locations in any city in China (including mainland China, Hong Kong, Macau, and Taiwan), the United States, Canada, European countries, South Korea, and Japan.',
    '可接受':'Acceptable',
    '接受有偿加班':'Accept paid overtime',
    '查看项目':'View projects', '语言能力':'Languages', '英语 CET-4 · 法语 DELF B2+':'English CET-4 · French DELF B2+', '邮箱':'Email', '· 个人仓库':'· Personal repositories', '个人仓库':'My repos', '仓库':'Repos', '· 被Star':'· Stars',
    '学习背景与个人兴趣':'Academic background and interests',
    '开源贡献、科研与项目实践':'Open-source contributions, research and projects',
    '开发技能与常用工具':'Development skills and tools',
    '在校学习与语言能力':'Academic studies and languages',
    '竞赛、奖学金与其他荣誉':'Competitions, scholarships and other honors',
    '学生工作与团队协作经历':'Student leadership and teamwork',
    '核心课程':'Relevant coursework', '人工智能基础（A） · 高等数学 · 微积分与应用 · 大学基础物理 · 工程科技导论 · 工程师科技基础':'Fundamentals of Artificial Intelligence (A) · Advanced Mathematics · Calculus and Applications · Fundamentals of University Physics · Introduction to Engineering and Technology · Engineering Science Fundamentals',
    '上海交通大学 · 2025级本科在读（大二）。计划在专业分流时选择信息工程方向。':'Shanghai Jiao Tong University · Class of 2025. I am a second-year undergraduate planning to pursue information engineering.',
    '在校期间担任班级学习委员、宣传委员，并加入党建研究会，参与学生工作与实践活动。获“青马工程”优秀学员，作为学生代表出席学院学生代表大会。':'I have served as class academic and publicity representative. I was recognized as an outstanding participant in the Qingma Project and attended the school’s student congress as a representative.',
    '编程与开发':'Programming & development', '3D 与 VR':'3D & VR', '数据与机器学习':'Data & machine learning', 'AI 与协作工具':'AI & collaboration', '审美和设计能力':'Visual design and aesthetics',
    '使用过 Unity 等 3D 引擎与 MagicaVoxel 等建模软件，参与 Unity 3D VR 展馆项目。':'Used 3D engines including Unity and modeling tools including MagicaVoxel; contributed to a Unity VR exhibition.',
    '了解 KNN、随机森林等经典机器学习算法，参与过数据处理、分类实验与结果可视化。':'Familiar with classical machine learning algorithms such as KNN and random forests; contributed to data processing, classification experiments, and visualization.',
    '了解 Git 与 GitHub 的基本用法，可使用 AI Agent Harness 辅助编程；了解MCP、Skill等工具，并会使用乃至创作；使用过ChatGPT、Claude、DeepSeek、Qwen、Kimi等多款 AI 及其 API，并学习 Prompt Engineering 与 Context Management。':'Familiar with Git and GitHub fundamentals and able to use AI Agent Harness for coding. Familiar with tools such as MCP and Skills, including using and creating them. Experienced with ChatGPT, Claude, DeepSeek, Qwen, Kimi, and their APIs; studied prompt engineering and context management.',
    '3D 引擎':'3D engines', '随机森林':'Random forest', '数据分析':'Data analysis', '可视化':'Visualization', '团队协作':'Teamwork',
    '项目概述':'Overview', '我的具体工作':'My work', '个人职责':'Role', '知识应用':'What I learned',
    '怪物快递':'Monster Express', '闭源，未上架':'Closed source · Not released', '3D 场景':'3D environments', '关卡设计':'Level design',
    '一款以怪物与货物协同配送为主题的 3D 物流解谜游戏。玩家在咕噜港规划传送带、怪物岗位与货物发车顺序，将物资送达目的地并让怪物安全回收。游戏按四个章节展开，共创作品获得':'A 3D logistics puzzle game in which players plan conveyor belts, monster workstations and cargo dispatch in Gulu Harbor, delivering goods and bringing the monsters home safely. The game spans four chapters and received ',
    '上海交大×网易雷火游戏设计比赛第三名（铜奖）':'third place (Bronze Award) in the SJTU × NetEase Leihuo Game Design Competition',
    '与团队共同参与游戏设计与 Unity 开发，围绕关卡剧情与对话、配送货物表现、选关和关卡界面、场景转场及游戏体验进行制作与完善。':'Collaborated on game design and Unity development, improving level stories and dialogue, cargo visuals, level selection and interfaces, scene transitions, and the gameplay experience.',
    '在游戏项目中运用 Unity、C#、交互设计与关卡规划知识，结合 3D 场景、剧情和界面开展团队协作与调试。':'Applied Unity, C#, interaction design, and level planning while collaborating on and debugging 3D environments, narrative, and interfaces.',
    '植物大战僵尸：暗夜棋盘':'Plants vs. Zombies: Night Chessboard',
    '基于植物大战僵尸的 3D 二创地图，包含植物与僵尸对战、阳光资源和教程等玩法。2022 年完成，无 AI 辅助。':'A 3D fan-made Plants vs. Zombies map featuring plant-versus-zombie battles, sun resources and tutorials. Completed in 2022 without AI assistance.',
    '参与游戏地图与 JavaScript 脚本开发，围绕植物、僵尸、玩家交互和游戏规则进行实现与调整。':'Contributed to the game map and JavaScript scripts, implementing and adjusting plants, zombies, player interactions and game rules.',
    '参与游戏玩法、场景和脚本的制作与完善。':'Contributed to the development and refinement of gameplay, scenes and scripts.',
    '将 JavaScript、事件交互与 3D 场景相关知识应用于游戏开发，积累玩法设计与调试经验。':'Applied JavaScript, event interactions and 3D scene concepts to game development, gaining experience in gameplay design and debugging.',
    '3D 场景':'3D scenes', '游戏交互':'Game interaction', '玩法设计':'Gameplay design',
    '基于简单机器学习的核反应堆燃料破损检测方案':'Nuclear reactor fuel damage detection using machine learning', '留法勤工俭学运动 3D VR 展馆':'3D VR exhibition on the Work-Study Movement in France',
    '在巴黎卓越工程师学院龚禾林老师指导下，围绕核反应堆燃料破损检测问题，使用 KNN、随机森林等经典机器学习算法进行分类判断。':'Under the guidance of Professor Gong Helin at the Paris Elite Institute of Technology, explored fuel damage detection using KNN, random forests, and other classical classifiers.',
    '使用 Python 完成数据处理与实验，采用 KNN、随机森林等算法对核反应堆破损状况进行分类；大一下进一步完善核反应数据分析机制，并实现 GUI 与可视化。':'Processed data and ran classification experiments in Python. Further developed the analysis workflow and implemented a GUI and visualizations in the second semester.',
    '参与核心算法实现、实验验证、结果整理与文章撰写。':'Contributed to core algorithms, experimental validation, results, and writing.',
    '锻炼了 Python 编程、机器学习基础、数据分析与可视化能力，也提升了学术写作与项目复盘能力。':'Developed skills in Python, machine learning, data analysis, visualization, academic writing, and project reflection.',
    '在上海交通大学巴黎卓越工程师学院党建研究会实践部，与部员合作制作关于留法勤工俭学运动的 Unity 3D VR 展馆。':'Collaborated with the practice department to create a Unity VR exhibition about the Work-Study Movement in France.',
    '使用 Unity 参与 3D VR 展馆开发，结合 3D 建模工具进行场景与内容搭建，与团队成员协作推进项目。':'Used Unity and 3D modeling tools to build exhibition scenes and content in collaboration with the team.',
    '作为实践部部长和成员参与项目开发与协作。':'Contributed to project development and collaboration as both a member and head of the practice department.',
    '了解了 Unity 与 3D 引擎的基本使用，积累了 VR 项目、3D 建模与团队协作经验。':'Gained experience with Unity, 3D engines, VR projects, modeling, and teamwork.',
    '大学期间担任班级学习委员、宣传委员，参与班级学风建设、信息传达与宣传工作；加入党建研究会，作为实践部成员参与部门工作与项目协作。':'Served as class academic and publicity representative, supporting academic activities and communications. Joined the practice department and contributed to its projects.',
    '参加青马工程并获评优秀学员；作为学生代表出席学院学生代表大会。':'Recognized as an outstanding participant in the Qingma Project and attended the school’s student congress as a representative.',
    '大学·荣誉':'UNIVERSITY · HONORS', '大学·思想与集体':'UNIVERSITY · COMMUNITY', '大学·学生工作':'UNIVERSITY · STUDENT SERVICE', '大学·学业':'UNIVERSITY · ACADEMICS', '大学·项目成果':'UNIVERSITY · PROJECTS',
    '2026年上海交通大学三好学生，获上海交通大学本科生优秀奖学金。':'2026 SJTU Merit Student and recipient of the SJTU Undergraduate Excellence Scholarship', '2026年获评':'Awarded in 2026',
    '“青马工程”优秀学员':'Outstanding participant, Qingma Project', '完成培训并获评优秀学员':'Recognized for completing the training program', '学院学生代表大会学生代表':'Student representative at the school congress', '作为学生代表出席学院学生代表大会':'Attended the school’s student congress as a representative', '2025–2026学年专业排名第11':'Ranked 11th in my major in the 2025–2026 academic year', '上海交通大学专业排名':'Shanghai Jiao Tong University program ranking', '开发成果正在申请软件著作权':'Software copyright application in progress', '在龚禾林老师指导下完成研究并完善可视化':'Completed research and developed visualizations under Professor Gong Helin’s guidance',
    '发送邮件 →':'Send an email →', '返回顶部':'Back to top'
  };
  const button = document.getElementById('language-toggle');
  const nodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script, style, #language-toggle, [data-language-content]')) continue;
    const original = node.nodeValue;
    const key = original.trim();
    if (translations[key]) nodes.push({ node, original, key });
  }
  const preferredLanguage = navigator.languages?.[0] || navigator.language || 'zh';
  let language = /^zh(?:[-_]|$)/i.test(preferredLanguage) ? 'zh' : 'en';
  try {
    const saved = localStorage.getItem('language');
    if (saved === 'zh' || saved === 'en') language = saved;
  } catch (_) {}
  function applyLanguage(next) {
    language = next;
    document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
    document.querySelectorAll('[data-language-content]').forEach(el => {
      el.hidden = el.dataset.languageContent !== language;
    });
    nodes.forEach(({node, original, key}) => { node.nodeValue = language === 'en' ? original.replace(key, translations[key]) : original; });
    button.textContent = language === 'en' ? '中文' : 'EN';
    button.setAttribute('aria-label', language === 'en' ? 'Switch to Chinese' : '切换到英文');
    document.title = language === 'en' ? 'Léo WEE — Personal Website' : 'Léo WEE的个人主页';
    document.querySelector('meta[name="description"]').content = language === 'en' ? 'Léo WEE — Information Engineering undergraduate at Shanghai Jiao Tong University.' : 'Léo WEE — 上海交通大学信息工程本科生个人品牌官网';
    const back = document.getElementById('back-top');
    back.dataset.label = language === 'en' ? 'Back to top' : '返回顶部';
    back.title = back.dataset.label; back.setAttribute('aria-label', back.dataset.label);
    const stars = document.getElementById('gh-stars');
    const repos = document.getElementById('gh-repos');
    if (stars) {
      stars.title = language === 'en'
        ? 'Stars across your public repositories and public repositories where GitHub confirms you as a contributor. Public search may not find every repository.'
        : '你的公开仓库与 GitHub 已确认你是 contributor 的公开仓库 Star 总数。公共搜索可能未发现全部仓库。';
      if (stars.classList.contains('gh-stat-loading')) {
        stars.setAttribute('aria-label', language === 'en' ? 'Loading GitHub stars' : 'GitHub Star 加载中');
      } else if (stars.dataset.state === 'unavailable') {
        stars.setAttribute('aria-label', language === 'en' ? 'GitHub stars unavailable' : 'GitHub Star 暂不可用');
      }
    }
    if (repos && repos.classList.contains('gh-stat-loading')) {
      repos.setAttribute('aria-label', language === 'en' ? 'Loading personal repositories' : '个人仓库数量加载中');
    }
    document.getElementById('theme-toggle').setAttribute('aria-label', language === 'en' ? 'Toggle dark mode' : '切换深色模式');
    document.getElementById('anim-toggle').setAttribute('aria-label', language === 'en' ? 'Toggle animation' : '切换动画');
    [button, document.getElementById('theme-toggle'), document.getElementById('anim-toggle')].forEach(control => { control.title = control.getAttribute('aria-label'); });
    document.querySelector('.cover').setAttribute('aria-label', language === 'en' ? 'Welcome' : '首页封面');
    document.getElementById('hero').setAttribute('aria-label', language === 'en' ? 'Profile' : '个人简介');
    document.querySelector('.cover-index').setAttribute('aria-label', language === 'en' ? 'Explore sections' : '栏目导航');
    document.getElementById('wheel-surprise').setAttribute('aria-label', language === 'en' ? 'Play the wheel animation' : '播放圆盘彩蛋动画');
    document.getElementById('side-nav').setAttribute('aria-label', language === 'en' ? 'Page navigation' : '页面导航');
    document.getElementById('hero-foot')?.setAttribute('aria-label', language === 'en' ? 'Contact' : '联系方式');
    document.querySelector('.project-tabs')?.setAttribute('aria-label', language === 'en' ? 'Project categories' : '项目分类');
    document.querySelector('#honors .honor-tabs')?.setAttribute('aria-label', language === 'en' ? 'Honor categories' : '荣誉分类');
    document.querySelector('.ui-toggles').setAttribute('aria-label', language === 'en' ? 'Display settings' : '页面显示设置');
    document.querySelectorAll('.skill-tags').forEach((el, i) => el.setAttribute('aria-label', language === 'en' ? ['Programming skills','3D and VR skills','Data and machine learning skills','AI and collaboration tools','Visual design and aesthetics'][i] : ['编程技能','3D 与 VR 技能','数据与机器学习技能','AI 与协作工具','审美和设计能力'][i]));
    window.dispatchEvent(new Event('resize'));
    document.dispatchEvent(new CustomEvent('languagechange', { detail: language }));
  }
  button.addEventListener('click', () => {
    const next = language === 'en' ? 'zh' : 'en';
    try { localStorage.setItem('language', next); } catch (_) {}
    applyLanguage(next);
  });
  applyLanguage(language);
})();
