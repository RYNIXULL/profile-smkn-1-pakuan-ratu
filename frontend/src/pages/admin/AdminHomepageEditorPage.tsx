import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../lib/api';
import { HomepageSection } from '../../types';
import {
  Save,
  SlidersHorizontal,
  Loader2,
  Award,
  Image as ImageIcon,
  Eye,
  ArrowRight,
  BookOpen,
  Check,
} from 'lucide-react';
import { toast } from '../../stores/toastStore';
import { ImageUploadInput } from '../../components/ui/ImageUploadInput';

const BANNER_PRESETS = [
  { label: 'Gerbang Utama', url: '/images/hero_school.webp' },
  { label: 'Lingkungan Sekolah', url: '/images/campus.webp' },
  { label: 'Praktik Pertanian ATPH', url: '/images/pertanian.webp' },
  { label: 'Farm Peternakan', url: '/images/peternakan.webp' },
  { label: 'Laboratorium Akuntansi', url: '/images/akuntansi.webp' },
  { label: 'Studio Kreatif DKV', url: '/images/dkv.webp' },
  { label: 'Bengkel Servis TBSM', url: '/images/tbsm.webp' },
];

export const AdminHomepageEditorPage: React.FC = () => {
  const queryClient = useQueryClient();

  const { data: sections, isLoading } = useQuery<HomepageSection[]>({
    queryKey: ['adminHomepageSections'],
    queryFn: () => api.get('/admin/homepage'),
  });

  // Hero section states
  const [heroTitle, setHeroTitle] = useState('Berakar Kuat, Tumbuh Hebat');
  const [heroSubtitle, setHeroSubtitle] = useState(
    'Pusat Keunggulan Pendidikan Vokasi SMKN 1 Pakuan Ratu membina generasi muda yang terampil, berkarakter mulia, dan siap berkarya nyata di dunia industri modern.'
  );
  const [heroBadgeText, setHeroBadgeText] = useState(
    'Pusat Keunggulan Pendidikan Vokasi SMKN 1 Pakuan Ratu'
  );
  const [heroBannerUrl, setHeroBannerUrl] = useState('/images/hero_school.webp');
  const [heroBannerOpacity, setHeroBannerOpacity] = useState(0.35);
  const [primaryCtaText, setPrimaryCtaText] = useState('Jelajahi Sekolah');
  const [primaryCtaLink, setPrimaryCtaLink] = useState('#identitas-sekolah');
  const [secondaryCtaText, setSecondaryCtaText] = useState('5 Program Keahlian');
  const [secondaryCtaLink, setSecondaryCtaLink] = useState('/program-keahlian');

  useEffect(() => {
    if (sections) {
      const hero = sections.find((s) => s.sectionKey === 'hero');
      if (hero) {
        if (hero.title) setHeroTitle(hero.title);
        if (hero.subtitle) {
          // Ganti 'Kabupaten Way Kanan' jika masih tersisa
          setHeroSubtitle(
            hero.subtitle.replace(/Kabupaten Way Kanan/gi, 'SMKN 1 Pakuan Ratu')
          );
        }
        if (hero.content) {
          try {
            const data = JSON.parse(hero.content);
            if (data.imageUrl) setHeroBannerUrl(data.imageUrl);
            if (typeof data.imageOpacity === 'number') setHeroBannerOpacity(data.imageOpacity);
            if (data.badgeText) {
              setHeroBadgeText(
                data.badgeText.replace(/Kabupaten Way Kanan/gi, 'SMKN 1 Pakuan Ratu')
              );
            } else if (data.statsTag) {
              setHeroBadgeText(
                data.statsTag.replace(/Kabupaten Way Kanan/gi, 'SMKN 1 Pakuan Ratu')
              );
            }
            if (data.primaryCtaText) setPrimaryCtaText(data.primaryCtaText);
            if (data.primaryCtaLink) setPrimaryCtaLink(data.primaryCtaLink);
            if (data.secondaryCtaText) setSecondaryCtaText(data.secondaryCtaText);
            if (data.secondaryCtaLink) setSecondaryCtaLink(data.secondaryCtaLink);
          } catch {
            // ignore JSON parse error
          }
        }
      }
    }
  }, [sections]);

  const saveHeroMutation = useMutation({
    mutationFn: () =>
      api.put('/admin/homepage/hero', {
        title: heroTitle,
        subtitle: heroSubtitle,
        content: JSON.stringify({
          imageUrl: heroBannerUrl,
          imageOpacity: Number(heroBannerOpacity),
          badgeText: heroBadgeText,
          statsTag: heroBadgeText,
          primaryCtaText,
          primaryCtaLink,
          secondaryCtaText,
          secondaryCtaLink,
        }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminHomepageSections'] });
      queryClient.invalidateQueries({ queryKey: ['homepageSections'] });
      toast.success('Pengaturan banner dan teks Hero beranda berhasil disimpan.');
    },
    onError: (err: any) => {
      toast.error(err.message || 'Gagal menyimpan seksi hero.');
    },
  });

  const handleSaveHero = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroTitle.trim()) {
      toast.error('Judul Hero tidak boleh kosong.');
      return;
    }
    saveHeroMutation.mutate();
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-forest-800">
        <Loader2 className="w-8 h-8 animate-spin text-forest-600" />
        <p className="text-xs font-medium text-gray-500 mt-3">Memuat pengaturan beranda...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl pb-16">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Pengaturan Beranda (Homepage)</h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Sesuaikan foto latar banner utama, tingkat kecerahan, judul headline, dan teks lencana resmi SMKN 1 Pakuan Ratu.
        </p>
      </div>

      {/* Hero Section Card */}
      <form onSubmit={handleSaveHero} className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-100 shadow-xs space-y-8">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-emerald-700" />
            <div>
              <h3 className="text-base font-bold text-gray-900">Banner & Hero Section Utama</h3>
              <p className="text-[11px] text-gray-500">Konfigurasi visual dan pesan pertama yang dilihat pengunjung.</p>
            </div>
          </div>
          <button
            type="submit"
            disabled={saveHeroMutation.isPending}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold shadow-xs transition-all disabled:opacity-50"
          >
            {saveHeroMutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{saveHeroMutation.isPending ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
          </button>
        </div>

        {/* 1. Pengaturan Foto Banner & Presets */}
        <div className="space-y-4">
          <label className="block text-xs font-bold text-gray-800">
            Foto Banner Latar (Background Hero)
          </label>

          <ImageUploadInput
            value={heroBannerUrl}
            onChange={(url) => setHeroBannerUrl(url)}
            label="Unggah Foto Banner Baru"
            helperText="Pilih foto dari komputer atau masukkan URL. Format gambar JPG, PNG, atau WebP resolusi tinggi."
            aspectRatio="wide"
          />

          {/* Preset Buttons */}
          <div className="space-y-2 pt-1">
            <span className="text-[11px] font-semibold text-gray-600 block">
              Atau pilih cepat dari koleksi foto dokumentasi sekolah:
            </span>
            <div className="flex flex-wrap gap-2">
              {BANNER_PRESETS.map((preset) => {
                const isSelected = heroBannerUrl === preset.url;
                return (
                  <button
                    type="button"
                    key={preset.url}
                    onClick={() => setHeroBannerUrl(preset.url)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-forest-800 text-white border-forest-800 shadow-xs'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                    <span>{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2. Slider Penyesuaian Kecerahan / Opasitas Gambar */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-gray-100 space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-gray-800">
              Penyesuaian Kecerahan / Kegelapan Foto (Opasitas)
            </label>
            <span className="px-2.5 py-0.5 rounded-md bg-forest-800 text-white text-xs font-bold">
              {Math.round(heroBannerOpacity * 100)}%
            </span>
          </div>
          <input
            type="range"
            min="0.15"
            max="0.85"
            step="0.05"
            value={heroBannerOpacity}
            onChange={(e) => setHeroBannerOpacity(parseFloat(e.target.value))}
            className="w-full accent-forest-700 cursor-pointer"
          />
          <p className="text-[11px] text-gray-500">
            Rekomendasi 30% - 40% agar teks judul putih terlihat kontras, elegan, dan nyaman dibaca pengunjung.
          </p>
        </div>

        {/* 3. Live Preview Card */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
            <Eye className="w-4 h-4 text-emerald-700" />
            <span>Pratinjau Langsung Tampilan Banner (Live Preview)</span>
          </div>

          <div className="relative rounded-2xl overflow-hidden bg-forest-950 text-white p-6 sm:p-10 shadow-lg min-h-[220px] flex flex-col justify-center items-center text-center">
            {/* Background Layer with User's Chosen Opacity */}
            <div className="absolute inset-0 z-0">
              <img
                src={heroBannerUrl || '/images/hero_school.webp'}
                alt="Pratinjau Banner"
                className="w-full h-full object-cover"
                style={{ opacity: heroBannerOpacity }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/80 to-forest-900/40" />
            </div>

            {/* Content Layer */}
            <div className="relative z-10 max-w-xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-800/80 border border-emerald-500/30 text-emerald-300 text-[10px] font-semibold backdrop-blur-md">
                <Award className="w-3 h-3 text-emerald-400" />
                <span>{heroBadgeText || 'Pusat Keunggulan Pendidikan Vokasi SMKN 1 Pakuan Ratu'}</span>
              </div>
              <h4 className="editorial-title text-xl sm:text-2xl font-bold text-white leading-tight">
                {heroTitle || 'Berakar Kuat, Tumbuh Hebat'}
              </h4>
              <p className="text-[11px] text-cream-200/90 leading-relaxed font-light line-clamp-2">
                {heroSubtitle}
              </p>
              <div className="flex items-center justify-center gap-2 pt-2">
                <span className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-[11px] font-semibold shadow-xs">
                  {primaryCtaText || 'Jelajahi Sekolah'}
                </span>
                <span className="px-4 py-2 rounded-lg bg-white/10 text-white text-[11px] font-semibold border border-white/20">
                  {secondaryCtaText || '5 Program Keahlian'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Teks Lencana (Badge), Headline, Subjudul */}
        <div className="space-y-4 pt-2 border-t border-gray-100">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Teks Lencana Header (Badge) *
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={heroBadgeText}
                onChange={(e) => setHeroBadgeText(e.target.value)}
                placeholder="Pusat Keunggulan Pendidikan Vokasi SMKN 1 Pakuan Ratu"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-forest-700"
              />
              <Award className="w-4 h-4 text-emerald-700 absolute left-3 top-3 pointer-events-none" />
            </div>
            <p className="text-[11px] text-gray-500 mt-1">
              Menampilkan identitas SMKN 1 Pakuan Ratu dengan ikon penghargaan resmi.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Judul Utama Hero (Headline) *
            </label>
            <input
              type="text"
              required
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
              placeholder="Berakar Kuat, Tumbuh Hebat"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-forest-700 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Subjudul / Penjelasan Hero
            </label>
            <textarea
              rows={3}
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              placeholder="Pusat Keunggulan Pendidikan Vokasi SMKN 1 Pakuan Ratu membina generasi muda yang terampil, berkarakter mulia, dan siap berkarya nyata di dunia industri modern."
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-forest-700 leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Teks Tombol Aksi Utama (CTA 1)
              </label>
              <input
                type="text"
                value={primaryCtaText}
                onChange={(e) => setPrimaryCtaText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-forest-700"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Tautan Tombol Aksi Utama
              </label>
              <input
                type="text"
                value={primaryCtaLink}
                onChange={(e) => setPrimaryCtaLink(e.target.value)}
                placeholder="#identitas-sekolah"
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-forest-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Teks Tombol Aksi Kedua (CTA 2)
              </label>
              <input
                type="text"
                value={secondaryCtaText}
                onChange={(e) => setSecondaryCtaText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-forest-700"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Tautan Tombol Aksi Kedua
              </label>
              <input
                type="text"
                value={secondaryCtaLink}
                onChange={(e) => setSecondaryCtaLink(e.target.value)}
                placeholder="/program-keahlian"
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-forest-700"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-end">
          <button
            type="submit"
            disabled={saveHeroMutation.isPending}
            className="flex items-center gap-1.5 px-6 py-3 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold shadow-xs transition-all disabled:opacity-50"
          >
            {saveHeroMutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{saveHeroMutation.isPending ? 'Menyimpan...' : 'Simpan Semua Pengaturan'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
