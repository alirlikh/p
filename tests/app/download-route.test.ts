import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GET } from '@/app/api/download/route';

describe('download route', () => {
  beforeEach(() => {
    vi.stubEnv('DOWNLOAD_WORKER_URL', 'https://example.com/primary.pdf');
    vi.stubEnv('DOWNLOAD_BACKUP_URL', 'https://example.com/backup.pdf');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('redirects to the primary download URL when configured', () => {
    const response = GET();

    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe('https://example.com/primary.pdf');
    expect(response.headers.get('cache-control')).toBe('private, no-store');
  });

  it('redirects to the backup URL when the primary URL is not configured', () => {
    vi.stubEnv('DOWNLOAD_WORKER_URL', '');

    const response = GET();

    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe('https://example.com/backup.pdf');
    expect(response.headers.get('cache-control')).toBe('private, no-store');
  });

  it('returns an error when neither download URL is valid', async () => {
    vi.stubEnv('DOWNLOAD_WORKER_URL', '');
    vi.stubEnv('DOWNLOAD_BACKUP_URL', 'not-a-url');

    const response = GET();

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({
      error: 'No valid download URLs configured',
    });
  });
});
