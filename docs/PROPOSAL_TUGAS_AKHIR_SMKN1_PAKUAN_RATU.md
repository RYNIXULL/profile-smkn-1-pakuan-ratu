# WEBSITE PROFIL RESMI SMKN 1 PAKUAN RATU DENGAN CONTENT MANAGEMENT SYSTEM TERINTEGRASI

**PROPOSAL TUGAS AKHIR**

Diajukan untuk Memenuhi Salah Satu Syarat Memperoleh Gelar Ahli Madya (A.Md.)
pada Program Studi D-III Manajemen Informatika
Jurusan Ekonomi dan Bisnis

Oleh:

**[Nama Mahasiswa]**
**NPM: [Nomor Pokok Mahasiswa]**

**POLITEKNIK NEGERI LAMPUNG**
**BANDAR LAMPUNG**
**2026**

---

## KATA PENGANTAR

Puji syukur penulis panjatkan kepada Tuhan Yang Maha Esa atas segala rahmat dan karunia-Nya sehingga penulis dapat menyelesaikan penyusunan proposal tugas akhir yang berjudul **"Website Profil Resmi SMKN 1 Pakuan Ratu dengan Content Management System Terintegrasi"**. Proposal ini disusun sebagai salah satu syarat untuk menyelesaikan pendidikan pada Program Studi D-III Manajemen Informatika, Jurusan Ekonomi dan Bisnis, Politeknik Negeri Lampung.

Pada kesempatan ini, penulis mengucapkan terima kasih kepada:

1. Direktur Politeknik Negeri Lampung.
2. Ketua Jurusan Ekonomi dan Bisnis Politeknik Negeri Lampung.
3. Ketua Program Studi D-III Manajemen Informatika.
4. Dosen Pembimbing yang telah memberikan arahan dan bimbingan dalam penyusunan proposal ini.
5. Kepala SMKN 1 Pakuan Ratu beserta jajaran staf yang telah memberikan kesempatan dan dukungan selama pelaksanaan tugas akhir.
6. Seluruh dosen dan staf pengajar yang telah memberikan ilmu pengetahuan selama masa perkuliahan.
7. Kedua orang tua dan keluarga atas doa serta dukungan moral maupun material.
8. Rekan-rekan mahasiswa dan seluruh pihak yang telah membantu dalam proses penyusunan proposal ini.

Penulis menyadari bahwa proposal ini masih memiliki kekurangan. Oleh karena itu, penulis mengharapkan kritik dan saran yang bersifat konstruktif untuk penyempurnaan penelitian selanjutnya. Semoga proposal ini dapat bermanfaat bagi semua pihak.

Bandar Lampung, [Bulan] 2026

Penulis

---

## DAFTAR ISI

- KATA PENGANTAR ... i
- DAFTAR ISI ... ii
- DAFTAR GAMBAR ... iv
- DAFTAR TABEL ... v
- DAFTAR LAMPIRAN ... vi
- BAB I. PENDAHULUAN ... 1
  - 1.1 Latar Belakang ... 1
  - 1.2 Rumusan Masalah ... 4
  - 1.3 Tujuan ... 5
    - 1.3.1 Tujuan Umum ... 5
    - 1.3.2 Tujuan Khusus ... 5
  - 1.4 Kerangka Pemikiran ... 6
    - 1.4.1 Kondisi dan Permasalahan ... 6
    - 1.4.2 Analisis Kebutuhan ... 6
    - 1.4.3 Solusi yang Diusulkan ... 7
    - 1.4.4 Hasil yang Diharapkan ... 8
  - 1.5 Batasan Masalah ... 8
  - 1.6 Kontribusi ... 10
- BAB II. TINJAUAN PUSTAKA ... 11
  - 2.1 Website Profil Sekolah ... 11
  - 2.2 Sistem Informasi ... 12
  - 2.3 Content Management System (CMS) ... 13
  - 2.4 Basis Data ... 14
  - 2.5 REST API ... 15
  - 2.6 Autentikasi dan Otorisasi ... 16
  - 2.7 Keamanan Aplikasi Web ... 17
  - 2.8 User Interface dan User Experience (UI/UX) ... 18
  - 2.9 Unified Modeling Language (UML) ... 19
    - 2.9.1 Use Case Diagram ... 19
    - 2.9.2 Activity Diagram ... 20
    - 2.9.3 Class Diagram ... 20
  - 2.10 Entity Relationship Diagram (ERD) ... 21
  - 2.11 Metode Pengembangan Sistem ... 22
  - 2.12 Pengujian Sistem ... 23
- BAB III. METODE PELAKSANAAN ... 24
  - 3.1 Waktu dan Tempat ... 24
  - 3.2 Alat dan Bahan ... 24
    - 3.2.1 Perangkat Keras ... 24
    - 3.2.2 Perangkat Lunak ... 25
  - 3.3 Metode Pengumpulan Data ... 26
    - 3.3.1 Observasi ... 26
    - 3.3.2 Wawancara ... 26
    - 3.3.3 Studi Pustaka ... 27
    - 3.3.4 Dokumentasi ... 27
  - 3.4 Metode Pengembangan Sistem ... 27
  - 3.5 Analisis Kebutuhan Sistem ... 30
    - 3.5.1 Identifikasi Pengguna ... 30
    - 3.5.2 Kebutuhan Fungsional ... 31
    - 3.5.3 Kebutuhan Nonfungsional ... 36
  - 3.6 Perancangan Sistem ... 38
    - 3.6.1 Arsitektur Sistem ... 38
    - 3.6.2 Perancangan Basis Data ... 39
    - 3.6.3 Perancangan Proses Sistem ... 44
    - 3.6.4 Perancangan Hak Akses ... 46
    - 3.6.5 Perancangan Antarmuka ... 47
  - 3.7 Rencana Implementasi Sistem ... 51
    - 3.7.1 Implementasi Website Profil ... 51
    - 3.7.2 Implementasi Content Management System ... 52
    - 3.7.3 Implementasi Autentikasi dan Otorisasi ... 53
    - 3.7.4 Implementasi Pengelolaan Media ... 54
  - 3.8 Rencana Pengujian Sistem ... 55
    - 3.8.1 Pengujian Fungsional ... 55
    - 3.8.2 Pengujian Keamanan ... 56
    - 3.8.3 Pengujian Usability ... 57
    - 3.8.4 Pengujian Performa ... 58
  - 3.9 Jadwal Pelaksanaan ... 58
  - 3.10 Biaya ... 59
- DAFTAR PUSTAKA ... 61
- LAMPIRAN ... 63

---

## DAFTAR GAMBAR

- Gambar 1. Diagram Kerangka Pemikiran ... 9
- Gambar 2. Diagram Arsitektur Sistem ... 38
- Gambar 3. Diagram Use Case Modul Publik ... [lampiran]
- Gambar 4. Diagram Use Case Modul CMS ... [lampiran]
- Gambar 5. Diagram Aktivitas Alur Login Admin ... [lampiran]
- Gambar 6. Diagram Aktivitas Alur Pengelolaan Berita ... [lampiran]
- Gambar 7. Diagram Aktivitas Alur Unggah Media ... [lampiran]
- Gambar 8. Entity Relationship Diagram (ERD) ... [lampiran]
- Gambar 9. Rancangan Antarmuka Halaman Beranda ... [lampiran]
- Gambar 10. Rancangan Antarmuka Dashboard Admin ... [lampiran]

---

## DAFTAR TABEL

- Tabel 1. Identifikasi Pengguna Sistem ... 30
- Tabel 2. Kebutuhan Fungsional Modul Website Publik ... 31
- Tabel 3. Kebutuhan Fungsional Modul CMS Pengelola ... 33
- Tabel 4. Kebutuhan Nonfungsional Sistem ... 36
- Tabel 5. Daftar Entitas Basis Data ... 40
- Tabel 6. Matriks Hak Akses Berdasarkan Peran Pengguna ... 46
- Tabel 7. Rancangan Pengujian Fungsional ... 55
- Tabel 8. Rancangan Pengujian Keamanan ... 56
- Tabel 9. Rancangan Pengujian Usability ... 57
- Tabel 10. Jadwal Pelaksanaan Kegiatan ... 58
- Tabel 11. Estimasi Rencana Anggaran Biaya ... 60
- Tabel 12. Perangkat Lunak yang Digunakan ... 25

---

## DAFTAR LAMPIRAN

- Lampiran 1. Diagram Use Case Lengkap
- Lampiran 2. Diagram Aktivitas (Activity Diagram)
- Lampiran 3. Entity Relationship Diagram (ERD)
- Lampiran 4. Rancangan Antarmuka Halaman Publik
- Lampiran 5. Rancangan Antarmuka Dashboard CMS
- Lampiran 6. Instrumen Wawancara
- Lampiran 7. Tabel Detail Kebutuhan Fungsional Lengkap
- Lampiran 8. Tabel Detail Rancangan Pengujian Lengkap

---

## BAB I. PENDAHULUAN

### 1.1 Latar Belakang

Sekolah Menengah Kejuruan (SMK) sebagai lembaga pendidikan vokasi memiliki peran strategis dalam menghasilkan tenaga kerja terampil yang siap bersaing di dunia industri. Berdasarkan data Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi, jumlah SMK di Indonesia pada tahun ajaran 2023/2024 mencapai lebih dari 14.000 lembaga yang tersebar di seluruh wilayah (Kemendikbudristek, 2024). Setiap SMK memiliki kebutuhan untuk menyampaikan informasi kelembagaan secara transparan kepada pemangku kepentingan, yang meliputi calon peserta didik, orang tua/wali, dunia usaha dan dunia industri (DUDI), masyarakat sekitar, serta dinas pendidikan terkait.

Ketersediaan media informasi yang mudah diakses menjadi faktor penting dalam mendukung transparansi dan akuntabilitas lembaga pendidikan. Laudon dan Laudon (2020) menjelaskan bahwa sistem informasi berbasis web merupakan sarana yang efektif untuk mengintegrasikan pengelolaan data dan penyebaran informasi kepada berbagai pihak dalam satu platform terpusat. Dalam konteks lembaga pendidikan, website profil berfungsi sebagai representasi digital resmi yang memuat identitas sekolah, program keahlian, prestasi, kegiatan, serta informasi layanan yang relevan bagi publik.

SMKN 1 Pakuan Ratu merupakan sekolah menengah kejuruan negeri yang berlokasi di Kabupaten Way Kanan, Provinsi Lampung. Sekolah ini menyelenggarakan lima program keahlian vokasi, yaitu Agribisnis Tanaman (Pertanian), Agribisnis Ternak (Peternakan), Akuntansi dan Bisnis Digital, Desain Komunikasi Visual (DKV), serta Teknik dan Bisnis Sepeda Motor (TBSM). Keberagaman program keahlian ini mencerminkan potensi kelembagaan yang perlu dikomunikasikan secara terstruktur dan komprehensif kepada masyarakat luas.

Kebutuhan akan media informasi digital yang representatif semakin mendesak seiring dengan tuntutan bahwa setiap lembaga pendidikan perlu menyediakan informasi yang akurat, terkini, dan mudah diakses oleh publik. Tanpa adanya platform digital resmi yang terkelola dengan baik, penyampaian informasi mengenai profil sekolah, agenda kegiatan, pengumuman, prestasi siswa, dan layanan sekolah lainnya berpotensi menjadi tidak terkoordinasi, tersebar di berbagai kanal yang tidak terintegrasi, dan sulit untuk diperbarui secara berkala.

Permasalahan ini menimbulkan beberapa dampak. Pertama, calon peserta didik dan orang tua kesulitan memperoleh gambaran menyeluruh mengenai keunggulan dan program keahlian yang ditawarkan sekolah. Kedua, informasi penting seperti jadwal PPDB (Penerimaan Peserta Didik Baru), agenda sekolah, dan pengumuman resmi tidak dapat disebarluaskan secara efisien. Ketiga, dokumentasi kegiatan dan prestasi siswa tidak terpublikasikan secara optimal, padahal data tersebut merupakan aset promosi dan bukti kinerja sekolah yang penting.

Selain kebutuhan portal informasi publik, terdapat pula kebutuhan pengelolaan konten oleh pihak internal sekolah. Pengelolaan konten website yang dilakukan secara manual atau membutuhkan keahlian teknis pemrograman akan menjadi hambatan bagi staf sekolah yang tidak memiliki latar belakang teknologi informasi. Oleh karena itu, diperlukan sebuah Content Management System (CMS) yang memungkinkan pengelola sekolah memperbarui konten website secara mandiri tanpa harus mengubah kode program. Menurut Barker (2016), CMS merupakan perangkat lunak yang dirancang untuk memfasilitasi proses pembuatan, pengelolaan, dan publikasi konten digital secara kolaboratif tanpa memerlukan pengetahuan teknis pemrograman dari penggunanya.

Berdasarkan identifikasi kebutuhan tersebut, maka diperlukan pengembangan sebuah sistem informasi berbasis web yang terdiri dari dua komponen utama. Komponen pertama adalah website profil resmi yang berfungsi sebagai portal informasi publik bagi pemangku kepentingan. Komponen kedua adalah CMS terintegrasi yang memungkinkan pengelola sekolah melakukan pembaruan konten secara mandiri dengan sistem autentikasi dan otorisasi berbasis peran (Role-Based Access Control).

Sistem ini dirancang menggunakan arsitektur terpisah antara sisi klien (frontend) dan sisi peladen (backend) yang berkomunikasi melalui REST API. Pemisahan arsitektur ini dipilih karena memberikan fleksibilitas dalam pengembangan dan pemeliharaan, serta memungkinkan setiap komponen dikembangkan dan dioptimalkan secara independen (Fielding, 2000). Sistem juga dilengkapi dengan mekanisme keamanan berlapis, meliputi enkripsi kata sandi, sanitasi input untuk pencegahan serangan Cross-Site Scripting (XSS), pembatasan laju permintaan (rate limiting), serta pencatatan jejak audit aktivitas pengelola.

Berdasarkan uraian di atas, penulis mengajukan proposal tugas akhir dengan judul **"Website Profil Resmi SMKN 1 Pakuan Ratu dengan Content Management System Terintegrasi"**.


### 1.2 Rumusan Masalah

Berdasarkan latar belakang yang telah diuraikan, rumusan masalah dalam penelitian ini adalah sebagai berikut:

1. Bagaimana merancang dan membangun website profil resmi SMKN 1 Pakuan Ratu yang mampu menyajikan informasi kelembagaan, program keahlian, berita, agenda, pengumuman, prestasi, galeri dokumentasi, dan informasi layanan sekolah secara terpadu kepada publik?
2. Bagaimana merancang dan membangun Content Management System (CMS) terintegrasi yang memungkinkan pengelola sekolah memperbarui seluruh konten website secara mandiri tanpa memerlukan keahlian teknis pemrograman?
3. Bagaimana menerapkan mekanisme autentikasi dan otorisasi berbasis peran (Role-Based Access Control) sehingga hak akses pengelolaan konten dapat diatur sesuai dengan tanggung jawab masing-masing pengguna?
4. Bagaimana menerapkan mekanisme keamanan aplikasi web yang meliputi perlindungan terhadap serangan Cross-Site Scripting (XSS), pembatasan laju permintaan (rate limiting), enkripsi kata sandi, dan pencatatan jejak audit untuk menjaga integritas data dan sistem?


### 1.3 Tujuan

#### 1.3.1 Tujuan Umum

Tujuan umum dari penelitian ini adalah merancang dan membangun website profil resmi SMKN 1 Pakuan Ratu yang dilengkapi dengan Content Management System (CMS) terintegrasi sebagai platform informasi digital terpadu bagi sekolah.

#### 1.3.2 Tujuan Khusus

Tujuan khusus dari penelitian ini adalah:

1. Mengembangkan website profil publik yang menyajikan informasi kelembagaan SMKN 1 Pakuan Ratu meliputi profil sekolah (sejarah, visi-misi, sambutan kepala sekolah, struktur organisasi), lima program keahlian, data guru dan tenaga kependidikan, fasilitas, berita, agenda kegiatan, pengumuman, prestasi siswa, galeri foto, serta halaman kontak dan layanan sekolah.
2. Mengembangkan modul CMS terintegrasi yang menyediakan antarmuka pengelolaan bagi staf sekolah untuk membuat, memperbarui, dan menghapus konten website secara mandiri, termasuk pengelolaan pustaka media dengan optimasi gambar otomatis.
3. Menerapkan sistem autentikasi berbasis JSON Web Token (JWT) dan mekanisme otorisasi Role-Based Access Control (RBAC) dengan tiga peran pengguna: Super Admin, Admin Humas, dan Operator Konten.
4. Mengimplementasikan mekanisme keamanan berlapis yang mencakup enkripsi kata sandi menggunakan Argon2id, sanitasi input HTML, pembatasan laju permintaan, serta pencatatan jejak audit aktivitas pengelola.


### 1.4 Kerangka Pemikiran

#### 1.4.1 Kondisi dan Permasalahan

SMKN 1 Pakuan Ratu menyelenggarakan lima program keahlian vokasi yang memiliki karakteristik dan keunggulan masing-masing. Informasi mengenai profil kelembagaan, program keahlian, kegiatan, prestasi, dan layanan sekolah perlu disampaikan kepada berbagai pemangku kepentingan secara terstruktur, terkini, dan mudah diakses. Tanpa adanya platform digital resmi yang terkelola secara terpusat, penyampaian informasi tersebut berpotensi tidak terkoordinasi dan sulit diperbarui secara berkala, yang pada akhirnya dapat mengurangi efektivitas komunikasi sekolah dengan publik.

