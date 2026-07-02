import React, { useEffect, useRef, useState } from "react";

/**
 * Wery Holanta Mangera — Developer Portfolio
 * Tech stack: React + Tailwind (single-file component)
 * Theme: dark-first, starfield background, recruiter-facing
 */

// ---------------------------------------------------------------------------
// Data — sourced from CV_Wery_Holanta_Mangera.pdf and Porto_Wery.pdf
// ---------------------------------------------------------------------------

const PROFILE = {
  name: "Wery Holanta Mangera",
  role: "Mobile & Fullstack Developer",
  tagline:
    "Computer Science graduate building scalable mobile apps and enterprise systems — from Kotlin and Flutter front ends to PHP/SQL back ends, with HAKI-certified computer vision research along the way.",
  email: "weryholanta071@gmail.com",
  linkedin: "https://www.linkedin.com/in/weryholantamangera/",
  github: "https://github.com/Wery-wer",
  availability: "Open to new opportunities",
  photo: "",
};

// Each entry maps to a simple-icons slug for the logo. Logos render via
// a CDN so no binary assets need to ship with the project.
const STACK = [
  { name: "Kotlin", slug: "kotlin", color: "#7F52FF" },
  { name: "Flutter", slug: "flutter", color: "#02569B" },
  { name: "Dart", slug: "dart", color: "#0175C2" },
  { name: "PHP", slug: "php", color: "#777BB4" },
  { name: "JavaScript", slug: "javascript", color: "#F7DF1E" },
  { name: "React", slug: "react", color: "#61DAFB" },
  { name: "HTML5", slug: "html5", color: "#E34F26" },
  { name: "Firebase", slug: "firebase", color: "#FFCA28" },
  { name: "Python", slug: "python", color: "#3776AB" },
  { name: "TensorFlow", slug: "tensorflow", color: "#FF6F00" },
  { name: "MySQL", slug: "mysql", color: "#4479A1" },
  { name: "Figma", slug: "figma", color: "#F24E1E" },
  { name: "Git", slug: "git", color: "#F05032" },
  { name: "Jetpack Compose", slug: "jetpackcompose", color: "#4285F4" },
];

const PROJECTS = [
  {
    id: "rasagram",
    name: "RasaGram",
    period: "2024",
    tag: "Mobile · Computer Vision",
    role: "Mobile Developer",
    description:
      "Android app that recognizes traditional Indonesian dishes from a photo in real time, built during the Bangkit Academy mobile cohort by Google, Tokopedia, Gojek & Traveloka.",
    stack: ["Kotlin", "Jetpack Compose", "TensorFlow Lite"],
    link: "https://github.com/RasaGram/Android-Development",
    linkLabel: "github.com/RasaGram",
    accent: "orange",
    image: "",
  },
  {
    id: "cookos",
    name: "Cookos",
    period: "2023 · Capstone",
    tag: "Mobile · Student Life",
    role: "Mobile Developer",
    description:
      "Flutter app that helps students discover budget-friendly traditional Indonesian recipes, with price filters and community ratings — built as a final college capstone project.",
    stack: ["Flutter", "Dart", "Firebase"],
    link: "https://github.com/Wery-wer/COOKOS_Mobile",
    linkLabel: "github.com/Wery-wer/COOKOS_Mobile",
    accent: "teal",
    image: "",
  },
  {
    id: "ecommerce",
    name: "Shoe Store E-Commerce",
    period: "2024 · BuildWithAngga",
    tag: "Mobile · E-Commerce",
    role: "Mobile Developer",
    description:
      "Fully functional e-commerce app with product listings, checkout flow, and profile management, built in a structured course to practice production-style Flutter architecture.",
    stack: ["Flutter", "Dart"],
    link: "https://github.com/Wery-wer/COOKOS_Mobile",
    linkLabel: "github.com/Wery-wer",
    accent: "orange",
    image: "",
  },
  {
    id: "fsac",
    name: "FSAC — Finance System & Accounting Controller",
    period: "Jul – Aug 2024 · Telkom Internship",
    tag: "Web · Enterprise",
    role: "Front End Web Developer Intern",
    description:
      "Redesigned the UI and built responsive ReactJS components for Telkom's internal meeting-room booking and finance system, alongside bug fixes and performance work.",
    stack: ["ReactJS", "HTML", "CSS"],
    link: "https://github.com/Dull04/Mr.Boss_FSAI",
    linkLabel: "github.com/Dull04/Mr.Boss_FSAI",
    accent: "teal",
    image: "",
  },
  {
    id: "yolov9",
    name: "Traffic Accident Severity Detection",
    period: "2025 · Final Thesis",
    tag: "Computer Vision · Research",
    role: "Researcher",
    description:
      "One-stage YOLOv9 model that classifies traffic accident severity (No Accident / Moderate / Severe) from CCTV footage. Copyright-registered with Indonesia's Ministry of Law.",
    stack: ["Python", "YOLOv9", "Computer Vision"],
    link: null,
    linkLabel: "HAKI-registered · Ministry of Law, Indonesia",
    accent: "orange",
    badge: true,
    image: "",
  },
];

