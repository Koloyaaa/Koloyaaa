(() => {
  const button = document.getElementById('resume-download');
  const toast = document.getElementById('resume-toast');
  if (!button || !toast) return;
  let timer;
  function updateMessage() {
    toast.textContent = document.documentElement.lang.startsWith('zh') ? '简历暂时不开放下载' : 'Résumé download is not available yet';
  }
  document.addEventListener('languagechange', () => {
    if (toast.classList.contains('is-visible')) updateMessage();
  });
  button.addEventListener('click', () => {
    updateMessage();
    toast.classList.add('is-visible');
    clearTimeout(timer);
    timer = setTimeout(() => { toast.classList.remove('is-visible'); }, 3000);
  });
})();