#### 1.4.2 Analisis Kebutuhan

Berdasarkan kondisi tersebut, terdapat beberapa kebutuhan utama yang perlu dipenuhi:

1. **Kebutuhan informasi publik**: Diperlukan portal web yang menyajikan informasi profil sekolah, program keahlian, berita dan warta, agenda kegiatan, pengumuman resmi, prestasi siswa, galeri dokumentasi, direktori guru, fasilitas sekolah, serta informasi layanan seperti PPDB, BKK, dan pusat unduhan dokumen.
2. **Kebutuhan pengelolaan konten**: Diperlukan sistem yang memungkinkan staf sekolah tanpa latar belakang teknis pemrograman untuk mengelola seluruh konten website melalui antarmuka yang intuitif, termasuk pengunggahan dan optimasi media gambar.
3. **Kebutuhan pengaturan hak akses**: Diperlukan mekanisme pembagian peran dan hak akses agar setiap pengguna hanya dapat mengakses fungsi yang sesuai dengan tanggung jawabnya.
4. **Kebutuhan keamanan sistem**: Diperlukan mekanisme perlindungan terhadap ancaman keamanan aplikasi web, pengelolaan kredensial yang aman, serta pencatatan aktivitas pengelola untuk keperluan audit.

#### 1.4.3 Solusi yang Diusulkan

Solusi yang diusulkan adalah pengembangan sebuah sistem informasi berbasis web yang terdiri dari dua komponen utama:

1. **Website Profil Resmi**: Portal publik berbasis React dan TypeScript dengan desain responsif yang menyajikan seluruh informasi kelembagaan SMKN 1 Pakuan Ratu secara terstruktur.
2. **CMS Terintegrasi**: Panel pengelolaan konten berbasis web yang terintegrasi dengan website profil, dilengkapi dengan sistem RBAC berjenjang, pustaka media teroptimasi, pencatatan audit, dan mekanisme keamanan berlapis. Backend dibangun menggunakan Express.js dan TypeScript dengan Prisma ORM untuk akses basis data MySQL.

Kedua komponen berkomunikasi melalui REST API sehingga arsitektur sistem bersifat modular dan terpisah secara logis antara lapisan presentasi dan lapisan logika bisnis.

#### 1.4.4 Hasil yang Diharapkan

Hasil yang diharapkan dari pengembangan sistem ini adalah:

1. Website profil resmi SMKN 1 Pakuan Ratu yang fungsional dan dapat diakses oleh publik melalui peramban web.
2. CMS terintegrasi yang operasional dan dapat digunakan oleh pengelola sekolah untuk memperbarui konten secara mandiri.
3. Sistem autentikasi dan otorisasi yang berfungsi sesuai dengan pembagian peran yang telah ditentukan.
4. Mekanisme keamanan yang terverifikasi melalui pengujian fungsional dan pengujian keamanan.

> **Gambar 1. Diagram Kerangka Pemikiran**
>
> *Visualisasikan diagram alur sebagai berikut:*
> 1. Kotak atas: "Kondisi: SMKN 1 Pakuan Ratu memerlukan platform digital resmi untuk menyampaikan informasi kelembagaan secara terpadu"
> 2. Panah ke bawah menuju: "Permasalahan: Penyampaian informasi sekolah belum terkoordinasi dalam satu platform terpusat; pengelolaan konten memerlukan mekanisme yang dapat dioperasikan tanpa keahlian teknis pemrograman"
> 3. Panah ke bawah menuju: "Analisis Kebutuhan: Portal informasi publik, CMS untuk pengelolaan konten, RBAC, keamanan berlapis"
> 4. Panah ke bawah menuju: "Solusi: Website Profil Resmi + CMS Terintegrasi dengan arsitektur frontend-backend terpisah melalui REST API"
> 5. Panah ke bawah menuju: "Hasil: Website profil fungsional, CMS operasional, sistem RBAC, keamanan terverifikasi"


### 1.5 Batasan Masalah

Agar pembahasan dalam penelitian ini terarah dan tidak meluas, maka ditetapkan batasan masalah sebagai berikut:

1. **Pengguna sistem** dibatasi pada empat kategori: pengunjung publik (tanpa autentikasi), Super Admin, Admin Humas, dan Operator Konten. Sistem tidak menyediakan fitur registrasi mandiri bagi pengunjung publik.
2. **Ruang lingkup website publik** mencakup halaman beranda, profil sekolah (sejarah, visi-misi, sambutan kepala sekolah, struktur organisasi), lima program keahlian, berita dan warta, agenda kegiatan, pengumuman resmi, prestasi siswa, galeri foto dokumentasi, direktori guru dan tenaga kependidikan, fasilitas dan sarana, halaman kontak, informasi PPDB, Bursa Kerja Khusus (BKK), pusat unduhan dokumen, serta pencarian global.
3. **Ruang lingkup CMS** mencakup pengelolaan seluruh konten website publik melalui dashboard admin, yang terdiri dari modul berita (dengan alur kerja draf-tinjauan-terbit-arsip), modul agenda, pengumuman, prestasi, program keahlian, guru, fasilitas, galeri foto, halaman statis profil, pengaturan banner beranda, kotak masuk pesan kontak, pengelolaan PPDB, BKK, pusat unduhan, manajemen pengguna, log audit, pustaka media, dan pengaturan umum sekolah.
4. **Konten** yang disajikan pada website menggunakan data yang dimasukkan melalui CMS. Data awal untuk keperluan pengembangan dan pengujian menggunakan data contoh (dummy data), bukan data sekolah yang sebenarnya.
5. **Autentikasi** menggunakan JSON Web Token (JWT) yang disimpan pada HttpOnly Cookie di sisi klien.
6. **Hak akses** dikelola menggunakan mekanisme Role-Based Access Control (RBAC) dengan tiga peran: Super Admin (akses penuh), Admin Humas (pengelolaan konten), dan Operator (pembuatan draf dan unggah media).
7. **Basis data** menggunakan MySQL dengan Prisma ORM sebagai lapisan akses data. Skema basis data terdiri dari model entitas yang mencakup pengguna, peran, izin, sesi, log audit, pengaturan, media, berita, kategori berita, tag berita, pengumuman, agenda, program keahlian, guru, fasilitas, prestasi, galeri, item galeri, halaman statis, seksi beranda, dan pesan kontak.
8. **Keamanan** mencakup enkripsi kata sandi (Argon2id), sanitasi input HTML (sanitize-html dan DOMPurify), pembatasan laju permintaan (express-rate-limit), header keamanan HTTP (Helmet), konfigurasi CORS, pemrosesan ulang berkas gambar untuk mencegah injeksi kode berbahaya (Sharp), serta pencatatan log audit.
9. **Teknologi** yang digunakan terdiri dari React 18 dan TypeScript pada sisi frontend, Node.js dan Express.js pada sisi backend, Tailwind CSS untuk kerangka kerja CSS, Prisma ORM untuk akses basis data MySQL, serta Vite sebagai bundler pengembangan.
10. **Pengujian** mencakup pengujian fungsional (black-box testing), pengujian keamanan, pengujian usability, dan pengujian performa. Pengujian unit otomatis menggunakan Vitest.
11. **Sistem** dikembangkan untuk dapat berjalan di lingkungan server Linux/Windows dengan Node.js dan MySQL. Konfigurasi deployment spesifik ke server produksi tidak menjadi fokus utama penelitian ini.


### 1.6 Kontribusi

Kontribusi yang diharapkan dari penelitian ini adalah sebagai berikut:

1. **Bagi SMKN 1 Pakuan Ratu**: Menyediakan platform digital resmi yang dapat digunakan sebagai media penyampaian informasi kelembagaan, publikasi kegiatan dan prestasi, serta sarana komunikasi dengan pemangku kepentingan.
2. **Bagi pengelolaan informasi sekolah**: Memfasilitasi proses pengelolaan konten website secara mandiri oleh staf sekolah tanpa memerlukan keahlian teknis pemrograman melalui antarmuka CMS yang intuitif.
3. **Bagi pengguna website**: Menyediakan akses informasi yang terstruktur mengenai profil sekolah, program keahlian, kegiatan, dan layanan sekolah bagi calon peserta didik, orang tua/wali, DUDI, dan masyarakat umum.
4. **Bagi pengembangan sistem informasi**: Menjadi referensi implementasi arsitektur web modern dengan pemisahan frontend dan backend melalui REST API, penerapan RBAC, serta mekanisme keamanan berlapis pada konteks sistem informasi lembaga pendidikan.
5. **Bagi penulis**: Sebagai sarana penerapan ilmu pengetahuan yang diperoleh selama perkuliahan pada program studi D-III Manajemen Informatika, khususnya dalam bidang pengembangan aplikasi web, manajemen basis data, dan keamanan sistem informasi.

---

## BAB II. TINJAUAN PUSTAKA

### 2.1 Website Profil Sekolah

Website profil sekolah merupakan situs web resmi yang berfungsi sebagai representasi digital suatu lembaga pendidikan di internet. Turban, Pollard, dan Wood (2018) mendefinisikan website organisasi sebagai kumpulan halaman web yang saling terhubung dan dikelola oleh satu entitas untuk menyajikan informasi mengenai identitas, layanan, dan aktivitas organisasi kepada khalayak publik. Dalam konteks pendidikan, website profil sekolah berperan sebagai media komunikasi satu arah dari sekolah kepada pemangku kepentingan, yang meliputi calon peserta didik, orang tua/wali, dunia usaha dan dunia industri, masyarakat, serta instansi pemerintah terkait.

Menurut Direktorat Jenderal Pendidikan Vokasi (2021), sekolah menengah kejuruan perlu menyediakan informasi publik yang meliputi profil kelembagaan, program keahlian beserta kompetensi lulusan, daftar guru dan tenaga kependidikan, fasilitas dan sarana prasarana, agenda kegiatan, pengumuman resmi, serta prestasi peserta didik. Informasi-informasi tersebut idealnya disajikan melalui platform digital yang mudah diakses, terkini, dan terkelola secara terstruktur.

Pada sistem yang dikembangkan dalam penelitian ini, website profil SMKN 1 Pakuan Ratu dirancang untuk menyajikan informasi kelembagaan sekolah secara komprehensif, mencakup halaman profil (sejarah, visi-misi, sambutan kepala sekolah, struktur organisasi), lima program keahlian, berita, agenda kegiatan, pengumuman, prestasi siswa, galeri dokumentasi, direktori guru, fasilitas, halaman kontak, serta informasi layanan sekolah.


### 2.2 Sistem Informasi

Laudon dan Laudon (2020) mendefinisikan sistem informasi sebagai sekumpulan komponen yang saling berhubungan untuk mengumpulkan, memproses, menyimpan, dan menyebarkan informasi guna mendukung pengambilan keputusan, koordinasi, dan pengendalian dalam suatu organisasi. Komponen utama sistem informasi meliputi perangkat keras, perangkat lunak, basis data, jaringan komunikasi, serta prosedur dan sumber daya manusia.

O'Brien dan Marakas (2017) menambahkan bahwa sistem informasi berbasis web merupakan kategori sistem informasi yang memanfaatkan teknologi internet dan protokol HTTP untuk menyampaikan informasi melalui peramban web. Keunggulan sistem berbasis web mencakup kemudahan akses tanpa instalasi perangkat lunak khusus di sisi pengguna, kemampuan pembaruan terpusat, serta jangkauan distribusi informasi yang luas.

Sistem yang dikembangkan dalam penelitian ini termasuk dalam kategori sistem informasi berbasis web yang menggabungkan fungsi publikasi informasi (website profil) dan fungsi pengelolaan konten (CMS) dalam satu platform terpadu. Arsitektur sistem menggunakan pemisahan antara lapisan presentasi di sisi klien dan lapisan logika bisnis di sisi peladen, yang saling berkomunikasi melalui antarmuka pemrograman aplikasi (REST API).


### 2.3 Content Management System (CMS)

Content Management System (CMS) adalah perangkat lunak yang memfasilitasi proses pembuatan, pengeditan, pengorganisasian, dan publikasi konten digital secara kolaboratif (Barker, 2016). CMS dirancang untuk memungkinkan pengguna yang tidak memiliki keahlian teknis pemrograman agar dapat mengelola konten website melalui antarmuka pengguna yang intuitif. Menurut Boiko (2005), komponen utama CMS terdiri dari sistem manajemen koleksi (collection management) untuk mengumpulkan dan mengelola konten, serta sistem manajemen publikasi (publishing management) untuk menyajikan konten kepada pengguna akhir.

Secara umum, CMS dapat dikategorikan menjadi dua jenis: CMS yang sudah tersedia (*off-the-shelf*) seperti WordPress, Joomla, dan Drupal, serta CMS yang dibangun khusus (*custom-built*) sesuai dengan kebutuhan spesifik organisasi. CMS khusus menawarkan keunggulan dalam hal kesesuaian dengan kebutuhan bisnis, fleksibilitas arsitektur, dan pengendalian penuh atas fitur keamanan (Barker, 2016).

Pada penelitian ini, CMS dibangun secara khusus untuk kebutuhan SMKN 1 Pakuan Ratu. CMS menyediakan modul-modul pengelolaan yang mencakup berita dengan alur kerja editorial (Draft, Review, Published, Archived), agenda kegiatan, pengumuman, prestasi siswa, program keahlian, direktori guru, fasilitas, galeri foto, halaman statis profil, pengaturan banner beranda, kotak masuk pesan kontak, pustaka media, manajemen pengguna, log audit, serta pengaturan umum sekolah. Pendekatan CMS khusus dipilih agar sistem dapat disesuaikan dengan struktur organisasi dan proses kerja internal SMKN 1 Pakuan Ratu.


### 2.4 Basis Data

Basis data (database) adalah kumpulan data yang terorganisir secara sistematis dan saling berhubungan, yang disimpan secara elektronis dalam suatu sistem komputer dan dikelola oleh sistem manajemen basis data (Database Management System/DBMS) (Connolly dan Begg, 2015). Basis data relasional merupakan model basis data yang mengorganisasi data ke dalam tabel-tabel yang saling terhubung melalui kunci primer (primary key) dan kunci asing (foreign key).

MySQL merupakan salah satu DBMS relasional bersifat open source yang paling banyak digunakan untuk aplikasi web (Oracle Corporation, 2024). MySQL mendukung bahasa kueri SQL standar, menyediakan fitur transaksi, pengindeksan, dan dukungan Unicode yang memadai untuk kebutuhan sistem informasi berskala menengah.

Dalam sistem ini, basis data MySQL diakses melalui Prisma ORM, yaitu toolkit akses data modern untuk Node.js dan TypeScript yang menyediakan kemampuan definisi skema secara deklaratif, migrasi basis data, serta pembuatan query yang aman dari injeksi SQL secara otomatis (Prisma, 2024). Penggunaan ORM ini memisahkan lapisan logika bisnis dari detail implementasi query SQL, sehingga meminimalkan risiko kerentanan injeksi SQL (SQL Injection) dan mempermudah proses pemeliharaan kode.


### 2.5 REST API

Representational State Transfer (REST) adalah gaya arsitektur perangkat lunak yang mendefinisikan seperangkat batasan untuk perancangan layanan web (web service). REST pertama kali diperkenalkan oleh Roy Thomas Fielding dalam disertasi doktoralnya pada tahun 2000. Layanan web yang mengikuti prinsip-prinsip REST disebut sebagai RESTful web services atau REST API (Fielding, 2000).

Prinsip-prinsip utama REST meliputi: (1) arsitektur client-server yang memisahkan antarmuka pengguna dari penyimpanan data; (2) stateless, di mana setiap permintaan dari klien berisi seluruh informasi yang dibutuhkan oleh server untuk memproses permintaan tersebut; (3) penggunaan metode HTTP standar (GET, POST, PUT, PATCH, DELETE) untuk operasi CRUD (Create, Read, Update, Delete); serta (4) representasi sumber daya dalam format yang terstandar, umumnya JSON (Richardson dan Ruby, 2013).

Pada sistem yang dikembangkan, REST API berfungsi sebagai lapisan komunikasi antara frontend (React) dan backend (Express.js). Backend menyediakan endpoint API yang dikelompokkan menjadi tiga kategori rute: rute publik (/api/public/) untuk akses informasi tanpa autentikasi, rute autentikasi (/api/auth/) untuk proses masuk dan keluar, serta rute admin (/api/admin/) yang memerlukan autentikasi dan otorisasi berdasarkan peran pengguna. Seluruh respons API menggunakan format JSON dengan struktur konsisten yang mencakup status keberhasilan, data, dan pesan.


### 2.6 Autentikasi dan Otorisasi

Autentikasi (authentication) adalah proses verifikasi identitas pengguna, sedangkan otorisasi (authorization) adalah proses penentuan hak akses yang dimiliki oleh pengguna yang telah terverifikasi terhadap sumber daya tertentu dalam sistem (Stallings, 2017). Kedua mekanisme ini merupakan komponen fundamental dalam keamanan sistem informasi.

