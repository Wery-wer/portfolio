import ExternalLinkIcon from "./ExternalLinkIcon";
import { useInView } from "../hooks/useInView";

/**
 * Wide project card used for every project. On desktop, Work.jsx makes the
 * wrapper sticky so cards stack; [data-card] is the element GSAP scales back.
 * Surface is solid (not glass) because several backdrop-filters stacked on
 * sticky cards are expensive to repaint.
 */
export default function FeaturedProjectCard({ project, index, total }) {
  const [ref, isVisible] = useInView();
  const flip = index % 2 === 1;
  const label = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <div ref={ref} className={`reveal-hidden ${isVisible ? "reveal-visible" : ""}`}>
      <div data-card>
        <article className="group overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
          <div className={`flex flex-col md:flex-row ${flip ? "md:flex-row-reverse" : ""}`}>
            {/* Image / placeholder — fixed height so layout never shifts while loading */}
            <div className="image-zoom relative h-56 w-full overflow-hidden bg-surface2 sm:h-72 md:h-auto md:min-h-[360px] md:w-3/5">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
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
                    className="rounded-full bg-neutral-900/70 px-3 py-1 font-mono text-[11px] text-white shadow-sm backdrop-blur-md"
                  >
                    {t}
                  </span>
                ))}
                {project.badge && (
                  <span className="rounded-full bg-neutral-900/70 px-3 py-1 font-mono text-[11px] text-accent shadow-sm backdrop-blur-md">
                    HAKI ★
                  </span>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="flex w-full flex-col justify-center p-6 md:w-2/5 md:p-10">
              <p className="mb-3 font-mono text-[11px] tracking-[0.2em] text-accent">{label}</p>
              <h3 className="mb-2 font-display text-xl font-semibold text-text md:text-2xl">
                {project.name}
              </h3>
              <p className="mb-4 text-[14.5px] leading-relaxed text-muted">{project.description}</p>

              {project.stack?.length > 0 && (
                <ul className="mb-4 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}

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
        </article>
      </div>
    </div>
  );
}
