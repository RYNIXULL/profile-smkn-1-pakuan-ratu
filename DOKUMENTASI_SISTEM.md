# DOKUMENTASI LENGKAP SISTEM INFORMASI & CMS TERINTEGRASI
## SMK NEGERI 1 PAKUAN RATU (KABUPATEN WAY KANAN - LAMPUNG)

---

## DAFTAR ISI
1. [Ringkasan Eksekutif Sistem](#1-ringkasan-eksekutif-sistem)
2. [Arsitektur & Tumpukan Teknologi (Tech Stack)](#2-arsitektur--tumpukan-teknologi-tech-stack)
3. [Manajemen Hak Akses & Peran Pengguna (RBAC Matrix)](#3-manajemen-hak-akses--peran-pengguna-rbac-matrix)
4. [Dokumentasi Fitur Portal Publik (Frontend Klien)](#4-dokumentasi-fitur-portal-publik-frontend-klien)
5. [Dokumentasi Fitur Panel Administrasi CMS](#5-dokumentasi-fitur-panel-administrasi-cms)
6. [Struktur Basis Data & Entitas Relasional (Database Schema)](#6-struktur-basis-data--entitas-relasional-database-schema)
7. [Spesifikasi REST API Endpoint](#7-spesifikasi-rest-api-endpoint)
8. [Standar Keamanan Sistem (Security Architecture)](#8-standar-keamanan-sistem-security-architecture)
9. [Panduan Operasional & Pemeliharaan (SOP & Deployment)](#9-panduan-operasional--pemeliharaan-sop--deployment)

---

## 1. RINGKASAN EKSEKUTIF SISTEM

Platform **Website Resmi dan Content Management System (CMS) SMKN 1 Pakuan Ratu** merupakan sistem informasi kelembagaan berbasis web modern yang dirancang untuk:
* Menyajikan profil resmi kelembagaan, keunggulan 5 kompetensi keahlian vokasi, sarana prasarana, serta akuntabilitas prestasi kepada masyarakat.
* Memfasilitasi interaksi dua arah antara sekolah dan pemangku kepentingan (calon peserta didik PPDB, mitra industri BKK, wali murid, dan alumni).
* Menyediakan ruang kerja digital terisolasi (Admin Panel CMS) bagi pengelola sekolah (Humas, Operator, dan Pimpinan) untuk memperbarui konten berita, galeri, agenda, dan unduhan secara mandiri tanpa campur tangan teknis programmer.

Sistem dirancang mengadopsi standar **Single Page Application (SPA)** yang responsif, mengusung estetika visual modern **Glassmorphism**, serta mematuhi kaidah **Clean Code**, **Type-Safety**, dan **Prinsip Keamanan Siber OWASP**.

---

## 2. ARSITEKTUR & TUMPUKAN TEKNOLOGI (TECH STACK)

Sistem menggunakan pola arsitektur **Decoupled Architecture (Client-Server)** yang memisahkan sisi antarmuka pengguna dengan sisi peladen logika bisnis secara tegas:

```
[ Browser / Smartphone ]
       |
  (React 18 + Tailwind CSS + Vite)  <--- Frontend SPA (Port 5173)
       |
       |  RESTful API over HTTP/JSON (Bearer JWT)
       v
  (Express.js + Node.js + TypeScript) <--- Backend Server (Port 5000)
       |
   [Prisma ORM]
       |
   [MySQL Database] (Port 3306)
```

### 2.1 Sisi Klien (Frontend)
* **Core Framework:** React 18.3 (Single Page Application)
* **Bahasa:** TypeScript 5.7 (Strict Static Typing)
* **Build Tool:** Vite 6.1 (ES Modules & Ultra-fast HMR)
* **Styling Engine:** Tailwind CSS 3.4 (Utility-first, Mobile-first, Custom Glassmorphism Theme)
* **Routing:** React Router DOM v6.29
* **State & Server Cache:** TanStack React Query v5 (Stale-while-revalidate, in-memory caching)
* **Ikonografi:** Lucide React (SVG Vector Icons)
* **Optimasi SEO:** React Helmet Async (Injeksi dinamis Meta Title, Description, OpenGraph)
* **Sanitasi Klien:** DOMPurify (Mitigasi XSS pada teks kaya/WYSIWYG)
* **PWA:** Web App Manifest + Service Worker Ready

### 2.2 Sisi Peladen (Backend)
* **Runtime:** Node.js v20+
* **Framework:** Express.js 4.21 (RESTful API architecture)
* **Bahasa:** TypeScript 5.7 (Kompilasi via `tsc` dan runtime dev via `tsx`)
* **ORM:** Prisma ORM v6.4 (Type-safe queries, skema deklaratif, migrasi otomatis)
* **Validasi Skema:** Zod v3.24 (Penolakan input tidak valid di tingkat HTTP handler)
* **Autentikasi & Autorisasi:** JSON Web Token (JWT) + RBAC Middleware + Bcrypt/Argon2 Password Hashing
* **Keamanan HTTP:** Helmet (Secure HTTP Headers), CORS, Express Rate Limit, Sanitize-HTML
* **Media Processing:** Multer + Sharp (Kompresi otomatis dan konversi gambar ke WebP)
* **Pengujian:** Vitest 3.0 + Supertest 7.0

### 2.3 Basis Data
* **RDBMS:** MySQL 8.0 / MariaDB
* **Standar Transaksi:** ACID Compliant (Atomicity, Consistency, Isolation, Durability)
* **Relasional:** Foreign Key Constraints dengan strategi `ON DELETE CASCADE` atau `SET NULL`

---

## 3. MANAJEMEN HAK AKSES & PERAN PENGGUNA (RBAC MATRIX)

Sistem menerapkan **Role-Based Access Control (RBAC)** dengan pemisahan 4 tingkat peran pengguna:

| Modul / Fitur | Pengunjung Publik | Operator Konten (`OPERATOR`) | Admin Humas (`ADMIN_HUMAS`) | Super Admin (`SUPER_ADMIN`) |
| :--- | :---: | :---: | :---: | :---: |
| **Portal Publik** (Beranda, Profil, Jurusan, Berita, Galeri) | Baca | Baca | Baca | Baca |
| **Kirim Pesan Kontak / Pengaduan** | Buat | Buat | Buat | Buat |
| **Akses Panel CMS (`/admin`)** | Ditolak (401) | Diizinkan | Diizinkan | Diizinkan |
| **Manajemen Berita & Artikel** | Hanya Baca | Buat Draft | CRUD + Publikasi | CRUD Penuh |
| **Manajemen Pengumuman & Agenda** | Hanya Baca | Buat Draft | CRUD Penuh | CRUD Penuh |
| **Manajemen Galeri & Foto** | Hanya Baca | Upload & Kelola | CRUD Penuh | CRUD Penuh |
| **Manajemen Prestasi Siswa** | Hanya Baca | Tambah Prestasi | CRUD Penuh | CRUD Penuh |
| **Manajemen Fasilitas & Guru** | Hanya Baca | Edit Terbatas | CRUD Penuh | CRUD Penuh |
| **Manajemen Layanan BKK, PPDB & Unduhan** | Hanya Akses Publik | Edit Terbatas | CRUD Penuh | CRUD Penuh |
| **Kotak Masuk Pesan Kontak** | Tidak Ada | Baca Saja | Kelola / Tandai Dibaca | CRUD Penuh |
| **Kustomisasi Beranda & Halaman Statis** | Tidak Ada | Ditolak | Edit Konten | CRUD Penuh |
| **Manajemen Akun Pengguna (Users)** | Tidak Ada | Ditolak | Ditolak | CRUD Penuh |
| **Audit Logs (Riwayat Keamanan)** | Tidak Ada | Ditolak | Ditolak | Baca Penuh |
| **Pengaturan Sistem & SEO Global** | Tidak Ada | Ditolak | Ditolak | CRUD Penuh |

---

## 4. DOKUMENTASI FITUR PORTAL PUBLIK (FRONTEND KLIEN)

Portal publik dirancang untuk memberikan pengalaman navigasi modern, ramah perangkat bergerak (mobile-first), dan cepat dimuat.

### 4.1 Navigasi Terpadu (Header Glassmorphism)
* **Efek Kaca Buram Transparan:** Menggunakan utility `bg-white/40`, `backdrop-blur-md`, `border-white/40`, dan `shadow-sm` yang secara otomatis bertransisi mengecil dan memadat (`bg-white/60`) saat halaman digulir.
* **Pengelompokan Menu:**
  1. *Beranda*
  2. *Profil:* Sambutan Kepala Sekolah, Visi-Misi, Sejarah, Struktur Organisasi, Pendidik & Tenaga Kependidikan, Fasilitas Sekolah.
  3. *Program Keahlian:* Agribisnis Tanaman Pangan & Hortikultura (ATPH), Agribisnis Ternak Ruminansia (ATR), Akuntansi & Bisnis Digital, Desain Komunikasi Visual (DKV), Teknik Bisnis Sepeda Motor (TBSM).
  4. *Kabar & Prestasi:* Warta Berita Sekolah, Agenda & Event, Pengumuman Resmi, Galeri Dokumentasi Kegiatan, Rekam Prestasi.
  5. *Layanan & Mitra:* Bursa Kerja Khusus (BKK), Pusat Unduhan Dokumen, Kontak & Aduan, Pendaftaran PPDB 2026.
* **Pencarian Terpadu (Command Palette):** Tombol cepat dengan pintasan keyboard `Ctrl + K` untuk mencari konten lintas modul secara instan.
* **Responsif Mobile:** Menyediakan tombol Hamburger interaktif dengan menu akordeon drawer yang tidak pernah terpotong di layar smartphone.

### 4.2 Halaman Beranda Utama (`/`)
* **Hero Section:** Tayangan video/gambar atmosfer sekolah, slogan kejuruan, dan tombol Call to Action (CTA) ke profil dan jurusan.
* **Statistik Interaktif:** Menampilkan data siswa aktif, pendidik tersertifikasi, konsentrasi keahlian, dan mitra industri DU/DI.
* **Showcase Program Keahlian:** Kartu interaktif 5 jurusan dengan palet warna dan ikon spesifik.
* **Storytelling Sekolah:** Narasi visi kejuruan dan komitmen pencetakan lulusan kompeten.
* **Agenda & Warta Terkini:** Cuplikan berita terbaru dan agenda kalender kegiatan terdekat.
* **Katalog Prestasi Unggulan:** Tampilan korsel piala dan penghargaan tingkat kabupaten, provinsi, hingga nasional.

### 4.3 Profil Sekolah (`/profil` & `/profil/:slug`)
* Menggunakan antarmuka navigasi tab interaktif untuk membaca:
  * Sambutan Resmi Kepala Sekolah
  * Visi, Misi, dan Tujuan Strategis Sekolah
  * Sejarah Pendirian SMKN 1 Pakuan Ratu
  * Struktur Organisasi dan Manajemen Kelembagaan

### 4.4 Program Keahlian (`/program-keahlian` & `/program-keahlian/:slug`)
* Menampilkan informasi mendalam tiap kejuruan:
  * Gambaran umum dan kompetensi yang dipelajari
  * Prospek karir dan penyaluran kerja lulusan
  * Bengkel/laboratorium praktik yang digunakan
  * Tenaga pendidik produktif pengampu jurusan

### 4.5 Warta & Berita (`/berita` & `/berita/:slug`)
* **Filter Kategori Real-Time:** Penyaringan berita berdasarkan kategori (Akademik, Prestasi, Kegiatan, PPDB, dll).
* **Pencarian Cepat:** Pencarian berbasis judul dan kata kunci.
* **Halaman Baca Detail:** Format tipografi editorial yang nyaman, penyematan tanggal terbit, nama penulis, estimasi waktu baca, serta daftar berita rekomendasi terkait.

### 4.6 Galeri & Album Dokumentasi (`/galeri` & `/galeri/:slug`)
* **Katalog Album:** Kartu album dokumentasi dengan foto sampul dan penghitung jumlah foto.
* **Halaman Isi Album:** Kisi foto dokumentasi kegiatan sekolah. Sistem secara pintar menggunakan foto sampul sebagai item pertama jika album belum memiliki rincian foto terpisah.
* **Lightbox Viewer:** Klik pada foto akan membuka pratinjau resolusi penuh dengan latar belakang redup (*dark backdrop blur*) yang dapat dizoom dan ditutup dengan mudah.

### 4.7 Bursa Kerja Khusus (BKK) (`/bkk`)
* Menampilkan daftar industri rekanan sekolah (DU/DI), alur penyaluran tenaga kerja vokasi, informasi lowongan kerja kerja sama industri, dan statistik keterserapan alumni di dunia kerja.

### 4.8 Pusat Unduhan Dokumen (`/unduhan`)
* Katalog berkas publik yang dapat diunduh (Silabus, Kalender Akademik, Brosur PPDB, Formulir Surat Pernyataan) dengan indikator ekstensi berkas (.PDF, .DOCX, .ZIP) dan ukuran file.

### 4.9 Layanan Kontak & Pengaduan (`/kontak`)
* Peta lokasi Google Maps SMKN 1 Pakuan Ratu.
* Informasi alamat, surel, nomor telepon, dan jam operasional dinas.
* Formulir pengiriman pesan langsung dengan proteksi validasi input dan rate-limiter untuk mencegah spam.

---

## 5. DOKUMENTASI FITUR PANEL ADMINISTRASI CMS

Panel administrasi terletak pada rute terproteksi `/admin` yang hanya dapat diakses setelah melakukan autentikasi login.

### 5.1 Autentikasi Admin (`/admin/login`)
* Validasi input surel dan kata sandi menggunakan Zod.
* Pengecekan status akun aktif (`is_active = true`).
* Pencatatan riwayat sesi login pada tabel `sessions` dan perekaman log audit `LOGIN` atau `FAILED_LOGIN`.
* Penyimpanan token JWT pada memori aman klien.

### 5.2 Dasbor Ringkasan (`/admin`)
* Kartu statistik cepat: Total Berita Terbit, Total Album Galeri, Total Guru/Staf, Jumlah Pesan Kontak Baru yang Belum Dibaca.
* Pintasan tombol aksi cepat: *Tulis Berita Baru*, *Buat Album Galeri*, *Tambah Pengumuman*.
* Widget log aktivitas terbaru sistem.

### 5.3 Modul Manajemen Berita (`/admin/news`)
* **Daftar Berita:** Tabel berita lengkap dengan status (*Draft*, *Published*, *Archived*), kategori, tanggal pembuatan, dan jumlah pembaca.
* **Editor Berita (`/admin/news/create` & `:id/edit`):**
  * Judul, slug URL otomatis (*auto-slugify*), dan ringkasan teks.
  * Pemilihan kategori dan tag berita.
  * Unggah gambar mini (*thumbnail*) dengan kompresi WebP.
  * Teks isi berita kaya (Rich Text Content).
  * Pengaturan metadata SEO (Meta Title dan Meta Description).

### 5.4 Modul Galeri & Album Foto (`/admin/galleries`)
* Pembuatan album baru dengan kategori (Kegiatan, Prestasi, Fasilitas, Praktik Lahan).
* Alur terpandu: Begitu album disimpan, sistem otomatis mengarahkan admin ke tab *Kelola Foto*.
* Pengunggahan multi-foto dokumentasi dengan input teks keterangan (*caption*).
* Penghapusan foto individual tanpa menghapus album induk.

### 5.5 Modul Agenda & Pengumuman (`/admin/events` & `/admin/announcements`)
* **Agenda:** Input tanggal mulai, tanggal selesai, lokasi pelaksanaan, status kegiatan (*Upcoming*, *Ongoing*, *Completed*), dan foto banner event.
* **Pengumuman:** Input judul, isi pengumuman, batas masa kedaluwarsa, berkas lampiran, dan penanda urgensi (*Is Urgent*).

### 5.6 Modul Pendidik & Fasilitas (`/admin/teachers` & `/admin/facilities`)
* **Data Guru:** Manajemen nama, NIP, jabatan/tugas tambahan, mata pelajaran yang diampu, foto formal, urutan tampilan (*order_index*), serta pemisahan antara Tenaga Pendidik dan Tenaga Kependidikan.
* **Fasilitas:** Pengelolaan nama sarana, kategori (Lab, Bengkel, Ruang Teori, Olahraga), deskripsi, dan dokumentasi foto sarana.

### 5.7 Modul Layanan Baru (PPDB, BKK & Unduhan)
* **PPDB (`/admin/ppdb`):** Pengaturan jadwal gelombang pendaftaran, syarat berkas, dan informasi kuota jalur penerimaan.
* **BKK (`/admin/bkk`):** Manajemen data mitra industri, program magang kerja/Prakerin, dan bursa kerja.
* **Unduhan (`/admin/downloads`):** Manajemen berkas publik yang dapat diunduh pengguna beserta statistik jumlah unduhan.

### 5.8 Modul Kotak Masuk Pesan (`/admin/contacts`)
* Menampilkan daftar pesan masuk dari formulir kontak publik.
* Fitur penanda status pesan (*Sudah Dibaca* / *Belum Dibaca*).
* Modal pratinjau isi pesan lengkap beserta identitas pengirim, surel, nomor HP, dan alamat IP pengirim.

### 5.9 Modul Pengguna & Hak Akses (`/admin/users`) — *Khusus Super Admin*
* Penambahan akun pengelola baru (Humas atau Operator).
* Pengubahan peran (*role assignment*).
* Fitur aktivasi dan penonaktifan akun (*suspension*).
* Reset kata sandi pengguna secara aman.

### 5.10 Modul Audit Trail (`/admin/audit-logs`) — *Khusus Super Admin*
* Rekam jejak seluruh aktivitas penting di dalam sistem: Siapa (*User*), Melakukan apa (*Action*), Pada modul apa (*Resource*), Kapan (*Timestamp*), dan dari Alamat IP mana (*IP Address*).
* Catatan tidak dapat diubah atau dihapus (*immutable security trail*).

---

## 6. STRUKTUR BASIS DATA & ENTITAS RELASIONAL (DATABASE SCHEMA)

Basis data dimodelkan secara relasional di dalam berkas Prisma `schema.prisma` yang mencakup 17 entitas tabel:

### 6.1 Entitas Pengguna & Otorisasi
1. **`roles`:** Menyimpan jenis peran (`SUPER_ADMIN`, `ADMIN_HUMAS`, `OPERATOR`).
2. **`permissions`:** Daftar izin aksi atomik (misal: `news:create`, `users:manage`).
3. **`role_permissions`:** Relasi *many-to-many* antara peran dan izin aksi.
4. **`users`:** Akun admin, memuat nama, email unik, hash password Bcrypt, avatar, dan status aktif.
5. **`sessions`:** Token sesi aktif, masa kedaluwarsa, IP, dan User Agent peramban.

### 6.2 Entitas Publikasi & Warta
6. **`news_categories`:** Kategori warta (Akademik, Kegiatan, Vokasi, PPDB).
7. **`news_tags` & `news_tags_map`:** Label/topik penanda berita.
8. **`news`:** Entitas utama berita, memuat judul, slug unik, summary, long content, thumbnail, views count, status (*DRAFT*, *PUBLISHED*), dan relasi ke penulis (*User*).
9. **`announcements`:** Pengumuman sekolah dengan tanda urgensi dan berkas lampiran.
10. **`events`:** Kalender kegiatan, lokasi, rentang waktu, dan status event.

### 6.3 Entitas Akademik & Profil
11. **`programs`:** Program keahlian/jurusan sekolah, deskripsi, kompetensi, prospek kerja, dan fasilitas bengkel.
12. **`teachers`:** Profil guru dan staf kependidikan berelasi opsional ke program keahlian.
13. **`facilities`:** Sarana prasarana fisik lingkungan sekolah.
14. **`achievements`:** Rekam jejak prestasi siswa, tingkatan lomba, kategori lomba, dan tahun capaian.

### 6.4 Entitas Multimedia & Interaksi
15. **`media`:** Repositori penyimpanan aset berkas (nama berkas fisik, nama asli, path, URL, mime-type, dan ukuran byte).
16. **`galleries` & `gallery_items`:** Album foto kegiatan berelasi *one-to-many* dengan foto di tabel `media` lengkap dengan keterangan caption.
17. **`contact_messages`:** Kotak surat pesan aduan dari masyarakat ke pihak sekolah.

---

## 7. SPESIFIKASI REST API ENDPOINT

Seluruh komunikasi pertukaran data menggunakan format standar JSON dengan struktur respon terpadu:
```json
{
  "success": true,
  "message": "Pesan status keberhasilan",
  "data": { ... }
}
```

### 7.1 Rute Publik (Tanpa Autentikasi)
* `GET /api/public/homepage` : Mengambil seluruh konfigurasi dan cuplikan data halaman beranda.
* `GET /api/public/profile` : Mengambil data statis sejarah, visi-misi, dan struktur sekolah.
* `GET /api/public/programs` : Mengambil daftar seluruh program keahlian.
* `GET /api/public/programs/:slug` : Mengambil rincian detail 1 program keahlian.
* `GET /api/public/news` : Mengambil daftar berita publik (mendukung filter kategori & pencarian).
* `GET /api/public/news/:slug` : Mengambil rincian artikel berita (otomatis menambah jumlah pembaca).
* `GET /api/public/events` : Mengambil kalender agenda sekolah.
* `GET /api/public/announcements` : Mengambil daftar pengumuman aktif.
* `GET /api/public/achievements` : Mengambil daftar prestasi siswa.
* `GET /api/public/teachers` : Mengambil daftar dewan guru dan staf kependidikan.
* `GET /api/public/facilities` : Mengambil daftar sarana dan prasarana sekolah.
* `GET /api/public/galleries` : Mengambil daftar album dokumentasi.
* `GET /api/public/galleries/:slug` : Mengambil rincian album foto beserta daftar fotonya.
* `POST /api/public/contact` : Mengirimkan pesan kontak/aduan (Dibatasi oleh Rate Limiter).

### 7.2 Rute Autentikasi
* `POST /api/auth/login` : Masuk sistem menggunakan email dan password, menghasilkan Bearer JWT Token.
* `POST /api/auth/logout` : Menghapus sesi aktif pada server.
* `GET /api/auth/me` : Memvalidasi token aktif dan mengambil profil admin yang sedang login.

### 7.3 Rute Administrasi (Wajib Bearer JWT + RBAC)
* `/api/admin/dashboard` : Mengambil statistik agregat dasbor.
* `/api/admin/news` (GET, POST, PATCH, DELETE) : Kelola penuh publikasi berita.
* `/api/admin/galleries` (GET, POST, PATCH, DELETE) : Kelola album dan foto dokumentasi.
* `/api/admin/teachers` (GET, POST, PATCH, DELETE) : Kelola data dewan guru.
* `/api/admin/programs` (GET, POST, PATCH, DELETE) : Kelola kurikulum dan profil kejuruan.
* `/api/admin/media/upload` (POST) : Unggah berkas gambar dengan pemrosesan WebP otomatis.
* `/api/admin/contacts` (GET, PATCH, DELETE) : Kelola dan tanggapi pesan pengirim.
* `/api/admin/users` (GET, POST, PATCH, DELETE) : Manajemen akun admin sekolah.
* `/api/admin/audit-logs` (GET) : Inspeksi riwayat audit keamanan sistem.

---

## 8. STANDAR KEAMANAN SISTEM (SECURITY ARCHITECTURE)

Sistem dirancang dengan mematuhi prinsip **Security by Design**:

1. **Perlindungan Password:** Kata sandi tidak pernah disimpan dalam format teks biasa (*plaintext*), melainkan diacak menggunakan algoritma *salted hashing* **Bcrypt** berbobot 10 putaran komputasi.
2. **Pencegahan SQL Injection:** Seluruh kueri basis data dieksekusi melalui **Prisma ORM** yang secara bawaan menerapkan *Parameterized Queries / Prepared Statements*.
3. **Pencegahan Cross-Site Scripting (XSS):**
   * Di sisi backend: Divalidasi oleh pustaka `sanitize-html` untuk membersihkan tag berbahaya (`<script>`, `<iframe>`).
   * Di sisi frontend: Konten yang dirender disanitasi menggunakan `DOMPurify` dan perlindungan native JSX React.
4. **Pencegahan Brute-Force & DoS Attack:**
   * Endpoint publik seperti form kontak dan login dilindungi oleh `express-rate-limit` yang membatasi frekuensi request dari satu alamat IP dalam jendela waktu tertentu.
5. **Keamanan Header HTTP:**
   * Diintegrasikan modul `helmet` untuk menyuntikkan header keamanan browser (CSP, X-Frame-Options untuk mencegah clickjacking, X-Content-Type-Options).
6. **Autentikasi Aman:**
   * Token JWT ditandatangani menggunakan algoritma HMAC-SHA256 dengan kunci rahasia berkekuatan tinggi dari berkas `.env`, dilengkapi masa kedaluwarsa waktu (*expiration time*).
7. **Pembersihan Log Audit:**
   * Setiap aktivitas perubahan data di CMS dicatat pada tabel `audit_logs` untuk menjamin akuntabilitas pengelola.

---

## 9. PANDUAN OPERASIONAL & PEMELIHARAAN (SOP & DEPLOYMENT)

### 9.1 Menjalankan Sistem di Lingkungan Lokal (Development)
1. **Prasyarat:**
   * Node.js v20 atau lebih baru terpasang di komputer.
   * Layanan MySQL aktif (lewat XAMPP atau Docker).
   * Berkas konfigurasi `.env` telah disetel dengan string koneksi database.
2. **Langkah Inisialisasi:**
   ```bash
   # Masuk ke direktori utama
   npm run setup
   
   # Dorong skema tabel ke MySQL
   npm run prisma:push
   
   # Isi data awal sekolah (seeding)
   npm run prisma:seed
   ```
3. **Menjalankan Server:**
   ```bash
   # Menjalankan frontend dan backend secara bersamaan
   npm run dev
   ```
   * Frontend dapat diakses pada: `http://localhost:5173`
   * Backend REST API dapat diakses pada: `http://localhost:5000`
   * Database Visual (Prisma Studio): Jalankan `npm run prisma:studio` dari folder `backend`, buka `http://localhost:5555`.

### 9.2 Prosedur Kompilasi Produksi (Production Build)
Sebelum sistem dirilis ke server produksi, jalankan kompilasi terpadu:
```bash
npm run build
```
Perintah ini akan:
1. Memeriksa integritas tipe data TypeScript (`tsc`).
2. Mengompilasi kode server backend ke dalam folder `backend/dist`.
3. Mem-bundle aset frontend menggunakan Vite ke dalam folder `frontend/dist` dengan teknik *code-splitting* dan *minification* otomatis.

---
*Dokumen ini disusun sebagai pedoman resmi arsitektur sistem, spesifikasi fitur, serta rujukan evaluasi Uji Kompetensi Kejuruan (UKK) Rekayasa Perangkat Lunak.*
