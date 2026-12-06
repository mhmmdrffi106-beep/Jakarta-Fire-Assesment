FR.boot().then(function () {
  var $ = FR.$, E = FR.esc;
  return FR.api('user', { action: 'dashboard' }).then(function (d) {
    $('#heroName').textContent = d.user.nama;
    $('#sTotal').textContent = d.total; $('#sSudah').textContent = d.sudah; $('#sTinggi').textContent = d.tinggi; $('#sRata').textContent = FR.fmtCf(d.rata);
    $('#tbTerbaru').innerHTML = d.terbaru.length ? d.terbaru.map(function (r) {
      return '<tr style="cursor:pointer" data-id="' + r.id + '"><td class="b">' + E(r.nama) + '</td><td class="m">' + E(r.wilayah) + '</td><td class="m">' + FR.fmtTgl(r.tanggal) + '</td><td class="cf">' + FR.fmtCf(r.cf_akhir) + '</td><td>' + FR.badge(r.tingkat) + '</td></tr>';
    }).join('') : '<tr><td colspan="5" class="m" style="text-align:center;height:90px">Belum ada penilaian. Klik “Mulai Penilaian Baru”.</td></tr>';
    FR.$$('#tbTerbaru tr[data-id]').forEach(function (tr) { tr.addEventListener('click', function () { location.href = 'hasil.html?id=' + tr.getAttribute('data-id'); }); });
    $('#distSub').textContent = 'Dari ' + d.sudah + ' permukiman yang sudah dinilai';
    var max = Math.max(1, Math.max.apply(null, FR.TINGKAT.map(function (t) { return d.dist[t]; })));
    $('#distRows').innerHTML = FR.TINGKAT.map(function (t) {
      var n = d.dist[t];
      return '<div class="dist-row"><div class="t"><span>' + t + '</span><b>' + n + '</b></div><div class="bar"><i class="bg-' + FR.slug(t) + '" style="width:' + (n > 0 ? Math.round(n / max * 90) : 0) + '%"></i></div></div>';
    }).join('');
  });
}).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });

/* ---------- Grafik kepadatan penduduk (donat, tengah polos) ---------- */
(function () {
  var box = document.getElementById('densChart'); if (!box) return;
  var DATA = [ /* urutan searah jarum jam dari jam 12; warna mengikuti contoh */
    { n: 'Jakarta Pusat', v: 21831, c: '#2C5298' },
    { n: 'Jakarta Utara', v: 12356, c: '#3C7E44' },
    { n: 'Jakarta Barat', v: 19898, c: '#701713' },
    { n: 'Jakarta Selatan', v: 15311, c: '#AF322D' },
    { n: 'Jakarta Timur', v: 16628, c: '#B15635' }
  ];
  var W = 780, H = 480, cx = W / 2, cy = H / 2 - 8, R = 150, r = 118, gap = 0.012;
  var total = DATA.reduce(function (a, d) { return a + d.v; }, 0), ang = -Math.PI / 2, svg = '', lab = '';
  function pt(a, rad) { return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)]; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  DATA.forEach(function (d) {
    var span = d.v / total * Math.PI * 2, a0 = ang + gap, a1 = ang + span - gap, mid = ang + span / 2, large = (a1 - a0) > Math.PI ? 1 : 0;
    var p1 = pt(a0, R), p2 = pt(a1, R), p3 = pt(a1, r), p4 = pt(a0, r);
    svg += '<path d="M' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2) + ' A' + R + ' ' + R + ' 0 ' + large + ' 1 ' + p2[0].toFixed(2) + ' ' + p2[1].toFixed(2) +
      ' L' + p3[0].toFixed(2) + ' ' + p3[1].toFixed(2) + ' A' + r + ' ' + r + ' 0 ' + large + ' 0 ' + p4[0].toFixed(2) + ' ' + p4[1].toFixed(2) + ' Z" fill="' + d.c + '"><title>' + d.n + ': ' + fmt(d.v) + ' jiwa/km²</title></path>';
    var lp = pt(mid, R + 26), cs = Math.cos(mid), anchor = Math.abs(cs) < 0.28 ? 'middle' : (cs > 0 ? 'start' : 'end');
    var dy = Math.sin(mid) > 0.85 ? 14 : (Math.sin(mid) < -0.85 ? -14 : 0);
    lab += '<text x="' + lp[0].toFixed(1) + '" y="' + (lp[1] + dy).toFixed(1) + '" text-anchor="' + anchor + '" fill="' + d.c + '" font-family="Inter,system-ui,sans-serif" font-size="15">' +
      '<tspan x="' + lp[0].toFixed(1) + '" dy="0" font-weight="600">' + d.n + '</tspan><tspan x="' + lp[0].toFixed(1) + '" dy="20">' + fmt(d.v) + ' jiwa/km²</tspan></text>';
    ang += span;
  });
  var center = '<text x="' + cx + '" y="' + (cy - 2) + '" text-anchor="middle" fill="#0F172A" font-family="Poppins,Inter,sans-serif" font-size="19" font-weight="700">Kepadatan</text>' +
    '<text x="' + cx + '" y="' + (cy + 22) + '" text-anchor="middle" fill="#0F172A" font-family="Poppins,Inter,sans-serif" font-size="19" font-weight="700">Penduduk</text>';
  box.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Grafik kepadatan penduduk lima wilayah DKI Jakarta">' + svg + lab + center + '</svg>';
})();
