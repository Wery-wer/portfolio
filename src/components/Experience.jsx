import { EXPERIENCE } from "../data/portfolio";
import SectionLabel from "./SectionLabel";
import ExperienceCard from "./ExperienceCard";
import { useInView } from "../hooks/useInView";

const DELAYS = ["", "reveal-delay-100", "reveal-delay-200", "reveal-delay-300"];

/**
 * Experience section — Interactive glowing career timeline.
 */
export default function Experience() {
  const [headingRef, headingVisible] = useInView();

  return (
    <section id="experience" className="mx-auto max-w-4xl px-5 py-20 md:px-8 md:py-28">
      <div
        ref={headingRef}
        className={`reveal-hidden text-center ${headingVisible ? "reveal-visible" : ""}`}
      >
        <SectionLabel>Work experience</SectionLabel>
        <h2 className="mb-4 font-display text-3xl font-extrabold tracking-tight text-text md:text-4xl">
          Where I've worked
        </h2>
        <p className="mx-auto mb-16 max-w-xl text-[15px] leading-relaxed text-muted">
          A track record of building production software and enterprise modules across real-world operational environments.
        </p>
      </div>

      {/* Cyber-Timeline Container */}
      <div className="relative ml-10 space-y-10 md:ml-16 md:space-y-12">
        {/* Continuous Glowing Vertical Line */}
        <div
          aria-hidden="true"
          className="absolute -left-10 top-6 h-[calc(100%-48px)] w-0.5 -translate-x-1/2 bg-gradient-to-b from-accent via-accent2 to-transparent opacity-40 md:-left-16"
        />

        {/* Timeline Cards */}
        {EXPERIENCE.map((e, i) => (
          <ExperienceCard
            key={e.company}
            exp={e}
            index={i}
            delay={DELAYS[i] ?? ""}
          />
        ))}
      </div>
    </section>
  );
}
