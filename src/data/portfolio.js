// ---------------------------------------------------------------------------
// Portfolio Data
// Sourced from CV_Wery_Holanta_Mangera.pdf and Porto_Wery.pdf
// ---------------------------------------------------------------------------

export const PROFILE = {
  name: "Wery Holanta Mangera",
  role: "Software Developer",
  tagline:
    "Engineering high-performance mobile & web solutions built for real business impact. Proven track record deploying scalable enterprise systems across 14 factories.",
  email: "weryholanta071@gmail.com",
  linkedin: "https://www.linkedin.com/in/weryholantamangera/",
  github: "https://github.com/Wery-wer",
  availability: "Open to new opportunities",
  photo: "/profile.jpeg",
  cv: "/CV_Wery_Holanta_Mangera.pdf",
}; 

// Each entry maps to a simple-icons slug for the logo. Logos render via
// a CDN so no binary assets need to ship with the project.
export const STACK = [
  { name: "Kotlin",          slug: "kotlin",          color: "#7F52FF" },
  { name: "Flutter",         slug: "flutter",         color: "#02569B" },
  { name: "Dart",            slug: "dart",            color: "#0175C2" },
  { name: "PHP",             slug: "php",             color: "#777BB4" },
  { name: "JavaScript",      slug: "javascript",      color: "#F7DF1E" },
  { name: "React",           slug: "react",           color: "#61DAFB" },
  { name: "HTML5",           slug: "html5",           color: "#E34F26" },
  { name: "Firebase",        slug: "firebase",        color: "#FFCA28" },
  { name: "Python",          slug: "python",          color: "#3776AB" },
  { name: "TensorFlow",      slug: "tensorflow",      color: "#FF6F00" },
  { name: "MySQL",           slug: "mysql",           color: "#4479A1" },
  { name: "Figma",           slug: "figma",           color: "#F24E1E" },
  { name: "Git",             slug: "git",             color: "#F05032" },
  { name: "Jetpack Compose", slug: "jetpackcompose",  color: "#4285F4" },
];

export const PROJECTS = [
  {
    id: "inflasi-regional",
    name: "Regional Inflation Dashboard",
    period: "2026 · Bank Indonesia",
    tag: "Web · Data Platform",
    role: "Fullstack Developer",
    description:
      "Dashboard for Bank Indonesia's Regional Department that brings inflation, food prices, supply balance, and an early warning system for price spikes into one view across 38 provinces.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Python"],
    link: "https://inara-frontend-323844150783.asia-southeast2.run.app/",
    linkLabel: "Open dashboard",
    accent: "teal",
    image: "/bi-dashboard.jpg",
  },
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
    linkLabel: "RasaGram",
    accent: "orange",
    image: "/rasagram.png",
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
    linkLabel: "COOKOS_Mobile",
    accent: "teal",
    image: "/cookos.jpeg",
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
    link: "https://github.com/Wery-wer/E-Commerce_Flutter",
    linkLabel: "E-Commerce_Flutter",
    accent: "orange",
    image: "/ecommerce.png",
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
    linkLabel: "Mr.Boss_FSAI",
    accent: "teal",
    image: "/mrboss.png",
  },
  {
    id: "yolov9",
    name: "Traffic Accident Severity Detection",
    period: "2025 · Thesis",
    tag: "Computer Vision · Research",
    role: "ML Researcher",
    description:
      "YOLOv9 model that detects accident severity from CCTV in real time. HAKI-certified by Indonesia's Ministry of Law.",
    stack: ["Python", "YOLOv9", "Computer Vision"],
    link: "https://github.com/Wery-wer/YOLOv9-Accident-Detection",
    linkLabel: "YOLOv9-Accident-Detection",
    accent: "yellow",
    badge: true,
    image: "/yolo.png",
  },
];

export const EXPERIENCE = [
  {
    company: "Bank Indonesia — Regional Department",
    shortName: "Bank Indonesia",
    location: "Jakarta, Indonesia",
    role: "Fullstack Developer",
    period: "Aug 2026 — Present",
    stack: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Python", "Google Cloud"],
    points: [
      "Built the Regional Inflation Dashboard, a web platform that consolidates food prices, supply balance, and inflation data across 38 provinces to support price-stability monitoring and policy decisions.",
      "Developed an Early Warning System that flags price spikes for 10 strategic commodities, and a distribution-route recommender that pairs surplus and deficit regions for inter-regional cooperation (KAD).",
      "Delivered end-to-end with Next.js, React, TypeScript, Express, PostgreSQL/PostGIS, and Python data pipelines on Google Cloud, including AI-assisted executive summaries and role-based access.",
    ],
  },
  {
    company: "PT Kirana Megatara",
    shortName: "PT Kirana Megatara",
    location: "Jakarta, Indonesia",
    role: "Fullstack Web Developer Intern",
    period: "Aug 2025 — Feb 2026",
    stack: ["PHP", "AJAX", "SQL"],
    points: [
      "Enhanced the GENBA Audit Scoring module using PHP, AJAX, and SQL to support operations across 14 factories and the Head Office, ensuring high data accuracy for audit processes.",
      "Designed and developed a full-stack Asset Management module — AJAX backend, SQL database — to digitize inventory tracking and improve reporting efficiency for HO and factories.",
    ],
  },
  {
    company: "Telkom Graha Merah Putih Bandung",
    shortName: "Telkom Graha",
    location: "Bandung, Indonesia",
    role: "Front End Web Developer Intern",
    period: "Jul 2024 — Aug 2024",
    stack: ["ReactJS", "HTML"],
    points: [
      "Improved and redesigned the user interface of FSAC, a web-based internal app for meeting room bookings.",
      "Developed responsive frontend components using ReactJS and HTML to enhance user experience.",
      "Collaborated on bug fixing, performance optimization, and UI/UX improvements across the app.",
    ],
  },
  {
    company: "Bangkit Academy by Google, Tokopedia, Gojek & Traveloka",
    shortName: "Bangkit Academy",
    location: "Remote",
    role: "Mobile Developer Cohort",
    period: "Feb 2024 — Jun 2024",
    stack: ["Kotlin", "Jetpack Compose"],
    points: [
      "Completed 8+ courses and 5 specializations across the mobile developer learning path.",
      "Contributed to building RasaGram, a front-end mobile application using Kotlin and Jetpack Compose.",
    ],
  },
  {
    company: "PT Telkom Regional VI Kalimantan",
    shortName: "Telkom Regional VI",
    location: "East Kalimantan, Indonesia",
    role: "IT Support Intern",
    period: "Jan 2020 — Mar 2020",
    stack: ["Cisco", "LAN"],
    points: [
      "Designed network routing paths using Cisco networking tools.",
      "Troubleshot and repaired LAN network issues to ensure uninterrupted connectivity.",
    ],
  },
];
