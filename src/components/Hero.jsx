import { Fragment, useLayoutEffect, useRef } from "react";
import { PROFILE } from "../data/portfolio";
import { gsap, MOTION_OK } from "../lib/gsap";
import DownloadPdfButton from "./DownloadPdfButton";

/**
 * Hero section. Name reveals word by word on load; on scroll the copy fades
 * back while the photo and its two floating buttons drift at different speeds.
 */
export default function Hero() {
  const rootRef = useRef(null);
  const words = PROFILE.name.split(" ");

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(rootRef);

    mm.add(MOTION_OK, () => {
      gsap
        .timeline({ delay: 0.15, defaults: { ease: "power3.out" } })
        .from("[data-hero-badge]", { y: 16, opacity: 0, duration: 0.6 })
        .from("[data-hero-word]", { yPercent: 110, duration: 0.9, stagger: 0.12 }, "-=0.3")
        .from("[data-hero-fade]", { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.5")
        .from("[data-hero-photo]", { scale: 0.92, opacity: 0, duration: 1 }, "-=0.9");

      const scrub = { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-hero-copy]", { y: -70, opacity: 0.15, scale: 0.97, ease: "none", scrollTrigger: scrub });
      gsap.to("[data-hero-photo]", { y: 90, ease: "none", scrollTrigger: scrub });
      gsap.to("[data-float='a']", { y: -60, ease: "none", scrollTrigger: scrub });
      gsap.to("[data-float='b']", { y: 50, ease: "none", scrollTrigger: scrub });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="mx-auto flex max-w-5xl flex-col items-center gap-12 px-5 pb-16 pt-32 md:flex-row md:px-8 md:pb-24 md:pt-44"
    >
      <div data-hero-copy className="flex-1 space-y-6">
        <div
          data-hero-badge
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent2" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            {PROFILE.availability}
          </span>
        </div>

        <h1 className="font-display text-[34px] font-extrabold leading-[1.1] tracking-tight text-text sm:text-[42px] md:text-[52px]">
          {words.map((w, i) => (
            <Fragment key={w}>
              {/* overflow-hidden mask lets each word rise into view; padding keeps descenders unclipped */}
              <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span data-hero-word className="inline-block">
                  {w}
                </span>
              </span>
              {i < words.length - 1 && " "}
            </Fragment>
          ))}
        </h1>
        <p data-hero-fade className="font-mono text-base text-accent md:text-lg">{PROFILE.role}</p>
        <p data-hero-fade className="max-w-2xl text-justify text-[16.5px] leading-relaxed text-muted">{PROFILE.tagline}</p>

        <div data-hero-fade className="flex flex-col gap-4 pt-2 sm:flex-row">
          <a
            href="#work"
            className="liquid-glass-accent rounded-xl bg-accent px-8 py-3.5 text-center font-mono text-[13px] font-medium text-bg transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-accent/30"
          >
            View projects
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="liquid-glass rounded-xl px-8 py-3.5 text-center font-mono text-[13px] text-text transition-all duration-300 hover:scale-[1.03] hover:text-accent"
          >
            Get in touch
          </a>
          <DownloadPdfButton
            label="Download Portfolio PDF"
            className="liquid-glass rounded-xl px-8 py-3.5 text-center font-mono text-[13px] text-text transition-all duration-300 hover:scale-[1.03] hover:text-accent"
          />
        </div>

        <div data-hero-fade aria-hidden="true" className="hidden items-center gap-3 pt-6 md:flex">
          <span className="relative block h-10 w-px overflow-hidden bg-line">
            <span className="scroll-cue-line absolute left-0 top-0 block h-1/2 w-full bg-accent" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Scroll</span>
        </div>
      </div>

      <div className="relative flex w-full flex-1 items-center justify-center py-4">
        <div data-hero-photo className="relative z-10 max-h-[520px] max-w-[92%]">
          <div className="rounded-3xl transition-transform duration-500 hover:scale-[1.02]">
            {PROFILE.photo ? (
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                width={1504}
                height={2256}
                fetchpriority="high"
                className="max-h-[500px] w-auto rounded-3xl object-contain drop-shadow-2xl"
              />
            ) : (
              <div className="flex aspect-square w-72 items-center justify-center rounded-3xl border border-dashed border-line bg-surface/30">
                <span className="font-mono text-[13px] text-muted">
                  {"// add your photo here"}
                </span>
              </div>
            )}
          </div>

          {/* Wrappers carry the scroll drift; the links keep their own hover scale. */}
          <div data-float="a" className="absolute -right-3 -top-3 z-20">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-text text-bg shadow-xl transition-transform duration-200 hover:scale-110 hover:shadow-2xl md:h-14 md:w-14"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </a>
          </div>

          <div data-float="b" className="absolute -bottom-3 -left-3 z-20">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-bg shadow-xl transition-transform duration-200 hover:scale-110 hover:shadow-2xl md:h-14 md:w-14"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
