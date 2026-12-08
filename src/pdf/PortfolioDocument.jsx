import { Document, Page, View, Text, Image, Link, StyleSheet } from "@react-pdf/renderer";
import { PROFILE, PROJECTS, EXPERIENCE } from "../data/portfolio";

// ---------------------------------------------------------------------------
// Design tokens (mirror the website palette)
// ---------------------------------------------------------------------------
const C = {
  navy: "#0B0E14",
  navy2: "#141925",
  ink: "#16181D",
  muted: "#5C6270",
  line: "#E4E1D8",
  paper: "#FAF9F6",
  tint: "#F1EFE9",
  orange: "#E85D2F",
  orangeSoft: "#FF7A45",
  teal: "#0E8C7F",
  tealSoft: "#5EEAD4",
  yellow: "#D99A00",
  onDark: "#E8EAED",
  onDarkMuted: "#9AA3B5",
};

const ACCENTS = { teal: C.teal, orange: C.orange, yellow: C.yellow };

const HIGHLIGHTS = [
  { value: "38", label: "Provinces covered by the Bank Indonesia dashboard" },
  { value: "14", label: "Factories supported by enterprise audit & asset systems" },
  { value: String(PROJECTS.length), label: "Selected projects across mobile, web & ML" },
  { value: "HAKI", label: "Certified computer-vision research (YOLOv9)" },
];

const SKILL_GROUPS = [
  { title: "Mobile", items: ["Kotlin", "Jetpack Compose", "Flutter", "Dart", "Firebase"] },
  { title: "Web", items: ["TypeScript", "Next.js", "React", "JavaScript", "PHP", "HTML5"] },
  { title: "Data & ML", items: ["Python", "PostgreSQL", "MySQL", "TensorFlow"] },
  { title: "Tools", items: ["Git", "Figma", "Google Cloud"] },
];

const FEATURED_IDS = ["inflasi-regional", "yolov9"];

const MARGIN_X = 36;

// react-pdf defaults flexShrink to 1 (unlike React Native), which squeezes text blocks
// below their content height once a page is full and makes lines overlap. Disable it
// everywhere; flexShrink goes last so it also wins over `flex` shorthands.
const noShrink = (styles) =>
  StyleSheet.create(Object.fromEntries(Object.entries(styles).map(([k, v]) => [k, { ...v, flexShrink: 0 }])));

