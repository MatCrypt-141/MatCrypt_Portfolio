// Read before paint. Storage is optional and only holds display preferences.
(() => {
  const root = document.documentElement;
  let choice = 'dark';
  try {
    choice = localStorage.getItem('theme') || choice;
    root.toggleAttribute('data-compact', localStorage.getItem('nav') === 'compact');
  } catch { /* The defaults need no storage. */ }

  const system = matchMedia('(prefers-color-scheme: light)');
  function apply() {
    root.dataset.theme = choice === 'system' ? (system.matches ? 'light' : 'dark') : choice;
    document.querySelectorAll('[data-choice]').forEach(button => {
      button.setAttribute('aria-pressed', button.dataset.choice === choice);
    });
  }
  apply();
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.querySelectorAll('[data-choice]').forEach(button => {
      button.addEventListener('click', () => {
        choice = button.dataset.choice;
        apply();
        try { localStorage.setItem('theme', choice); } catch {}
      });
    });
  });
})();
