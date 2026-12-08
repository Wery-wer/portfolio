import { useState } from "react";
import { PROFILE } from "../data/portfolio";
import { useInView } from "../hooks/useInView";
import DownloadPdfButton from "./DownloadPdfButton";

/**
 * Contact section — bold CTA with gradient glow, liquid-glass buttons, and interactive CV preview modal.
 */
export default function Contact() {
  const [ref, isVisible] = useInView();
  const [showCV, setShowCV] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handleOpenCV = () => {
    setIsClosing(false);
    setShowCV(true);
  };

  const handleCloseCV = () => {
    setIsClosing(true);
    setTimeout(() => {
      setShowCV(false);
      setIsClosing(false);
    }, 240);
  };

  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-20 md:px-8 md:py-32">
      <div
        ref={ref}
        className={`reveal-hidden ${isVisible ? "reveal-visible" : ""}`}
      >
        <div className="liquid-glass relative overflow-hidden rounded-3xl">
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full opacity-20 blur-3xl" style={{ background: "var(--accent)" }} />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full opacity-15 blur-3xl" style={{ background: "var(--accent2)" }} />

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: "linear-gradient(var(--text) 1px,transparent 1px),linear-gradient(90deg,var(--text) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />

          <div className="relative z-10 flex flex-col items-center px-8 py-16 text-center md:px-16 md:py-20">
            <div className="liquid-glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent2" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                {PROFILE.availability}
              </span>
            </div>

            <h2 className="font-display text-[36px] font-extrabold leading-tight tracking-tight text-text md:text-[52px] lg:text-[60px]">
              Got a project?
              <br />
              <span className="text-accent">Let's build it.</span>
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              Whether it's a new product, an existing system, or just an idea —
              I'm ready to turn it into something real.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="liquid-glass-accent group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-accent px-8 py-4 font-mono text-[14px] font-semibold text-bg shadow-lg shadow-accent/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/40"
              >
                <span className="absolute inset-0 -translate-x-full skew-x-12 bg-white/20 transition-transform duration-500 group-hover:translate-x-full" />
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                Email me
              </a>

              <button
                type="button"
                onClick={handleOpenCV}
                className="liquid-glass group inline-flex items-center gap-3 rounded-2xl px-8 py-4 font-mono text-[14px] font-semibold text-text transition-all duration-300 hover:scale-105 hover:border-accent/40 hover:text-accent hover:shadow-lg"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
                View CV
                <span className="text-accent opacity-0 transition-opacity group-hover:opacity-100">✦</span>
              </button>

              <DownloadPdfButton
                label="Portfolio PDF"
                className="liquid-glass rounded-2xl px-8 py-4 font-mono text-[14px] font-semibold text-text transition-all duration-300 hover:scale-105 hover:text-accent hover:shadow-lg"
              />

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass group inline-flex items-center gap-3 rounded-2xl px-8 py-4 font-mono text-[14px] font-semibold text-text transition-all duration-300 hover:scale-105 hover:text-accent"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                LinkedIn
                <span className="text-muted transition-colors group-hover:text-accent">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {showCV && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          <div
            className={`fixed inset-0 bg-black/75 backdrop-blur-md ${isClosing ? "animate-backdrop-out" : "animate-backdrop-in"}`}
            onClick={handleCloseCV}
          />

          <div
            className={`liquid-glass relative z-10 flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-surface/95 shadow-2xl ${
              isClosing ? "animate-modal-pop-out" : "animate-modal-pop-in"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/60 bg-surface/80 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex space-x-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block cursor-pointer transition-transform hover:scale-125" onClick={handleCloseCV} />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="h-3 w-3 rounded-full bg-green-500/80 inline-block" />
                </div>
                <span className="font-mono text-sm font-semibold text-text">
                  CV_Wery_Holanta_Mangera.pdf
                </span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.cv}
                  download="CV_Wery_Holanta_Mangera.pdf"
                  className="liquid-glass-accent inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 font-mono text-[13px] font-semibold text-bg shadow-md transition-all hover:scale-105"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Download CV
                </a>

                <button
                  type="button"
                  onClick={handleCloseCV}
                  className="liquid-glass flex h-9 w-9 items-center justify-center rounded-xl text-muted transition-all hover:scale-110 hover:text-text"
                  aria-label="Close preview"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-neutral-900/40 p-2 sm:p-4">
              <iframe
                src={PROFILE.cv}
                title="CV Preview"
                className="h-full w-full rounded-2xl border border-line/30 bg-white shadow-inner"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
