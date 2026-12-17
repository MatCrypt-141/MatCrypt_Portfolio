const header = document.querySelector('.bar');
const menus = [...header.querySelectorAll('details')];
const backToTop = document.querySelector('.top');

function closeMenus(except, restoreFocus = false) {
  for (const menu of menus) {
    if (menu !== except && menu.open) {
      menu.open = false;
      if (restoreFocus) menu.querySelector('summary').focus();
    }
  }
}

for (const menu of menus) {
  menu.addEventListener('toggle', () => { if (menu.open) closeMenus(menu); });
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenus(null, true);
});
document.addEventListener('focusin', event => closeMenus(event.target.closest('.bar details')));
document.addEventListener('click', event => {
  const action = event.target.closest('a,button');
  closeMenus(action ? null : event.target.closest('.bar details'), !!action?.matches('[data-choice]'));
});
for (const button of header.querySelectorAll('[data-mode]')) {
  button.hidden = false;
  button.addEventListener('click', () => {
    const compact = document.documentElement.toggleAttribute('data-compact');
    try { localStorage.setItem('nav', compact ? 'compact' : 'full'); } catch {}
    header.querySelector(compact ? '.menu summary' : '.more summary').focus();
  });
}
header.querySelector('.theme').hidden = false;
function reflectScroll() {
  header.classList.toggle('solid', scrollY > 12);
  backToTop.hidden = scrollY < 420;
}
reflectScroll();
addEventListener('scroll', reflectScroll, { passive: true });
addEventListener('resize', () => closeMenus(null));
