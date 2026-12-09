(() => {
  const storageKey = 'little-willow-theme';
  const root = document.documentElement;
  let theme = 'system';

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === 'light' || savedTheme === 'dark') theme = savedTheme;
  } catch {
    // The switch also works when preference storage is blocked.
  }

  function applyTheme(elements) {
    if (theme === 'system') {
      delete root.dataset.theme;
    } else {
      root.dataset.theme = theme;
    }

    for (const element of elements) {
      const scheme = element.dataset.scheme;
      element.media = theme === 'system'
        ? `(prefers-color-scheme: ${scheme})`
        : theme === scheme ? 'all' : 'not all';
    }
  }

  applyTheme(document.querySelectorAll('meta[data-scheme]'));

  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.querySelector('.theme-picker');
    const menu = picker.closest('details');
    const trigger = menu.querySelector('summary');
    const themeAssets = document.querySelectorAll('[data-scheme]');
    const wordmark = document.querySelector('.brand img');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    applyTheme(themeAssets);
    picker.querySelector(`input[value="${theme}"]`).checked = true;
    menu.hidden = false;

    menu.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        trigger.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });

    picker.addEventListener('change', (event) => {
      theme = event.target.value;
      if (document.startViewTransition && !reducedMotion.matches) {
        document.startViewTransition(async () => {
          applyTheme(themeAssets);
          try {
            await wordmark.decode();
          } catch {
            // Complete the theme change even if the wordmark fails to load.
          }
        });
      } else {
        applyTheme(themeAssets);
      }

      try {
        if (theme === 'system') {
          localStorage.removeItem(storageKey);
        } else {
          localStorage.setItem(storageKey, theme);
        }
      } catch {
        // Keep the selection active for the current page.
      }
    });
  });
})();
