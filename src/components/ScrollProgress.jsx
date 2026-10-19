import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

/**
 * Thin page-progress bar pinned to the top of the viewport.
 * Driven directly by the user's scroll position, so it is not gated on reduced-motion.
 */
export default function ScrollProgress() {
  const barRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[60] h-[3px] w-full">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-accent to-accent2"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
