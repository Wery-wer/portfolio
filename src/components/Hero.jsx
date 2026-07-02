import { PROFILE } from "../data/portfolio";
import { useTyping } from "../hooks/useTyping";

/**
 * Hero section — photo side uses an organic puzzle-piece clip-path shape
 * with floating decorative icons, mirroring the reference design.
 */
export default function Hero() {
  // 200ms/char · 10s pause · 140ms erase · 800ms gap · 500ms start delay
  const [typedName] = useTyping(PROFILE.name, 200, 10000, 140, 800, 500);
  return (
    <section
      id="top"
      className="mx-auto flex max-w-5xl flex-col items-center gap-12 px-5 pb-16 pt-32 md:flex-row md:px-8 md:pb-24 md:pt-44"
    >
      <div className="flex-1 space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent2" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            {PROFILE.availability}
          </span>
        </div>

        <h1 className="relative font-display text-[34px] font-extrabold leading-[1.1] tracking-tight text-text sm:text-[42px] md:text-[52px]">
          {/* Invisible placeholder reserves exact full height so layout never jumps */}
          <span className="invisible pointer-events-none select-none block">
            {PROFILE.name}
          </span>
          {/* Actual typed text overlaid precisely on top */}
          <span className="absolute left-0 top-0 block w-full">
            {typedName}
            <span className="cursor-blink ml-1 inline-block rounded-sm bg-accent" style={{ height: "0.85em", width: "3px" }} />
          </span>
        </h1>
        <p className="font-mono text-base text-accent md:text-lg">{PROFILE.role}</p>
        <p className="max-w-2xl text-[16.5px] leading-relaxed text-muted">{PROFILE.tagline}</p>

        <div className="flex flex-col gap-4 pt-2 sm:flex-row">
          <a
            href="#work"
            className="liquid-glass-accent rounded-xl bg-accent px-8 py-3.5 text-center font-mono text-[13px] font-medium text-bg transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-accent/30"
          >
            View projects
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="liquid-glass rounded-xl px-8 py-3.5 text-center font-mono text-[13px] text-text transition-all duration-300 hover:scale-[1.03] hover:text-accent"
          >
            Get in touch
          </a>
        </div>
      </div>

      <div className="relative flex w-full flex-1 items-center justify-center py-4">
        <div className="relative z-10 max-h-[520px] max-w-[92%] rounded-3xl transition-transform duration-500 hover:scale-[1.02]">
          {PROFILE.photo ? (
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              className="max-h-[500px] w-auto rounded-3xl object-contain drop-shadow-2xl"
            />
          ) : (
            <div className="flex aspect-square w-72 items-center justify-center rounded-3xl border border-dashed border-line bg-surface/30">
              <span className="font-mono text-[13px] text-muted">
                {"// add your photo here"}
              </span>
            </div>
          )}

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="absolute -right-3 -top-3 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-text text-bg shadow-xl transition-transform duration-200 hover:scale-110 hover:shadow-2xl md:h-14 md:w-14"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="absolute -bottom-3 -left-3 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-bg shadow-xl transition-transform duration-200 hover:scale-110 hover:shadow-2xl md:h-14 md:w-14"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
