import { useCallback, useEffect, useMemo, useState } from 'react';
import { ThemeContext } from './themeContext';

function getInitialTheme() {
  const appliedTheme = document.documentElement.dataset.theme;
  if (appliedTheme === 'light' || appliedTheme === 'dark') return appliedTheme;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function ThemeProvider({ children }) {
  const [theme, setThemeValue] = useState(getInitialTheme);
  const [userSelected, setUserSelected] = useState(
    () => document.documentElement.dataset.themeSource === 'saved'
  );

  const setTheme = useCallback((nextTheme) => {
    setThemeValue(nextTheme);
    setUserSelected(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    if (userSelected) root.dataset.themeSource = 'user';
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === 'light' ? '#f5f8fd' : '#070b14';
    root.classList.add('theme-transition');
    const timer = window.setTimeout(() => root.classList.remove('theme-transition'), 220);

    if (userSelected) {
      try {
        window.localStorage.setItem('portfolio-theme', theme);
      } catch (error) {
        console.warn('Theme preference could not be saved.', error);
      }
    }

    return () => window.clearTimeout(timer);
  }, [theme, userSelected]);

  useEffect(() => {
    if (userSelected) return undefined;
    const preference = window.matchMedia('(prefers-color-scheme: light)');
    const syncWithSystem = (event) => setThemeValue(event.matches ? 'light' : 'dark');
    preference.addEventListener('change', syncWithSystem);
    return () => preference.removeEventListener('change', syncWithSystem);
  }, [userSelected]);

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

