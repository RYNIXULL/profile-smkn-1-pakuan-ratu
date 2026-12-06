import { prisma } from '../config/database';
import { logAudit } from './audit.service';
import { deleteObject, listStoredObjects } from './storage.service';

export async function getAdminMedia(params?: {
  page?: number;
  limit?: number;
  search?: string;
  mimeType?: string;
}) {
  const page = Math.max(1, params?.page || 1);
  const limit = Math.min(50, Math.max(1, params?.limit || 20));
  const skip = (page - 1) * limit;

  const where: any = {};
  if (params?.mimeType) where.mimeType = params.mimeType;
  if (params?.search) {
    where.OR = [
      { originalName: { contains: params.search } },
      { altText: { contains: params.search } },
      { caption: { contains: params.search } },
    ];
  }

  const [total, items] = await Promise.all([
    prisma.media.count({ where }),
    prisma.media.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        uploader: { select: { id: true, name: true } },
      },
    }),
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function saveMediaRecord(
  data: {
    filename: string;
    originalName: string;
    path: string;
    url: string;
    mimeType: string;
    sizeBytes: number;
    width?: number;
    height?: number;
    altText?: string;
    caption?: string;
  },
  uploaderId?: string,
  ipAddress?: string,
  userAgent?: string
) {
  const created = await prisma.media.create({
    data: {
      ...data,
      uploaderId: uploaderId || null,
    },
  });

  await logAudit({
    userId: uploaderId,
    action: 'UPLOAD',
    resource: 'media',
    resourceId: created.id,
    details: { filename: created.filename, size: created.sizeBytes },
    ipAddress,
    userAgent,
  });

  return created;
}

export async function deleteMediaRecord(id: string, userId: string, ipAddress?: string, userAgent?: string) {
  const media = await prisma.media.findUnique({ where: { id } });
  if (!media) throw new Error('Media tidak ditemukan.');

  // Remove physical file or S3 object safely
  await deleteObject(media.path);

  await prisma.media.delete({ where: { id } });

  await logAudit({
    userId,
    action: 'DELETE',
    resource: 'media',
    resourceId: id,
    details: { filename: media.filename },
    ipAddress,
    userAgent,
  });
}

function guessMimeType(filename: string): string {
  const ext = filename.toLowerCase().split('.').pop();
  switch (ext) {
    case 'webp':
      return 'image/webp';
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    case 'png':
      return 'image/png';
    case 'gif':
      return 'image/gif';
    case 'svg':
      return 'image/svg+xml';
    case 'pdf':
      return 'application/pdf';
    default:
      return 'application/octet-stream';
  }
}

export async function syncMediaFromStorage(
  userId?: string,
  ipAddress?: string,
  userAgent?: string
) {
  const storedObjects = await listStoredObjects('uploads/');
  const existingMedia = await prisma.media.findMany({
    select: { url: true, path: true, filename: true },
  });

  const existingUrls = new Set(existingMedia.map((m) => m.url));
  const existingPaths = new Set(existingMedia.map((m) => m.path));
  const existingFilenames = new Set(existingMedia.map((m) => m.filename));

  const toInsert = storedObjects
    .filter((obj) => {
      if (existingUrls.has(obj.publicUrl) || existingPaths.has(obj.storagePath) || existingFilenames.has(obj.filename)) {
        return false;
      }
      return /\.(webp|jpe?g|png|gif|svg)$/i.test(obj.filename);
    })
    .map((obj) => ({
      filename: obj.filename,
      originalName: obj.filename,
      path: obj.storagePath,
      url: obj.publicUrl,
      mimeType: guessMimeType(obj.filename),
      sizeBytes: obj.sizeBytes,
      uploaderId: userId || null,
    }));

  if (toInsert.length > 0) {
    await prisma.media.createMany({
      data: toInsert,
      skipDuplicates: true,
    });
  }

  await logAudit({
    userId,
    action: 'SYNC',
    resource: 'media',
    details: {
      syncedCount: toInsert.length,
      totalInStorage: storedObjects.length,
    },
    ipAddress,
    userAgent,
  });

  return {
    syncedCount: toInsert.length,
    skippedCount: storedObjects.length - toInsert.length,
    totalInStorage: storedObjects.length,
  };
}
