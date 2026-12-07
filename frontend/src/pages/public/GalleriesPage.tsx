import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import { GalleryItem } from '../../types';
import { Image as ImageIcon, Video, ArrowRight, Layers, Film } from 'lucide-react';
import { formatDate } from '../../lib/utils';
import { SkeletonNewsGrid } from '../../components/ui/Skeleton';

export const GalleriesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const { data: galleries, isLoading } = useQuery<GalleryItem[]>({
    queryKey: ['publicGalleriesList'],
    queryFn: () => api.get('/public/galleries'),
  });

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(
        (galleries || [])
          .map((album) => album.category?.trim())
          .filter((cat): cat is string => Boolean(cat))
      )
    );
    return ['Semua', ...unique];
  }, [galleries]);

  const filteredGalleries = galleries?.filter((album) => {
    if (activeCategory === 'Semua') return true;
    return album.category?.trim() === activeCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="px-3 py-1 rounded-lg bg-emerald-100 text-forest-900 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
          <Film className="w-3.5 h-3.5 text-forest-700" />
          <span>Dokumentasi Visual & Kegiatan Nyata Siswa</span>
        </span>
        <h1 className="editorial-title text-3xl sm:text-5xl font-bold text-forest-900">
          Galeri & Album Dokumentasi
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
          Kumpulan momen autentik proses pembelajaran praktik, ekstrakurikuler (Paskibra, PMR, Futsal, Tari), serta sarana prasarana resmi SMK Negeri 1 Pakuan Ratu.
        </p>
      </div>

      {/* Filter Tabs Glassmorphism */}
      <div className="flex items-center justify-center gap-2 flex-wrap p-2 rounded-2xl bg-white/40 backdrop-blur-md border border-white/40 shadow-sm max-w-4xl mx-auto">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-forest-800 text-white shadow-sm'
                  : 'text-gray-600 hover:text-forest-900 hover:bg-forest-50/60'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Galleries Grid */}
      {isLoading ? (
        <SkeletonNewsGrid count={6} />
      ) : !filteredGalleries?.length ? (
        <div className="text-center py-20 bg-white/60 backdrop-blur-md rounded-3xl border border-white/40 shadow-sm p-8">
          <Layers className="w-10 h-10 text-gray-400 mx-auto mb-3" />
          <p className="text-base font-bold text-gray-800">Belum ada album pada kategori ini.</p>
          <button
            onClick={() => setActiveCategory('Semua')}
            className="mt-3 text-xs font-bold text-forest-800 underline"
          >
            Tampilkan Semua Album
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGalleries.map((album) => {
            const isVideoAlbum = album.category === 'Video Dokumentasi';
            const coverImage =
              album.coverUrl ||
              album.items?.[0]?.media?.url ||
              '/images/gerbang_sekolah.webp';

            const itemCount = album._count?.items || album.items?.length || 0;

            return (
              <Link
                key={album.id}
                to={`/galeri/${album.slug}`}
                className="group rounded-3xl bg-white/70 backdrop-blur-md border border-white/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-60 overflow-hidden bg-forest-950">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={coverImage}
                      alt={album.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-black/20" />

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-forest-900/80 backdrop-blur-md text-white text-[10px] font-bold shadow-xs">
                        {album.category}
                      </span>
                      {isVideoAlbum && (
                        <span className="px-2.5 py-1 rounded-full bg-rose-600/90 backdrop-blur-md text-white text-[10px] font-bold shadow-xs flex items-center gap-1">
                          <Video className="w-3 h-3" />
                          <span>Video</span>
                        </span>
                      )}
                    </div>

                    {/* Item count badge */}
                    {itemCount > 0 && (
                      <div className="absolute bottom-4 right-4">
                        <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-cream-200 text-[11px] font-medium flex items-center gap-1">
                          {isVideoAlbum ? <Video className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
                          <span>{itemCount} Media</span>
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 space-y-2">
                    <span className="text-[11px] text-gray-400 block font-medium">
                      {formatDate(album.createdAt)}
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-gray-900 leading-snug group-hover:text-forest-700 transition-colors">
                      {album.title}
                    </h2>
                    {album.description && (
                      <p className="text-xs text-gray-600 leading-relaxed font-light line-clamp-2">
                        {album.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between text-xs font-semibold text-forest-800 group-hover:text-emerald-700">
                  <span>{isVideoAlbum ? 'Putar Video Dokumentasi' : 'Buka & Lihat Seluruh Foto'}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