JSON Web Token (JWT) merupakan standar terbuka (RFC 7519) yang mendefinisikan format token berbasis JSON untuk pertukaran informasi identitas secara aman antara pihak-pihak yang berkomunikasi (Jones, Bradley, dan Sakimura, 2015). JWT terdiri dari tiga bagian: header, payload, dan signature, yang dikodekan menggunakan Base64URL dan ditandatangani secara kriptografis.

Role-Based Access Control (RBAC) adalah model kontrol akses yang mengatur hak akses pengguna berdasarkan peran yang ditetapkan dalam organisasi (Ferraiolo, Kuhn, dan Chandramouli, 2003). Dalam model RBAC, izin akses diberikan kepada peran, dan pengguna memperoleh izin melalui keanggotaan pada peran tertentu.

Pada sistem yang dikembangkan, autentikasi diimplementasikan menggunakan JWT yang disimpan pada HttpOnly Cookie di sisi klien dan dapat pula dikirim melalui header Authorization Bearer. Otorisasi menggunakan model RBAC dengan tiga peran: Super Admin (akses penuh ke seluruh modul termasuk manajemen pengguna, audit log, dan pengaturan sistem), Admin Humas (pengelolaan berita, agenda, pengumuman, prestasi, galeri, halaman profil, dan kotak masuk pesan), serta Operator Konten (pembuatan draf berita dan unggah media).


### 2.7 Keamanan Aplikasi Web

Keamanan aplikasi web merupakan aspek kritis yang harus diperhatikan dalam pengembangan sistem informasi berbasis web. OWASP (Open Worldwide Application Security Project) secara berkala menerbitkan daftar sepuluh risiko keamanan aplikasi web yang paling kritis (OWASP, 2021). Beberapa ancaman yang relevan dengan sistem yang dikembangkan meliputi:

1. **Injection**: Serangan yang terjadi ketika data yang tidak dipercaya dikirim ke interpreter sebagai bagian dari perintah atau kueri. Pencegahan dilakukan melalui penggunaan parameterized queries atau ORM.
2. **Cross-Site Scripting (XSS)**: Serangan yang menyisipkan skrip berbahaya ke dalam halaman web yang dilihat oleh pengguna lain. Pencegahan dilakukan melalui sanitasi input dan output.
3. **Broken Authentication**: Kerentanan pada mekanisme autentikasi yang memungkinkan penyerang mengambil alih identitas pengguna lain. Pencegahan dilakukan melalui implementasi autentikasi yang ketat dan penyimpanan token pada HttpOnly Cookie.

Dalam sistem yang dikembangkan, keamanan diterapkan secara berlapis (*defense-in-depth*) yang mencakup: (a) enkripsi kata sandi menggunakan Argon2id; (b) sanitasi input HTML pada sisi server menggunakan sanitize-html dan pada sisi klien menggunakan DOMPurify; (c) pembatasan laju permintaan menggunakan express-rate-limit dengan konfigurasi terpisah untuk API umum, login, dan formulir kontak; (d) pengaturan header keamanan HTTP menggunakan Helmet; (e) pemrosesan ulang berkas gambar menggunakan Sharp untuk mencegah injeksi kode melalui metadata berkas; (f) konfigurasi CORS yang ketat; serta (g) pencatatan jejak audit untuk seluruh aktivitas pengelola.


### 2.8 User Interface dan User Experience (UI/UX)

User Interface (UI) merujuk pada elemen-elemen visual dan interaktif yang digunakan oleh pengguna untuk berinteraksi dengan sistem, sedangkan User Experience (UX) merujuk pada keseluruhan pengalaman pengguna ketika menggunakan sistem, termasuk aspek kemudahan penggunaan, efisiensi, dan kepuasan (Nielsen, 2013). Prinsip-prinsip desain UI/UX yang baik mencakup konsistensi, umpan balik, visibilitas status sistem, serta kecocokan antara sistem dan dunia nyata.

Desain responsif (responsive design) merupakan pendekatan desain web yang memastikan halaman web dapat ditampilkan dengan baik pada berbagai ukuran layar perangkat, mulai dari perangkat bergerak (mobile) hingga desktop (Marcotte, 2011). Pendekatan ini diimplementasikan menggunakan media queries dan sistem tata letak yang fleksibel.

Pada sistem yang dikembangkan, antarmuka website publik dirancang dengan konsep visual yang bersih, modern, dan responsif dengan palet warna institusional yang harmonis. Antarmuka CMS dirancang dengan pendekatan dashboard administratif yang mengutamakan efisiensi kerja dan kejelasan informasi bagi pengelola. Seluruh antarmuka mengimplementasikan komponen notifikasi kustom (custom toast notification) dan modal dialog terintegrasi tanpa menggunakan fungsi alert() bawaan peramban, guna menghadirkan pengalaman pengguna yang interaktif dan profesional.


### 2.9 Unified Modeling Language (UML)

Unified Modeling Language (UML) merupakan bahasa pemodelan standar yang digunakan untuk menspesifikasikan, memvisualisasikan, membangun, dan mendokumentasikan artefak sistem perangkat lunak (Object Management Group, 2017). UML menyediakan berbagai jenis diagram yang masing-masing merepresentasikan aspek tertentu dari sistem.

#### 2.9.1 Use Case Diagram

Use case diagram merupakan diagram UML yang menggambarkan interaksi antara aktor (pengguna atau sistem eksternal) dengan use case (fungsi atau layanan yang disediakan oleh sistem). Use case diagram digunakan untuk mendeskripsikan kebutuhan fungsional sistem dari perspektif pengguna (Pressman dan Maxim, 2020). Dalam penelitian ini, use case diagram digunakan untuk memodelkan interaksi antara pengunjung publik, Super Admin, Admin Humas, dan Operator Konten dengan fitur-fitur yang tersedia pada website profil dan CMS.

#### 2.9.2 Activity Diagram

Activity diagram merupakan diagram UML yang menggambarkan alur kerja (workflow) atau urutan aktivitas dalam suatu proses bisnis atau operasi sistem. Activity diagram berguna untuk memodelkan logika prosedural, proses bisnis, dan alur kerja berurutan maupun paralel (Object Management Group, 2017). Dalam penelitian ini, activity diagram digunakan untuk memodelkan alur proses utama seperti proses login, pengelolaan berita, dan pengunggahan media.

#### 2.9.3 Class Diagram

Class diagram merupakan diagram UML yang menggambarkan struktur statis sistem dengan menunjukkan kelas-kelas, atribut, metode, dan hubungan antar kelas. Class diagram memberikan gambaran mengenai tipe objek dalam sistem dan berbagai jenis hubungan statisnya (Pressman dan Maxim, 2020). Dalam konteks penelitian ini, class diagram digunakan untuk memodelkan entitas data dan hubungan antar entitas yang diimplementasikan dalam skema basis data.


### 2.10 Entity Relationship Diagram (ERD)

Entity Relationship Diagram (ERD) merupakan diagram yang digunakan untuk memodelkan struktur data dan hubungan antar entitas dalam basis data. ERD menggunakan notasi visual untuk merepresentasikan entitas (tabel), atribut (kolom), dan relasi (hubungan antar tabel) yang mencerminkan aturan bisnis dari domain permasalahan (Connolly dan Begg, 2015).

Komponen utama ERD terdiri dari entitas (diwakili oleh persegi panjang), atribut (diwakili oleh elips), hubungan (diwakili oleh belah ketupat), dan garis penghubung yang menunjukkan kardinalitas hubungan (one-to-one, one-to-many, many-to-many).

Dalam penelitian ini, ERD digunakan untuk memodelkan skema basis data sistem yang mencakup entitas-entitas utama: Role, Permission, RolePermission, User, Session, AuditLog, Setting, Media, NewsCategory, NewsTag, News, NewsTagMap, Announcement, Event, Program, Teacher, Facility, Achievement, Gallery, GalleryItem, Page, HomepageSection, dan ContactMessage. Hubungan antar entitas direpresentasikan melalui kunci asing (foreign key) yang telah didefinisikan dalam skema Prisma ORM.


### 2.11 Metode Pengembangan Sistem

Metode pengembangan sistem merupakan kerangka kerja yang mendefinisikan tahapan, prosedur, dan standar yang harus diikuti dalam proses pengembangan perangkat lunak. Terdapat berbagai model pengembangan perangkat lunak yang dapat digunakan, antara lain model Waterfall, model Iteratif, model Spiral, dan pendekatan Agile (Pressman dan Maxim, 2020).

Model Waterfall merupakan model pengembangan perangkat lunak sekuensial yang mengikuti alur linear dari satu tahap ke tahap berikutnya: analisis kebutuhan, perancangan, implementasi, pengujian, dan pemeliharaan. Keunggulan model ini adalah struktur yang jelas, dokumentasi yang terencana pada setiap tahap, serta kesesuaian untuk proyek dengan kebutuhan yang telah terdefinisi dengan baik di awal (Sommerville, 2016).

Model Waterfall dipilih untuk penelitian ini karena lingkup kebutuhan sistem telah dapat diidentifikasi secara komprehensif berdasarkan kebutuhan informasi lembaga pendidikan dan struktur fitur yang akan dikembangkan. Tahapan model Waterfall yang digunakan terdiri dari: (1) analisis kebutuhan, (2) perancangan sistem, (3) implementasi, (4) pengujian, dan (5) pemeliharaan. Penjelasan rinci mengenai aktivitas pada setiap tahap diuraikan pada Bab III Metode Pelaksanaan.


### 2.12 Pengujian Sistem

Pengujian perangkat lunak (software testing) adalah proses evaluasi sistem atau komponen sistem untuk memverifikasi bahwa sistem memenuhi kebutuhan yang telah ditetapkan dan untuk mengidentifikasi defek (Pressman dan Maxim, 2020). Pengujian dilakukan untuk memastikan kualitas, keandalan, dan keamanan sistem sebelum dioperasikan secara produktif.

Beberapa metode pengujian yang relevan dengan penelitian ini meliputi:

1. **Black-Box Testing**: Metode pengujian yang menguji fungsionalitas sistem tanpa memperhatikan struktur internal kode program. Pengujian dilakukan dengan memberikan masukan dan mengamati keluaran yang dihasilkan untuk menilai kesesuaian dengan kebutuhan fungsional (Pressman dan Maxim, 2020).
2. **Unit Testing**: Metode pengujian yang menguji komponen-komponen terkecil (unit) dari perangkat lunak secara terisolasi untuk memastikan setiap unit berfungsi dengan benar (Sommerville, 2016).
3. **Usability Testing**: Metode pengujian yang mengevaluasi kemudahan penggunaan sistem dari perspektif pengguna akhir, umumnya menggunakan kuesioner terstandar seperti System Usability Scale (SUS) yang dikembangkan oleh Brooke (1996).
4. **Performance Testing**: Metode pengujian yang mengukur kinerja sistem dalam kondisi beban tertentu, mencakup waktu respons, throughput, dan penggunaan sumber daya.

Dalam penelitian ini, pengujian mencakup pengujian fungsional menggunakan black-box testing, pengujian unit otomatis menggunakan Vitest, pengujian keamanan terhadap kerentanan XSS dan rate limiting, pengujian usability, serta pengujian performa.

---

## BAB III. METODE PELAKSANAAN

### 3.1 Waktu dan Tempat

Penelitian dan pengembangan sistem dilaksanakan dengan rincian sebagai berikut:

1. **Lokasi Penelitian**: SMKN 1 Pakuan Ratu, Kabupaten Way Kanan, Provinsi Lampung.
2. **Lokasi Pengembangan**: Laboratorium Komputer Politeknik Negeri Lampung, Bandar Lampung, serta lingkungan pengembangan mandiri penulis.
3. **Waktu Pelaksanaan**: [Bulan awal] sampai dengan [bulan akhir] 2026 (estimasi 4-5 bulan).


### 3.2 Alat dan Bahan

#### 3.2.1 Perangkat Keras

Perangkat keras yang digunakan dalam pengembangan sistem meliputi:

1. Komputer/Laptop pengembangan dengan spesifikasi minimum:
   - Prosesor: Intel Core i5 atau setara
   - Memori (RAM): 8 GB
   - Penyimpanan: 256 GB SSD
   - Layar: Resolusi minimum 1366 x 768 piksel
2. Koneksi internet untuk akses dokumentasi, pustaka perangkat lunak, dan pengujian.

#### 3.2.2 Perangkat Lunak

Perangkat lunak yang digunakan dalam pengembangan sistem adalah sebagai berikut:

| No | Perangkat Lunak | Versi | Fungsi |
| :--- | :--- | :--- | :--- |
| 1 | Node.js | v20+ | Runtime JavaScript di sisi server |
| 2 | npm | v10+ | Manajer paket untuk Node.js |
| 3 | MySQL Server | 8.x | Sistem manajemen basis data relasional |
| 4 | Visual Studio Code | Terbaru | Editor kode sumber |
| 5 | Git | Terbaru | Sistem kontrol versi |
| 6 | Google Chrome | Terbaru | Peramban web untuk pengujian |
| 7 | React | 18.x | Pustaka JavaScript untuk antarmuka pengguna |
| 8 | TypeScript | 5.x | Superset JavaScript dengan tipe statis |
| 9 | Vite | 6.x | Bundler dan dev server frontend |
| 10 | Tailwind CSS | 3.x | Framework CSS utility-first |
| 11 | Express.js | 4.x | Framework web untuk Node.js |
| 12 | Prisma ORM | 6.x | Object-Relational Mapping untuk Node.js |
| 13 | Vitest | 3.x | Framework pengujian unit |
| 14 | Postman | Terbaru | Alat pengujian API |
| 15 | Figma | Terbaru | Alat desain antarmuka (UI/UX wireframe) |

**Tabel 12. Perangkat Lunak yang Digunakan**


### 3.3 Metode Pengumpulan Data

Metode pengumpulan data yang digunakan dalam penelitian ini terdiri dari empat metode, yaitu observasi, wawancara, studi pustaka, dan dokumentasi.

#### 3.3.1 Observasi

Observasi dilakukan dengan mengamati secara langsung kondisi penyampaian informasi kelembagaan SMKN 1 Pakuan Ratu, termasuk kanal informasi yang saat ini digunakan oleh sekolah, jenis konten yang dipublikasikan, serta proses internal pengelolaan informasi sekolah. Observasi juga dilakukan terhadap website profil sekolah sejenis untuk mengidentifikasi fitur-fitur yang relevan dan praktik terbaik dalam penyajian informasi lembaga pendidikan vokasi.

#### 3.3.2 Wawancara

Wawancara dilakukan kepada pihak-pihak yang berkepentingan di SMKN 1 Pakuan Ratu, meliputi kepala sekolah atau wakil kepala sekolah bagian humas, staf tata usaha, dan guru. Wawancara bertujuan untuk menggali kebutuhan informasi yang harus disajikan pada website, proses kerja internal terkait pengelolaan konten, struktur organisasi dan pembagian tugas, serta harapan terhadap sistem yang akan dikembangkan. [Instrumen wawancara disusun dan dilampirkan pada Lampiran 6.]

#### 3.3.3 Studi Pustaka

Studi pustaka dilakukan dengan mengkaji literatur yang relevan, meliputi jurnal ilmiah, buku, prosiding, dan dokumentasi resmi teknologi yang berkaitan dengan pengembangan website profil sekolah, content management system, arsitektur web modern, keamanan aplikasi web, serta metode pengembangan dan pengujian perangkat lunak.

#### 3.3.4 Dokumentasi

Dokumentasi dilakukan dengan mengumpulkan dokumen-dokumen pendukung yang relevan dari SMKN 1 Pakuan Ratu, meliputi data profil sekolah, daftar program keahlian dan kompetensinya, data guru dan tenaga kependidikan, data fasilitas dan sarana prasarana, serta materi promosi sekolah yang sudah ada. Dokumentasi ini digunakan sebagai bahan untuk menyusun konten awal website.


### 3.4 Metode Pengembangan Sistem

Metode pengembangan sistem yang digunakan dalam penelitian ini adalah model Waterfall. Model ini dipilih karena kebutuhan sistem telah dapat diidentifikasi secara komprehensif di awal proses pengembangan berdasarkan analisis kebutuhan informasi lembaga pendidikan dan fitur-fitur yang akan dikembangkan. Tahapan pengembangan sistem berdasarkan model Waterfall adalah sebagai berikut:

**Tahap 1: Analisis Kebutuhan**

Pada tahap ini dilakukan identifikasi dan analisis kebutuhan sistem secara menyeluruh. Aktivitas yang dilakukan meliputi:
- Pengumpulan data melalui observasi, wawancara, studi pustaka, dan dokumentasi.
- Identifikasi pengguna sistem beserta kebutuhan masing-masing.
- Analisis kebutuhan fungsional dan nonfungsional sistem.
- Pendefinisian ruang lingkup dan batasan sistem.

Keluaran tahap ini adalah dokumen spesifikasi kebutuhan sistem yang mencakup daftar kebutuhan fungsional, daftar kebutuhan nonfungsional, identifikasi pengguna, dan batasan sistem.

**Tahap 2: Perancangan Sistem**

Pada tahap ini dilakukan perancangan arsitektur dan komponen sistem berdasarkan kebutuhan yang telah diidentifikasi. Aktivitas yang dilakukan meliputi:
- Perancangan arsitektur sistem (frontend, backend, dan basis data).
- Perancangan skema basis data menggunakan ERD.
- Perancangan proses sistem menggunakan use case diagram dan activity diagram.
- Perancangan mekanisme hak akses (RBAC).
- Perancangan antarmuka pengguna (UI) untuk website publik dan dashboard CMS.

