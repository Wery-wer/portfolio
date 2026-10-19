/**
 * Sticky job list shown beside the panels on large screens.
 * The rail fill ([data-rail-fill]) is scaled by Experience.jsx as you scroll.
 */
export default function ExperienceNav({ items, activeIndex, onSelect }) {
  return (
    <nav aria-label="Work experience" className="relative">
      <div aria-hidden="true" className="absolute bottom-6 left-[7px] top-6 w-px bg-line">
        <div
          data-rail-fill
          className="h-full w-full origin-top bg-gradient-to-b from-accent via-accent2 to-transparent"
        />
      </div>

      <ol className="space-y-1">
        {items.map((e, i) => {
          const isActive = i === activeIndex;
          return (
            <li key={e.company}>
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={isActive ? "true" : undefined}
                className="group relative flex w-full items-start gap-4 rounded-xl py-3 pr-3 text-left"
              >
                <span
                  aria-hidden="true"
                  className={`relative z-10 mt-1 h-[15px] w-[15px] shrink-0 rounded-full border-2 transition-all duration-300 ${
                    isActive ? "scale-110 border-accent bg-accent" : "border-line bg-bg group-hover:border-accent"
                  }`}
                />
                <span className="min-w-0">
                  <span
                    className={`block font-display text-[15px] font-semibold leading-snug transition-colors duration-300 ${
                      isActive ? "text-text" : "text-muted group-hover:text-text"
                    }`}
                  >
                    {e.shortName ?? e.company}
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] text-muted">{e.period}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
