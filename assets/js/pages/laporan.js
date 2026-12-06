FR.boot().then(function () {
  var $ = FR.$, E = FR.esc, page = 1, qtxt = FR.urlParam('q'), first = true;
  function cur() { return { wilayah: $('#lWilayah').value, awal: $('#lAwal').value, akhir: $('#lAkhir').value, tingkat: $('#lTingkat').value, q: qtxt }; }
  function load(p) {
    page = p || 1;
    var params = { action: 'laporan', page: page };
    if (first) { if (new URLSearchParams(location.search).has('wilayah')) params.wilayah = FR.urlParam('wilayah'); }
    else { var c = cur(); params.wilayah = c.wilayah; params.awal = c.awal; params.akhir = c.akhir; params.tingkat = c.tingkat; params.q = c.q; }
    if (first && qtxt) params.q = qtxt;
    FR.api('admin', params).then(function (d) {
      if (first) {
        $('#lWilayah').value = d.filter.wilayah; $('#lAwal').value = d.filter.awal; $('#lAkhir').value = d.filter.akhir; $('#lTingkat').value = d.filter.tingkat;
        $('#lblAwal').textContent = FR.fmtTgl(d.filter.awal); $('#lblAkhir').textContent = FR.fmtTgl(d.filter.akhir); first = false;
      }
      page = d.page;
      $('#stTotal').textContent = d.stat.total; $('#stAvg').textContent = FR.fmtCf(d.stat.avg); $('#stMax').textContent = FR.fmtCf(d.stat.max); $('#stHi').textContent = d.stat.hi;
      $('#lgTitle').textContent = 'Hasil Penilaian: ' + (d.filter.wilayah || 'Semua Wilayah');
      $('#tbLaporan').innerHTML = d.rows.length ? d.rows.map(function (r, i) {
        return '<tr><td style="padding-left:28px">' + (d.offset + i + 1) + '</td><td class="b">' + E(r.nama) + '</td><td class="m">' + E(r.kelurahan) + '</td><td>' + E(r.penilai) + '</td><td class="m">' + FR.fmtTgl(r.tanggal) + '</td><td class="cf">' + FR.fmtCf(r.cf_akhir) + '</td><td>' + FR.badge(r.tingkat) + '</td></tr>';
      }).join('') : '<tr><td colspan="7" class="m" style="text-align:center;height:90px">Tidak ada data pada filter ini.</td></tr>';
      $('#lInfo').textContent = FR.rangeText(d.page, d.per, d.rows.length, d.total) + d.total + ' data';
      $('#lPager').innerHTML = FR.pagerHtml(d.page, d.pages); FR.bindPager($('#lPager'), load);
    }).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
  }
  ['lAwal', 'lAkhir'].forEach(function (id) {
    $('#' + id).addEventListener('change', function () { if (this.value) $('#' + (id === 'lAwal' ? 'lblAwal' : 'lblAkhir')).textContent = FR.fmtTgl(this.value); });
  });
  $('#lForm').addEventListener('submit', function (e) { e.preventDefault(); load(1); });
  load(1);
}).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