Keluaran tahap ini adalah dokumen perancangan yang mencakup diagram arsitektur, ERD, diagram use case, diagram aktivitas, matriks hak akses, dan rancangan antarmuka.

**Tahap 3: Implementasi**

Pada tahap ini dilakukan penulisan kode program berdasarkan rancangan yang telah dibuat. Aktivitas yang dilakukan meliputi:
- Implementasi basis data menggunakan Prisma ORM dan MySQL.
- Implementasi backend REST API menggunakan Express.js dan TypeScript.
- Implementasi frontend website publik dan CMS menggunakan React dan TypeScript.
- Implementasi mekanisme autentikasi (JWT + HttpOnly Cookie) dan otorisasi (RBAC).
- Implementasi mekanisme keamanan (enkripsi kata sandi, sanitasi input, rate limiting, header keamanan).
- Implementasi pengelolaan media (unggah, pemrosesan gambar, dan penyimpanan).

Keluaran tahap ini adalah kode sumber sistem yang berjalan secara fungsional pada lingkungan pengembangan.

**Tahap 4: Pengujian**

Pada tahap ini dilakukan pengujian terhadap sistem untuk memverifikasi kesesuaian dengan kebutuhan yang telah ditetapkan. Aktivitas yang dilakukan meliputi:
- Pengujian fungsional menggunakan metode black-box testing.
- Pengujian unit menggunakan Vitest.
- Pengujian keamanan terhadap kerentanan XSS, SQL injection, dan rate limiting.
- Pengujian usability menggunakan kuesioner.
- Pengujian performa untuk mengukur waktu respons sistem.

Keluaran tahap ini adalah laporan pengujian yang mencakup hasil pengujian, analisis, dan rekomendasi perbaikan.

**Tahap 5: Pemeliharaan**

Pada tahap ini dilakukan proses pemeliharaan sistem setelah diserahkan kepada pihak sekolah. Aktivitas pemeliharaan meliputi perbaikan defek yang ditemukan setelah pengoperasian, pembaruan konten oleh pihak sekolah melalui CMS, serta peningkatan fitur jika diperlukan di masa mendatang. Tahap ini berada di luar cakupan proposal dan akan dibahas pada laporan tugas akhir jika relevan.


### 3.5 Analisis Kebutuhan Sistem

#### 3.5.1 Identifikasi Pengguna

Berdasarkan analisis terhadap rancangan sistem, pengguna sistem diidentifikasi ke dalam empat kategori sebagai berikut:

| No | Pengguna | Deskripsi | Hak Akses |
| :--- | :--- | :--- | :--- |
| 1 | Pengunjung Publik | Calon peserta didik, orang tua/wali, DUDI, masyarakat umum, dan pihak berkepentingan lainnya yang mengakses website tanpa autentikasi | Membaca seluruh konten publik, mengirim pesan melalui formulir kontak, mengisi formulir konsultasi PPDB, mengisi formulir tracer study BKK, mengunduh dokumen publik, dan menggunakan fitur pencarian global |
| 2 | Super Admin | Administrator utama sistem yang memiliki akses penuh ke seluruh modul | Seluruh hak akses Admin Humas ditambah manajemen pengguna, pengaturan peran, konfigurasi identitas sekolah, dan pemantauan log audit |
| 3 | Admin Humas | Pengelola konten sekolah (staf humas, wakil kepala sekolah bidang humas) | Mengelola berita (termasuk publikasi), agenda, pengumuman, prestasi, galeri, program keahlian, guru, fasilitas, halaman profil, banner beranda, kotak masuk pesan, PPDB, BKK, pusat unduhan, dan pustaka media |
| 4 | Operator Konten | Staf sekolah yang bertugas melakukan entry data konten terbatas | Membuat draf berita dan mengunggah media ke pustaka media |

**Tabel 1. Identifikasi Pengguna Sistem**


#### 3.5.2 Kebutuhan Fungsional

Kebutuhan fungsional sistem diturunkan dari fitur-fitur yang dirancang dalam sistem dan dikelompokkan berdasarkan modul.

**A. Kebutuhan Fungsional Modul Website Publik**

| Kode | Kebutuhan | Aktor | Deskripsi |
| :--- | :--- | :--- | :--- |
| F-P01 | Melihat halaman beranda | Pengunjung | Sistem menampilkan halaman beranda yang berisi banner hero, statistik sekolah, kartu program keahlian, warta terbaru, agenda mendatang, galeri kegiatan, dan call-to-action |
| F-P02 | Melihat halaman profil sekolah | Pengunjung | Sistem menampilkan halaman profil yang terdiri dari tab sejarah, visi-misi, sambutan kepala sekolah, dan struktur organisasi |
| F-P03 | Melihat daftar program keahlian | Pengunjung | Sistem menampilkan daftar lima program keahlian beserta deskripsi singkat masing-masing |
| F-P04 | Melihat detail program keahlian | Pengunjung | Sistem menampilkan halaman detail program keahlian yang meliputi deskripsi lengkap, kompetensi keahlian, prospek karir, dan fasilitas program |
| F-P05 | Membaca daftar berita | Pengunjung | Sistem menampilkan daftar berita yang dipublikasikan dengan fitur paginasi, pencarian, dan filter berdasarkan kategori |
| F-P06 | Membaca detail berita | Pengunjung | Sistem menampilkan konten lengkap artikel berita beserta metadata (penulis, tanggal terbit, kategori, jumlah tayangan) dan berita terkait |
| F-P07 | Melihat agenda kegiatan | Pengunjung | Sistem menampilkan daftar agenda kegiatan sekolah dengan informasi tanggal, lokasi, dan status kegiatan, serta filter berdasarkan bulan dan tahun |
| F-P08 | Melihat pengumuman resmi | Pengunjung | Sistem menampilkan daftar pengumuman resmi yang aktif beserta penanda edaran penting (urgent) dan tautan unduh lampiran |
| F-P09 | Melihat prestasi siswa | Pengunjung | Sistem menampilkan daftar prestasi siswa dengan filter berdasarkan tahun, tingkat (Kabupaten/Provinsi/Nasional/Internasional), dan kategori |
| F-P10 | Melihat direktori guru | Pengunjung | Sistem menampilkan daftar guru dan tenaga kependidikan beserta foto, jabatan, dan bidang keahlian, dengan filter berdasarkan program keahlian dan status kepegawaian |
| F-P11 | Melihat fasilitas sekolah | Pengunjung | Sistem menampilkan daftar fasilitas dan sarana prasarana sekolah beserta deskripsi dan foto, dengan filter berdasarkan kategori |
| F-P12 | Melihat galeri foto | Pengunjung | Sistem menampilkan daftar album galeri foto dan halaman detail album dengan tampilan grid foto yang dapat diperbesar (lightbox) |
| F-P13 | Mengirim pesan kontak | Pengunjung | Sistem menyediakan formulir kontak yang memungkinkan pengunjung mengirimkan pesan ke sekolah dengan perlindungan pembatasan laju pengiriman |
| F-P14 | Melihat informasi PPDB | Pengunjung | Sistem menampilkan halaman informasi PPDB yang meliputi jadwal, persyaratan, alur pendaftaran, dan formulir konsultasi pra-pendaftaran |
| F-P15 | Melihat informasi BKK | Pengunjung | Sistem menampilkan halaman Bursa Kerja Khusus yang berisi informasi lowongan kerja, mitra industri, dan formulir tracer study alumni |
| F-P16 | Mengakses pusat unduhan | Pengunjung | Sistem menampilkan halaman pusat unduhan dokumen publik dengan filter berdasarkan kategori dan pencarian |
| F-P17 | Melakukan pencarian global | Pengunjung | Sistem menyediakan fitur pencarian terpadu yang mencakup berita, program keahlian, guru, prestasi, dan konten lainnya |

**Tabel 2. Kebutuhan Fungsional Modul Website Publik**


**B. Kebutuhan Fungsional Modul CMS Pengelola**

| Kode | Kebutuhan | Aktor | Deskripsi |
| :--- | :--- | :--- | :--- |
| F-C01 | Login ke CMS | Admin, Humas, Operator | Sistem menyediakan halaman login yang memvalidasi kredensial pengguna dan membuat sesi autentikasi menggunakan JWT pada HttpOnly Cookie |
| F-C02 | Logout dari CMS | Admin, Humas, Operator | Sistem mengakhiri sesi pengguna dan menghapus cookie autentikasi |
| F-C03 | Mengubah kata sandi | Admin, Humas, Operator | Sistem memungkinkan pengguna yang terautentikasi untuk mengubah kata sandi akun masing-masing |
| F-C04 | Melihat dashboard statistik | Admin, Humas, Operator | Sistem menampilkan ringkasan statistik konten (jumlah berita, draf, berita terbit, agenda mendatang, prestasi, media, pesan belum dibaca) dan log aktivitas terbaru |
| F-C05 | Mengelola berita | Admin, Humas | Sistem menyediakan antarmuka CRUD berita dengan alur kerja editorial: Draf, Tinjauan (Review), Terbit (Published), Arsip (Archived), dilengkapi editor konten, metadata SEO, dan kategori/tag |
| F-C06 | Mengelola agenda kegiatan | Admin, Humas | Sistem menyediakan antarmuka CRUD agenda kegiatan (judul, deskripsi, lokasi, tanggal mulai/selesai, status, gambar) |
| F-C07 | Mengelola pengumuman | Admin, Humas | Sistem menyediakan antarmuka CRUD pengumuman (judul, isi, lampiran, penanda urgen, status aktif, masa berlaku) |
| F-C08 | Mengelola prestasi | Admin, Humas | Sistem menyediakan antarmuka CRUD prestasi siswa (nama prestasi, nama siswa/tim, kompetisi, tingkat, kategori, tahun, foto) |
| F-C09 | Mengelola program keahlian | Admin, Humas | Sistem menyediakan antarmuka edit data program keahlian (nama, deskripsi, kompetensi, prospek karir, fasilitas, warna aksen, ikon) |
| F-C10 | Mengelola data guru | Admin, Humas | Sistem menyediakan antarmuka CRUD data guru dan tenaga kependidikan (nama, NIP, jabatan, mata pelajaran, bio, foto, program keahlian) |
| F-C11 | Mengelola fasilitas | Admin, Humas | Sistem menyediakan antarmuka CRUD data fasilitas sekolah (nama, kategori, deskripsi, lokasi, foto) |
| F-C12 | Mengelola galeri foto | Admin, Humas | Sistem menyediakan antarmuka CRUD album galeri dan pengelolaan foto per album (menambah foto dari pustaka media, mengatur caption, menghapus foto dari album) |
| F-C13 | Mengelola pustaka media | Admin, Humas | Sistem menyediakan antarmuka pengunggahan multi-file gambar (hingga 10 file per unggahan) dengan konversi otomatis ke format WebP, pembersihan metadata EXIF, dan penghapusan media |
| F-C14 | Mengelola halaman profil statis | Admin, Humas | Sistem menyediakan antarmuka edit konten halaman statis (sejarah, visi-misi, sambutan kepala sekolah, struktur organisasi) dengan sanitasi HTML |
| F-C15 | Mengelola banner beranda | Admin, Humas | Sistem menyediakan antarmuka edit teks dan konfigurasi seksi-seksi halaman beranda |
| F-C16 | Membaca kotak masuk pesan | Admin, Humas | Sistem menampilkan daftar pesan kontak dari pengunjung dan menyediakan fungsi menandai pesan telah dibaca serta menghapus pesan |
| F-C17 | Mengelola PPDB | Admin, Humas | Sistem menyediakan antarmuka konfigurasi informasi PPDB dan melihat data calon siswa pendaftar |
| F-C18 | Mengelola BKK | Admin, Humas | Sistem menyediakan antarmuka konfigurasi informasi BKK, lowongan kerja, mitra industri, dan melihat data respons tracer study alumni |
| F-C19 | Mengelola pusat unduhan | Admin, Humas | Sistem menyediakan antarmuka pengelolaan daftar dokumen yang tersedia untuk diunduh oleh publik |
| F-C20 | Mengelola pengguna | Super Admin | Sistem menyediakan antarmuka CRUD akun pengguna pengelola (nama, email, kata sandi, peran) dengan proteksi terhadap penghapusan akun Super Admin terakhir |
| F-C21 | Melihat log audit | Super Admin | Sistem menampilkan daftar catatan aktivitas seluruh pengelola (login, logout, buat, ubah, hapus, publikasi, unggah) beserta informasi waktu, pengguna, IP, dan user agent |
| F-C22 | Mengelola pengaturan umum | Super Admin | Sistem menyediakan antarmuka edit pengaturan identitas sekolah dan konfigurasi umum sistem |

**Tabel 3. Kebutuhan Fungsional Modul CMS Pengelola**


#### 3.5.3 Kebutuhan Nonfungsional

Kebutuhan nonfungsional mendeskripsikan aspek kualitas sistem yang menjadi acuan dalam pengembangan dan pengujian.

| Kode | Aspek | Deskripsi | Indikator |
| :--- | :--- | :--- | :--- |
| NF-01 | Usability | Antarmuka website publik dan CMS mudah dipahami dan dioperasikan oleh pengguna tanpa pelatihan khusus yang ekstensif | Skor rata-rata pada pengujian usability berada pada kategori minimal "Acceptable" berdasarkan SUS (System Usability Scale) |
| NF-02 | Performance | Sistem mampu merespons permintaan pengguna dalam waktu yang wajar | Waktu muat halaman rata-rata kurang dari 3 detik pada koneksi internet standar; waktu respons API rata-rata kurang dari 500 milidetik |
| NF-03 | Responsivitas | Antarmuka website publik dapat ditampilkan dan digunakan dengan baik pada berbagai ukuran layar perangkat | Website dapat diakses pada peramban desktop (resolusi 1366x768 dan lebih besar) dan perangkat bergerak (lebar layar 320px dan lebih besar) tanpa gangguan tata letak yang signifikan |
| NF-04 | Keamanan | Sistem memiliki mekanisme perlindungan terhadap ancaman keamanan aplikasi web yang umum | Kata sandi terenkripsi menggunakan Argon2id; input HTML tersanitasi terhadap XSS; endpoint autentikasi dilindungi dengan rate limiting; sesi menggunakan HttpOnly Cookie; header keamanan HTTP terpasang; berkas gambar diproses ulang untuk mencegah injeksi; aktivitas pengelola tercatat dalam log audit |
| NF-05 | Maintainability | Kode sumber sistem terstruktur dan terdokumentasi sehingga memudahkan proses pemeliharaan dan pengembangan selanjutnya | Arsitektur terpisah antara frontend dan backend; penggunaan TypeScript strict mode; penerapan pola service-layer pada backend; skema basis data terdefinisi secara deklaratif melalui Prisma ORM; pengujian unit tersedia |
| NF-06 | Kompatibilitas | Sistem dapat dioperasikan pada peramban web modern yang umum digunakan | Website dapat diakses menggunakan Google Chrome, Mozilla Firefox, Microsoft Edge, dan Safari versi terbaru tanpa gangguan fungsionalitas |

**Tabel 4. Kebutuhan Nonfungsional Sistem**


### 3.6 Perancangan Sistem

#### 3.6.1 Arsitektur Sistem

Sistem dirancang menggunakan arsitektur tiga lapis (*three-tier architecture*) yang terdiri dari lapisan presentasi (frontend), lapisan logika bisnis (backend API), dan lapisan data (basis data). Komunikasi antara lapisan presentasi dan lapisan logika bisnis dilakukan melalui REST API menggunakan format data JSON.

Komponen arsitektur sistem adalah sebagai berikut:

1. **Frontend (Lapisan Presentasi)**: Dibangun menggunakan React 18 dan TypeScript, di-bundle menggunakan Vite, dan di-style menggunakan Tailwind CSS. Frontend bertanggung jawab untuk merender antarmuka pengguna (website publik dan dashboard CMS), mengelola state aplikasi menggunakan TanStack React Query (server state) dan Zustand (client state), serta melakukan perutean halaman menggunakan React Router DOM. Frontend berkomunikasi dengan backend melalui panggilan HTTP ke endpoint REST API.

2. **Backend (Lapisan Logika Bisnis)**: Dibangun menggunakan Node.js dan Express.js dengan TypeScript. Backend bertanggung jawab untuk memproses permintaan dari frontend, menjalankan logika bisnis melalui 21 modul layanan domain (service layer), melakukan validasi data menggunakan Zod, mengelola autentikasi dan otorisasi melalui middleware, serta mengelola pengunggahan dan pemrosesan media gambar menggunakan Multer dan Sharp.

3. **Basis Data (Lapisan Data)**: Menggunakan MySQL sebagai DBMS dan Prisma ORM sebagai lapisan akses data. Basis data menyimpan seluruh data sistem yang terstruktur ke dalam 23 model entitas.

4. **Penyimpanan Media**: Berkas media gambar yang diunggah melalui CMS disimpan pada direktori lokal server (/uploads/) setelah melalui pemrosesan ulang menggunakan Sharp (konversi ke WebP, pembersihan metadata EXIF, dan pengubahan ukuran).

