// Shared by the static page and Node's dependency-free search tests.
(function (root) {
  'use strict';
  function normalize(value) {
    return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function words(value) { return normalize(value).split(/\s+/).filter(Boolean); }
  function hasTerm(query, terms) {
    return words(query).some(function (word) {
      return terms.some(function (term) { return word === term || (term.length > 3 && word.indexOf(term) === 0); });
    });
  }
  function category(query) {
    if (hasTerm(query, ['loan', 'credit', 'money', 'finance'])) return '#loans';
    if (hasTerm(query, ['transport', 'moving', 'move', 'mover', 'pack', 'packing', 'shifting', 'truck', 'delivery'])) return '#transportation';
    if (hasTerm(query, ['influencer', 'brand', 'campaign', 'reel', 'creator', 'marketing', 'promotion'])) return '#influencers';
    if (hasTerm(query, ['consult', 'expert', 'legal', 'tax', 'career', 'advice', 'business'])) return '#consultation';
    return '#services';
  }
  function group(title) {
    if (hasTerm(title, ['carpenter', 'painter', 'cleaning'])) return 'home';
    if (hasTerm(title, ['mobile', 'computer', 'tv', 'refrigerator', 'washing', 'ro'])) return 'appliances';
    return 'repairs';
  }
  function matches(title, description, query) {
    var aliases = {
      'ac service': 'air conditioning cooler repair',
      'electrician': 'electrical wiring switch light fan',
      'plumber': 'plumbing tap pipe water leak',
      'carpenter': 'wood furniture door',
      'painter': 'painting wall',
      'deep cleaning': 'clean cleaner house home',
      'refrigerator repair': 'fridge cooling',
      'ro technician': 'water purifier filter'
    };
    var name = normalize(title);
    var haystack = words(name + ' ' + description + ' ' + (aliases[name] || ''));
    var ignored = ['a', 'an', 'the', 'for', 'my', 'need', 'help', 'with', 'and', 'near', 'me'];
    var tokens = words(query).filter(function (word) { return ignored.indexOf(word) === -1; });
    if (normalize(query) === 'home services') return true;
    return tokens.every(function (token) {
      return haystack.some(function (word) { return word === token || (token.length > 3 && word.indexOf(token) === 0); });
    });
  }
  var api = { normalize: normalize, category: category, group: group, matches: matches };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.EazilySearch = api;
})(typeof window !== 'undefined' ? window : globalThis);
