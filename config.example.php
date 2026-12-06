<?php
/**
 * Contoh konfigurasi lokal FireAssesment.
 * Salin file ini menjadi config.php dan sesuaikan dengan MySQL lokal.
 * Jangan unggah config.php atau kredensial database ke repository publik.
 */
define('DB_HOST', '127.0.0.1');
define('DB_PORT', '3306');
define('DB_NAME', 'fire_risk');
define('DB_USER', 'root');
define('DB_PASS', '');

// true untuk demo lokal/perkuliahan. Bukan pengaturan produksi.
define('DEMO_MODE', true);