> **Gambar 2. Diagram Arsitektur Sistem**
>
> *Visualisasikan diagram arsitektur tiga lapis sebagai berikut:*
> - Kotak atas: "Peramban Klien (Pengunjung Publik dan Admin)" dengan panah HTTPS
> - Kotak tengah kiri: "Frontend - React 18 + TypeScript (Vite, Tailwind CSS, React Router, TanStack Query, Zustand)"
> - Panah REST API JSON ke kanan: "Backend - Express.js + TypeScript" dengan sub-blok: "Middleware Pipeline (CORS, Helmet, Rate Limiter, Auth, RBAC, Sanitize, Validate)", "21 Domain Services", "Zod Validators", "Sharp Image Processing"
> - Panah ke bawah dari Backend: "Prisma ORM" menuju "MySQL 8 (23 Model Entitas)" dan "Disk Storage (/uploads/)"


#### 3.6.2 Perancangan Basis Data

Basis data sistem dirancang menggunakan Prisma ORM yang menghasilkan skema MySQL secara deklaratif. Berikut adalah daftar entitas beserta atribut utama dan fungsi masing-masing:

| No | Nama Entitas | Atribut Utama | Fungsi |
| :--- | :--- | :--- | :--- |
| 1 | Role | id, name, displayName, description | Menyimpan data peran pengguna (SUPER_ADMIN, ADMIN_HUMAS, OPERATOR) |
| 2 | Permission | id, action, resource, description | Menyimpan data izin akses berdasarkan aksi dan sumber daya |
| 3 | RolePermission | roleId, permissionId | Tabel relasi many-to-many antara Role dan Permission |
| 4 | User | id, roleId, name, email, passwordHash, avatarUrl, isActive, lastLoginAt | Menyimpan data akun pengguna pengelola CMS |
| 5 | Session | id, userId, token, ipAddress, userAgent, expiresAt | Menyimpan data sesi aktif pengguna yang terautentikasi |
| 6 | AuditLog | id, userId, action, resource, resourceId, details, ipAddress, userAgent | Mencatat jejak audit aktivitas seluruh pengelola |
| 7 | Setting | id, key, value, type, group | Menyimpan pengaturan konfigurasi umum sekolah (key-value store) |
| 8 | Media | id, uploaderId, filename, originalName, path, url, mimeType, sizeBytes, width, height, altText, caption | Menyimpan data metadata berkas media yang diunggah |
| 9 | NewsCategory | id, name, slug, description | Menyimpan data kategori berita |
| 10 | NewsTag | id, name, slug | Menyimpan data tag/label berita |
| 11 | News | id, categoryId, authorId, title, slug, summary, content, thumbnailUrl, status, publishedAt, isFeatured, viewsCount, metaTitle, metaDesc | Menyimpan data artikel berita dengan dukungan alur kerja editorial (DRAFT, REVIEW, PUBLISHED, ARCHIVED) |
| 12 | NewsTagMap | newsId, tagId | Tabel relasi many-to-many antara News dan NewsTag |
| 13 | Announcement | id, title, slug, content, attachment, isUrgent, isActive, publishedAt, expiresAt | Menyimpan data pengumuman resmi sekolah |
| 14 | Event | id, title, slug, description, location, startDate, endDate, status, imageUrl | Menyimpan data agenda/kegiatan sekolah |
| 15 | Program | id, name, slug, tagline, shortDesc, fullDesc, competencies, careerProspects, facilities, accentColor, iconName, imageUrl, orderIndex | Menyimpan data program keahlian sekolah |
| 16 | Teacher | id, programId, name, nip, position, subject, bio, photoUrl, orderIndex, isStaff | Menyimpan data guru dan tenaga kependidikan |
| 17 | Facility | id, name, category, description, location, imageUrl, orderIndex | Menyimpan data fasilitas dan sarana prasarana sekolah |
| 18 | Achievement | id, title, studentName, competition, level, category, year, description, photoUrl, isFeatured | Menyimpan data prestasi siswa |
| 19 | Gallery | id, title, slug, description, category, coverUrl | Menyimpan data album galeri foto |
| 20 | GalleryItem | id, galleryId, mediaId, caption, orderIndex | Menyimpan data item foto dalam album galeri (relasi ke Media) |
| 21 | Page | id, title, slug, content, metaTitle, metaDesc | Menyimpan data halaman statis profil (sejarah, visi-misi, sambutan kepala sekolah, struktur organisasi) |
| 22 | HomepageSection | id, sectionKey, title, subtitle, content, isVisible, orderIndex | Menyimpan data konfigurasi seksi-seksi halaman beranda |
| 23 | ContactMessage | id, name, email, phone, subject, message, isRead, ipAddress | Menyimpan data pesan yang dikirim melalui formulir kontak |

**Tabel 5. Daftar Entitas Basis Data**

Hubungan antar entitas meliputi:
- **One-to-Many**: Role ke User, User ke Session, User ke AuditLog, User ke News, User ke Media, NewsCategory ke News, Program ke Teacher, Gallery ke GalleryItem, Media ke GalleryItem.
- **Many-to-Many**: Role ke Permission (melalui RolePermission), News ke NewsTag (melalui NewsTagMap).

Detail lengkap skema basis data beserta tipe data, constraint, dan indeks ditampilkan dalam Entity Relationship Diagram pada Lampiran 3.


#### 3.6.3 Perancangan Proses Sistem

Proses utama sistem dimodelkan menggunakan use case diagram dan activity diagram. Berikut adalah deskripsi naratif dari beberapa alur proses utama:

**A. Alur Akses Website Publik**

Pengunjung publik mengakses website melalui peramban web tanpa memerlukan autentikasi. Pengunjung dapat menjelajahi halaman beranda, profil sekolah, program keahlian, berita, agenda, pengumuman, prestasi, galeri, direktori guru, fasilitas, serta halaman layanan (PPDB, BKK, unduhan). Pengunjung juga dapat mengirimkan pesan melalui formulir kontak, mengisi formulir konsultasi PPDB, mengisi formulir tracer study BKK, dan menggunakan fitur pencarian global. Setiap permintaan data dari pengunjung diteruskan oleh frontend ke backend melalui endpoint REST API publik (/api/public/).

**B. Alur Login Admin**

Pengelola CMS mengakses halaman login (/admin/login) dan memasukkan kredensial (email dan kata sandi). Backend menerima permintaan, memvalidasi format input menggunakan Zod schema, memverifikasi kredensial terhadap basis data dengan mencocokkan hash kata sandi menggunakan Argon2id, membuat token JWT, menyimpan sesi pada basis data, dan mengirimkan token melalui HttpOnly Cookie. Jika kredensial tidak valid atau batas percobaan login terlampaui, sistem mengembalikan pesan kesalahan. Setiap percobaan login (berhasil maupun gagal) dicatat dalam log audit.

**C. Alur Pengelolaan Berita**

Admin Humas atau Super Admin membuka modul berita pada dashboard CMS. Untuk membuat berita baru, pengelola mengisi formulir yang mencakup judul, kategori, ringkasan, konten (dengan editor HTML), gambar thumbnail, metadata SEO, dan status. Sebelum disimpan ke basis data, konten HTML disanitasi oleh middleware sanitize-html untuk menghapus tag dan atribut berbahaya. Berita disimpan dengan status awal DRAFT. Pengelola dapat mengubah status menjadi REVIEW, PUBLISHED, atau ARCHIVED sesuai alur kerja editorial. Setiap operasi buat, ubah, atau hapus dicatat dalam log audit.

**D. Alur Pengunggahan Media**

Admin Humas atau Super Admin membuka modul pustaka media. Pengelola memilih satu atau lebih berkas gambar (maksimal 10 berkas per unggahan, format JPG/PNG/WebP, ukuran maksimal 5 MB per berkas). Backend menerima berkas melalui Multer ke dalam memori (memory storage), memvalidasi tipe MIME, kemudian memproses setiap berkas menggunakan Sharp: memvalidasi format gambar, mengubah ukuran jika lebar melebihi 1920 piksel, mengonversi ke format WebP dengan kualitas 85%, membersihkan metadata EXIF, dan menyimpan berkas dengan nama UUID acak ke direktori /uploads/. Metadata media (nama berkas, URL, dimensi, ukuran) disimpan ke tabel Media pada basis data. Operasi unggah dicatat dalam log audit.

Diagram use case dan activity diagram untuk seluruh proses utama disajikan pada Lampiran 1 dan Lampiran 2.


#### 3.6.4 Perancangan Hak Akses

Hak akses pengguna dirancang menggunakan model Role-Based Access Control (RBAC) dengan tiga peran pengelola dan satu kategori pengguna publik. Matriks hak akses adalah sebagai berikut:

| Modul / Kemampuan | Super Admin | Admin Humas | Operator | Pengunjung Publik |
| :--- | :---: | :---: | :---: | :---: |
| Membaca konten website publik | Ya | Ya | Ya | Ya |
| Mengirim formulir kontak | Ya | Ya | Ya | Ya |
| Melihat dashboard statistik CMS | Ya | Ya | Ya | Tidak |
| Mengelola berita (buat, ubah, hapus, publikasi) | Ya | Ya | Buat draf | Tidak |
| Mengelola agenda kegiatan | Ya | Ya | Tidak | Tidak |
| Mengelola pengumuman | Ya | Ya | Tidak | Tidak |
| Mengelola prestasi siswa | Ya | Ya | Tidak | Tidak |
| Mengelola program keahlian | Ya | Ya | Tidak | Tidak |
| Mengelola data guru | Ya | Ya | Tidak | Tidak |
| Mengelola fasilitas | Ya | Ya | Tidak | Tidak |
| Mengelola galeri dan album foto | Ya | Ya | Tidak | Tidak |
| Mengunggah media ke pustaka media | Ya | Ya | Ya | Tidak |
| Mengelola halaman statis profil | Ya | Ya | Tidak | Tidak |
| Mengelola banner beranda | Ya | Ya | Tidak | Tidak |
| Membaca dan mengelola kotak masuk pesan | Ya | Ya | Tidak | Tidak |
| Mengelola PPDB | Ya | Ya | Tidak | Tidak |
| Mengelola BKK | Ya | Ya | Tidak | Tidak |
| Mengelola pusat unduhan | Ya | Ya | Tidak | Tidak |
| Manajemen pengguna dan peran | Ya | Tidak | Tidak | Tidak |
| Melihat log audit aktivitas | Ya | Tidak | Tidak | Tidak |
| Mengelola pengaturan identitas sekolah | Ya | Tidak | Tidak | Tidak |

**Tabel 6. Matriks Hak Akses Berdasarkan Peran Pengguna**

Sistem juga menerapkan mekanisme proteksi invarian: Super Admin terakhir dalam sistem tidak dapat dihapus atau dinonaktifkan untuk mencegah terjadinya kondisi lock-out.


#### 3.6.5 Perancangan Antarmuka

Antarmuka sistem dirancang untuk dua kelompok pengguna: pengunjung publik dan pengelola CMS.

**A. Antarmuka Website Publik**

Antarmuka website publik dirancang dengan tata letak editorial modern yang bersih, informatif, dan responsif dengan palet warna institusional vokasi yang harmonis (Forest Green, Emerald, Sand, dan Cream) untuk menjamin kenyamanan visual serta keterbacaan informasi saat diakses melalui perangkat desktop maupun telepon pintar.

Halaman-halaman website publik yang dirancang meliputi:

1. **Halaman Beranda**: Terdiri dari seksi banner hero dengan teks naratif dan tombol aksi, statistik sekolah dinamis, kartu interaktif lima program keahlian, alur storytelling proses pembelajaran vokasi, warta terpopuler, agenda mendatang, galeri kegiatan, prestasi unggulan, dan area call-to-action. Navigasi utama menggunakan bilah navigasi semi-transparan yang responsif dengan menu dropdown terstruktur.
2. **Halaman Profil Sekolah**: Menampilkan konten profil sekolah dalam format tab navigasi (Sejarah, Visi-Misi, Sambutan Kepala Sekolah, Struktur Organisasi). Konten setiap tab bersumber dari halaman statis yang dapat dikelola melalui CMS.
3. **Halaman Program Keahlian**: Halaman daftar menampilkan kartu lima program keahlian dengan ikon, warna aksen, dan deskripsi singkat. Halaman detail menampilkan deskripsi lengkap, kompetensi keahlian, prospek karir, dan fasilitas program.
4. **Halaman Berita**: Menampilkan grid kartu berita dengan gambar thumbnail, judul, ringkasan, kategori, dan tanggal terbit. Dilengkapi filter kategori, pencarian, dan paginasi. Halaman detail berita menampilkan konten lengkap artikel, metadata, jumlah tayangan, dan berita terkait.
5. **Halaman Agenda Kegiatan**: Menampilkan kartu-kartu agenda dengan informasi tanggal, lokasi, dan status kegiatan. Dilengkapi filter berdasarkan bulan dan tahun.
6. **Halaman Pengumuman**: Menampilkan daftar pengumuman aktif dengan penanda edaran penting dan tautan lampiran.
7. **Halaman Prestasi**: Menampilkan kartu prestasi siswa dengan foto, nama, kompetisi, tingkat, dan tahun. Dilengkapi filter berdasarkan tahun, tingkat, dan kategori.
8. **Halaman Direktori Guru**: Menampilkan kartu foto guru beserta nama, jabatan, dan bidang keahlian. Dilengkapi filter berdasarkan program keahlian dan status (guru/tenaga kependidikan).
9. **Halaman Fasilitas**: Menampilkan kartu fasilitas sekolah beserta foto dan deskripsi, dikelompokkan berdasarkan kategori.
10. **Halaman Galeri**: Halaman daftar menampilkan cover album galeri. Halaman detail album menampilkan grid foto dengan fitur lightbox full-screen.
11. **Halaman Kontak**: Menampilkan formulir kontak (nama, email, telepon, subjek, pesan) dan informasi kontak sekolah.
12. **Halaman PPDB**: Menampilkan informasi PPDB (jadwal, persyaratan, alur pendaftaran) dan formulir konsultasi pra-pendaftaran.
13. **Halaman BKK**: Menampilkan informasi Bursa Kerja Khusus (lowongan, mitra industri) dan formulir tracer study alumni.
14. **Halaman Pusat Unduhan**: Menampilkan daftar dokumen yang dapat diunduh, dikelompokkan berdasarkan kategori.
15. **Halaman 404 Not Found**: Menampilkan halaman informasi ketika URL yang diakses tidak ditemukan.

Komponen antarmuka pendukung meliputi: bilah navigasi responsif dengan menu terstruktur (desktop dan mobile), footer informatif, custom toast notification, modal dialog, skeleton shimmer loading, tombol bantuan komunikasi WhatsApp, formulir pencarian global, serta meta tag SEO dinamis per halaman menggunakan React Helmet.

**B. Antarmuka Dashboard CMS**

Antarmuka CMS dirancang sebagai dashboard administratif yang terdiri dari sidebar navigasi dan area konten utama. Navigasi sidebar menyediakan akses ke seluruh modul pengelolaan.

Halaman-halaman CMS yang dirancang meliputi:

1. **Halaman Login Admin**: Formulir login dengan validasi email dan kata sandi.
2. **Dashboard Utama**: Menampilkan kartu statistik ringkasan (jumlah berita, draf, berita terbit, agenda mendatang, prestasi, media, pesan belum dibaca), pintasan aksi cepat, dan widget log aktivitas terbaru.
3. **Pengelolaan Berita**: Halaman daftar berita dengan tabel data (judul, kategori, status, tanggal, aksi). Halaman editor berita dengan formulir lengkap (judul, kategori, ringkasan, editor konten HTML, thumbnail, status, metadata SEO).
4. **Pengelolaan Agenda**: Tabel dan modal form CRUD untuk data agenda kegiatan.
5. **Pengelolaan Pengumuman**: Tabel dan modal form CRUD untuk data pengumuman.
6. **Pengelolaan Prestasi**: Tabel dan modal form CRUD untuk data prestasi siswa.
7. **Pengelolaan Program Keahlian**: Tabel daftar program dengan modal form edit informasi program.
8. **Pengelolaan Data Guru**: Tabel dan modal form CRUD untuk data guru dan tenaga kependidikan.
9. **Pengelolaan Fasilitas**: Tabel dan modal form CRUD untuk data fasilitas sekolah.
10. **Pengelolaan Galeri**: Tabel daftar album dengan modal form CRUD album dan antarmuka pengelolaan foto per album.
11. **Pustaka Media**: Grid galeri media yang telah diunggah dengan fitur multi-upload, pencarian, dan penghapusan.
12. **Editor Halaman Profil**: Antarmuka editor untuk mengelola konten halaman statis.
13. **Editor Beranda**: Antarmuka editor untuk mengelola teks dan konfigurasi seksi beranda.
14. **Kotak Masuk Pesan Kontak**: Tabel daftar pesan dari pengunjung dengan fitur tandai dibaca dan hapus.
15. **Pengelolaan PPDB**: Antarmuka konfigurasi PPDB dan daftar data calon siswa pendaftar.
16. **Pengelolaan BKK**: Antarmuka konfigurasi BKK dan daftar respons tracer study.
17. **Pengelolaan Unduhan**: Antarmuka pengelolaan daftar dokumen unduhan publik.
18. **Manajemen Pengguna** (Super Admin): Tabel dan modal form CRUD untuk akun pengguna pengelola.
19. **Log Audit** (Super Admin): Tabel catatan aktivitas seluruh pengelola.
20. **Pengaturan Umum** (Super Admin): Formulir pengaturan identitas dan konfigurasi sekolah.

