FR.boot().then(function () {
  var $ = FR.$, E = FR.esc, page = 1, sel = null, adding = false, meta = null, qtxt = FR.urlParam('q');
  FR.initModals();
  FR.bindSlider($('#rCf'), '#cfVal', '#exVal');

  function setSlider(v) { $('#rCf').value = v; $('#rCf').dispatchEvent(new Event('input')); }
  function showForm() {
    $('#rMsg').innerHTML = '';
    if (adding || !sel) {
      $('#pTitle').textContent = 'Tambah Rule'; $('#pChip').hidden = true; $('#pSub').hidden = false; $('#rAddFields').hidden = false; $('#rId').value = 0;
      if (!adding) { adding = true; }
      $('#rKondisi').value = ''; $('#rTingkat').value = 'Sedang'; setSlider(0.5); fillKondisi();
    } else {
      $('#pTitle').textContent = 'Ubah Rule ' + sel.kode; $('#pChip').hidden = false; $('#pChip').textContent = sel.fnama + ' · ' + sel.knama; $('#pSub').hidden = true; $('#rAddFields').hidden = true;
      $('#rId').value = sel.id; $('#rTingkat').value = sel.tingkat; setSlider(sel.cf_pakar);
    }
  }
  function fillKondisi() {
    var dl = $('#kondisiList'); dl.innerHTML = '';
    (meta.kondisi[$('#rFaktor').value] || []).forEach(function (n) { var o = document.createElement('option'); o.value = n; dl.appendChild(o); });
  }
  function load(p) {
    page = p || page;
    FR.api('admin', { action: 'rule_list', faktor: $('#rFilterFaktor').value, tingkat: $('#rFilterTingkat').value, q: qtxt, page: page }).then(function (d) {
      page = d.page;
      $('#tbRule').innerHTML = d.rows.length ? d.rows.map(function (r) {
        return '<tr class="' + (sel && +sel.id === +r.id && !adding ? 'sel' : '') + '" style="height:62px"><td style="padding-left:24px"><span class="code">' + E(r.kode) + '</span></td><td class="b">' + E(r.fnama) + '</td><td>' + E(r.knama) + '</td><td>' + FR.badge(r.tingkat) + '</td>' +
          '<td><div class="cfbar"><div class="bar"><i class="bg-' + FR.slug(r.tingkat) + '" style="width:' + Math.round(r.cf_pakar * 100) + '%"></i></div><b>' + FR.fmtCf(r.cf_pakar) + '</b></div></td>' +
          '<td><div class="act"><button class="ib" data-edit="' + r.id + '" aria-label="Ubah">' + FR.icon('pencil', 15) + '</button><button class="ib del" data-del="' + r.id + '" data-kode="' + E(r.kode) + '" data-info="' + E(r.fnama + ' · ' + r.knama) + '" aria-label="Hapus">' + FR.icon('trash', 15) + '</button></div></td></tr>';
      }).join('') : '<tr><td colspan="6" class="m" style="text-align:center;height:90px">Tidak ada rule yang cocok.</td></tr>';
      $('#rInfo').textContent = FR.rangeText(d.page, d.per, d.rows.length, d.total) + d.all_total + ' rule';
      $('#rPager').innerHTML = FR.pagerHtml(d.page, d.pages); FR.bindPager($('#rPager'), load);
      FR.$$('[data-edit]').forEach(function (b) { b.addEventListener('click', function () { FR.api('admin', { action: 'rule_get', id: b.getAttribute('data-edit') }).then(function (r) { sel = r.row; adding = false; showForm(); load(); }); }); });
      FR.$$('[data-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = +b.getAttribute('data-del');
          FR.confirmDelete('Hapus rule?', 'Rule ' + b.getAttribute('data-kode') + ' (' + b.getAttribute('data-info') + ') akan dihapus permanen dan tidak dapat dikembalikan.', function () {
            FR.api('admin', { action: 'rule_delete' }, { id: id }).then(function (r) { FR.showAlert('ok', 'Rule ' + r.kode + ' berhasil dihapus.'); if (sel && +sel.id === id) { sel = null; adding = true; showForm(); } load(); })
              .catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
          });
        });
      });
    }).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
  }

  FR.api('admin', { action: 'rule_meta' }).then(function (m) {
    meta = m;
    var opts = m.faktor.map(function (f) { return '<option value="' + f.id + '">' + E(f.nama) + '</option>'; }).join('');
    $('#rFilterFaktor').insertAdjacentHTML('beforeend', opts);
    $('#rFaktor').innerHTML = m.faktor.map(function (f) { return '<option value="' + f.id + '">' + E(f.kode + ' · ' + f.nama) + '</option>'; }).join('');
    $('#rFaktor').addEventListener('change', fillKondisi);
    return FR.api('admin', { action: 'rule_get', kode: 'R02' });
  }).then(function (r) { sel = r.row; showForm(); load(1); }).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });

  $('#rFilterFaktor').addEventListener('change', function () { load(1); });
  $('#rFilterTingkat').addEventListener('change', function () { load(1); });
  $('#btnTambah').addEventListener('click', function () { adding = true; showForm(); load(); });
  $('#rBatal').addEventListener('click', function () { adding = false; FR.api('admin', { action: 'rule_get', kode: 'R02' }).then(function (r) { sel = r.row; showForm(); load(); }); });
  $('#rForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var payload = { id: +$('#rId').value, tingkat: $('#rTingkat').value, cf_pakar: $('#rCf').value };
    if (!payload.id) { payload.faktor_id = +$('#rFaktor').value; payload.kondisi = $('#rKondisi').value.trim(); }
    FR.api('admin', { action: 'rule_save' }, payload).then(function (r) {
      FR.showAlert('ok', payload.id ? 'Rule berhasil diperbarui.' : 'Rule baru berhasil ditambahkan.');
      return FR.api('admin', { action: 'rule_get', id: r.id }).then(function (g) { sel = g.row; adding = false; showForm(); load(); });
    }).catch(function (err) { $('#rMsg').innerHTML = '<div style="margin-bottom:16px">' + FR.alertHtml('error', FR.errMsg(err)) + '</div>'; });
  });
}).catch(function (e) { FR.showAlert('error', FR.errMsg(e)); });
