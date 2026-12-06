FR.boot().then(function () {
  var $ = FR.$, E = FR.esc;
  var fW = $('#fWilayah'), fS = $('#fSektor'), fP = $('#fPos'), list = $('#pmList');
  var P, W;

  function tel(t) {
    return String(t).split('/').map(function (x) {
      var n = x.trim(), d = n.replace(/[^0-9+]/g, '');
      if (d.length < 7) return E(n);                       /* nomor tanpa kode area/terlalu pendek: tampilkan saja */
      var href = d.charAt(0) === '+' ? d : d.charAt(0) === '0' ? '+62' + d.slice(1) : '+6221' + d;
      return '<a href="tel:' + href + '">' + E(n) + '</a>';
    }).join(' / ');
  }
  function gmaps(q) { return 'https://www.google.com/maps/search/' + encodeURIComponent(q); }
  function row(ic, html) { return '<div class="r">' + FR.icon(ic, 16) + '<span>' + html + '</span></div>'; }
  function item(d, tag, tagCls) {
    var h = '<div class="card pm-item"><div class="t"><h3>' + E(d.nama) + '</h3><span class="tag ' + tagCls + '">' + E(tag) + '</span></div>';
    h += d.alamat ? row('pin', E(d.alamat) + (d.kecamatan ? ' · Kec. ' + E(d.kecamatan) : '') + ' · <a href="' + gmaps(d.nama + ' ' + d.alamat + ' Jakarta') + '" target="_blank" rel="noopener">Lihat peta</a>') : row('pin', 'Alamat belum tersedia di aplikasi');
    h += d.telp ? row('phone', tel(d.telp) + (d.ket ? ' <span style="color:#94A3B8">(' + E(d.ket) + ')</span>' : '')) : row('phone', 'Nomor telepon belum tersedia');
    if (d.wa) h += row('phone', 'WhatsApp: <a href="https://wa.me/62' + d.wa.replace(/[^0-9]/g, '').replace(/^0/, '') + '" target="_blank" rel="noopener">' + E(d.wa) + '</a>');
    if (d.email) h += row('mail', '<a href="mailto:' + E(d.email) + '">' + E(d.email) + '</a>');
    if (d.sumber) h += '<div class="src">Sumber: ' + E(d.sumber) + '</div>';
    return h + '</div>';
  }
  function setMap(q, label) {
    $('#pmMap').setAttribute('src', 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&z=13&hl=id&output=embed');
    $('#pmMapLabel').textContent = label; $('#pmNear').href = gmaps(q);
  }
  function opts(sel, arr, ph) { sel.innerHTML = '<option value="">' + ph + '</option>' + arr.map(function (x) { return '<option>' + E(x) + '</option>'; }).join(''); }

  function render() {
    var w = fW.value, s = fS.value, p = fP.value;
    if (!w) {
      list.innerHTML = '<div class="card" style="padding:30px;color:#64748B">Pilih wilayah untuk melihat kantor Suku Dinas, sektor, dan pos pemadam beserta alamat dan nomor teleponnya.</div>';
      setMap('pos pemadam kebakaran Jakarta', 'Pos pemadam kebakaran'); return;
    }
    var data = P.wilayah[w], titik = data.titik.filter(function (t) { return !s || t.kecamatan === s; });
    if (p) titik = titik.filter(function (t) { return t.nama === p; });
    var h = '';
    if (!s && !p) h += '<div class="pm-head">Kantor Suku Dinas</div>' + item(data.sudin, 'Suku Dinas', 'tag-blue');
    if (titik.length) {
      h += '<div class="pm-head">' + (s ? 'Sektor ' + E(s) : 'Sektor dan pos di ' + E(w)) + '</div>';
      titik.forEach(function (t) { h += item(t, t.jenis, t.jenis === 'Sektor' ? 'tag-red' : 'tag-gray'); });
    } else {
      h += '<div class="alert alert-info"><span>Alamat dan nomor telepon ' + (s ? 'sektor ' + E(s) : 'sektor dan pos di ' + E(w)) + ' belum tersedia di aplikasi. Hubungi <b>112</b> (bebas pulsa), kantor Suku Dinas di atas, atau lihat peta di samping dan <a class="link" href="' + E(P.dinas.situs) + '" target="_blank" rel="noopener">pemadam.jakarta.go.id</a>.</span></div>' +
        (s ? '<div style="margin-top:12px">' + item(data.sudin, 'Suku Dinas', 'tag-blue') + '</div>' : '');
    }
    list.innerHTML = h;
    setMap('pos pemadam kebakaran ' + (s ? 'Kecamatan ' + s + ', ' : '') + w + ', DKI Jakarta', s ? 'Pos pemadam · Kec. ' + s : 'Pos pemadam · ' + w);
  }

  fW.addEventListener('change', function () {
    var sektor = fW.value ? Object.keys(W[fW.value]).sort(function (a, b) { return a.localeCompare(b, 'id'); }) : [];
    opts(fS, sektor, 'Semua sektor'); fS.disabled = !sektor.length;
    opts(fP, [], 'Semua pos'); fP.disabled = true; render();
  });
  fS.addEventListener('change', function () {
    var pos = (fW.value && fS.value ? P.wilayah[fW.value].titik.filter(function (t) { return t.kecamatan === fS.value; }).map(function (t) { return t.nama; }) : []);
    opts(fP, pos, 'Semua pos'); fP.disabled = !pos.length; render();
  });
  fP.addEventListener('change', render);

  var j = function (u) { return fetch(FR.ROOT + u, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('Data tidak ditemukan: ' + u); return r.json(); }); };
  return Promise.all([j('assets/data/pemadam.json'), j('assets/data/wilayah.json')]).then(function (r) {
    P = r[0]; W = r[1];
    $('#pmTop').innerHTML = '<span class="ico">' + FR.icon('alert-tri', 24) + '</span><div><b>Terjadi kebakaran? Hubungi ' + E(P.darurat) + ' sekarang (bebas pulsa).</b><span class="t">Sebutkan alamat lengkap, jenis bangunan, dan apakah ada korban.</span></div><a class="btn btn-primary" href="tel:' + E(P.darurat) + '">' + FR.icon('phone', 16) + 'Telepon ' + E(P.darurat) + '</a>';
    render();
  });
}).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
