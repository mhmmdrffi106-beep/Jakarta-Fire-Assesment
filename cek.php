<?php
// Halaman diagnosa: buka http://localhost/fire-risk/cek.php
header('Content-Type: text/html; charset=utf-8');
require_once __DIR__ . '/config.php';
function row($ok, $label, $info = '') { echo '<tr><td style="padding:8px 14px">' . ($ok ? '✅' : '❌') . '</td><td style="padding:8px 14px"><b>' . htmlspecialchars($label) . '</b><br><span style="color:#64748B">' . htmlspecialchars($info) . '</span></td></tr>'; }
echo '<!doctype html><meta charset="utf-8"><title>Cek Fire Risk</title><body style="font-family:system-ui;max-width:760px;margin:40px auto"><h2>Cek instalasi Fire Risk</h2><table>';
row(true, 'PHP berjalan', 'Versi ' . PHP_VERSION);
row(version_compare(PHP_VERSION, '7.4', '>='), 'Versi PHP ≥ 7.4');
row(extension_loaded('pdo_mysql'), 'Ekstensi pdo_mysql');
row(extension_loaded('mbstring'), 'Ekstensi mbstring');
row(function_exists('password_verify'), 'password_verify tersedia');
$ok = false; $info = '';
try {
    $pdo = new PDO('mysql:host=' . DB_HOST . ';port=' . DB_PORT . ';charset=utf8mb4', DB_USER, DB_PASS, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
    row(true, 'MySQL terhubung', DB_HOST . ':' . DB_PORT . ' user ' . DB_USER);
    $has = $pdo->query("SHOW DATABASES LIKE '" . DB_NAME . "'")->fetchColumn();
    row((bool)$has, 'Database ' . DB_NAME . ' ada', $has ? '' : 'Import database.sql lewat phpMyAdmin dulu.');
    if ($has) {
        $pdo->exec('USE `' . DB_NAME . '`');
        $n = (int)$pdo->query('SELECT COUNT(*) FROM users')->fetchColumn();
        row($n > 0, 'Tabel users terisi', $n . ' akun');
    }
} catch (Throwable $e) { row(false, 'Koneksi MySQL gagal', $e->getMessage() . ' — pastikan MySQL di XAMPP Start dan DB_PORT/DB_PASS di config.php benar.'); }
$apiUrl = (isset($_SERVER['HTTPS']) ? 'https' : 'http') . '://' . $_SERVER['HTTP_HOST'] . dirname($_SERVER['SCRIPT_NAME']) . '/api/auth.php?action=me';
echo '</table><p>Lalu buka <a href="' . htmlspecialchars($apiUrl) . '">' . htmlspecialchars($apiUrl) . '</a> — harus tampil teks JSON seperti <code>{"user":null,"csrf":"…","demo":true}</code>.</p></body>';
