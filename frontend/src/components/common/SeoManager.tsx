import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://smkn1pakuanratu.web.id';
const SITE_NAME = 'SMKN 1 Pakuan Ratu';

interface RouteSeo {
  title: string;
  description: string;
  noindex?: boolean;
}

const ROUTE_SEO_MAP: Record<string, RouteSeo> = {
  '/': {
    title: `${SITE_NAME} - Berakar pada Potensi, Tumbuh Menuju Masa Depan`,
    description:
      'Website Resmi SMK Negeri 1 Pakuan Ratu, Kabupaten Way Kanan, Lampung. Pusat keunggulan vokasi bidang Pertanian, Peternakan, Akuntansi & Bisnis Digital, DKV, dan TBSM.',
  },
  '/profil': {
    title: `Profil Sekolah | ${SITE_NAME}`,
    description: 'Profil resmi, sejarah, visi misi, dan struktur organisasi SMK Negeri 1 Pakuan Ratu, Way Kanan, Lampung.',
  },
  '/profil/sambutan-kepala-sekolah': {
    title: `Sambutan Kepala Sekolah | ${SITE_NAME}`,
    description: 'Sambutan resmi Kepala SMK Negeri 1 Pakuan Ratu untuk peserta didik, orang tua, alumni, dan masyarakat.',
  },
  '/profil/sejarah': {
    title: `Sejarah Sekolah | ${SITE_NAME}`,
    description: 'Perjalanan sejarah berdirinya dan perkembangan SMK Negeri 1 Pakuan Ratu di Kabupaten Way Kanan, Lampung.',
  },
  '/profil/visi-misi': {
    title: `Visi & Misi | ${SITE_NAME}`,
    description: 'Visi, misi, dan tujuan pendidikan vokasi SMK Negeri 1 Pakuan Ratu dalam mencetak lulusan berdaya saing.',
  },
  '/profil/struktur-organisasi': {
    title: `Struktur Organisasi | ${SITE_NAME}`,
    description: 'Susunan struktur organisasi dan manajemen tata kelola SMK Negeri 1 Pakuan Ratu.',
  },
  '/program-keahlian': {
    title: `Program Keahlian & Jurusan | ${SITE_NAME}`,
    description: 'Daftar lengkap program keahlian dan kompetensi vokasi di SMK Negeri 1 Pakuan Ratu.',
  },
  '/berita': {
    title: `Warta & Berita Sekolah | ${SITE_NAME}`,
    description: 'Berita terbaru, kegiatan siswa, dan informasi terkini seputar SMK Negeri 1 Pakuan Ratu.',
  },
  '/pengumuman': {
    title: `Pengumuman Resmi | ${SITE_NAME}`,
    description: 'Pengumuman resmi sekolah, jadwal akademik, dan informasi penting untuk warga SMK Negeri 1 Pakuan Ratu.',
  },
  '/agenda': {
    title: `Agenda Kegiatan | ${SITE_NAME}`,
    description: 'Jadwal agenda kegiatan akademik dan non-akademik SMK Negeri 1 Pakuan Ratu.',
  },
  '/prestasi': {
    title: `Prestasi Siswa & Sekolah | ${SITE_NAME}`,
    description: 'Deretan prestasi akademik, kejuruan, dan ekstrakurikuler siswa SMK Negeri 1 Pakuan Ratu.',
  },
  '/guru': {
    title: `Direktori Guru & Tenaga Kependidikan | ${SITE_NAME}`,
    description: 'Daftar pendidik dan tenaga kependidikan profesional di SMK Negeri 1 Pakuan Ratu.',
  },
  '/fasilitas': {
    title: `Fasilitas & Sarana Prasarana | ${SITE_NAME}`,
    description: 'Fasilitas laboratorium, bengkel praktik, dan sarana belajar di SMK Negeri 1 Pakuan Ratu.',
  },
  '/galeri': {
    title: `Galeri Foto & Dokumentasi | ${SITE_NAME}`,
    description: 'Dokumentasi foto kegiatan belajar, praktik kejuruan, dan ekstrakurikuler SMK Negeri 1 Pakuan Ratu.',
  },
  '/ppdb': {
    title: `PPDB / SPMB | ${SITE_NAME}`,
    description: 'Informasi Penerimaan Peserta Didik Baru (PPDB / SPMB), jadwal, syarat, dan alur pendaftaran SMK Negeri 1 Pakuan Ratu.',
  },
  '/bkk': {
    title: `Bursa Kerja Khusus (BKK) | ${SITE_NAME}`,
    description: 'Informasi lowongan kerja, penelusuran alumni, dan kerja sama industri Bursa Kerja Khusus SMK Negeri 1 Pakuan Ratu.',
  },
  '/unduhan': {
    title: `Pusat Unduhan Dokumen | ${SITE_NAME}`,
    description: 'Unduh dokumen resmi, kalender akademik, brosur, dan panduan SMK Negeri 1 Pakuan Ratu.',
  },
  '/kontak': {
    title: `Kontak & Lokasi Sekolah | ${SITE_NAME}`,
    description: 'Alamat lengkap, nomor telepon, email resmi, dan formulir kontak SMK Negeri 1 Pakuan Ratu.',
  },
};

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function formatSlugTitle(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export const SeoManager: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;

    let seo: RouteSeo = ROUTE_SEO_MAP[cleanPath];

    if (!seo) {
      if (cleanPath.startsWith('/admin')) {
        seo = {
          title: `CMS Pengelola | ${SITE_NAME}`,
          description: 'Panel Pengelola Konten SMK Negeri 1 Pakuan Ratu.',
          noindex: true,
        };
      } else if (cleanPath.startsWith('/berita/')) {
        const slug = cleanPath.replace('/berita/', '');
        seo = {
          title: `${formatSlugTitle(slug)} | Berita ${SITE_NAME}`,
          description: `Baca berita lengkap ${formatSlugTitle(slug)} di website resmi SMK Negeri 1 Pakuan Ratu.`,
        };
      } else if (cleanPath.startsWith('/program-keahlian/')) {
        const slug = cleanPath.replace('/program-keahlian/', '');
        seo = {
          title: `${formatSlugTitle(slug)} | Program Keahlian ${SITE_NAME}`,
          description: `Profil kompetensi, kurikulum, dan prospek karir program keahlian ${formatSlugTitle(slug)} di SMK Negeri 1 Pakuan Ratu.`,
        };
      } else if (cleanPath.startsWith('/galeri/')) {
        const slug = cleanPath.replace('/galeri/', '');
        seo = {
          title: `${formatSlugTitle(slug)} | Galeri ${SITE_NAME}`,
          description: `Dokumentasi foto kegiatan ${formatSlugTitle(slug)} di SMK Negeri 1 Pakuan Ratu.`,
        };
      } else {
        seo = ROUTE_SEO_MAP['/'];
      }
    }

    document.title = seo.title;
    setMetaTag('name', 'description', seo.description);
    setMetaTag('name', 'robots', seo.noindex ? 'noindex, nofollow' : 'index, follow');
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);
    setCanonical(canonicalUrl);
  }, [pathname]);

  return null;
};