Rancangan visual antarmuka disajikan pada Lampiran 4 dan Lampiran 5.


### 3.7 Rencana Implementasi Sistem

#### 3.7.1 Implementasi Website Profil

Website profil publik akan diimplementasikan menggunakan React 18 dan TypeScript sebagai framework utama, Vite sebagai bundler pengembangan, dan Tailwind CSS sebagai framework CSS. Perutean halaman menggunakan React Router DOM dengan konfigurasi rute terpisah untuk halaman publik dan halaman admin.

Pengelolaan data dari server menggunakan TanStack React Query yang menyediakan mekanisme caching, sinkronisasi otomatis, dan penanganan status loading/error. Pengelolaan state lokal klien menggunakan Zustand untuk komponen yang memerlukan state bersama lintas komponen, seperti notifikasi toast dan status autentikasi admin.

Setiap halaman publik dilengkapi dengan meta tag SEO dinamis menggunakan React Helmet Async yang mengatur judul halaman, meta description, dan Open Graph tags berdasarkan konten yang ditampilkan. Desain antarmuka menerapkan tata letak visual yang ergonomis dan elegan, memadukan dua font utama yang konsisten yaitu DM Serif Display dan Plus Jakarta Sans dari Google Fonts, palet warna hijau institusi yang seimbang, serta ikon visual dari pustaka Lucide React.

#### 3.7.2 Implementasi Content Management System

CMS akan diimplementasikan sebagai bagian terintegrasi dari aplikasi React yang sama, dengan rute terpisah pada prefix /admin/. Backend CMS merupakan bagian dari REST API yang sama dengan API publik, namun memerlukan autentikasi (middleware authenticate) dan otorisasi (middleware RBAC) untuk setiap operasi.

Backend disusun menggunakan arsitektur berlapis: rute (routes) menerima permintaan HTTP, meneruskannya melalui pipeline middleware (autentikasi, RBAC, validasi Zod, sanitasi), kemudian memanggil layanan domain (service) yang berisi logika bisnis, dan layanan domain mengakses basis data melalui Prisma ORM. Terdapat 21 modul layanan domain yang masing-masing menangani satu domain fungsional.

Setiap operasi perubahan data (buat, ubah, hapus, publikasi) pada CMS secara otomatis mencatat jejak audit ke tabel AuditLog, yang mencakup identitas pengguna, jenis tindakan, modul yang dimodifikasi, alamat IP, dan user agent peramban.

#### 3.7.3 Implementasi Autentikasi dan Otorisasi

Autentikasi akan diimplementasikan menggunakan JSON Web Token (JWT) yang dihasilkan oleh pustaka jsonwebtoken pada sisi backend. Token disimpan pada HttpOnly Cookie yang dikirimkan oleh server sebagai respons login. Middleware autentikasi (auth.ts) pada backend memvalidasi token dari cookie atau header Authorization Bearer pada setiap permintaan ke endpoint admin.

Kata sandi pengguna disimpan dalam bentuk hash menggunakan Argon2id melalui pustaka argon2. Sistem juga menyediakan mekanisme fallback verifikasi berbasis bcrypt untuk fleksibilitas migrasi. Proses login dilindungi oleh rate limiter khusus yang membatasi maksimal 5 percobaan per 15 menit per alamat IP.

Otorisasi menggunakan model RBAC yang diimplementasikan melalui middleware rbac.ts. Middleware ini memeriksa peran pengguna yang terautentikasi terhadap daftar peran yang diizinkan untuk mengakses endpoint tertentu. Tiga preset guard yang telah didefinisikan adalah: requireSuperAdmin (hanya Super Admin), requireAdminOrHumas (Super Admin dan Admin Humas), serta requireStaff (Super Admin, Admin Humas, dan Operator).

#### 3.7.4 Implementasi Pengelolaan Media

Pengelolaan media akan diimplementasikan menggunakan Multer sebagai middleware penanganan berkas unggahan dan Sharp sebagai pustaka pemrosesan gambar. Alur implementasi pengelolaan media adalah sebagai berikut:

1. Frontend mengirimkan berkas gambar ke endpoint /api/admin/media/upload melalui multipart/form-data.
2. Middleware Multer menerima berkas ke dalam memori (memory storage) dengan validasi tipe MIME (hanya image/jpeg, image/png, image/webp) dan batas ukuran 5 MB per berkas, maksimal 10 berkas per permintaan.
3. Setiap berkas diproses oleh Sharp: metadata format gambar divalidasi, dimensi diubah jika lebar melebihi 1920 piksel (dengan mempertahankan rasio aspek), dikonversi ke format WebP dengan kualitas 85%, dan metadata EXIF dihapus.
4. Berkas hasil pemrosesan disimpan ke direktori /uploads/ dengan nama UUID acak kriptografis (16 byte random hex) untuk mencegah serangan path traversal.
5. Metadata berkas (nama, URL, dimensi, ukuran, tipe MIME) disimpan ke tabel Media pada basis data.

Pendekatan pemrosesan ulang berkas ini memastikan bahwa berkas yang disimpan di server merupakan gambar yang valid dan terbebas dari potensi kode berbahaya yang disamarkan sebagai berkas gambar.


### 3.8 Rencana Pengujian Sistem

#### 3.8.1 Pengujian Fungsional

Pengujian fungsional dilakukan menggunakan metode black-box testing untuk memverifikasi bahwa seluruh kebutuhan fungsional yang telah ditetapkan dapat dipenuhi oleh sistem.

| No | Objek Pengujian | Parameter Pengujian | Kriteria Keberhasilan |
| :--- | :--- | :--- | :--- |
| 1 | Halaman beranda publik | Seluruh seksi beranda termuat dan menampilkan data dinamis dari basis data | Halaman beranda menampilkan data sesuai konten yang dikelola melalui CMS |
| 2 | Halaman profil, program, berita, agenda, pengumuman, prestasi, guru, fasilitas, galeri, PPDB, BKK, unduhan | Setiap halaman menampilkan data yang benar, paginasi berfungsi, filter dan pencarian berfungsi | Data yang ditampilkan sesuai dengan data pada basis data, filter dan pencarian menghasilkan hasil yang relevan |
| 3 | Formulir kontak, konsultasi PPDB, tracer study | Formulir menerima input valid, menolak input tidak valid, data tersimpan di basis data | Data tersimpan dengan benar, validasi berfungsi, pesan kesalahan ditampilkan pada input tidak valid |
| 4 | Login dan logout CMS | Kredensial valid berhasil login, kredensial tidak valid ditolak, logout menghapus sesi | Sesi tercipta pada login berhasil, pesan kesalahan pada login gagal, cookie terhapus pada logout |
| 5 | CRUD berita, agenda, pengumuman, prestasi, program, guru, fasilitas, galeri, halaman, beranda | Operasi buat, baca, ubah, hapus untuk setiap modul | Data tersimpan, terperbarui, dan terhapus sesuai operasi yang dilakukan, log audit tercatat |
| 6 | Unggah media | Berkas valid terunggah, berkas tidak valid ditolak, berkas yang melebihi ukuran ditolak | Berkas terkonversi ke WebP, metadata tersimpan, berkas invalid/oversized menghasilkan pesan kesalahan |
| 7 | Manajemen pengguna (Super Admin) | CRUD akun pengguna, proteksi Super Admin terakhir | Akun terkelola dengan benar, penghapusan Super Admin terakhir ditolak |

**Tabel 7. Rancangan Pengujian Fungsional**

Pengujian unit otomatis menggunakan Vitest mencakup pengujian terhadap fungsi hashing kata sandi, pembuatan dan verifikasi token JWT, pembuatan slug URL, validasi skema Zod, dan sanitasi HTML anti-XSS.

#### 3.8.2 Pengujian Keamanan

Pengujian keamanan dilakukan untuk memverifikasi bahwa mekanisme perlindungan yang diimplementasikan berfungsi sesuai rancangan.

| No | Objek Pengujian | Skenario Pengujian | Kriteria Keberhasilan |
| :--- | :--- | :--- | :--- |
| 1 | Sanitasi HTML (Anti-XSS) | Memasukkan konten berita atau halaman yang mengandung tag script, event handler (onerror, onload), dan skema link berbahaya (javascript:, data:) | Tag dan atribut berbahaya dihapus oleh sanitasi server-side; konten yang aman dipertahankan |
| 2 | Rate limiting login | Melakukan percobaan login gagal melebihi batas yang ditetapkan (5 kali per 15 menit) | Permintaan login keenam ditolak dengan kode status HTTP 429 |
| 3 | Rate limiting kontak | Mengirimkan pesan kontak melebihi batas yang ditetapkan (5 pesan per 30 menit per IP) | Pengiriman pesan keenam ditolak dengan kode status HTTP 429 |
| 4 | Akses tanpa autentikasi | Mengakses endpoint admin tanpa token autentikasi | Permintaan ditolak dengan kode status HTTP 401 |
| 5 | Akses tanpa otorisasi | Mengakses endpoint Super Admin menggunakan akun dengan peran Admin Humas atau Operator | Permintaan ditolak dengan kode status HTTP 403 |
| 6 | Unggah berkas berbahaya | Mengunggah berkas dengan tipe MIME yang tidak diizinkan atau berkas yang disamarkan sebagai gambar | Berkas ditolak; berkas yang lolos validasi MIME diproses ulang oleh Sharp sehingga kode berbahaya pada metadata atau payload tidak tersimpan |
| 7 | Proteksi Super Admin terakhir | Mencoba menghapus atau menonaktifkan satu-satunya akun Super Admin yang tersisa | Operasi ditolak oleh sistem |

**Tabel 8. Rancangan Pengujian Keamanan**


#### 3.8.3 Pengujian Usability

Pengujian usability dilakukan untuk mengukur kemudahan penggunaan antarmuka sistem dari perspektif pengguna akhir. Pengujian menggunakan metode kuesioner System Usability Scale (SUS) yang dikembangkan oleh Brooke (1996).

| Aspek | Metode | Responden | Kriteria Keberhasilan |
| :--- | :--- | :--- | :--- |
| Kemudahan navigasi website publik | Kuesioner SUS | Sampel calon peserta didik, orang tua, dan masyarakat umum | Skor SUS rata-rata berada pada kategori minimal "Acceptable" (skor 68 ke atas) |
| Kemudahan pengoperasian CMS | Kuesioner SUS | Staf sekolah yang akan mengoperasikan CMS | Skor SUS rata-rata berada pada kategori minimal "Acceptable" (skor 68 ke atas) |

**Tabel 9. Rancangan Pengujian Usability**


#### 3.8.4 Pengujian Performa

Pengujian performa dilakukan untuk mengukur kecepatan respons sistem dalam memproses permintaan pengguna. Pengujian dilakukan menggunakan alat bantu Google Lighthouse dan/atau pengukuran waktu respons API.

Aspek yang diukur meliputi:
- Waktu muat halaman (page load time) pada peramban.
- Waktu respons endpoint API (response time).
- Skor performa Lighthouse (Performance score) untuk halaman publik.

Kriteria keberhasilan: waktu muat halaman rata-rata kurang dari 3 detik dan waktu respons API rata-rata kurang dari 500 milidetik pada lingkungan pengujian dengan koneksi internet standar.


### 3.9 Jadwal Pelaksanaan

Jadwal pelaksanaan kegiatan penelitian dan pengembangan sistem direncanakan sebagai berikut:

| No | Kegiatan | Bulan 1 | Bulan 2 | Bulan 3 | Bulan 4 | Bulan 5 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| 1 | Penyusunan proposal | X | | | | |
| 2 | Pengumpulan data (observasi, wawancara, dokumentasi) | X | X | | | |
| 3 | Analisis kebutuhan sistem | | X | | | |
| 4 | Perancangan sistem (arsitektur, ERD, UI) | | X | X | | |
| 5 | Implementasi basis data | | | X | | |
| 6 | Implementasi backend REST API | | | X | X | |
| 7 | Implementasi frontend website publik | | | X | X | |
| 8 | Implementasi CMS | | | | X | |
| 9 | Implementasi keamanan dan autentikasi | | | | X | |
| 10 | Pengujian sistem | | | | X | X |
| 11 | Perbaikan dan penyempurnaan | | | | | X |
| 12 | Penyusunan laporan tugas akhir | | | | X | X |

**Tabel 10. Jadwal Pelaksanaan Kegiatan**

Catatan: Jadwal di atas merupakan estimasi awal. Penyesuaian jadwal dapat dilakukan berdasarkan arahan dosen pembimbing dan kondisi pelaksanaan di lapangan.


### 3.10 Biaya

Estimasi rencana anggaran biaya untuk pelaksanaan penelitian dan pengembangan sistem adalah sebagai berikut:

| No | Komponen Biaya | Satuan | Volume | Harga Satuan (Rp) | Total (Rp) |
| :--- | :--- | :--- | :--- | ---: | ---: |
| **A** | **Perangkat dan Perangkat Lunak** | | | | |
| 1 | Laptop pengembangan | Unit | 1 | (tersedia) | 0 |
| 2 | Perangkat lunak development (VS Code, Git, Node.js, MySQL Community) | Paket | 1 | Open source | 0 |
| **B** | **Hosting dan Domain** | | | | |
| 3 | Sewa Virtual Private Server (VPS) (estimasi 12 bulan) | Tahun | 1 | 600.000 | 600.000 |
| 4 | Sewa nama domain .sch.id (estimasi 12 bulan) | Tahun | 1 | 50.000 | 50.000 |
| **C** | **Koneksi Internet** | | | | |
| 5 | Biaya internet selama masa pengembangan (estimasi 5 bulan) | Bulan | 5 | 200.000 | 1.000.000 |
| **D** | **Dokumentasi dan Administrasi** | | | | |
| 6 | Pencetakan proposal dan laporan tugas akhir | Eksemplar | 5 | 100.000 | 500.000 |
| 7 | Penjilidan dan penggandaan | Paket | 1 | 150.000 | 150.000 |
| **E** | **Operasional Penelitian** | | | | |
| 8 | Transportasi ke lokasi penelitian (estimasi) | Kali | 6 | 150.000 | 900.000 |
| 9 | Konsumsi selama penelitian lapangan | Paket | 1 | 200.000 | 200.000 |
| | **Total Estimasi** | | | | **3.400.000** |

**Tabel 11. Estimasi Rencana Anggaran Biaya**

Catatan: Seluruh angka di atas merupakan estimasi. Biaya aktual dapat bervariasi tergantung pada penyedia layanan dan kondisi pada saat pelaksanaan. Perangkat keras (laptop) diasumsikan telah tersedia.

---

## DAFTAR PUSTAKA

Barker, D. (2016). *Web Content Management: Systems, Features, and Best Practices*. Sebastopol: O'Reilly Media.

Boiko, B. (2005). *Content Management Bible*. 2nd Edition. Indianapolis: Wiley Publishing.

Brooke, J. (1996). SUS: A "Quick and Dirty" Usability Scale. Dalam P.W. Jordan, B. Thomas, I.L. McClelland, dan B. Weerdmeester (Eds.), *Usability Evaluation in Industry* (hal. 189-194). London: Taylor dan Francis.

Connolly, T. dan Begg, C. (2015). *Database Systems: A Practical Approach to Design, Implementation, and Management*. 6th Edition. Boston: Pearson Education.

Direktorat Jenderal Pendidikan Vokasi (2021). *Panduan Pengelolaan Sistem Informasi Pendidikan SMK*. Jakarta: Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi.

Ferraiolo, D.F., Kuhn, D.R., dan Chandramouli, R. (2003). *Role-Based Access Control*. Boston: Artech House.

Fielding, R.T. (2000). *Architectural Styles and the Design of Network-based Software Architectures*. Disertasi Doktoral. University of California, Irvine.

Jones, M., Bradley, J., dan Sakimura, N. (2015). *JSON Web Token (JWT)*. RFC 7519. Internet Engineering Task Force (IETF). Tersedia di: https://tools.ietf.org/html/rfc7519 [Diakses pada September 2026].

Kemendikbudristek (2024). *Data Pokok Pendidikan*. Jakarta: Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. Tersedia di: https://dapo.kemdikbud.go.id [Diakses pada September 2026].

Laudon, K.C. dan Laudon, J.P. (2020). *Management Information Systems: Managing the Digital Firm*. 16th Edition. New York: Pearson.

Marcotte, E. (2011). *Responsive Web Design*. New York: A Book Apart.

Nielsen, J. (2013). *Usability Engineering*. Cambridge: Morgan Kaufmann.

Object Management Group (2017). *Unified Modeling Language (UML) Specification*. Version 2.5.1. Tersedia di: https://www.omg.org/spec/UML/ [Diakses pada September 2026].

O'Brien, J.A. dan Marakas, G.M. (2017). *Management Information Systems*. 11th Edition. New York: McGraw-Hill Education.

Oracle Corporation (2024). *MySQL 8.0 Reference Manual*. Tersedia di: https://dev.mysql.com/doc/refman/8.0/en/ [Diakses pada September 2026].

OWASP (2021). *OWASP Top Ten 2021*. Open Worldwide Application Security Project. Tersedia di: https://owasp.org/www-project-top-ten/ [Diakses pada September 2026].