const s = noShrink({
  page: {
    fontFamily: "Inter",
    fontSize: 8.6,
    color: C.ink,
    backgroundColor: C.paper,
    paddingTop: 40,
    paddingBottom: 54,
  },

  // Header ------------------------------------------------------------
  header: {
    marginTop: -40,
    backgroundColor: C.navy,
    paddingHorizontal: MARGIN_X,
    paddingTop: 34,
    paddingBottom: 26,
  },
  stripe: { position: "absolute", top: 0, left: 0, right: 0, height: 5, flexDirection: "row" },
  stripeOrange: { flex: 3, backgroundColor: C.orange },
  stripeTeal: { flex: 1, backgroundColor: C.teal },
  headerRow: { flexDirection: "row", alignItems: "center" },
  photoRing: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 2.5,
    borderColor: C.orangeSoft,
    padding: 3,
    marginRight: 22,
  },
  photo: { width: 100, height: 100, borderRadius: 50, objectFit: "cover" },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    borderWidth: 0.8,
    borderColor: "#2A3142",
    backgroundColor: C.navy2,
    borderRadius: 10,
    paddingVertical: 3,
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  badgeDot: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: C.tealSoft, marginRight: 5 },
  badgeText: { fontSize: 6.3, fontWeight: 600, letterSpacing: 1.2, color: C.onDarkMuted },
  name: { fontFamily: "Outfit", fontWeight: 800, fontSize: 27, color: "#FFFFFF", letterSpacing: -0.4 },
  role: { fontWeight: 600, fontSize: 10.5, color: C.orangeSoft, marginTop: 2, marginBottom: 8 },
  tagline: { fontSize: 8.4, lineHeight: 1.55, color: C.onDarkMuted },
  contactRow: {
    flexDirection: "row",
    marginTop: 18,
    paddingTop: 12,
    borderTopWidth: 0.8,
    borderTopColor: "#2A3142",
  },
  contactItem: { flex: 1 },
  contactLabel: { fontSize: 6, fontWeight: 600, letterSpacing: 1.3, color: C.tealSoft, marginBottom: 2 },
  contactValue: { fontSize: 8.2, fontWeight: 500, color: C.onDark, textDecoration: "none" },

  // Layout ------------------------------------------------------------
  body: { paddingHorizontal: MARGIN_X },

  statsRow: { flexDirection: "row", marginTop: 20, marginBottom: 6 },
  stat: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 0.8,
    borderColor: C.line,
    borderRadius: 7,
    paddingVertical: 9,
    paddingHorizontal: 10,
  },
  statValue: { fontFamily: "Outfit", fontWeight: 800, fontSize: 19, letterSpacing: -0.3 },
  statLabel: { fontSize: 6.8, lineHeight: 1.4, color: C.muted, marginTop: 2 },

  section: { marginTop: 18 },
  sectionHead: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  sectionMark: { width: 7, height: 7, backgroundColor: C.orange, borderRadius: 1.5, marginRight: 7 },
  sectionTitle: {
    fontFamily: "Outfit",
    fontWeight: 700,
    fontSize: 11,
    letterSpacing: 1.6,
    textTransform: "uppercase",
  },
  sectionRule: { flex: 1, height: 0.8, backgroundColor: C.line, marginLeft: 10 },

  // Experience --------------------------------------------------------
  expItem: { flexDirection: "row" },
  rail: { width: 14, alignItems: "center", marginRight: 8 },
  railDot: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    borderWidth: 2,
    borderColor: C.orange,
    backgroundColor: C.paper,
    marginTop: 2,
  },
  railLine: { flex: 1, width: 1, backgroundColor: C.line, marginTop: 3 },
  expMain: { flex: 1, paddingBottom: 14 },
  expTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  company: { fontFamily: "Outfit", fontWeight: 700, fontSize: 11, flex: 1, paddingRight: 8 },
  period: { fontSize: 7.4, fontWeight: 600, color: C.orange, marginTop: 2 },
  roleLine: { flexDirection: "row", marginTop: 1, marginBottom: 5 },
  roleText: { fontSize: 8.6, fontWeight: 600, color: C.teal },
  locText: { fontSize: 8, color: C.muted, marginLeft: 5 },
  bulletRow: { flexDirection: "row", marginBottom: 2.6 },
  bulletDot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: C.orange, marginTop: 4.2, marginRight: 7 },
  bulletText: { flex: 1, fontSize: 8.6, lineHeight: 1.5, color: "#2B2F38" },

  chips: { flexDirection: "row", flexWrap: "wrap", marginTop: 4 },
  chip: {
    fontSize: 6.8,
    fontWeight: 500,
    color: C.ink,
    backgroundColor: C.tint,
    borderRadius: 8,
    paddingVertical: 2.4,
    paddingHorizontal: 6.5,
    marginRight: 4,
    marginBottom: 4,
  },

  // Skills ------------------------------------------------------------
  skillsGrid: { flexDirection: "row" },
  skillCol: { flex: 1, paddingRight: 10 },
  skillTitle: { fontSize: 7, fontWeight: 600, letterSpacing: 1.3, color: C.teal, marginBottom: 5, textTransform: "uppercase" },
  skillItem: { fontSize: 8.6, lineHeight: 1.55, fontWeight: 500 },

  // Projects ----------------------------------------------------------
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 0.8,
    borderColor: C.line,
    borderRadius: 9,
    overflow: "hidden",
  },
  cardBar: { height: 3 },
  cardImage: { width: "100%", height: 120, objectFit: "cover", objectPosition: "top" },
  cardBody: { padding: 11 },
  cardTag: { fontSize: 6.3, fontWeight: 600, letterSpacing: 1.1, textTransform: "uppercase", marginBottom: 3 },
  cardName: { fontFamily: "Outfit", fontWeight: 700, fontSize: 11.5, lineHeight: 1.2 },
  cardMeta: { fontSize: 7.3, color: C.muted, marginTop: 2, marginBottom: 6 },
  cardDesc: { fontSize: 7.9, lineHeight: 1.5, color: "#2B2F38", marginBottom: 6 },
  cardLink: { fontSize: 7.2, fontWeight: 600, textDecoration: "none" },
  gridRow: { flexDirection: "row", marginTop: 12 },
  gridGap: { width: 12 },
  gridCell: { flex: 1 },
  featured: { flexDirection: "row" },
  featuredImageWrap: { width: 232 },
  featuredImage: { width: 232, height: 168, objectFit: "cover", objectPosition: "left top" },
  badgePill: {
    alignSelf: "flex-start",
    backgroundColor: "#FFF4D6",
    color: "#8A5E00",
    fontSize: 6.2,
    fontWeight: 600,
    letterSpacing: 1,
    borderRadius: 8,
    paddingVertical: 2.2,
    paddingHorizontal: 6,
    marginBottom: 5,
  },

  // CTA ---------------------------------------------------------------
  cta: {
    marginTop: 22,
    backgroundColor: C.navy,
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
  },
  ctaLeft: { flex: 1, paddingRight: 16 },
  ctaTitle: { fontFamily: "Outfit", fontWeight: 800, fontSize: 17, color: "#FFFFFF" },
  ctaAccent: { color: C.orangeSoft },
  ctaSub: { fontSize: 8, color: C.onDarkMuted, marginTop: 4, lineHeight: 1.5 },
  ctaRight: { width: 190 },
  ctaLink: { fontSize: 8.2, fontWeight: 500, color: C.onDark, marginBottom: 4, textDecoration: "none" },
  ctaLinkLabel: { fontWeight: 600, color: C.tealSoft },

  // Footer (absolute Text nodes directly on the Page: a fixed View here squeezes page content)
  footerRule: { position: "absolute", bottom: 38, left: MARGIN_X, right: MARGIN_X, height: 0.8, backgroundColor: C.line },
  footerLeft: { position: "absolute", bottom: 24, left: MARGIN_X, fontSize: 6.8, color: C.muted, letterSpacing: 0.3 },
  footerRight: { position: "absolute", bottom: 24, right: MARGIN_X, fontSize: 6.8, color: C.muted, letterSpacing: 0.3 },
});

