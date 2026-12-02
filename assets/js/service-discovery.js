export function initializeServiceDiscovery(document, window, search) {
  if (!search) return;
  const form = document.getElementById('service-search');
  const input = document.getElementById('service-query');
  const status = document.getElementById('search-results');
  const clear = document.getElementById('clear-search');
  const cards = [...document.querySelectorAll('.service-card')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const filterGroup = document.querySelector('.service-filters');
  let activeFilter = 'all';
  let activeQuery = '';
  cards.forEach(card => {
    card.dataset.group = search.group(card.querySelector('h3').textContent);
  });
  if (filterGroup) filterGroup.hidden = false;

  function navigate(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    const heading = target.querySelector('h2, h3') || target;
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  }
  function render() {
    let shown = 0;
    cards.forEach(card => {
      const match = search.matches(card.querySelector('h3').textContent, card.querySelector('p').textContent, activeQuery) &&
        (activeFilter === 'all' || activeFilter === card.dataset.group);
      card.hidden = !match;
      if (match) shown += 1;
    });
    filters.forEach(button => {
      const selected = activeFilter === button.dataset.filter;
      button.setAttribute('aria-pressed', String(selected));
      button.classList.toggle('is-active', selected);
    });
    const filtered = !!activeQuery || activeFilter !== 'all';
    if (status) {
      status.hidden = !filtered;
      status.textContent = shown
        ? `Showing ${shown} service${shown === 1 ? '' : 's'}${activeQuery ? ` for “${activeQuery}”` : ''}.`
        : `No home services match${activeQuery ? ` “${activeQuery}”` : ' this filter'}. Try another search or show all services.`;
    }
    if (clear) clear.hidden = !filtered;
  }
  function submitSearch(query) {
    activeFilter = 'all';
    const target = search.category(query);
    activeQuery = target === '#services' ? query.trim() : '';
    render();
    navigate(target);
  }
  form?.addEventListener('submit', event => {
    event.preventDefault();
    submitSearch(input?.value || '');
  });
  clear?.addEventListener('click', () => {
    activeFilter = 'all';
    activeQuery = '';
    if (input) input.value = '';
    render();
    navigate('#services');
  });
  filters.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    activeQuery = '';
    render();
  }));
  document.querySelectorAll('a[href="#services"]').forEach(link => {
    link.addEventListener('click', event => {
      activeFilter = 'all';
      activeQuery = '';
      if (link.dataset.searchTerm) {
        event.preventDefault();
        if (input) input.value = link.dataset.searchTerm;
        submitSearch(link.dataset.searchTerm);
      } else render();
    });
  });
}
