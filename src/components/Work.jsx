import { useLayoutEffect, useRef } from "react";
import { PROJECTS } from "../data/portfolio";
import SectionLabel from "./SectionLabel";
import FeaturedProjectCard from "./FeaturedProjectCard";
import { useInView } from "../hooks/useInView";
import { gsap, MOTION_OK, DESKTOP } from "../lib/gsap";

// Each card sticks a little lower than the previous one so the earlier card's
// top edge stays visible above it. Keep in sync with .stack-item in index.css.
const STICKY_TOP = 96;
const STICKY_STEP = 14;

/**
 * Work section — project cards that stack as you scroll (desktop),
 * and a plain list on mobile or when reduced motion is requested.
 */
export default function Work() {
  const [headingRef, headingVisible] = useInView();
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef);

    mm.add(`${MOTION_OK} and ${DESKTOP}`, () => {
      const items = gsap.utils.toArray("[data-stack-item]");

      // As the next card rises into its stuck position, push this one back.
      items.slice(0, -1).forEach((item, i) => {
        // Explicit start values: GSAP cannot interpolate `filter` from "none", which rendered the card black.
        gsap.fromTo(
          item.querySelector("[data-card]"),
          { scale: 1, filter: "brightness(1)" },
          {
            scale: 0.94,
            filter: "brightness(0.72)",
            transformOrigin: "50% 0%",
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: items[i + 1],
              start: "top 92%",
              end: `top ${STICKY_TOP + (i + 1) * STICKY_STEP}px`,
              scrub: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="mx-auto max-w-5xl px-5 py-14 md:px-8">
      <div
        ref={headingRef}
        className={`reveal-hidden text-center ${headingVisible ? "reveal-visible" : ""}`}
      >
        <SectionLabel>Selected work</SectionLabel>
        <h2 className="mb-10 font-display text-2xl font-semibold text-text md:text-3xl">
          Projects &amp; research
        </h2>
      </div>

      <div>
        {PROJECTS.map((p, i) => (
          <div
            key={p.id}
            data-stack-item
            className="stack-item"
            style={{ "--stack-top": `${STICKY_TOP + i * STICKY_STEP}px` }}
          >
            <FeaturedProjectCard project={p} index={i} total={PROJECTS.length} />
          </div>
        ))}
      </div>
    </section>
  );
}
