// Manually maintained public repository snapshot.
const OPEN_SOURCE_PROJECTS = [
  {
    "name": "EverMind-AI/Raven",
    "stars": 6477,
    "forks": 309,
    "license": "Apache-2.0",
    "role": "Contributor",
    "overviewZh": "一个面向全领域协作、可信且持久、自我演进的多智能体生态系统。",
    "overviewEn": "The Harness of Harnesses • Super Agent: a trusted, persistent, self-evolving multi-agent ecosystem for all-domain collaboration.",
    "workZh": "完善命令行与终端体验：为 WhatsApp 交互登录添加超时及清理；为通道通配符访问加入确认，并改进非交互终端检查；验证 Web 启动目录，并修复 16 色终端补全菜单的可读性。",
    "workEn": "Improved CLI and terminal behavior: added a timeout and cleanup for interactive WhatsApp login; added confirmation for wildcard channel access and improved TTY checks; validated web launch directories and fixed completion-menu readability in 16-color terminals.",
    "tags": [
      "Python",
      "CLI",
      "TUI",
      "安全控制",
      "自动化测试"
    ],
    "tagsEn": [
      "Python",
      "CLI",
      "TUI",
      "Access controls",
      "Automated testing"
    ],
    "evidence": [
      "https://github.com/EverMind-AI/Raven/pull/1163",
      "https://github.com/EverMind-AI/Raven/pull/1109",
      "https://github.com/EverMind-AI/Raven/pull/1412",
      "https://github.com/EverMind-AI/Raven/pull/1485"
    ],
    "pullRequests": [
      {
        "number": 1163,
        "additions": 160,
        "deletions": 3,
        "zh": "为 WhatsApp 交互登录设置 300 秒超时和定期提示，超时后清理桥接进程，并补充测试。",
        "en": "Added a 300-second timeout and periodic hints to interactive WhatsApp login, cleaned up the bridge on timeout, and added tests."
      },
      {
        "number": 1109,
        "additions": 278,
        "deletions": 15,
        "zh": "为通道通配符访问及启用流程增加确认，统一输入解析，并修复非交互终端检查。",
        "en": "Added confirmation for wildcard channel access and enabling, unified input parsing, and fixed non-interactive terminal checks."
      },
      {
        "number": 1412,
        "additions": 522,
        "deletions": 46,
        "zh": "显示 Web 启动使用的引擎，在启动及重启时验证工作目录，并完善异常反馈。",
        "en": "Made the Web launch engine visible, validated working directories on launch and restart, and improved error reporting."
      },
      {
        "number": 1485,
        "additions": 197,
        "deletions": 19,
        "zh": "修复 16 色终端补全菜单高亮文字对比度，并增加配色和渲染测试。",
        "en": "Fixed completion-menu highlight contrast in 16-color terminals and added palette and rendering tests."
      }
    ]
  },
  {
    "name": "Cygnux-Labs/Tracekit",
    "stars": 1010,
    "forks": 180,
    "license": "MIT",
    "role": "Contributor",
    "overviewZh": "记录 AI 智能体的行为，在工具调用前作出策略决策，并生成可离线验证的签名记录。",
    "overviewEn": "Tracekit records what your AI agents do, decides each tool call before it runs, and gives you a signed record anyone can verify offline: tamper-evident tracing, policy gates and cross-checks for AI agents.",
    "workZh": "适配 Browser Use 1.0 的工具执行接口，将函数工具及 REPL 操作接入策略决策和追踪流程；处理参数序列化、敏感信息遮蔽与错误结果记录，并补充兼容性、拒绝及审批路径的测试。",
    "workEn": "Adapted the Browser Use 1.0 integration to route function tools and REPL operations through policy decisions and tracing; handled argument serialization, secret masking and error records, and added compatibility, denial and approval-path tests.",
    "tags": [
      "Python",
      "Browser Use",
      "Agent 安全",
      "工具调用追踪",
      "兼容性测试"
    ],
    "tagsEn": [
      "Python",
      "Browser Use",
      "Agent security",
      "Tool tracing",
      "Compatibility testing"
    ],
    "evidence": [
      "https://github.com/Cygnux-Labs/Tracekit/pull/805"
    ],
    "pullRequests": [
      {
        "number": 805,
        "additions": 731,
        "deletions": 38,
        "zh": "适配 Browser Use 1.0 的函数工具与 REPL 调用，将其接入策略决策、追踪及敏感信息遮蔽，并补充兼容性和拒绝路径测试。",
        "en": "Adapted Browser Use 1.0 function tools and REPL calls to policy decisions, tracing and secret masking, with compatibility and denial-path tests."
      },
      {
        "number": 889,
        "additions": 2759,
        "deletions": 26,
        "zh": "开发 Browser Use 1.x 的 Python 代码静态解析，将可识别的工具调用交由策略判断，并为无法解析的内容提供保守处理；与维护者协作完善边界情况、测试和文档。",
        "en": "Developed static analysis of Browser Use 1.x Python cells to route recognizable tool calls through policy decisions and handle unreadable content conservatively; collaborated with a maintainer on edge cases, tests and documentation."
      }
    ]
  },
  {
    "name": "Koloyaaa/academic-translation-toolkit",
    "stars": 175,
    "forks": 8,
    "license": "MIT",
    "role": "Author",
    "overviewZh": "帮助学习和翻译英语、法语等外文资料；可使用本机网页助手 Babel，或将翻译 Skill 安装到支持 Agent Skills 的工具中并配合 Prompt 模板使用。目前项目已经被五个 Skill 库收录。",
    "overviewEn": "A toolkit for studying and translating English, French and other foreign-language materials, with the local Babel web assistant, installable Agent Skills and prompt templates. The project is currently listed in five Skill catalogs.",
    "workZh": "开发并维护面向外文资料的多档翻译 Skill、Prompt 模板与本机网页助手；围绕资料输入、译文排版、术语注释及测验等学习场景组织功能，并维护使用文档和发布版本。",
    "workEn": "Develops and maintains the tiered translation skills, prompt templates and local web assistant, organizing workflows for source input, translated layouts, terminology notes and quizzes, alongside documentation and releases.",
    "tags": [
      "Agent Skills",
      "Prompt",
      "外文资料翻译",
      "HTML / 文档",
      "Python"
    ],
    "tagsEn": [
      "Agent Skills",
      "Prompts",
      "Academic translation",
      "HTML / Documents",
      "Python"
    ],
    "evidence": []
  },
  {
    "name": "iammrduncan/thermite",
    "stars": 121,
    "forks": 15,
    "license": "Apache-2.0",
    "role": "Contributor",
    "overviewZh": "开源自动研究框架：让 AI 智能体在自己的机器上循环开展实验，由独立评判程序验证结果，并通过控制台、REST API 与 MCP 进行管理。",
    "overviewEn": "Open-source autoresearch: AI agents run experiments on your machines, with an independent judge validating results and a dashboard, REST API and MCP for control.",
    "workZh": "为模型缓存写入增加独立定价与用量字段，并在未报告写入量时统计按普通输入价格计费的情况；接入 Pi、Claude Code、Codex 和 OpenCode 的用量数据，同时更新接口、文档及相关测试。",
    "workEn": "Added separate model cache-write pricing and usage fields, tracked records priced as ordinary input when writes were unreported, integrated usage from Pi, Claude Code, Codex and OpenCode, and updated APIs, documentation and tests.",
    "tags": [
      "TypeScript",
      "Token 用量",
      "成本计量",
      "REST API",
      "MCP"
    ],
    "tagsEn": [
      "TypeScript",
      "Token usage",
      "Cost accounting",
      "REST API",
      "MCP"
    ],
    "evidence": [
      "https://github.com/iammrduncan/thermite/pull/67"
    ],
    "pullRequests": [
      {
        "number": 67,
        "additions": 535,
        "deletions": 85,
        "zh": "增加缓存写入的独立定价与用量统计，接入多种 Agent 的用量数据，并更新 API、文档与测试。",
        "en": "Added separate cache-write pricing and usage accounting, integrated usage from multiple agents, and updated APIs, documentation and tests."
      }
    ]
  },
  {
    "name": "cognicore-dev/cognicore-env",
    "stars": 100,
    "forks": 16,
    "license": "Apache-2.0",
    "role": "Contributor",
    "overviewZh": "为 AI 智能体提供持久记忆、反思与安全能力；无需向量数据库或嵌入服务，在进程内结合 BM25 与多跳检索，并提供 MCP 服务。",
    "overviewEn": "Persistent memory, reflection & safety for AI agents. No vector DB, no embedding server — BM25 + multi-hop retrieval runs in-process. MCP server with 10 tools. Apache 2.0.",
    "workZh": "修复 SQLite 记忆搜索，使归档和软删除内容不再出现在检索结果中，同时保留管理接口访问；补充 FTS、混合检索与回退路径测试，并修订记忆后端、环境和注册接口的扩展教程。",
    "workEn": "Fixed SQLite memory search to exclude archived and soft-deleted entries while preserving administrative access; added tests for lexical, hybrid and fallback paths, and corrected extension tutorials for memory backends, environments and registration.",
    "tags": [
      "Python",
      "SQLite",
      "全文检索",
      "BM25",
      "回归测试"
    ],
    "tagsEn": [
      "Python",
      "SQLite",
      "Full-text search",
      "BM25",
      "Regression testing"
    ],
    "evidence": [
      "https://github.com/cognicore-dev/cognicore-env/pull/187",
      "https://github.com/cognicore-dev/cognicore-env/pull/168"
    ],
    "pullRequests": [
      {
        "number": 187,
        "additions": 87,
        "deletions": 3,
        "zh": "修复 SQLite 多条搜索路径，将归档及软删除记忆排除在结果之外，同时保留管理接口访问，并增加回归测试。",
        "en": "Fixed SQLite search paths to exclude archived and soft-deleted memories while retaining administrative access, with regression tests."
      },
      {
        "number": 168,
        "additions": 54,
        "deletions": 33,
        "zh": "修订记忆后端、环境和注册接口的扩展教程，使示例与当前 API 一致；此项仅涉及文档。",
        "en": "Updated memory backend, environment and registration tutorials to match current APIs; documentation only."
      }
    ]
  },
  {
    "name": "Feeesack/codex-maid-widget",
    "stars": 75,
    "forks": 8,
    "license": "MIT（代码）；CC BY 4.0（项目美术）",
    "licenseEn": "MIT (code) / CC BY 4.0 (artwork)",
    "role": "Contributor",
    "overviewZh": "适用于 Windows 和 macOS 的 Codex 桌面伴侣，可展示配额及本地 Token 用量。",
    "overviewEn": "A desktop companion for Codex: quota, local token usage, and a little duang. Windows and macOS.",
    "workZh": "修正安全说明中过时的受支持版本信息，并将已有的本地迭代说明链接到更新日志；核对版本一致性与文档链接。该贡献仅涉及文档。",
    "workEn": "Corrected the supported release in the security documentation and linked existing local iteration notes from the changelog; checked version consistency and documentation links. This contribution was documentation-only.",
    "tags": [
      "文档维护",
      "版本管理",
      "跨平台"
    ],
    "tagsEn": [
      "Documentation",
      "Release management",
      "Cross-platform"
    ],
    "evidence": [
      "https://github.com/Feeesack/codex-maid-widget/pull/4"
    ],
    "pullRequests": [
      {
        "number": 4,
        "additions": 2,
        "deletions": 1,
        "zh": "更新安全说明中的受支持版本，并从更新日志链接已有的本地迭代说明；此项仅涉及文档。",
        "en": "Updated the supported version in the security documentation and linked existing iteration notes from the changelog; documentation only."
      }
    ]
  },
  {
    "name": "agentskillexchange/skills",
    "stars": 71,
    "forks": 168,
    "license": "MIT",
    "role": "Contributor",
    "overviewZh": "面向 OpenClaw、Claude Code、Codex、GitHub Copilot、Gemini、Cursor、MCP 等工具的开放 AI Agent Skills 目录，支持浏览、安装和核验。",
    "overviewEn": "Curated, trusted open catalog of AI agent skills for OpenClaw, Claude Code, Codex, GitHub Copilot, Gemini, Cursor, MCP, LangChain, and more. Browse, install, and verify reusable agent workflows.",
    "workZh": "扩展 Skill 安全扫描器对扫描目标、正则标志和敏感文件传输模式的处理；修正误报并补充恶意与正常样例、命令行行为和回归测试，同时完善扫描器文档。",
    "workEn": "Expanded skill-security scanner handling for scan targets, regex flags and sensitive-file transfer patterns; reduced false positives, added malicious and benign fixtures, CLI and regression tests, and improved scanner documentation.",
    "tags": [
      "Python",
      "安全扫描",
      "正则表达式",
      "提示词注入",
      "回归测试"
    ],
    "tagsEn": [
      "Python",
      "Security scanning",
      "Regular expressions",
      "Prompt injection",
      "Regression testing"
    ],
    "evidence": [
      "https://github.com/agentskillexchange/skills/pull/135"
    ],
    "pullRequests": [
      {
        "number": 135,
        "additions": 521,
        "deletions": 27,
        "zh": "改进 Skill 安全扫描器的扫描目标和规则匹配，减少误报，并补充样例、回归测试与文档。",
        "en": "Improved skill-security scanner target handling and rule matching, reduced false positives, and added fixtures, regression tests and documentation."
      }
    ]
  },
  {
    "name": "Koloyaaa/DaFeiYu",
    "category": "games",
    "stars": 42,
    "forks": 1,
    "license": "MIT",
    "role": "Author",
    "overviewZh": "一款无需安装、在浏览器中游玩的合成游戏：相同角色碰撞后合并并逐级进化，目标是合成大肥鱼。",
    "overviewEn": "A browser-based merge game where matching characters combine and evolve toward the final character.",
    "workZh": "开发并维护浏览器合成游戏，组织角色合成、碰撞、连击、道具与成就等玩法，并支持鼠标、触屏和键盘操作；仓库另提供弹射模式与排行榜功能。",
    "workEn": "Develops and maintains the browser game, including character merging, collisions, combos, items and achievements, with mouse, touch and keyboard controls; the repository also includes a ricochet mode and leaderboard.",
    "tags": [
      "JavaScript",
      "HTML / CSS",
      "游戏交互",
      "碰撞与物理",
      "响应式设计"
    ],
    "tagsEn": [
      "JavaScript",
      "HTML / CSS",
      "Game interaction",
      "Collision and physics",
      "Responsive design"
    ],
    "evidence": []
  }
];

