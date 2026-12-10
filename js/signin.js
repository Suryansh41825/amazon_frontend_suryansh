/* Demo sign-in: stores a display name in localStorage only. */

(function () {
  const box = document.getElementById('auth-box');
  document.getElementById('auth-logo').innerHTML = logoHtml(true);

  function renderSignedIn(user) {
    box.innerHTML =
      '<h1>Hello, ' + escapeHtml(user.name) + '</h1>' +
      '<p>You are signed in to this demo.</p>' +
      '<a class="btn btn-yellow btn-block" href="index.html">Continue shopping</a>' +
      '<a class="btn btn-white btn-block" href="orders.html">Your Orders</a>' +
      '<button type="button" class="btn btn-white btn-block" id="sign-out">Sign out</button>';

    document.getElementById('sign-out').addEventListener('click', function () {
      User.signOut();
      renderForm();
    });
  }

  function renderForm() {
    box.innerHTML =
      '<h1>Try a demo profile</h1>' +
      '<p>Pick a display name to personalise the storefront. No real account is created.</p>' +
      '<form id="signin-form">' +
        '<label for="name">Display name</label>' +
        '<input id="name" type="text" placeholder="e.g. Demo Shopper" maxlength="20" autocomplete="off">' +
        '<button type="submit" class="btn btn-yellow btn-block">Continue as guest</button>' +
      '</form>';

    document.getElementById('signin-form').addEventListener('submit', function (event) {
      event.preventDefault();
      const name = document.getElementById('name').value.trim();
      User.set({ name: name || 'Guest' });
      location.href = 'index.html';
    });
  }

  const user = User.get();
  if (user) renderSignedIn(user);
  else renderForm();
})();
