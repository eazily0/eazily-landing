// Test the real controllers with a tiny DOM fixture. No browser, network, or live writes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const search = require('../assets/search.js');
let checks = 0;
function check(condition, message) { assert.ok(condition, message); checks++; }
async function load(name) {
  const source = fs.readFileSync(path.join(__dirname, '../assets/js', name), 'utf8');
  return import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
}
class Element {
  constructor(textContent = '') {
    this.textContent = textContent; this.hidden = false; this.dataset = {};
    this.attributes = {}; this.listeners = {}; this.children = {};
    this.classList = { toggle: (name, value) => { this.attributes[name] = value; } };
    this.innerHTML = 'Notify me <svg></svg>'; this.value = ''; this.disabled = false;
  }
  addEventListener(name, fn) { this.listeners[name] = fn; }
  async fire(name, extra = {}) { return this.listeners[name]?.({ preventDefault() {}, ...extra }); }
  querySelector(selector) { return this.children[selector] || null; }
  setAttribute(name, value) { this.attributes[name] = value; }
  removeAttribute(name) { delete this.attributes[name]; }
  focus() { this.focused = true; }
  scrollIntoView() { this.scrolled = true; }
  reportValidity() { return true; }
  contains(target) { return target === this; }
}
function fixture() {
  const ids = Object.fromEntries(['service-search','service-query','search-results','clear-search','services','loans','transportation','consultation','influencers','waitlist-form','waitlist-note','waitlist-email','mobile-menu','year'].map(id => [id, new Element()]));
  const cards = ['AC Service','Electrician','Plumber','Deep Cleaning','Refrigerator Repair'].map(title => {
    const card = new Element();
    card.children.h3 = new Element(title);
    card.children.p = new Element('Repair and service');
    return card;
  });
  const filters = ['all','repairs','home','appliances'].map(filter => {
    const element = new Element(); element.dataset.filter = filter; return element;
  });
  const filterGroup = new Element();
  const toggle = new Element();
  ids['mobile-menu'].hidden = true;
  ids['waitlist-form'].children.button = new Element();
  ids['waitlist-email'].value = 'person@example.com';
  const document = new Element();
  document.getElementById = id => ids[id];
  document.querySelector = selector => selector.startsWith('#') ? ids[selector.slice(1)] : ({ '.menu-toggle': toggle, '.service-filters': filterGroup }[selector] || null);
  document.querySelectorAll = selector => ({ '.service-card': cards, '[data-filter]': filters, 'a[href="#services"]': [] }[selector] || []);
  let writes = 0;
  const window = {
    matchMedia: () => ({ matches: true, addEventListener() {} }),
    setTimeout: () => 1, clearTimeout() {},
    fetch: async () => { writes++; return { ok: true }; },
  };
  return { ids, cards, filters, document, window, toggle, writes: () => writes };
}
(async () => {
  const { initializeServiceDiscovery } = await load('service-discovery.js');
  const discovery = fixture();
  initializeServiceDiscovery(discovery.document, discovery.window, search);
  discovery.ids['service-query'].value = 'AC repair';
  await discovery.ids['service-search'].fire('submit');
  check(discovery.cards.filter(card => !card.hidden).length === 1, 'Multi-word search filters cards');
  check(discovery.ids.services.scrolled, 'Search navigates to results');
  check(discovery.ids['search-results'].textContent.includes('1 service'), 'Search announces count');
  await discovery.filters[3].fire('click');
  check(discovery.cards.filter(card => !card.hidden).length === 1, 'Appliance filter works');
  check(discovery.filters[3].attributes['aria-pressed'] === 'true', 'Filter exposes selected state');
  discovery.ids['service-query'].value = 'brand promotion';
  await discovery.ids['service-search'].fire('submit');
  check(discovery.ids.influencers.scrolled, 'Promotion routes to brands, not RO technician');
  check(discovery.cards.every(card => !card.hidden), 'Category navigation restores catalogue');
  discovery.ids['service-query'].value = '<img src=x onerror=alert(1)>';
  await discovery.ids['service-search'].fire('submit');
  check(discovery.cards.every(card => card.hidden), 'Unknown search has an empty state');
  check(discovery.ids['search-results'].textContent.includes('<img'), 'Query is assigned as text, not HTML');
  await discovery.ids['clear-search'].fire('click');
  check(discovery.cards.every(card => !card.hidden), 'Clear restores services');

  const { initializeNavigation } = await load('site-navigation.js');
  const navigation = fixture();
  initializeNavigation(navigation.document, navigation.window);
  await navigation.toggle.fire('click');
  check(!navigation.ids['mobile-menu'].hidden, 'Mobile menu opens');
  check(navigation.toggle.attributes['aria-expanded'] === 'true', 'Menu expansion is exposed');
  await navigation.document.fire('keydown', { key: 'Escape' });
  check(navigation.ids['mobile-menu'].hidden && navigation.toggle.focused, 'Escape closes and restores focus');

  const { initializeWaitlist, getWaitlistConfiguration } = await load('waitlist-signup.js');
  check(getWaitlistConfiguration(null) === null, 'Missing configuration rejected');
  check(getWaitlistConfiguration({ supabaseUrl: 'https://YOUR-PROJECT.supabase.co', supabaseAnonKey: 'YOUR_KEY' }) === null, 'Placeholders rejected');
  check(getWaitlistConfiguration({ supabaseUrl: 'javascript:alert(1)', supabaseAnonKey: 'key' }) === null, 'Non-HTTPS endpoint rejected');
  const signup = fixture();
  initializeWaitlist(signup.document, signup.window);
  await signup.ids['waitlist-form'].fire('submit');
  check(signup.writes() === 0, 'Unconfigured signup makes no request');
  check(!signup.ids['waitlist-form'].hidden && signup.ids['waitlist-note'].textContent.includes('not been saved'), 'Missing configuration never shows false success');
  signup.window.EAZILY_CONFIG = { supabaseUrl: 'https://example.supabase.co', supabaseAnonKey: 'test-public-key' };
  signup.window.fetch = async () => { throw new Error('offline'); };
  await signup.ids['waitlist-form'].fire('submit');
  check(!signup.ids['waitlist-form'].hidden && signup.ids['waitlist-note'].textContent.includes('could not be saved'), 'Network failure retains form');
  check(!signup.ids['waitlist-form'].children.button.disabled, 'Failure allows retry');
  signup.window.fetch = async () => ({ ok: true });
  await signup.ids['waitlist-form'].fire('submit');
  check(signup.ids['waitlist-form'].hidden && signup.ids['waitlist-note'].focused, 'Only server success confirms and focuses status');
  console.log(`${checks} component behavior checks passed.`);
})().catch(error => { console.error(error); process.exitCode = 1; });
