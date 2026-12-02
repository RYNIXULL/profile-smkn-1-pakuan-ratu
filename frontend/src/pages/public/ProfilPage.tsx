import React from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import { StaticPage } from '../../types';
import { BookOpen, Award, Users, Compass } from 'lucide-react';
import DOMPurify from 'dompurify';

// Resilient fallback content from official school database records
const FALLBACK_PAGES: Record<string, { title: string; content: string }> = {
  'sambutan-kepala-sekolah': {
    title: 'Sambutan Kepala Sekolah',
    content: `
      <div class="flex flex-col md:flex-row gap-6 items-start mb-6 p-4 rounded-2xl bg-forest-50/60 border border-forest-100">
        <img loading="lazy" decoding="async" src="/images/kepsek.webp" alt="Deni Anggara, S.T. - Kepala Sekolah SMKN 1 Pakuan Ratu" class="w-44 h-56 rounded-xl object-cover shadow-sm flex-shrink-0" />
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
  },
  'sejarah': {
    title: 'Sejarah Singkat SMKN 1 Pakuan Ratu',
    content: `
      <div class="mb-6 rounded-2xl overflow-hidden shadow-md">
        <img loading="lazy" decoding="async" src="/images/gerbang_sekolah.webp" alt="Gerbang Utama SMKN 1 Pakuan Ratu" class="w-full h-72 sm:h-96 object-cover" />
      </div>
      <p>SMKN 1 Pakuan Ratu didirikan sebagai wujud komitmen luhur pemerintah dan masyarakat dalam menghadirkan pendidikan kejuruan bermutu tinggi yang berpijak pada potensi agraris dan kebutuhan industri daerah di Way Kanan, Lampung.</p>
      <p>Berawal dari semangat mencetak generasi muda yang mandiri, terampil, dan berkarakter, sekolah ini terus bertransformasi dengan melengkapi fasilitas laboratorium berstandar industri pada lima program keahlian unggulan: Agribisnis Tanaman (Pertanian), Agribisnis Ternak (Peternakan), Akuntansi dan Bisnis Digital, Desain Komunikasi Visual (DKV), dan Teknik dan Bisnis Sepeda Motor (TBSM).</p>
      <p>Kini, SMKN 1 Pakuan Ratu berdiri kokoh sebagai salah satu Pusat Keunggulan Vokasi yang diakui luas atas keberhasilan kemitraan strategisnya dengan dunia usaha dan industri terkemuka.</p>
    `,
  },
  'struktur-organisasi': {
    title: 'Struktur Organisasi Sekolah',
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
  },
};

export const ProfilPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();

  // Default ke 'visi-misi' saat membuka rute dasar /profil
  const activeSlug = slug || 'visi-misi';

  // Ambil data halaman dari API hanya untuk halaman selain visi-misi (visi-misi memiliki bespoke editorial layout)
  const { data: page } = useQuery<StaticPage>({
    queryKey: ['publicPage', activeSlug],
    queryFn: () => api.get(`/public/pages/${activeSlug}`),
    enabled: activeSlug !== 'visi-misi',
    staleTime: 5 * 60 * 1000,
  });

  const tabs = [
    { to: '/profil/sambutan-kepala-sekolah', slug: 'sambutan-kepala-sekolah', label: 'Sambutan Kepala Sekolah', icon: Compass },
    { to: '/profil/sejarah', slug: 'sejarah', label: 'Sejarah Sekolah', icon: BookOpen },
    { to: '/profil/visi-misi', slug: 'visi-misi', label: 'Visi & Misi', icon: Award },
    { to: '/profil/struktur-organisasi', slug: 'struktur-organisasi', label: 'Struktur Organisasi', icon: Users },
  ];

  const missions = [
    {
      number: '01',
      title: 'Pendidikan Berkualitas',
      description:
        'Menyelenggarakan pendidikan dan pelatihan yang mengacu pada delapan standar pendidikan nasional.',
    },
    {
      number: '02',
      title: 'Karakter dan Kreativitas',
      description:
        'Membina, membangun, serta mengembangkan disiplin dan kreativitas belajar siswa.',
    },
    {
      number: '03',
      title: 'Kompetensi dan Kewirausahaan',
      description:
        'Meningkatkan kompetensi siswa yang berkarakter, cerdas, dan mampu berwirausaha serta bersaing di dunia kerja.',
    },
    {
      number: '04',
      title: 'Kolaborasi Industri',
      description:
        'Menjalin kerja sama dengan instansi, dunia usaha, dan dunia industri.',
    },
    {
      number: '05',
      title: 'Kesiapan Dunia Kerja',
      description:
        'Menyiapkan siswa yang cerdas, kompetitif untuk siap memasuki dunia kerja serta mengembangkan sikap mandiri dan profesional.',
    },
  ];

  // Gunakan data dari API bila ada, atau fallback resmi agar halaman tidak pernah kosong
  const fallback = FALLBACK_PAGES[activeSlug];
  const pageTitle = page?.title || fallback?.title || 'Profil Sekolah';
  const pageContent = page?.content || fallback?.content || '';

  return (
    <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-16 sm:pb-20">
      {/* ========================================================================= */}
      {/* 1. SECONDARY NAVIGATION TABS (Jarak 32–40px di bawah Navbar) */}
      {/* ========================================================================= */}
      <div className="flex items-center justify-start sm:justify-center gap-2 p-1.5 rounded-2xl bg-white/80 backdrop-blur-md border border-gray-200/60 shadow-2xs overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = activeSlug === tab.slug;
          return (
            <NavLink
              key={tab.slug}
              to={tab.to}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-[#164B3A] text-white shadow-xs'
                  : 'text-gray-600 hover:text-[#164B3A] hover:bg-[#DCECE3]/40'
              }`}
            >
              <tab.icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-300' : 'text-gray-400'}`} />
              <span>{tab.label}</span>
            </NavLink>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* 2. KONTEN UTAMA */}
      {/* ========================================================================= */}
      {activeSlug === 'visi-misi' ? (
        /* ========================================================================= */
        /* BESPOKE EDITORIAL VISI & MISI LAYOUT */
        /* ========================================================================= */
        <div>
          {/* a. Bagian Heading Editorial Pembuka (Jarak 56–64px di bawah Secondary nav) */}
          <div className="mt-14 sm:mt-16 space-y-4 pb-8 sm:pb-10 border-b border-gray-200/80">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase">
              <span className="text-[#164B3A]">TENTANG KAMI</span>
              <span className="text-gray-300 font-light">/</span>
              <span className="text-emerald-700">VISI &amp; MISI</span>
            </div>
            <h1 className="editorial-title text-3xl sm:text-4xl md:text-5xl font-bold text-[#164B3A] tracking-tight leading-[1.15]">
              Membangun Generasi Unggul dan Berkarakter.
            </h1>
            <p className="text-sm sm:text-base text-gray-600 max-w-3xl leading-relaxed font-normal">
              Fondasi nilai, pandangan strategis, dan komitmen kelembagaan SMK Negeri 1 Pakuan Ratu dalam menempa peserta didik menjadi insan vokasi berdaya saing global yang berakar pada kearifan lokal serta berlandaskan iman dan taqwa.
            </p>
          </div>

          {/* b. Bagian Visi (Jarak 48–56px di bawah Heading) */}
          <div className="mt-12 sm:mt-14 relative overflow-hidden rounded-3xl bg-[#164B3A] text-white p-8 sm:p-12 md:p-14 shadow-lg shadow-forest-950/10 border border-emerald-800/40">
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between border-b border-emerald-700/50 pb-4">
                <span className="text-xs font-bold tracking-widest uppercase text-emerald-300/90 tabular-nums">
                  01 ARAH SEKOLAH
                </span>
                <span className="text-xs font-medium tracking-wider text-emerald-200/80 uppercase">
                  Visi
                </span>
              </div>

              <blockquote className="editorial-title text-2xl sm:text-3xl md:text-4xl text-white font-normal leading-snug sm:leading-relaxed">
                &ldquo;Terwujudnya lulusan yang profesional, kompetitif, dan berkemampuan relevan dengan kebutuhan lokal maupun global dilandasi iman dan taqwa.&rdquo;
              </blockquote>

              <div className="pt-4 flex items-center justify-between text-emerald-300/80 text-[11px] sm:text-xs font-bold tracking-widest uppercase border-t border-emerald-700/30">
                <span>SMK NEGERI 1 PAKUAN RATU</span>
                <span className="text-emerald-400/60 hidden sm:inline">PUSAT KEUNGGULAN VOKASI</span>
              </div>
            </div>
          </div>

          {/* c. Bagian Misi (Jarak 48–56px di bawah Kartu Visi) */}
          <div className="mt-12 sm:mt-14 space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-bold tracking-widest uppercase text-[#164B3A] tabular-nums">
                02 LANGKAH STRATEGIS
              </span>
              <h2 className="editorial-title text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                Misi Sekolah
              </h2>
              <p className="text-sm text-gray-500 font-normal">
                Komitmen sekolah dalam mewujudkan visi pendidikan.
              </p>
            </div>

            <div className="divide-y divide-gray-200/80 border-t border-b border-gray-200/80">
              {missions.map((mission) => (
                <div
                  key={mission.number}
                  className="py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start group hover:bg-[#DCECE3]/20 transition-colors -mx-4 px-4 sm:-mx-6 sm:px-6 rounded-2xl"
                >
                  <div className="md:col-span-2">
                    <span className="editorial-title text-2xl sm:text-3xl font-bold text-[#164B3A]/70 group-hover:text-[#164B3A] transition-colors tabular-nums">
                      {mission.number}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-[#164B3A] transition-colors leading-snug">
                      {mission.title}
                    </h3>
                  </div>
                  <div className="md:col-span-6">
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                      {mission.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* ========================================================================= */
        /* OPEN EDITORIAL LAYOUT UNTUK HALAMAN STATIS LAINNYA (DENGAN FALLBACK RESILIEN) */
        /* ========================================================================= */
        <div className="space-y-8 mt-14 sm:mt-16">
          <div className="space-y-3 pb-8 border-b border-gray-200/80">
            <span className="text-[11px] font-bold tracking-widest text-[#164B3A] uppercase">
              TENTANG KAMI / {pageTitle}
            </span>
            <h1 className="editorial-title text-3xl sm:text-4xl md:text-5xl font-bold text-[#164B3A] tracking-tight leading-[1.15]">
              {pageTitle}
            </h1>
          </div>

          <article className="prose prose-slate max-w-none prose-headings:font-serif prose-headings:text-forest-950 prose-a:text-[#164B3A] prose-img:rounded-3xl prose-img:shadow-sm text-gray-700 leading-relaxed">
            <div
              className="space-y-5 text-sm sm:text-base leading-relaxed"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(pageContent) }}
            />
          </article>
        </div>
      )}
    </div>
  );
};
