(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');

  const syncThemeButton = () => {
    if (!toggle) return;
    const dark = root.dataset.theme === 'dark';
    const label = dark ? '切换为浅色主题' : '切换为深色主题';
    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('title', label);
  };

  syncThemeButton();

  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try {
        localStorage.setItem('tour-notes-theme', next);
      } catch (error) {
        // 浏览器禁用本地存储时，主题切换仍然对当前页面有效。
      }
      syncThemeButton();
    });
  }

  const progress = document.querySelector('.reading-progress span');
  if (progress) {
    let ticking = false;
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progress.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };
    const requestUpdate = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };
    updateProgress();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
  }
})();
