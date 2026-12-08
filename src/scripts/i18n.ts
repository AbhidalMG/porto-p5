import { translations, type Lang } from '../data/translations';

const LANG_KEY = 'p5-lang';

export function getLang(): Lang {
  if (typeof window === 'undefined') return 'id';
  const stored = localStorage.getItem(LANG_KEY);
  return stored === 'en' ? 'en' : 'id';
}

export function setLang(lang: Lang) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.lang = lang;
  window.dispatchEvent(new CustomEvent('p5-lang-change', { detail: { lang } }));
}

export function toggleLang(): Lang {
  const next: Lang = getLang() === 'id' ? 'en' : 'id';
  setLang(next);
  return next;
}

export function t(lang: Lang = getLang()) {
  return translations[lang];
}
