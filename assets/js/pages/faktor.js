FR.boot().then(function () {
  var $ = FR.$, E = FR.esc;
  var KY = [['Tidak yakin', 0.2], ['Kurang yakin', 0.4], ['Cukup yakin', 0.6], ['Yakin', 0.8], ['Sangat yakin', 1.0]];
  return FR.api('user', { action: 'faktor_form', pid: FR.urlParam('pid') }).then(function (d) {
    var pm = d.permukiman, faktor = d.faktor, awal = d.awal || {};
    $('#lbNama').textContent = pm.nama;
    $('#lbDetail').textContent = pm.rt_rw + ' · Kelurahan ' + pm.kelurahan + (pm.kecamatan ? ' · Kecamatan ' + pm.kecamatan : '') + ' · ' + pm.wilayah;
    $('#btnBack').href = 'input.html?id=' + pm.id;
    $('#fgrid').innerHTML = faktor.map(function (f) {
      var a = awal[f.id];
      return '<div class="card fcard" data-fid="' + f.id + '"><div class="ft"><span class="fc">' + E(f.kode) + '</span><h3>' + E(f.nama) + '</h3></div>' +
        '<div class="fd">' + E(f.pertanyaan || f.deskripsi) + '</div><div class="mini">Kondisi</div><div class="opts">' +
        f.kondisi.map(function (k) { return '<label class="opt"><input type="radio" name="kondisi' + f.id + '" value="' + k.id + '"' + (a && +a.kondisi_id === +k.id ? ' checked' : '') + '><span>' + E(k.nama) + '</span></label>'; }).join('') +
        '</div><div class="mini">Tingkat keyakinan</div><div class="conf">' +
        KY.map(function (k) { return '<label><input type="radio" name="yakin' + f.id + '" value="' + k[1] + '"' + (a && Math.abs(+a.cf - k[1]) < 0.001 ? ' checked' : '') + '><span>' + k[0] + '<em>' + k[1].toFixed(1) + '</em></span></label>'; }).join('') +
        '</div></div>';
    }).join('');

    var fc = $('#faktorCount'), total = faktor.length;
    function done() { return FR.$$('.fcard').filter(function (c) { return c.querySelector('input[name^=kondisi]:checked') && c.querySelector('input[name^=yakin]:checked'); }).length; }
    function cnt() { var n = done(); fc.textContent = 'Semua faktor wajib dijawab (' + n + ' dari ' + total + ' terisi)'; fc.style.color = n === total ? '' : '#DC2626'; }
    $('#faktorForm').addEventListener('change', cnt); cnt();
    $('#faktorForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (done() < total) { FR.showAlert('error', 'Semua faktor wajib dijawab (kondisi dan tingkat keyakinan).'); return; }
      var jawaban = {};
      faktor.forEach(function (f) {
        jawaban[f.id] = { kondisi_id: +$('input[name=kondisi' + f.id + ']:checked').value, cf_user: +$('input[name=yakin' + f.id + ']:checked').value };
      });
      var btn = $('#faktorForm button[type=submit]'); btn.disabled = true;
      FR.api('user', { action: 'simpan_penilaian' }, { pid: pm.id, jawaban: jawaban }).then(function (r) {
        location.href = 'hasil.html?id=' + r.id;
      }).catch(function (err) { btn.disabled = false; FR.showAlert('error', FR.errMsg(err)); });
    });
  });
}).catch(function (e) {
  if (e.data && e.data.redirect) { FR.flash('info', e.message); location.href = e.data.redirect; return; }
  FR.showAlert('error', FR.errMsg(e));
});
