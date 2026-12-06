FR.boot().then(function () {
  var $ = FR.$, E = FR.esc, q = FR.urlParam('q'), page = 1, nextKode = '';
  FR.initModals(); $('#fQ').value = q;

  function clearErr() { FR.$$('[data-err]').forEach(function (e) { e.hidden = true; e.textContent = ''; }); FR.$$('.input.err').forEach(function (e) { e.classList.remove('err'); }); $('#fBlock').innerHTML = ''; }
  function setErr(errs) {
    var map = { kode: '#fKode', nama: '#fNama' };
    Object.keys(errs).forEach(function (k) { var el = $('[data-err=' + k + ']'); if (!el) return; el.hidden = false; el.innerHTML = FR.icon('alert', 14) + E(errs[k]); $(map[k]).classList.add('err'); });
  }
  function resetForm() {
    clearErr();
    $('#fId').value = 0; $('#fKode').value = nextKode; $('#fNama').value = ''; $('#fDesk').value = '';
    $('#pTitle').textContent = 'Tambah Faktor Risiko'; $('#pSub').textContent = 'Isi data faktor baru untuk basis pengetahuan.';
  }
  function load(p) {
    page = p || page;
    FR.api('admin', { action: 'faktor_list', q: q, page: page }).then(function (d) {
      page = d.page; nextKode = d.next_kode;
      if (!+$('#fId').value && !$('#fKode').value) $('#fKode').value = nextKode;
      $('#tbFaktor').innerHTML = d.rows.length ? d.rows.map(function (r) {
        return '<tr style="height:62px"><td style="padding-left:24px"><span class="code">' + E(r.kode) + '</span></td><td class="b">' + E(r.nama) + '</td><td class="m">' + E(r.deskripsi) + '</td><td>' + r.jml + ' rule</td>' +
          '<td><div class="act"><button class="ib" data-edit="' + r.id + '" aria-label="Ubah">' + FR.icon('pencil', 15) + '</button><button class="ib del" data-del="' + r.id + '" data-nama="' + E(r.nama) + '" aria-label="Hapus">' + FR.icon('trash', 15) + '</button></div></td></tr>';
      }).join('') : '<tr><td colspan="5" class="m" style="text-align:center;height:90px">Tidak ada faktor yang cocok.</td></tr>';
      $('#fInfo').textContent = FR.rangeText(d.page, d.per, d.rows.length, d.total) + d.all_total + ' faktor risiko';
      $('#fPager').innerHTML = FR.pagerHtml(d.page, d.pages); FR.bindPager($('#fPager'), load);
      FR.$$('[data-edit]').forEach(function (b) {
        b.addEventListener('click', function () {
          FR.api('admin', { action: 'faktor_get', id: b.getAttribute('data-edit') }).then(function (r) {
            clearErr(); var f = r.row;
            $('#fId').value = f.id; $('#fKode').value = f.kode; $('#fNama').value = f.nama; $('#fDesk').value = f.deskripsi;
            $('#pTitle').textContent = 'Ubah Faktor Risiko'; $('#pSub').textContent = 'Perbarui data faktor pada basis pengetahuan.';
          }).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
        });
      });
      FR.$$('[data-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = +b.getAttribute('data-del');
          FR.confirmDelete('Hapus faktor risiko?', 'Faktor “' + b.getAttribute('data-nama') + '” akan dihapus permanen dan tidak dapat dikembalikan.', function () {
            FR.api('admin', { action: 'faktor_delete' }, { id: id }).then(function (r) { FR.showAlert('ok', 'Faktor ' + r.kode + ' berhasil dihapus.'); resetForm(); load(); })
              .catch(function (e) { clearErr(); $('#fBlock').innerHTML = '<div class="alert alert-err" style="align-items:center">' + FR.icon('alert', 18) + '<span>' + E(FR.errMsg(e)) + '</span></div>'; });
          });
        });
      });
    }).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
  }
  $('#fSearch').addEventListener('submit', function (e) { e.preventDefault(); q = $('#fQ').value.trim(); load(1); });
  $('#btnTambah').addEventListener('click', function () { resetForm(); $('#fKode').focus(); });
  $('#fBatal').addEventListener('click', resetForm);
  $('#fForm').addEventListener('submit', function (e) {
    e.preventDefault(); clearErr();
    FR.api('admin', { action: 'faktor_save' }, { id: +$('#fId').value, kode: $('#fKode').value, nama: $('#fNama').value, deskripsi: $('#fDesk').value }).then(function () {
      FR.showAlert('ok', 'Faktor risiko berhasil disimpan.'); $('#fKode').value = ''; resetForm(); load();
    }).catch(function (err) { if (err.data && err.data.errors) setErr(err.data.errors); else FR.showAlert('error', FR.errMsg(err)); });
  });
  load(1);
}).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
