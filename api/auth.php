<?php
require_once __DIR__ . '/_boot.php';
$action = gstr('action', 'me');

if ($action === 'me') {
    out(['user' => current_user(), 'csrf' => csrf_token(), 'demo' => (bool)DEMO_MODE]);
}
if ($action === 'login') {
    require_post();
    $username = bstr('username'); $password = (string)(body()['password'] ?? '');
    if ($username === '' || $password === '') fail('Username dan password wajib diisi.', 422);
    $u = q_one('SELECT * FROM users WHERE username = ?', [$username]);
    if (!$u || !password_verify($password, $u['password_hash'])) fail('Username atau password salah.', 401);
    $csrf = $_SESSION['csrf'] ?? null;
    session_regenerate_id(true);
    $_SESSION['uid'] = (int)$u['id'];
    $_SESSION['csrf'] = $csrf ?: bin2hex(random_bytes(24));
    if (!empty(body()['remember'])) setcookie(session_name(), session_id(), time() + 60 * 60 * 24 * 30, '/');
    out(['ok' => true, 'role' => $u['role'], 'csrf' => $_SESSION['csrf']]);
}
if ($action === 'register') {
    require_post();
    $username = bstr('username'); $email = strtolower(bstr('email')); $password = (string)(body()['password'] ?? '');
    $err = [];
    if (!preg_match('/^[A-Za-z0-9_.]{4,30}$/', $username)) $err['username'] = 'Username 4–30 karakter: huruf, angka, titik, atau garis bawah.';
    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 120) $err['email'] = 'Format email tidak valid.';
    if (strlen($password) < 8) $err['password'] = 'Password minimal 8 karakter.';
    if ($err) fail(reset($err), 422, ['fields' => $err]);
    if (q_one('SELECT id FROM users WHERE LOWER(username) = LOWER(?)', [$username])) fail('Username sudah dipakai.', 422, ['fields' => ['username' => 'Username sudah dipakai.']]);
    if (q_one('SELECT id FROM users WHERE email = ?', [$email])) fail('Email sudah terdaftar.', 422, ['fields' => ['email' => 'Email sudah terdaftar.']]);
    q('INSERT INTO users (nama, username, email, password_hash, role) VALUES (?, ?, ?, ?, ?)', [$username, $username, $email, password_hash($password, PASSWORD_DEFAULT), 'user']);
    $id = (int)db()->lastInsertId();
    $csrf = $_SESSION['csrf'] ?? null;
    session_regenerate_id(true);
    $_SESSION['uid'] = $id;
    $_SESSION['csrf'] = $csrf ?: bin2hex(random_bytes(24));
    out(['ok' => true, 'role' => 'user', 'csrf' => $_SESSION['csrf']]);
}
if ($action === 'logout') {
    require_post();
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $p = session_get_cookie_params();
        setcookie(session_name(), '', time() - 3600, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
    }
    session_destroy();
    out(['ok' => true]);
}
fail('Aksi tidak dikenal.', 404);