// ---------------------------------------------------------------------------
// Building blocks
// ---------------------------------------------------------------------------
const Section = ({ title, children, ...rest }) => (
  <View style={s.section} {...rest}>
    <View style={s.sectionHead} minPresenceAhead={60}>
      <View style={s.sectionMark} />
      <Text style={s.sectionTitle}>{title}</Text>
      <View style={s.sectionRule} />
    </View>
    {children}
  </View>
);

const Chips = ({ items }) => (
  <View style={s.chips}>
    {items.map((t) => (
      <Text key={t} style={s.chip}>
        {t}
      </Text>
    ))}
  </View>
);

const hostOf = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const ExperienceItem = ({ item, last }) => (
  <View style={s.expItem} wrap={false}>
    <View style={s.rail}>
      <View style={s.railDot} />
      {!last && <View style={s.railLine} />}
    </View>
    <View style={s.expMain}>
      <View style={s.expTop}>
        <Text style={s.company}>{item.company}</Text>
        <Text style={s.period}>{item.period}</Text>
      </View>
      <View style={s.roleLine}>
        <Text style={s.roleText}>{item.role}</Text>
        <Text style={s.locText}>{"·  " + item.location}</Text>
      </View>
      {item.points.map((p) => (
        <View key={p} style={s.bulletRow}>
          <View style={s.bulletDot} />
          <Text style={s.bulletText}>{p}</Text>
        </View>
      ))}
      <Chips items={item.stack} />
    </View>
  </View>
);

