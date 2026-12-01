import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

const prisma = new PrismaClient();

const ROOT_DIR = path.resolve(__dirname, '../..');
const FOTO_DIR = path.join(ROOT_DIR, 'foto foto');
const BACKEND_UPLOADS = path.join(ROOT_DIR, 'backend/uploads');
const FRONTEND_UPLOADS = path.join(ROOT_DIR, 'frontend/public/uploads');

// Ensure destination directories exist
const dirsToCreate = [
  path.join(BACKEND_UPLOADS, 'gallery'),
  path.join(BACKEND_UPLOADS, 'videos'),
  path.join(BACKEND_UPLOADS, 'posters'),
  path.join(FRONTEND_UPLOADS, 'gallery'),
  path.join(FRONTEND_UPLOADS, 'videos'),
  path.join(FRONTEND_UPLOADS, 'posters'),
];

for (const dir of dirsToCreate) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

interface AlbumConfig {
  title: string;
  slug: string;
  category: string;
  description: string;
  coverFilename: string;
  sources: {
    folder: string;
    files?: string[];
    prefix: string;
    caption: string;
  }[];
}

const albumsConfig: AlbumConfig[] = [
  {
    title: 'Pasukan Pengibar Bendera (Paskibra) SMKN 1 Pakuan Ratu',
    slug: 'paskibra-smkn-1-pakuan-ratu',
    category: 'Ekstrakurikuler',
    description: 'Dokumentasi kegiatan latihan baris berbaris, kepemimpinan, dan upacara bendera resmi oleh anggota Paskibra SMKN 1 Pakuan Ratu.',
    coverFilename: 'paskibra_01.jpg',
    sources: [
      {
        folder: 'Paskibra',
        prefix: 'paskibra',
        caption: 'Kegiatan Baris Berbaris & Upacara Bendera Paskibra SMKN 1 Pakuan Ratu',
      },
    ],
  },
  {
    title: 'Palang Merah Remaja (PMR) Vokasi Siaga Kemanusiaan',
    slug: 'pmr-vokasi-siaga-kemanusiaan',
    category: 'Ekstrakurikuler',
    description: 'Pelatihan pertolongan pertama, kesiapsiagaan bencana, dan aksi sosial kemanusiaan anggota PMR SMKN 1 Pakuan Ratu.',
    coverFilename: 'pmr_01.jpg',
    sources: [
      {
        folder: 'PMR',
        prefix: 'pmr',
        caption: 'Aktivitas Pelatihan & Aksi Sosial PMR SMKN 1 Pakuan Ratu',
      },
    ],
  },
  {
    title: 'Sanggar Seni Tari Tradisional Siswa',
    slug: 'sanggar-seni-tari-tradisional',
    category: 'Ekstrakurikuler',
    description: 'Eksplorasi dan pelestarian tari kreasi daerah Lampung serta tari nusantara oleh siswi sanggar seni tari SMKN 1 Pakuan Ratu.',
    coverFilename: 'tari_01.jpg',
    sources: [
      {
        folder: 'Tari',
        prefix: 'tari',
        caption: 'Latihan Tari Tradisional & Persiapan Busana Adat',
      },
    ],
  },
  {
    title: 'Ekstrakurikuler Olahraga Futsal Siswa',
    slug: 'ekstrakurikuler-futsal-siswa',
    category: 'Ekstrakurikuler',
    description: 'Pembinaan bakat olahraga, kebugaran fisik, kekompakan tim, dan sportivitas siswa dalam cabang olahraga futsal.',
    coverFilename: 'futsal_01.jpg',
    sources: [
      {
        folder: 'Futsal',
        prefix: 'futsal',
        caption: 'Tim Futsal Siswa SMKN 1 Pakuan Ratu',
      },
    ],
  },
  {
    title: 'Praktik Lahan & Budidaya Agribisnis Tanaman (ATPH)',
    slug: 'praktik-lahan-agribisnis-tanaman-atph',
    category: 'Kejuruan & Praktik',
    description: 'Aktivitas praktik budidaya tanaman pangan, hortikultura, pemeliharaan bedengan mulsa, dan greenhouse modern oleh siswa ATPH.',
    coverFilename: 'atph_01.jpg',
    sources: [
      {
        folder: 'Jurusan ATPH',
        prefix: 'atph',
        caption: 'Praktik Lahan & Kebun Hortikultura Siswa ATPH',
      },
      {
        folder: 'Lab Pertanian',
        prefix: 'lab_pertanian',
        caption: 'Laboratorium Pertanian & Perawatan Tanaman Pangan',
      },
    ],
  },
  {
    title: 'Manajemen Pemeliharaan & Farm Agribisnis Ternak',
    slug: 'farm-agribisnis-ternak-unggas-ruminansia',
    category: 'Kejuruan & Praktik',
    description: 'Praktik manajemen kandang, pemantauan kesehatan bibit unggas, biosekuriti, dan perawatan ternak oleh siswa Agribisnis Ternak.',
    coverFilename: 'peternakan_01.jpg',
    sources: [
      {
        folder: 'Lab Peternakan',
        prefix: 'peternakan',
        caption: 'Praktik Pemeliharaan Ternak & Laboratorium Peternakan',
      },
      {
        folder: 'Jurusan Peternakan',
        prefix: 'jurusan_ternak',
        caption: 'Unit Kandang & Pemeliharaan Ternak Sekolah',
      },
    ],
  },
  {
    title: 'Bengkel Servis Sepeda Motor (TBSM) & Fabrikasi Las',
    slug: 'bengkel-servis-motor-tbsm-fabrikasi-las',
    category: 'Kejuruan & Praktik',
    description: 'Perawatan berkala, perbaikan sistem injeksi, tune-up sepeda motor matic, serta pelatihan pengelasan logam di bengkel teknik.',
    coverFilename: 'tbsm_01.jpg',
    sources: [
      {
        folder: 'Bengkel',
        prefix: 'bengkel',
        caption: 'Praktik Servis Kendaraan & Pengelasan Logam Bengkel TBSM',
      },
      {
        folder: 'Jurusan TBSM',
        prefix: 'tbsm',
        caption: 'Siswa & Instruktur Jurusan Teknik Sepeda Motor',
      },
    ],
  },
  {
    title: 'Laboratorium Komputer Akuntansi & Perbankan Digital',
    slug: 'lab-komputer-akuntansi-perbankan-digital',
    category: 'Kejuruan & Praktik',
    description: 'Simulasi pembukuan keuangan, siklus akuntansi berbasis software industri, administrasi perpajakan, dan tata kelola niaga digital.',
    coverFilename: 'akuntansi_01.jpg',
    sources: [
      {
        folder: 'Lab Akuntansi',
        prefix: 'lab_akuntansi',
        caption: 'Praktik Komputer Akuntansi & Transaksi Keuangan Digital',
      },
      {
        folder: 'Jurusan Akuntansi',
        prefix: 'akuntansi',
        caption: 'Pembelajaran Akuntansi Keuangan & Lembaga Perbankan',
      },
    ],
  },
  {
    title: 'Studio Desain Komunikasi Visual (DKV) & Fotografi',
    slug: 'studio-dkv-fotografi-kreatif',
    category: 'Kejuruan & Praktik',
    description: 'Eksplorasi tata cahaya studio, fotografi produk dan model, tipografi, serta kreasi grafis multimedia karya siswa DKV.',
    coverFilename: 'dkv_01.jpg',
    sources: [
      {
        folder: 'Lab DKV',
        prefix: 'dkv',
        caption: 'Sesi Foto Studio & Eksplorasi Desain Komunikasi Visual',
      },
    ],
  },
  {
    title: 'Pelatihan Kejuruan Bahasa Jepang Siswa Vokasi',
    slug: 'pelatihan-kejuruan-bahasa-jepang',
    category: 'Program Unggulan',
    description: 'Program akselerasi kompetensi bahasa, budaya, dan kedisiplinan kerja Jepang untuk membekali siswa menuju magang dan karier global.',
    coverFilename: 'jepang_01.jpg',
    sources: [
      {
        folder: 'Program Bahasa Jepang',
        prefix: 'jepang',
        caption: 'Pelatihan Berbasis Kompetensi Bahasa Jepang Siswa',
      },
    ],
  },
  {
    title: 'Lingkungan Sekolah & Gerbang SMKN 1 Pakuan Ratu',
    slug: 'lingkungan-sekolah-smkn-1-pakuan-ratu',
    category: 'Fasilitas Sekolah',
    description: 'Gerbang utama selamat datang, gedung ruang belajar berwawasan lingkungan asri, dan lapangan upacara SMKN 1 Pakuan Ratu.',
    coverFilename: 'sekolah_01.jpg',
    sources: [
      {
        folder: 'profil',
        prefix: 'sekolah',
        caption: 'Gerbang Utama & Gedung Ruang Belajar SMKN 1 Pakuan Ratu',
      },
    ],
  },
  {
    title: 'Video Dokumentasi: Seni Tari Tradisional Siswa',
    slug: 'video-seni-tari-tradisional',
    category: 'Video Dokumentasi',
    description: 'Koleksi rekaman video penampilan dan latihan sanggar seni tari tradisional siswi SMKN 1 Pakuan Ratu.',
    coverFilename: 'video_tari_cover.jpg',
    sources: [],
  },
  {
    title: 'Video Dokumentasi: Praktik Lahan & Smart Farming Pertanian',
    slug: 'video-lahan-pertanian-smart-farming',
    category: 'Video Dokumentasi',
    description: 'Koleksi video kegiatan praktik budidaya tanaman hortikultura dan suasana kebun praktik SMKN 1 Pakuan Ratu.',
    coverFilename: 'video_pertanian_cover.jpg',
    sources: [],
  },
];

