'use client';

import { MoonIcon } from '../icons/Moon.icon';
import { SunIcon } from '../icons/Sun.icon';

export default function ThemeToggleFloating() {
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
      className="fixed top-5 left-8 z-50 w-12 h-12 rounded-full bg-gray-scale/80 backdrop-blur-xl flex items-center justify-center text-purple-300"
    >
      <MoonIcon />
      <SunIcon />
    </button>
  );
}