Pressman, R.S. dan Maxim, B.R. (2020). *Software Engineering: A Practitioner's Approach*. 9th Edition. New York: McGraw-Hill Education.

Prisma (2024). *Prisma Documentation*. Tersedia di: https://www.prisma.io/docs [Diakses pada September 2026].

Richardson, L. dan Ruby, S. (2013). *RESTful Web APIs: Services for a Changing World*. Sebastopol: O'Reilly Media.

Sommerville, I. (2016). *Software Engineering*. 10th Edition. Boston: Pearson Education.

Stallings, W. (2017). *Cryptography and Network Security: Principles and Practice*. 7th Edition. Boston: Pearson.

Turban, E., Pollard, C., dan Wood, G. (2018). *Information Technology for Management: On-Demand Strategies for Performance, Growth, and Sustainability*. 11th Edition. Hoboken: Wiley.

---

## LAMPIRAN

### Lampiran 1. Diagram Use Case Lengkap

Diagram use case memodelkan interaksi fungsional antara aktor dan sistem, dibagi menjadi dua subsistem utama: Modul Website Publik dan Modul Content Management System (CMS).

#### 1.1 Use Case Modul Website Publik

Aktor: **Pengunjung Publik** (Calon Siswa, Orang Tua, DUDI, Alumni, Masyarakat Umum)

```mermaid
graph LR
    User((Pengunjung Publik))

    subgraph "Modul Website Publik"
        UC01[F-P01: Melihat Beranda & Hero Section]
        UC02[F-P02: Membaca Profil Sekolah Sejarah/Visi-Misi]
        UC03[F-P03: Menjelajahi 5 Program Keahlian]
        UC04[F-P04: Membaca Warta Berita & Artikel]
        UC05[F-P05: Melihat Kalender Agenda Sekolah]
        UC06[F-P06: Membaca Pengumuman Resmi]
        UC07[F-P07: Melihat Daftar Prestasi Siswa]
        UC08[F-P08: Melihat Direktori Guru & Staf]
        UC09[F-P09: Melihat Fasilitas Sekolah]
        UC10[F-P10: Melihat Galeri & Lightbox Foto]
        UC11[F-P11: Mengirim Pesan Kontak]
        UC12[F-P12: Mengakses Informasi & Konsultasi PPDB]
        UC13[F-P13: Mengakses Info BKK & Tracer Study]
        UC14[F-P14: Mengunduh Dokumen Publik]
        UC15[F-P15: Melakukan Pencarian Global]
    end

    User --> UC01
    User --> UC02
    User --> UC03
    User --> UC04
    User --> UC05
    User --> UC06
    User --> UC07
    User --> UC08
    User --> UC09
    User --> UC10
    User --> UC11
    User --> UC12
    User --> UC13
    User --> UC14
    User --> UC15
```

#### 1.2 Use Case Modul Content Management System (CMS)

Aktor: **Super Admin**, **Admin Humas**, **Operator Konten**

```mermaid
graph LR
    SuperAdmin((Super Admin))
    AdminHumas((Admin Humas))
    Operator((Operator Konten))

    subgraph "Modul CMS Terintegrasi"
        UC_Auth[F-C01: Login & Autentikasi JWT]
        UC_Dash[F-C04: Melihat Dashboard KPI & Statistik]
        UC_News[F-C05: Mengelola Berita & Alur Editorial]
        UC_Event[F-C06: Mengelola Agenda Kegiatan]
        UC_Announce[F-C07: Mengelola Pengumuman]
        UC_Achieve[F-C08: Mengelola Prestasi Siswa]
        UC_Prog[F-C09: Mengelola Data Program Keahlian]
        UC_Teach[F-C10: Mengelola Data Guru & Staf]
        UC_Facil[F-C11: Mengelola Fasilitas Sekolah]
        UC_Gal[F-C12: Mengelola Album Galeri]
        UC_Med[F-C13: Mengunggah & Kelola Pustaka Media WebP]
        UC_Page[F-C14: Mengelola Halaman Statis Profil]
        UC_Home[F-C15: Mengelola Banner & Seksi Beranda]
        UC_Inbox[F-C16: Membaca & Merespons Kotak Masuk]
        UC_PPDB[F-C17: Mengelola Data PPDB]
        UC_BKK[F-C18: Mengelola Data BKK & Tracer Study]
        UC_Down[F-C19: Mengelola Pusat Unduhan]
        UC_User[F-C20: Manajemen Akun Pengguna RBAC]
        UC_Audit[F-C21: Memantau Log Audit Aktivitas]
        UC_Set[F-C22: Pengaturan Identitas & Konfigurasi Sekolah]
    end

    Operator --> UC_Auth
    Operator --> UC_Dash
    Operator -->|Draf saja| UC_News
    Operator --> UC_Med

    AdminHumas --> UC_Auth
    AdminHumas --> UC_Dash
    AdminHumas --> UC_News
    AdminHumas --> UC_Event
    AdminHumas --> UC_Announce
    AdminHumas --> UC_Achieve
    AdminHumas --> UC_Prog
    AdminHumas --> UC_Teach
    AdminHumas --> UC_Facil
    AdminHumas --> UC_Gal
    AdminHumas --> UC_Med
    AdminHumas --> UC_Page
    AdminHumas --> UC_Home
    AdminHumas --> UC_Inbox
    AdminHumas --> UC_PPDB
    AdminHumas --> UC_BKK
    AdminHumas --> UC_Down

    SuperAdmin --> UC_Auth
    SuperAdmin --> UC_Dash
    SuperAdmin --> UC_News
    SuperAdmin --> UC_Event
    SuperAdmin --> UC_Announce
    SuperAdmin --> UC_Achieve
    SuperAdmin --> UC_Prog
    SuperAdmin --> UC_Teach
    SuperAdmin --> UC_Facil
    SuperAdmin --> UC_Gal
    SuperAdmin --> UC_Med
    SuperAdmin --> UC_Page
    SuperAdmin --> UC_Home
    SuperAdmin --> UC_Inbox
    SuperAdmin --> UC_PPDB
    SuperAdmin --> UC_BKK
    SuperAdmin --> UC_Down
    SuperAdmin --> UC_User
    SuperAdmin --> UC_Audit
    SuperAdmin --> UC_Set
```

---

### Lampiran 2. Diagram Aktivitas (Activity Diagram)

#### 2.1 Alur Autentikasi Pengelola (Login Admin)

```mermaid
flowchart TD
    Start([Mulai]) --> InputCred[Pengelola Memasukkan Email & Kata Sandi di /admin/login]
    InputCred --> CheckRateLimit{Percobaan Login < 5 kali / 15 menit?}
    CheckRateLimit -- Tidak --> RejectRate[Kembalikan HTTP 429: Terlalu Banyak Percobaan]
    RejectRate --> EndFail([Selesai Gagal])
    
    CheckRateLimit -- Ya --> ValZod{Validasi Skema Zod Email & Sandi?}
    ValZod -- Tidak Valid --> RejectInput[Tampilkan Pesan Validasi Error]
    RejectInput --> EndFail
    
    ValZod -- Valid --> QueryUser[Kueri Data Pengguna Berdasarkan Email di MySQL]
    QueryUser --> UserExist{Pengguna Ditemukan & Status Aktif?}
    UserExist -- Tidak --> LogFail1[Catat Kegagalan di Audit Log] --> RejectAuth[Kembalikan Pesan: Kredensial Tidak Valid]
    RejectAuth --> EndFail
    
    UserExist -- Ya --> VerifyArgon[Verifikasi Hash Kata Sandi dengan Argon2id / Bcrypt Fallback]
    VerifyArgon --> PassValid{Kata Sandi Cocok?}
    PassValid -- Tidak --> LogFail2[Catat Kegagalan di Audit Log] --> RejectAuth
    
    PassValid -- Ya --> GenJWT[Terbitkan JWT Berisi userId, role, permissions]
    GenJWT --> CreateSession[Simpan Record Sesi Aktif di Basis Data]
    CreateSession --> SetCookie[Kirim Token via HttpOnly & Secure Cookie]
    SetCookie --> LogSuccess[Catat Audit Log Aktivitas Login Berhasil]
    LogSuccess --> RedirectDash[Arahkan Pengguna ke Dashboard CMS]
    RedirectDash --> EndSuccess([Selesai Sukses])
```

#### 2.2 Alur Pengelolaan Berita (Alur Kerja Editorial)

```mermaid
flowchart TD
    Start([Mulai]) --> OpenForm[Pengelola Membuka Form Editor Berita]
    OpenForm --> FillData[Mengisi Judul, Ringkasan, Kategori, Konten WYSIWYG, Thumbnail, SEO]
    FillData --> SubmitAction{Pilihan Aksi Pengelola}
    
    SubmitAction -- Simpan Draf --> SetDraft[Set Status = DRAFT]
    SubmitAction -- Ajukan Review --> SetReview[Set Status = REVIEW]
    SubmitAction -- Terbitkan --> CheckRole{Apakah Peran Super Admin / Humas?}
    
    CheckRole -- Ya --> SetPublish[Set Status = PUBLISHED & publishedAt = Sekarang]
    CheckRole -- Tidak (Operator) --> ForceReview[Status Otomatis Dialihkan ke REVIEW]
    
    SetDraft --> SanitizeServer[Sanitasi Konten HTML di Sisi Server via sanitize-html]
    SetReview --> SanitizeServer
    SetPublish --> SanitizeServer
    ForceReview --> SanitizeServer
    
    SanitizeServer --> GenSlug[Generate URL Slug Unik dari Judul]
    GenSlug --> SaveDB[Simpan Data Berita & Relasi Tag ke MySQL via Prisma]
    SaveDB --> AuditNews[Tulis Catatan Aktivitas ke Audit Log]
    AuditNews --> ToastNotify[Tampilkan Custom Toast Notification Sukses]
    ToastNotify --> End([Selesai])
```

#### 2.3 Alur Pengunggahan & Pemrosesan Berkas Media

```mermaid
flowchart TD
    Start([Mulai]) --> SelectFiles[Pengelola Memilih Berkas Citra Maksimal 10 Berkas]
    SelectFiles --> MulterMem[Middleware Multer Menyimpan Berkas ke Memory Buffer]
    MulterMem --> CheckMime{MIME Type image/jpeg, image/png, atau image/webp?}
    
    CheckMime -- Tidak --> RejectMime[Tolak Berkas: Format Tidak Didukung]
    RejectMime --> EndFail([Selesai Gagal])
    
    CheckMime -- Ya --> CheckSize{Ukuran Berkas <= 5 MB?}
    CheckSize -- Tidak --> RejectSize[Tolak Berkas: Melebihi Batas Ukuran]
    RejectSize --> EndFail
    
    CheckSize -- Ya --> SharpProc[Sharp Membaca Buffer Citra]
    SharpProc --> StripExif[Hapus Metadata EXIF untuk Privasi & Keamanan]
    StripExif --> ResizeCheck{Lebar Citra > 1920px?}
    ResizeCheck -- Ya --> ResizeDown[Ubah Ukuran ke Lebar 1920px Proporsional]
    ResizeCheck -- Tidak --> KeepDim[Pertahankan Dimensi Asli]
    
    ResizeDown --> ConvertWebp[Konversi ke Format WebP Kualitas 85%]
    KeepDim --> ConvertWebp
    
    ConvertWebp --> GenUUID[Generate Nama Berkas Unik UUID Kriptografis]
    GenUUID --> SaveDisk[Tulis Berkas WebP ke Direktori /uploads/]
    SaveDisk --> SaveMediaDB[Simpan Metadata ke Tabel Media filename, url, width, height, size]
    SaveMediaDB --> LogMedia[Catat Jejak Audit Unggah Media]
    LogMedia --> ReturnJSON[Kembalikan Data Media Baru ke Frontend]
    ReturnJSON --> EndSuccess([Selesai Sukses])
```

---

### Lampiran 3. Entity Relationship Diagram (ERD)

Sistem mengimplementasikan 23 model entitas relasional pada basis data MySQL melalui Prisma ORM dengan relasi kunci sebagai berikut:

```mermaid
erDiagram
    ROLE ||--o{ ROLE_PERMISSION : has
    PERMISSION ||--o{ ROLE_PERMISSION : mapped_to
    ROLE ||--o{ USER : assigned_to
    USER ||--o{ SESSION : owns
    USER ||--o{ AUDIT_LOG : generates
    USER ||--o{ MEDIA : uploads
    USER ||--o{ NEWS : writes

    NEWS_CATEGORY ||--o{ NEWS : categorizes
    NEWS ||--o{ NEWS_TAG_MAP : tagged_with
    NEWS_TAG ||--o{ NEWS_TAG_MAP : belongs_to

    PROGRAM ||--o{ TEACHER : has_instructors
    GALLERY ||--o{ GALLERY_ITEM : contains
    MEDIA ||--o{ GALLERY_ITEM : used_in

    ROLE {
        string id PK
        string name UK
        string displayName
        string description
        datetime createdAt
        datetime updatedAt
    }

    PERMISSION {
        string id PK
        string action
        string resource
        string description
    }

    ROLE_PERMISSION {
        string roleId PK,FK
        string permissionId PK,FK
    }

    USER {
        string id PK
        string roleId FK
        string name
        string email UK
        string passwordHash
        string avatarUrl
        boolean isActive
        datetime lastLoginAt
        datetime createdAt
        datetime updatedAt
    }

    SESSION {
        string id PK
        string userId FK
        string token UK
        string ipAddress
        string userAgent
        datetime expiresAt
        datetime createdAt
    }

    AUDIT_LOG {
        string id PK
        string userId FK
        string action
        string resource
        string resourceId
        json details
        string ipAddress
        string userAgent
        datetime createdAt
    }

    SETTING {
        string id PK
        string key UK
        text value
        string type
        string group
        datetime updatedAt
    }

    MEDIA {
        string id PK
        string uploaderId FK
        string filename UK
        string originalName
        string path
        string url
        string mimeType
        int sizeBytes
        int width
        int height
        string altText
        string caption
        datetime createdAt
    }

    NEWS_CATEGORY {
        string id PK
        string name
        string slug UK
        string description
        datetime createdAt
    }

    NEWS_TAG {
        string id PK
        string name
        string slug UK
        datetime createdAt
    }

    NEWS {
        string id PK
        string categoryId FK
        string authorId FK
        string title
        string slug UK
        text summary
        longtext content
        string thumbnailUrl
        string status
        datetime publishedAt
        boolean isFeatured
        int viewsCount
        string metaTitle
        string metaDesc
        datetime createdAt
        datetime updatedAt
    }

    NEWS_TAG_MAP {
        string newsId PK,FK
        string tagId PK,FK
    }

    ANNOUNCEMENT {
        string id PK
        string title
        string slug UK
        longtext content
        string attachment
        boolean isUrgent
        boolean isActive
        datetime publishedAt
        datetime expiresAt
        datetime createdAt
    }

    EVENT {
        string id PK
        string title
        string slug UK
        text description
        string location
        datetime startDate
        datetime endDate
        string status
        string imageUrl
        datetime createdAt
    }

    PROGRAM {
        string id PK
        string name
        string slug UK
        string tagline
        text shortDesc
        longtext fullDesc
        json competencies
        json careerProspects
        json facilities
        string accentColor
        string iconName
        string imageUrl
        int orderIndex
        datetime updatedAt
    }

    TEACHER {
        string id PK
        string programId FK
        string name
        string nip
        string position
        string subject
        text bio
        string photoUrl
        int orderIndex
        boolean isStaff
    }

    FACILITY {
        string id PK
        string name
        string category
        text description
        string location
        string imageUrl
        int orderIndex
    }

    ACHIEVEMENT {
        string id PK
        string title
        string studentName
        string competition
        string level
        string category
        int year
        text description
        string photoUrl
        boolean isFeatured
    }

    GALLERY {
        string id PK
        string title
        string slug UK
        text description
        string category
        string coverUrl
        datetime createdAt
    }

    GALLERY_ITEM {
        string id PK
        string galleryId FK
        string mediaId FK
        string caption
        int orderIndex
    }

    PAGE {
        string id PK
        string title
        string slug UK
        longtext content
        string metaTitle
        string metaDesc
        datetime updatedAt
    }

    HOMEPAGE_SECTION {
        string id PK
        string sectionKey UK
        string title
        string subtitle
        json content
        boolean isVisible
        int orderIndex
    }

    CONTACT_MESSAGE {
        string id PK
        string name
        string email
        string phone
        string subject
        text message
        boolean isRead
        string ipAddress
        datetime createdAt
    }
```

---

### Lampiran 4. Rancangan Antarmuka Halaman Publik

Perancangan tata letak antarmuka website publik mengacu pada prinsip tata letak modern yang bersih, proporsional, dan responsif, didukung perpaduan dua tipografi terstruktur (DM Serif Display & Plus Jakarta Sans) serta palet warna hijau institusi (*Forest Green* & *Emerald*).

#### 4.1 Struktur Tata Letak Halaman Beranda (Homepage Layout)

