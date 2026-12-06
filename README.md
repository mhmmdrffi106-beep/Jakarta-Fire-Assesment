# FireAssesment — Sistem Pakar Penilaian Risiko Kebakaran (Certainty Factor)

Aplikasi demonstrasi perkuliahan untuk penilaian tingkat risiko kebakaran permukiman menggunakan metode **Certainty Factor (CF)**. Project menggunakan HTML, CSS, JavaScript, PHP, dan MySQL.

> **PENTING — DEMO LOKAL:** Repository ini berisi akun contoh untuk demonstrasi. Jalankan hanya pada komputer lokal (XAMPP) atau lingkungan demo yang terisolasi. Jangan gunakan akun, password, konfigurasi, atau database contoh ini untuk layanan produksi maupun data sungguhan.

## Teknologi dan struktur

| Bagian | Teknologi | Lokasi |
|---|---|---|
| Tampilan | HTML | `*.html`, `admin/*.html` |
| Styling | CSS | `assets/css/app.css`, `assets/fonts/` |
| Interaksi | JavaScript | `assets/js/core.js`, `assets/js/pages/` |
| Backend/API | PHP | `api/`, `includes/`, `cek.php` |
| Database | MySQL | `database.sql`, `update.sql` |

## Persiapan demo di komputer lokal

1. Instal dan buka XAMPP.
2. Jalankan **Apache** dan **MySQL**.
3. Ekstrak folder `fireassesment` ke folder `htdocs` XAMPP.
4. Di phpMyAdmin, buat database bernama `fire_risk` atau langsung import `database.sql` (file SQL membuat struktur dan data awal).
5. Di dalam folder `fireassesment`, salin `config.example.php` dan beri nama salinannya `config.php`.
6. Buka `config.php`. Sesuaikan `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, dan `DB_PASS` dengan konfigurasi MySQL lokal. Pada XAMPP standar, username biasanya `root` dan password sering kali kosong.
7. Buka `http://localhost/fireassesment/` melalui browser. Jangan membuka file HTML dengan klik dua kali karena aplikasi membutuhkan PHP/API.
8. Jika perlu memeriksa instalasi, buka `http://localhost/fireassesment/cek.php`.

## Akun demonstrasi lokal

Akun berikut disediakan oleh data awal `database.sql` untuk demo lokal:

| Peran | Username | Password |
|---|---|---|
| Admin | `admin` | `admin12345` |
| User | `prince` | `prince1234` |

Kredensial tersebut **sengaja bersifat publik untuk demo** dan tidak boleh dipakai pada server publik/produksi. Jangan memasukkan data pribadi atau data sensitif saat demonstrasi. Untuk demo di depan dosen, gunakan data contoh.

## Mode demo

`DEMO_MODE` pada `config.php` disetel `true` untuk demonstrasi lokal. Mode ini memengaruhi data/contoh yang digunakan beberapa tampilan. Form login tidak mengisi username/password secara otomatis; masukkan akun demo di atas secara manual.

## Metode Certainty Factor

Perhitungan inti berada di `includes/cf.php`. Secara umum, CF rule dihitung dari CF pengguna dikalikan CF pakar, kemudian nilai CF digabungkan sesuai rumus kombinasi yang diterapkan pada aplikasi.

## Catatan keamanan dan publikasi

- `config.php` tidak disertakan dalam paket dan diabaikan oleh `.gitignore`. Buat file lokal dengan menyalin `config.example.php`.
- Jangan pernah meng-commit `config.php`, `.env`, password database, token, atau kredensial pribadi.
- Akun pada `database.sql` adalah akun demo yang diketahui publik. Jangan gunakan database contoh ini untuk deployment produksi.
- Jangan mengunggah database berisi data pengguna sungguhan. Gunakan data sintetis untuk presentasi.
- `DEMO_MODE=true` ditujukan untuk demo lokal, bukan jaminan keamanan untuk hosting publik.
- Repository GitHub Public hanya membagikan kode dan file contoh. Agar aplikasi PHP benar-benar dapat diakses melalui internet, dibutuhkan hosting PHP + MySQL dan konfigurasi server yang aman; GitHub Pages saja tidak menjalankan PHP.

## File database

- `database.sql`: instalasi database baru beserta data contoh.
- `update.sql`: pembaruan untuk database yang sudah ada. Jalankan hanya jika memang diperlukan sesuai komentar di dalam file.

Untuk project demo baru, gunakan `database.sql`. Jangan menjalankan `update.sql` secara sembarang pada database yang berisi data penting.
