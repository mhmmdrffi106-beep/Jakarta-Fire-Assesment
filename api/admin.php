<?php
require_once __DIR__ . '/_boot.php';
$u = require_login('admin');
$action = gstr('action');

switch ($action) {

case 'dashboard':
    $wilayahOrder = ['Jakarta Barat' => 'Barat', 'Jakarta Utara' => 'Utara', 'Jakarta Pusat' => 'Pusat', 'Jakarta Timur' => 'Timur', 'Jakarta Selatan' => 'Selatan'];
    $per = [];
    foreach ($wilayahOrder as $full => $short) $per[] = ['nama' => $short, 'n' => (int)q_val('SELECT COUNT(*) FROM penilaian p JOIN permukiman m ON m.id = p.permukiman_id WHERE m.wilayah = ?', [$full])];
    $dist = [];
    foreach (TINGKAT_LIST as $t) $dist[$t] = (int)q_val('SELECT COUNT(*) FROM penilaian WHERE tingkat = ?', [$t]);
    out([
        'total_penilaian' => (int)q_val('SELECT COUNT(*) FROM penilaian'),
        'total_faktor' => (int)q_val('SELECT COUNT(*) FROM faktor'),
        'total_rule' => (int)q_val('SELECT COUNT(*) FROM rule'),
        'total_rekom' => (int)q_val('SELECT COUNT(*) FROM rekomendasi'),
        'per_wilayah' => $per, 'dist' => $dist,
        'awal' => q_val('SELECT MIN(tanggal) FROM penilaian'), 'akhir' => q_val('SELECT MAX(tanggal) FROM penilaian'),
        'terbaru' => q_all('SELECT p.cf_akhir, p.tingkat, p.tanggal, m.nama, m.wilayah, us.nama AS penilai FROM penilaian p JOIN permukiman m ON m.id = p.permukiman_id JOIN users us ON us.id = p.user_id ORDER BY p.id DESC LIMIT 3'),
    ]);

/* ---------- basis pengetahuan: rekomendasi ---------- */
case 'counts':
    out(['faktor' => (int)q_val('SELECT COUNT(*) FROM faktor'), 'rule' => (int)q_val('SELECT COUNT(*) FROM rule'), 'rekom' => (int)q_val('SELECT COUNT(*) FROM rekomendasi')]);

case 'rekom_list':
    out(['rows' => q_all("SELECT * FROM rekomendasi ORDER BY FIELD(tingkat,'Rendah','Sedang','Tinggi','Sangat Tinggi')")]);

case 'rekom_get':
    $r = q_one('SELECT * FROM rekomendasi WHERE id = ?', [(int)gstr('id')]);
    if (!$r) fail('Data tidak ditemukan.', 404);
    $r['items'] = q_all('SELECT judul, deskripsi, prioritas, ikon FROM rekomendasi_item WHERE tingkat = ? ORDER BY urutan', [$r['tingkat']]);
    out(['row' => $r]);

case 'rekom_save':
    require_post();
    $id = (int)(body()['id'] ?? 0); $tingkat = bstr('tingkat'); $ringkasan = bstr('ringkasan'); $steps = body()['items'] ?? [];
    $ikonOk = ['extinguisher', 'zap', 'road', 'users', 'check', 'wrench', 'droplet', 'home', 'bulb', 'shield'];
    if (!in_array($tingkat, TINGKAT_LIST, true)) fail('Pilih tingkat risiko.', 422);
    if ($ringkasan === '') fail('Ringkasan rekomendasi wajib diisi.', 422);
    if (q_one('SELECT id FROM rekomendasi WHERE tingkat = ? AND id <> ?', [$tingkat, $id])) fail('Rekomendasi untuk tingkat risiko ini sudah ada.', 422);
    $pdo = db(); $pdo->beginTransaction();
    try {
        if ($id) {
            $old = q_one('SELECT tingkat FROM rekomendasi WHERE id = ?', [$id]);
            if (!$old) fail('Data tidak ditemukan.', 404);
            q('UPDATE rekomendasi SET tingkat = ?, ringkasan = ?, diperbarui = NOW() WHERE id = ?', [$tingkat, $ringkasan, $id]);
            q('DELETE FROM rekomendasi_item WHERE tingkat = ?', [$old['tingkat']]);
        } else {
            q('INSERT INTO rekomendasi (tingkat, ringkasan, diperbarui) VALUES (?,?,NOW())', [$tingkat, $ringkasan]);
            q('DELETE FROM rekomendasi_item WHERE tingkat = ?', [$tingkat]);
        }
        $n = 0;
        foreach ($steps as $s) {
            $j = trim((string)($s['judul'] ?? '')); if ($j === '') continue; $n++;
            $pr = ($s['prioritas'] ?? '') === 'Prioritas Utama' ? 'Prioritas Utama' : 'Disarankan';
            $ik = in_array($s['ikon'] ?? '', $ikonOk, true) ? $s['ikon'] : 'check';
            q('INSERT INTO rekomendasi_item (tingkat, urutan, judul, deskripsi, prioritas, ikon) VALUES (?,?,?,?,?,?)', [$tingkat, $n, $j, trim((string)($s['deskripsi'] ?? '')), $pr, $ik]);
        }
        $pdo->commit();
    } catch (Throwable $ex) { $pdo->rollBack(); throw $ex; }
    out(['ok' => true]);

case 'rekom_delete':
    require_post();
    $r = q_one('SELECT * FROM rekomendasi WHERE id = ?', [(int)(body()['id'] ?? 0)]);
    if (!$r) fail('Data tidak ditemukan.', 404);
    q('DELETE FROM rekomendasi_item WHERE tingkat = ?', [$r['tingkat']]);
    q('DELETE FROM rekomendasi WHERE id = ?', [$r['id']]);
    out(['ok' => true, 'tingkat' => $r['tingkat']]);

/* ---------- faktor ---------- */
case 'faktor_list':
    $qs = gstr('q'); $per = (int)gstr('per', '8'); $per = max(1, min(100, $per)); $page = page_num();
    $where = '1=1'; $par = [];
    if ($qs !== '') { $where = '(f.kode LIKE ? OR f.nama LIKE ?)'; $par = ["%$qs%", "%$qs%"]; }
    $total = (int)q_val("SELECT COUNT(*) FROM faktor f WHERE $where", $par);
    $pages = max(1, (int)ceil($total / $per)); $page = min($page, $pages);
    $rows = q_all("SELECT f.id, f.kode, f.nama, f.deskripsi, (SELECT COUNT(*) FROM rule r WHERE r.faktor_id = f.id) AS jml FROM faktor f WHERE $where ORDER BY f.kode LIMIT $per OFFSET " . (($page - 1) * $per), $par);
    $max = (int)q_val("SELECT MAX(CAST(SUBSTRING(kode, 2) AS UNSIGNED)) FROM faktor WHERE kode REGEXP '^F[0-9]+$'");
    out(['rows' => $rows, 'total' => $total, 'all_total' => (int)q_val('SELECT COUNT(*) FROM faktor'), 'pages' => $pages, 'page' => $page, 'per' => $per, 'next_kode' => 'F' . str_pad((string)($max + 1), 2, '0', STR_PAD_LEFT)]);

case 'faktor_get':
    $r = q_one('SELECT id, kode, nama, deskripsi FROM faktor WHERE id = ?', [(int)gstr('id')]);
    if (!$r) fail('Data tidak ditemukan.', 404);
    out(['row' => $r]);

case 'faktor_save':
    require_post();
    $id = (int)(body()['id'] ?? 0); $kode = strtoupper(bstr('kode')); $nama = bstr('nama'); $desk = bstr('deskripsi');
    $err = [];
    if ($kode === '') $err['kode'] = 'Kode faktor wajib diisi.';
    elseif (!preg_match('/^[A-Z0-9\-]{1,10}$/', $kode)) $err['kode'] = 'Kode hanya boleh huruf, angka, dan tanda hubung.';
    elseif (q_one('SELECT id FROM faktor WHERE kode = ? AND id <> ?', [$kode, $id])) $err['kode'] = 'Kode ' . $kode . ' sudah terdaftar';
    if ($nama === '') $err['nama'] = 'Nama faktor wajib diisi.';
    if ($err) fail('Periksa kembali isian Anda.', 422, ['errors' => $err]);
    if ($id) q('UPDATE faktor SET kode=?, nama=?, deskripsi=? WHERE id=?', [$kode, $nama, $desk, $id]);
    else q('INSERT INTO faktor (kode, nama, deskripsi, pertanyaan, wajib) VALUES (?,?,?,?,1)', [$kode, $nama, $desk, '']);
    out(['ok' => true]);

case 'faktor_delete':
    require_post();
    $id = (int)(body()['id'] ?? 0);
    $f = q_one('SELECT * FROM faktor WHERE id = ?', [$id]);
    if (!$f) fail('Data tidak ditemukan.', 404);
    $used = (int)q_val('SELECT COUNT(*) FROM rule WHERE faktor_id = ?', [$id]) + (int)q_val('SELECT COUNT(*) FROM penilaian_detail WHERE faktor_id = ?', [$id]);
    if ($used > 0) fail('Faktor yang masih dipakai pada rule tidak dapat dihapus.', 409);
    q('DELETE FROM faktor WHERE id = ?', [$id]);
    out(['ok' => true, 'kode' => $f['kode']]);

/* ---------- rule ---------- */
case 'rule_meta':
    $km = [];
    foreach (q_all('SELECT faktor_id, nama FROM faktor_kondisi ORDER BY urutan, id') as $k) $km[$k['faktor_id']][] = $k['nama'];
    out(['faktor' => q_all('SELECT id, kode, nama FROM faktor ORDER BY kode'), 'kondisi' => (object)$km]);

case 'rule_list':
    $fF = (int)gstr('faktor'); $fT = gstr('tingkat'); $qs = gstr('q'); $per = 7; $page = page_num();
    $where = '1=1'; $par = [];
    if ($fF) { $where .= ' AND r.faktor_id = ?'; $par[] = $fF; }
    if (in_array($fT, TINGKAT_LIST, true)) { $where .= ' AND r.tingkat = ?'; $par[] = $fT; }
    if ($qs !== '') { $where .= ' AND (r.kode LIKE ? OR f.nama LIKE ? OR k.nama LIKE ?)'; array_push($par, "%$qs%", "%$qs%", "%$qs%"); }
    $per = max(1, min(100, (int)gstr('per', '7')));
    $from = 'FROM rule r JOIN faktor f ON f.id = r.faktor_id JOIN faktor_kondisi k ON k.id = r.kondisi_id';
    $total = (int)q_val("SELECT COUNT(*) $from WHERE $where", $par);
    $pages = max(1, (int)ceil($total / $per)); $page = min($page, $pages);
    $rows = q_all("SELECT r.id, r.kode, r.tingkat, r.cf_pakar, f.nama AS fnama, k.nama AS knama $from WHERE $where ORDER BY r.id LIMIT $per OFFSET " . (($page - 1) * $per), $par);
    out(['rows' => $rows, 'total' => $total, 'all_total' => (int)q_val('SELECT COUNT(*) FROM rule'), 'pages' => $pages, 'page' => $page, 'per' => $per]);

case 'rule_get':
    $sql = 'SELECT r.id, r.kode, r.tingkat, r.cf_pakar, f.nama AS fnama, k.nama AS knama FROM rule r JOIN faktor f ON f.id = r.faktor_id JOIN faktor_kondisi k ON k.id = r.kondisi_id';
    $r = gstr('id') !== '' ? q_one($sql . ' WHERE r.id = ?', [(int)gstr('id')]) : q_one($sql . ' WHERE r.kode = ?', [gstr('kode', 'R02')]);
    if (!$r) $r = q_one($sql . ' ORDER BY r.id LIMIT 1');
    out(['row' => $r]);

case 'rule_save':
    require_post();
    $id = (int)(body()['id'] ?? 0); $tingkat = bstr('tingkat'); $cf = (float)str_replace(',', '.', bstr('cf_pakar', '0'));
    if (!in_array($tingkat, TINGKAT_LIST, true)) fail('Pilih tingkat risiko.', 422);
    if ($cf < 0 || $cf > 1) fail('Nilai CF pakar harus berada pada rentang 0 sampai 1.', 422);
    if ($id) {
        if (!q_one('SELECT id FROM rule WHERE id = ?', [$id])) fail('Rule tidak ditemukan.', 404);
        q('UPDATE rule SET tingkat = ?, cf_pakar = ? WHERE id = ?', [$tingkat, round($cf, 2), $id]);
        out(['ok' => true, 'id' => $id]);
    }
    $fid = (int)(body()['faktor_id'] ?? 0); $kn = bstr('kondisi');
    if (!q_one('SELECT id FROM faktor WHERE id = ?', [$fid])) fail('Pilih faktor risiko.', 422);
    if ($kn === '') fail('Kondisi wajib diisi.', 422);
    $k = q_one('SELECT id FROM faktor_kondisi WHERE faktor_id = ? AND nama = ?', [$fid, $kn]);
    if (!$k) {
        $urut = (int)q_val('SELECT COALESCE(MAX(urutan),0)+1 FROM faktor_kondisi WHERE faktor_id = ?', [$fid]);
        q('INSERT INTO faktor_kondisi (faktor_id, nama, urutan) VALUES (?,?,?)', [$fid, $kn, $urut]);
        $kid = (int)db()->lastInsertId();
    } else $kid = (int)$k['id'];
    if (q_one('SELECT id FROM rule WHERE faktor_id = ? AND kondisi_id = ?', [$fid, $kid])) fail('Rule untuk faktor dan kondisi ini sudah ada.', 422);
    $n = (int)q_val("SELECT COALESCE(MAX(CAST(SUBSTRING(kode, 2) AS UNSIGNED)),0)+1 FROM rule WHERE kode REGEXP '^R[0-9]+$'");
    q('INSERT INTO rule (kode, faktor_id, kondisi_id, tingkat, cf_pakar, aktif) VALUES (?,?,?,?,?,1)', ['R' . str_pad((string)$n, 2, '0', STR_PAD_LEFT), $fid, $kid, $tingkat, round($cf, 2)]);
    out(['ok' => true, 'id' => (int)db()->lastInsertId()]);

case 'rule_delete':
    require_post();
    $r = q_one('SELECT * FROM rule WHERE id = ?', [(int)(body()['id'] ?? 0)]);
    if (!$r) fail('Rule tidak ditemukan.', 404);
    q('DELETE FROM rule WHERE id = ?', [$r['id']]);
    out(['ok' => true, 'kode' => $r['kode']]);

/* ---------- laporan ---------- */
case 'laporan':
    $wil = isset($_GET['wilayah']) ? gstr('wilayah') : 'Jakarta Barat';
    $awal = gstr('awal') ?: (DEMO_MODE ? '2026-10-01' : date('Y-m-01', strtotime('-1 month')));
    $akhir = gstr('akhir') ?: (DEMO_MODE ? '2026-11-10' : date('Y-m-d'));
    $tgt = gstr('tingkat'); $qs = gstr('q');
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $awal)) $awal = '2026-10-01';
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $akhir)) $akhir = '2026-11-10';
    $where = 'DATE(p.tanggal) BETWEEN ? AND ?'; $par = [$awal, $akhir];
    if (in_array($wil, WILAYAH_LIST, true)) { $where .= ' AND m.wilayah = ?'; $par[] = $wil; } else $wil = '';
    if (in_array($tgt, TINGKAT_LIST, true)) { $where .= ' AND p.tingkat = ?'; $par[] = $tgt; } else $tgt = '';
    if ($qs !== '') { $where .= ' AND (m.nama LIKE ? OR m.kelurahan LIKE ? OR us.nama LIKE ?)'; array_push($par, "%$qs%", "%$qs%", "%$qs%"); }
    $from = 'FROM penilaian p JOIN permukiman m ON m.id = p.permukiman_id JOIN users us ON us.id = p.user_id';
    $st = q_one("SELECT COUNT(*) AS n, AVG(p.cf_akhir) AS avg, MAX(p.cf_akhir) AS mx, SUM(p.tingkat IN ('Tinggi','Sangat Tinggi')) AS hi $from WHERE $where", $par);
    $total = (int)$st['n']; $per = 6; $page = page_num(); $pages = max(1, (int)ceil($total / $per)); $page = min($page, $pages); $off = ($page - 1) * $per;
    $rows = q_all("SELECT p.cf_akhir, p.tingkat, p.tanggal, m.nama, m.kelurahan, us.nama AS penilai $from WHERE $where ORDER BY p.tanggal ASC, p.id ASC LIMIT $per OFFSET $off", $par);
    out(['filter' => ['wilayah' => $wil, 'awal' => $awal, 'akhir' => $akhir, 'tingkat' => $tgt, 'q' => $qs],
         'stat' => ['total' => $total, 'avg' => (float)($st['avg'] ?? 0), 'max' => (float)($st['mx'] ?? 0), 'hi' => (int)($st['hi'] ?? 0)],
         'rows' => $rows, 'total' => $total, 'pages' => $pages, 'page' => $page, 'per' => $per, 'offset' => $off]);
}
fail('Aksi tidak dikenal.', 404);
