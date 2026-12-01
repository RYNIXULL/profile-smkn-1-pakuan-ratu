import 'dotenv/config';
import { PrismaClient, NewsStatus } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Memulai proses seeding database SMKN 1 Pakuan Ratu...');

  // 1. Roles
  const superAdminRole = await prisma.role.upsert({
    where: { name: 'SUPER_ADMIN' },
    update: {},
    create: {
      name: 'SUPER_ADMIN',
      displayName: 'Super Administrator',
      description: 'Akses penuh ke seluruh modul, manajemen pengguna, dan audit log.',
    },
  });

  const humasRole = await prisma.role.upsert({
    where: { name: 'ADMIN_HUMAS' },
    update: {},
    create: {
      name: 'ADMIN_HUMAS',
      displayName: 'Admin Humas & Publikasi',
      description: 'Mengelola berita, agenda, galeri, prestasi, dan pengumuman sekolah.',
    },
  });

  const operatorRole = await prisma.role.upsert({
    where: { name: 'OPERATOR' },
    update: {},
    create: {
      name: 'OPERATOR',
      displayName: 'Operator Konten',
      description: 'Operator entry data konten terbatas.',
    },
  });

  // 2. Initial Super Admin User (Dummy development credentials, change in production)
  const defaultPasswordHash = await bcrypt.hash('AdminSMKN1@2026!', 10);

  const superAdminUser = await prisma.user.upsert({
    where: { email: 'admin@smkn1pakuanratu.sch.id' },
    update: {},
    create: {
      name: 'Administrator Utama',
      email: 'admin@smkn1pakuanratu.sch.id',
      passwordHash: defaultPasswordHash,
      roleId: superAdminRole.id,
      isActive: true,
    },
  });

  const humasUser = await prisma.user.upsert({
    where: { email: 'humas@smkn1pakuanratu.sch.id' },
    update: {},
    create: {
      name: 'Tim Humas Vokasi',
      email: 'humas@smkn1pakuanratu.sch.id',
      passwordHash: defaultPasswordHash,
      roleId: humasRole.id,
      isActive: true,
    },
  });

  // 3. 5 Program Keahlian
  const programsData = [
    {
      name: 'Agribisnis Tanaman (Pertanian)',
      slug: 'pertanian',
      tagline: 'Inovasi Pertanian Modern, Menopang Ketahanan Pangan Bangsa',
      shortDesc: 'Mencetak agropreneur tangguh yang menguasai teknologi budidaya tanaman pangan, hortikultura, hidroponik modern, dan manajemen agribisnis berkelanjutan.',
      fullDesc: 'Program Keahlian Agribisnis Tanaman di SMKN 1 Pakuan Ratu membekali siswa dengan kompetensi holistik mulai dari pengelolaan tanah presisi, teknik pembenihan unggul, budidaya tanaman pangan dan hortikultura ramah lingkungan, smart farming, hingga pascapanen dan pemasaran digital produk pertanian.',
      competencies: JSON.stringify([
        'Teknik Budidaya Tanaman Pangan & Hortikultura Modern',
        'Smart Farming & Sistem Otomasi Hidroponik/Greenhouse',
        'Pengelolaan Kesuburan Tanah & Pupuk Organik Mandiri',
        'Teknologi Pembenihan dan Kultur Jaringan Dasar',
        'Pengolahan Pascapanen & Digital Agribusiness Marketing'
      ]),
      careerProspects: JSON.stringify([
        'Wirausahawan Agribisnis (Agropreneur)',
        'Teknisi Perkebunan & Perusahaan Kelapa Sawit/Karet',
        'Supervisor Kebun Hortikultura & Greenhouse Modern',
        'Petugas Lapangan Penyuluh Pertanian (PPL)',
        'Quality Control Produk Pertanian & Distributor Agroindustri'
      ]),
      facilities: JSON.stringify([
        'Lahan Praktik Pertanian Terbuka 2 Hektar',
        'Smart Greenhouse Hortikultura Berbasis Sensor',
        'Laboratorium Uji Tanah & Nutrisi Tanaman',
        'Unit Pengolahan Pupuk Organik & Kompos Vokasi',
        'Gudang Penyimpanan Benih & Alat Mesin Pertanian (Alsintan)'
      ]),
      accentColor: '#10B981',
      iconName: '/images/logo-jurusan/pertanian.webp',
      imageUrl: '/images/pertanian.webp',
      orderIndex: 1,
    },
    {
      name: 'Agribisnis Ternak (Peternakan)',
      slug: 'peternakan',
      tagline: 'Keahlian Peternakan Terpadu Berorientasi Bisnis dan Kesejahteraan Hewan',
      shortDesc: 'Menghasilkan tenaga profesional di bidang pemeliharaan ternak unggas dan ruminansia, formulasi pakan presisi, biosekuriti, serta wirausaha produk peternakan.',
      fullDesc: 'Program Keahlian Agribisnis Ternak mendidik siswa agar kompeten dalam manajemen peternakan komersial modern. Pembelajaran berfokus pada manajemen kandang terpadu, pencegahan penyakit ternak, inseminasi buatan dasar, formulasi pakan bernutrisi tinggi, hingga hilirisasi produk susu, telur, dan daging olahan.',
      competencies: JSON.stringify([
        'Manajemen Pemeliharaan Ternak Ruminansia (Sapi/Kambing)',
        'Manajemen Pemeliharaan Unggas Pedaging & Petelur Modern',
        'Teknik Formulasi & Pembuatan Pakan Ternak Konsentrat',
        'Penerapan Biosekuriti, Vaksinasi & Kesehatan Ternak',
        'Pengolahan Produk Hasil Ternak (Hilirisasi Produk)'
      ]),
      careerProspects: JSON.stringify([
        'Manajer/Supervisor Kandang Komersial (Farm Manager)',
        'Pengusaha Peternakan Mandiri (Livestock Entrepreneur)',
        'Tenaga Teknis Feedmill (Pabrik Pakan Ternak)',
        'Petugas Teknis Peternakan & Inseminator',
        'Mitra Usaha Kemitraan Ayam Broiler/Layer'
      ]),
      facilities: JSON.stringify([
        'Kandang Closed House Model Percobaan Unggas',
        'Kandang Ternak Ruminansia (Sapi & Kambing)',
        'Unit Pengolahan Pakan Ternak (Mixer & Pelletizer)',
        'Laboratorium Kesehatan Hewan Sederhana',
        'Instalasi Biogas dari Limbah Ternak Ramah Lingkungan'
      ]),
      accentColor: '#F59E0B',
      iconName: '/images/logo-jurusan/peternakan.webp',
      imageUrl: '/images/peternakan.webp',
      orderIndex: 2,
    },
    {
      name: 'Akuntansi dan Bisnis Digital',
      slug: 'akuntansi-bisnis-digital',
      tagline: 'Literasi Finansial Presisi & Transformasi Niaga Era Digital',
      shortDesc: 'Membentuk analis keuangan muda yang piawai mengoperasikan akuntansi berbasis cloud, perpajakan, audit digital, serta strategi e-commerce modern.',
      fullDesc: 'Program Keahlian Akuntansi dan Bisnis Digital mempersiapkan generasi unggul yang menguasai siklus akuntansi perusahaan jasa, dagang, dan manufaktur. Dilengkapi kurikulum perbankan mikro syariah/konvensional, aplikasi spreadsheet tingkat lanjut, software ERP akuntansi industri, dan tata kelola toko daring.',
      competencies: JSON.stringify([
        'Penyusunan Laporan Keuangan Manual & Komputerisasi Akuntansi',
        'Pengoperasian Software Akuntansi Industri (MYOB, Accurate, Spreadsheet)',
        'Perpajakan Terapan (PPh, PPN, dan e-Faktur)',
        'Administrasi Transaksi Perbankan & Lembaga Keuangan Mikro',
        'Analisis Data Penjualan Digital & Operasional Marketplace'
      ]),
      careerProspects: JSON.stringify([
        'Staf Akuntansi & Keuangan Perusahaan',
        'Customer Service / Teller Perbankan & BMT',
        'Staf Administrasi Perpajakan',
        'Spesialis Operasional E-Commerce & Toko Digital',
        'Pengelola Keuangan UMKM & Koperasi'
      ]),
      facilities: JSON.stringify([
        'Laboratorium Komputer Akuntansi Terkoneksi Jaringan',
        'Unit Simulasi Bank Mini Sekolah (School Mini-Bank)',
        'Software Akuntansi Resmi Standar Industri',
        'Pusat Inkubasi Bisnis Digital Siswa',
        'Perpustakaan Referensi Keuangan & Perpajakan'
      ]),
      accentColor: '#3B82F6',
      iconName: '/images/logo-jurusan/akuntansi.webp',
      imageUrl: '/images/akuntansi.webp',
      orderIndex: 3,
    },
    {
      name: 'Desain Komunikasi Visual (DKV)',
      slug: 'dkv',
      tagline: 'Kreativitas Tanpa Batas, Visual yang Menyampaikan Pesan Berdaya Pikat',
      shortDesc: 'Mengembangkan talenta kreatif dalam desain grafis, ilustrasi digital, videografi, fotografi komersial, animasi 2D/3D, dan branding identitas.',
      fullDesc: 'Program Keahlian DKV SMKN 1 Pakuan Ratu memadukan kepekaan estetika seni dengan teknologi digital terkini. Siswa belajar menciptakan solusi visual komunikasi untuk industri periklanan, multimedia studio, agensi branding, hingga produksi konten kreatif digital berstandar industri komersial.',
      competencies: JSON.stringify([
        'Desain Identitas Visual, Tipografi, & Layout Editorial',
        'Ilustrasi Vektor & Digital Painting',
        'Fotografi Studio, Produk Komersial, & Lighting Outdoor',
        'Videografi, Sinematografi Kreatif, & Video Editing',
        'Animasi Grafis Gerak (Motion Graphic) & Desain UI/UX Dasar'
      ]),
      careerProspects: JSON.stringify([
        'Desainer Grafis / Visual Designer di Agensi Kreatif',
        'Videografer & Video Editor Profesional',
        'Fotografer Komersial & Produk',
        'Content Creator & Social Media Strategist',
        'Freelance Digital Illustrator & UI Designer'
      ]),
      facilities: JSON.stringify([
        'Studio Desain Komputer Grafis High-Spec',
        'Studio Fotografi & Videografi dengan Lighting Lengkap',
        'Drawing Tablet Display & Pen Tools untuk Siswa',
        'Peralatan Kamera Sinema mirrorless dan Audio Perekam Lapangan',
        'Galeri Display Karya Desain Kreatif Siswa'
      ]),
      accentColor: '#8B5CF6',
      iconName: '/images/logo-jurusan/dkv.webp',
      imageUrl: '/images/dkv.webp',
      orderIndex: 4,
    },
    {
      name: 'Teknik dan Bisnis Sepeda Motor (TBSM)',
      slug: 'tbsm',
      tagline: 'Keahlian Otomotif Presisi dan Tata Kelola Bengkel Modern',
      shortDesc: 'Menyiapkan mekanik handal berstandar Agen Pemegang Merek (APM), ahli diagnosis sistem injeksi PGM-FI, kelistrikan kendaraan, dan wirausaha bengkel.',
      fullDesc: 'Program Keahlian TBSM mendidik peserta didik untuk memiliki keterampilan teknis tinggi dalam pemeliharaan berkala, perbaikan mesin, chasis, sistem transmisi otomatis matic, sistem injeksi elektronik EFI, serta manajemen bisnis operasional bengkel sepeda motor modern.',
      competencies: JSON.stringify([
        'Perawatan Berkala Sepeda Motor Standar Industri',
        'Overhaul & Tune Up Mesin 4-Tak dan Matic Kontinu',
        'Diagnosis Trouble Kode Injeksi dengan Scanner Diagnostic Tool',
        'Perbaikan Sistem Kelistrikan Kendaraan & Sistem Pengisian',
        'Manajemen Bengkel Otomotif & Pelayanan Konsumen (Service Advisor)'
      ]),
      careerProspects: JSON.stringify([
        'Mekanik Handal di Bengkel Resmi Sepeda Motor',
        'Service Advisor (Penerima Servis) & Front Desk Bengkel',
        'Teknisi Perawatan Armada Perusahaan',
        'Wirausahawan Pemilik Bengkel Sepeda Motor Mandiri',
        'Petugas Gudang Suku Cadang (Sparepart Officer)'
      ]),
      facilities: JSON.stringify([
        'Bengkel Praktik TBSM Standar Industri APM',
        'Bike Lift Hidrolik & Diagnostic Tools EFI Scanner',
        'Special Service Tools (SST) Lengkap Tiap Station',
        'Ruang Pembongkaran Mesin (Engine Overhaul Station)',
        'Gudang Sparepart & Showroom Servis Simulasi'
      ]),
      accentColor: '#EF4444',
      iconName: '/images/logo-jurusan/tbsm.webp',
      imageUrl: '/images/tbsm.webp',
      orderIndex: 5,
    },
  ];

  for (const prog of programsData) {
    await prisma.program.upsert({
      where: { slug: prog.slug },
      update: prog,
      create: prog,
    });
  }

  // 4. News Categories
  const categories = [
    { name: 'Prestasi & Prestisius', slug: 'prestasi', description: 'Capaian medali, kejuaraan, dan apresiasi siswa maupun guru SMKN 1 Pakuan Ratu.' },
    { name: 'Kegiatan Sekolah', slug: 'kegiatan-sekolah', description: 'Agenda akademik, ekstrakurikuler, dan kegiatan seru siswa.' },
    { name: 'Vokasi & Industri', slug: 'vokasi-industri', description: 'Kemitraan DUDI, magang kerja (PKL), dan kunjungan industri.' },
    { name: 'Kewirausahaan Siswa', slug: 'kewirausahaan', description: 'Produk karya nyata siswa dan gerakan Teaching Factory.' },
    { name: 'Pengumuman Resmi', slug: 'pengumuman-resmi', description: 'Edaran resmi, penerimaan siswa baru, dan informasi penting kedinasan.' },
  ];

  const catMap = new Map<string, string>();
  for (const cat of categories) {
    const createdCat = await prisma.newsCategory.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
    catMap.set(cat.slug, createdCat.id);
  }

  // 5. Initial News Articles
  const newsItems = [
    {
      title: 'Panen Raya Hortikultura Modern Siswa Pertanian SMKN 1 Pakuan Ratu Tarik Minat Industri Daerah',
      slug: 'panen-raya-hortikultura-modern-smkn-1-pakuan-ratu',
      categoryId: catMap.get('kewirausahaan')!,
      authorId: superAdminUser.id,
      summary: 'Siswa Program Keahlian Agribisnis Tanaman berhasil memanen lebih dari 1,5 ton melon golden hidroponik berkualitas premium melalui unit smart greenhouse sekolah.',
      content: `
        <p>SMKN 1 Pakuan Ratu kembali membuktikan keunggulan pembelajaran berbasis Teaching Factory (TEFA). Pada hari Kamis, siswa Program Keahlian Agribisnis Tanaman menggelar panen raya komoditas melon golden hidroponik di area greenhouse sekolah.</p>
        <h2>Keberhasilan Teknologi Pertanian Presisi</h2>
        <p>Kegiatan ini merupakan puncak dari siklus pembelajaran praktik selama 75 hari, di mana para peserta didik mengoperasikan sistem irigasi tetes otomatis dan pemupukan presisi berbasis sensor nutrisi.</p>
        <blockquote>"Kami mendidik siswa tidak hanya mencangkul tanah, tetapi memahami manajemen nutrisi tanaman dan teknologi smart farming modern sehingga mereka siap menjadi agropreneur mandiri," ujar Kepala Program Keahlian Pertanian.</blockquote>
        <p>Seluruh hasil panen telah dipesan oleh jejaring supermarket lokal dan pasar komersial di wilayah Way Kanan dan sekitarnya, dengan omzet penjualan yang dialokasikan kembali untuk pengembangan modal usaha wirausaha siswa.</p>
      `,
      thumbnailUrl: '/images/pertanian.webp',
      status: NewsStatus.PUBLISHED,
      isFeatured: true,
      publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      title: 'Siswa DKV SMKN 1 Pakuan Ratu Borong Juara Lomba Desain Identitas Visual Tingkat Provinsi',
      slug: 'siswa-dkv-raih-juara-lomba-desain-provinsi',
      categoryId: catMap.get('prestasi')!,
      authorId: humasUser.id,
      summary: 'Tim Desain Komunikasi Visual menyabet Juara 1 dan Juara Favorit dalam ajang Festival Kreatif Vokasi Provinsi Lampung 2026.',
      content: `
        <p>Kabar membanggakan datang dari delegasi Program Keahlian Desain Komunikasi Visual (DKV) SMKN 1 Pakuan Ratu. Dalam kompetisi desain grafis dan branding tingkat provinsi yang diselenggarakan pekan lalu, siswa berhasil meraih penghargaan tertinggi.</p>
        <p>Karya yang diusung mengangkat perpaduan kearifan motif lokal Way Kanan dengan estetika desain kontemporer modern yang diaplikasikan pada kemasan produk UMKM kopi dan lada.</p>
        <p>Dewan juri mengapresiasi ketepatan riset audiens, pemilihan tipografi, dan konsistensi visual identity yang dinilai sangat matang dan siap pakai oleh pelaku industri.</p>
      `,
      thumbnailUrl: '/images/dkv.webp',
      status: NewsStatus.PUBLISHED,
      isFeatured: true,
      publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
    {
      title: 'Bengkel TBSM SMKN 1 Pakuan Ratu Luncurkan Layanan Servis Gratis Berkala untuk Warga Sekitar',
      slug: 'bengkel-tbsm-luncurkan-servis-gratis-berkala',
      categoryId: catMap.get('kegiatan-sekolah')!,
      authorId: humasUser.id,
      summary: 'Sebagai wujud bakti sosial dan asah kompetensi nyata, siswa TBSM memberikan perawatan gratis sepeda motor kepada lebih dari 100 pengendara.',
      content: `
        <p>Siswa Program Keahlian Teknik dan Bisnis Sepeda Motor (TBSM) menggelar bakti sosial servis motor gratis bagi masyarakat di lingkungan kecamatan Pakuan Ratu.</p>
        <p>Kegiatan ini didampingi langsung oleh mekanik instruktur bersertifikasi industri. Pemeriksaan mencakup tune up sistem injeksi, pengecekan busi, sistem rem, tegangan rantai, dan lampu penerangan.</p>
      `,
      thumbnailUrl: '/images/tbsm.webp',
      status: NewsStatus.PUBLISHED,
      isFeatured: false,
      publishedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    },
  ];

  for (const n of newsItems) {
    await prisma.news.upsert({
      where: { slug: n.slug },
      update: n,
      create: n,
    });
  }

  // 6. Announcements
  const announcements = [
    {
      title: 'Informasi Pra-Pendaftaran Peserta Didik Baru (PPDB) Vokasi Tahun Ajaran 2026/2027',
      slug: 'ppdb-vokasi-2026-2027',
      content: 'SMKN 1 Pakuan Ratu membuka kesempatan bagi lulusan SMP/MTs sederajat untuk bergabung di 5 Program Keahlian unggulan. Akses brosur dan informasi syarat pendaftaran melalui kanal resmi kami.',
      isUrgent: true,
      isActive: true,
      publishedAt: new Date(),
    },
    {
      title: 'Jadwal Pelaksanaan Uji Sertifikasi Kompetensi (USK) Siswa Tingkat Akhir',
      slug: 'jadwal-uji-sertifikasi-kompetensi-2026',
      content: 'Uji sertifikasi bersama Badan Nasional Sertifikasi Profesi (BNSP) dan Lembaga Sertifikasi Profesi (LSP) P1 akan dimulai pada minggu ketiga bulan ini.',
      isUrgent: false,
      isActive: true,
      publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    },
  ];

  for (const a of announcements) {
    await prisma.announcement.upsert({
      where: { slug: a.slug },
      update: a,
      create: a,
    });
  }

  // 7. Events (Agenda)
  const events = [
    {
      title: 'Expo Vokasi & Bursa Kerja Khusus (BKK) Bersama Industri Mitra',
      slug: 'expo-vokasi-dan-bkk-2026',
      description: 'Pameran produk karya 5 program keahlian sekaligus rekrutmen kerja langsung oleh 15 perusahaan mitra terkemuka di bidang agribisnis, teknologi, dan manufaktur.',
      location: 'Aula Utama & Lapangan Terbuka SMKN 1 Pakuan Ratu',
      startDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
      status: 'UPCOMING',
      imageUrl: '/images/campus.webp',
    },
    {
      title: 'Workshop Digital Marketing & E-Commerce untuk Siswa Akuntansi',
      slug: 'workshop-digital-marketing-akuntansi',
      description: 'Pelatihan intensif optimasi toko online dan sistem manajemen transaksi terpusat menghadirkan praktisi marketplace nasional.',
      location: 'Laboratorium Komputer Akuntansi Terpadu',
      startDate: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 19 * 24 * 60 * 60 * 1000),
      status: 'UPCOMING',
      imageUrl: '/images/akuntansi.webp',
    },
  ];

  for (const e of events) {
    await prisma.event.upsert({
      where: { slug: e.slug },
      update: e,
      create: e,
    });
  }

  // 8. Achievements
  const achievements = [
    {
      title: 'Medali Emas LKS Tingkat Provinsi Bidang Desain Grafis',
      studentName: 'Ahmad Fauzi & Tim DKV',
      competition: 'Lomba Kompetensi Siswa (LKS) SMK Provinsi Lampung',
      level: 'Provinsi',
      category: 'Vokasi',
      year: 2026,
      description: 'Menampilkan desain sistem identitas visual komersial terbaik dengan penilaian fungsionalitas dan estetika tinggi.',
      photoUrl: '/images/dkv.webp',
      isFeatured: true,
    },
    {
      title: 'Juara 1 Inovasi Smart Farming Agribisnis Pemuda',
      studentName: 'Rina Marlina',
      competition: 'Pekan Inovasi Teknologi Tepat Guna Tingkat Daerah',
      level: 'Kabupaten',
      category: 'Akademik',
      year: 2025,
      description: 'Mengembangkan sistem pengairan hidroponik otomatis berbasis mikroprosesor surya murah untuk lahan kering.',
      photoUrl: '/images/pertanian.webp',
      isFeatured: true,
    },
  ];

  for (const ach of achievements) {
    await prisma.achievement.create({
      data: ach,
    });
  }

  // 9. Static Pages
  const pages = [
    {
      title: 'Sejarah Singkat SMKN 1 Pakuan Ratu',
      slug: 'sejarah',
      content: `
        <div class="mb-6 rounded-2xl overflow-hidden shadow-md">
          <img src="/images/gerbang_sekolah.webp" alt="Gerbang Utama SMKN 1 Pakuan Ratu" class="w-full h-72 sm:h-96 object-cover" />
        </div>
        <p>SMKN 1 Pakuan Ratu didirikan sebagai wujud komitmen luhur pemerintah dan masyarakat dalam menghadirkan pendidikan kejuruan bermutu tinggi yang berpijak pada potensi agraris dan kebutuhan industri daerah di Way Kanan, Lampung.</p>
        <p>Berawal dari semangat mencetak generasi muda yang mandiri, terampil, dan berkarakter, sekolah ini terus bertransformasi dengan melengkapi fasilitas laboratorium berstandar industri pada lima program keahlian unggulan: Agribisnis Tanaman (Pertanian), Agribisnis Ternak (Peternakan), Akuntansi dan Bisnis Digital, Desain Komunikasi Visual (DKV), dan Teknik dan Bisnis Sepeda Motor (TBSM).</p>
        <p>Kini, SMKN 1 Pakuan Ratu berdiri kokoh sebagai salah satu Pusat Keunggulan Vokasi yang diakui luas atas keberhasilan kemitraan strategisnya dengan dunia usaha dan industri terkemuka.</p>
      `,
      metaTitle: 'Sejarah SMKN 1 Pakuan Ratu - Berakar Kuat, Tumbuh Hebat',
      metaDesc: 'Sejarah perjalanan berdirinya SMK Negeri 1 Pakuan Ratu dalam mengembangkan pendidikan vokasi berkualitas di Way Kanan.',
    },
    {
      title: 'Visi dan Misi SMK Negeri 1 Pakuan Ratu',
      slug: 'visi-misi',
      content: `
        <div class="space-y-8">
          <div class="p-8 rounded-3xl bg-[#164B3A] text-white shadow-lg">
            <span class="text-xs font-bold tracking-widest uppercase text-emerald-300">01 ARAH SEKOLAH</span>
            <h3 class="text-xs font-medium tracking-wider text-emerald-200 uppercase mt-1 mb-3">Visi</h3>
            <p class="text-xl sm:text-2xl font-serif text-white leading-relaxed">
              &ldquo;Terwujudnya lulusan yang profesional, kompetitif, dan berkemampuan relevan dengan kebutuhan lokal maupun global dilandasi iman dan taqwa.&rdquo;
            </p>
            <p class="text-xs font-bold tracking-widest uppercase text-emerald-300/80 pt-3 border-t border-emerald-700/40 mt-4">SMK NEGERI 1 PAKUAN RATU</p>
          </div>

          <div class="space-y-4 pt-4">
            <span class="text-xs font-bold tracking-widest uppercase text-[#164B3A]">02 LANGKAH STRATEGIS</span>
            <h3 class="text-2xl font-bold text-gray-900">Misi Sekolah</h3>
            <p class="text-sm text-gray-500">Komitmen sekolah dalam mewujudkan visi pendidikan.</p>
            <div class="divide-y divide-gray-200 border-t border-b border-gray-200">
              <div class="py-4">
                <span class="font-bold text-[#164B3A]">01. Pendidikan Berkualitas</span>
                <p class="text-sm text-gray-600 mt-1">Menyelenggarakan pendidikan dan pelatihan yang mengacu pada delapan standar pendidikan nasional.</p>
              </div>
              <div class="py-4">
                <span class="font-bold text-[#164B3A]">02. Karakter dan Kreativitas</span>
                <p class="text-sm text-gray-600 mt-1">Membina, membangun, serta mengembangkan disiplin dan kreativitas belajar siswa.</p>
              </div>
              <div class="py-4">
                <span class="font-bold text-[#164B3A]">03. Kompetensi dan Kewirausahaan</span>
                <p class="text-sm text-gray-600 mt-1">Meningkatkan kompetensi siswa yang berkarakter, cerdas, dan mampu berwirausaha serta bersaing di dunia kerja.</p>
              </div>
              <div class="py-4">
                <span class="font-bold text-[#164B3A]">04. Kolaborasi Industri</span>
                <p class="text-sm text-gray-600 mt-1">Menjalin kerja sama dengan instansi, dunia usaha, dan dunia industri.</p>
              </div>
              <div class="py-4">
                <span class="font-bold text-[#164B3A]">05. Kesiapan Dunia Kerja</span>
                <p class="text-sm text-gray-600 mt-1">Menyiapkan siswa yang cerdas, kompetitif untuk siap memasuki dunia kerja serta mengembangkan sikap mandiri dan profesional.</p>
              </div>
            </div>
          </div>
        </div>
      `,
      metaTitle: 'Visi dan Misi SMKN 1 Pakuan Ratu',
      metaDesc: 'Visi dan Misi resmi SMK Negeri 1 Pakuan Ratu dalam mewujudkan lulusan yang profesional, kompetitif, dan berkarakter mulia.',
    },
    {
      title: 'Sambutan Kepala Sekolah',
      slug: 'sambutan-kepala-sekolah',
      content: `
        <div class="flex flex-col md:flex-row gap-6 items-start mb-6 p-4 rounded-2xl bg-forest-50/60 border border-forest-100">
          <img src="/images/kepsek.webp" alt="Deni Anggara, S.T. - Kepala Sekolah SMKN 1 Pakuan Ratu" class="w-44 h-56 rounded-xl object-cover shadow-sm flex-shrink-0" />
          <div class="space-y-1">
            <h3 class="text-lg font-bold text-gray-900">Deni Anggara, S.T.</h3>
            <p class="text-xs font-semibold text-emerald-800">Kepala SMK Negeri 1 Pakuan Ratu</p>
            <p class="text-xs text-gray-600 italic pt-2">"BERAKHLAK! CERDAS! KOMPETITIF! Menempa Karakter, Mengasah Kompetensi, Membangun Generasi Masa Depan."</p>
          </div>
        </div>
        <p><em>Assalamu’alaikum Warahmatullahi Wabarakatuh, Salam sejahtera bagi kita semua.</em></p>
        <p>Pendidikan adalah medan perjuangan. Sekolah adalah tempat menempa masa depan, dan setiap peserta didik adalah generasi penerus yang kelak akan menentukan arah bangsa.</p>
        <p>Di tengah derasnya perubahan zaman, kemajuan teknologi, dan persaingan global, SMK Negeri 1 Pakuan Ratu hadir dengan tekad untuk terus bergerak maju, berinovasi, dan melahirkan generasi muda yang tidak hanya siap bekerja, tetapi juga siap berkarya, berwirausaha, serta menjadi bagian dari pembangunan bangsa.</p>
        <p>Kami meyakini bahwa masa depan tidak diberikan begitu saja, melainkan harus diperjuangkan dengan ilmu pengetahuan, keterampilan, kedisiplinan, karakter, dan kerja keras. Di sinilah kami membangun fondasi itu. Di sinilah karakter ditempa, kompetensi diasah, kreativitas dikembangkan, dan keberanian untuk bermimpi ditumbuhkan.</p>
        <p>Melalui semangat <strong>BERAKHLAK, CERDAS, KOMPETITIF</strong>, kami berkomitmen menjadikan SMK Negeri 1 Pakuan Ratu sebagai lembaga pendidikan yang mampu melahirkan generasi berintegritas, unggul dalam kompetensi, tangguh menghadapi tantangan, serta siap mengambil peran dalam dunia kerja dan kehidupan bermasyarakat.</p>
        <p>Kami tidak ingin sekadar meluluskan peserta didik. Kami ingin melahirkan pribadi-pribadi yang memiliki karakter kuat, keterampilan nyata, mental juara, dan daya saing tinggi.</p>
        <p>Perjalanan menuju pendidikan yang berkualitas bukanlah perjalanan yang mudah. Namun, dengan kebersamaan, dedikasi, disiplin, dan semangat pantang menyerah dari seluruh warga sekolah, kami percaya setiap tantangan dapat menjadi peluang untuk tumbuh dan setiap keterbatasan dapat menjadi alasan untuk berinovasi.</p>
        <p>Website ini kami hadirkan sebagai jendela informasi, ruang publikasi prestasi, sekaligus bukti perjalanan dan perkembangan SMK Negeri 1 Pakuan Ratu dalam menjawab tantangan pendidikan masa kini.</p>
        <p>Kepada seluruh peserta didik, teruslah bermimpi, berani mencoba, jangan takut gagal, dan jangan pernah berhenti belajar. Ingatlah, masa depan bukan milik mereka yang hanya menunggu kesempatan, melainkan milik mereka yang mempersiapkan diri dan berani memperjuangkannya.</p>
        <p>Kita mungkin tidak dapat menentukan dari mana perjalanan dimulai, tetapi kita dapat menentukan sejauh mana langkah akan membawa kita.</p>
        <p>Mari melangkah bersama, bergerak dengan semangat, berkarya dengan integritas, dan berjuang untuk prestasi.</p>
        <div class="mt-8 pt-4 border-t border-forest-100">
          <p class="font-bold text-forest-900 mb-0">SMK NEGERI 1 PAKUAN RATU</p>
          <p class="font-semibold text-emerald-800 text-sm">BERAKHLAK! CERDAS! KOMPETITIF!</p>
          <p class="text-xs text-gray-500 italic mb-4">Menempa Karakter, Mengasah Kompetensi, Membangun Generasi Masa Depan.</p>
          <p class="text-xs text-gray-700">Kepala SMK Negeri 1 Pakuan Ratu,</p>
          <p class="font-bold text-forest-900 text-base mt-2">DENI ANGGARA, S.T.</p>
        </div>
        <p><em>Wassalamu’alaikum Warahmatullahi Wabarakatuh.</em></p>
      `,
      metaTitle: 'Sambutan Kepala SMKN 1 Pakuan Ratu - Deni Anggara, S.T.',
      metaDesc: 'Sambutan resmi Kepala SMK Negeri 1 Pakuan Ratu Deni Anggara, S.T. kepada seluruh peserta didik, mitra industri, dan masyarakat.',
    },
    {
      title: 'Struktur Organisasi Sekolah',
      slug: 'struktur-organisasi',
      content: `
        <p>Struktur tata kelola organisasi di SMKN 1 Pakuan Ratu dirancang untuk menjamin efektivitas manajemen mutu pendidikan kejuruan, akuntabilitas layanan administrasi, dan koordinasi terpadu antarprogram keahlian.</p>
        <ul>
          <li><strong>Kepala Sekolah</strong>: Penanggung jawab umum arah strategis dan mutu pendidikan.</li>
          <li><strong>Wakil Kepala Sekolah Bidang Kurikulum</strong>: Pengelolaan kurikulum merdeka dan sistem pembelajaran.</li>
          <li><strong>Wakil Kepala Sekolah Bidang Kesiswaan</strong>: Pembinaan karakter, kedisiplinan, dan ekstrakurikuler.</li>
          <li><strong>Wakil Kepala Sekolah Bidang Humas & Hubin</strong>: Kemitraan DUDI, praktik kerja lapangan (PKL), dan bursa kerja khusus.</li>
          <li><strong>Wakil Kepala Sekolah Bidang Sarana Prasarana</strong>: Pemeliharaan bengkel, laboratorium, dan lahan praktik.</li>
          <li><strong>Kepala Program Keahlian</strong>: Pengampu teknis kurikulum dan mutu 5 jurusan kejuruan.</li>
        </ul>
      `,
      metaTitle: 'Struktur Organisasi SMKN 1 Pakuan Ratu',
      metaDesc: 'Bagan dan deskripsi struktur organisasi kepemimpinan dan manajerial di SMKN 1 Pakuan Ratu.',
    },
  ];

  for (const p of pages) {
    await prisma.page.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }

  // 10. Homepage Sections Default Configuration
  const homepageSections = [
    {
      sectionKey: 'hero',
      title: 'Berakar Kuat, Tumbuh Hebat',
      subtitle: 'Pusat Keunggulan Pendidikan Vokasi SMKN 1 Pakuan Ratu membina generasi muda yang terampil, berkarakter mulia, dan siap berkarya nyata di dunia industri modern.',
      content: JSON.stringify({
        imageUrl: '/images/hero_school.webp',
        imageOpacity: 0.35,
        badgeText: 'Pusat Keunggulan Pendidikan Vokasi SMKN 1 Pakuan Ratu',
        statsTag: 'Pusat Keunggulan Pendidikan Vokasi SMKN 1 Pakuan Ratu',
        primaryCtaText: 'Jelajahi Sekolah',
        primaryCtaLink: '#identitas-sekolah',
        secondaryCtaText: '5 Program Keahlian',
        secondaryCtaLink: '/program-keahlian',
      }),
      isVisible: true,
      orderIndex: 1,
    },
    {
      sectionKey: 'statistics',
      title: 'Angka & Dedikasi Kami',
      subtitle: 'Pencapaian nyata dalam mendidik dan mengantarkan putra-putri daerah menggapai cita-cita.',
      content: JSON.stringify([
        { label: 'Siswa Aktif', value: '750+', description: 'Generasi muda berdaya saing' },
        { label: 'Program Keahlian', value: '5', description: 'Jurusan vokasi unggulan' },
        { label: 'Mitra Industri Aktif', value: '45+', description: 'DUDI nasional & lokal' },
        { label: 'Tingkat Serapan Kerja', value: '88%', description: 'Bekerja, Kuliah, Wirausaha' },
      ]),
      isVisible: true,
      orderIndex: 2,
    },
  ];

  for (const hs of homepageSections) {
    await prisma.homepageSection.upsert({
      where: { sectionKey: hs.sectionKey },
      update: hs,
      create: hs,
    });
  }

  // 11. Teachers & Staff Seed
  const teachersData = [
    {
      name: 'Deni Anggara, S.T.',
      nip: '-',
      position: 'Kepala Sekolah',
      subject: 'Manajemen Pendidikan Vokasi & Kepala Sekolah',
      photoUrl: '/images/kepsek.webp',
      isStaff: false,
    },
    {
      name: 'Ir. Hendra Kusuma, S.Pt.',
      nip: '19750821 200212 1 002',
      position: 'Kepala Program Keahlian Peternakan',
      subject: 'Agribisnis Ternak Ruminansia & Unggas',
      photoUrl: '/images/peternakan.webp',
      isStaff: false,
    },
    {
      name: 'Siti Rahmawati, S.P., M.Si.',
      nip: '19820315 200801 2 011',
      position: 'Kepala Program Keahlian Pertanian',
      subject: 'Smart Farming & Agribisnis Tanaman',
      photoUrl: '/images/pertanian.webp',
      isStaff: false,
    },
    {
      name: 'Budi Prasetyo, S.Sn.',
      nip: '19881109 201402 1 003',
      position: 'Kepala Program Keahlian DKV',
      subject: 'Desain Komunikasi Visual & Multimedia',
      photoUrl: '/images/dkv.webp',
      isStaff: false,
    },
    {
      name: 'Yudi Hermanto, S.T.',
      nip: '19860402 201101 1 008',
      position: 'Kepala Program Keahlian TBSM',
      subject: 'Teknik Sepeda Motor & Kelistrikan Otomotif',
      photoUrl: '/images/tbsm.webp',
      isStaff: false,
    },
    {
      name: 'Dewi Lestari, S.E., M.Ak.',
      nip: '19890724 201503 2 005',
      position: 'Kepala Program Keahlian Akuntansi',
      subject: 'Akuntansi Keuangan & Bisnis Digital',
      photoUrl: '/images/akuntansi.webp',
      isStaff: false,
    },
  ];

  for (const t of teachersData) {
    const existing = await prisma.teacher.findFirst({ where: { position: t.position } });
    if (existing) {
      await prisma.teacher.update({ where: { id: existing.id }, data: t });
    } else {
      await prisma.teacher.create({ data: t });
    }
  }

  // 12. Facilities Seed
  const facilitiesData = [
    {
      name: 'Smart Greenhouse & Lahan Praktik Hortikultura (ATPH)',
      category: 'Lab & Bengkel',
      description: 'Lahan budidaya tanaman hortikultura modern dengan instalasi irigasi dan bedengan mulsa berstandar agribisnis.',
      location: 'Area Lahan Praktik Pertanian',
      imageUrl: '/images/pertanian.webp',
    },
    {
      name: 'Kandang Praktik Peternakan Terpadu',
      category: 'Lab & Bengkel',
      description: 'Fasilitas pemeliharaan ternak unggas modern, kandang ruminansia, dan unit formulasi pakan ternak berkualitas.',
      location: 'Kompleks Teaching Factory Peternakan',
      imageUrl: '/images/peternakan.webp',
    },
    {
      name: 'Studio Desain Komunikasi Visual (DKV)',
      category: 'Lab & Bengkel',
      description: 'Studio fotografi dan desain grafis yang dilengkapi lighting profesional, backdrop studio, dan perlengkapan produksi visual.',
      location: 'Gedung Vokasi Lantai 2',
      imageUrl: '/images/dkv.webp',
    },
    {
      name: 'Bengkel Servis Sepeda Motor (TBSM)',
      category: 'Lab & Bengkel',
      description: 'Bengkel standar industri dengan kompresor udara, bike lift, peralatan servis berkala, dan area overhaul mesin motor.',
      location: 'Gedung Bengkel Otomotif',
      imageUrl: '/images/tbsm.webp',
    },
    {
      name: 'Bengkel Fabrikasi Las & Rekayasa Logam',
      category: 'Lab & Bengkel',
      description: 'Unit pengelasan listrik dan fabrikasi rangka besi untuk melatih kompetensi mekanik presisi siswa.',
      location: 'Gedung Bengkel Sisi Timur',
      imageUrl: '/images/bengkel_las.webp',
    },
    {
      name: 'Laboratorium Komputer Akuntansi Terpadu',
      category: 'Ruang Belajar',
      description: 'Laboratorium komputer berpendingin udara terkoneksi aplikasi akuntansi keuangan, administrasi perkantoran, dan bisnis digital.',
      location: 'Gedung Teori Lantai 1',
      imageUrl: '/images/akuntansi.webp',
    },
    {
      name: 'Gerbang Utama & Kawasan Depan SMKN 1 Pakuan Ratu',
      category: 'Penunjang',
      description: 'Gerbang selamat datang berarsitektur megah bernuansa oranye khas Lampung sebagai landmark sekolah.',
      location: 'Akses Masuk Depan Sekolah',
      imageUrl: '/images/gerbang_sekolah.webp',
    },
    {
      name: 'Gedung Sekolah Utama & Lapangan Upacara',
      category: 'Penunjang',
      description: 'Gedung representatif dengan pepohonan rindang dan halaman terbuka luas untuk upacara, olahraga, serta apel pagi.',
      location: 'Plaza Utama SMKN 1 Pakuan Ratu',
      imageUrl: '/images/campus.webp',
    },
  ];

  for (const f of facilitiesData) {
    const existing = await prisma.facility.findFirst({ where: { name: f.name } });
    if (existing) {
      await prisma.facility.update({ where: { id: existing.id }, data: f });
    } else {
      await prisma.facility.create({ data: f });
    }
  }

  // 12b. Galleries Seed (Kegiatan Siswa & Ekstrakurikuler)
  const galleriesData = [
    {
      title: 'Pasukan Pengibar Bendera (Paskibra) SMKN 1 Pakuan Ratu',
      slug: 'paskibra-smkn-1-pakuan-ratu',
      category: 'Kegiatan',
      coverUrl: '/images/paskibra.webp',
      description: 'Latihan baris-berbaris dan pelaksanaan tugas pengibaran bendera merah putih oleh tim Paskibra sekolah yang berdisiplin tinggi.',
    },
    {
      title: 'Pelatihan Kejuruan Bahasa Jepang Siswa Vokasi',
      slug: 'pelatihan-kejuruan-bahasa-jepang',
      category: 'Praktik',
      coverUrl: '/images/bahasa_jepang.webp',
      description: 'Program akselerasi kompetensi bahasa dan etos kerja Jepang untuk mempersiapkan siswa menuju kesempatan kerja dan magang internasional.',
    },
    {
      title: 'Praktik Servis Bengkel Sepeda Motor TBSM',
      slug: 'praktik-bengkel-sepeda-motor-tbsm',
      category: 'Praktik',
      coverUrl: '/images/tbsm.webp',
      description: 'Siswa jurusan TBSM melakukan perawatan berkala, tune-up injeksi, dan perbaikan kelistrikan motor bersama instruktur.',
    },
    {
      title: 'Pembelajaran Lapangan Agribisnis Tanaman (Pertanian)',
      slug: 'pembelajaran-agribisnis-tanaman-pertanian',
      category: 'Praktik',
      coverUrl: '/images/pertanian.webp',
      description: 'Siswa jurusan ATPH terjun langsung membudidayakan tanaman pangan dan hortikultura di bedengan lahan praktik sekolah.',
    },
    {
      title: 'Palang Merah Remaja (PMR) Vokasi Siaga Kemanusiaan',
      slug: 'pmr-vokasi-siaga-kemanusiaan',
      category: 'Kegiatan',
      coverUrl: '/images/pmr.webp',
      description: 'Latihan pertolongan pertama, kesiapsiagaan darurat medis, dan bakti kesehatan bersama ekstrakurikuler PMR.',
    },
    {
      title: 'Sanggar Seni Tari Tradisional Siswa',
      slug: 'sanggar-seni-tari-tradisional',
      category: 'Kegiatan',
      coverUrl: '/images/tari.webp',
      description: 'Pelestarian ragam budaya tari daerah Lampung dan nusantara oleh sanggar seni tari SMKN 1 Pakuan Ratu.',
    },
    {
      title: 'Laboratorium Komputer Akuntansi & Perbankan',
      slug: 'lab-komputer-akuntansi-perbankan',
      category: 'Praktik',
      coverUrl: '/images/akuntansi.webp',
      description: 'Siswa Akuntansi mengoperasikan pembukuan berbasis sistem komputer, analisis data keuangan, dan perbankan digital.',
    },
    {
      title: 'Kreativitas Studio Desain Komunikasi Visual (DKV)',
      slug: 'kreativitas-studio-dkv',
      category: 'Praktik',
      coverUrl: '/images/dkv.webp',
      description: 'Eksplorasi fotografi studio, pencahayaan, konsep editorial, dan produksi visual kreatif karya siswa DKV.',
    },
    {
      title: 'Praktik Manajemen Pemeliharaan Unggas Peternakan',
      slug: 'praktik-pemeliharaan-unggas-peternakan',
      category: 'Praktik',
      coverUrl: '/images/peternakan.webp',
      description: 'Siswa Agribisnis Ternak melakukan monitoring kesehatan dan pemeliharaan bibit ternak di kandang edukasi.',
    },
  ];

  for (const g of galleriesData) {
    await prisma.gallery.upsert({
      where: { slug: g.slug },
      update: g,
      create: g,
    });
  }

  // 11. General Settings
  const settings = [
    { key: 'school_name', value: 'SMK Negeri 1 Pakuan Ratu', type: 'string', group: 'general' },
    { key: 'school_logo', value: '/images/logo/logo-sekolah.webp', type: 'string', group: 'general' },
    { key: 'school_tagline', value: 'Berakar pada Potensi, Tumbuh Menuju Masa Depan', type: 'string', group: 'general' },
    { key: 'school_address', value: 'Jl. Raya Pakuan Ratu, Kec. Pakuan Ratu, Kab. Way Kanan, Lampung 34762', type: 'string', group: 'contact' },
    { key: 'school_phone', value: '(0723) 567890', type: 'string', group: 'contact' },
    { key: 'school_email', value: 'info@smkn1pakuanratu.sch.id', type: 'string', group: 'contact' },
    { key: 'school_hours', value: 'Senin - Jumat: 07.15 - 15.45 WIB', type: 'string', group: 'contact' },
    { key: 'social_instagram', value: 'https://instagram.com/smkn1pakuanratu', type: 'string', group: 'social' },
    { key: 'social_youtube', value: 'https://youtube.com/@smkn1pakuanratu', type: 'string', group: 'social' },
    { key: 'social_facebook', value: 'https://facebook.com/smkn1pakuanratu', type: 'string', group: 'social' },
  ];

  for (const s of settings) {
    await prisma.setting.upsert({
      where: { key: s.key },
      update: s,
      create: s,
    });
  }

  console.log('✅ Seeding database berhasil diselesaikan.');
}

main()
  .catch((e) => {
    console.error('❌ Error saat seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
