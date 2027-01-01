import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { encode } from '@auth/core/jwt';
import type { Page } from '@playwright/test';

/**
 * Signs a real Auth.js session JWT with the app's AUTH_SECRET and sets it as a
 * cookie, so server-side `auth()` calls (admin layout guard) accept the session.
 * `ADMIN_EMAIL` in .env is what makes the token an admin (lib/auth.config.ts).
 */
export async function loginAsAdmin(page: Page) {
  const env = Object.fromEntries(
    readFileSync(resolve(process.cwd(), '.env'), 'utf8')
      .split('\n')
      .filter((line) => line.includes('=') && !line.trim().startsWith('#'))
      .map((line) => [line.slice(0, line.indexOf('=')).trim(), line.slice(line.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')])
  );

  const secret = env.AUTH_SECRET ?? process.env.AUTH_SECRET;
  const email = env.ADMIN_EMAIL ?? process.env.ADMIN_EMAIL;
  if (!secret || !email) {
    throw new Error('AUTH_SECRET and ADMIN_EMAIL must be set in .env for admin E2E tests');
  }

  const token = await encode({
    secret,
    salt: 'authjs.session-token', // must equal the cookie name — Auth.js uses it as the JWT salt
    maxAge: 24 * 60 * 60,
    token: {
      name: 'E2E Admin',
      email,
      sub: 'e2e-admin-user',
      id: 'e2e-admin-user',
      isAdmin: true,
      role: 'ADMIN',
    },
  });

  await page.context().addCookies([
    {
      name: 'authjs.session-token',
      value: token,
      domain: 'localhost',
      path: '/',
      httpOnly: true,
      sameSite: 'Lax',
    },
  ]);
}
