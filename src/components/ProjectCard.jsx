import ExternalLinkIcon from "./ExternalLinkIcon";
import { useInView } from "../hooks/useInView";

/**
 * Standard project card — hovers scale up slightly for a "living" feel.
 */
export default function ProjectCard({ project, delay = "" }) {
  const [ref, isVisible] = useInView();

  return (
    <div
      ref={ref}
      className={`reveal-hidden ${isVisible ? `reveal-visible ${delay}` : ""}`}
    >
      <div className="liquid-glass group cursor-default overflow-hidden rounded-2xl transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_20px_40px_rgba(0,0,0,0.16)]">
        {/* Image / placeholder */}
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
                className="rounded-full bg-neutral-400/80 px-3 py-1 font-mono text-[11px] text-white shadow-sm backdrop-blur-md"
              >
                {t}
              </span>
            ))}
            {project.badge && (
              <span className="rounded-full bg-neutral-400/80 px-3 py-1 font-mono text-[11px] text-accent shadow-sm backdrop-blur-md">
                HAKI ★
              </span>
            )}
          </div>
        </div>

        {/* Content */}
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
    </div>
  );
}
