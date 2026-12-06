-- ============================================================
--  UPDATE untuk database Fire Risk yang SUDAH ada (jalankan SEKALI)
--  phpMyAdmin > pilih database fire_risk > tab Import > pilih file ini.
--  Data penilaian & akun Anda tidak dihapus.
-- ============================================================
USE `fire_risk`;
SET NAMES utf8mb4;

-- 1) Kolom kecamatan pada data permukiman
ALTER TABLE permukiman ADD COLUMN kecamatan VARCHAR(100) NOT NULL DEFAULT '' AFTER kelurahan;

-- 2) Semua faktor risiko di dashboard admin wajib dijawab pengguna (sebelumnya hanya F01-F04)
UPDATE faktor SET wajib = 1;

-- 3) Rapikan nama kelurahan contoh agar sesuai data resmi, lalu isi kecamatan
UPDATE permukiman SET kelurahan='Cengkareng Barat' WHERE wilayah='Jakarta Barat' AND kelurahan='Cengkareng';
UPDATE permukiman SET kelurahan='Kedoya Utara' WHERE wilayah='Jakarta Barat' AND kelurahan='Kedoya';
UPDATE permukiman SET kelurahan='Cempaka Putih Barat' WHERE wilayah='Jakarta Pusat' AND kelurahan='Cempaka Putih';
UPDATE permukiman SET kelurahan='Gunung Sahari Utara' WHERE wilayah='Jakarta Pusat' AND kelurahan='Gunung Sahari';
UPDATE permukiman SET kelurahan='Kebayoran Lama Utara' WHERE wilayah='Jakarta Selatan' AND kelurahan='Kebayoran Lama';
UPDATE permukiman SET kelurahan='Tebet Barat' WHERE wilayah='Jakarta Selatan' AND kelurahan='Tebet';
UPDATE permukiman SET kelurahan='Cakung Barat' WHERE wilayah='Jakarta Timur' AND kelurahan='Cakung';
UPDATE permukiman SET kelurahan='Pulo Gadung' WHERE wilayah='Jakarta Timur' AND kelurahan='Pulogadung';
UPDATE permukiman SET kelurahan='Rawa Badak Utara' WHERE wilayah='Jakarta Utara' AND kelurahan='Rawa Badak';
UPDATE permukiman SET kecamatan='Cengkareng' WHERE wilayah='Jakarta Barat' AND kelurahan='Cengkareng Barat' AND kecamatan='';
UPDATE permukiman SET kecamatan='Kebon Jeruk' WHERE wilayah='Jakarta Barat' AND kelurahan='Duri Kepa' AND kecamatan='';
UPDATE permukiman SET kecamatan='Grogol Petamburan' WHERE wilayah='Jakarta Barat' AND kelurahan='Grogol' AND kecamatan='';
UPDATE permukiman SET kecamatan='Grogol Petamburan' WHERE wilayah='Jakarta Barat' AND kelurahan='Jelambar Baru' AND kecamatan='';
UPDATE permukiman SET kecamatan='Kalideres' WHERE wilayah='Jakarta Barat' AND kelurahan='Kalideres' AND kecamatan='';
UPDATE permukiman SET kecamatan='Cengkareng' WHERE wilayah='Jakarta Barat' AND kelurahan='Kapuk' AND kecamatan='';
UPDATE permukiman SET kecamatan='Kebon Jeruk' WHERE wilayah='Jakarta Barat' AND kelurahan='Kebon Jeruk' AND kecamatan='';
UPDATE permukiman SET kecamatan='Kebon Jeruk' WHERE wilayah='Jakarta Barat' AND kelurahan='Kedoya Utara' AND kecamatan='';
UPDATE permukiman SET kecamatan='Tambora' WHERE wilayah='Jakarta Barat' AND kelurahan='Krendang' AND kecamatan='';
UPDATE permukiman SET kecamatan='Palmerah' WHERE wilayah='Jakarta Barat' AND kelurahan='Palmerah' AND kecamatan='';
UPDATE permukiman SET kecamatan='Tambora' WHERE wilayah='Jakarta Barat' AND kelurahan='Pekojan' AND kecamatan='';
UPDATE permukiman SET kecamatan='Cengkareng' WHERE wilayah='Jakarta Barat' AND kelurahan='Rawa Buaya' AND kecamatan='';
UPDATE permukiman SET kecamatan='Kalideres' WHERE wilayah='Jakarta Barat' AND kelurahan='Semanan' AND kecamatan='';
UPDATE permukiman SET kecamatan='Tambora' WHERE wilayah='Jakarta Barat' AND kelurahan='Tambora' AND kecamatan='';
UPDATE permukiman SET kecamatan='Senen' WHERE wilayah='Jakarta Pusat' AND kelurahan='Bungur' AND kecamatan='';
UPDATE permukiman SET kecamatan='Cempaka Putih' WHERE wilayah='Jakarta Pusat' AND kelurahan='Cempaka Putih Barat' AND kecamatan='';
UPDATE permukiman SET kecamatan='Johar Baru' WHERE wilayah='Jakarta Pusat' AND kelurahan='Galur' AND kecamatan='';
UPDATE permukiman SET kecamatan='Sawah Besar' WHERE wilayah='Jakarta Pusat' AND kelurahan='Gunung Sahari Utara' AND kecamatan='';
UPDATE permukiman SET kecamatan='Johar Baru' WHERE wilayah='Jakarta Pusat' AND kelurahan='Johar Baru' AND kecamatan='';
UPDATE permukiman SET kecamatan='Johar Baru' WHERE wilayah='Jakarta Pusat' AND kelurahan='Kampung Rawa' AND kecamatan='';
UPDATE permukiman SET kecamatan='Kemayoran' WHERE wilayah='Jakarta Pusat' AND kelurahan='Kemayoran' AND kecamatan='';
UPDATE permukiman SET kecamatan='Senen' WHERE wilayah='Jakarta Pusat' AND kelurahan='Kramat' AND kecamatan='';
UPDATE permukiman SET kecamatan='Senen' WHERE wilayah='Jakarta Pusat' AND kelurahan='Senen' AND kecamatan='';
UPDATE permukiman SET kecamatan='Johar Baru' WHERE wilayah='Jakarta Pusat' AND kelurahan='Tanah Tinggi' AND kecamatan='';
UPDATE permukiman SET kecamatan='Jagakarsa' WHERE wilayah='Jakarta Selatan' AND kelurahan='Jagakarsa' AND kecamatan='';
UPDATE permukiman SET kecamatan='Kebayoran Lama' WHERE wilayah='Jakarta Selatan' AND kelurahan='Kebayoran Lama Utara' AND kecamatan='';
UPDATE permukiman SET kecamatan='Tebet' WHERE wilayah='Jakarta Selatan' AND kelurahan='Manggarai' AND kecamatan='';
UPDATE permukiman SET kecamatan='Pancoran' WHERE wilayah='Jakarta Selatan' AND kelurahan='Pancoran' AND kecamatan='';
UPDATE permukiman SET kecamatan='Pasar Minggu' WHERE wilayah='Jakarta Selatan' AND kelurahan='Pasar Minggu' AND kecamatan='';
UPDATE permukiman SET kecamatan='Pesanggrahan' WHERE wilayah='Jakarta Selatan' AND kelurahan='Pesanggrahan' AND kecamatan='';
UPDATE permukiman SET kecamatan='Setiabudi' WHERE wilayah='Jakarta Selatan' AND kelurahan='Setiabudi' AND kecamatan='';
UPDATE permukiman SET kecamatan='Tebet' WHERE wilayah='Jakarta Selatan' AND kelurahan='Tebet Barat' AND kecamatan='';
UPDATE permukiman SET kecamatan='Cakung' WHERE wilayah='Jakarta Timur' AND kelurahan='Cakung Barat' AND kecamatan='';
UPDATE permukiman SET kecamatan='Cakung' WHERE wilayah='Jakarta Timur' AND kelurahan='Cakung Barat' AND kecamatan='';
UPDATE permukiman SET kecamatan='Pulo Gadung' WHERE wilayah='Jakarta Timur' AND kelurahan='Cipinang' AND kecamatan='';
UPDATE permukiman SET kecamatan='Ciracas' WHERE wilayah='Jakarta Timur' AND kelurahan='Ciracas' AND kecamatan='';
UPDATE permukiman SET kecamatan='Duren Sawit' WHERE wilayah='Jakarta Timur' AND kelurahan='Duren Sawit' AND kecamatan='';
UPDATE permukiman SET kecamatan='Cakung' WHERE wilayah='Jakarta Timur' AND kelurahan='Jatinegara' AND kecamatan='';
UPDATE permukiman SET kecamatan='Jatinegara' WHERE wilayah='Jakarta Timur' AND kelurahan='Kampung Melayu' AND kecamatan='';
UPDATE permukiman SET kecamatan='Pulo Gadung' WHERE wilayah='Jakarta Timur' AND kelurahan='Kayu Putih' AND kecamatan='';
UPDATE permukiman SET kecamatan='Duren Sawit' WHERE wilayah='Jakarta Timur' AND kelurahan='Klender' AND kecamatan='';
UPDATE permukiman SET kecamatan='Kramat Jati' WHERE wilayah='Jakarta Timur' AND kelurahan='Kramat Jati' AND kecamatan='';
UPDATE permukiman SET kecamatan='Pulo Gadung' WHERE wilayah='Jakarta Timur' AND kelurahan='Pulo Gadung' AND kecamatan='';
UPDATE permukiman SET kecamatan='Cilincing' WHERE wilayah='Jakarta Utara' AND kelurahan='Cilincing' AND kecamatan='';
UPDATE permukiman SET kecamatan='Penjaringan' WHERE wilayah='Jakarta Utara' AND kelurahan='Kapuk Muara' AND kecamatan='';
UPDATE permukiman SET kecamatan='Koja' WHERE wilayah='Jakarta Utara' AND kelurahan='Koja' AND kecamatan='';
UPDATE permukiman SET kecamatan='Pademangan' WHERE wilayah='Jakarta Utara' AND kelurahan='Pademangan Barat' AND kecamatan='';
UPDATE permukiman SET kecamatan='Pademangan' WHERE wilayah='Jakarta Utara' AND kelurahan='Pademangan Timur' AND kecamatan='';
UPDATE permukiman SET kecamatan='Penjaringan' WHERE wilayah='Jakarta Utara' AND kelurahan='Penjaringan' AND kecamatan='';
UPDATE permukiman SET kecamatan='Penjaringan' WHERE wilayah='Jakarta Utara' AND kelurahan='Pluit' AND kecamatan='';
UPDATE permukiman SET kecamatan='Koja' WHERE wilayah='Jakarta Utara' AND kelurahan='Rawa Badak Utara' AND kecamatan='';
UPDATE permukiman SET kecamatan='Tanjung Priok' WHERE wilayah='Jakarta Utara' AND kelurahan='Sunter Agung' AND kecamatan='';
UPDATE permukiman SET kecamatan='Tanjung Priok' WHERE wilayah='Jakarta Utara' AND kelurahan='Tanjung Priok' AND kecamatan='';
UPDATE permukiman SET kecamatan='Tanjung Priok' WHERE wilayah='Jakarta Utara' AND kelurahan='Warakas' AND kecamatan='';

