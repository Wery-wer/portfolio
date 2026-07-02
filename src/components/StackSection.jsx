import { useEffect, useRef, useState } from "react";
import { STACK } from "../data/portfolio";
import SectionLabel from "./SectionLabel";
import { useInView } from "../hooks/useInView";

/**
 * Floating bubble tech stack — no bounding box, bubbles drift freely.
 * Physics-lite drift with hover-to-grow.
 */
export default function StackSection() {
  const containerRef = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [headingRef, headingVisible] = useInView();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const bubbles = Array.from(container.querySelectorAll("[data-bubble]"));
    const state = bubbles.map((el, i) => {
      const angle = (i / bubbles.length) * Math.PI * 2;
      return {
        el,
        baseX: 50 + Math.cos(angle) * (24 + (i % 3) * 5),
        baseY: 50 + Math.sin(angle) * (24 + ((i + 1) % 3) * 5),
        phaseX: Math.random() * Math.PI * 2,
        phaseY: Math.random() * Math.PI * 2,
        speedX: 0.0006 + Math.random() * 0.0005,
        speedY: 0.0006 + Math.random() * 0.0005,
        ampX: 4 + Math.random() * 3,
        ampY: 4 + Math.random() * 3,
      };
    });

    let raf;
    function animate(t) {
      for (const s of state) {
        const x = s.baseX + Math.sin(t * s.speedX + s.phaseX) * s.ampX;
        const y = s.baseY + Math.cos(t * s.speedY + s.phaseY) * s.ampY;
        s.el.style.left = `${x}%`;
        s.el.style.top  = `${y}%`;
      }
      raf = requestAnimationFrame(animate);
    }
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="mx-auto max-w-5xl px-5 py-14 md:px-8">
      {/* Heading with reveal */}
      <div
        ref={headingRef}
        className={`reveal-hidden text-center ${headingVisible ? "reveal-visible" : ""}`}
      >
        <SectionLabel>Tech stack</SectionLabel>
      </div>

      {/* Bubble field — no border box, transparent background */}
      <div
        ref={containerRef}
        className="relative mx-auto h-[340px] w-full overflow-hidden sm:h-[400px] md:h-[460px]"
      >
        {STACK.map((tech) => (
          <div
            key={tech.slug}
            data-bubble
            onMouseEnter={() => setHovered(tech.slug)}
            onMouseLeave={() => setHovered(null)}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center"
            style={{
              transform: `translate(-50%, -50%) scale(${hovered === tech.slug ? 1.4 : 1})`,
              transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              zIndex: hovered === tech.slug ? 10 : 1,
            }}
          >
            <div
              className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface shadow-md sm:h-16 sm:w-16"
              style={{
                boxShadow: hovered === tech.slug
                  ? `0 0 0 3px ${tech.color}44, 0 8px 24px ${tech.color}22`
                  : undefined,
              }}
            >
              <img
                src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color.replace("#", "")}`}
                alt={tech.name}
                width={28}
                height={28}
                loading="lazy"
              />
            </div>
            <span
              className={`absolute -bottom-7 whitespace-nowrap rounded-full border border-line bg-bg px-2 py-0.5 font-mono text-[10px] text-muted shadow-sm transition-opacity duration-200 ${
                hovered === tech.slug ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
