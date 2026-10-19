import { useState, useEffect } from "react";

/**
 * Manages dark/light theme by toggling the `dark` class on <html>.
 * Returns [theme, setTheme] where theme is "dark" | "light".
 */
export function useTheme() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return [theme, setTheme];
}
