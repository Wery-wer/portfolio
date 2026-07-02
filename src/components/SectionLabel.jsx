/**
 * Section heading — centered, with decorative lines on both sides.
 * Portfolio-style (tidak seperti CV yang left-aligned).
 */
export default function SectionLabel({ children }) {
  return (
    <div className="mb-5 flex items-center justify-center gap-4">
      <span className="h-px w-12 bg-line" />
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
        {children}
      </span>
      <span className="h-px w-12 bg-line" />
    </div>
  );
}
