'use client';

import ThemeSwitch from './ThemeSwitch';

export default function ThemeToggleFloating() {
  return (
    <div className="fixed top-8 left-8 z-50">
      <ThemeSwitch className="shadow-lg backdrop-blur-xl" />
    </div>
  );
}