const EXPERIENCE = [
  {
    company: "PT Kirana Megatara",
    location: "Jakarta, Indonesia",
    role: "Fullstack Web Developer Intern",
    period: "Aug 2025 — Feb 2026",
    points: [
      "Enhanced the GENBA Audit Scoring module using PHP, AJAX, and SQL to support operations across 14 factories and the Head Office, ensuring high data accuracy for audit processes.",
      "Designed and developed a full-stack Asset Management module — AJAX backend, SQL database — to digitize inventory tracking and improve reporting efficiency for HO and factories.",
    ],
  },
  {
    company: "Telkom Graha Merah Putih Bandung",
    location: "Bandung, Indonesia",
    role: "Front End Web Developer Intern",
    period: "Jul 2024 — Aug 2024",
    points: [
      "Improved and redesigned the user interface of FSAC, a web-based internal app for meeting room bookings.",
      "Developed responsive frontend components using ReactJS and HTML to enhance user experience.",
      "Collaborated on bug fixing, performance optimization, and UI/UX improvements across the app.",
    ],
  },
  {
    company: "PT Telkom Regional VI Kalimantan",
    location: "East Kalimantan, Indonesia",
    role: "IT Support Intern",
    period: "Jan 2020 — Mar 2020",
    points: [
      "Designed network routing paths using Cisco networking tools.",
      "Troubleshot and repaired LAN network issues to ensure uninterrupted connectivity.",
    ],
  },
  {
    company: "Bangkit Academy by Google, Tokopedia, Gojek & Traveloka",
    location: "Remote",
    role: "Mobile Developer Cohort",
    period: "Feb 2024 — Jun 2024",
    points: [
      "Completed 8+ courses and 5 specializations across the mobile developer learning path.",
      "Contributed to building RasaGram, a front-end mobile application using Kotlin and Jetpack Compose.",
    ],
  },
];

// ---------------------------------------------------------------------------
// Theme hook
// ---------------------------------------------------------------------------

function useTheme() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return [theme, setTheme];
}

// ---------------------------------------------------------------------------
// Starfield background
// ---------------------------------------------------------------------------

