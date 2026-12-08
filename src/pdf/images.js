/**
 * Loads an image, optionally crops it (fractions of the source), downscales it and
 * re-encodes it as JPEG. Keeps the PDF small (the raw screenshots are ~1.3 MB each)
 * and flattens PNG transparency onto white.
 */
export function loadPdfImage(src, { maxWidth = 1000, quality = 0.85, crop } = {}) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const sx = crop ? crop.x * img.naturalWidth : 0;
      const sy = crop ? crop.y * img.naturalHeight : 0;
      const sw = crop ? crop.w * img.naturalWidth : img.naturalWidth;
      const sh = crop ? crop.h * img.naturalHeight : img.naturalHeight;
      const scale = Math.min(1, maxWidth / sw);

      const canvas = document.createElement("canvas");
      canvas.width = Math.round(sw * scale);
      canvas.height = Math.round(sh * scale);
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

// Square crop around the face (fractions of the 1504x2256 original).
const PHOTO_CROP = { x: 0.13, y: 0.08, w: 0.731, h: 0.488 };

/** Resolves every image the PDF needs into a { photo, [projectId]: dataUrl } map. */
export async function loadPdfImages(profile, projects) {
  const entries = await Promise.all([
    loadPdfImage(profile.photo, { maxWidth: 500, crop: PHOTO_CROP }).then((v) => ["photo", v]),
    ...projects
      .filter((p) => p.image)
      .map((p) => loadPdfImage(p.image, { maxWidth: 900 }).then((v) => [p.id, v])),
  ]);
  return Object.fromEntries(entries);
}
