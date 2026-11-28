/* Pre-paint theme & language hydration (kept external so CSP script-src 'self' allows it) */
(function () {
  try {
    var theme = localStorage.getItem('ak-portfolio-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (theme === 'dark' || (!theme && prefersDark)) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    if (localStorage.getItem('ak-portfolio-lang') === 'ar') {
      document.documentElement.lang = 'ar';
      document.documentElement.dir = 'rtl';
    }
  } catch (e) { /* storage unavailable — fall back to defaults */ }
})();