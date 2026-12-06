(function () {
  var $ = FR.$;
  var msg = $('#regMsg'), form = $('#regForm');
  FR.me().then(function (d) {
    if (d.user) location.replace(d.user.role === 'admin' ? 'admin/dashboard.html' : 'dashboard.html');
  }).catch(function (e) { msg.innerHTML = FR.alertHtml('error', e.message); });

  $('[data-toggle-pass]').addEventListener('click', function () {
    var i = $('#password'), show = i.type === 'password';
    i.type = show ? 'text' : 'password';
    this.querySelector('.on').style.display = show ? 'none' : '';
    this.querySelector('.off').style.display = show ? '' : 'none';
  });

  function setErr(f) {
    FR.$$('[data-err]', form).forEach(function (e) { e.hidden = true; e.textContent = ''; });
    FR.$$('.input', form).forEach(function (e) { e.classList.remove('err'); });
    Object.keys(f).forEach(function (k) {
      var e = form.querySelector('[data-err="' + k + '"]'), i = form.querySelector('[name="' + k + '"]');
      if (e) { e.textContent = f[k]; e.hidden = false; }
      if (i) i.classList.add('err');
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    msg.innerHTML = '';
    var u = $('#username').value.trim(), m = $('#email').value.trim(), p = $('#password').value, err = {};
    if (!/^[A-Za-z0-9_.]{4,30}$/.test(u)) err.username = 'Username 4–30 karakter: huruf, angka, titik, atau garis bawah.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) err.email = 'Format email tidak valid.';
    if (p.length < 8) err.password = 'Password minimal 8 karakter.';
    setErr(err);
    if (Object.keys(err).length) return;
    var btn = form.querySelector('button[type=submit]'); btn.disabled = true;
    FR.api('auth', { action: 'register' }, { username: u, email: m, password: p }).then(function () {
      location.href = 'dashboard.html';
    }).catch(function (er) {
      btn.disabled = false;
      if (er.data && er.data.fields) setErr(er.data.fields);
      else msg.innerHTML = '<div style="margin-bottom:20px">' + FR.alertHtml('error', er.message) + '</div>';
    });
  });
})();
