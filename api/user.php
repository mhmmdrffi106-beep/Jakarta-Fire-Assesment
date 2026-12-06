<?php
require_once __DIR__ . '/_boot.php';
require_once dirname(__DIR__) . '/includes/wilayah.php';
$u = require_login('user');
$action = gstr('action');

switch ($action) {

case 'dashboard':
    $dist = [];
    foreach (TINGKAT_LIST as $t) $dist[$t] = (int)q_val('SELECT COUNT(*) FROM penilaian WHERE user_id = ? AND tingkat = ?', [$u['id'], $t]);
    out([
        'user' => $u,
        'total' => (int)q_val('SELECT COUNT(*) FROM permukiman WHERE user_id = ?', [$u['id']]),
        'sudah' => (int)q_val('SELECT COUNT(DISTINCT permukiman_id) FROM penilaian WHERE user_id = ?', [$u['id']]),
        'tinggi' => (int)q_val("SELECT COUNT(*) FROM penilaian WHERE user_id = ? AND tingkat IN ('Tinggi','Sangat Tinggi')", [$u['id']]),
        'rata' => (float)(q_val('SELECT AVG(cf_akhir) FROM penilaian WHERE user_id = ?', [$u['id']]) ?? 0),
        'terbaru' => q_all('SELECT p.id, p.cf_akhir, p.tingkat, p.tanggal, m.nama, m.wilayah FROM penilaian p JOIN permukiman m ON m.id = p.permukiman_id WHERE p.user_id = ? ORDER BY p.id DESC LIMIT 5', [$u['id']]),
        'dist' => $dist,
    ]);

case 'riwayat':
    $qs = gstr('q'); $per = 8; $page = page_num();
    $where = 'p.user_id = ?'; $par = [$u['id']];
    if ($qs !== '') { $where .= ' AND (m.nama LIKE ? OR m.kelurahan LIKE ? OR m.wilayah LIKE ?)'; array_push($par, "%$qs%", "%$qs%", "%$qs%"); }
    $total = (int)q_val("SELECT COUNT(*) FROM penilaian p JOIN permukiman m ON m.id = p.permukiman_id WHERE $where", $par);
    $pages = max(1, (int)ceil($total / $per)); $page = min($page, $pages);
    $rows = q_all("SELECT p.id, p.cf_akhir, p.tingkat, p.tanggal, m.nama, m.wilayah, m.kelurahan FROM penilaian p JOIN permukiman m ON m.id = p.permukiman_id WHERE $where ORDER BY p.id DESC LIMIT $per OFFSET " . (($page - 1) * $per), $par);
    out(['rows' => $rows, 'total' => $total, 'pages' => $pages, 'page' => $page, 'per' => $per]);

case 'permukiman':
    out(['permukiman' => q_one('SELECT * FROM permukiman WHERE id = ? AND user_id = ?', [(int)gstr('id'), $u['id']])]);

case 'simpan_permukiman':
    require_post();
    $v = ['nama' => bstr('nama'), 'kelurahan' => bstr('kelurahan'), 'kecamatan' => bstr('kecamatan'), 'wilayah' => bstr('wilayah')];
    $rt = (int)bstr('rt'); $rw = (int)bstr('rw');
    $err = [];
    $wil = wilayah_data();
    if ($v['nama'] === '') $err['nama'] = 'Nama permukiman atau jalan wajib diisi.';
    if (!in_array($v['wilayah'], WILAYAH_LIST, true) || !isset($wil[$v['wilayah']])) {
        $err['wilayah'] = 'Pilih kota / wilayah.';
        if ($v['kecamatan'] === '') $err['kecamatan'] = 'Pilih kecamatan.';
        if ($v['kelurahan'] === '') $err['kelurahan'] = 'Pilih kelurahan.';
    } elseif ($v['kecamatan'] === '') {
        $err['kecamatan'] = 'Pilih kecamatan.';
        if ($v['kelurahan'] === '') $err['kelurahan'] = 'Pilih kelurahan.';
    } elseif (!isset($wil[$v['wilayah']][$v['kecamatan']])) {
        $err['kecamatan'] = 'Kecamatan ' . $v['kecamatan'] . ' bukan bagian dari ' . $v['wilayah'] . '.';
    } elseif ($v['kelurahan'] === '') {
        $err['kelurahan'] = 'Pilih kelurahan.';
    } elseif (!in_array($v['kelurahan'], $wil[$v['wilayah']][$v['kecamatan']], true)) {
        $err['kelurahan'] = 'Kelurahan ' . $v['kelurahan'] . ' bukan bagian dari Kecamatan ' . $v['kecamatan'] . '.';
    }
    if ($rt < 1 || $rt > 30) $err['rt'] = 'Pilih RT.';
    if ($rw < 1 || $rw > 30) $err['rw'] = 'Pilih RW.';
    if ($err) fail('Periksa kembali isian Anda. Semua kolom wajib diisi.', 422, ['errors' => $err]);
    $rt_rw = sprintf('RT %02d / RW %02d', $rt, $rw);
    $id = (int)(body()['id'] ?? 0);
    $ex = $id ? q_one('SELECT id FROM permukiman WHERE id = ? AND user_id = ?', [$id, $u['id']]) : null;
    if ($ex) {
        q('UPDATE permukiman SET nama=?, rt_rw=?, kelurahan=?, kecamatan=?, wilayah=? WHERE id=?', [$v['nama'], $rt_rw, $v['kelurahan'], $v['kecamatan'], $v['wilayah'], $id]);
    } else {
        q('INSERT INTO permukiman (user_id, nama, rt_rw, kelurahan, kecamatan, wilayah) VALUES (?,?,?,?,?,?)', [$u['id'], $v['nama'], $rt_rw, $v['kelurahan'], $v['kecamatan'], $v['wilayah']]);
        $id = (int)db()->lastInsertId();
    }
    out(['id' => $id]);

case 'faktor_form':
    $pid = (int)gstr('pid');
    $pm = $pid ? q_one('SELECT * FROM permukiman WHERE id = ? AND user_id = ?', [$pid, $u['id']]) : null;
    // Wajib isi data permukiman dulu: tanpa permukiman yang sah, pengguna dikembalikan ke halaman input.
    if (!$pm) fail('Isi data permukiman terlebih dahulu sebelum menentukan faktor risiko.', 404, ['redirect' => 'input.html']);
    if (trim((string)$pm['kecamatan']) === '') fail('Lengkapi data permukiman (kecamatan) terlebih dahulu.', 404, ['redirect' => 'input.html?id=' . $pm['id']]);
    $faktor = faktor_penilaian();
    if (!$faktor) fail('Belum ada faktor risiko yang aktif. Hubungi admin.', 404);
    $awal = [];
    $last = q_one('SELECT id FROM penilaian WHERE permukiman_id = ? ORDER BY id DESC LIMIT 1', [$pm['id']]);
    if ($last) {
        foreach (q_all('SELECT faktor_id, kondisi_id, cf_user FROM penilaian_detail WHERE penilaian_id = ?', [$last['id']]) as $r)
            $awal[$r['faktor_id']] = ['kondisi_id' => (int)$r['kondisi_id'], 'cf' => (float)$r['cf_user']];
    }
    out(['permukiman' => $pm, 'faktor' => $faktor, 'awal' => (object)$awal]);

case 'simpan_penilaian':
    require_post();
    $pid = (int)(body()['pid'] ?? 0);
    $pm = q_one('SELECT * FROM permukiman WHERE id = ? AND user_id = ?', [$pid, $u['id']]);
    if (!$pm) fail('Permukiman tidak ditemukan.', 404, ['redirect' => 'input.html']);
    if (trim((string)$pm['kecamatan']) === '') fail('Lengkapi data permukiman (kecamatan) terlebih dahulu.', 404, ['redirect' => 'input.html?id=' . $pm['id']]);
    $faktor = faktor_penilaian();
    $in = body()['jawaban'] ?? [];
    $jawab = [];
    foreach ($faktor as $f) {
        $j = $in[$f['id']] ?? null;
        $kid = (int)($j['kondisi_id'] ?? 0); $cf = round((float)($j['cf_user'] ?? 0), 1);
        $ok = false;
        foreach ($f['kondisi'] as $k) if ((int)$k['id'] === $kid) $ok = true;
        if (!$ok || !in_array($cf, KEYAKINAN_NILAI, true)) fail('Semua faktor wajib dijawab (kondisi dan tingkat keyakinan).', 422);
        $jawab[$f['id']] = ['kondisi_id' => $kid, 'cf_user' => $cf];
    }
    $hasil = hitung_cf($jawab);
    $pdo = db(); $pdo->beginTransaction();
    try {
        q('INSERT INTO penilaian (permukiman_id, user_id, cf_akhir, tingkat, tanggal) VALUES (?,?,?,?,NOW())', [$pm['id'], $u['id'], $hasil['cf'], $hasil['tingkat']]);
        $nid = (int)$pdo->lastInsertId();
        foreach ($hasil['detail'] as $d) {
            q('INSERT INTO penilaian_detail (penilaian_id, faktor_id, kondisi_id, cf_user, rule_id, cf_pakar, cf_rule) VALUES (?,?,?,?,?,?,?)',
              [$nid, $d['faktor_id'], $d['kondisi_id'], $d['cf_user'], $d['rule_id'], $d['cf_pakar'], $d['cf_rule']]);
        }
        $pdo->commit();
    } catch (Throwable $ex) { $pdo->rollBack(); throw $ex; }
    out(['id' => $nid]);

case 'penilaian':
    $id = (int)gstr('id');
    $sql = 'SELECT p.id, p.cf_akhir, p.tingkat, p.tanggal, m.nama, m.rt_rw, m.kelurahan, m.kecamatan, m.wilayah FROM penilaian p JOIN permukiman m ON m.id = p.permukiman_id WHERE p.user_id = ?';
    $p = $id ? q_one($sql . ' AND p.id = ?', [$u['id'], $id]) : q_one($sql . ' ORDER BY p.id DESC LIMIT 1', [$u['id']]);
    if (!$p) fail('Belum ada hasil penilaian. Mulai penilaian baru terlebih dahulu.', 404, ['redirect' => 'input.html']);
    $detail = q_all('SELECT d.faktor_id, d.cf_user, d.cf_pakar, d.cf_rule, d.rule_id, f.kode AS fkode, f.nama AS fnama, k.nama AS knama, r.kode AS rkode
                     FROM penilaian_detail d JOIN faktor f ON f.id = d.faktor_id JOIN faktor_kondisi k ON k.id = d.kondisi_id
                     LEFT JOIN rule r ON r.id = d.rule_id WHERE d.penilaian_id = ? ORDER BY f.kode', [$p['id']]);
    $items = q_all('SELECT judul, deskripsi, prioritas, ikon FROM rekomendasi_item WHERE tingkat = ? ORDER BY urutan, id', [$p['tingkat']]);
    out(['p' => $p, 'detail' => $detail, 'items' => $items]);
}
fail('Aksi tidak dikenal.', 404);
