FR.boot().then(function () {
  var $ = FR.$, E = FR.esc;
  return FR.api('user', { action: 'penilaian', id: FR.urlParam('id') }).then(function (d) {
    var p = d.p;
    $('#lnkHasil').href = 'hasil.html?id=' + p.id;
    $('#rkTitle').textContent = p.nama + ' · Risiko ' + p.tingkat;
    $('#rkSub').textContent = 'Nilai CF ' + FR.fmtCf(p.cf_akhir) + '. Rekomendasi berikut diambil dari basis pengetahuan sesuai tingkat risiko.';
    $('#rkBadge').className = 'badge badge-' + FR.slug(p.tingkat); $('#rkBadge').innerHTML = '<i></i>Tingkat Risiko: ' + E(p.tingkat);
    $('#rkGrid').innerHTML = d.items.length ? d.items.map(function (it, i) {
      var utama = it.prioritas === 'Prioritas Utama';
      return '<div class="card rk"><div class="t"><span class="ico">' + FR.icon(it.ikon || 'check', 22) + '</span><div><small>' + (i + 1) + '.</small><h3>' + E(it.judul) + '</h3></div></div>' +
        '<p>' + E(it.deskripsi) + '</p><span class="tag ' + (utama ? 'tag-red' : 'tag-blue') + '"' + (utama ? ' style="background:#FEF2F2"' : '') + '>' + E(it.prioritas) + '</span></div>';
    }).join('') : '<div class="card" style="padding:30px;grid-column:1/-1;color:#64748B">Belum ada langkah rekomendasi untuk tingkat risiko ini. Admin dapat menambahkannya di menu Basis Pengetahuan.</div>';
  });
}).catch(function (e) {
  if (e.data && e.data.redirect) { FR.flash('info', e.message); location.href = e.data.redirect; return; }
  FR.showAlert('error', FR.errMsg(e));
});
