(() => {
  const STORAGE_KEY = 'promptgod-theme';
  const root = document.documentElement;
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  const themeButtons = document.querySelectorAll('[data-theme-toggle]');

  function storedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Theme still works for the current page if storage is unavailable.
    }
  }

  function currentTheme() {
    return root.dataset.theme === 'light' ? 'light' : 'dark';
  }

  function updateThemeButtons(theme) {
    themeButtons.forEach((button) => {
      const label = button.querySelector('.theme-toggle__text');
      const isLight = theme === 'light';

      button.setAttribute('aria-pressed', String(isLight));
      button.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} theme`);

      if (label) {
        label.textContent = isLight ? 'Light' : 'Dark';
      }
    });
  }

  function applyTheme(theme, shouldSave = true) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    updateThemeButtons(theme);

    if (shouldSave) {
      saveTheme(theme);
    }

    window.dispatchEvent(new CustomEvent('promptgod:themechange', { detail: { theme } }));
  }

  const initialTheme = storedTheme() === 'light' ? 'light' : 'dark';
  applyTheme(initialTheme, false);

  hamburger?.addEventListener('click', () => {
    navLinks?.classList.toggle('active');
  });

  document.querySelectorAll('.nav__links a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks?.classList.remove('active');
    });
  });

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      applyTheme(currentTheme() === 'light' ? 'dark' : 'light');
    });
  });
})();
