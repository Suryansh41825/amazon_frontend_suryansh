/* Product detail page. */

(function () {
  const id = new URLSearchParams(location.search).get('id');
  const product = findProduct(id);
  const container = document.getElementById('product');

  if (!product) {
    container.innerHTML =
      '<div class="empty">' +
        '<h1>Sorry, we couldn\'t find that page</h1>' +
        '<p>The product you are looking for does not exist in this demo.</p>' +
        '<a class="btn btn-yellow" href="index.html">Go to the home page</a>' +
      '</div>';
    return;
  }

  document.title = product.title + ' – Amazon.in clone';

  const off = discountPercent(product);
  const saved = product.mrp - product.price;
  const days = product.prime ? 2 : 5;

  const qtyOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) {
    return '<option value="' + n + '">' + n + '</option>';
  }).join('');

  container.innerHTML =
    '<nav class="breadcrumb" aria-label="Breadcrumb">' +
      '<a href="index.html">Home</a><span aria-hidden="true">›</span>' +
      '<a href="' + categoryUrl(product.category) + '">' + escapeHtml(product.category) + '</a>' +
      '<span aria-hidden="true">›</span><span>' + escapeHtml(product.brand) + '</span>' +
    '</nav>' +

    '<div class="product-layout">' +
      '<div class="product-gallery">' + imageHtml(product) + '</div>' +

      '<div class="product-info">' +
        '<h1>' + escapeHtml(product.title) + '</h1>' +
        '<a class="brand-link" href="search.html?q=' + encodeURIComponent(product.brand) + '">Brand: ' +
          escapeHtml(product.brand) + '</a>' +
        '<div class="product-rating">' +
          '<span>' + product.rating.toFixed(1) + '</span>' + starsHtml(product.rating) +
          '<a href="#reviews">' + product.reviews.toLocaleString('en-IN') + ' ratings</a>' +
        '</div>' +
        (off >= 50 ? '<span class="deal-badge">Limited time deal</span>' : '') +
        '<hr>' +
        '<div class="product-price">' +
          '<span class="off-lg">-' + off + '%</span>' + priceHtml(product, true) +
        '</div>' +
        '<p class="mrp">M.R.P.: <s>' + money(product.mrp) + '</s> · You save ' + money(saved) + '</p>' +
        '<p class="tax-note">Inclusive of all taxes</p>' +
        (product.prime ? '<p>' + primeHtml() + ' FREE fast delivery</p>' : '') +

        '<ul class="perks">' +
          '<li><span aria-hidden="true">🔄</span>7 days Replacement</li>' +
          '<li><span aria-hidden="true">🚚</span>Free Delivery</li>' +
          '<li><span aria-hidden="true">🛡️</span>1 Year Warranty</li>' +
          '<li><span aria-hidden="true">💵</span>Pay on Delivery</li>' +
        '</ul>' +
        '<hr>' +
        '<h2>About this item</h2>' +
        '<ul class="about">' +
          product.about.map(function (line) { return '<li>' + escapeHtml(line) + '</li>'; }).join('') +
          '<li>Category: ' + escapeHtml(product.category) + '</li>' +
        '</ul>' +
      '</div>' +

      '<aside class="buy-box" aria-label="Buy">' +
        priceHtml(product, true) +
        '<p class="buy-delivery">FREE delivery <strong>' + deliveryDate(days) + '</strong></p>' +
        '<p class="buy-loc">Delivering to Mumbai 400001</p>' +
        '<p class="in-stock">In stock</p>' +
        '<label class="qty">Quantity: <select data-qty-for="' + product.id + '">' + qtyOptions + '</select></label>' +
        '<button type="button" class="btn btn-yellow btn-pill btn-block" data-add="' + product.id + '">Add to Cart</button>' +
        '<button type="button" class="btn btn-orange btn-pill btn-block" data-add="' + product.id + '" data-buy-now>Buy Now</button>' +
        '<dl class="buy-meta">' +
          '<dt>Ships from</dt><dd>Amazon clone</dd>' +
          '<dt>Sold by</dt><dd>' + escapeHtml(product.brand) + ' Store</dd>' +
          '<dt>Payment</dt><dd>Demo only</dd>' +
        '</dl>' +
      '</aside>' +
    '</div>';

  // ---------- Related products ----------

  let related = PRODUCTS.filter(function (p) {
    return p.category === product.category && p.id !== product.id;
  });
  const others = PRODUCTS.filter(function (p) {
    return p.category !== product.category;
  }).sort(function (a, b) { return b.reviews - a.reviews; });
  related = related.concat(others).slice(0, 10);
  renderStrip(document.getElementById('strip-related'), 'Customers who viewed this item also viewed', related);

  // ---------- Reviews ----------

  const five = Math.min(90, Math.round(product.rating * product.rating * 3.400));
  const rest = 100 - five;
  const four = Math.round(rest * 0.500);
  const three = Math.round(rest * 0.220);
  const two = Math.round(rest * 0.100);
  const one = rest - four - three - two;
  const bars = [[5, five], [4, four], [3, three], [2, two], [1, one]];

  const samples = [
    { name: 'Priya S.', stars: 5, title: 'Great value for money', text: 'Arrived a day early and works exactly as described. Packaging was good and the quality feels better than I expected at this price.' },
    { name: 'Rahul M.', stars: 4, title: 'Good product, does the job', text: 'Using it for two weeks now with no complaints. One star less only because the instructions could be clearer.' },
    { name: 'Ananya K.', stars: 5, title: 'Would buy again', text: 'Bought this as a gift and ended up ordering a second one for myself. Delivery was quick too.' }
  ];

  document.getElementById('reviews').innerHTML =
    '<div class="reviews-summary">' +
      '<h2>Customer reviews</h2>' +
      '<div class="reviews-score">' + starsHtml(product.rating) +
        '<strong>' + product.rating.toFixed(1) + ' out of 5</strong></div>' +
      '<p class="muted">' + product.reviews.toLocaleString('en-IN') + ' global ratings</p>' +
      '<div class="bars">' +
        bars.map(function (bar) {
          return '<div class="bar-row"><span>' + bar[0] + ' star</span>' +
            '<span class="bar"><span style="width:' + bar[1] + '%"></span></span>' +
            '<span>' + bar[1] + '%</span></div>';
        }).join('') +
      '</div>' +
    '</div>' +
    '<div class="reviews-list">' +
      '<h2>Top reviews from India</h2>' +
      samples.map(function (review) {
        return '<article class="review">' +
          '<div class="review-author"><span class="avatar" aria-hidden="true">' + review.name.charAt(0) + '</span>' +
            escapeHtml(review.name) + '</div>' +
          '<div class="review-head">' + starsHtml(review.stars) + '<strong>' + escapeHtml(review.title) + '</strong></div>' +
          '<p class="muted">Verified Purchase</p>' +
          '<p>' + escapeHtml(review.text) + '</p>' +
          '</article>';
      }).join('') +
    '</div>';
})();
