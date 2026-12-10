/* Home page: hero carousel, category cards and product strips. */

(function () {
  // ---------- Hero carousel ----------

  const slides = [
    {
      kicker: 'Mega Electronics Days',
      title: 'Up to 60% off headphones, smartwatches & more',
      note: 'Top deals on the gadgets you love',
      art: ['🎧', '⌚', '📱'],
      colors: ['#0f6e8c', '#58c1d4'],
      link: categoryUrl('Electronics')
    },
    {
      kicker: 'Home Makeover Sale',
      title: 'Refresh every room, starting ₹499',
      note: 'Furniture, kitchen essentials and décor',
      art: ['🛋️', '🪴', '☕'],
      colors: ['#8a5a2b', '#e9b872'],
      link: categoryUrl('Home & Kitchen')
    },
    {
      kicker: 'Fresh Fashion Arrivals',
      title: 'New season styles from ₹399',
      note: 'Shoes, bags, sunglasses and everyday wear',
      art: ['👟', '👜', '🕶️'],
      colors: ['#a3325c', '#f2a0b7'],
      link: categoryUrl('Fashion')
    },
    {
      kicker: 'Work & Play',
      title: 'Laptops and accessories, up to 55% off',
      note: 'Thin laptops, keyboards, mice and storage',
      art: ['💻', '⌨️', '🖱️'],
      colors: ['#3d3a8c', '#9a9be8'],
      link: categoryUrl('Computers')
    }
  ];

  const hero = document.getElementById('hero');
  hero.innerHTML =
    '<div class="hero-track">' +
      slides.map(function (slide, index) {
        return '<a class="hero-slide" href="' + slide.link + '" aria-label="' + escapeHtml(slide.title) + '"' +
          ' style="--c1:' + slide.colors[0] + ';--c2:' + slide.colors[1] + '"' +
          (index === 0 ? '' : ' tabindex="-1"') + '>' +
          '<div class="hero-copy">' +
            '<p class="hero-kicker">' + escapeHtml(slide.kicker) + '</p>' +
            '<p class="hero-title">' + escapeHtml(slide.title) + '</p>' +
            '<p class="hero-note">' + escapeHtml(slide.note) + '</p>' +
          '</div>' +
          '<div class="hero-art" aria-hidden="true">' +
            slide.art.map(function (emoji) { return '<span>' + emoji + '</span>'; }).join('') +
          '</div>' +
        '</a>';
      }).join('') +
    '</div>' +
    '<button type="button" class="hero-arrow prev" aria-label="Previous slide">‹</button>' +
    '<button type="button" class="hero-arrow next" aria-label="Next slide">›</button>';

  const track = hero.querySelector('.hero-track');
  const slideEls = hero.querySelectorAll('.hero-slide');
  let current = 0;
  let timer = null;

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + current * 100 + '%)';
    slideEls.forEach(function (el, i) {
      if (i === current) el.removeAttribute('tabindex');
      else el.setAttribute('tabindex', '-1');
    });
  }

  function startAuto() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stopAuto();
    timer = setInterval(function () { goTo(current + 1); }, 6000);
  }

  function stopAuto() {
    clearInterval(timer);
  }

  hero.querySelector('.prev').addEventListener('click', function () { goTo(current - 1); startAuto(); });
  hero.querySelector('.next').addEventListener('click', function () { goTo(current + 1); startAuto(); });
  hero.addEventListener('mouseenter', stopAuto);
  hero.addEventListener('mouseleave', startAuto);
  hero.addEventListener('focusin', stopAuto);
  hero.addEventListener('focusout', startAuto);
  startAuto();

  // ---------- Category cards ----------

  function tile(id, label) {
    const product = findProduct(id);
    return '<a class="tile" href="' + productUrl(product) + '">' +
      imageHtml(product) + '<span>' + escapeHtml(label) + '</span></a>';
  }

  function quadCard(title, tiles, linkText, link) {
    return '<article class="card">' +
      '<h2>' + escapeHtml(title) + '</h2>' +
      '<div class="quad">' + tiles.map(function (t) { return tile(t[0], t[1]); }).join('') + '</div>' +
      '<a class="card-link" href="' + link + '">' + escapeHtml(linkText) + '</a>' +
      '</article>';
  }

  function singleCard(title, id, linkText, link) {
    const product = findProduct(id);
    return '<article class="card">' +
      '<h2>' + escapeHtml(title) + '</h2>' +
      '<a class="single" href="' + productUrl(product) + '" aria-label="' + escapeHtml(product.title) + '">' +
        imageHtml(product) + '</a>' +
      '<a class="card-link" href="' + link + '">' + escapeHtml(linkText) + '</a>' +
      '</article>';
  }

  function signInCard() {
    const user = User.get();
    const top = user
      ? '<h2>Welcome back, ' + escapeHtml(user.name) + '</h2>' +
        '<a class="btn btn-yellow btn-block" href="orders.html">Your Orders</a>'
      : '<h2>Make this demo your own</h2>' +
        '<a class="btn btn-yellow btn-block" href="signin.html">Try a demo profile</a>';
    return '<div class="card-stack">' +
      '<article class="card card-signin">' + top + '</article>' +
      '<a class="promo" href="search.html?deals=1">' +
        '<span class="promo-emoji" aria-hidden="true">🏷️</span>' +
        '<span><strong>Today\'s Deals</strong><br>Save up to 78% on top picks</span>' +
      '</a>' +
      '</div>';
  }

  document.getElementById('cards-top').innerHTML = [
    quadCard('Up to 60% off | Electronics & accessories',
      [['e1', 'Headphones'], ['e3', 'Smartwatches'], ['e5', 'Smart speakers'], ['e2', 'Smartphones']],
      'See all offers', categoryUrl('Electronics')),
    quadCard('Revamp your home in style',
      [['h3', 'Sofas & seating'], ['h4', 'Planters & décor'], ['h1', 'Coffee makers'], ['h2', 'Cookware']],
      'Explore all', categoryUrl('Home & Kitchen')),
    quadCard('Starting ₹399 | Fashion for everyone',
      [['f1', 'T-shirts'], ['f2', 'Running shoes'], ['f3', 'Handbags'], ['f4', 'Sunglasses']],
      'See all deals', categoryUrl('Fashion')),
    signInCard()
  ].join('');

  document.getElementById('cards-bottom').innerHTML = [
    singleCard('Laptops for work & play', 'c1', 'Shop computers', categoryUrl('Computers')),
    quadCard('Best Sellers in Books',
      [['b3', 'Self-help'], ['b1', 'Fiction'], ['b2', 'Programming'], ['b4', 'Cookbooks']],
      'See more', categoryUrl('Books')),
    quadCard('Gear up for fitness',
      [['s2', 'Dumbbells'], ['s4', 'Bicycles'], ['s3', 'Badminton'], ['s1', 'Football']],
      'See more', categoryUrl('Sports')),
    quadCard('Toys, games & beauty picks',
      [['t2', 'Controllers'], ['t3', 'Soft toys'], ['t1', 'Puzzles'], ['be1', 'Make-up']],
      'See more', categoryUrl('Toys & Games'))
  ].join('');

  // ---------- Product strips ----------

  const byDiscount = PRODUCTS.slice().sort(function (a, b) {
    return discountPercent(b) - discountPercent(a);
  });
  renderStrip(document.getElementById('strip-deals'), "Today's Deals", byDiscount.slice(0, 12),
    { deals: true, link: 'search.html?deals=1' });

  const tech = PRODUCTS.filter(function (p) {
    return p.category === 'Electronics' || p.category === 'Computers';
  }).sort(function (a, b) { return b.reviews - a.reviews; });
  renderStrip(document.getElementById('strip-tech'), 'Best Sellers in Electronics & Computers', tech,
    { link: categoryUrl('Electronics') });

  const topRated = PRODUCTS.slice().sort(function (a, b) {
    return b.rating - a.rating || b.reviews - a.reviews;
  });
  renderStrip(document.getElementById('strip-rated'), 'Top rated by customers', topRated.slice(0, 12),
    { link: 'search.html?sort=rating' });
})();
