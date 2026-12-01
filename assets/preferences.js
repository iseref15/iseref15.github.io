(() => {
  const root = document.documentElement;
  const languageKey = 'saha-studyo-language';
  const themeKey = 'saha-studyo-theme';
  const englishText = 'data-en';
  const translatedAttributes = ['aria-label', 'alt', 'title', 'content'];
  const translations = [];

  function readPreference(key, choices, fallback) {
    try {
      const value = localStorage.getItem(key);
      return choices.includes(value) ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function savePreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // The controls also work in the current page if storage is unavailable.
    }
  }

  let language = readPreference(languageKey, ['tr', 'en'], 'tr');
  let theme = readPreference(themeKey, ['light', 'dark'], 'light');
  root.lang = language;
  root.dataset.theme = theme;

  window.portfolioI18n = {
    get language() { return language; },
    t(tr, en) { return language === 'en' ? en : tr; },
    localize(content) {
      return language === 'en' && content.en ? { ...content, ...content.en } : content;
    }
  };

  function renderLanguage() {
    root.lang = language;
    for (const { node, attribute, turkish, english } of translations) {
      const value = window.portfolioI18n.t(turkish, english);
      if (attribute) node.setAttribute(attribute, value);
      else node.textContent = value;
    }
    document.querySelectorAll('button[data-language]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
  }

  function renderTheme() {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content', theme === 'dark' ? '#15251f' : '#f2f0e8'
    );
    document.querySelectorAll('button[data-theme-choice]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
    });
  }

  function setLanguage(nextLanguage, save) {
    if (!nextLanguage || nextLanguage === language) return;
    language = nextLanguage;
    if (save) savePreference(languageKey, language);
    renderLanguage();
    document.dispatchEvent(new Event('portfolio:languagechange'));
  }

  function setTheme(nextTheme, save) {
    if (!nextTheme || nextTheme === theme) return;
    theme = nextTheme;
    if (save) savePreference(themeKey, theme);
    renderTheme();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll(`[${englishText}]`).forEach((node) => {
      translations.push({ node, turkish: node.textContent, english: node.getAttribute(englishText) });
    });
    for (const attribute of translatedAttributes) {
      const englishAttribute = `data-en-${attribute}`;
      document.querySelectorAll(`[${englishAttribute}]`).forEach((node) => {
        translations.push({
          node, attribute, turkish: node.getAttribute(attribute), english: node.getAttribute(englishAttribute)
        });
      });
    }
    renderLanguage();
    renderTheme();

    document.querySelectorAll('.site-preferences').forEach((controls) => {
      controls.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-language], button[data-theme-choice]');
        if (!button) return;
        setLanguage(button.dataset.language, true);
        setTheme(button.dataset.themeChoice, true);
      });
      controls.hidden = false;
    });
  });

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    setLanguage(readPreference(languageKey, ['tr', 'en'], language), false);
    setTheme(readPreference(themeKey, ['light', 'dark'], theme), false);
  });
})();
