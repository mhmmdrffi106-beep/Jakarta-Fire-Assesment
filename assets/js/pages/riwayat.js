FR.boot().then(function () {
  var $ = FR.$, E = FR.esc, q = FR.urlParam('q');
  function load(page) {
    FR.api('user', { action: 'riwayat', q: q, page: page }).then(function (d) {
      $('#tbRiwayat').innerHTML = d.rows.length ? d.rows.map(function (r) {
        return '<tr style="cursor:pointer" data-id="' + r.id + '"><td class="b">' + E(r.nama) + '</td><td class="m">' + E(r.kelurahan) + '</td><td class="m">' + E(r.wilayah) + '</td><td class="m">' + FR.fmtTgl(r.tanggal) + '</td><td class="cf">' + FR.fmtCf(r.cf_akhir) + '</td><td>' + FR.badge(r.tingkat) + '</td></tr>';
      }).join('') : '<tr><td colspan="6" class="m" style="text-align:center;height:90px">Tidak ada penilaian' + (q ? ' yang cocok dengan pencarian' : '') + '.</td></tr>';
      FR.$$('#tbRiwayat tr[data-id]').forEach(function (tr) { tr.addEventListener('click', function () { location.href = 'hasil.html?id=' + tr.getAttribute('data-id'); }); });
      $('#rwInfo').textContent = FR.rangeText(d.page, d.per, d.rows.length, d.total) + d.total + ' data';
      $('#rwPager').innerHTML = FR.pagerHtml(d.page, d.pages); FR.bindPager($('#rwPager'), load);
    }).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
  }
  load(1);
});
