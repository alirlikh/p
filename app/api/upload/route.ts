import { put } from '@vercel/blob';
import { NextResponse } from 'next/server';
import { requireAdmin, adminRequiredResponse } from '@/lib/requireAdmin';
import { logger } from '@/lib/logger';

const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg', 'avif'];

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const session = await requireAdmin();
    if (!session) return adminRequiredResponse();

    const { searchParams } = new URL(request.url);
    const filename = searchParams.get('filename');
    const folder = searchParams.get('folder');

    if (!filename || !request.body) {
      return NextResponse.json({ error: 'Missing filename or file content' }, { status: 400 });
    }

    const contentType = request.headers.get('content-type') ?? '';
    if (!contentType.startsWith('image/')) {
      return NextResponse.json({ error: 'Only image files are allowed' }, { status: 415 });
    }

    const ext = filename.split('.').pop()?.toLowerCase() ?? '';
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      return NextResponse.json({ error: 'Only image files are allowed' }, { status: 415 });
    }

    const contentLength = Number(request.headers.get('content-length') ?? 0);
    if (contentLength > MAX_SIZE_BYTES) {
      return NextResponse.json({ error: 'Image must be smaller than 5MB' }, { status: 413 });
    }

    const safeFolder = folder?.replace(/[^a-z0-9-]/gi, '').toLowerCase() || 'uploads';
    const pathname = `${safeFolder}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;

    const blob = await put(pathname, request.body, {
      access: 'public',
      contentType,
    });

    return NextResponse.json(blob);
  } catch (error) {
    logger.error('Error uploading file:', error);
    return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 });
  }
}
