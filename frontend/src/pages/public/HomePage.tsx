import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import {
  NewsItem,
  EventItem,
  ProgramItem,
  AchievementItem,
  GalleryItem,
  HomepageSection,
} from '../../types';
import {
  Sprout,
  Beef,
  TrendingUp,
  Palette,
  Wrench,
  ArrowRight,
  Calendar,
  Award,
  BookOpen,
  MapPin,
  ChevronRight,
  CheckCircle2,
  Image as ImageIcon,
  GraduationCap,
  Briefcase,
  Video,
  Play,
  Film,
} from 'lucide-react';
import { formatDate, truncateText } from '../../lib/utils';
import { motion } from 'framer-motion';
import { SeoHelmet } from '../../components/ui/SeoHelmet';

const programIcons: Record<string, React.ReactNode> = {
  pertanian: (
    <img
      loading="lazy"
      decoding="async"
      src="/images/logo-jurusan/pertanian.webp"
      alt="Logo ATPH"
      className="w-8 h-8 object-contain"
    />
  ),
  peternakan: (
    <img
      loading="lazy"
      decoding="async"
      src="/images/logo-jurusan/peternakan.webp"
      alt="Logo Peternakan"
      className="w-8 h-8 object-contain"
    />
  ),
  'akuntansi-bisnis-digital': (
    <img
      loading="lazy"
      decoding="async"
      src="/images/logo-jurusan/akuntansi.webp"
      alt="Logo Akuntansi"
      className="w-8 h-8 object-contain"
    />
  ),
  dkv: (
    <img
      loading="lazy"
      decoding="async"
      src="/images/logo-jurusan/dkv.webp"
      alt="Logo DKV"
      className="w-8 h-8 object-contain"
    />
  ),
  tbsm: (
    <img
      loading="lazy"
      decoding="async"
      src="/images/logo-jurusan/tbsm.webp"
      alt="Logo TBSM"
      className="w-8 h-8 object-contain"
    />
  ),
};

const programImages: Record<string, string> = {
  pertanian: '/images/pertanian.webp',
  peternakan: '/images/peternakan.webp',
  'akuntansi-bisnis-digital': '/images/akuntansi.webp',
  dkv: '/images/dkv.webp',
  tbsm: '/images/tbsm.webp',
};

