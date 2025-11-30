'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem('eddy-theme');
    if (stored === 'light') {
      setIsLight(true);
      document.body.classList.add('light');
    }
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!hasMounted) {
      return;
    }
    document.body.classList.toggle('light', isLight);
    window.localStorage.setItem('eddy-theme', isLight ? 'light' : 'dark');
  }, [hasMounted, isLight]);

  const icon = isLight ? '☀️' : '🌙';

  const handleClick = () => {
    setIsLight((prev) => !prev);
  };

  return (
    <button className="theme-toggle" type="button" onClick={handleClick}>
      <span>{icon}</span> <span>Toggle theme</span>
    </button>
  );
}
