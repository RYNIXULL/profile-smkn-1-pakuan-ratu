import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Search,
  History,
  Target,
  GraduationCap,
  Users,
  Briefcase,
  Phone,
  Newspaper,
  Calendar,
  Award,
  ArrowRight,
  ShieldCheck,
  Download,
  Image as ImageIcon,
} from 'lucide-react';

type ActiveDropdown = 'profil' | 'program' | 'kabar' | 'layanan' | null;

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<ActiveDropdown>(null);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>('profil');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  // Handle ESC key to close any open dropdowns or mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMouseEnter = (menu: ActiveDropdown) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const toggleDropdown = (menu: ActiveDropdown) => {
    setActiveDropdown((prev) => (prev === menu ? null : menu));
  };

  const toggleMobileSection = (section: string) => {
    setMobileExpandedSection((prev) => (prev === section ? null : section));
  };

  // Route active state helpers (Single Consistent Soft Green `#DCECE3` Active State)
  const isBerandaActive = location.pathname === '/';

  const isProfilActive =
    location.pathname.startsWith('/profil') ||
    location.pathname === '/guru' ||
    location.pathname === '/fasilitas';

  const isProgramActive = location.pathname.startsWith('/program-keahlian');

  const isKabarActive =
    location.pathname.startsWith('/berita') ||
    location.pathname.startsWith('/agenda') ||
    location.pathname.startsWith('/prestasi') ||
    location.pathname.startsWith('/pengumuman') ||
    location.pathname.startsWith('/galeri');

  const isLayananActive =
    location.pathname.startsWith('/ppdb') ||
    location.pathname.startsWith('/bkk') ||
    location.pathname.startsWith('/kontak') ||
    location.pathname.startsWith('/unduhan');

  return (
    <header className="sticky top-0 z-50 h-20 bg-white/90 backdrop-blur-md border-b border-gray-200/70 transition-colors">
      <div className="max-w-[1180px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* ========================================================================= */}
        {/* 1. ANCHOR IDENTITAS SEKOLAH DI SISI KIRI (TETAP KONSISTEN) */}
        {/* ========================================================================= */}
        <Link
          to="/"
          className="flex items-center gap-3 group min-w-0 flex-shrink-0"
          aria-label="Kembali ke Beranda SMKN 1 Pakuan Ratu"
        >
          <div className="w-10 h-10 rounded-xl bg-forest-50 border border-forest-100 p-1 flex items-center justify-center shadow-2xs group-hover:border-[#164B3A]/30 transition-colors flex-shrink-0">
            <img
              src="/images/logo/logo-sekolah.webp"
              alt="Logo Resmi SMKN 1 Pakuan Ratu"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[14px] sm:text-[15px] font-bold text-[#164B3A] tracking-tight leading-tight group-hover:text-emerald-800 transition-colors truncate">
              SMKN 1 PAKUAN RATU
            </span>
            <span className="text-[10px] font-medium text-gray-500 tracking-wider uppercase mt-0.5 truncate hidden sm:block">
              Kabupaten Way Kanan • Lampung
            </span>
          </div>
        </Link>

        {/* ========================================================================= */}
        {/* 2. KELOMPOK NAVIGASI VISUAL KONSISTEN (TENGAH / DESKTOP) */}
        {/* ========================================================================= */}
        <nav
          className="hidden lg:flex items-center gap-1.5 text-xs font-medium text-gray-700"
          aria-label="Navigasi Utama"
        >
          {/* Beranda */}
          <Link
            to="/"
            className={`px-3 py-2 rounded-xl transition-colors ${
              isBerandaActive
                ? 'bg-[#DCECE3] text-[#164B3A] font-semibold'
                : 'hover:text-[#164B3A] hover:bg-[#DCECE3]/40'
            }`}
          >
            Beranda
          </Link>

          {/* Profil */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter('profil')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('profil')}
              aria-expanded={activeDropdown === 'profil'}
              aria-haspopup="true"
              aria-label="Menu Profil Sekolah"
              className={`flex items-center gap-1 px-3 py-2 rounded-xl transition-colors ${
                isProfilActive || activeDropdown === 'profil'
                  ? 'bg-[#DCECE3] text-[#164B3A] font-semibold'
                  : 'hover:text-[#164B3A] hover:bg-[#DCECE3]/40'
              }`}
            >
              <span>Profil</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === 'profil' ? 'rotate-180 text-[#164B3A]' : 'text-gray-400'
                }`}
              />
            </button>

            <div
              className={`absolute top-full left-0 w-72 pt-2 z-50 transition-all duration-200 ease-out transform ${
                activeDropdown === 'profil'
                  ? 'opacity-100 translate-y-0 visible pointer-events-auto'
                  : 'opacity-0 -translate-y-1 invisible pointer-events-none'
              }`}
            >
              <div className="p-2 bg-white/95 backdrop-blur-md border border-gray-200/80 shadow-lg rounded-2xl space-y-0.5">
                <Link
                  to="/profil/sejarah"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#164B3A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DCECE3] transition-colors">
                    <History className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Sejarah
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Perjalanan pendirian sekolah
                    </div>
                  </div>
                </Link>

                <Link
                  to="/profil/visi-misi"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#164B3A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DCECE3] transition-colors">
                    <Target className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Visi &amp; Misi
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Arah &amp; komitmen mutu pendidikan
                    </div>
                  </div>
                </Link>

                <Link
                  to="/profil/sambutan-kepala-sekolah"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#164B3A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DCECE3] transition-colors">
                    <GraduationCap className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Identitas Sekolah
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Sambutan kepala sekolah &amp; profil resmi
                    </div>
                  </div>
                </Link>

                <Link
                  to="/guru"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#164B3A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DCECE3] transition-colors">
                    <Users className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Guru &amp; Tenaga Kependidikan
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Direktori dewan pendidik GTK
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Program Keahlian */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter('program')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('program')}
              aria-expanded={activeDropdown === 'program'}
              aria-haspopup="true"
              aria-label="Menu Program Keahlian"
              className={`flex items-center gap-1 px-3 py-2 rounded-xl transition-colors ${
                isProgramActive || activeDropdown === 'program'
                  ? 'bg-[#DCECE3] text-[#164B3A] font-semibold'
                  : 'hover:text-[#164B3A] hover:bg-[#DCECE3]/40'
              }`}
            >
              <span>Program Keahlian</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === 'program' ? 'rotate-180 text-[#164B3A]' : 'text-gray-400'
                }`}
              />
            </button>

            <div
              className={`absolute top-full left-0 w-80 pt-2 z-50 transition-all duration-200 ease-out transform ${
                activeDropdown === 'program'
                  ? 'opacity-100 translate-y-0 visible pointer-events-auto'
                  : 'opacity-0 -translate-y-1 invisible pointer-events-none'
              }`}
            >
              <div className="p-2 bg-white/95 backdrop-blur-md border border-gray-200/80 shadow-lg rounded-2xl space-y-0.5">
                <Link
                  to="/program-keahlian"
                  className="flex items-center justify-between px-3 py-2 mb-1 rounded-xl bg-forest-50/60 hover:bg-[#DCECE3]/50 text-xs font-bold text-[#164B3A] transition-colors"
                >
                  <span>Semua Jurusan Kejuruan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  to="/program-keahlian/dkv"
                  className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <img
                    src="/images/logo-jurusan/dkv.webp"
                    alt="Logo DKV"
                    className="w-7 h-7 object-contain flex-shrink-0"
                  />
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Desain Komunikasi Visual
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Multimedia, animasi &amp; desain grafis
                    </div>
                  </div>
                </Link>

                <Link
                  to="/program-keahlian/tbsm"
                  className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <img
                    src="/images/logo-jurusan/tbsm.webp"
                    alt="Logo TBSM"
                    className="w-7 h-7 object-contain flex-shrink-0"
                  />
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Teknik Bisnis Sepeda Motor
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Teknologi otomotif roda dua
                    </div>
                  </div>
                </Link>

                <Link
                  to="/program-keahlian/akuntansi-bisnis-digital"
                  className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <img
                    src="/images/logo-jurusan/akuntansi.webp"
                    alt="Logo Akuntansi"
                    className="w-7 h-7 object-contain flex-shrink-0"
                  />
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Akuntansi &amp; Bisnis Digital
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Finansial &amp; e-commerce
                    </div>
                  </div>
                </Link>

                <Link
                  to="/program-keahlian/pertanian"
                  className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <img
                    src="/images/logo-jurusan/pertanian.webp"
                    alt="Logo Pertanian"
                    className="w-7 h-7 object-contain flex-shrink-0"
                  />
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Agribisnis Tanaman (ATPH)
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Hortikultura &amp; smart farming
                    </div>
                  </div>
                </Link>

                <Link
                  to="/program-keahlian/peternakan"
                  className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <img
                    src="/images/logo-jurusan/peternakan.webp"
                    alt="Logo Peternakan"
                    className="w-7 h-7 object-contain flex-shrink-0"
                  />
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Agribisnis Ternak (ATR)
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Ruminansia &amp; produksi pakan
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Kabar & Prestasi */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter('kabar')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('kabar')}
              aria-expanded={activeDropdown === 'kabar'}
              aria-haspopup="true"
              aria-label="Menu Kabar dan Prestasi"
              className={`flex items-center gap-1 px-3 py-2 rounded-xl transition-colors ${
                isKabarActive || activeDropdown === 'kabar'
                  ? 'bg-[#DCECE3] text-[#164B3A] font-semibold'
                  : 'hover:text-[#164B3A] hover:bg-[#DCECE3]/40'
              }`}
            >
              <span>Kabar &amp; Prestasi</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === 'kabar' ? 'rotate-180 text-[#164B3A]' : 'text-gray-400'
                }`}
              />
            </button>

            <div
              className={`absolute top-full left-0 w-72 pt-2 z-50 transition-all duration-200 ease-out transform ${
                activeDropdown === 'kabar'
                  ? 'opacity-100 translate-y-0 visible pointer-events-auto'
                  : 'opacity-0 -translate-y-1 invisible pointer-events-none'
              }`}
            >
              <div className="p-2 bg-white/95 backdrop-blur-md border border-gray-200/80 shadow-lg rounded-2xl space-y-0.5">
                <Link
                  to="/berita"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#164B3A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DCECE3] transition-colors">
                    <Newspaper className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Berita
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Warta publikasi kegiatan terkini
                    </div>
                  </div>
                </Link>

                <Link
                  to="/agenda"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#164B3A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DCECE3] transition-colors">
                    <Calendar className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Agenda
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Kalender acara &amp; kegiatan sekolah
                    </div>
                  </div>
                </Link>

                <Link
                  to="/prestasi"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#164B3A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DCECE3] transition-colors">
                    <Award className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Prestasi
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Capaian kejuaraan siswa &amp; guru
                    </div>
                  </div>
                </Link>

                <Link
                  to="/galeri"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#164B3A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DCECE3] transition-colors">
                    <ImageIcon className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Galeri &amp; Dokumentasi
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Album foto kegiatan &amp; praktik sekolah
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Layanan & Mitra */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter('layanan')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('layanan')}
              aria-expanded={activeDropdown === 'layanan'}
              aria-haspopup="true"
              aria-label="Menu Layanan dan Mitra"
              className={`flex items-center gap-1 px-3 py-2 rounded-xl transition-colors ${
                isLayananActive || activeDropdown === 'layanan'
                  ? 'bg-[#DCECE3] text-[#164B3A] font-semibold'
                  : 'hover:text-[#164B3A] hover:bg-[#DCECE3]/40'
              }`}
            >
              <span>Layanan &amp; Mitra</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === 'layanan' ? 'rotate-180 text-[#164B3A]' : 'text-gray-400'
                }`}
              />
            </button>

            {/* Positioned right-0 to guarantee it never overflows viewport */}
            <div
              className={`absolute top-full right-0 w-72 pt-2 z-50 transition-all duration-200 ease-out transform ${
                activeDropdown === 'layanan'
                  ? 'opacity-100 translate-y-0 visible pointer-events-auto'
                  : 'opacity-0 -translate-y-1 invisible pointer-events-none'
              }`}
            >
              <div className="p-2 bg-white/95 backdrop-blur-md border border-gray-200/80 shadow-lg rounded-2xl space-y-0.5">
                <Link
                  to="/ppdb"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#164B3A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DCECE3] transition-colors">
                    <GraduationCap className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Informasi PPDB
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Alur pendaftaran peserta didik baru
                    </div>
                  </div>
                </Link>

                <Link
                  to="/bkk"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#164B3A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DCECE3] transition-colors">
                    <Briefcase className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Kerja Sama
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Bursa Kerja Khusus &amp; mitra industri
                    </div>
                  </div>
                </Link>

                <Link
                  to="/kontak"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#DCECE3]/40 text-gray-700 hover:text-[#164B3A] transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#164B3A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DCECE3] transition-colors">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900 group-hover:text-[#164B3A]">
                      Kontak
                    </div>
                    <div className="text-[10px] text-gray-500">
                      Alamat, peta lokasi &amp; layanan aduan
                    </div>
                  </div>
                </Link>

                <div className="border-t border-gray-100 my-1 pt-1">
                  <Link
                    to="/unduhan"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#DCECE3]/30 text-gray-600 hover:text-[#164B3A] text-xs font-medium transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-gray-400" />
                    <span>Pusat Berkas &amp; Unduhan</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* ========================================================================= */}
        {/* 3. PENCARIAN BERADA DI KANAN DENGAN UKURAN COMPACT (SEARCH OVERLAY) */}
        {/* ========================================================================= */}
        <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-global-search'))}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-gray-700 hover:text-[#164B3A] hover:bg-[#DCECE3]/50 border border-gray-200/80 transition-all group"
            aria-label="Buka Pencarian Sekolah (Ctrl+K)"
            title="Pencarian Cepat (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#164B3A] transition-colors" />
            <span>Cari</span>
            <kbd className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-sans font-medium text-gray-500 bg-gray-100/90 border border-gray-200 rounded">
              Ctrl K
            </kbd>
          </button>
        </div>

        {/* ========================================================================= */}
        {/* 4. TAMPILAN MOBILE (HAMBURGER DI KANAN, BERUBAH MENJADI DRAWER) */}
        {/* ========================================================================= */}
        <div className="flex lg:hidden items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-global-search'))}
            className="p-2 rounded-xl text-gray-700 hover:text-[#164B3A] hover:bg-[#DCECE3]/40 border border-gray-200/70 transition-colors"
            aria-label="Buka Pencarian Cepat"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-[#164B3A] hover:bg-[#DCECE3]/40 border border-gray-200/70 transition-colors"
            aria-label={mobileMenuOpen ? 'Tutup Menu Navigasi' : 'Buka Menu Navigasi'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. MOBILE NAVIGATION DRAWER (RAPI, TENANG & TIDAK OVERFLOW VIEWPORT) */}
      {/* ========================================================================= */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed top-20 left-0 right-0 bottom-0 bg-black/20 backdrop-blur-xs z-40 animate-fade-in">
          <div className="bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto p-4 space-y-2">
            {/* Direct Home Link */}
            <Link
              to="/"
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                isBerandaActive
                  ? 'bg-[#DCECE3] text-[#164B3A]'
                  : 'text-gray-800 hover:bg-gray-100'
              }`}
            >
              <span>Beranda</span>
            </Link>

            {/* Accordion 1: Profil */}
            <div className="border-t border-gray-100 pt-1">
              <button
                type="button"
                onClick={() => toggleMobileSection('profil')}
                className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl text-xs font-bold text-gray-800 uppercase tracking-wider"
              >
                <span>Profil</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileExpandedSection === 'profil' ? 'rotate-180 text-[#164B3A]' : 'text-gray-400'
                  }`}
                />
              </button>
              {mobileExpandedSection === 'profil' && (
                <div className="pl-3 pr-1 py-1 space-y-1 text-xs">
                  <Link
                    to="/profil/sejarah"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <History className="w-3.5 h-3.5 text-gray-500" />
                    <span>Sejarah</span>
                  </Link>
                  <Link
                    to="/profil/visi-misi"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <Target className="w-3.5 h-3.5 text-gray-500" />
                    <span>Visi &amp; Misi</span>
                  </Link>
                  <Link
                    to="/profil/sambutan-kepala-sekolah"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-gray-500" />
                    <span>Identitas Sekolah</span>
                  </Link>
                  <Link
                    to="/guru"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <Users className="w-3.5 h-3.5 text-gray-500" />
                    <span>Guru &amp; Tenaga Kependidikan</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Accordion 2: Program Keahlian */}
            <div className="border-t border-gray-100 pt-1">
              <button
                type="button"
                onClick={() => toggleMobileSection('program')}
                className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl text-xs font-bold text-gray-800 uppercase tracking-wider"
              >
                <span>Program Keahlian</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileExpandedSection === 'program' ? 'rotate-180 text-[#164B3A]' : 'text-gray-400'
                  }`}
                />
              </button>
              {mobileExpandedSection === 'program' && (
                <div className="pl-3 pr-1 py-1 space-y-1 text-xs">
                  <Link
                    to="/program-keahlian"
                    className="flex items-center justify-between p-2 rounded-lg bg-forest-50 text-[#164B3A] font-semibold"
                  >
                    <span>Semua Jurusan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/program-keahlian/dkv"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <img src="/images/logo-jurusan/dkv.webp" alt="DKV" className="w-4 h-4 object-contain" />
                    <span>Desain Komunikasi Visual (DKV)</span>
                  </Link>
                  <Link
                    to="/program-keahlian/tbsm"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <img src="/images/logo-jurusan/tbsm.webp" alt="TBSM" className="w-4 h-4 object-contain" />
                    <span>Teknik Bisnis Sepeda Motor (TBSM)</span>
                  </Link>
                  <Link
                    to="/program-keahlian/akuntansi-bisnis-digital"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <img src="/images/logo-jurusan/akuntansi.webp" alt="Akuntansi" className="w-4 h-4 object-contain" />
                    <span>Akuntansi &amp; Bisnis Digital</span>
                  </Link>
                  <Link
                    to="/program-keahlian/pertanian"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <img src="/images/logo-jurusan/pertanian.webp" alt="Pertanian" className="w-4 h-4 object-contain" />
                    <span>Agribisnis Tanaman (ATPH)</span>
                  </Link>
                  <Link
                    to="/program-keahlian/peternakan"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <img src="/images/logo-jurusan/peternakan.webp" alt="Peternakan" className="w-4 h-4 object-contain" />
                    <span>Agribisnis Ternak (ATR)</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Accordion 3: Kabar & Prestasi */}
            <div className="border-t border-gray-100 pt-1">
              <button
                type="button"
                onClick={() => toggleMobileSection('kabar')}
                className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl text-xs font-bold text-gray-800 uppercase tracking-wider"
              >
                <span>Kabar &amp; Prestasi</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileExpandedSection === 'kabar' ? 'rotate-180 text-[#164B3A]' : 'text-gray-400'
                  }`}
                />
              </button>
              {mobileExpandedSection === 'kabar' && (
                <div className="pl-3 pr-1 py-1 space-y-1 text-xs">
                  <Link
                    to="/berita"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <Newspaper className="w-3.5 h-3.5 text-gray-500" />
                    <span>Berita</span>
                  </Link>
                  <Link
                    to="/agenda"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <Calendar className="w-3.5 h-3.5 text-gray-500" />
                    <span>Agenda</span>
                  </Link>
                  <Link
                    to="/prestasi"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <Award className="w-3.5 h-3.5 text-gray-500" />
                    <span>Prestasi</span>
                  </Link>
                  <Link
                    to="/galeri"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-gray-500" />
                    <span>Galeri &amp; Dokumentasi</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Accordion 4: Layanan & Mitra */}
            <div className="border-t border-gray-100 pt-1">
              <button
                type="button"
                onClick={() => toggleMobileSection('layanan')}
                className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl text-xs font-bold text-gray-800 uppercase tracking-wider"
              >
                <span>Layanan &amp; Mitra</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileExpandedSection === 'layanan' ? 'rotate-180 text-[#164B3A]' : 'text-gray-400'
                  }`}
                />
              </button>
              {mobileExpandedSection === 'layanan' && (
                <div className="pl-3 pr-1 py-1 space-y-1 text-xs">
                  <Link
                    to="/ppdb"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-gray-500" />
                    <span>Informasi PPDB</span>
                  </Link>
                  <Link
                    to="/bkk"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-gray-500" />
                    <span>Kerja Sama</span>
                  </Link>
                  <Link
                    to="/kontak"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <Phone className="w-3.5 h-3.5 text-gray-500" />
                    <span>Kontak</span>
                  </Link>
                  <Link
                    to="/unduhan"
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#DCECE3]/40 text-gray-700"
                  >
                    <Download className="w-3.5 h-3.5 text-gray-500" />
                    <span>Pusat Berkas &amp; Unduhan</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Footer link in mobile drawer */}
            <div className="border-t border-gray-100 pt-3 mt-2">
              <Link
                to="/admin/login"
                className="flex items-center justify-center gap-1.5 w-full py-2 text-xs font-medium text-gray-500 hover:text-[#164B3A] transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Portal Staf / Pengelola CMS</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
