FR.boot().then(function (ctx) {
  var $ = FR.$, form = $('#formPm'), editId = FR.urlParam('id');
  var f = { nama: $('#nama'), wilayah: $('#wilayah'), kecamatan: $('#kecamatan'), kelurahan: $('#kelurahan'), rt: $('#rt'), rw: $('#rw') };
  var W = {};

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function opts(sel, list, ph, val) {
    sel.innerHTML = '<option value="">' + ph + '</option>' + list.map(function (x) {
      var v = typeof x === 'object' ? x.v : x, t = typeof x === 'object' ? x.t : x;
      return '<option value="' + FR.esc(v) + '">' + FR.esc(t) + '</option>';
    }).join('');
    if (val != null && val !== '') sel.value = val;
  }
  function sorted(a) { return a.slice().sort(function (x, y) { return x.localeCompare(y, 'id'); }); }
  var angka = []; for (var i = 1; i <= 30; i++) angka.push({ v: String(i), t: pad(i) });
  opts(f.rt, angka, 'Pilih RT'); opts(f.rw, angka, 'Pilih RW');

  function fillKecamatan(sel) {
    var list = f.wilayah.value && W[f.wilayah.value] ? sorted(Object.keys(W[f.wilayah.value])) : [];
    opts(f.kecamatan, list, 'Pilih kecamatan', sel); f.kecamatan.disabled = !list.length;
  }
  function fillKelurahan(sel) {
    var k = W[f.wilayah.value] && W[f.wilayah.value][f.kecamatan.value];
    opts(f.kelurahan, k ? sorted(k) : [], 'Pilih kelurahan', sel); f.kelurahan.disabled = !k;
  }

  /* Peta Google Maps mengikuti pilihan wilayah */
  function peta() {
    var w = f.wilayah.value, c = f.kecamatan.value, l = f.kelurahan.value, q, z;
    if (l) { q = 'Kelurahan ' + l + ', Kecamatan ' + c + ', ' + w + ', DKI Jakarta'; z = 15; }
    else if (c) { q = 'Kecamatan ' + c + ', ' + w + ', DKI Jakarta'; z = 13; }
    else if (w) { q = w + ', DKI Jakarta'; z = 12; }
    else { q = 'DKI Jakarta'; z = 11; }
    var src = 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&z=' + z + '&hl=id&output=embed';
    if ($('#mapFrame').getAttribute('src') !== src) $('#mapFrame').setAttribute('src', src);
    $('#mapLabel').textContent = [l, c, w].filter(Boolean).join(', ') || 'Lokasi';
  }

  function clearErr() { FR.$$('[data-err]', form).forEach(function (e) { e.hidden = true; e.textContent = ''; }); FR.$$('.input.err,.select.err', form).forEach(function (e) { e.classList.remove('err'); }); }
  function setErr(errs) {
    var first = null;
    ['nama', 'wilayah', 'kecamatan', 'kelurahan', 'rt', 'rw'].forEach(function (k) {
      if (!errs[k]) return;
      var el = form.querySelector('[data-err=' + k + ']'); if (!el) return;
      el.hidden = false; el.innerHTML = FR.icon('alert', 14) + FR.esc(errs[k]);
      f[k].classList.add('err'); if (!first) first = f[k];
    });
    if (first) first.focus();
  }

  f.wilayah.addEventListener('change', function () { fillKecamatan(); fillKelurahan(); peta(); });
  f.kecamatan.addEventListener('change', function () { fillKelurahan(); peta(); });
  f.kelurahan.addEventListener('change', peta);
  /* hapus pesan error saat pengguna mengetik/memilih (bukan saat blur, agar layout tidak bergeser di tengah klik) */
  Object.keys(f).forEach(function (k) { f[k].addEventListener(k === 'nama' ? 'input' : 'change', function () { f[k].classList.remove('err'); var e = form.querySelector('[data-err=' + k + ']'); if (e) { e.hidden = true; } }); });

  function fill(v) {
    f.nama.value = v.nama || '';
    f.wilayah.value = v.wilayah || '';
    fillKecamatan(v.kecamatan || '');
    // data lama tanpa kecamatan: cari kecamatan dari nama kelurahan bila tidak ambigu
    if (!f.kecamatan.value && f.wilayah.value && v.kelurahan && W[f.wilayah.value]) {
      var cand = Object.keys(W[f.wilayah.value]).filter(function (c) { return W[f.wilayah.value][c].indexOf(v.kelurahan) >= 0; });
      if (cand.length === 1) { fillKecamatan(cand[0]); }
    }
    fillKelurahan(v.kelurahan || '');
    var m = /RT\s*0*(\d+)\s*\/\s*RW\s*0*(\d+)/i.exec(v.rt_rw || '');
    if (m) { f.rt.value = String(+m[1]); f.rw.value = String(+m[2]); }
    peta();
  }

  var wil = fetch(FR.ROOT + 'assets/data/wilayah.json', { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('Data wilayah tidak ditemukan (assets/data/wilayah.json).'); return r.json(); });
  var start = editId ? FR.api('user', { action: 'permukiman', id: editId }).then(function (r) { return r.permukiman; }) : Promise.resolve(null);
  Promise.all([wil, start]).then(function (res) {
    W = res[0];
    if (res[1]) fill(res[1]); else peta();
  }).catch(function (err) { FR.showAlert('error', FR.errMsg(err)); });

  form.addEventListener('submit', function (e) {
    e.preventDefault(); clearErr();
    var errs = {};
    if (!f.nama.value.trim()) errs.nama = 'Nama permukiman atau jalan wajib diisi.';
    if (!f.wilayah.value) errs.wilayah = 'Pilih kota / wilayah.';
    if (!f.kecamatan.value) errs.kecamatan = 'Pilih kecamatan.';
    if (!f.kelurahan.value) errs.kelurahan = 'Pilih kelurahan.';
    if (!f.rt.value) errs.rt = 'Pilih RT.';
    if (!f.rw.value) errs.rw = 'Pilih RW.';
    if (Object.keys(errs).length) { setErr(errs); FR.showAlert('error', 'Semua kolom wajib diisi sebelum melanjutkan ke faktor risiko.'); return; }
    var payload = { id: editId ? +editId : 0 };
    Object.keys(f).forEach(function (k) { payload[k] = f[k].value.trim(); });
    FR.api('user', { action: 'simpan_permukiman' }, payload).then(function (r) {
      location.href = 'faktor.html?pid=' + r.id;
    }).catch(function (err) {
      if (err.data && err.data.errors) { setErr(err.data.errors); FR.showAlert('error', err.message); } else FR.showAlert('error', FR.errMsg(err));
    });
  });
}).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
