import { useState } from "react";

/**
 * Generates the portfolio PDF on click and downloads it.
 * `className` carries the surrounding button's visual style so the same
 * component fits both the Hero and Contact sections.
 */
export default function DownloadPdfButton({ className = "", label = "Download PDF" }) {
  const [status, setStatus] = useState("idle"); // idle | loading | error

  const handleClick = async () => {
    if (status === "loading") return;
    setStatus("loading");
    try {
      const { downloadPortfolioPdf } = await import("../pdf/downloadPortfolioPdf");
      await downloadPortfolioPdf();
      setStatus("idle");
    } catch (err) {
      console.error("Failed to generate portfolio PDF", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3500);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={status === "loading"}
      aria-busy={status === "loading"}
      className={`inline-flex items-center justify-center gap-2.5 disabled:cursor-wait disabled:opacity-70 ${className}`}
    >
      {status === "loading" ? (
        <svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M21 12a9 9 0 1 1-6.2-8.55" />
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12" />
          <path d="m7 10 5 5 5-5" />
          <path d="M5 21h14" />
        </svg>
      )}
      <span aria-live="polite">
        {status === "loading" ? "Generating…" : status === "error" ? "Failed, try again" : label}
      </span>
    </button>
  );
}
