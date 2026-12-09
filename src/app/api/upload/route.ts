import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getUploadsRoot } from '@/lib/cms-server';

export const dynamic = 'force-dynamic';

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);
const VIDEO_EXTENSIONS = new Set(['.mp4', '.webm', '.mov', '.m4v']);
const ALLOWED_FOLDERS = new Set(['work', 'team', 'reviews', 'blog', 'construction', 'design', 'general']);
const MAX_IMAGE_SIZE = 15 * 1024 * 1024; // 15MB
const MAX_VIDEO_SIZE = 60 * 1024 * 1024; // 60MB

export async function POST(request: NextRequest) {
  const configured = process.env.ADMIN_PASSWORD;
  if (configured) {
    const headerPass = request.headers.get('x-admin-password');
    const cookiePass = request.cookies.get('designium_admin_auth')?.value;
    if (headerPass !== configured && cookiePass !== configured) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const rawFolder = String(formData.get('folder') || 'general').toLowerCase();
    const folder = ALLOWED_FOLDERS.has(rawFolder) ? rawFolder : 'general';

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: 'No media file provided.' }, { status: 400 });
    }

    const originalExt = path.extname(file.name || '').toLowerCase();
    const mimeToExt: Record<string, string> = {
      'image/jpeg': '.jpg',
      'image/jpg': '.jpg',
      'image/png': '.png',
      'image/webp': '.webp',
      'image/avif': '.avif',
      'image/gif': '.gif',
      'video/mp4': '.mp4',
      'video/webm': '.webm',
      'video/quicktime': '.mov',
      'video/x-m4v': '.m4v',
    };

    const ext =
      IMAGE_EXTENSIONS.has(originalExt) || VIDEO_EXTENSIONS.has(originalExt)
        ? originalExt
        : mimeToExt[file.type] || '';

    const isVideo = VIDEO_EXTENSIONS.has(ext) || file.type.startsWith('video/');
    const isImage = IMAGE_EXTENSIONS.has(ext) || file.type.startsWith('image/');

    if (!ext || (!isImage && !isVideo)) {
      return NextResponse.json(
        { error: 'Unsupported format. Upload JPG, PNG, WebP, AVIF, GIF, MP4, WebM, or MOV.' },
        { status: 400 }
      );
    }

    const maxBytes = isVideo ? MAX_VIDEO_SIZE : MAX_IMAGE_SIZE;
    if (file.size === 0 || file.size > maxBytes) {
      return NextResponse.json(
        { error: isVideo ? 'Video must be under 60 MB.' : 'Image must be under 15 MB.' },
        { status: 400 }
      );
    }

    const baseName =
      path
        .basename(file.name || 'media', originalExt)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
        .slice(0, 48) || 'upload';

    const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${baseName}${ext}`;
    const uploadDir = path.join(getUploadsRoot(), folder);
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const destPath = path.join(uploadDir, uniqueName);
    fs.writeFileSync(destPath, buffer);

    const apiUrl = `/api/uploads/${folder}/${uniqueName}`;
    return NextResponse.json({
      success: true,
      url: apiUrl,
      publicPath: `/uploads/${folder}/${uniqueName}`,
      mediaType: isVideo ? 'video' : 'image',
      filename: uniqueName,
      size: file.size,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Failed to process media upload.' }, { status: 500 });
  }
}
