import { useEffect, useState } from "react";
import type { ThemeMode } from "../data/content";

const STORAGE_KEY = "jay-rohit-theme";

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return "day";
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "day" || saved === "dusk" || saved === "night") {
      return saved;
    }
    return "day";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  return { theme, setTheme };
}
