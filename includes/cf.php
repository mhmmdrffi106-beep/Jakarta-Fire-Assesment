<?php
/**
 * Mesin Certainty Factor.
 * CF rule  = CF user x CF pakar
 * Kombinasi: CF1 + CF2 x (1 - CF1)
 */

/** Ambil semua faktor yang ditanyakan pada penilaian beserta pilihan kondisinya. */
function faktor_penilaian(): array
{
    // Semua faktor yang ada di dashboard admin (yang punya pilihan kondisi) wajib dijawab pengguna.
    $faktor = q_all("SELECT f.* FROM faktor f
                     WHERE EXISTS (SELECT 1 FROM faktor_kondisi k WHERE k.faktor_id = f.id)
                     ORDER BY f.kode");
    foreach ($faktor as &$f) {
        $f['kondisi'] = q_all('SELECT id, nama FROM faktor_kondisi WHERE faktor_id = ? ORDER BY urutan, id', [$f['id']]);
    }
    return $faktor;
}

/**
 * $jawaban = [faktor_id => ['kondisi_id'=>int, 'cf_user'=>float], ...]
 * Mengembalikan detail per faktor, daftar rule yang cocok, langkah, dan CF akhir.
 */
function hitung_cf(array $jawaban): array
{
    $detail = [];
    $rules = [];
    foreach ($jawaban as $fid => $j) {
        $f = q_one('SELECT id, kode, nama FROM faktor WHERE id = ?', [$fid]);
        $k = q_one('SELECT id, nama FROM faktor_kondisi WHERE id = ? AND faktor_id = ?', [$j['kondisi_id'], $fid]);
        if (!$f || !$k) continue;
        $r = q_one('SELECT id, kode, cf_pakar FROM rule WHERE faktor_id = ? AND kondisi_id = ? AND aktif = 1', [$fid, $k['id']]);
        $row = [
            'faktor_id' => (int)$f['id'], 'faktor_kode' => $f['kode'], 'faktor_nama' => $f['nama'],
            'kondisi_id' => (int)$k['id'], 'kondisi_nama' => $k['nama'],
            'cf_user' => (float)$j['cf_user'], 'rule_id' => null, 'rule_kode' => null, 'cf_pakar' => null, 'cf_rule' => null,
        ];
        if ($r) {
            $row['rule_id'] = (int)$r['id'];
            $row['rule_kode'] = $r['kode'];
            $row['cf_pakar'] = (float)$r['cf_pakar'];
            $row['cf_rule'] = round($row['cf_user'] * $row['cf_pakar'], 2);
            $rules[] = $row;
        }
        $detail[] = $row;
    }
    usort($detail, fn($a, $b) => strcmp($a['faktor_kode'], $b['faktor_kode']));
    usort($rules, fn($a, $b) => strcmp($a['rule_kode'], $b['rule_kode']));

    $cf = 0.0;
    $kombinasi = [];
    foreach ($rules as $i => $r) {
        if ($i === 0) { $cf = $r['cf_rule']; continue; }
        $prev = $cf;
        $cf = round($prev + $r['cf_rule'] * (1 - $prev), 2);
        $kombinasi[] = ['a' => $prev, 'b' => $r['cf_rule'], 'hasil' => $cf, 'rule' => $r['rule_kode']];
    }
    return ['detail' => $detail, 'rules' => $rules, 'kombinasi' => $kombinasi, 'cf' => round($cf, 2), 'tingkat' => tingkat_dari_cf($cf)];
}