-- 4) Tambah langkah rekomendasi mitigasi (sebelumnya hanya 3-4 per tingkat risiko)
INSERT INTO rekomendasi_item (tingkat,urutan,judul,deskripsi,prioritas,ikon) VALUES
('Rendah',4,'Periksa kondisi LPG dan kompor','Pastikan selang, regulator, dan tabung LPG tidak bocor, serta jangan meninggalkan kompor dalam keadaan menyala.','Disarankan','flame'),
('Rendah',5,'Jaga ventilasi hunian','Pastikan sirkulasi udara baik agar panas dan asap tidak terperangkap di dalam rumah.','Disarankan','home'),
('Rendah',6,'Siapkan jalur evakuasi','Tentukan jalur keluar dan titik kumpul warga, serta pastikan tidak terhalang barang.','Disarankan','road'),
('Rendah',7,'Cek sumber air dan hidran','Pastikan hidran atau sumber air terdekat masih dapat digunakan dan lokasinya diketahui warga.','Disarankan','droplet'),
('Rendah',8,'Simpan nomor darurat','Catat nomor 112 dan kontak pos pemadam terdekat di tempat yang mudah dilihat warga.','Disarankan','bell'),
('Sedang',5,'Perbaiki penyimpanan LPG dan bahan bakar','Simpan tabung LPG dan bahan bakar di tempat berventilasi, jauh dari sumber api dan instalasi listrik.','Prioritas Utama','alert-tri'),
('Sedang',6,'Kendalikan sumber api terbuka','Awasi penggunaan kompor, tungku, dan pembakaran sampah; jangan ditinggal saat menyala.','Prioritas Utama','flame'),
('Sedang',7,'Pasang alarm atau sirene warga','Sediakan alarm asap atau kentongan/sirene lingkungan agar peringatan dini cepat sampai ke warga.','Disarankan','bell'),
('Sedang',8,'Tandai jalur evakuasi dan titik kumpul','Pasang penanda arah evakuasi dan sepakati titik kumpul bersama pengurus RT/RW.','Disarankan','users'),
('Sedang',9,'Pastikan sumber air pemadam tersedia','Periksa hidran lingkungan dan siapkan penampungan air cadangan di titik rawan.','Disarankan','droplet'),
('Sedang',10,'Kurangi material mudah terbakar','Ganti atau lapisi bahan mudah terbakar (kayu, triplek, plastik) pada bagian hunian yang dekat dapur dan listrik.','Disarankan','home'),
('Sedang',11,'Perbaiki ventilasi dan sirkulasi udara','Tambah ventilasi agar panas dan asap tidak menumpuk di dalam hunian.','Disarankan','wrench'),
('Sedang',12,'Kenali pos pemadam terdekat','Lihat daftar sektor dan pos pemadam di menu Hubungi Pemadam, lalu simpan nomornya.','Disarankan','shield'),
('Tinggi',5,'Amankan LPG dan bahan bakar','Simpan tabung dengan posisi tegak di area terbuka berventilasi, periksa selang dan regulator, dan jauhkan dari kabel listrik.','Prioritas Utama','alert-tri'),
('Tinggi',6,'Batasi sumber api terbuka','Batasi penggunaan tungku dan pembakaran; pastikan kompor selalu diawasi dan dipadamkan sebelum ditinggalkan.','Prioritas Utama','flame'),
('Tinggi',7,'Pasang sistem peringatan dini','Pasang alarm asap, sirene, atau kentongan warga dan uji fungsinya secara berkala.','Prioritas Utama','bell'),
('Tinggi',8,'Sediakan hidran dan sumber air cadangan','Pastikan hidran lingkungan berfungsi dan siapkan bak atau tandon air yang mudah dijangkau petugas.','Prioritas Utama','droplet'),
('Tinggi',9,'Tetapkan jalur evakuasi dan titik kumpul','Buat peta jalur evakuasi, tandai arahnya, dan lakukan simulasi evakuasi bersama warga.','Prioritas Utama','road'),
('Tinggi',10,'Kurangi kepadatan dan jarak antarbangunan','Buka jarak aman antarbangunan dan hindari penambahan bangunan semi permanen yang saling menempel.','Disarankan','home'),
('Tinggi',11,'Ganti material mudah terbakar','Prioritaskan penggantian atap, dinding, dan sekat dari kayu atau triplek dengan material tahan api.','Disarankan','wrench'),
('Tinggi',12,'Perbaiki ventilasi dan sirkulasi udara','Pastikan hunian memiliki ventilasi memadai agar asap dan panas tidak terperangkap.','Disarankan','home'),
('Tinggi',13,'Kenali pos pemadam terdekat','Lihat daftar sektor dan pos pemadam di menu Hubungi Pemadam, lalu simpan nomornya.','Disarankan','shield'),
('Sangat Tinggi',5,'Amankan LPG dan bahan bakar segera','Pindahkan tabung ke area terbuka berventilasi, ganti selang dan regulator yang rusak, dan jauhkan dari api serta kabel listrik.','Prioritas Utama','alert-tri'),
('Sangat Tinggi',6,'Hentikan sumber api terbuka berbahaya','Hentikan pembakaran dan tungku tanpa pengawasan; pastikan kompor dan lilin dipadamkan sebelum ditinggalkan.','Prioritas Utama','flame'),
('Sangat Tinggi',7,'Pasang alarm dan sirene peringatan dini','Pasang alarm asap dan sirene warga di titik padat, serta tunjuk petugas yang membunyikannya.','Prioritas Utama','bell'),
('Sangat Tinggi',8,'Pastikan hidran dan sumber air siap pakai','Periksa dan perbaiki hidran, sediakan tandon air cadangan, dan beri tahu petugas titik sumber air terdekat.','Prioritas Utama','droplet'),
('Sangat Tinggi',9,'Lakukan simulasi evakuasi bersama warga','Tetapkan jalur dan titik kumpul, tandai arahnya, lalu latih warga mengevakuasi anak, lansia, dan penyandang disabilitas.','Prioritas Utama','road'),
('Sangat Tinggi',10,'Buka akses dan kurangi kepadatan bangunan','Bersihkan gang dari penghalang, buka jarak aman antarbangunan, dan hentikan penambahan bangunan yang saling menempel.','Disarankan','home'),
('Sangat Tinggi',11,'Ganti material bangunan mudah terbakar','Rencanakan penggantian atap, dinding, dan sekat kayu atau triplek dengan material tahan api secara bertahap.','Disarankan','wrench'),
('Sangat Tinggi',12,'Tingkatkan ventilasi dan sirkulasi udara','Tambah lubang udara dan buka sumbatan agar asap dan panas tidak terperangkap di dalam hunian.','Disarankan','bulb'),
('Sangat Tinggi',13,'Hubungi pos pemadam terdekat','Lihat sektor dan pos pemadam di menu Hubungi Pemadam, simpan nomornya, dan hubungi 112 saat terjadi kebakaran.','Prioritas Utama','shield');

-- 4) Kolom email untuk fitur daftar akun (juga ditambahkan otomatis saat halaman dibuka)
ALTER TABLE users ADD COLUMN email VARCHAR(120) NULL UNIQUE AFTER username;