// Knowledge application is maintained alongside the project snapshot.
const REPO_KNOWLEDGE = {
  'EverMind-AI/Raven': ['在多智能体框架中应用命令行交互、访问控制、终端界面与回归测试知识，理解 Agent 工具如何安全、可靠地运行。', 'Applied CLI interaction, access controls, terminal UI and regression testing in a multi-agent framework, exploring how agent tools run safely and reliably.'],
  'Cygnux-Labs/Tracekit': ['运用 Python、工具调用追踪与策略控制知识，了解浏览器智能体的行为记录、敏感信息保护和安全评测。', 'Applied Python, tool-call tracing and policy controls to understand browser-agent observability, sensitive-data protection and safety evaluation.'],
  'Koloyaaa/academic-translation-toolkit': ['将 Agent Skills、提示词设计和文档处理应用于外文学习与翻译，探索 AIGC 在资料阅读、术语整理和学习辅助中的实际用途。', 'Applied Agent Skills, prompt design and document processing to foreign-language study and translation, exploring practical AIGC workflows for reading, terminology and learning.'],
  'iammrduncan/thermite': ['应用 TypeScript、API 和成本计量知识，理解 AI Agent 实验流程中 Token 用量、缓存与模型调用成本的关系。', 'Applied TypeScript, APIs and cost accounting to understand token usage, caching and model-call costs in AI agent experiments.'],
  'cognicore-dev/cognicore-env': ['运用 SQLite、全文检索和回归测试知识，理解 AI Agent 持久记忆的检索与生命周期管理。', 'Applied SQLite, full-text search and regression testing to understand retrieval and lifecycle management for persistent agent memory.'],
  'Feeesack/codex-maid-widget': ['运用技术文档与版本维护知识，理解 AI 编程工具的跨平台发布和使用信息如何保持一致。', 'Applied technical documentation and release-maintenance practices to keep information about a cross-platform AI coding companion consistent.'],
  'agentskillexchange/skills': ['运用正则表达式、安全扫描和测试样例设计知识，理解 Agent Skills 中潜在风险的检测及误报控制。', 'Applied regular expressions, security scanning and test-fixture design to understand detecting risks and reducing false positives in Agent Skills.'],
  'Koloyaaa/DaFeiYu': ['综合运用 JavaScript、网页交互和碰撞处理知识，将游戏玩法落实为可在浏览器中体验的作品。', 'Combined JavaScript, web interaction and collision handling to build a playable browser game.']
};
