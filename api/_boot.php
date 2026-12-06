<?php
/** Bootstrap bersama untuk semua endpoint API (balasan selalu JSON). */
require_once dirname(__DIR__) . '/config.php';
error_reporting(E_ALL);
ini_set('display_errors', '0');
date_default_timezone_set('Asia/Jakarta');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function out($data, int $code = 200): void
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PARTIAL_OUTPUT_ON_ERROR);
    exit;
}
function fail(string $msg, int $code = 400, array $extra = []): void { out(['error' => $msg] + $extra, $code); }

register_shutdown_function(function () {
    $e = error_get_last();
    if ($e && in_array($e['type'], [E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR], true) && !headers_sent()) {
        http_response_code(500);
        echo json_encode(['error' => 'Error PHP: ' . $e['message'] . ' (' . basename($e['file']) . ':' . $e['line'] . ')'], JSON_UNESCAPED_UNICODE);
    }
});
set_exception_handler(function (Throwable $e) { fail('Kesalahan server: ' . $e->getMessage(), 500); });
set_error_handler(function ($no, $str, $file, $line) { throw new ErrorException($str, 0, $no, $file, $line); });

if (session_status() !== PHP_SESSION_ACTIVE) {
    ini_set('session.cookie_httponly', '1');
    ini_set('session.gc_maxlifetime', (string)(60 * 60 * 24 * 30));
    session_start();
}
require_once dirname(__DIR__) . '/includes/helpers.php';
require_once dirname(__DIR__) . '/includes/db.php';
require_once dirname(__DIR__) . '/includes/cf.php';

function body(): array
{
    static $b = null;
    if ($b === null) { $j = json_decode((string)file_get_contents('php://input'), true); $b = is_array($j) ? $j : []; }
    return $b;
}
function bstr(string $k, string $d = ''): string { return trim((string)(body()[$k] ?? $d)); }
function gstr(string $k, string $d = ''): string { return trim((string)($_GET[$k] ?? $d)); }
function is_post(): bool { return ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST'; }

function csrf_token(): string { if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(24)); return $_SESSION['csrf']; }
function require_post(): void
{
    if (!is_post()) fail('Metode harus POST.', 405);
    $h = $_SERVER['HTTP_X_CSRF'] ?? '';
    if (empty($_SESSION['csrf']) || !hash_equals($_SESSION['csrf'], $h)) fail('Sesi formulir kedaluwarsa. Muat ulang halaman.', 419);
}
function current_user(): ?array
{
    if (empty($_SESSION['uid'])) return null;
    return q_one('SELECT id, nama, username, role FROM users WHERE id = ?', [$_SESSION['uid']]);
}
function require_login(string $role): array
{
    $u = current_user();
    if (!$u) fail('Silakan masuk terlebih dahulu.', 401);
    if ($role === 'admin' && $u['role'] !== 'admin') fail('Khusus admin.', 403);
    if ($role === 'user' && $u['role'] === 'admin') fail('Halaman ini untuk pengguna.', 403);
    return $u;
}
function page_num(): int { return max(1, (int)gstr('page', '1')); }
