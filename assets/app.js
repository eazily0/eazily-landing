// Eazily landing — small progressive enhancements only.

(function () {
  'use strict';

  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        menu.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.hidden) {
        menu.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  var searchForm = document.getElementById('service-search');
  var searchInput = document.getElementById('service-query');
  var searchStatus = document.getElementById('search-results');
  var clearSearch = document.getElementById('clear-search');
  var serviceCards = Array.prototype.slice.call(document.querySelectorAll('.services-grid li'));
  var search = window.EazilySearch;
  var filters = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var activeFilter = 'all';
  serviceCards.forEach(function (card) {
    var title = card.querySelector('h3').textContent;
    card.dataset.group = search.group(title);
    var enquiry = document.createElement('a');
    enquiry.className = 'service-enquiry';
    enquiry.href = 'mailto:contact@eazily.online?subject=' + encodeURIComponent(title + ' enquiry');
    enquiry.textContent = 'Enquire';
    enquiry.setAttribute('aria-label', 'Enquire about ' + title);
    card.appendChild(enquiry);
  });

  function scrollToTarget(selector) {
    var target = document.querySelector(selector);
    if (target) target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  function filterServices(query) {
    var q = query.toLowerCase().trim();
    var shown = 0;
    serviceCards.forEach(function (card) {
      var match = (!q || search.matches(card.querySelector('h3').textContent, card.querySelector('p').textContent, q)) &&
        (activeFilter === 'all' || card.dataset.group === activeFilter);
      card.hidden = !match;
      if (match) shown += 1;
    });
    if (searchStatus) {
      searchStatus.hidden = !q && activeFilter === 'all';
      searchStatus.textContent = q ? (shown ? 'Showing ' + shown + ' service' + (shown === 1 ? '' : 's') + ' for “' + query.trim() + '”.' : 'No home services match “' + query.trim() + '”. Try another search or show all services.') : 'Showing ' + shown + ' services.';
    }
    if (clearSearch) clearSearch.hidden = !q && activeFilter === 'all';
    return shown;
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var query = searchInput.value || '';
      var q = query.toLowerCase().trim();
      activeFilter = 'all';
      updateFilters();
      var target = search.category(q);
      if (q && target !== '#services') {
        filterServices('');
        scrollToTarget(target);
      } else {
        filterServices(query);
        scrollToTarget('#services');
      }
    });
  }

  if (clearSearch && searchInput) {
    clearSearch.addEventListener('click', function () {
      searchInput.value = '';
      activeFilter = 'all';
      updateFilters();
      filterServices('');
      scrollToTarget('#services');
    });
  }

  function updateFilters() {
    filters.forEach(function (button) {
      var selected = button.dataset.filter === activeFilter;
      button.setAttribute('aria-pressed', String(selected));
      button.classList.toggle('active', selected);
    });
  }
  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      activeFilter = button.dataset.filter;
      updateFilters();
      filterServices('');
    });
  });
  document.querySelectorAll('a[href="#services"]').forEach(function (link) {
    link.addEventListener('click', function () {
      activeFilter = 'all';
      updateFilters();
      filterServices('');
    });
  });

  var form = document.getElementById('waitlist-form');
  var note = document.getElementById('waitlist-note');
  var emailInput = document.getElementById('waitlist-email');
  var sending = false;
  if (form && note) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (sending) return;
      if (!form.reportValidity()) return;
      var cfg = window.EAZILY_CONFIG || null;
      var base = cfg && cfg.supabaseUrl ? String(cfg.supabaseUrl).replace(/\/+$/, '') : '';
      var button = form.querySelector('button');
      var email = emailInput ? emailInput.value.trim() : '';

      if (!base || !cfg.supabaseAnonKey || /YOUR[-_]/i.test(base + cfg.supabaseAnonKey)) {
        note.textContent = 'The launch list is unavailable right now. Email contact@eazily.online for launch updates. Your email has not been saved.';
        note.hidden = false;
        return;
      }

      button.disabled = true;
      button.textContent = 'Sending…';
      sending = true;
      note.hidden = true;
      form.setAttribute('aria-busy', 'true');
      var abort = new AbortController();
      var timeout = window.setTimeout(function () { abort.abort(); }, 12000);

      fetch(base + '/rest/v1/waitlist_signups', {
        method: 'POST',
        signal: abort.signal,
        headers: {
          'apikey': cfg.supabaseAnonKey,
          'Authorization': 'Bearer ' + cfg.supabaseAnonKey,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({ email: email, source: 'landing' })
      }).then(function (response) {
        if (response.status === 201 || response.ok) {
          form.hidden = true;
          note.textContent = 'Thanks — we’ll email you when the app launches.';
          note.hidden = false;
        } else {
          throw new Error('signup rejected');
        }
      }).catch(function () {
        note.textContent = 'Your email could not be saved. Try again or email contact@eazily.online.';
        note.hidden = false;
      }).finally(function () {
        window.clearTimeout(timeout);
        button.disabled = false;
        button.textContent = 'Notify me';
        sending = false;
        form.removeAttribute('aria-busy');
      });
    });
  }
})();
