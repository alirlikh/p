'use client';

import { MoonIcon } from '../icons/Moon.icon';
import { SunIcon } from '../icons/Sun.icon';

// Knob position + colours are driven by the `.dark` class (set before paint in the root layout),
// so there is no state and no hydration mismatch — Tailwind's dark: variant animates for free.
export default function ThemeSwitch({ className = '' }: { className?: string }) {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      /* private mode */
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={`relative h-7 w-12 shrink-0 rounded-full bg-gray-600 dark:bg-purple-300 dark:shadow-[0_0_14px_var(--c-purple-300)] transition-colors duration-500 ${className}`}
    >
      <span className="absolute top-1 left-1 h-5 w-5 rounded-full bg-gray-850 dark:bg-gray-900 transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] dark:translate-x-5">
        <span className="absolute inset-0 flex items-center justify-center text-purple-300 transition-all duration-500 dark:rotate-90 dark:opacity-0 dark:scale-50">
          <MoonIcon width={12} height={12} className="" />
        </span>
        <span className="absolute inset-0 flex items-center justify-center text-purple-300 opacity-0 -rotate-90 scale-50 transition-all duration-500 dark:rotate-0 dark:opacity-100 dark:scale-100">
          <SunIcon width={12} height={12} className="" />
        </span>
      </span>
    </button>
  );
}
