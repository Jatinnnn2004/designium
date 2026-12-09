import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getUploadsRoot } from '@/lib/cms-server';

export const dynamic = 'force-dynamic';

const MIME_MAP: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.m4v': 'video/x-m4v',
};

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await context.params;
  if (!segments || segments.length === 0) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const primaryRoot = path.resolve(getUploadsRoot());
  const fallbackRoot = path.resolve(process.cwd(), 'public', 'uploads');

  const resolveSafe = (root: string) => {
    const candidate = path.resolve(root, ...segments);
    if (!candidate.startsWith(root + path.sep)) return null;
    if (
      fs.existsSync(/*turbopackIgnore: true*/ candidate) &&
      fs.statSync(/*turbopackIgnore: true*/ candidate).isFile()
    ) {
      return candidate;
    }
    return null;
  };

  // Check primary persistent storage first, then fallback to repo public/uploads
  const primaryCheck = path.resolve(primaryRoot, ...segments);
  if (!primaryCheck.startsWith(primaryRoot + path.sep)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const resolved = resolveSafe(primaryRoot) || resolveSafe(fallbackRoot);
  if (!resolved) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }

  const ext = path.extname(resolved).toLowerCase();
  const contentType = MIME_MAP[ext] || 'application/octet-stream';
  const stat = fs.statSync(/*turbopackIgnore: true*/ resolved);
  const range = request.headers.get('range');

  // Support HTTP byte-range requests for smooth HTML5 video playback
  if (range && contentType.startsWith('video/')) {
    const match = /bytes=(\d+)-(\d*)/.exec(range);
    if (match) {
      const start = parseInt(match[1], 10);
      const end = match[2] ? Math.min(parseInt(match[2], 10), stat.size - 1) : stat.size - 1;
      const chunkSize = end - start + 1;
      const fd = fs.openSync(/*turbopackIgnore: true*/ resolved, 'r');
      const chunk = Buffer.alloc(chunkSize);
      fs.readSync(fd, chunk, 0, chunkSize, start);
      fs.closeSync(fd);

      return new NextResponse(chunk, {
        status: 206,
        headers: {
          'Content-Range': `bytes ${start}-${end}/${stat.size}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': String(chunkSize),
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      });
    }
  }

  const fileBuffer = fs.readFileSync(/*turbopackIgnore: true*/ resolved);
  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
      'Content-Length': String(stat.size),
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