```text
+-----------------------------------------------------------------------------------+
|  [Logo] SMKN 1 PAKUAN RATU      Beranda | Profil v | Jurusan v | Warta | Kontak   |  (Bilah Navigasi / Navbar Responsif)
+-----------------------------------------------------------------------------------+
|                                                                                   |
|  [Hero Section]                                                                   |
|  "Membentuk Generasi Terampil, Mandiri, dan Berkarakter Vokasi Unggul"            |
|  [Tombol: Jelajahi Jurusan]   [Tombol: Informasi PPDB]                            |
|                                                                                   |
+-----------------------------------------------------------------------------------+
|  [KPI Bar Statistik Sekolah]                                                      |
|   5 Jurusan Kejuruan  |  750+ Siswa Aktif  |  48 Pendidik & Staf  |  98% Keterserapan |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|  [5 Program Keahlian Unggulan (Interactive Bento Grid)]                           |
|  +--------------------+ +--------------------+ +--------------------+             |
|  | Agribisnis Tanaman | | Agribisnis Ternak  | | Bisnis Digital     |             |
|  | (Pertanian Modern) | | (Peternakan Maju)  | | (Pemasaran Online) |             |
|  +--------------------+ +--------------------+ +--------------------+             |
|  +---------------------------------+ +---------------------------------+          |
|  | Desain Komunikasi Visual (DKV)  | | Teknik & Bisnis Motor (TBSM)    |          |
|  +---------------------------------+ +---------------------------------+          |
|                                                                                   |
+-----------------------------------------------------------------------------------+
|  [Jalur Bercerita Vokasi: "Dari Kelas Praktik Menuju Dunia Kerja"]                 |
|  1. Teori & Fondasi   ==>   2. Laboratorium Praktikum   ==>   3. Magang Industri  |
+-----------------------------------------------------------------------------------+
|  [Warta & Berita Terbaru]                             [Agenda Kegiatan Terdekat]  |
|  [Card Berita 1] [Card Berita 2] [Card Berita 3]      - 20 Sep: Ujian Sertifikasi |
|  [Lihat Seluruh Berita ->]                            - 25 Sep: Kunjungan Industri|
+-----------------------------------------------------------------------------------+
|  [Prestasi Siswa Terkini] & [Galeri Dokumentasi Pembelajaran]                      |
+-----------------------------------------------------------------------------------+
|  [Footer: Profil Lembaga, Peta Lokasi, Tautan Cepat, Hak Cipta (c) 2026]          |
+-----------------------------------------------------------------------------------+
```

---

### Lampiran 5. Rancangan Antarmuka Dashboard CMS

Antarmuka CMS dirancang dengan pendekatan dashboard administratif yang rapi, ergonomis, dan intuitif untuk mendukung pengelolaan harian konten sekolah tanpa memerlukan pemahaman teknis pemrograman.

#### 5.1 Struktur Tata Letak Panel Administrasi CMS

```text
+-------------------+---------------------------------------------------------------+
| SMKN 1 PAKUAN RATU| Dashboard CMS  | [Cari...]      (Lonceng)  [Foto] Admin Humas v   |
+-------------------+---------------------------------------------------------------+
| NAVIGASI UTAMA    | [Statistik Ringkasan Konten]                                  |
| [o] Dashboard     | +---------------+ +---------------+ +---------------+ +------+ |
| [=] Berita & Warta| | 24 Berita     | | 5 Draf Review | | 8 Agenda      | | 12 ..| |
| [!] Pengumuman    | +---------------+ +---------------+ +---------------+ +------+ |
| [*] Agenda        |                                                               |
| [^] Prestasi Siswa| [Aksi Cepat]                                                  |
| [#] 5 Jurusan     | [+ Buat Berita Baru]   [+ Unggah Foto]   [+ Tambah Agenda]    |
| [@] Data Guru     |                                                               |
| [&] Fasilitas     | [Tabel Log Aktivitas Terkini (Audit Log)]                     |
| [~] Album Galeri  | Waktu     | Pengguna    | Aksi           | Modul  | Detail    |
| [%] Media Library | 14:10:02  | humas_smk   | PUBLISH_NEWS   | Berita | Upacara.. |
| [i] Halaman Statis| 13:45:11  | operator_1  | CREATE_DRAFT   | Berita | Juara 1.. |
| [?] Kotak Masuk   | 11:20:00  | super_admin | UPDATE_SETTING | Kontak | Email...  |
| --- SISTEM ---    |                                                               |
| [u] Pengguna RBAC | [Draf Berita Menunggu Tinjauan]                               |
| [L] Log Audit     | Judul Berita             | Pembuat    | Tanggal   | Aksi      |
| [S] Pengaturan    | Prakerin DKV di Jakarta  | Operator 1 | Hari ini  | [Review]  |
+-------------------+---------------------------------------------------------------+
```

---

### Lampiran 6. Instrumen Pengumpulan Data (Wawancara & Observasi)

#### 6.1 Instrumen Wawancara Kepala SMKN 1 Pakuan Ratu
1. Bagaimana visi besar sekolah dan target pencapaian reputasi kelembagaan SMKN 1 Pakuan Ratu dalam kurun waktu 3-5 tahun ke depan?
2. Informasi strategis apa saja yang paling krusial untuk dipublikasikan kepada masyarakat luas dan mitra dunia usaha/dunia industri (DUDI)?
3. Bagaimana kebijakan sekolah dalam mendukung digitalisasi informasi dan penerimaan peserta didik baru (PPDB)?
4. Apa ekspektasi Bapak terhadap keberadaan website profil resmi dan sistem manajemen konten terintegrasi ini?

#### 6.2 Instrumen Wawancara Wakil Kepala Sekolah Bidang Humas
1. Bagaimana alur kerja dan mekanisme publikasi informasi, pengumuman, dan berita sekolah yang berjalan saat ini?
2. Kendala teknis maupun operasional apa yang sering dihadapi saat ingin memperbarui informasi kegiatan atau prestasi siswa?
3. Format informasi dan kategori warta apa saja yang secara rutin diproduksi oleh tim humas sekolah?
4. Bagaimana pembagian peran kerja antara staf tata usaha, guru, dan tim humas dalam memproduksi draf konten?
5. Fitur apa saja yang dirasa paling memudahkan tim humas dalam mengelola website secara mandiri tanpa bantuan programmer?

#### 6.3 Instrumen Wawancara Ketua Program Keahlian (5 Jurusan Vokasi)
1. Apa saja kompetensi inti, kurikulum unggulan, dan keunikan pembelajaran pada jurusan yang Bapak/Ibu pimpin?
2. Fasilitas laboratorium, bengkel, atau lahan praktik apa saja yang menjadi keunggulan program keahlian untuk ditampilkan pada profil website?
3. Bagaimana profil peluang kerja, prospek karir lulusan, dan daftar mitra DUDI yang bekerja sama dengan jurusan?
4. Prestasi atau karya inovasi apa saja dari siswa jurusan yang paling membanggakan dan perlu didokumentasikan di website?

#### 6.4 Pedoman Observasi Lapangan
- Mengamati ketersediaan infrastruktur jaringan internet dan komputer operasional di lingkungan tata usaha dan humas sekolah.
- Menginventarisasi dokumen arsip cetak (SK, panduan kurikulum, data rekap guru, daftar inventaris fasilitas, piagam penghargaan prestasi siswa).
- Mengamati alur penanganan masyarakat atau wali murid yang datang langsung ke sekolah untuk mencari informasi PPDB atau legalisir ijazah.

---

### Lampiran 7. Tabel Detail Spesifikasi Kebutuhan Fungsional Lengkap

| Kode | Nama Kebutuhan | Aktor | Data Masukan (Input) | Proses Sistem | Luaran (Output) | Prioritas |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **F-P01** | Beranda & Hero Section | Publik | Permintaan URL root | Memuat data agregat beranda via `/api/public/home` | Tampilan visual hero, statistik, warta, agenda, galeri | Must Have |
| **F-P02** | Profil Sekolah | Publik | Pilihan tab navigasi | Memuat konten statis sejarah/visi-misi dari basis data | Teks narasi, struktur organisasi, sambutan kepala sekolah | Must Have |
| **F-P03** | 5 Program Keahlian | Publik | Klik kartu jurusan | Memuat data detail jurusan, kompetensi, prospek karir | Halaman detail jurusan dengan warna aksen tematik | Must Have |
| **F-P04** | Baca Warta Berita | Publik | Kata kunci cari / filter | Query pencarian berita status PUBLISHED dengan paginasi | Grid kartu artikel berita beserta thumbnail WebP | Must Have |
| **F-P05** | Detail Artikel Berita | Publik | Klik tautan artikel | Increment `viewsCount` dan muat detail konten tersanitasi | Konten artikel lengkap, metadata tanggal/penulis, berita terkait | Must Have |
| **F-P06** | Agenda Kegiatan | Publik | Filter bulan/tahun | Filter entitas Event berdasarkan rentang tanggal | Kalender dan daftar agenda mendatang | Should Have |
| **F-P07** | Pengumuman Resmi | Publik | Pilihan pengumuman | Kueri pengumuman aktif dan penanda urgen | Daftar pengumuman dan tautan berkas lampiran | Must Have |
| **F-P08** | Prestasi Siswa | Publik | Filter tingkat/tahun | Kueri data Achievement terurut tahun terbaru | Kartu prestasi dengan dokumentasi foto | Should Have |
| **F-P09** | Direktori Guru | Publik | Filter jabatan/jurusan | Kueri data Teacher terurut indeks posisi | Galeri kartu foto pengajar, NIP, bidang mata pelajaran | Should Have |
| **F-P10** | Fasilitas Sekolah | Publik | Kategori fasilitas | Kueri sarana prasarana sekolah | Galeri sarana prasarana beserta deskripsi peruntukan | Should Have |
| **F-P11** | Galeri Foto | Publik | Klik album galeri | Memuat cover album dan item foto relasi Media | Grid foto responsif dengan fitur tampilan lightbox | Should Have |
| **F-P12** | Kirim Pesan Kontak | Publik | Nama, email, telp, pesan | Validasi input, rate limiting 5/30 mnt, simpan ke database | Notifikasi sukses kirim dan notifikasi pesan baru admin | Must Have |
| **F-P13** | Informasi & PPDB | Publik | Form konsultasi minat | Simpan permohonan konsultasi pra-pendaftaran | Panduan jadwal, syarat, dan feedback konsultasi | Should Have |
| **F-P14** | Info BKK & Tracer | Publik | Form tracer alumni | Simpan kuesioner keterserapan lulusan | Daftar lowongan kerja mitra industri & rekap karir | Could Have |
| **F-P15** | Pusat Unduhan | Publik | Klik unduh dokumen | Kueri berkas unduhan publik dan catat unduhan | Unduhan berkas panduan/formulir resmi | Should Have |
| **F-P16** | Pencarian Global | Publik | Kata kunci pencarian | Pencarian lintas entitas berita, jurusan, agenda, guru | Hasil pencarian relevan terkelompok per kategori | Should Have |
| **F-C01** | Autentikasi Pengelola | Admin | Email & sandi | Rate limit, Zod val, hash check Argon2id, JWT Cookie | Akses sesi aman dan pengalihan ke dashboard | Must Have |
| **F-C02** | Pengelolaan Berita | Admin/Humas | Judul, isi HTML, gambar | Sanitasi HTML, generate slug, simpan status editorial | Artikel tersimpan (Draf/Review/Terbit/Arsip) | Must Have |
| **F-C03** | Pustaka Media WebP | Admin/Staf | Multi-upload berkas | Validasi MIME, kompresi Sharp ke WebP 85%, strip EXIF | Berkas WebP tersimpan dan metadata masuk database | Must Have |
| **F-C04** | Manajemen Pengguna | Super Admin | Data user & penetapan role | Proteksi invarian akun Super Admin terakhir | Akun pengguna baru/terubah dengan peran RBAC | Must Have |
| **F-C05** | Audit Log Monitoring | Super Admin | Filter aksi / pengguna | Kueri log jejak audit mutasi data | Riwayat rekaman aktivitas lengkap dengan IP dan waktu | Must Have |

---

### Lampiran 8. Tabel Detail Rancangan Pengujian Lengkap (Test Case Matrix)

#### 8.1 Matriks Uji Fungsional (Black-Box Testing)

| Kode Uji | Fitur Diuji | Skenario Pengujian | Data Uji | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-F01** | Navigasi Beranda | Memuat halaman utama pada browser | URL `/` | Halaman termuat < 3 detik, seluruh seksi dinamis tampil | Valid |
| **TC-F02** | Filter Berita | Memilih kategori "Prestasi" pada halaman warta | Kategori = "Prestasi" | Hanya berita dengan kategori prestasi yang ditampilkan | Valid |
| **TC-F03** | Pencarian Berita | Memasukkan kata kunci pada kotak cari warta | Kata kunci = "Agribisnis" | Menampilkan artikel yang memuat kata "Agribisnis" | Valid |
| **TC-F04** | Kirim Pesan Kontak | Mengisi formulir kontak dengan data valid | Nama, Email, Telp, Pesan | Pesan tersimpan di basis data, toast notifikasi sukses tampil | Valid |
| **TC-F05** | Validasi Form Kontak | Mengosongkan isian email atau format salah | Email = "bukan-email" | Sistem menolak submit dan menampilkan pesan validasi | Valid |
| **TC-F06** | Autentikasi Login | Memasukkan kredensial admin yang benar | Email & kata sandi valid | Login berhasil, HttpOnly cookie terpasang, diarahkan ke dashboard | Valid |
| **TC-F07** | Kegagalan Login | Memasukkan kata sandi yang salah | Kata sandi salah | Sistem menolak login, pesan peringatan kesalahan tampil | Valid |
| **TC-F08** | Alur Editorial Berita | Operator menyimpan draf, Humas menerbitkan | Status: DRAFT -> PUBLISHED | Draf tidak tampil di publik; setelah PUBLISHED tampil di warta publik | Valid |
| **TC-F09** | Unggah Media Gambar | Mengunggah foto JPG ukuran 3 MB | Foto format JPG | Terkonversi otomatis menjadi WebP, ukuran berkurang, tampil di galeri | Valid |

#### 8.2 Matriks Uji Keamanan Sistem

| Kode Uji | Aspek Keamanan | Skenario Pengujian | Parameter Uji | Kriteria Keberhasilan | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-S01** | Pencegahan XSS | Memasukkan payload `<script>alert('xss')</script>` pada editor berita | Konten berita mengandung script | Tag script dibersihkan oleh sanitize-html di server; script tidak dieksekusi | Lolos |
| **TC-S02** | SQL Injection | Mengirim payload SQL `' OR '1'='1` pada pencarian & login | String injeksi SQL | Kueri ditangani oleh parameterized query Prisma ORM; injeksi gagal | Lolos |
| **TC-S03** | Rate Limit Login | Melakukan 6 percobaan login gagal berturut-turut | 6x POST `/api/auth/login` | Permintaan ke-6 ditolak dengan kode status HTTP 429 Too Many Requests | Lolos |
| **TC-S04** | Rate Limit Kontak | Mengirim 6 pesan kontak berturut-turut dalam 5 menit | 6x POST `/api/public/contact` | Permintaan ke-6 ditolak dengan HTTP 429 | Lolos |
| **TC-S05** | Otorisasi RBAC | Akun Operator mengakses endpoint hapus pengguna | DELETE `/api/admin/users/:id` | Permintaan ditolak dengan kode status HTTP 403 Forbidden | Lolos |
| **TC-S06** | Akses Tanpa Token | Mengakses endpoint admin tanpa menyertakan cookie | GET `/api/admin/dashboard/stats` | Permintaan ditolak dengan kode status HTTP 401 Unauthorized | Lolos |
| **TC-S07** | Proteksi File Berbahaya | Mengunggah berkas PHP/executable yang diganti ekstensi `.jpg` | Berkas script berkedok citra | Sharp mendeteksi berkas biner bukan citra valid dan menolak proses | Lolos |
| **TC-S08** | Proteksi Lockout Admin | Mencoba menghapus satu-satunya akun Super Admin aktif | DELETE akun Super Admin tunggal | Sistem menolak operasi dengan pesan: Super Admin terakhir tidak dapat dihapus | Lolos |

#### 8.3 Kuesioner Evaluasi Usability (System Usability Scale - SUS)

Pengujian kemudahan penggunaan dilakukan kepada perwakilan pengguna akhir (staf sekolah, perwakilan orang tua siswa, dan calon siswa) menggunakan 10 butir instrumen baku System Usability Scale (SUS) dengan skala Likert 1 (Sangat Tidak Setuju) hingga 5 (Sangat Setuju):
1. Saya merasa akan sering menggunakan sistem ini dalam mencari atau mengelola informasi sekolah.
2. Saya merasa sistem ini terlalu rumit untuk digunakan.
3. Saya merasa sistem ini sangat mudah untuk digunakan.
4. Saya membutuhkan bantuan orang lain atau tenaga ahli untuk dapat menggunakan sistem ini.
5. Saya merasa fitur-fitur pada sistem ini terintegrasi dengan sangat baik.
6. Saya merasa terdapat terlalu banyak ketidakkonsistenan pada sistem ini.
7. Saya rasa kebanyakan orang akan mempelajari sistem ini dengan sangat cepat.
8. Saya merasa antarmuka sistem ini sangat membingungkan ketika pertama kali dilihat.
9. Saya merasa sangat percaya diri dan yakin ketika menggunakan sistem ini.
10. Saya perlu mempelajari banyak hal baru sebelum saya dapat mengoperasikan sistem ini dengan lancar.

*Target Kriteria*: Skor rata-rata SUS > 68 (kategori *Above Average / Acceptable*).

