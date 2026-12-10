/* Shared helpers, cart storage, header and footer for every page. */

// ---------- Small helpers ----------

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function money(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function discountPercent(product) {
  return Math.round((1 - product.price / product.mrp) * 100);
}

function findProduct(id) {
  return PRODUCTS.find(function (p) { return p.id === id; });
}

function productUrl(product) {
  return 'product.html?id=' + encodeURIComponent(product.id);
}

function categoryUrl(category) {
  return 'search.html?category=' + encodeURIComponent(category);
}

function deliveryDate(daysFromNow) {
  const date = new Date();
  date.setDate(date.getDate() + (daysFromNow || 2));
  return date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
}

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    /* storage unavailable: the page still works for this visit */
  }
}

// ---------- Reusable bits of markup ----------

function imageHtml(product, extraClass) {
  return '<div class="pimg ' + (extraClass || '') + '" style="--bg:' + product.bg + '">' +
    '<span aria-hidden="true">' + product.emoji + '</span></div>';
}

function starsHtml(rating) {
  return '<span class="stars" style="--r:' + rating + '" role="img" aria-label="' +
    rating + ' out of 5 stars"></span>';
}

function priceHtml(product, large) {
  return '<span class="price' + (large ? ' price-lg' : '') + '">' +
    '<span class="price-sym">₹</span>' +
    '<span class="price-whole">' + product.price.toLocaleString('en-IN') + '</span></span>';
}

function primeHtml() {
  return '<span class="prime" aria-label="Prime"><span class="prime-tick">✓</span>prime</span>';
}

function logoHtml(dark) {
  return '<span class="logo' + (dark ? ' logo-dark' : '') + '">' +
    '<span class="logo-word">amazon</span><span class="logo-tld">.in</span>' +
    '<svg class="logo-smile" viewBox="0 0 100 22" aria-hidden="true">' +
    '<path d="M4 4 C 30 22, 66 22, 90 6" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M82 2 L95 4 L88 15" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg></span>';
}

// ---------- Cart ----------

const Cart = {
  items: function () {
    return readJSON('cart', []).filter(function (item) {
      return findProduct(item.id) && item.qty > 0;
    });
  },
  save: function (items) {
    writeJSON('cart', items);
    updateCartCount();
  },
  add: function (id, qty) {
    const items = Cart.items();
    const existing = items.find(function (item) { return item.id === id; });
    if (existing) {
      existing.qty = Math.min(10, existing.qty + (qty || 1));
    } else {
      items.push({ id: id, qty: qty || 1 });
    }
    Cart.save(items);
  },
  setQty: function (id, qty) {
    const items = Cart.items();
    const existing = items.find(function (item) { return item.id === id; });
    if (existing) existing.qty = qty;
    Cart.save(items);
  },
  remove: function (id) {
    Cart.save(Cart.items().filter(function (item) { return item.id !== id; }));
  },
  clear: function () {
    Cart.save([]);
  },
  count: function () {
    return Cart.items().reduce(function (sum, item) { return sum + item.qty; }, 0);
  },
  subtotal: function () {
    return Cart.items().reduce(function (sum, item) {
      return sum + findProduct(item.id).price * item.qty;
    }, 0);
  }
};

function updateCartCount() {
  const badge = document.querySelector('.nav-cart-count');
  if (badge) badge.textContent = Cart.count();
}

// ---------- Signed-in user (demo only) ----------

const User = {
  get: function () { return readJSON('user', null); },
  set: function (user) { writeJSON('user', user); },
  signOut: function () {
    try { localStorage.removeItem('user'); } catch (err) { /* ignore */ }
  }
};

// ---------- Toast ----------

let toastTimer;

function showToast(product) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  }
  toast.innerHTML =
    imageHtml(product, 'toast-img') +
    '<div><strong><span class="toast-tick">✓</span> Added to Cart</strong>' +
    '<a href="cart.html">Go to Cart (' + Cart.count() + ')</a></div>';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 3000);
}

// ---------- Header ----------

function renderHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const params = new URLSearchParams(location.search);
  const currentQuery = params.get('q') || '';
  const currentCategory = params.get('category') || '';
  const user = User.get();

  const categoryOptions = CATEGORIES.map(function (c) {
    return '<option value="' + escapeHtml(c) + '"' + (c === currentCategory ? ' selected' : '') + '>' +
      escapeHtml(c) + '</option>';
  }).join('');

  const subLinks = CATEGORIES.map(function (c) {
    return '<a href="' + categoryUrl(c) + '">' + escapeHtml(c) + '</a>';
  }).join('');

  header.innerHTML =
    '<a class="skip-link" href="#main">Skip to main content</a>' +
    '<div class="nav-top">' +
      '<a class="nav-item nav-logo" href="index.html" aria-label="Home">' + logoHtml() + '</a>' +
      '<a class="nav-item nav-loc" href="#" data-noop>' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.800 7-13a7 7 0 0 0-7-7zm0 9.500A2.500 2.500 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5z"/></svg>' +
        '<span><span class="nav-line1">Delivering to Mumbai 400001</span><span class="nav-line2">Update location</span></span>' +
      '</a>' +
      '<form class="nav-search" action="search.html" role="search">' +
        '<select name="category" aria-label="Search in">' +
          '<option value="">All</option>' + categoryOptions +
        '</select>' +
        '<input type="search" name="q" placeholder="Search Amazon.in" aria-label="Search Amazon.in" value="' + escapeHtml(currentQuery) + '" autocomplete="off">' +
        '<button type="submit" aria-label="Search">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" d="M10.500 17a6.500 6.500 0 1 1 0-13 6.500 6.500 0 0 1 0 13zm5-1.500L21 21"/></svg>' +
        '</button>' +
      '</form>' +
      '<a class="nav-item nav-lang" href="#" data-noop><span class="flag" aria-hidden="true"></span><span class="nav-line2">EN</span></a>' +
      '<a class="nav-item nav-account" href="signin.html">' +
        '<span class="nav-line1">Hello, ' + escapeHtml(user ? user.name : 'sign in') + '</span>' +
        '<span class="nav-line2">Account &amp; Lists</span>' +
      '</a>' +
      '<a class="nav-item nav-orders" href="orders.html">' +
        '<span class="nav-line1">Returns</span><span class="nav-line2">&amp; Orders</span>' +
      '</a>' +
      '<a class="nav-item nav-cart" href="cart.html" aria-label="Cart">' +
        '<span class="nav-cart-icon">' +
          '<span class="nav-cart-count">0</span>' +
          '<svg viewBox="0 0 40 32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" d="M2 4h6l5 17h18l4-12H11"/><circle cx="16" cy="27" r="2.600" fill="currentColor"/><circle cx="29" cy="27" r="2.600" fill="currentColor"/></svg>' +
        '</span>' +
        '<span class="nav-line2">Cart</span>' +
      '</a>' +
    '</div>' +
    '<nav class="nav-sub" aria-label="Departments">' +
      '<button type="button" class="nav-all" aria-haspopup="dialog">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" stroke-width="2.400" stroke-linecap="round" d="M3 6h18M3 12h18M3 18h18"/></svg>All' +
      '</button>' +
      '<a href="search.html?deals=1">Today\'s Deals</a>' +
      subLinks +
    '</nav>';

  updateCartCount();
  renderDrawer(user);

  header.querySelector('.nav-all').addEventListener('click', openDrawer);
}

// ---------- Side drawer ("All" menu) ----------

function renderDrawer(user) {
  const drawer = document.createElement('div');
  drawer.className = 'drawer';
  drawer.hidden = true;
  drawer.innerHTML =
    '<div class="drawer-backdrop" data-close></div>' +
    '<div class="drawer-panel" role="dialog" aria-modal="true" aria-label="All departments">' +
      '<a class="drawer-head" href="signin.html">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4.500" fill="currentColor"/><path fill="currentColor" d="M3 21c0-5 4-8 9-8s9 3 9 8z"/></svg>' +
        'Hello, ' + escapeHtml(user ? user.name : 'sign in') +
      '</a>' +
      '<div class="drawer-body">' +
        '<h3>Trending</h3>' +
        '<a href="search.html?deals=1">Today\'s Deals</a>' +
        '<a href="search.html?sort=rating">Top Rated</a>' +
        '<a href="search.html">All Products</a>' +
        '<h3>Shop by Category</h3>' +
        CATEGORIES.map(function (c) {
          return '<a href="' + categoryUrl(c) + '">' + escapeHtml(c) + '</a>';
        }).join('') +
        '<h3>Help &amp; Settings</h3>' +
        '<a href="signin.html">Your Account</a>' +
        '<a href="orders.html">Your Orders</a>' +
        '<a href="cart.html">Your Cart</a>' +
      '</div>' +
    '</div>' +
    '<button type="button" class="drawer-close" data-close aria-label="Close menu">✕</button>';
  document.body.appendChild(drawer);

  drawer.addEventListener('click', function (event) {
    if (event.target.closest('[data-close]')) closeDrawer();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !drawer.hidden) closeDrawer();
  });
}

function openDrawer() {
  const drawer = document.querySelector('.drawer');
  drawer.hidden = false;
  document.body.classList.add('no-scroll');
  requestAnimationFrame(function () { drawer.classList.add('open'); });
  drawer.querySelector('.drawer-close').focus();
}

