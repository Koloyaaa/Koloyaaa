(() => {
  const demos = {
    'cognicore-dev/cognicore-env': ['https://raw.githubusercontent.com/cognicore-dev/cognicore-env/main/docs/launch/kit/cognicore-demo.gif', 'cognicore-env 项目演示', 'cognicore-env project demonstration'],
    'EverMind-AI/Raven': ['https://github.com/user-attachments/assets/d2c5c9f5-9f9e-4674-9962-e3188bd8c5d9', 'Raven Web 界面与任务面板', 'Raven Web interface and task panel'],
    'Cygnux-Labs/Tracekit': ['https://raw.githubusercontent.com/Cygnux-Labs/Tracekit/main/docs/demo/viewer.png', 'Tracekit 追踪记录查看界面', 'Tracekit trace viewer'],
    'Koloyaaa/academic-translation-toolkit': ['https://raw.githubusercontent.com/Koloyaaa/academic-translation-toolkit/main/assets/showcase/thermodynamics-reader-overview.png', '翻译资料阅读器界面', 'Translated-document reader'],
    'iammrduncan/thermite': ['https://raw.githubusercontent.com/iammrduncan/thermite/main/docs/_site/src/assets/screenshots/run.webp', '实验运行仪表盘', 'Experiment run dashboard'],
    'Feeesack/codex-maid-widget': ['https://raw.githubusercontent.com/Feeesack/codex-maid-widget/main/docs/screenshots/release-0.3.48-quota.png', '桌面组件演示界面', 'Desktop widget demonstration'],
    'Koloyaaa/DaFeiYu': ['https://raw.githubusercontent.com/Koloyaaa/DaFeiYu/main/docs/gameplay-screenshot.png', '大肥鱼游戏画面', 'DaFeiYu gameplay']
  };
  const extraDemos = {
    'Koloyaaa/academic-translation-toolkit': [
      ['https://raw.githubusercontent.com/Koloyaaa/academic-translation-toolkit/main/assets/showcase/math-and-reading-progress.png', '数学公式与阅读进度', 'Mathematical formulas and reading progress']
    ],
    'iammrduncan/thermite': [
      ['https://raw.githubusercontent.com/iammrduncan/thermite/main/docs/_site/src/assets/screenshots/experiments.webp', '实验列表', 'Experiments'],
      ['https://raw.githubusercontent.com/iammrduncan/thermite/main/docs/_site/src/assets/screenshots/overview.webp', '项目总览', 'Overview']
    ],
    'Cygnux-Labs/Tracekit': [
      ['https://raw.githubusercontent.com/Cygnux-Labs/Tracekit/main/docs/viewer/1.5/overview.png', 'Tracekit 总览', 'Tracekit overview']
    ],
    'Feeesack/codex-maid-widget': [
      ['https://raw.githubusercontent.com/Feeesack/codex-maid-widget/main/docs/screenshots/release-0.3.48-conversation.png', '对话和上下文用量', 'Conversation and context usage'],
      ['https://raw.githubusercontent.com/Feeesack/codex-maid-widget/main/docs/screenshots/release-0.3.48-accounts.png', '账号用量', 'Account usage']
    ],
    'Koloyaaa/DaFeiYu': [
      ['https://raw.githubusercontent.com/Koloyaaa/DaFeiYu/main/docs/achievement-screenshot.png', '成就画面', 'Achievement screen'],
      ['https://raw.githubusercontent.com/Koloyaaa/DaFeiYu/main/docs/game-over-screenshot.png', '游戏结束画面', 'Game-over screen']
    ]
  };
  const urls = [...new Set(Object.values(demos).concat(Object.values(extraDemos).flat()).map(slide => slide[0]))];
  const images = new Map();
  let preparation;
  function prepare(onProgress = () => {}) {
    if (preparation) return preparation;
    preparation = new Promise(resolve => {
      let completed = 0, next = 0, active = 0;
      const deadline = performance.now() + 8000;
      const finish = () => { if (completed === urls.length) resolve(); };
      function pump() {
        if (performance.now() >= deadline && next < urls.length) {
          completed += urls.length - next;
          next = urls.length;
          onProgress(completed, urls.length);
        }
        while (active < 4 && next < urls.length) {
          const url = urls[next++];
          active++;
          const image = new Image();
          image.decoding = 'async';
          let settled = false;
          const timer = setTimeout(() => settle(false), Math.max(1, Math.min(6000, deadline - performance.now())));
          function settle(ok) {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            image.onload = image.onerror = null;
            if (ok) images.set(url, image);
            else image.removeAttribute('src');
            active--;
            completed++;
            onProgress(completed, urls.length);
            pump();
            finish();
          }
          image.onload = () => settle(true);
          image.onerror = () => settle(false);
          image.src = url;
        }
      }
      onProgress(0, urls.length);
      pump();
      finish();
    });
    return preparation;
  }
  window.projectMedia = { demos, extraDemos, prepare, images };
})();
