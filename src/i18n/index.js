import en from './en.json' with { type: 'json' };
import pt from './pt.json' with { type: 'json' };

// Turkish source messages double as translation keys and fallback text.
const catalogs = { en, pt, tr: {} };
const storageKey = 'rpg.language';

export function resolveLanguage(saved, preferences) {
  if (Object.hasOwn(catalogs, saved)) return saved;
  for (const locale of preferences) {
    const code = locale.toLowerCase().split('-')[0];
    if (Object.hasOwn(catalogs, code)) return code;
  }
  return 'tr';
}

export const language = resolveLanguage(localStorage.getItem(storageKey), navigator.languages);

export function translate(message, values) {
  const catalog = catalogs[language];
  const text = Object.hasOwn(catalog, message) ? catalog[message] : message;
  if (!values) return text;
  return text.replace(/\{(\w+)\}/g, (token, key) => values[key] ?? token);
}

export function localizePage() {
  document.documentElement.lang = language;
  document.title = translate(document.title);

  // Only process the initial markup, before chat and player data are rendered.
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const message = node.data.trim();
    if (message) node.data = node.data.replace(message, translate(message));
  }
  for (const attr of ['title', 'placeholder', 'aria-label']) {
    for (const element of document.querySelectorAll('[' + attr + ']')) {
      element.setAttribute(attr, translate(element.getAttribute(attr)));
    }
  }

  const selector = document.getElementById('language');
  selector.value = language;
  selector.addEventListener('change', () => {
    localStorage.setItem(storageKey, selector.value);
    // Rebuild localized game constants and labels with the new language.
    location.reload();
  });
}