const ProjectBody = ({ project }) => {
  const accent = ACCENTS[project.accent] || C.orange;
  return (
    <>
      {project.badge && <Text style={s.badgePill}>HAKI CERTIFIED</Text>}
      <Text style={[s.cardTag, { color: accent }]}>{project.tag}</Text>
      <Text style={s.cardName}>{project.name}</Text>
      <Text style={s.cardMeta}>
        {project.role}  ·  {project.period}
      </Text>
      <Text style={s.cardDesc}>{project.description}</Text>
      <Chips items={project.stack} />
      <Link src={project.link} style={[s.cardLink, { color: accent }]}>
        {hostOf(project.link)}
      </Link>
    </>
  );
};

const FeaturedProject = ({ project, image }) => {
  const accent = ACCENTS[project.accent] || C.orange;
  return (
    <View style={s.card} wrap={false}>
      <View style={[s.cardBar, { backgroundColor: accent }]} />
      <View style={s.featured}>
        {image && (
          <View style={s.featuredImageWrap}>
            <Image src={image} style={s.featuredImage} />
          </View>
        )}
        <View style={[s.cardBody, { flex: 1 }]}>
          <ProjectBody project={project} />
        </View>
      </View>
    </View>
  );
};

const ProjectCard = ({ project, image }) => {
  const accent = ACCENTS[project.accent] || C.orange;
  return (
    <View style={[s.card, { flex: 1 }]}>
      <View style={[s.cardBar, { backgroundColor: accent }]} />
      {image && <Image src={image} style={s.cardImage} />}
      <View style={s.cardBody}>
        <ProjectBody project={project} />
      </View>
    </View>
  );
};

const chunk = (arr, size) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) => arr.slice(i * size, i * size + size));

// ---------------------------------------------------------------------------
// Document
// ---------------------------------------------------------------------------
/**
 * `images` is { photo, [projectId]: dataUri } — resolved by the caller so this
 * component stays environment-agnostic (browser download or Node render).
 */
