FR.boot().then(function () {
  var $ = FR.$, E = FR.esc;
  return FR.api('user', { action: 'penilaian', id: FR.urlParam('id') }).then(function (d) {
    var p = d.p, cf = +p.cf_akhir, rules = d.detail.filter(function (x) { return x.rule_id !== null; });
    rules.sort(function (a, b) { return a.rkode < b.rkode ? -1 : 1; });
    $('#lnkDetail').href = 'detail.html?id=' + p.id; $('#lnkRekom').href = 'rekomendasi.html?id=' + p.id;

    /* gauge */
    var cx = 180, cy = 185, ro = 162, ri = 133;
    function pt(f, r) { var a = Math.PI * (1 - f); return [(cx + r * Math.cos(a)).toFixed(2), (cy - r * Math.sin(a)).toFixed(2)]; }
    var segs = [[0, 0.4, '#22C55E'], [0.4, 0.7, '#FACC15'], [0.7, 0.9, '#EF4444'], [0.9, 1.0, '#991B1B']], g = 0.009, svg = '';
    segs.forEach(function (s) {
      var a = s[0] + g, b = s[1] - g, p1 = pt(a, ro), p2 = pt(b, ro), p3 = pt(b, ri), p4 = pt(a, ri);
      svg += '<path d="M' + p1.join(' ') + ' A' + ro + ' ' + ro + ' 0 0 1 ' + p2.join(' ') + ' L' + p3.join(' ') + ' A' + ri + ' ' + ri + ' 0 0 0 ' + p4.join(' ') + ' Z" fill="' + s[2] + '"/>';
    });
    var c = Math.min(1, Math.max(0, cf)), n1 = pt(c, 112), n2 = pt(c, 164);
    svg += '<line x1="' + n1[0] + '" y1="' + n1[1] + '" x2="' + n2[0] + '" y2="' + n2[1] + '" stroke="#0F172A" stroke-width="3.5" stroke-linecap="round"/><circle cx="' + n2[0] + '" cy="' + n2[1] + '" r="5.5" fill="#0F172A"/>';
    $('#gaugeSvg').innerHTML = svg;
    $('#gVal').textContent = FR.fmtCf(cf);
    $('#gSub').textContent = 'Nilai Certainty Factor (' + Math.round(cf * 100) + '%)';
    var pill = $('#gPill'); pill.className = 'gauge-pill ' + FR.slug(p.tingkat); pill.innerHTML = '<i></i>Risiko ' + (p.tingkat === 'Tinggi' ? 'TINGGI' : E(p.tingkat.toUpperCase()));

    /* ringkasan */
    $('#sNama').textContent = p.nama; $('#sLokasi').textContent = p.rt_rw + ', ' + p.kelurahan + (p.kecamatan ? ', ' + p.kecamatan : '') + ', ' + p.wilayah;
    $('#sTgl').textContent = FR.fmtTglPanjang(p.tanggal, true); $('#sRule').textContent = rules.length + ' dari ' + d.detail.length + ' faktor risiko'; $('#sCf').textContent = FR.fmtCf(cf);

    /* kontribusi */
    var colors = ['#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE', '#2563EB'];
    if (!rules.length) { $('#contrib').innerHTML = FR.alertHtml('info', 'Tidak ada rule yang cocok dengan kondisi yang dipilih, atau rincian faktor tidak tersedia. CF akhir ' + FR.fmtCf(cf) + '.'); return; }
    var h = rules.map(function (r, i) {
      return '<div class="crow"><div class="nm"><span class="rp">' + E(r.rkode) + '</span><span>' + E(r.fnama) + ' · ' + E(r.knama) + '</span></div>' +
        '<div class="track"><i style="width:' + Math.round(r.cf_rule * 100) + '%;background:' + colors[i % colors.length] + '"></i></div><div class="v">' + FR.fmtCf(r.cf_rule) + '</div><div class="fx">' + FR.fmtCf1(r.cf_user) + ' × ' + FR.fmtCf1(r.cf_pakar) + '</div></div>';
    }).join('');
    var fx = '';
    if (rules.length > 1) {
      var prev = +rules[0].cf_rule;
      for (var i = 1; i < rules.length; i++) { var b = +rules[i].cf_rule; fx = FR.fmtCf(prev) + ' + ' + FR.fmtCf(b) + ' × (1 − ' + FR.fmtCf(prev) + ')'; prev = Math.round((prev + b * (1 - prev)) * 100) / 100; }
    }
    h += '<div class="crow tot"><div class="nm">CF Gabungan (' + rules.map(function (r) { return E(r.rkode); }).join(' + ') + ')</div><div class="track"><i style="width:' + Math.round(cf * 100) + '%;background:#DC2626"></i></div><div class="v">' + FR.fmtCf(cf) + '</div><div class="fx">' + E(fx) + '</div></div>';
    $('#contrib').innerHTML = h;
  });
}).catch(function (e) {
  if (e.data && e.data.redirect) { FR.flash('info', e.message); location.href = e.data.redirect; return; }
  FR.showAlert('error', FR.errMsg(e));
});
