import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import { GalleryItem } from '../../types';
import { ArrowLeft, X, ZoomIn, Play, Video, Image as ImageIcon, Loader2 } from 'lucide-react';

export const GalleryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [selectedMedia, setSelectedMedia] = useState<{
    url: string;
    caption?: string | null;
    mimeType?: string;
  } | null>(null);

  const { data: gallery, isLoading, isError } = useQuery<GalleryItem>({
    queryKey: ['publicGalleryDetail', slug],
    queryFn: () => api.get(`/public/galleries/${slug}`),
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-28 text-forest-800">
        <Loader2 className="w-8 h-8 animate-spin text-forest-600" />
        <p className="text-xs font-medium text-gray-500 mt-3">Memuat album foto & video...</p>
      </div>
    );
  }

  if (isError || !gallery) {
    return <Navigate to="/galeri" replace />;
  }

  // Gabungkan foto: sertakan coverUrl sebagai foto utama jika belum ada di dalam daftar items
  const photos = [...(gallery.items || [])];
  if (gallery.coverUrl && !photos.some((p) => p.media?.url === gallery.coverUrl)) {
    photos.unshift({
      id: `cover-${gallery.id}`,
      caption: gallery.title,
      orderIndex: -1,
      media: {
        id: 'cover',
        filename: 'cover.jpg',
        originalName: gallery.title,
        url: gallery.coverUrl,
        mimeType: 'image/jpeg',
        sizeBytes: 0,
        createdAt: gallery.createdAt,
      },
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Back Link */}
      <div>
        <Link
          to="/galeri"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/60 backdrop-blur-md border border-white/60 text-xs font-semibold text-forest-800 hover:text-forest-950 transition-colors shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Semua Galeri & Video</span>
        </Link>
      </div>

      {/* Album Info */}
      <div className="space-y-3 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-forest-100 text-forest-800 text-[11px] font-bold">
            {gallery.category}
          </span>
          <span className="text-xs text-gray-500">
            {photos.length} Media Terarsip
          </span>
        </div>
        <h1 className="editorial-title text-3xl sm:text-5xl font-bold text-forest-950">
          {gallery.title}
        </h1>
        {gallery.description && (
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
            {gallery.description}
          </p>
        )}
      </div>

      {/* Media Grid */}
      {!photos.length ? (
        <div className="text-center py-20 bg-white/60 backdrop-blur-md rounded-3xl border border-white/40 shadow-sm p-8">
          <p className="text-base font-bold text-gray-800">Belum ada media dalam album ini.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((item) => {
            const isVideo =
              item.media.mimeType?.startsWith('video/') ||
              item.media.url.toLowerCase().endsWith('.mp4');

            return (
              <div
                key={item.id}
                onClick={() =>
                  setSelectedMedia({
                    url: item.media.url,
                    caption: item.caption,
                    mimeType: item.media.mimeType,
                  })
                }
                className="group relative rounded-3xl overflow-hidden aspect-square bg-forest-950 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {isVideo ? (
                  <div className="relative w-full h-full bg-black">
                    <video
                      src={item.media.url}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
                      preload="metadata"
                      muted
                      playsInline
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-rose-600/90 backdrop-blur-md text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-white ml-0.5" />
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold flex items-center gap-1">
                        <Video className="w-3 h-3 text-rose-400" />
                        <span>Video</span>
                      </span>
                    </div>
                  </div>
                ) : (
                  <img
                    loading="lazy"
                    decoding="async"
                    src={item.media.url}
                    alt={item.caption || gallery.title}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end text-white">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold leading-snug line-clamp-2">
                      {item.caption || item.media.originalName}
                    </p>
                    {isVideo ? (
                      <Play className="w-5 h-5 text-rose-400 flex-shrink-0 ml-2" />
                    ) : (
                      <ZoomIn className="w-5 h-5 text-emerald-300 flex-shrink-0 ml-2" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedMedia && (
        <div
          onClick={() => setSelectedMedia(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <button
            onClick={() => setSelectedMedia(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
            aria-label="Tutup media"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl max-h-[85vh] w-full flex flex-col items-center"
          >
            {selectedMedia.mimeType?.startsWith('video/') ||
            selectedMedia.url.toLowerCase().endsWith('.mp4') ? (
              <video
                controls
                autoPlay
                src={selectedMedia.url}
                className="max-h-[75vh] w-auto max-w-full rounded-2xl shadow-2xl bg-black"
              />
            ) : (
              <img
                loading="lazy"
                decoding="async"
                src={selectedMedia.url}
                alt={selectedMedia.caption || 'Foto Galeri'}
                className="max-h-[75vh] w-auto object-contain rounded-2xl shadow-2xl"
              />
            )}
            {selectedMedia.caption && (
              <p className="text-xs sm:text-sm text-cream-200 mt-4 text-center font-medium max-w-2xl px-4">
                {selectedMedia.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
