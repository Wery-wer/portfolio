import { useState, useLayoutEffect, useRef } from "react";
import { PROFILE } from "../data/portfolio";
import ThemeToggle from "./ThemeToggle";
import { ScrollTrigger } from "../lib/gsap";

const NAV_LINKS = [
  { href: "#top",        label: "Profile"    },
  { href: "#work",       label: "Work"       },
  { href: "#experience", label: "Experience" },
  { href: "#contact",    label: "Contact"    },
];

/**
 * Fixed navigation bar with logo, nav links, CTA and theme toggle.
 * Active link follows the section crossing 45% of the viewport; ScrollTrigger is used
 * instead of offsetTop math so sticky/stacked sections cannot throw it off.
 */
export default function Nav({ theme, setTheme }) {
  const [activeSection, setActiveSection] = useState("#top");
  const isScrollingRef = useRef(false);
  const timeoutRef = useRef(null);

  useLayoutEffect(() => {
    const triggers = NAV_LINKS.map((link) => {
      const el = document.getElementById(link.href.slice(1));
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => {
          if (self.isActive && !isScrollingRef.current) setActiveSection(link.href);
        },
      });
    });

    // Near the very bottom of the page, highlight Contact.
    triggers.push(
      ScrollTrigger.create({
        trigger: document.body,
        start: "bottom-=120 bottom",
        end: "bottom bottom",
        onToggle: (self) => {
          if (self.isActive && !isScrollingRef.current) setActiveSection("#contact");
        },
      })
    );

    return () => triggers.forEach((t) => t && t.kill());
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setActiveSection(href);
    isScrollingRef.current = true;

    // Ignore intermediate sections while the smooth scroll runs.
    const unlock = () => {
      isScrollingRef.current = false;
      window.removeEventListener("scrollend", unlock);
    };
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    window.addEventListener("scrollend", unlock, { once: true });
    timeoutRef.current = setTimeout(unlock, 1500);

    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-black/10 bg-bg/80 backdrop-blur-md dark:border-white/10">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight text-text">
          wery<span className="text-accent">.</span>dev
        </a>

        <div className="liquid-glass hidden items-center gap-1 rounded-full p-1.5 shadow-lg md:flex">
          {NAV_LINKS.map((l) => {
            const isActive = activeSection === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleNavClick(e, l.href)}
                className={`rounded-full px-5 py-2 font-mono text-[13px] font-medium transition-all duration-300 ${
                  isActive
                    ? "liquid-glass scale-[1.02] text-text shadow-md font-semibold"
                    : "text-muted hover:liquid-glass hover:scale-[1.02] hover:text-text hover:shadow-md"
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="liquid-glass hidden rounded-full px-5 py-2 font-mono text-[13px] font-semibold text-text shadow-md transition-all duration-300 hover:scale-105 hover:text-accent sm:block"
          >
            Say hi
          </a>
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>
      </nav>
    </header>
  );
}
