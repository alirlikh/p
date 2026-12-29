'use client';

import { MoonIcon } from '../icons/Moon.icon';
import { SunIcon } from '../icons/Sun.icon';

export default function ThemeToggle() {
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
      className="flex items-center justify-center p-1"
    >
      {/* moon: shown in light mode; sun: shown in dark mode */}
      <MoonIcon />
      <SunIcon />
    </button>
  );
}
