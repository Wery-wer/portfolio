import ExternalLinkIcon from "./ExternalLinkIcon";
import { useInView } from "../hooks/useInView";

/**
 * Wide featured project card — spans 2 columns, also scales on hover.
 */
export default function FeaturedProjectCard({ project }) {
  const [ref, isVisible] = useInView();

  return (
    <div
      ref={ref}
      className={`reveal-hidden ${isVisible ? "reveal-visible reveal-delay-200" : ""}`}
    >
      <div className="liquid-glass group cursor-default overflow-hidden rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(0,0,0,0.16)] md:col-span-2">
        <div className="flex flex-col md:flex-row">
          {/* Image / placeholder */}
          <div className="image-zoom relative h-64 w-full overflow-hidden bg-surface2 md:h-auto md:w-3/5">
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

            {/* Tags */}
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {project.tag.split(" · ").map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-bg/90 px-3 py-1 font-mono text-[11px] text-text backdrop-blur-sm"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex w-full flex-col justify-center p-6 md:w-2/5 md:p-12">
            <h3 className="mb-2 font-display text-xl font-semibold text-text">{project.name}</h3>
            <p className="mb-4 text-[14.5px] leading-relaxed text-muted">{project.description}</p>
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
      </div>
    </div>
  );
}
