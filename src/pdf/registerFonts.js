import { Font } from "@react-pdf/renderer";

/**
 * Registers Inter (body) and Outfit (headings) with react-pdf.
 * `urls` maps "inter-400", "outfit-700" etc. to a font file URL (browser) or path (Node).
 */
export function registerFonts(urls) {
  Font.register({
    family: "Inter",
    fonts: [
      { src: urls["inter-400"], fontWeight: 400 },
      { src: urls["inter-500"], fontWeight: 500 },
      { src: urls["inter-600"], fontWeight: 600 },
    ],
  });
  Font.register({
    family: "Outfit",
    fonts: [
      { src: urls["outfit-600"], fontWeight: 600 },
      { src: urls["outfit-700"], fontWeight: 700 },
      { src: urls["outfit-800"], fontWeight: 800 },
    ],
  });
  // Never break words with hyphens; keeps URLs and tech names intact.
  Font.registerHyphenationCallback((word) => [word]);
}
