const MONTHS = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
  jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
};

// "Aug 2025" -> month index since year 0, or null if the text is not "Mon YYYY".
function toMonthIndex(text) {
  const m = text.trim().match(/^([A-Za-z]{3})[a-z]*\s+(\d{4})$/);
  if (!m) return null;
  const month = MONTHS[m[1].toLowerCase()];
  return month === undefined ? null : Number(m[2]) * 12 + month;
}

/**
 * Length of a period string such as "Aug 2025 — Feb 2026" or "Aug 2026 — Present",
 * counting both end months (Aug–Feb = 7 mos). "Present" means the current month.
 * Returns e.g. "7 mos" / "1 yr 2 mos", or null when the format is not recognised.
 */
export function getDuration(period, now = new Date()) {
  const [startText, endText] = period.split(/\s*[—–-]\s*/);
  if (!startText || !endText) return null;

  const start = toMonthIndex(startText);
  const end = /^present$/i.test(endText.trim())
    ? now.getFullYear() * 12 + now.getMonth()
    : toMonthIndex(endText);
  if (start === null || end === null || end < start) return null;

  const total = end - start + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const unit = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  if (years === 0) return unit(months, "mo", "mos");
  if (months === 0) return unit(years, "yr", "yrs");
  return `${unit(years, "yr", "yrs")} ${unit(months, "mo", "mos")}`;
}
