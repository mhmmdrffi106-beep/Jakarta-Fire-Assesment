(function () {
  var $ = FR.$;
  var msg = $('#loginMsg'), form = $('#loginForm');
  FR.me().then(function (d) {
    if (d.user) { location.replace(d.user.role === 'admin' ? 'admin/dashboard.html' : 'dashboard.html'); return; }
  }).catch(function (e) { msg.innerHTML = FR.alertHtml('error', e.message); });

  $('[data-toggle-pass]').addEventListener('click', function () {
    var i = $('#password'), show = i.type === 'password';
    i.type = show ? 'text' : 'password';
    this.querySelector('.on').style.display = show ? 'none' : '';
    this.querySelector('.off').style.display = show ? '' : 'none';
  });
  $('#lupa').addEventListener('click', function (e) {
    e.preventDefault();
    msg.innerHTML = FR.alertHtml('info', 'Untuk mengatur ulang password, hubungi admin sistem.');
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type=submit]'); btn.disabled = true;
    FR.api('auth', { action: 'login' }, {
      username: $('#username').value.trim(), password: $('#password').value,
      remember: form.querySelector('[name=remember]').checked
    }).then(function (r) {
      location.href = r.role === 'admin' ? 'admin/dashboard.html' : 'dashboard.html';
    }).catch(function (err) {
      btn.disabled = false;
      msg.innerHTML = '<div style="margin-bottom:20px">' + FR.alertHtml('error', err.message) + '</div>';
    });
  });
})();
