const translations = {};
let currentLang = localStorage.getItem('lang') || 'ka';

async function loadLang(lang) {
  if (!translations[lang]) {
    const res = await fetch(`/lang/${lang}.json`);
    translations[lang] = await res.json();
  }
  currentLang = lang;
  localStorage.setItem('lang', lang);
  applyTranslations();
  updateLangButtons();
}

function t(key) {
  const keys = key.split('.');
  let val = translations[currentLang];
  for (const k of keys) {
    if (!val) return key;
    val = val[k];
  }
  return val || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });
}

function updateLangButtons() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadLang(currentLang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => loadLang(btn.dataset.lang));
  });
});