// Set the theme before first paint: saved choice wins, otherwise
// follow the operating system preference.
(function () {
  var theme = null;
  try {
    theme = localStorage.getItem('simorgh-theme');
  } catch (e) {}
  if (theme !== 'dark' && theme !== 'light') {
    theme = window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark';
  }
  document.documentElement.dataset.theme = theme;
})();