export default function PortfolioDocument({ images = {} }) {
  const featured = PROJECTS.filter((p) => FEATURED_IDS.includes(p.id));
  const others = PROJECTS.filter((p) => !FEATURED_IDS.includes(p.id));
  const rows = chunk(others, 2);

  return (
    <Document
      title={`${PROFILE.name} — Portfolio`}
      author={PROFILE.name}
      subject={`${PROFILE.role} portfolio`}
      keywords="portfolio, software developer, data, mobile, web"
    >
      <Page size="A4" style={s.page}>
        {/* Header */}
        <View style={s.header}>
          <View style={s.stripe} fixed={false}>
            <View style={s.stripeOrange} />
            <View style={s.stripeTeal} />
          </View>
          <View style={s.headerRow}>
            {images.photo && (
              <View style={s.photoRing}>
                <Image src={images.photo} style={s.photo} />
              </View>
            )}
            <View style={{ flex: 1 }}>
              <View style={s.badge}>
                <View style={s.badgeDot} />
                <Text style={s.badgeText}>{PROFILE.availability.toUpperCase()}</Text>
              </View>
              <Text style={s.name}>{PROFILE.name}</Text>
              <Text style={s.role}>{PROFILE.role}</Text>
              <Text style={s.tagline}>{PROFILE.tagline}</Text>
            </View>
          </View>
          <View style={s.contactRow}>
            <View style={s.contactItem}>
              <Text style={s.contactLabel}>EMAIL</Text>
              <Link src={`mailto:${PROFILE.email}`} style={s.contactValue}>
                {PROFILE.email}
              </Link>
            </View>
            <View style={s.contactItem}>
              <Text style={s.contactLabel}>LINKEDIN</Text>
              <Link src={PROFILE.linkedin} style={s.contactValue}>
                {hostOf(PROFILE.linkedin)}
              </Link>
            </View>
            <View style={s.contactItem}>
              <Text style={s.contactLabel}>GITHUB</Text>
              <Link src={PROFILE.github} style={s.contactValue}>
                {hostOf(PROFILE.github)}
              </Link>
            </View>
          </View>
        </View>

        <View style={s.body}>
          {/* Highlights */}
          <View style={s.statsRow}>
            {HIGHLIGHTS.map((h, i) => (
              <View key={h.value + h.label} style={[s.stat, i > 0 && { marginLeft: 8 }]}>
                <Text style={[s.statValue, { color: i % 2 === 0 ? C.orange : C.teal }]}>{h.value}</Text>
                <Text style={s.statLabel}>{h.label}</Text>
              </View>
            ))}
          </View>

          {/* Experience */}
          <Section title="Experience">
            {EXPERIENCE.map((item, i) => (
              <ExperienceItem key={item.company} item={item} last={i === EXPERIENCE.length - 1} />
            ))}
          </Section>

          {/* Skills */}
          <Section title="Skills" wrap={false}>
            <View style={s.skillsGrid}>
              {SKILL_GROUPS.map((g) => (
                <View key={g.title} style={s.skillCol}>
                  <Text style={s.skillTitle}>{g.title}</Text>
                  {g.items.map((it) => (
                    <Text key={it} style={s.skillItem}>
                      {it}
                    </Text>
                  ))}
                </View>
              ))}
            </View>
          </Section>
        </View>

        {/* Projects */}
        <View style={s.body}>
          <Section title="Selected Projects">
            {featured.map((p, i) => (
              <View key={p.id} style={i > 0 && { marginTop: 12 }}>
                <FeaturedProject project={p} image={images[p.id]} />
              </View>
            ))}
          </Section>
        </View>

        <View style={s.body} break>
          <Section title="More Projects" style={{ marginTop: 0 }}>
            {rows.map((row, i) => (
              <View key={i} style={[s.gridRow, i === 0 && { marginTop: 0 }]} wrap={false}>
                {row.map((p, j) => (
                  <View key={p.id} style={{ flex: 1, flexDirection: "row" }}>
                    {j > 0 && <View style={s.gridGap} />}
                    <ProjectCard project={p} image={images[p.id]} />
                  </View>
                ))}
              </View>
            ))}
          </Section>

          <View style={s.cta} wrap={false}>
            <View style={s.ctaLeft}>
              <Text style={s.ctaTitle}>
                Got a project? <Text style={s.ctaAccent}>Let's build it.</Text>
              </Text>
              <Text style={s.ctaSub}>
                Open to new opportunities. Reach out and I will get back to you quickly.
              </Text>
            </View>
            <View style={s.ctaRight}>
              <Link src={`mailto:${PROFILE.email}`} style={s.ctaLink}>
                <Text style={s.ctaLinkLabel}>Email  </Text>
                {PROFILE.email}
              </Link>
              <Link src={PROFILE.linkedin} style={s.ctaLink}>
                <Text style={s.ctaLinkLabel}>LinkedIn  </Text>
                {hostOf(PROFILE.linkedin).replace("www.linkedin.com/in/", "in/")}
              </Link>
              <Link src={PROFILE.github} style={s.ctaLink}>
                <Text style={s.ctaLinkLabel}>GitHub  </Text>
                {hostOf(PROFILE.github).replace("github.com/", "")}
              </Link>
            </View>
          </View>
        </View>

        {/* Footer on every page */}
        <View style={s.footerRule} fixed />
        <Text style={s.footerLeft} fixed>
          {PROFILE.name}  ·  {PROFILE.role}  ·  Portfolio
        </Text>
        <Text style={s.footerRight} fixed>
          {PROFILE.email}
        </Text>
      </Page>
    </Document>
  );
}
