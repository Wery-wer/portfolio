import { useInView } from "../hooks/useInView";

/**
 * Modern Interactive Cyber-Timeline Card for Work Experience.
 * Features glowing node dots, watermark numbering, glass metadata pills,
 * and high-impact accomplishment rows.
 */
export default function ExperienceCard({ exp, index, delay = "" }) {
  const [ref, isVisible] = useInView();
  const formattedIndex = String(index + 1).padStart(2, "0");

  return (
    <div
      ref={ref}
      className={`reveal-hidden relative ${isVisible ? `reveal-visible ${delay}` : ""}`}
    >
      <div className="absolute -left-10 top-7 z-20 flex h-5 w-5 -translate-x-1/2 items-center justify-center md:-left-16">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 duration-1000" />
        <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg shadow-[0_0_10px_rgba(255,111,0,0.8)]" />
      </div>

      <div className="liquid-glass group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_15px_35px_rgba(255,111,0,0.12)] md:p-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[80px] font-black text-text/[0.04] transition-all duration-500 group-hover:scale-110 group-hover:text-accent/[0.08] md:text-[96px]"
        >
          {formattedIndex}
        </span>

        <div className="relative z-10 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-baseline">
          <div>
            <h3 className="font-display text-xl font-bold text-text md:text-2xl">
              {exp.role}
            </h3>
            <p className="mt-1 font-mono text-base font-semibold text-accent">
              @ {exp.company}
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 font-mono text-[12px] font-medium text-accent">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
              <line x1="16" x2="16" y1="2" y2="6" />
              <line x1="8" x2="8" y1="2" y2="6" />
              <line x1="3" x2="21" y1="10" y2="10" />
            </svg>
            {exp.period}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-line/60 bg-surface/60 px-3.5 py-1 font-mono text-[12px] text-muted">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {exp.location}
          </span>
        </div>

        {exp.points && exp.points.length > 0 && (
          <div className="relative z-10 mt-6 space-y-3 border-t border-line/60 pt-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Key Impact &amp; Contributions:
            </p>
            <div className="space-y-2.5">
              {exp.points.map((point, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-line/30 bg-surface/30 p-3.5 transition-colors duration-200 group-hover:border-line/60 group-hover:bg-surface/60"
                >
                  <span className="mt-0.5 text-accent2 select-none font-mono font-bold">
                    ✦
                  </span>
                  <p className="text-[13.5px] leading-relaxed text-text/90 md:text-[14px]">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
