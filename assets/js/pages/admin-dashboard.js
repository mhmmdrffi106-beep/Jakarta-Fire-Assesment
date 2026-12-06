FR.boot().then(function () {
  var $ = FR.$, E = FR.esc;
  var colors = { 'Rendah': '#22C55E', 'Sedang': '#FACC15', 'Tinggi': '#EF4444', 'Sangat Tinggi': '#991B1B' };
  return FR.api('admin', { action: 'dashboard' }).then(function (d) {
    $('#aTotal').textContent = d.total_penilaian; $('#aFaktor').textContent = d.total_faktor; $('#aRule').textContent = d.total_rule; $('#aRekom').textContent = d.total_rekom;
    var BL = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
    if (d.awal) { var a = FR.fmtTgl(d.awal).split(' '); $('#barSub').textContent = 'Jumlah penilaian ' + parseInt(a[0], 10) + ' ' + a[1] + ' – ' + FR.fmtTgl(d.akhir); }
    var max = Math.max(1, Math.max.apply(null, d.per_wilayah.map(function (x) { return x.n; })));
    var grid = ''; for (var i = 0; i < 6; i++) grid += '<div class="g" style="bottom:' + (i * 31) + 'px"></div>';
    $('#bars').innerHTML = grid + d.per_wilayah.map(function (x) { return '<div class="c"><b>' + x.n + '</b><i style="height:' + Math.max(4, Math.round(x.n / max * 150)) + 'px"></i></div>'; }).join('');
    $('#barX').innerHTML = d.per_wilayah.map(function (x) { return '<span>' + E(x.nama) + '</span>'; }).join('');

    var sum = Math.max(1, FR.TINGKAT.reduce(function (s, t) { return s + d.dist[t]; }, 0)), R = 66, C = 2 * Math.PI * R, cum = 0, svg = '';
    FR.TINGKAT.forEach(function (t) {
      var len = d.dist[t] / sum * C, vis = Math.max(0, len - 3);
      svg += '<circle cx="81" cy="81" r="' + R + '" fill="none" stroke="' + colors[t] + '" stroke-width="30" stroke-dasharray="' + vis.toFixed(2) + ' ' + (C - vis).toFixed(2) + '" stroke-dashoffset="' + (-cum).toFixed(2) + '"/>';
      cum += len;
    });
    $('#donutSvg').innerHTML = svg; $('#dTotal').textContent = d.total_penilaian;
    $('#donutLeg').innerHTML = FR.TINGKAT.map(function (t) { return '<div><i style="background:' + colors[t] + '"></i>' + t + '<b>' + d.dist[t] + '</b></div>'; }).join('');
    $('#tbTerbaru').innerHTML = d.terbaru.map(function (r) {
      return '<tr><td class="b">' + E(r.nama) + '</td><td>' + E(r.penilai) + '</td><td class="m">' + E(r.wilayah) + '</td><td class="m">' + FR.fmtTgl(r.tanggal) + '</td><td class="cf">' + FR.fmtCf(r.cf_akhir) + '</td><td>' + FR.badge(r.tingkat) + '</td></tr>';
    }).join('');
  });
}).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
