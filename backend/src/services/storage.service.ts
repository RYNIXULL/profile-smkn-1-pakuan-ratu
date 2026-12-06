import fs from 'fs';
import path from 'path';
import { Readable } from 'stream';
import { Response } from 'express';
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  ListObjectsV2Command,
} from '@aws-sdk/client-s3';
import { config } from '../config';

let s3Client: S3Client | null = null;

function getS3Client(): S3Client {
  if (!s3Client) {
    const { endpoint, region, accessKeyId, secretAccessKey } = config.storage.s3;
    if (!endpoint || !accessKeyId || !secretAccessKey || !config.storage.s3.bucket) {
      throw new Error(
        'Konfigurasi S3 / Backblaze B2 belum lengkap. Periksa S3_ENDPOINT, S3_BUCKET, S3_ACCESS_KEY_ID, dan S3_SECRET_ACCESS_KEY di .env.'
      );
    }
    s3Client = new S3Client({
      endpoint,
      region,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
      forcePathStyle: true,
    });
  }
  return s3Client;
}

export async function uploadObject(
  key: string,
  buffer: Buffer,
  contentType: string
): Promise<{ storagePath: string; publicUrl: string }> {
  const normalizedKey = key.replace(/^\/+/, '');

  if (config.storage.driver === 's3') {
    const client = getS3Client();
    const { bucket, publicUrl, privateBucket } = config.storage.s3;

    await client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: normalizedKey,
        Body: buffer,
        ContentType: contentType,
        CacheControl: 'public, max-age=31536000, immutable',
      })
    );

    const resolvedUrl =
      !privateBucket && publicUrl
        ? `${publicUrl}/${normalizedKey}`
        : `/${normalizedKey}`;

    return {
      storagePath: `s3://${bucket}/${normalizedKey}`,
      publicUrl: resolvedUrl,
    };
  }

  // Default: local filesystem storage
  const localFilename = path.basename(normalizedKey);
  const filePath = path.join(config.upload.uploadDir, localFilename);
  if (!fs.existsSync(config.upload.uploadDir)) {
    fs.mkdirSync(config.upload.uploadDir, { recursive: true });
  }
  await fs.promises.writeFile(filePath, buffer);

  return {
    storagePath: filePath,
    publicUrl: `/uploads/${localFilename}`,
  };
}

export async function streamObjectToResponse(key: string, res: Response): Promise<boolean> {
  if (config.storage.driver !== 's3') return false;

  const normalizedKey = key.replace(/^\/+/, '');
  try {
    const client = getS3Client();
    const result = await client.send(
      new GetObjectCommand({
        Bucket: config.storage.s3.bucket,
        Key: normalizedKey,
      })
    );

    if (!result.Body) return false;

    if (result.ContentType) {
      res.setHeader('Content-Type', result.ContentType);
    }
    if (result.ContentLength) {
      res.setHeader('Content-Length', String(result.ContentLength));
    }
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');

    const stream = result.Body as Readable;
    stream.pipe(res);
    return true;
  } catch (err: any) {
    if (err?.name === 'NoSuchKey' || err?.$metadata?.httpStatusCode === 404) {
      return false;
    }
    console.warn(`[S3 Proxy] Gagal mengambil object ${normalizedKey}:`, err?.message || err);
    return false;
  }
}

export async function deleteObject(storagePath: string): Promise<void> {
  if (!storagePath) return;

  if (storagePath.startsWith('s3://')) {
    const withoutScheme = storagePath.slice('s3://'.length);
    const slashIdx = withoutScheme.indexOf('/');
    if (slashIdx === -1) return;
    const bucket = withoutScheme.slice(0, slashIdx);
    const key = withoutScheme.slice(slashIdx + 1);

    try {
      const client = getS3Client();
      await client.send(
        new DeleteObjectCommand({
          Bucket: bucket,
          Key: key,
        })
      );
    } catch (err) {
      console.warn('Gagal menghapus object di S3/Backblaze B2:', err);
    }
    return;
  }

  // Local file fallback
  if (fs.existsSync(storagePath)) {
    try {
      await fs.promises.unlink(storagePath);
    } catch (err) {
      console.warn('Gagal menghapus file fisik:', err);
    }
  }
}

export interface StoredObjectInfo {
  key: string;
  filename: string;
  storagePath: string;
  publicUrl: string;
  sizeBytes: number;
  lastModified?: Date;
}

export async function listStoredObjects(prefix = 'uploads/'): Promise<StoredObjectInfo[]> {
  if (config.storage.driver === 's3') {
    const client = getS3Client();
    const { bucket, publicUrl, privateBucket } = config.storage.s3;
    const objects: StoredObjectInfo[] = [];
    let continuationToken: string | undefined;

    do {
      const response = await client.send(
        new ListObjectsV2Command({
          Bucket: bucket,
          Prefix: prefix,
          ContinuationToken: continuationToken,
        })
      );

      for (const item of response.Contents || []) {
        if (!item.Key || item.Key.endsWith('/')) continue;
        const normalizedKey = item.Key.replace(/^\/+/, '');
        const resolvedUrl =
          !privateBucket && publicUrl
            ? `${publicUrl}/${normalizedKey}`
            : `/${normalizedKey}`;

        objects.push({
          key: normalizedKey,
          filename: path.basename(normalizedKey),
          storagePath: `s3://${bucket}/${normalizedKey}`,
          publicUrl: resolvedUrl,
          sizeBytes: item.Size || 0,
          lastModified: item.LastModified,
        });
      }

      continuationToken = response.IsTruncated ? response.NextContinuationToken : undefined;
    } while (continuationToken);

    return objects;
  }

  // Local filesystem fallback
  if (!fs.existsSync(config.upload.uploadDir)) return [];
  const files = await fs.promises.readdir(config.upload.uploadDir);
  const objects: StoredObjectInfo[] = [];

  for (const file of files) {
    const fullPath = path.join(config.upload.uploadDir, file);
    const stat = await fs.promises.stat(fullPath);
    if (!stat.isFile()) continue;
    objects.push({
      key: `uploads/${file}`,
      filename: file,
      storagePath: fullPath,
      publicUrl: `/uploads/${file}`,
      sizeBytes: stat.size,
      lastModified: stat.mtime,
    });
  }

  return objects;
}
