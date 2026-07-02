import { useInView } from "../hooks/useInView";

/**
 * Quote section — inspirational quote from a tech icon,
 * placed above Selected Work as a creative transition.
 */
export default function Quote() {
  const [ref, isVisible] = useInView();

  return (
    <section className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-24">
      <div
        ref={ref}
        className={`reveal-hidden ${isVisible ? "reveal-visible" : ""}`}
      >
        <div className="relative text-center">
          {/* Giant decorative opening quote mark */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 select-none font-display text-[120px] font-extrabold leading-none text-accent opacity-10 md:text-[160px]"
          >
            "
          </span>

          {/* Quote text */}
          <blockquote className="relative z-10 mx-auto max-w-2xl">
            <p className="font-display text-[22px] font-bold leading-snug tracking-tight text-text md:text-[28px] lg:text-[32px]">
              "Enthusiasm is common.{" "}
              <span className="text-accent">Endurance is rare.</span>"
            </p>

            {/* Author */}
            <footer className="mt-6 flex flex-col items-center gap-1">
              <div className="h-px w-12 bg-line" />
              <cite className="mt-3 not-italic">
                <span className="block font-display text-[15px] font-bold text-text">
                  Angela Duckworth
                </span>
                {/* <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Psychologist &amp; Author of Grit
                </span> */}
              </cite>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
