/* Shopping cart page. */

(function () {
  const container = document.getElementById('cart');

  function itemsLabel(count) {
    return count + ' item' + (count === 1 ? '' : 's');
  }

  function itemHtml(item) {
    const product = findProduct(item.id);
    const qtyOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) {
      return '<option value="' + n + '"' + (n === item.qty ? ' selected' : '') + '>' + n + '</option>';
    }).join('');

    return '<li class="cart-item">' +
      '<a class="cart-img" href="' + productUrl(product) + '" tabindex="-1" aria-hidden="true">' +
        imageHtml(product) + '</a>' +
      '<div class="cart-info">' +
        '<a class="cart-title" href="' + productUrl(product) + '">' + escapeHtml(product.title) + '</a>' +
        '<p class="in-stock">In stock</p>' +
        (product.prime ? '<p>' + primeHtml() + '</p>' : '') +
        '<p class="muted">Eligible for FREE Shipping</p>' +
        '<div class="cart-actions">' +
          '<label>Qty: <select data-qty="' + product.id + '" aria-label="Quantity for ' + escapeHtml(product.brand) + '">' +
            qtyOptions + '</select></label>' +
          '<button type="button" class="link-btn" data-remove="' + product.id + '">Delete</button>' +
          '<a class="link-btn" href="' + categoryUrl(product.category) + '">See more like this</a>' +
        '</div>' +
      '</div>' +
      '<div class="cart-price">' +
        '<strong>' + money(product.price * item.qty) + '</strong>' +
        (item.qty > 1 ? '<span class="muted">' + money(product.price) + ' each</span>' : '') +
      '</div>' +
      '</li>';
  }

  function render() {
    const items = Cart.items();
    const count = Cart.count();
    const subtotal = Cart.subtotal();

    if (!items.length) {
      const user = User.get();
      container.innerHTML =
        '<div class="cart-main cart-empty">' +
          '<div class="cart-empty-art" aria-hidden="true">🛒</div>' +
          '<div>' +
            '<h1>Your Amazon Cart is empty</h1>' +
            '<p><a href="search.html?deals=1">Shop today\'s deals</a></p>' +
            '<div class="cart-empty-actions">' +
              (user ? '' : '<a class="btn btn-yellow btn-pill" href="signin.html">Sign in to your account</a>') +
              '<a class="btn btn-white btn-pill" href="index.html">Continue shopping</a>' +
            '</div>' +
          '</div>' +
        '</div>';
      return;
    }

    const subtotalLine = 'Subtotal (' + itemsLabel(count) + '): <strong>' + money(subtotal) + '</strong>';

    container.innerHTML =
      '<div class="cart-main">' +
        '<div class="cart-head"><h1>Shopping Cart</h1><span class="muted">Price</span></div>' +
        '<ul class="cart-list">' + items.map(itemHtml).join('') + '</ul>' +
        '<p class="cart-subtotal">' + subtotalLine + '</p>' +
      '</div>' +
      '<aside class="cart-side" aria-label="Order summary">' +
        '<p class="free-ship"><span aria-hidden="true">✔</span> Your order is eligible for FREE Delivery.</p>' +
        '<p class="cart-subtotal" aria-live="polite">' + subtotalLine + '</p>' +
        '<button type="button" class="btn btn-yellow btn-pill btn-block" id="checkout">Proceed to Buy</button>' +
        '<p class="muted small">Demo checkout: no payment is taken and nothing is shipped.</p>' +
      '</aside>';
  }

  container.addEventListener('change', function (event) {
    const id = event.target.getAttribute('data-qty');
    if (!id) return;
    Cart.setQty(id, Number(event.target.value));
    render();
    const select = container.querySelector('[data-qty="' + id + '"]');
    if (select) select.focus();
  });

  container.addEventListener('click', function (event) {
    const removeButton = event.target.closest('[data-remove]');
    if (removeButton) {
      Cart.remove(removeButton.getAttribute('data-remove'));
      render();
      return;
    }

    if (event.target.closest('#checkout')) {
      const orders = readJSON('orders', []);
      orders.unshift({
        id: '402-' + String(Date.now()).slice(-7) + '-' + Math.floor(1000000 + Math.random() * 9000000),
        date: new Date().toISOString(),
        total: Cart.subtotal(),
        items: Cart.items()
      });
      writeJSON('orders', orders);
      Cart.clear();
      location.href = 'orders.html?placed=1';
    }
  });

  render();

  const inCart = Cart.items().map(function (item) { return item.id; });
  const suggestions = PRODUCTS.filter(function (p) {
    return inCart.indexOf(p.id) === -1;
  }).sort(function (a, b) { return b.reviews - a.reviews; }).slice(0, 10);
  renderStrip(document.getElementById('strip-suggest'), 'Recommended based on your shopping trends', suggestions);
})();
