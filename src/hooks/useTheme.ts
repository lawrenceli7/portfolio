import { useLayoutEffect, useState } from "react";

type Theme = "light" | "dark";

// index.html reads the same key to set the theme before the page renders.
const STORAGE_KEY = "theme";

// Storage can be blocked (private mode, strict privacy settings).
const readStoredTheme = (): Theme | null => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
};

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(
    () =>
      readStoredTheme() ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"),
  );

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // Only an explicit choice is saved, so visitors otherwise follow their system.
  const handleThemeSwitch = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies for this visit.
    }
  };

  return { theme, handleThemeSwitch };
};
