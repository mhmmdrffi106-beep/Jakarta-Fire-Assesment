FR.boot().then(function () {
  var $ = FR.$, E = FR.esc, tab = FR.urlParam('tab', 'rekom');
  FR.initModals();
  if (['faktor', 'rule', 'rekom'].indexOf(tab) < 0) tab = 'rekom';

  function counts() {
    return FR.api('admin', { action: 'counts' }).then(function (c) {
      $('#nFaktor').textContent = c.faktor + ' data'; $('#nRule').textContent = c.rule + ' data'; $('#nRekom').textContent = c.rekom + ' data'; return c;
    });
  }
  function setTab(t) {
    tab = t;
    FR.$$('[data-tab]').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-tab') === t); });
    render();
  }
  FR.$$('[data-tab]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); history.replaceState(null, '', '?tab=' + a.getAttribute('data-tab')); setTab(a.getAttribute('data-tab')); }); });

  function head(title, sub, btn) {
    return '<div class="kb-head"><div><h2 class="card-h">' + title + '</h2><div class="card-sub">' + sub + '</div></div>' + btn + '</div>';
  }
  function render() {
    var card = $('#kbCard');
    if (tab === 'rekom') {
      FR.api('admin', { action: 'rekom_list' }).then(function (d) {
        card.innerHTML = head('Rekomendasi Mitigasi', 'Basis pengetahuan: tingkat risiko dan saran tindakan', '<button class="btn btn-primary btn-sm" id="btnAdd">' + FR.icon('plus', 16) + 'Tambah Pengetahuan</button>') +
          '<table class="tbl"><thead><tr><th style="width:240px">Tingkat Risiko</th><th>Rekomendasi</th><th style="width:170px">Diperbarui</th><th style="width:120px">Aksi</th></tr></thead><tbody>' +
          (d.rows.length ? d.rows.map(function (r) {
            return '<tr><td>' + FR.badge(r.tingkat) + '</td><td class="rekom-txt">' + E(r.ringkasan) + '</td><td class="m">' + FR.fmtTgl(r.diperbarui) + '</td><td><div class="act">' +
              '<button class="ib" data-edit="' + r.id + '" aria-label="Ubah">' + FR.icon('pencil', 15) + '</button>' +
              '<button class="ib del" data-del="' + r.id + '" data-tingkat="' + E(r.tingkat) + '" aria-label="Hapus">' + FR.icon('trash', 15) + '</button></div></td></tr>';
          }).join('') : '<tr><td colspan="4" class="m" style="text-align:center;height:80px">Belum ada data rekomendasi.</td></tr>') +
          '</tbody></table><div class="tbl-foot"><span>Menampilkan ' + d.rows.length + ' dari ' + d.rows.length + ' data</span></div>';
        $('#btnAdd').addEventListener('click', function () { openForm(null); });
        FR.$$('[data-edit]', card).forEach(function (b) { b.addEventListener('click', function () { openForm(b.getAttribute('data-edit')); }); });
        FR.$$('[data-del]', card).forEach(function (b) {
          b.addEventListener('click', function () {
            var id = +b.getAttribute('data-del'), t = b.getAttribute('data-tingkat');
            FR.confirmDelete('Hapus data pengetahuan?', 'Rekomendasi untuk tingkat risiko “' + t + '” akan dihapus permanen dan tidak dapat dikembalikan.', function () {
              FR.api('admin', { action: 'rekom_delete' }, { id: id }).then(function () { FR.showAlert('ok', 'Rekomendasi untuk tingkat risiko “' + t + '” berhasil dihapus.'); counts(); render(); })
                .catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
            });
          });
        });
      }).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
    } else if (tab === 'faktor') {
      FR.api('admin', { action: 'faktor_list', per: 100 }).then(function (d) {
        card.innerHTML = head('Faktor Risiko', 'Basis pengetahuan: daftar faktor penentu risiko', '<a class="btn btn-primary btn-sm" href="faktor.html">Kelola Faktor</a>') +
          '<table class="tbl"><thead><tr><th style="width:110px">Kode</th><th style="width:260px">Nama Faktor</th><th>Deskripsi</th><th style="width:110px">Rule</th></tr></thead><tbody>' +
          d.rows.map(function (r) { return '<tr><td><span class="code">' + E(r.kode) + '</span></td><td class="b">' + E(r.nama) + '</td><td class="m">' + E(r.deskripsi) + '</td><td>' + r.jml + ' rule</td></tr>'; }).join('') +
          '</tbody></table><div class="tbl-foot"><span>Menampilkan ' + d.rows.length + ' dari ' + d.all_total + ' data</span></div>';
      }).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
    } else {
      FR.api('admin', { action: 'rule_list', per: 12 }).then(function (d) {
        card.innerHTML = head('Rule &amp; Nilai CF Pakar', 'Basis pengetahuan: aturan penilaian dan bobot pakar', '<a class="btn btn-primary btn-sm" href="rule.html">Kelola Rule</a>') +
          '<table class="tbl"><thead><tr><th style="width:100px">Kode</th><th style="width:240px">Faktor</th><th style="width:200px">Kondisi</th><th style="width:190px">Tingkat Risiko</th><th>CF Pakar</th></tr></thead><tbody>' +
          d.rows.map(function (r) { return '<tr><td><span class="code">' + E(r.kode) + '</span></td><td class="b">' + E(r.fnama) + '</td><td>' + E(r.knama) + '</td><td>' + FR.badge(r.tingkat) + '</td><td class="cf">' + FR.fmtCf(r.cf_pakar) + '</td></tr>'; }).join('') +
          '</tbody></table><div class="tbl-foot"><span>Menampilkan ' + d.rows.length + ' dari ' + d.all_total + ' rule</span></div>';
      }).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
    }
  }

  /* ----- form tambah/ubah rekomendasi ----- */
  function addStep(v) {
    var d = document.createElement('div'); d.innerHTML = $('#stepTpl').innerHTML.trim();
    var row = d.firstChild; v = v || {};
    row.querySelector('[data-f=judul]').value = v.judul || '';
    row.querySelector('[data-f=deskripsi]').value = v.deskripsi || '';
    if (v.prioritas) row.querySelector('[data-f=prioritas]').value = v.prioritas;
    if (v.ikon) row.querySelector('[data-f=ikon]').value = v.ikon;
    $('#fmSteps').appendChild(row);
  }
  $('#addStep').addEventListener('click', function () { addStep(); });
  $('#fmSteps').addEventListener('click', function (e) {
    var r = e.target.closest('[data-rm-step]'); if (r && FR.$$('.step-row').length > 1) r.closest('.step-row').remove();
  });
  function openForm(id) {
    $('#fmErr').innerHTML = ''; $('#fmSteps').innerHTML = '';
    if (!id) {
      $('#fmTitle').textContent = 'Tambah Pengetahuan'; $('#fmId').value = 0; $('#fmTingkat').value = 'Rendah'; $('#fmRingkasan').value = '';
      addStep({ prioritas: 'Prioritas Utama', ikon: 'check' }); FR.openModal('formModal'); return;
    }
    FR.api('admin', { action: 'rekom_get', id: id }).then(function (d) {
      var r = d.row;
      $('#fmTitle').textContent = 'Ubah Pengetahuan'; $('#fmId').value = r.id; $('#fmTingkat').value = r.tingkat; $('#fmRingkasan').value = r.ringkasan;
      (r.items.length ? r.items : [{ prioritas: 'Prioritas Utama', ikon: 'check' }]).forEach(addStep);
      FR.openModal('formModal');
    }).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
  }
  $('#fmForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var items = FR.$$('.step-row').map(function (r) {
      return { judul: r.querySelector('[data-f=judul]').value, deskripsi: r.querySelector('[data-f=deskripsi]').value, prioritas: r.querySelector('[data-f=prioritas]').value, ikon: r.querySelector('[data-f=ikon]').value };
    });
    FR.api('admin', { action: 'rekom_save' }, { id: +$('#fmId').value, tingkat: $('#fmTingkat').value, ringkasan: $('#fmRingkasan').value, items: items }).then(function () {
      FR.closeModals(); FR.showAlert('ok', 'Pengetahuan berhasil disimpan.'); counts(); setTab('rekom');
    }).catch(function (err) { $('#fmErr').innerHTML = '<div style="margin-bottom:14px">' + FR.alertHtml('error', FR.errMsg(err)) + '</div>'; });
  });

  counts().then(function () { setTab(tab); });
}).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
