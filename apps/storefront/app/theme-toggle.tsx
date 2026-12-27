'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => {
    // Check localStorage first, then prefers-color-scheme
    const saved = localStorage.getItem('robocraft-theme');
    if (saved === 'light' || saved === 'dark') {
      return saved === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    const nextTheme = isDark ? 'dark' : 'light';
    root.dataset.theme = nextTheme;
    localStorage.setItem('robocraft-theme', nextTheme);
    setIsDark(nextTheme === 'dark');
  }, [isDark]);

  function toggleTheme() {
    setIsDark((prev) => !prev);
  }

  return (
    <button
      className="icon-button theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <svg aria-hidden="true" viewBox="0 0 20 20">
          <circle cx="10" cy="10" r="3.5" />
          <path d="M10 1.75v1.5M10 16.75v1.5M18.25 10h-1.5M3.25 10h-1.5M15.84 4.16l-1.06 1.06M5.22 14.78l-1.06 1.06M15.84 15.84l-1.06-1.06M5.22 5.22 4.16 4.16" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 20 20">
          <path d="M16.8 12.8A7 7 0 0 1 7.2 3.2 7.2 7.2 0 1 0 16.8 12.8Z" />
        </svg>
      )}
    </button>
  );
}