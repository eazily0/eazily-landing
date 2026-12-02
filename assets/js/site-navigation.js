export function initializeNavigation(document, window) {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const searchTrigger = document.querySelector('[data-focus-search]');
  if (!toggle || !menu) return;
  function closeMenu(restoreFocus = false) {
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    if (restoreFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => {
    const open = menu.hidden;
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (!menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  searchTrigger?.addEventListener('click', event => {
    event.preventDefault();
    closeMenu();
    const input = document.getElementById('service-query');
    input?.focus({ preventScroll: true });
    document.getElementById('service-search')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'center',
    });
  });
  window.matchMedia('(min-width: 1181px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
}
