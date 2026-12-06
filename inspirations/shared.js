// Shared Cyber-Nexus Theme Polarity & Navigation Helpers
(function () {
  const savedTheme = localStorage.getItem('interactup-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  window.toggleNexusTheme = function () {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('interactup-theme', next);
    updateThemeIcons(next);
  };

  function updateThemeIcons(theme) {
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to Frosted Alabaster Light Mode' : 'Switch to Midnight Cyber-Nexus Dark Mode');
      btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateThemeIcons(document.documentElement.getAttribute('data-theme') || 'light');
  });
})();
