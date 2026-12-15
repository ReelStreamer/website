const languageButton = document.querySelector('.language-toggle');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const supportedLanguages = ['nl', 'en'];

function setLanguage(language) {
  const selected = supportedLanguages.includes(language) ? language : 'nl';
  document.documentElement.lang = selected;

  document.querySelectorAll('[data-nl][data-en]').forEach((element) => {
    const text = element.dataset[selected];
    if (text !== undefined) element.textContent = text;
  });

  languageButton.textContent = selected === 'nl' ? 'EN' : 'NL';
  languageButton.setAttribute('aria-label', selected === 'nl' ? 'Switch to English' : 'Schakel naar Nederlands');
  document.title = selected === 'nl'
    ? 'ReelStreamer — Jouw media. Jouw server.'
    : 'ReelStreamer — Your media. Your server.';
  localStorage.setItem('reelstreamer-language', selected);
}

languageButton.addEventListener('click', () => {
  setLanguage(document.documentElement.lang === 'nl' ? 'en' : 'nl');
});

menuButton.addEventListener('click', () => {
  const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isExpanded));
  menuButton.setAttribute('aria-label', isExpanded ? 'Open menu' : 'Close menu');
  navigation.classList.toggle('open', !isExpanded);
});

navigation.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
    navigation.classList.remove('open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
setLanguage(localStorage.getItem('reelstreamer-language') || 'nl');