function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let stars = [];
    let raf;
    let width = 0;
    let height = 0;

    function resize() {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * devicePixelRatio;
      canvas.height = height * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

      const density = Math.min(180, Math.floor((width * height) / 9000));
      stars = Array.from({ length: density }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.3,
        baseAlpha: Math.random() * 0.5 + 0.25,
        speed: Math.random() * 0.015 + 0.004,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function draw(t) {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const color = isDark ? "255,255,255" : "30,30,40";
      for (const s of stars) {
        const twinkle = Math.sin(t * s.speed + s.phase) * 0.35 + 0.65;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${(s.baseAlpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function ThemeToggle({ theme, setTheme }) {
  const isDark = theme === "dark";
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle color theme"
      className="group relative flex h-9 w-16 items-center rounded-full border border-line bg-surface px-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-bg shadow-sm transition-transform duration-300 ${
          isDark ? "translate-x-7" : "translate-x-0"
        }`}
      >
        {isDark ? "🌙" : "☀"}
      </span>
    </button>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="font-mono text-[12px] uppercase tracking-[0.2em] text-accent">
        {children}
      </span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------

function Nav({ theme, setTheme }) {
  const links = [
    { href: "#work", label: "Work" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="fixed top-0 z-50 w-full border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight text-text">
          wery<span className="text-accent">.</span>dev
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[13px] text-muted transition-colors hover:text-text"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="hidden rounded-lg border border-line px-4 py-2 font-mono text-[13px] text-text transition-colors hover:border-accent hover:text-accent sm:block"
          >
            Say hi
          </a>
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex max-w-5xl flex-col items-center gap-12 px-5 pb-16 pt-32 md:flex-row md:px-8 md:pb-24 md:pt-44"
    >
      <div className="flex-1 space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent2" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            {PROFILE.availability}
          </span>
        </div>

        <h1 className="font-display text-[34px] font-bold leading-[1.15] tracking-tight text-text sm:text-[42px] md:text-[48px]">
          {PROFILE.name}
        </h1>
        <p className="font-mono text-base text-accent md:text-lg">{PROFILE.role}</p>

        <p className="max-w-2xl text-[16.5px] leading-relaxed text-muted">{PROFILE.tagline}</p>

        <div className="flex flex-col gap-4 pt-2 sm:flex-row">
          <a
            href="#work"
            className="rounded-lg bg-accent px-8 py-3.5 text-center font-mono text-[13px] font-medium text-bg transition-transform hover:scale-[0.98]"
          >
            View projects
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="rounded-lg border border-line px-8 py-3.5 text-center font-mono text-[13px] text-text transition-colors hover:border-accent hover:text-accent"
          >
            Get in touch
          </a>
        </div>
      </div>

      <div className="relative w-full flex-1">
        <div className="group relative aspect-square overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-accent/10 md:aspect-[4/3]">
          {PROFILE.photo ? (
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-mono text-[13px] text-muted">
                {"// add your photo here"}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// Floating bubble tech stack — physics-lite drift with hover-to-grow.
function StackSection() {
  const containerRef = useRef(null);
  const [hovered, setHovered] = useState(null);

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
        s.el.style.top = `${y}%`;
      }
      raf = requestAnimationFrame(animate);
    }
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="mx-auto max-w-5xl px-5 py-14 md:px-8">
      <SectionLabel>Tech stack</SectionLabel>
      <div
        ref={containerRef}
        className="relative mx-auto h-[340px] w-full overflow-hidden rounded-2xl border border-line bg-surface/40 sm:h-[400px] md:h-[460px]"
      >
        {STACK.map((tech) => (
          <div
            key={tech.slug}
            data-bubble
            onMouseEnter={() => setHovered(tech.slug)}
            onMouseLeave={() => setHovered(null)}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center transition-transform duration-300 ease-out"
            style={{
              transform: `translate(-50%, -50%) scale(${
                hovered === tech.slug ? 1.35 : 1
              })`,
              zIndex: hovered === tech.slug ? 10 : 1,
            }}
          >
            <div
              className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface shadow-md sm:h-16 sm:w-16"
              style={{
                boxShadow:
                  hovered === tech.slug ? `0 0 0 3px ${tech.color}33` : undefined,
              }}
            >
              <img
                src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color.replace(
                  "#",
                  ""
                )}`}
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

function ProjectCard({ project }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-line bg-surface transition-shadow duration-300 hover:shadow-[0_12px_24px_rgba(0,0,0,0.12)]">
      <div className="image-zoom relative h-64 w-full overflow-hidden bg-surface2 md:h-80">
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-mono text-[12px] text-muted">
              {"// add project screenshot here"}
            </span>
          </div>
        )}
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {project.tag.split(" · ").map((t) => (
            <span
              key={t}
              className="rounded-full bg-bg/90 px-3 py-1 font-mono text-[11px] text-text backdrop-blur-sm"
            >
              {t}
            </span>
          ))}
          {project.badge && (
            <span className="rounded-full bg-bg/90 px-3 py-1 font-mono text-[11px] text-accent backdrop-blur-sm">
              HAKI ★
            </span>
          )}
        </div>
      </div>
      <div className="p-6 md:p-8">
        <h3 className="mb-2 font-display text-xl font-semibold text-text">{project.name}</h3>
        <p className="mb-4 text-[14.5px] leading-relaxed text-muted">{project.description}</p>
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
          Role: {project.role}
        </p>
        <div className="mt-4 border-t border-line pt-4">
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[12.5px] text-accent hover:underline"
            >
              {project.linkLabel} <ExternalLinkIcon />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-[12.5px] text-accent2">
              {project.linkLabel}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function FeaturedProjectCard({ project }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-line bg-surface transition-shadow duration-300 hover:shadow-[0_12px_24px_rgba(0,0,0,0.12)] md:col-span-2">
      <div className="flex flex-col md:flex-row">
        <div className="image-zoom relative h-64 w-full overflow-hidden bg-surface2 md:h-auto md:w-3/5">
          {project.image ? (
            <img
              src={project.image}
              alt={project.name}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-mono text-[12px] text-muted">
                {"// add project screenshot here"}
              </span>
            </div>
          )}
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {project.tag.split(" · ").map((t) => (
              <span
                key={t}
                className="rounded-full bg-bg/90 px-3 py-1 font-mono text-[11px] text-text backdrop-blur-sm"
              >
                {t}
              </span>
            ))}
            {project.badge && (
              <span className="rounded-full bg-bg/90 px-3 py-1 font-mono text-[11px] text-accent backdrop-blur-sm">
                HAKI ★
              </span>
            )}
          </div>
        </div>
        <div className="flex w-full flex-col justify-center p-6 md:w-2/5 md:p-12">
          <h3 className="mb-2 font-display text-xl font-semibold text-text">{project.name}</h3>
          <p className="mb-4 text-[14.5px] leading-relaxed text-muted">{project.description}</p>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-wider text-muted">
            Role: {project.role}
          </p>
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[12.5px] text-accent hover:underline"
            >
              {project.linkLabel} <ExternalLinkIcon />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-[12.5px] text-accent2">
              {project.linkLabel}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function Work() {
  const regular = PROJECTS.slice(0, -1);
  const featured = PROJECTS[PROJECTS.length - 1];
  return (
    <section id="work" className="mx-auto max-w-5xl px-5 py-14 md:px-8">
      <SectionLabel>Selected work</SectionLabel>
      <h2 className="mb-10 font-display text-2xl font-semibold text-text md:text-3xl">
        Projects &amp; research
      </h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-7">
        {regular.map((p, i) => (
          <div key={p.id} className={i === 1 ? "md:mt-16" : undefined}>
            <ProjectCard project={p} />
          </div>
        ))}
        <FeaturedProjectCard project={featured} />
      </div>
    </section>
  );
}

function ExperienceCard({ exp }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent/40 md:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-[17px] font-semibold text-text">{exp.company}</h3>
        <span className="font-mono text-[11.5px] text-muted">{exp.period}</span>
      </div>
      <p className="mt-0.5 font-mono text-[12.5px] text-accent">
        {exp.role}
        <span className="text-muted"> · {exp.location}</span>
      </p>
      <ul className="mt-4 space-y-2">
        {exp.points.map((pt, i) => (
          <li key={i} className="flex gap-2 text-[14px] leading-relaxed text-muted">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted/60" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-5 py-14 md:px-8">
      <SectionLabel>Work experience</SectionLabel>
      <h2 className="mb-10 font-display text-2xl font-semibold text-text md:text-3xl">
        Where I've worked
      </h2>
      <div className="grid gap-5 md:grid-cols-2">
        {EXPERIENCE.map((e) => (
          <ExperienceCard key={e.company} exp={e} />
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-20 md:px-8 md:py-28">
      <div className="rounded-2xl border border-line bg-surface p-8 text-center md:p-14">
        <h2 className="mx-auto max-w-xl font-display text-2xl font-bold leading-tight text-text md:text-4xl">
          Let's work together
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="rounded-lg bg-accent px-6 py-3 font-mono text-[13px] font-medium text-bg transition-transform hover:scale-[0.98]"
          >
            Email me
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-line px-6 py-3 font-mono text-[13px] text-text transition-colors hover:border-accent hover:text-accent"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 py-8 font-mono text-[12px] text-muted md:flex-row md:px-8">
        <span>
          © {new Date().getFullYear()} {PROFILE.name}
        </span>
        <span>Built with React &amp; Tailwind</span>
      </div>
    </footer>
  );
}

// ---------------------------------------------------------------------------
// Root
// ---------------------------------------------------------------------------

export default function Portfolio() {
  const [theme, setTheme] = useTheme();

  return (
    <div
      className={`relative min-h-screen bg-bg font-body text-text transition-colors duration-300 ${
        theme === "dark" ? "dark" : ""
      }`}
    >
      <style>{`
        :root {
          --bg: #FAF9F6;
          --surface: #FFFFFF;
          --surface2: #F1EFE9;
          --line: #E4E1D8;
          --text: #16181D;
          --muted: #5C6270;
          --accent: #E85D2F;
          --accent2: #0E8C7F;
        }
        .dark {
          --bg: #0B0E14;
          --surface: #141925;
          --surface2: #1B2230;
          --line: #2A3142;
          --text: #E8EAED;
          --muted: #8A93A6;
          --accent: #FF7A45;
          --accent2: #5EEAD4;
        }
        .bg-bg { background-color: var(--bg); }
        .bg-surface { background-color: var(--surface); }
        .bg-surface2 { background-color: var(--surface2); }
        .border-line { border-color: var(--line); }
        .text-text { color: var(--text); }
        .text-muted { color: var(--muted); }
        .text-accent { color: var(--accent); }
        .text-accent2 { color: var(--accent2); }
        .bg-accent { background-color: var(--accent); }
        .text-bg { color: var(--bg); }
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        .image-zoom { overflow: hidden; }
        .image-zoom img { transition: transform 0.5s ease; }
      `}</style>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
      />

      <Starfield />

      <div className="relative z-10">
        <Nav theme={theme} setTheme={setTheme} />
        <main>
          <Hero />
          <StackSection />
          <Work />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
