import { PROFILE } from "../data/portfolio";

/**
 * Site footer — liquid glass material, content shows through from behind.
 */
export default function Footer() {
  return (
    <footer className="sticky bottom-0 z-40 w-full border-t border-black/10 dark:border-white/10">
      <div className="liquid-glass">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 py-5 font-mono text-[12px] text-muted md:flex-row md:px-8">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <span>Built with React &amp; Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
