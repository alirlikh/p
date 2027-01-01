import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// Route handlers are invoked directly, without a Next request context.
vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
  revalidateTag: vi.fn(),
  unstable_cache: (fn: (...args: unknown[]) => unknown) => fn,
}));