async function main() {
  console.log('🚀 Memulai migrasi dan pemrosesan aset foto & video SMKN 1 Pakuan Ratu...');

  const adminUser = await prisma.user.findFirst();
  const uploaderId = adminUser ? adminUser.id : null;

  // Track created media items per album
  const albumMediaItems: Record<string, { mediaId: string; caption: string; orderIndex: number }[]> = {};

  for (const album of albumsConfig) {
    albumMediaItems[album.slug] = [];
    console.log(`\n📂 Memproses album: ${album.title} (${album.slug})`);

    let itemIndex = 1;

    for (const src of album.sources) {
      const srcFolder = path.join(FOTO_DIR, src.folder);
      if (!fs.existsSync(srcFolder)) continue;

      const files = fs.readdirSync(srcFolder);

      for (const file of files) {
        const ext = path.extname(file).toLowerCase();
        const fullSrcPath = path.join(srcFolder, file);

        // Process images (jpg, jpeg, png, heic)
        if (['.jpg', '.jpeg', '.png', '.heic'].includes(ext)) {
          const destName = `${src.prefix}_${String(itemIndex).padStart(2, '0')}.jpg`;
          const backendDest = path.join(BACKEND_UPLOADS, 'gallery', destName);
          const frontendDest = path.join(FRONTEND_UPLOADS, 'gallery', destName);

          const publicUrl = `/uploads/gallery/${destName}`;

          try {
            if (!fs.existsSync(backendDest)) {
              // Convert and optimize using ffmpeg
              if (ext === '.heic') {
                execSync(`ffmpeg -i "${fullSrcPath}" -vf "scale=1600:-1" -q:v 3 "${backendDest}" -y`, { stdio: 'ignore' });
              } else {
                execSync(`ffmpeg -i "${fullSrcPath}" -vf "scale=1600:-1" -q:v 3 "${backendDest}" -y`, { stdio: 'ignore' });
              }
            }

            if (!fs.existsSync(frontendDest) && fs.existsSync(backendDest)) {
              fs.copyFileSync(backendDest, frontendDest);
            }

            const stats = fs.existsSync(backendDest) ? fs.statSync(backendDest) : null;
            const sizeBytes = stats ? stats.size : 100000;

            // Register into Media table
            let media = await prisma.media.findFirst({ where: { url: publicUrl } });
            if (!media) {
              media = await prisma.media.create({
                data: {
                  filename: destName,
                  originalName: file,
                  path: backendDest,
                  url: publicUrl,
                  mimeType: 'image/jpeg',
                  sizeBytes,
                  altText: `${src.caption} - Foto ${itemIndex}`,
                  caption: `${src.caption} (#${itemIndex})`,
                  uploaderId,
                },
              });
            }

            albumMediaItems[album.slug].push({
              mediaId: media.id,
              caption: `${src.caption} (#${itemIndex})`,
              orderIndex: itemIndex,
            });

            itemIndex++;
          } catch (err) {
            console.warn(`Gagal memproses gambar ${file}:`, err);
          }
        }
      }
    }
  }

  // -------------------------------------------------------------
  // Process Videos: Tari
  // -------------------------------------------------------------
  console.log('\n🎬 Memproses video tari...');
  const tariFolder = path.join(FOTO_DIR, 'Tari');
  if (fs.existsSync(tariFolder)) {
    const tariFiles = fs.readdirSync(tariFolder).filter((f) => f.toLowerCase().endsWith('.mp4'));
    let videoIdx = 1;

    for (const vFile of tariFiles) {
      const srcVideo = path.join(tariFolder, vFile);
      const destVideoName = `tari_video_${String(videoIdx).padStart(2, '0')}.mp4`;
      const posterName = `tari_video_${String(videoIdx).padStart(2, '0')}_poster.jpg`;

      const bVideoDest = path.join(BACKEND_UPLOADS, 'videos', destVideoName);
      const fVideoDest = path.join(FRONTEND_UPLOADS, 'videos', destVideoName);

      const bPosterDest = path.join(BACKEND_UPLOADS, 'posters', posterName);
      const fPosterDest = path.join(FRONTEND_UPLOADS, 'posters', posterName);

      const videoUrl = `/uploads/videos/${destVideoName}`;
      const posterUrl = `/uploads/posters/${posterName}`;

      try {
        if (!fs.existsSync(bVideoDest)) {
          fs.copyFileSync(srcVideo, bVideoDest);
        }
        if (!fs.existsSync(fVideoDest)) {
          fs.copyFileSync(srcVideo, fVideoDest);
        }

        // Generate poster
        if (!fs.existsSync(bPosterDest)) {
          execSync(`ffmpeg -ss 00:00:01 -i "${srcVideo}" -vf "scale=800:-1" -vframes 1 -q:v 2 "${bPosterDest}" -y`, { stdio: 'ignore' });
        }
        if (!fs.existsSync(fPosterDest) && fs.existsSync(bPosterDest)) {
          fs.copyFileSync(bPosterDest, fPosterDest);
        }

        const stats = fs.statSync(bVideoDest);

        let media = await prisma.media.findFirst({ where: { url: videoUrl } });
        if (!media) {
          media = await prisma.media.create({
            data: {
              filename: destVideoName,
              originalName: vFile,
              path: bVideoDest,
              url: videoUrl,
              mimeType: 'video/mp4',
              sizeBytes: stats.size,
              altText: `Video Penampilan Tari Tradisional Siswi SMKN 1 Pakuan Ratu (${videoIdx})`,
              caption: `Rekaman Penampilan Seni Tari Tradisional Siswa (#${videoIdx})`,
              uploaderId,
            },
          });
        }

        albumMediaItems['video-seni-tari-tradisional'].push({
          mediaId: media.id,
          caption: `Rekaman Video Penampilan Seni Tari Tradisional Siswa (#${videoIdx})`,
          orderIndex: videoIdx,
        });

        // Also add video into the main Tari album
        albumMediaItems['sanggar-seni-tari-tradisional'].push({
          mediaId: media.id,
          caption: `Video Tari Tradisional (#${videoIdx})`,
          orderIndex: 100 + videoIdx,
        });

        videoIdx++;
      } catch (err) {
        console.warn(`Gagal memproses video tari ${vFile}:`, err);
      }
    }
  }

  // -------------------------------------------------------------
  // Process Videos: Pertanian
  // -------------------------------------------------------------
  console.log('\n🎬 Memproses video pertanian...');
  const pertanianFolder = path.join(FOTO_DIR, 'Lab Pertanian');
  if (fs.existsSync(pertanianFolder)) {
    const pertFiles = fs.readdirSync(pertanianFolder).filter((f) => f.toLowerCase().endsWith('.mp4'));
    let videoIdx = 1;

    for (const vFile of pertFiles) {
      const srcVideo = path.join(pertanianFolder, vFile);
      const destVideoName = `pertanian_video_${String(videoIdx).padStart(2, '0')}.mp4`;
      const posterName = `pertanian_video_${String(videoIdx).padStart(2, '0')}_poster.jpg`;

      const bVideoDest = path.join(BACKEND_UPLOADS, 'videos', destVideoName);
      const fVideoDest = path.join(FRONTEND_UPLOADS, 'videos', destVideoName);

      const bPosterDest = path.join(BACKEND_UPLOADS, 'posters', posterName);
      const fPosterDest = path.join(FRONTEND_UPLOADS, 'posters', posterName);

      const videoUrl = `/uploads/videos/${destVideoName}`;
      const posterUrl = `/uploads/posters/${posterName}`;

      try {
        if (!fs.existsSync(bVideoDest)) {
          fs.copyFileSync(srcVideo, bVideoDest);
        }
        if (!fs.existsSync(fVideoDest)) {
          fs.copyFileSync(srcVideo, fVideoDest);
        }

        if (!fs.existsSync(bPosterDest)) {
          execSync(`ffmpeg -ss 00:00:01 -i "${srcVideo}" -vf "scale=800:-1" -vframes 1 -q:v 2 "${bPosterDest}" -y`, { stdio: 'ignore' });
        }
        if (!fs.existsSync(fPosterDest) && fs.existsSync(bPosterDest)) {
          fs.copyFileSync(bPosterDest, fPosterDest);
        }

        const stats = fs.statSync(bVideoDest);

        let media = await prisma.media.findFirst({ where: { url: videoUrl } });
        if (!media) {
          media = await prisma.media.create({
            data: {
              filename: destVideoName,
              originalName: vFile,
              path: bVideoDest,
              url: videoUrl,
              mimeType: 'video/mp4',
              sizeBytes: stats.size,
              altText: `Video Praktik Lahan & Smart Farming Pertanian (${videoIdx})`,
              caption: `Dokumentasi Video Kebun & Praktik Pertanian ATPH (#${videoIdx})`,
              uploaderId,
            },
          });
        }

        albumMediaItems['video-lahan-pertanian-smart-farming'].push({
          mediaId: media.id,
          caption: `Dokumentasi Video Kebun & Praktik Pertanian ATPH (#${videoIdx})`,
          orderIndex: videoIdx,
        });

        // Also add video into ATPH album
        albumMediaItems['praktik-lahan-agribisnis-tanaman-atph'].push({
          mediaId: media.id,
          caption: `Video Praktik Lapangan Pertanian (#${videoIdx})`,
          orderIndex: 200 + videoIdx,
        });

        videoIdx++;
      } catch (err) {
        console.warn(`Gagal memproses video pertanian ${vFile}:`, err);
      }
    }
  }

  // -------------------------------------------------------------
  // Sync to Database: Gallery & GalleryItem
  // -------------------------------------------------------------
  console.log('\n💾 Menyinkronkan Album dan Item Galeri ke Database...');

  for (const album of albumsConfig) {
    const items = albumMediaItems[album.slug] || [];
    const firstMedia = items[0]
      ? await prisma.media.findUnique({ where: { id: items[0].mediaId } })
      : null;

    let coverUrl = `/uploads/gallery/${album.coverFilename}`;
    if (firstMedia && firstMedia.mimeType === 'image/jpeg') {
      coverUrl = firstMedia.url;
    } else if (album.slug === 'video-seni-tari-tradisional') {
      coverUrl = '/uploads/posters/tari_video_01_poster.webp';
    } else if (album.slug === 'video-lahan-pertanian-smart-farming') {
      coverUrl = '/uploads/posters/pertanian_video_01_poster.webp';
    }

    const gallery = await prisma.gallery.upsert({
      where: { slug: album.slug },
      update: {
        title: album.title,
        category: album.category,
        description: album.description,
        coverUrl,
      },
      create: {
        title: album.title,
        slug: album.slug,
        category: album.category,
        description: album.description,
        coverUrl,
      },
    });

    // Remove old items to prevent duplication
    await prisma.galleryItem.deleteMany({ where: { galleryId: gallery.id } });

    // Insert items
    for (const item of items) {
      await prisma.galleryItem.create({
        data: {
          galleryId: gallery.id,
          mediaId: item.mediaId,
          caption: item.caption,
          orderIndex: item.orderIndex,
        },
      });
    }

    console.log(`✅ Album "${album.title}": ${items.length} media item berhasil dihubungkan.`);
  }

  console.log('\n🎉 Selesai! Seluruh foto dan video dari folder "foto foto" berhasil diintegrasikan.');
}

main()
  .catch((e) => {
    console.error('❌ Error migrasi media:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

