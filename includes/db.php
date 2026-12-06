<?php
function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $dsn = 'mysql:host=' . DB_HOST . ';port=' . DB_PORT . ';dbname=' . DB_NAME . ';charset=utf8mb4';
        try {
            $pdo = new PDO($dsn, DB_USER, DB_PASS, [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ]);
        } catch (PDOException $e) {
            fail('Database belum terhubung. Pastikan MySQL XAMPP menyala dan database.sql sudah di-import. (' . $e->getMessage() . ')', 500);
        }
        migrasi_otomatis($pdo);
    }
    return $pdo;
}
function q(string $sql, array $params = []): PDOStatement { $st = db()->prepare($sql); $st->execute($params); return $st; }
function q_all(string $sql, array $params = []): array { return q($sql, $params)->fetchAll(); }
function q_one(string $sql, array $params = []): ?array { $r = q($sql, $params)->fetch(); return $r === false ? null : $r; }
function q_val(string $sql, array $params = []) { $r = q($sql, $params)->fetch(PDO::FETCH_NUM); return $r === false ? null : $r[0]; }

/** Migrasi otomatis: menambah kolom kecamatan bila database lama belum punya (tidak perlu import update.sql untuk kolom ini). */
function migrasi_otomatis(PDO $pdo): void
{
    try {
        if (!$pdo->query("SHOW COLUMNS FROM permukiman LIKE 'kecamatan'")->fetch()) {
            $pdo->exec("ALTER TABLE permukiman ADD COLUMN kecamatan VARCHAR(100) NOT NULL DEFAULT '' AFTER kelurahan");
        }
        if (!$pdo->query("SHOW COLUMNS FROM users LIKE 'email'")->fetch()) {
            $pdo->exec("ALTER TABLE users ADD COLUMN email VARCHAR(120) NULL UNIQUE AFTER username");
        }
    } catch (Throwable $e) { /* abaikan; error asli akan muncul di query berikutnya */ }
}
