FR.boot().then(function () {
  var $ = FR.$, E = FR.esc;
  return FR.api('user', { action: 'penilaian', id: FR.urlParam('id') }).then(function (d) {
    var p = d.p, rules = d.detail.filter(function (x) { return x.rule_id !== null; });
    rules.sort(function (a, b) { return a.rkode < b.rkode ? -1 : 1; });
    $('#lnkRekom').href = 'rekomendasi.html?id=' + p.id; $('#lnkHasil').href = 'hasil.html?id=' + p.id;
    $('#dtSub').textContent = p.nama + ' · ' + FR.fmtTglPanjang(p.tanggal);
    $('#tbDetail').innerHTML = d.detail.length ? d.detail.map(function (x) {
      var has = x.rule_id !== null;
      return '<tr><td><span class="code">' + E(x.fkode) + '</span></td><td class="b">' + E(x.fnama) + '</td><td>' + E(x.knama) + '</td><td class="cfr">' + FR.fmtCf(x.cf_user) + '</td>' +
        '<td>' + (has ? '<span class="code">' + E(x.rkode) + '</span>' : '–') + '</td><td class="cfr">' + (has ? FR.fmtCf(x.cf_pakar) : '–') + '</td><td class="cfr">' + (has ? FR.fmtCf(x.cf_rule) : '–') + '</td>' +
        '<td>' + (has ? '<span class="tag tag-blue">Dihitung</span>' : '<span class="tag tag-gray">Tidak ada rule cocok</span>') + '</td></tr>';
    }).join('') : '<tr><td colspan="8" class="m" style="text-align:center;height:80px">Rincian faktor tidak tersedia untuk penilaian ini.</td></tr>';

    var steps = rules.map(function (r) { return { t: 'CF Rule ' + r.rkode, s: 'CF user × CF pakar', f: FR.fmtCf1(r.cf_user) + ' × ' + FR.fmtCf1(r.cf_pakar) + ' = ' + FR.fmtCf(r.cf_rule) }; });
    if (rules.length > 1) {
      var prev = +rules[0].cf_rule;
      for (var i = 1; i < rules.length; i++) {
        var b = +rules[i].cf_rule, hasil = Math.round((prev + b * (1 - prev)) * 100) / 100;
        steps.push({ t: 'Kombinasi CF', s: 'CF1 + CF2 × (1 − CF1)', f: FR.fmtCf(prev) + ' + ' + FR.fmtCf(b) + ' × (1 − ' + FR.fmtCf(prev) + ') = ' + FR.fmtCf(hasil) });
        prev = hasil;
      }
    }
    $('#calcSteps').innerHTML = steps.length ? steps.map(function (s, i) {
      return '<div class="calc-row"><span class="n">' + (i + 1) + '</span><div class="tx"><b>' + E(s.t) + '</b><small>' + E(s.s) + '</small></div><div class="fx">' + E(s.f) + '</div></div>';
    }).join('') : '<div style="margin-top:20px">' + FR.alertHtml('info', 'Tidak ada rule yang cocok, sehingga tidak ada langkah perhitungan.') + '</div>';
    $('#fVal').textContent = FR.fmtCf(p.cf_akhir);
    $('#fSub').textContent = 'Nilai CF akhir (' + Math.round(p.cf_akhir * 100) + '%)';
    $('#fBadge').className = 'badge badge-' + FR.slug(p.tingkat); $('#fBadge').innerHTML = '<i></i>Risiko ' + E(p.tingkat);
  });
}).catch(function (e) {
  if (e.data && e.data.redirect) { FR.flash('info', e.message); location.href = e.data.redirect; return; }
  FR.showAlert('error', FR.errMsg(e));
});