function closeDrawer() {
  const drawer = document.querySelector('.drawer');
  drawer.classList.remove('open');
  document.body.classList.remove('no-scroll');
  setTimeout(function () { drawer.hidden = true; }, 200);
  const trigger = document.querySelector('.nav-all');
  if (trigger) trigger.focus();
}

// ---------- Footer ----------

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;

  const columns = [
    ['Get to Know Us', ['About this project', 'Careers', 'Press Releases', 'Amazon Science']],
    ['Connect with Us', ['Facebook', 'Twitter', 'Instagram']],
    ['Make Money with Us', ['Sell on Amazon', 'Become an Affiliate', 'Advertise Your Products', 'Fulfilment by Amazon']],
    ['Let Us Help You', ['Your Account', 'Returns Centre', 'Amazon App Download', 'Help']]
  ];

  footer.innerHTML =
    '<button type="button" class="back-to-top">Back to top</button>' +
    '<div class="footer-links">' +
      columns.map(function (column) {
        return '<div><h3>' + column[0] + '</h3><ul>' +
          column[1].map(function (label) {
            return '<li><a href="#" data-noop>' + label + '</a></li>';
          }).join('') + '</ul></div>';
      }).join('') +
    '</div>' +
    '<div class="footer-bottom">' +
      '<a href="index.html" aria-label="Home">' + logoHtml() + '</a>' +
      '<p>Practice project for learning front-end development. Not affiliated with Amazon. Products, prices and orders are not real.</p>' +
    '</div>';

  footer.querySelector('.back-to-top').addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---------- Horizontal product strips ----------

function stripCardHtml(product, showDeal) {
  const deal = showDeal
    ? '<div class="deal-row"><span class="deal-badge">' + discountPercent(product) + '% off</span>' +
      '<span class="deal-text">Limited time deal</span></div>'
    : '<div class="strip-rating">' + starsHtml(product.rating) +
      '<span>' + product.reviews.toLocaleString('en-IN') + '</span></div>';

  return '<a class="strip-card" href="' + productUrl(product) + '">' +
    imageHtml(product) +
    deal +
    '<div class="strip-price">' + priceHtml(product) +
      '<span class="mrp">M.R.P.: <s>' + money(product.mrp) + '</s></span></div>' +
    '<p class="strip-title">' + escapeHtml(product.title) + '</p>' +
    '</a>';
}

function renderStrip(element, title, products, options) {
  if (!element) return;
  const opts = options || {};
  element.innerHTML =
    '<div class="strip-head"><h2>' + escapeHtml(title) + '</h2>' +
      (opts.link ? '<a href="' + opts.link + '">See all</a>' : '') + '</div>' +
    '<div class="strip-wrap">' +
      '<button type="button" class="strip-arrow prev" aria-label="Scroll left">‹</button>' +
      '<div class="strip-track">' +
        products.map(function (p) { return stripCardHtml(p, opts.deals); }).join('') +
      '</div>' +
      '<button type="button" class="strip-arrow next" aria-label="Scroll right">›</button>' +
    '</div>';

  const track = element.querySelector('.strip-track');
  const prev = element.querySelector('.prev');
  const next = element.querySelector('.next');

  // Only show an arrow when there is something to scroll to in that direction.
  function updateArrows() {
    prev.hidden = track.scrollLeft <= 4;
    next.hidden = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  }

  prev.addEventListener('click', function () {
    track.scrollBy({ left: -track.clientWidth * 0.8, behavior: 'smooth' });
  });
  next.addEventListener('click', function () {
    track.scrollBy({ left: track.clientWidth * 0.8, behavior: 'smooth' });
  });
  track.addEventListener('scroll', updateArrows);
  window.addEventListener('resize', updateArrows);
  updateArrows();
}

// ---------- Page-wide behaviour ----------

document.addEventListener('click', function (event) {
  // Placeholder links that have nowhere to go in this demo.
  if (event.target.closest('[data-noop]')) {
    event.preventDefault();
    return;
  }

  const addButton = event.target.closest('[data-add]');
  if (addButton) {
    event.preventDefault();
    const product = findProduct(addButton.getAttribute('data-add'));
    if (!product) return;
    const qtySelect = document.querySelector('[data-qty-for="' + product.id + '"]');
    Cart.add(product.id, qtySelect ? Number(qtySelect.value) : 1);
    if (addButton.hasAttribute('data-buy-now')) {
      location.href = 'cart.html';
    } else {
      showToast(product);
    }
  }
});

renderHeader();
renderFooter();