export const HomePage: React.FC = () => {
  // 1. Fetch Dynamic Data from REST API
  const { data: sections } = useQuery<HomepageSection[]>({
    queryKey: ['homepageSections'],
    queryFn: () => api.get('/public/homepage'),
  });

  const statsSection = sections?.find((s) => s.sectionKey === 'stats');
  let statsItems = [
    { value: '750+', label: 'Siswa Berprestasi', desc: 'Generasi muda vokasi tangguh' },
    { value: '5', label: 'Program Keahlian', desc: 'Sesuai kebutuhan masa depan' },
    { value: '45+', label: 'Mitra Industri (DUDI)', desc: 'Kemitraan magang & kerja' },
    { value: '88%', label: 'Serapan Kerja & Usaha', desc: 'Bekerja, Melanjutkan, Wirausaha' },
  ];
  if (statsSection?.content) {
    try {
      const parsed = JSON.parse(statsSection.content);
      if (Array.isArray(parsed.items) && parsed.items.length > 0) {
        statsItems = parsed.items;
      }
    } catch {
      // use default stats
    }
  }

  const journeySection = sections?.find((s) => s.sectionKey === 'journey');
  let journeyBadge = 'Perjalanan Siswa';
  const journeyTitle = journeySection?.title || 'Dari Akar Menuju Masa Depan';
  const journeySubtitle =
    journeySection?.subtitle ||
    'Alur pembelajaran transformatif membimbing siswa dari pengetahuan dasar hingga siap menjadi pionir industri dan wirausahawan mandiri.';
  let journeySteps = [
    { step: '01', title: 'Belajar', desc: 'Penguatan pondasi teori, karakter luhur, dan pemahaman kejuruan.' },
    { step: '02', title: 'Praktik', desc: 'Asah keterampilan nyata di bengkel, laboratorium komputer, dan lahan pertanian modern.' },
    { step: '03', title: 'Berkarya', desc: 'Menciptakan prototipe, produk bernilai jual, dan solusi kreatif.' },
    { step: '04', title: 'Berwirausaha', desc: 'Mengelola pemasaran digital, analisa pasar, dan unit Teaching Factory.' },
    { step: '05', title: 'Dunia Kerja', desc: 'Terserap di industri mitra atau merintis usaha mandiri dengan keahlian teruji.' },
  ];
  if (journeySection?.content) {
    try {
      const parsed = JSON.parse(journeySection.content);
      if (parsed.badge) journeyBadge = parsed.badge;
      if (Array.isArray(parsed.steps) && parsed.steps.length > 0) {
        journeySteps = parsed.steps;
      }
    } catch {
      // use default journey
    }
  }

  const { data: programs } = useQuery<ProgramItem[]>({
    queryKey: ['publicPrograms'],
    queryFn: () => api.get('/public/programs'),
  });

  const { data: newsData } = useQuery<{ items: NewsItem[] }>({
    queryKey: ['publicNewsHome'],
    queryFn: () => api.get('/public/news?limit=3'),
  });

  const { data: events } = useQuery<EventItem[]>({
    queryKey: ['publicEventsHome'],
    queryFn: () => api.get('/public/events'),
  });

  const { data: achievements } = useQuery<AchievementItem[]>({
    queryKey: ['publicAchievementsHome'],
    queryFn: () => api.get('/public/achievements'),
  });

  const { data: galleries } = useQuery<GalleryItem[]>({
    queryKey: ['publicGalleriesHome'],
    queryFn: () => api.get('/public/galleries'),
  });

  // Extract Hero Section settings if available
  const heroSection = sections?.find((s) => s.sectionKey === 'hero');
  const heroData = heroSection?.content ? JSON.parse(heroSection.content) : null;

  return (
    <div className="space-y-24 pb-20">
      <SeoHelmet
        title="SMKN 1 Pakuan Ratu - Berakar pada Potensi, Tumbuh Menuju Masa Depan"
        description="Website Resmi SMK Negeri 1 Pakuan Ratu, Kabupaten Way Kanan, Lampung. Pusat keunggulan vokasi bidang Pertanian, Peternakan, Akuntansi, DKV, dan TBSM."
        url="/"
      />
      {/* ------------------------------------------------------------- */}
      {/* 1. HERO SECTION */}
      {/* ------------------------------------------------------------- */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-forest-950 text-white px-4 sm:px-6 lg:px-8 -mt-20 pt-24">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroData?.imageUrl || '/images/hero_school.webp'}
            alt="Dokumentasi Siswa SMKN 1 Pakuan Ratu"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover scale-105 transition-all duration-700"
            style={{
              opacity: typeof heroData?.imageOpacity === 'number' ? heroData.imageOpacity : 0.35,
              objectPosition: heroData?.objectPosition || 'center',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/80 to-forest-900/40" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 py-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest-800/80 border border-emerald-500/30 text-emerald-300 text-xs font-semibold backdrop-blur-md">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              {heroData?.badgeText ||
                heroData?.statsTag?.replace(/Kabupaten Way Kanan/gi, 'SMKN 1 Pakuan Ratu') ||
                'Pusat Keunggulan Pendidikan Vokasi SMKN 1 Pakuan Ratu'}
            </span>
          </div>

          <h1 className="editorial-title text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
            {heroSection?.title || 'Berakar Kuat, Tumbuh Hebat'}
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-cream-200/90 leading-relaxed font-light">
            {heroSection?.subtitle
              ? heroSection.subtitle.replace(/Kabupaten Way Kanan/gi, 'SMKN 1 Pakuan Ratu')
              : 'Pusat Keunggulan Pendidikan Vokasi SMKN 1 Pakuan Ratu membina generasi muda yang terampil, berkarakter mulia, dan siap berkarya nyata di dunia industri modern.'}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <a
              href="#identitas-sekolah"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg hover:shadow-emerald-900/40 transition-all flex items-center justify-center gap-2"
            >
              <span>{heroData?.primaryCtaText || 'Jelajahi Sekolah'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              to="/program-keahlian"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm backdrop-blur-md border border-white/20 transition-all flex items-center justify-center gap-2"
            >
              <span>{heroData?.secondaryCtaText || '5 Program Keahlian'}</span>
              <BookOpen className="w-4 h-4 text-emerald-300" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 1.5. HIGHLIGHT BANNER: PPDB & BKK */}
      {/* ------------------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card p-6 rounded-3xl border border-white/50 shadow-md bg-white/80 backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Pendaftaran Dibuka
                </span>
                <h3 className="text-sm font-bold text-gray-900 mt-1">PPDB Online TA 2026/2027</h3>
                <p className="text-xs text-gray-500">Kuota 360 siswa untuk 5 program keahlian vokasi.</p>
              </div>
            </div>
            <Link
              to="/ppdb"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold shadow-xs transition-all shrink-0"
            >
              <span>Info PPDB</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-white/50 shadow-md bg-white/80 backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-extrabold uppercase tracking-wider">
                  Vokasi Link & Match
                </span>
                <h3 className="text-sm font-bold text-gray-900 mt-1">Bursa Kerja Khusus & DUDI</h3>
                <p className="text-xs text-gray-500">28+ mitra industri aktif & lowongan kerja lulusan.</p>
              </div>
            </div>
            <Link
              to="/bkk"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow-xs transition-all shrink-0"
            >
              <span>Info BKK</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 2. IDENTITAS & POSITIONING SEKOLAH */}
      {/* ------------------------------------------------------------- */}
      <section id="identitas-sekolah" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-forest-100 text-forest-800 text-xs font-bold uppercase tracking-wider">
              Identitas Sekolah
            </div>
            <h2 className="editorial-title text-3xl sm:text-4xl font-bold text-forest-900 leading-tight">
              Pendidikan Vokasi yang Mengakar pada Realitas, Bertumbuh Menjawab Masa Depan
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              SMKN 1 Pakuan Ratu didirikan di tengah kekayaan potensi agraris Way Kanan. Kami percaya bahwa kemajuan daerah bertumpu pada generasi terampil yang mampu mengolah potensi lokal dengan sentuhan teknologi modern dan pola pikir wirausaha.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Dengan konsep pembelajaran <strong>Teaching Factory (TEFA)</strong>, siswa tidak hanya belajar teori di ruang kelas, tetapi langsung mempraktikkan keahlian mereka dalam lingkungan kerja nyata yang terhubung dengan mitra industri.
            </p>
            <div className="pt-2">
              <Link
                to="/profil/visi-misi"
                className="inline-flex items-center gap-2 text-sm font-bold text-forest-800 hover:text-forest-600 transition-colors"
              >
                <span>Pelajari Visi, Misi & Sejarah Kami</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-forest-100 bg-forest-900 group">
              <img
                loading="lazy"
                decoding="async"
                src="/images/campus.webp"
                alt="Lingkungan Sekolah Hijau SMKN 1 Pakuan Ratu"
                className="w-full h-[420px] object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/40 to-transparent p-8 flex flex-col justify-end text-white">
                <div className="glass-badge self-start px-3 py-1 rounded-full text-[11px] font-bold text-forest-900 mb-2">
                  Budaya Sekolah Vokasi
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Integritas, Keahlian Presisi, dan Siap Berkarya
                </h3>
                <p className="text-xs text-cream-200/90 leading-relaxed">
                  Menanamkan kedisiplinan kerja, etos profesional, dan kecintaan terhadap inovasi berkelanjutan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 3. STATISTIK SEKOLAH */}
      {/* ------------------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-forest-100/80 shadow-md">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-forest-100">
            {statsItems.map((stat, idx) => (
              <div key={idx} className={`pt-4 lg:pt-0 ${idx > 0 ? 'lg:pl-8' : ''}`}>
                <p
                  className={`editorial-title text-4xl sm:text-5xl font-extrabold ${
                    idx === statsItems.length - 1 ? 'text-emerald-700' : 'text-forest-900'
                  }`}
                >
                  {stat.value}
                </p>
                <p className="text-sm font-bold text-forest-800 mt-2">{stat.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 4. PROGRAM KEAHLIAN */}
      {/* ------------------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider inline-block">
              Keunggulan Vokasi
            </span>
            <h2 className="editorial-title text-3xl sm:text-4xl font-bold text-forest-900 leading-tight">
              Lima Program Keahlian Pilihan Masa Depan
            </h2>
            <p className="text-sm text-gray-600">
              Setiap program keahlian dirancang selaras dengan kurikulum industri, didukung bengkel, laboratorium, serta lahan praktik modern.
            </p>
          </div>
          <Link
            to="/program-keahlian"
            className="inline-flex items-center gap-2 text-sm font-bold text-forest-800 hover:text-emerald-700 transition-colors"
          >
            <span>Lihat Semua Program</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(programs || []).map((prog) => (
            <Link
              key={prog.id}
              to={`/program-keahlian/${prog.slug}`}
              className="group relative rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Header Visual Image */}
              <div className="relative h-48 overflow-hidden bg-forest-900">
                <img
                  loading="lazy"
                  decoding="async"
                  src={
                    prog.imageUrl ||
                    programImages[prog.slug] ||
                    '/images/campus.webp'
                  }
                  alt={prog.name}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-90 transition-all duration-500"
                />
                <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-white/90 backdrop-blur-md shadow-sm">
                  {programIcons[prog.slug] || <BookOpen className="w-5 h-5 text-forest-800" />}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-forest-700 transition-colors">
                    {prog.name}
                  </h3>
                  {prog.tagline && (
                    <p className="text-xs text-emerald-700 font-medium mt-1">
                      {prog.tagline}
                    </p>
                  )}
                  <p className="text-xs text-gray-600 mt-2.5 line-clamp-3 leading-relaxed">
                    {prog.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-forest-800 group-hover:text-emerald-600 transition-colors">
                  <span>Jelajahi Kurikulum & Fasilitas</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 5. STORYTELLING: FROM ROOTS TO FUTURE */}
      {/* ------------------------------------------------------------- */}
      <section className="bg-forest-900 text-white py-20 px-4 sm:px-6 lg:px-8 rounded-3xl max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="px-3 py-1 rounded-full bg-forest-800 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
            {journeyBadge}
          </span>
          <h2 className="editorial-title text-3xl sm:text-4xl font-bold tracking-tight">
            {journeyTitle}
          </h2>
          <p className="text-xs sm:text-sm text-cream-200/80 leading-relaxed font-light">
            {journeySubtitle}
          </p>
        </div>

        {/* 5 Steps Flow */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {journeySteps.map((item, idx) => (
            <div
              key={`${item.step}-${idx}`}
              className="p-6 rounded-2xl bg-forest-800/60 border border-forest-700/60 backdrop-blur-md flex flex-col justify-between space-y-4 hover:border-emerald-500/50 transition-colors"
            >
              <div>
                <span className="editorial-title text-3xl font-bold text-emerald-400">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-white mt-2">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs text-cream-300/80 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 6. PRESTASI SISWA */}
      {/* ------------------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider inline-block">
              Kebanggaan Sekolah
            </span>
            <h2 className="editorial-title text-3xl sm:text-4xl font-bold text-forest-900">
              Prestasi Terkini Siswa
            </h2>
            <p className="text-sm text-gray-600">
              Capaian membanggakan dalam kompetensi kejuruan, akademik, dan kreativitas daerah.
            </p>
          </div>
          <Link
            to="/prestasi"
            className="inline-flex items-center gap-2 text-sm font-bold text-forest-800 hover:text-amber-700 transition-colors"
          >
            <span>Lihat Seluruh Prestasi</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(achievements || []).slice(0, 2).map((ach) => (
            <div
              key={ach.id}
              className="glass-card p-6 sm:p-8 rounded-2xl border border-forest-100 flex flex-col sm:flex-row gap-6 items-start"
            >
              <div className="w-full sm:w-36 h-36 rounded-xl overflow-hidden bg-forest-100 flex-shrink-0">
                <img
                  loading="lazy"
                  decoding="async"
                  src={
                    ach.photoUrl ||
                    '/images/dkv.webp'
                  }
                  alt={ach.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                    {ach.level} • {ach.year}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">
                    {ach.competition}
                  </span>
                </div>
                <h3 className="text-base font-bold text-gray-900 leading-snug">
                  {ach.title}
                </h3>
                <p className="text-xs font-semibold text-emerald-700">
                  Oleh: {ach.studentName}
                </p>
                {ach.description && (
                  <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                    {ach.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 7. BERITA TERBARU & AGENDA TERDEKAT */}
      {/* ------------------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Berita Terbaru (8 Cols) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="px-3 py-1 rounded-lg bg-forest-100 text-forest-800 text-xs font-bold uppercase tracking-wider inline-block mb-2">
                  Publikasi Resmi
                </span>
                <h2 className="editorial-title text-2xl sm:text-3xl font-bold text-forest-900">
                  Kabar & Aktivitas Sekolah
                </h2>
              </div>
              <Link
                to="/berita"
                className="text-xs font-bold text-forest-800 hover:text-emerald-700 transition-colors flex items-center gap-1"
              >
                <span>Semua Berita</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-6">
              {(newsData?.items || []).map((item) => (
                <Link
                  key={item.id}
                  to={`/berita/${item.slug}`}
                  className="group p-5 rounded-2xl bg-white border border-gray-100 hover:border-emerald-200 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-5"
                >
                  <div className="w-full sm:w-48 h-32 rounded-xl overflow-hidden bg-forest-100 flex-shrink-0">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={
                        item.thumbnailUrl ||
                        '/images/pertanian.webp'
                      }
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] text-gray-500 mb-1">
                        <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-semibold">
                          {item.category?.name || 'Vokasi'}
                        </span>
                        <span>•</span>
                        <span>{formatDate(item.publishedAt)}</span>
                      </div>
                      <h3 className="text-base font-bold text-gray-900 group-hover:text-forest-700 transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-600 mt-1 line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                      Baca Selengkapnya <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Agenda Terdekat (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="px-3 py-1 rounded-lg bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider inline-block mb-2">
                  Kalender
                </span>
                <h2 className="editorial-title text-2xl sm:text-3xl font-bold text-forest-900">
                  Agenda Sekolah
                </h2>
              </div>
              <Link
                to="/agenda"
                className="text-xs font-bold text-forest-800 hover:text-emerald-700 transition-colors"
              >
                Lihat Semua
              </Link>
            </div>

            <div className="space-y-4">
              {(events || []).slice(0, 3).map((ev) => (
                <div
                  key={ev.id}
                  className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-start gap-4 hover:border-blue-200 transition-colors"
                >
                  <div className="p-3 rounded-xl bg-forest-50 border border-forest-100 text-forest-900 text-center flex-shrink-0 min-w-[54px]">
                    <span className="block text-lg font-bold font-serif leading-none">
                      {new Date(ev.startDate).getDate()}
                    </span>
                    <span className="block text-[10px] font-bold text-forest-600 uppercase mt-1">
                      {new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(new Date(ev.startDate))}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-gray-900 leading-snug">
                      {ev.title}
                    </h4>
                    <p className="text-[11px] text-gray-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span className="truncate">{ev.location}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 8. GALERI FOTO & VIDEO DOKUMENTASI KEGIATAN */}
      {/* ------------------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5 text-emerald-700" />
              Dokumentasi &amp; Multimedia
            </span>
            <h2 className="editorial-title text-3xl sm:text-4xl font-bold text-forest-900">
              Galeri Foto &amp; Video Kegiatan Siswa
            </h2>
            <p className="text-sm text-gray-600 max-w-2xl">
              Dokumentasi nyata kegiatan belajar mengajar, praktik kejuruan di laboratorium &amp; bengkel, serta aksi nyata ekstrakurikuler SMKN 1 Pakuan Ratu.
            </p>
          </div>
          <Link
            to="/galeri"
            className="text-xs font-bold text-emerald-800 hover:text-emerald-950 transition-colors inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/70 backdrop-blur-md border border-white/60 shadow-sm self-start sm:self-auto hover:bg-white"
          >
            <span>Buka Semua Album &amp; Video</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Featured Video Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="group rounded-3xl overflow-hidden bg-white/40 backdrop-blur-md border border-white/40 shadow-sm p-4 hover:shadow-md transition-all">
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-video">
              <video
                src="/uploads/videos/tari_video_01.mp4"
                poster="/uploads/posters/tari_video_01_poster.webp"
                controls
                preload="metadata"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-black/60 backdrop-blur-md text-white border border-white/20">
                  <Play className="w-3 h-3 text-emerald-400 fill-emerald-400" />
                  Video Tari Tradisional
                </span>
              </div>
            </div>
            <div className="pt-3 px-1">
              <h3 className="font-bold text-forest-900 text-sm">Dokumentasi Pentas Seni &amp; Tari Siswa</h3>
              <p className="text-xs text-gray-500 mt-0.5">Ekstrakurikuler Seni Tari SMKN 1 Pakuan Ratu melestarikan budaya nusantara.</p>
            </div>
          </div>

          <div className="group rounded-3xl overflow-hidden bg-white/40 backdrop-blur-md border border-white/40 shadow-sm p-4 hover:shadow-md transition-all">
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-video">
              <video
                src="/uploads/videos/pertanian_video_01.mp4"
                poster="/uploads/posters/pertanian_video_01_poster.webp"
                controls
                preload="metadata"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-black/60 backdrop-blur-md text-white border border-white/20">
                  <Play className="w-3 h-3 text-emerald-400 fill-emerald-400" />
                  Video Praktik ATPH
                </span>
              </div>
            </div>
            <div className="pt-3 px-1">
              <h3 className="font-bold text-forest-900 text-sm">Dokumentasi Praktik Lahan &amp; Smart Farming</h3>
              <p className="text-xs text-gray-500 mt-0.5">Jurusan Agribisnis Tanaman Pangan &amp; Hortikultura (ATPH) di lahan sekolah.</p>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            { title: 'Praktik Lahan & Smart Farming Pertanian', category: 'Kejuruan ATPH', img: '/images/pertanian.webp' },
            { title: 'Pasukan Pengibar Bendera (Paskibra)', category: 'Ekstrakurikuler', img: '/images/paskibra.webp' },
            { title: 'Praktik Pemeliharaan Ternak Modern', category: 'Kejuruan Peternakan', img: '/images/peternakan.webp' },
            { title: 'Palang Merah Remaja (PMR Wira)', category: 'Ekstrakurikuler', img: '/images/pmr.webp' },
            { title: 'Bengkel Servis Sepeda Motor TBSM', category: 'Kejuruan TBSM', img: '/images/tbsm.webp' },
            { title: 'Tim Futsal SMKN 1 Pakuan Ratu', category: 'Ekstrakurikuler', img: '/images/futsal.webp' },
            { title: 'Laboratorium Komputer Akuntansi Terpadu', category: 'Kejuruan Akuntansi', img: '/images/akuntansi.webp' },
            { title: 'Studio DKV & Kreativitas Visual Siswa', category: 'Kejuruan DKV', img: '/images/dkv.webp' },
          ].map((item, idx) => (
            <Link
              key={idx}
              to="/galeri"
              className="group relative rounded-2xl overflow-hidden aspect-square bg-slate-900 shadow-sm border border-white/40 block"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                loading="lazy"
              />
              <div className="absolute top-2.5 left-2.5">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/60 backdrop-blur-md text-emerald-300 border border-white/20">
                  {item.category}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end text-white">
                <p className="text-xs font-bold leading-snug drop-shadow-sm">{item.title}</p>
                <div className="flex items-center gap-1 text-[11px] text-emerald-300 font-medium mt-1">
                  <span>Lihat dokumentasi</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 9. CTA PENERIMAAN / INFORMASI */}
      {/* ------------------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-forest-800 text-white p-8 sm:p-14 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl text-center lg:text-left">
            <span className="px-3 py-1 rounded-full bg-forest-700 text-emerald-300 text-xs font-semibold">
              Penerimaan Siswa Baru
            </span>
            <h2 className="editorial-title text-3xl sm:text-4xl font-bold leading-tight">
              Siap Menjadi Bagian dari Generasi Vokasi Unggul SMKN 1 Pakuan Ratu?
            </h2>
            <p className="text-xs sm:text-sm text-cream-200/90 leading-relaxed font-light">
              Daftarkan diri Anda pada program keahlian yang diminati. Fasilitas praktik lengkap, bimbingan instruktur ahli, dan jejaring industri menanti Anda.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 flex-shrink-0">
            <Link
              to="/kontak"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-forest-950 font-bold text-sm shadow-md transition-all text-center"
            >
              Hubungi Panitia PPDB
            </Link>
            <Link
              to="/program-keahlian"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-forest-700/80 hover:bg-forest-700 text-white font-semibold text-sm border border-forest-600 transition-all text-center"
            >
              Pilih Program Keahlian
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
