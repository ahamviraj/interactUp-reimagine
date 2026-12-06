// Shared Cyber-Nexus Theme Polarity & ⌘K Command Palette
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
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    });
  }

  const routes = [
    { label: '01 • Cyber-Nexus 3D Hero & Quick-Join', tag: 'Hero', href: '01-cyber-nexus-hero.html' },
    { label: '02 • Bento Impact & Pausable Showcase', tag: 'Ecosystem', href: '02-bento-ecosystem-hub.html' },
    { label: '03 • 30s Speak Booth & Streak Arena', tag: 'Student Lab', href: '03-speak-booth-streak-lab.html' },
    { label: '04 • Circle Matchmaker & Live Peer Radar', tag: 'Community', href: '04-circle-matchmaker-peers.html' },
    { label: '05 • Delhi University Immersion & Estimator', tag: 'Colleges', href: '05-university-immersion-estimator.html' },
    { label: '06 • Brands, Partners & Blueprint Kit', tag: 'B2B / CSR', href: '06-brands-partners-hub.html' },
    { label: '07 • Startup Launchpad & City Chapters', tag: 'Founders', href: '07-startup-launchpad-events.html' },
    { label: '08 • Unified Cyber-Nexus Design System', tag: 'Tokens', href: '08-design-system-kit.html' },
    { label: 'Inspiration Hub Gallery', tag: 'Index', href: 'index.html' }
  ];

  window.openCmdPalette = function () {
    let modal = document.getElementById('cmdPalette');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'cmdPalette';
      modal.className = 'cmd-backdrop';
      modal.innerHTML = `
        <div class="cmd-box" onclick="event.stopPropagation()">
          <input class="cmd-input" id="cmdSearch" placeholder="Jump to any InteractUp experience or audience..." />
          <div class="cmd-list" id="cmdList"></div>
        </div>`;
      modal.onclick = () => modal.classList.remove('open');
      document.body.appendChild(modal);
      document.getElementById('cmdSearch').addEventListener('input', (e) => renderCmd(e.target.value));
    }
    modal.classList.add('open');
    renderCmd('');
    setTimeout(() => document.getElementById('cmdSearch').focus(), 20);
  };

  function renderCmd(q) {
    const list = document.getElementById('cmdList');
    if (!list) return;
    const filtered = routes.filter(r => r.label.toLowerCase().includes(q.toLowerCase()) || r.tag.toLowerCase().includes(q.toLowerCase()));
    list.innerHTML = filtered.map(r => `<a class="cmd-item" href="${r.href}"><span>${r.label}</span><span class="badge">${r.tag}</span></a>`).join('');
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      window.openCmdPalette();
    } else if (e.key === 'Escape') {
      const m = document.getElementById('cmdPalette');
      if (m) m.classList.remove('open');
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    updateThemeIcons(document.documentElement.getAttribute('data-theme') || 'light');
  });
})();
