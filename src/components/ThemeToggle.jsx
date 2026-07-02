/**
 * Dark/light mode toggle button with animated slider.
 */
export default function ThemeToggle({ theme, setTheme }) {
  const isDark = theme === "dark";
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle color theme"
      className="group relative flex h-9 w-16 items-center rounded-full border border-line bg-surface px-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-bg shadow-sm transition-transform duration-300 ${
          isDark ? "translate-x-7" : "translate-x-0"
        }`}
      >
        {isDark ? "🌙" : "☀"}
      </span>
    </button>
  );
}
