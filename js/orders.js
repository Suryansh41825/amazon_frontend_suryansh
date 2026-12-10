/* Orders page: shows demo orders placed from the cart. */

(function () {
  const container = document.getElementById('orders');
  const justPlaced = new URLSearchParams(location.search).get('placed') === '1';

  const orders = readJSON('orders', []).map(function (order) {
    return {
      id: order.id,
      date: order.date,
      total: order.total,
      items: (order.items || []).filter(function (item) { return findProduct(item.id); })
    };
  }).filter(function (order) { return order.items.length; });

  let html = '';

  if (justPlaced && orders.length) {
    html +=
      '<div class="order-success" role="status">' +
        '<span class="order-success-icon" aria-hidden="true">✓</span>' +
        '<div><h2>Order placed, thank you!</h2>' +
        '<p>This is a demo order. Estimated delivery: <strong>' + deliveryDate(2) + '</strong>.</p></div>' +
      '</div>';
  }

  html += '<h1>Your Orders</h1>';

  if (!orders.length) {
    html +=
      '<div class="empty">' +
        '<h2>You have not placed any orders yet</h2>' +
        '<p>Add something to your cart and choose "Proceed to Buy" to see it here.</p>' +
        '<a class="btn btn-yellow" href="index.html">Start shopping</a>' +
      '</div>';
  } else {
    html += orders.map(function (order) {
      const placed = new Date(order.date).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'long', year: 'numeric'
      });
      return '<article class="order">' +
        '<header class="order-head">' +
          '<div><span>Order placed</span><strong>' + placed + '</strong></div>' +
          '<div><span>Total</span><strong>' + money(order.total) + '</strong></div>' +
          '<div><span>Ship to</span><strong>Mumbai 400001</strong></div>' +
          '<div class="order-id"><span>Order #</span><strong>' + escapeHtml(order.id) + '</strong></div>' +
        '</header>' +
        '<ul class="order-items">' +
          order.items.map(function (item) {
            const product = findProduct(item.id);
            return '<li>' +
              '<a class="order-img" href="' + productUrl(product) + '" tabindex="-1" aria-hidden="true">' +
                imageHtml(product) + '</a>' +
              '<div>' +
                '<a href="' + productUrl(product) + '">' + escapeHtml(product.title) + '</a>' +
                '<p class="muted">Qty: ' + item.qty + ' · ' + money(product.price) + ' each</p>' +
                '<button type="button" class="btn btn-yellow btn-pill" data-add="' + product.id + '">Buy it again</button>' +
              '</div>' +
              '</li>';
          }).join('') +
        '</ul>' +
        '</article>';
    }).join('');
  }

  container.innerHTML = html;
})();
