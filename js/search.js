/* Search / category results with filters and sorting. */

(function () {
  const params = new URLSearchParams(location.search);
  const sortOptions = ['featured', 'price-asc', 'price-desc', 'rating', 'discount'];

  const state = {
    query: (params.get('q') || '').trim(),
    category: CATEGORIES.indexOf(params.get('category')) > -1 ? params.get('category') : '',
    deals: params.get('deals') === '1',
    sort: sortOptions.indexOf(params.get('sort')) > -1 ? params.get('sort') : 'featured',
    minRating: 0,
    price: -1,
    prime: false
  };

  const priceRanges = [
    { label: 'Under ₹500', min: 0, max: 500 },
    { label: '₹500 – ₹1,000', min: 500, max: 1000 },
    { label: '₹1,000 – ₹5,000', min: 1000, max: 5000 },
    { label: '₹5,000 – ₹20,000', min: 5000, max: 20000 },
    { label: 'Over ₹20,000', min: 20000, max: Infinity }
  ];

  const filtersEl = document.getElementById('filters');
  const resultsEl = document.getElementById('results');
  const countEl = document.getElementById('results-count');
  const titleEl = document.getElementById('results-title');
  const sortEl = document.getElementById('sort');

  sortEl.value = state.sort;

  function matchesQuery(product) {
    if (!state.query) return true;
    const haystack = (product.title + ' ' + product.brand + ' ' + product.category).toLowerCase();
    return state.query.toLowerCase().split(/\s+/).every(function (word) {
      return haystack.indexOf(word) > -1;
    });
  }

  function getResults() {
    const range = priceRanges[state.price];
    const list = PRODUCTS.filter(function (p) {
      if (!matchesQuery(p)) return false;
      if (state.category && p.category !== state.category) return false;
      if (state.deals && discountPercent(p) < 50) return false;
      if (p.rating < state.minRating) return false;
      if (state.prime && !p.prime) return false;
      if (range && (p.price < range.min || p.price >= range.max)) return false;
      return true;
    });

    const sorters = {
      'price-asc': function (a, b) { return a.price - b.price; },
      'price-desc': function (a, b) { return b.price - a.price; },
      'rating': function (a, b) { return b.rating - a.rating || b.reviews - a.reviews; },
      'discount': function (a, b) { return discountPercent(b) - discountPercent(a); }
    };
    if (sorters[state.sort]) list.sort(sorters[state.sort]);
    return list;
  }

  function option(group, value, label, active) {
    return '<li><button type="button" class="filter-option' + (active ? ' active' : '') + '"' +
      ' data-group="' + group + '" data-value="' + escapeHtml(value) + '" aria-pressed="' + active + '">' +
      label + '</button></li>';
  }

  function renderFilters() {
    filtersEl.innerHTML =
      '<div class="filter-group"><h2>Category</h2><ul>' +
        option('category', '', 'All Categories', state.category === '') +
        CATEGORIES.map(function (c) {
          return option('category', c, escapeHtml(c), state.category === c);
        }).join('') +
      '</ul></div>' +

      '<div class="filter-group"><h2>Customer Reviews</h2><ul>' +
        option('minRating', '4', starsHtml(4) + ' &amp; Up', state.minRating === 4) +
        option('minRating', '3', starsHtml(3) + ' &amp; Up', state.minRating === 3) +
        option('minRating', '0', 'Any rating', state.minRating === 0) +
      '</ul></div>' +

      '<div class="filter-group"><h2>Price</h2><ul>' +
        option('price', '-1', 'Any price', state.price === -1) +
        priceRanges.map(function (range, index) {
          return option('price', String(index), range.label, state.price === index);
        }).join('') +
      '</ul></div>' +

      '<div class="filter-group"><h2>Delivery &amp; Offers</h2>' +
        '<label class="filter-check"><input type="checkbox" id="filter-prime"' + (state.prime ? ' checked' : '') + '> ' +
          primeHtml() + ' eligible</label>' +
        '<label class="filter-check"><input type="checkbox" id="filter-deals"' + (state.deals ? ' checked' : '') + '> ' +
          'Today\'s Deals (50% off or more)</label>' +
      '</div>';
  }

  function resultHtml(product) {
    const off = discountPercent(product);
    return '<article class="result">' +
      '<a class="result-img" href="' + productUrl(product) + '" tabindex="-1" aria-hidden="true">' +
        imageHtml(product) + '</a>' +
      '<div class="result-body">' +
        '<a class="result-title" href="' + productUrl(product) + '">' + escapeHtml(product.title) + '</a>' +
        '<div class="result-rating">' + starsHtml(product.rating) +
          '<span>' + product.reviews.toLocaleString('en-IN') + '</span></div>' +
        (off >= 50 ? '<span class="deal-badge">Limited time deal</span>' : '') +
        '<div class="result-price">' + priceHtml(product) +
          '<span class="mrp">M.R.P.: <s>' + money(product.mrp) + '</s></span>' +
          '<span class="off">(' + off + '% off)</span></div>' +
        (product.prime ? primeHtml() : '') +
        '<p class="result-delivery">FREE delivery <strong>' + deliveryDate(product.prime ? 2 : 5) + '</strong></p>' +
        '<button type="button" class="btn btn-yellow btn-pill" data-add="' + product.id + '">Add to cart</button>' +
      '</div>' +
      '</article>';
  }

  function renderResults() {
    const list = getResults();

    let heading = 'All Products';
    if (state.query) heading = 'Results for "' + state.query + '"';
    else if (state.category) heading = state.category;
    else if (state.deals) heading = "Today's Deals";
    titleEl.textContent = heading;
    document.title = heading + ' – Amazon.in clone';

    countEl.innerHTML = list.length
      ? '1-' + list.length + ' of ' + list.length + ' result' + (list.length === 1 ? '' : 's') +
        (state.query ? ' for <strong class="query">"' + escapeHtml(state.query) + '"</strong>' : '')
      : 'No results';

    if (!list.length) {
      resultsEl.innerHTML =
        '<div class="empty">' +
          '<h2>No results' + (state.query ? ' for "' + escapeHtml(state.query) + '"' : '') + '</h2>' +
          '<p>Try checking your spelling, using more general terms or removing some filters.</p>' +
          '<a class="btn btn-yellow" href="search.html">Browse all products</a>' +
        '</div>';
      return;
    }
    resultsEl.innerHTML = list.map(resultHtml).join('');
  }

  filtersEl.addEventListener('click', function (event) {
    const button = event.target.closest('.filter-option');
    if (!button) return;
    const group = button.getAttribute('data-group');
    const value = button.getAttribute('data-value');
    state[group] = group === 'category' ? value : Number(value);
    renderFilters();
    renderResults();
    const again = filtersEl.querySelector('[data-group="' + group + '"][aria-pressed="true"]');
    if (again) again.focus();
  });

  filtersEl.addEventListener('change', function (event) {
    if (event.target.id === 'filter-prime') state.prime = event.target.checked;
    if (event.target.id === 'filter-deals') state.deals = event.target.checked;
    renderResults();
  });

  sortEl.addEventListener('change', function () {
    state.sort = sortEl.value;
    renderResults();
  });

  renderFilters();
  renderResults();
})();
