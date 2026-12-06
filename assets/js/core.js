/* Fire Risk — inti JavaScript: ikon, API, shell (sidebar/topbar), komponen bersama */
(function () {
  'use strict';
  var ROOT = document.body.getAttribute('data-root') || '';
  var ICONS = {"phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"/>", "mail": "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/>", "flame": "<path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z\"/>", "grid": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>", "file-plus": "<path d=\"M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z\"/><polyline points=\"14 2 14 8 20 8\"/><line x1=\"12\" x2=\"12\" y1=\"18\" y2=\"12\"/><line x1=\"9\" x2=\"15\" y1=\"15\" y2=\"15\"/>", "sliders": "<line x1=\"21\" x2=\"14\" y1=\"4\" y2=\"4\"/><line x1=\"10\" x2=\"3\" y1=\"4\" y2=\"4\"/><line x1=\"21\" x2=\"12\" y1=\"12\" y2=\"12\"/><line x1=\"8\" x2=\"3\" y1=\"12\" y2=\"12\"/><line x1=\"21\" x2=\"16\" y1=\"20\" y2=\"20\"/><line x1=\"12\" x2=\"3\" y1=\"20\" y2=\"20\"/><line x1=\"14\" x2=\"14\" y1=\"2\" y2=\"6\"/><line x1=\"8\" x2=\"8\" y1=\"10\" y2=\"14\"/><line x1=\"16\" x2=\"16\" y1=\"18\" y2=\"22\"/>", "bars": "<line x1=\"3\" x2=\"21\" y1=\"20\" y2=\"20\"/><line x1=\"6\" x2=\"6\" y1=\"20\" y2=\"11\"/><line x1=\"11\" x2=\"11\" y1=\"20\" y2=\"5\"/><line x1=\"16\" x2=\"16\" y1=\"20\" y2=\"13\"/><line x1=\"21\" x2=\"21\" y1=\"20\" y2=\"16\" stroke-width=\"0\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>", "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"/>", "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>", "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "eye": "<path d=\"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "eye-off": "<path d=\"M9.88 9.88a3 3 0 1 0 4.24 4.24\"/><path d=\"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68\"/><path d=\"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61\"/><line x1=\"2\" x2=\"22\" y1=\"2\" y2=\"22\"/>", "shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/>", "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"/>", "bulb": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/>", "check": "<path d=\"M20 6 9 17l-5-5\"/>", "plus": "<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>", "arrow-right": "<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>", "arrow-left": "<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>", "pin": "<path d=\"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>", "alert": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"/><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"/>", "layers": "<path d=\"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z\"/><path d=\"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65\"/><path d=\"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65\"/>", "book": "<path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\"/>", "list": "<line x1=\"8\" x2=\"21\" y1=\"6\" y2=\"6\"/><line x1=\"8\" x2=\"21\" y1=\"12\" y2=\"12\"/><line x1=\"8\" x2=\"21\" y1=\"18\" y2=\"18\"/><line x1=\"3\" x2=\"3.01\" y1=\"6\" y2=\"6\"/><line x1=\"3\" x2=\"3.01\" y1=\"12\" y2=\"12\"/><line x1=\"3\" x2=\"3.01\" y1=\"18\" y2=\"18\"/>", "file-text": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>", "logout": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><polyline points=\"16 17 21 12 16 7\"/><line x1=\"21\" x2=\"9\" y1=\"12\" y2=\"12\"/>", "pencil": "<path d=\"M12 20h9\"/><path d=\"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z\"/>", "trash": "<path d=\"M3 6h18\"/><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\"/><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\"/><line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"17\"/><line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"17\"/>", "calendar": "<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/>", "filter": "<polygon points=\"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3\"/>", "extinguisher": "<path d=\"M15 6.5V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.5\"/><path d=\"M9 18h8\"/><path d=\"M18 3h-3\"/><path d=\"M11 3a6 6 0 0 0-6 6v11\"/><path d=\"M5 13h4\"/><path d=\"M17 10a4 4 0 0 0-8 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2Z\"/>", "road": "<path d=\"M4 19 8 3\"/><path d=\"m20 19-4-16\"/><path d=\"M12 6v2\"/><path d=\"M12 11v2\"/><path d=\"M12 16v2\"/>", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>", "alert-tri": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>", "chev-down": "<path d=\"m6 9 6 6 6-6\"/>", "chev-left": "<path d=\"m15 18-6-6 6-6\"/>", "chev-right": "<path d=\"m9 18 6-6-6-6\"/>", "wrench": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"/>", "droplet": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\"/>", "home": "<path d=\"m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/><polyline points=\"9 22 9 12 15 12 15 22\"/>"};
  var BLN = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  var BLN_P = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  var TINGKAT = ['Rendah', 'Sedang', 'Tinggi', 'Sangat Tinggi'];
  var csrf = '';

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function icon(n, size, cls) {
    return '<svg class="ic ' + (cls || '') + '" width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || '') + '</svg>';
  }
  function fmtCf(v) { return Number(v || 0).toFixed(2); }
  function fmtCf1(v) { var s = String(parseFloat(Number(v).toFixed(2))); return s.indexOf('.') < 0 ? s + '.0' : s; }
  function parseDate(s) { if (!s) return null; var m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/); return m ? { y: +m[1], mo: +m[2], d: +m[3], h: m[4] || '00', mi: m[5] || '00' } : null; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmtTgl(s) { var d = parseDate(s); return d ? pad(d.d) + ' ' + BLN[d.mo - 1] + ' ' + d.y : '-'; }
  function fmtTglPanjang(s, jam) { var d = parseDate(s); if (!d) return '-'; var t = pad(d.d) + ' ' + BLN_P[d.mo - 1] + ' ' + d.y; return jam ? t + ', ' + d.h + ':' + d.mi : t; }
  function slug(t) { return t === 'Rendah' ? 'rendah' : t === 'Sedang' ? 'sedang' : t === 'Tinggi' ? 'tinggi' : 'sangat'; }
  function badge(t, label) { return '<span class="badge badge-' + slug(t) + '"><i></i>' + esc(label || t) + '</span>'; }
  function initials(n) { return String(n || 'U').trim().split(/\s+/).slice(0, 2).map(function (p) { return p.charAt(0).toUpperCase(); }).join('') || 'U'; }
  function qs(o) { var a = []; Object.keys(o || {}).forEach(function (k) { if (o[k] !== '' && o[k] != null) a.push(encodeURIComponent(k) + '=' + encodeURIComponent(o[k])); }); return a.join('&'); }
  function urlParam(k, d) { var v = new URLSearchParams(location.search).get(k); return v == null ? (d == null ? '' : d) : v; }

  /* ---------- API ---------- */
  function api(file, params, payload) {
    var url = ROOT + 'api/' + file + '.php' + (params && Object.keys(params).length ? '?' + qs(params) : '');
    var opt = { credentials: 'same-origin', headers: { 'Accept': 'application/json' } };
    if (payload !== undefined) { opt.method = 'POST'; opt.headers['Content-Type'] = 'application/json'; opt.headers['X-CSRF'] = csrf; opt.body = JSON.stringify(payload); }
    return fetch(url, opt).then(function (r) {
      return r.text().then(function (t) {
        var data; try { data = JSON.parse(t); } catch (e) { var hint;
          if (location.protocol === 'file:') hint = 'Halaman dibuka dari file. Buka lewat http://localhost/fire-risk/ (Apache XAMPP), bukan klik dua kali file .html.';
          else if (/^\s*<\?php/.test(t)) hint = 'PHP tidak dijalankan (kode PHP tampil mentah). Buka lewat Apache XAMPP di http://localhost/fire-risk/, bukan Live Server VS Code.';
          else if (r.status === 404) hint = 'File API tidak ditemukan (404). Pastikan folder bernama fire-risk berada di htdocs: ' + url;
          else hint = 'Server membalas HTTP ' + r.status + ' bukan JSON. Buka ' + url + ' langsung di browser, atau jalankan halaman cek.php, untuk melihat error-nya.';
          var er = new Error(hint); er.status = r.status; throw er; }
        if (!r.ok) {
          if (r.status === 401 && !/login\.html$/.test(location.pathname)) { location.href = ROOT + 'login.html'; }
          var e = new Error(data.error || 'Terjadi kesalahan.'); e.status = r.status; e.data = data; throw e;
        }
        return data;
      });
    });
  }
  function me() { return api('auth', { action: 'me' }).then(function (d) { csrf = d.csrf; return d; }); }

  /* ---------- Alert / flash ---------- */
  function flash(type, msg) { try { sessionStorage.setItem('fr_flash', JSON.stringify({ type: type, msg: msg })); } catch (e) {} }
  function alertHtml(type, msg) {
    var cls = type === 'error' ? 'err' : type === 'ok' ? 'ok' : 'info', ic = type === 'error' ? 'alert' : type === 'ok' ? 'check' : 'info';
    return '<div class="alert alert-' + cls + ' flash">' + icon(ic, 18) + '<span>' + esc(msg) + '</span></div>';
  }
  function showAlert(type, msg) {
    var box = $('#flash'); if (!box) return;
    box.innerHTML = alertHtml(type, msg);
    box.scrollIntoView({ block: 'nearest' });
  }
  function showStoredFlash() {
    try { var f = sessionStorage.getItem('fr_flash'); if (f) { sessionStorage.removeItem('fr_flash'); f = JSON.parse(f); showAlert(f.type, f.msg); } } catch (e) {}
  }
  function go(path, delay) { setTimeout(function () { location.href = ROOT + path; }, delay || 0); }

  /* ---------- Shell ---------- */
  var MENU = {
    user: [
      { k: 'dashboard', href: 'dashboard.html', ic: 'grid', label: 'Dashboard' }
    ],
    admin: [
      { k: 'dashboard', href: 'admin/dashboard.html', ic: 'grid', label: 'Dashboard' },
      { k: 'basis', href: 'admin/basis.html', ic: 'book', label: 'Basis Pengetahuan' },
      { k: 'faktor', href: 'admin/faktor.html', ic: 'layers', label: 'Faktor Risiko' },
      { k: 'rule', href: 'admin/rule.html', ic: 'list', label: 'Rule & Nilai CF' },
      { k: 'laporan', href: 'admin/laporan.html', ic: 'file-text', label: 'Laporan Penilaian' }
    ]
  };
  /* Informasi kontak di bagian paling bawah halaman pengguna (ubah isi sesuai kebutuhan) */
  function footerHtml() {
    return '<footer class="site-foot"><div class="ft-grid">' +
      '<div><div class="ft-brand"><span class="brand-tile">' + icon('flame', 20) + '</span><b>Fire Risk</b></div>' +
      '<p>Sistem pakar penilaian tingkat risiko kebakaran permukiman padat di wilayah DKI Jakarta dengan metode Certainty Factor.</p></div>' +
      '<div><h4>Kontak &amp; Layanan Darurat</h4><ul>' +
      '<li>' + icon('phone', 16) + '<span>Darurat (bebas pulsa): <a href="tel:112"><b>112</b></a></span></li>' +
      '<li>' + icon('phone', 16) + '<span>Call center Dinas Gulkarmat DKI: <a href="tel:+62216344579">021-6344579</a></span></li>' +
      '<li>' + icon('mail', 16) + '<span><a href="mailto:damkardki@jakarta.go.id">damkardki@jakarta.go.id</a></span></li>' +
      '<li>' + icon('pin', 16) + '<span>Jl. K.H. Zainul Arifin No.71, Duri Pulo, Gambir, Jakarta Pusat 10140</span></li></ul></div>' +
      '<div><h4>Tautan</h4><ul class="ft-links">' +
      '<li><a href="' + ROOT + 'dashboard.html">Dashboard</a></li>' +
      '<li><a href="' + ROOT + 'pemadam.html">Hubungi Pemadam</a></li>' +
      '<li><a href="' + ROOT + 'riwayat.html">Riwayat Penilaian</a></li>' +
      '<li><a href="https://pemadam.jakarta.go.id" target="_blank" rel="noopener">pemadam.jakarta.go.id</a></li></ul></div>' +
      '</div><div class="ft-copy">© 2026 Fire Risk · Sistem Pakar Risiko Kebakaran Permukiman Padat DKI Jakarta</div></footer>';
  }
  function renderShell(user, role, active) {
    var isAdmin = role === 'admin';
    if (!isAdmin && (active === 'input' || active === 'faktor' || active === 'hasil' || active === 'detail' || active === 'rekomendasi' || active === 'riwayat')) active = 'dashboard'; /* langkah penilaian dibuka dari “Mulai Penilaian Baru” */
    var items = MENU[role].map(function (m) {
      return '<a href="' + ROOT + m.href + '" class="' + (active === m.k ? 'active' : '') + '">' + icon(m.ic, 20) + '<span>' + esc(m.label) + '</span></a>';
    }).join('');
    var ini1 = isAdmin ? 'AS' : initials(user.nama).charAt(0), ini = ini1;
    $('#sidebar').innerHTML =
      '<a class="brand" href="' + ROOT + (isAdmin ? 'admin/dashboard.html' : 'dashboard.html') + '"><span class="brand-tile">' + icon('flame', 22) + '</span>' +
      '<span><span class="brand-name">Fire Risk</span><span class="brand-sub" style="display:block">Pakar Risiko Kebakaran</span></span></a>' +
      '<div class="menu-label">' + (isAdmin ? 'Menu Admin' : 'Menu Pengguna') + '</div><nav class="nav">' + items + '</nav>' +
      '<div class="side-bottom">' + '' + '<div class="side-user"><span class="avatar">' + esc(ini1) + '</span><span><span class="nm" style="display:block">' + esc(user.nama) + '</span><span class="rl" style="display:block">' + (isAdmin ? 'Administrator' : 'User') + '</span></span></div>' +
      '<a class="logout" href="#" id="btnLogout">' + icon('logout', 20) + '<span>Keluar</span></a></div>';
    if (!isAdmin) { var mainEl = $('.main'); if (mainEl && !$('.site-foot')) mainEl.insertAdjacentHTML('beforeend', footerHtml()); }
    var target = isAdmin ? 'admin/laporan.html' : 'riwayat.html';
    $('#topbar').innerHTML =
      '<form class="search" id="topSearch">' + icon('search', 18) + '<input type="text" name="q" value="' + esc(urlParam('q')) + '" placeholder="Cari permukiman, rule, atau laporan..." autocomplete="off"></form>' +
      '<div class="top-right"><div style="position:relative"><button class="bell" type="button" id="bellBtn" aria-label="Notifikasi">' + icon('bell', 19) + '<i></i></button>' +
      '<div class="pop" id="bellPop"><strong>Notifikasi</strong>Belum ada notifikasi baru.</div></div><span class="top-div"></span>' +
      '<div class="top-user"><span class="avatar">' + esc(ini) + '</span><span><span class="nm" style="display:block">' + esc(isAdmin ? 'Admin' : user.nama.split(' ')[0]) + '</span><span class="rl" style="display:block">' + (isAdmin ? 'Administrator' : 'User') + '</span></span></div></div>';
    $('#topSearch').addEventListener('submit', function (e) { e.preventDefault(); var v = this.q.value.trim(); location.href = ROOT + target + (v ? '?q=' + encodeURIComponent(v) : ''); });
    var bb = $('#bellBtn'), bp = $('#bellPop');
    bb.addEventListener('click', function (e) { e.stopPropagation(); bp.classList.toggle('open'); });
    document.addEventListener('click', function () { bp.classList.remove('open'); });
    $('#btnLogout').addEventListener('click', function (e) {
      e.preventDefault();
      api('auth', { action: 'logout' }, {}).then(function () { location.href = ROOT + 'login.html'; });
    });
  }

  /** Dipanggil tiap halaman: cek sesi, validasi peran, render sidebar/topbar. */
  function boot() {
    var role = document.body.getAttribute('data-role') || 'user', active = document.body.getAttribute('data-active') || '';
    return me().then(function (d) {
      if (!d.user) { location.href = ROOT + 'login.html'; return new Promise(function () {}); }
      if (role === 'admin' && d.user.role !== 'admin') { location.href = ROOT + 'dashboard.html'; return new Promise(function () {}); }
      if (role === 'user' && d.user.role === 'admin') { location.href = ROOT + 'admin/dashboard.html'; return new Promise(function () {}); }
      renderShell(d.user, role, active);
      showStoredFlash();
      d.root = ROOT;
      return d;
    }).catch(function (e) {
      var c = $('.content'); if (c) c.innerHTML = alertHtml('error', e.message);
      return new Promise(function () {});
    });
  }

  /* ---------- Komponen ---------- */
  function pagerHtml(page, pages) {
    var h = '<div class="pager">';
    h += page > 1 ? '<a href="#" data-page="' + (page - 1) + '">‹</a>' : '<span class="dis">‹</span>';
    var start = Math.max(1, Math.min(page, pages - 2)); if (page <= 1) start = 1;
    var end = Math.min(pages, start + 2);
    for (var i = start; i <= end; i++) h += '<a href="#" class="' + (i === page ? 'on' : '') + '" data-page="' + i + '">' + i + '</a>';
    h += page < pages ? '<a href="#" data-page="' + (page + 1) + '">›</a>' : '<span class="dis">›</span>';
    return h + '</div>';
  }
  function bindPager(root, fn) {
    $$('[data-page]', root).forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); fn(parseInt(a.getAttribute('data-page'), 10)); }); });
  }
  function rangeText(page, per, count, total) { return 'Menampilkan ' + (total ? ((page - 1) * per + 1) + '–' + ((page - 1) * per + count) : 0) + ' dari '; }

  /* ---------- Modal ---------- */
  function openModal(id) { var m = typeof id === 'string' ? document.getElementById(id) : id; if (m) m.classList.add('open'); }
  function closeModals() { $$('.overlay.open').forEach(function (o) { o.classList.remove('open'); }); }
  function initModals() {
    $$('[data-close]').forEach(function (b) { b.addEventListener('click', closeModals); });
    $$('.overlay').forEach(function (o) { o.addEventListener('mousedown', function (e) { if (e.target === o) closeModals(); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModals(); });
  }
  /** Modal konfirmasi hapus; onYes dipanggil saat "Ya, Hapus". */
  function confirmDelete(title, text, onYes) {
    var m = document.getElementById('delModal'); if (!m) return;
    $('#delTitle').textContent = title; $('#delText').textContent = text;
    var yes = $('#delYes'), clone = yes.cloneNode(true); yes.parentNode.replaceChild(clone, yes);
    clone.addEventListener('click', function () { closeModals(); onYes(); });
    openModal(m);
  }
  function deleteModalHtml() {
    return '<div class="overlay" id="delModal"><div class="modal"><div class="m-ic">' + icon('trash', 26) + '</div>' +
      '<h3 id="delTitle">Hapus data pengetahuan?</h3><p id="delText">Data akan dihapus permanen dan tidak dapat dikembalikan.</p>' +
      '<div class="m-btns"><button type="button" class="btn btn-secondary" data-close>Batal</button><button type="button" class="btn btn-danger" id="delYes">Ya, Hapus</button></div></div></div>';
  }
  function bindSlider(s, valSel, exSel) {
    function upd() {
      s.style.setProperty('--p', (s.value / (s.max || 1) * 100) + '%');
      var v = $(valSel); if (v) v.textContent = parseFloat(s.value).toFixed(2);
      var ex = exSel && $(exSel);
      if (ex) { var u = parseFloat(ex.getAttribute('data-user') || '0.6'); ex.textContent = u.toFixed(1) + ' × ' + parseFloat(s.value).toFixed(2) + ' = ' + (u * parseFloat(s.value)).toFixed(2); }
    }
    s.addEventListener('input', upd); upd();
  }
  function errMsg(e) { return e && e.message ? e.message : 'Terjadi kesalahan.'; }

  window.FR = {
    ROOT: ROOT, TINGKAT: TINGKAT, $: $, $$: $$, esc: esc, icon: icon, fmtCf: fmtCf, fmtCf1: fmtCf1, fmtTgl: fmtTgl, fmtTglPanjang: fmtTglPanjang,
    slug: slug, badge: badge, initials: initials, qs: qs, urlParam: urlParam, api: api, me: me, boot: boot, flash: flash, showAlert: showAlert, alertHtml: alertHtml,
    go: go, pagerHtml: pagerHtml, bindPager: bindPager, rangeText: rangeText, openModal: openModal, closeModals: closeModals, initModals: initModals,
    confirmDelete: confirmDelete, deleteModalHtml: deleteModalHtml, bindSlider: bindSlider, errMsg: errMsg
  };
})();
