import { useState, useEffect, useRef } from "react";
import { PROFILE } from "../data/portfolio";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { href: "#top",        label: "Profile"    },
  { href: "#work",       label: "Work"       },
  { href: "#experience", label: "Experience" },
  { href: "#contact",    label: "Contact"    },
];

/**
 * Fixed navigation bar with logo, nav links, CTA and theme toggle.
 */
export default function Nav({ theme, setTheme }) {
  const [activeSection, setActiveSection] = useState("#top");
  const isScrollingRef = useRef(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (isScrollingRef.current) return;

      const scrollPos = window.scrollY + 350;
      let current = "#top";

      for (const link of NAV_LINKS) {
        const id = link.href.replace("#", "");
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            current = link.href;
            break;
          }
        }
      }

      // If at very bottom of page, highlight contact
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
        current = "#contact";
      } else if (window.scrollY < 350) {
        current = "#top";
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setActiveSection(href);
    isScrollingRef.current = true;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      isScrollingRef.current = false;
    }, 800);

    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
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
