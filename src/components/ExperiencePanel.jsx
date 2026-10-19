import { getDuration } from "../lib/duration";

/**
 * Detail panel for one job. Experience.jsx animates [data-exp-inner] on entry and
 * the outer <article> dims when inactive (see .exp-panel in index.css), so the
 * two never fight over the same transform/opacity.
 */
export default function ExperiencePanel({ exp, index, active }) {
  const isCurrent = /present/i.test(exp.period);
  const duration = getDuration(exp.period);
  const number = String(index + 1).padStart(2, "0");

  return (
    <article id={`exp-${index}`} data-exp-panel data-active={active ? "true" : "false"} className="exp-panel">
      <div
        data-exp-inner
        className={`relative overflow-hidden rounded-3xl p-6 md:p-8 ${
          isCurrent ? "exp-featured" : "liquid-glass"
        }`}
      >
        <span className="font-mono text-[11px] tracking-[0.2em] text-accent">{number}</span>

        <h3
          className={`mt-3 font-display font-bold text-text ${
            isCurrent ? "text-2xl md:text-4xl" : "text-xl md:text-2xl"
          }`}
        >
          {exp.role}
        </h3>
        <p className="mt-1 font-mono text-base font-semibold text-accent">@ {exp.company}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1 font-mono text-[12px] font-medium text-text">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
              <line x1="16" x2="16" y1="2" y2="6" />
              <line x1="8" x2="8" y1="2" y2="6" />
              <line x1="3" x2="21" y1="10" y2="10" />
            </svg>
            {exp.period}
          </span>
          {duration && (
            <span className="rounded-full border border-line px-3 py-1 font-mono text-[12px] text-muted">
              {duration}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1 font-mono text-[12px] text-muted">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {exp.location}
          </span>
        </div>

        {exp.stack?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {exp.stack.map((s) => (
              <li
                key={s}
                className="rounded-full bg-surface2 px-2.5 py-1 font-mono text-[11px] text-text"
              >
                {s}
              </li>
            ))}
          </ul>
        )}

        {exp.points?.length > 0 && (
          <div className="mt-6 space-y-3 border-t border-line pt-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Key Impact &amp; Contributions
            </p>
            <ul className="space-y-2.5">
              {exp.points.map((point, i) => (
                <li key={i} className="flex items-start gap-3 text-[13.5px] leading-relaxed text-text md:text-[14px]">
                  <span aria-hidden="true" className="mt-0.5 select-none font-mono font-bold text-accent2">
                    ✦
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
