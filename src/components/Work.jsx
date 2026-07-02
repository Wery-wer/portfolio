import { PROJECTS } from "../data/portfolio";
import SectionLabel from "./SectionLabel";
import ProjectCard from "./ProjectCard";
import { useInView } from "../hooks/useInView";

const STAGGER = ["", "reveal-delay-100", "reveal-delay-200", "reveal-delay-300", "reveal-delay-400"];

/**
 * Work section — grid of project cards.
 */
export default function Work() {
  const [headingRef, headingVisible] = useInView();

  return (
    <section id="work" className="mx-auto max-w-5xl px-5 py-14 md:px-8">
      <div
        ref={headingRef}
        className={`reveal-hidden text-center ${headingVisible ? "reveal-visible" : ""}`}
      >
        <SectionLabel>Selected work</SectionLabel>
        <h2 className="mb-10 font-display text-2xl font-semibold text-text md:text-3xl">
          Projects &amp; research
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-7">
        {PROJECTS.map((p, i) => (
          <div key={p.id} className={i === 1 ? "md:mt-16" : undefined}>
            <ProjectCard project={p} delay={STAGGER[i] ?? ""} />
          </div>
        ))}
      </div>
    </section>
  );
}
