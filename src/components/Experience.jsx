import { useLayoutEffect, useRef, useState } from "react";
import { EXPERIENCE } from "../data/portfolio";
import SectionLabel from "./SectionLabel";
import ExperienceNav from "./ExperienceNav";
import ExperiencePanel from "./ExperiencePanel";
import { useInView } from "../hooks/useInView";
import { gsap, ScrollTrigger, MOTION_OK, LARGE } from "../lib/gsap";

/**
 * Experience — sticky master–detail. On large screens the job list on the left
 * stays pinned while the detail panels scroll past; the panel crossing 55% of the
 * viewport becomes active. Below `lg` the panels simply stack.
 */
export default function Experience() {
  const [headingRef, headingVisible] = useInView();
  const rootRef = useRef(null);
  const panelsRef = useRef(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(rootRef);

    // Scroll-spy for the sticky list. Not decorative motion, so not gated on reduced-motion.
    mm.add(LARGE, () => {
      gsap.utils.toArray("[data-exp-panel]").forEach((panel, i) => {
        ScrollTrigger.create({
          trigger: panel,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    });

    mm.add(`${MOTION_OK} and ${LARGE}`, () => {
      gsap.fromTo(
        "[data-rail-fill]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: panelsRef.current, start: "top 60%", end: "bottom 60%", scrub: true },
        }
      );
    });

    mm.add(MOTION_OK, () => {
      // Animate the inner card; the outer <article> owns the active/inactive opacity.
      gsap.utils.toArray("[data-exp-inner]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el.parentElement, start: "top 85%", toggleActions: "play none none none" },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const scrollToPanel = (i) => {
    document.getElementById(`exp-${i}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="experience" ref={rootRef} className="mx-auto max-w-5xl px-5 py-20 md:px-8 md:py-28">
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

      <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
        {/* Grid cell stretches to the full height; the sticky child moves inside it. */}
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <ExperienceNav items={EXPERIENCE} activeIndex={active} onSelect={scrollToPanel} />
          </div>
        </aside>

        <div ref={panelsRef} className="space-y-8 lg:space-y-24">
          {EXPERIENCE.map((e, i) => (
            <ExperiencePanel key={e.company} exp={e} index={i} active={i === active} />
          ))}
        </div>
      </div>
    </section>
  );
}
