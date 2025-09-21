'use client';

import { useGrowthTracker } from '@/context/GrowthTrackerContext';
import { useEffect, useState } from 'react';

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const { state } = useGrowthTracker();
  const { theme } = state.ui;
  const [mounted, setMounted] = useState(false);

  // Ensure component is mounted before applying theme
  useEffect(() => {
    setMounted(true);
  }, []);

  // Apply theme to HTML element
  useEffect(() => {
    if (!mounted) return;
    
    const html = document.documentElement;
    
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [theme, mounted]);

  return <>{children}</>;
};
