import { createElement } from "react";
import { PROFILE, PROJECTS } from "../data/portfolio";

const FILE_NAME = "Wery_Holanta_Mangera_Portfolio.pdf";

let fontsRegistered = false;

/**
 * Builds the portfolio PDF in the browser and triggers a download.
 * react-pdf, the fonts and the document are loaded on demand so none of it
 * weighs on the initial page load.
 */
export async function downloadPortfolioPdf() {
  const [{ pdf }, { default: PortfolioDocument }, { registerFonts }, { FONT_URLS }, { loadPdfImages }] =
    await Promise.all([
      import("@react-pdf/renderer"),
      import("./PortfolioDocument"),
      import("./registerFonts"),
      import("./fontUrls"),
      import("./images"),
    ]);

  if (!fontsRegistered) {
    registerFonts(FONT_URLS);
    fontsRegistered = true;
  }

  const images = await loadPdfImages(PROFILE, PROJECTS);
  const blob = await pdf(createElement(PortfolioDocument, { images })).toBlob();

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = FILE_NAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
