import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/types/content";
import { cn } from "@/lib/utils";

import { ProjectFigure } from "./project-figure";

interface ProjectRowProps {
  project: Project;
}

/**
 * The whole row is clickable via a stretched pseudo-element on the title link,
 * which keeps any secondary links (repo, demo) as real, focusable anchors —
 * something a row-wrapping <a> cannot do. Hovering or focusing the row also
 * sets its drawing moving; see project-figure.module.css.
 */
export function ProjectRow({ project }: ProjectRowProps) {
  const [primary, ...secondary] = project.links;

  return (
    <article className="group relative grid gap-6 md:grid-cols-2 md:gap-10">
      <ProjectFigure id={project.figure} />

      <div className="flex flex-col items-start">
        <p className="type-meta text-muted">
          {project.kicker}, {project.year}
        </p>

        <h3 className="mt-2 text-2xl font-medium text-ink md:text-3xl">
          <a
            href={primary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 after:content-['']"
          >
            {project.title}
            <span className="sr-only">, {primary.label} (opens in a new tab)</span>
          </a>
        </h3>

        <p className="mt-4 max-w-[46ch] text-base leading-[1.55] text-ink">{project.summary}</p>
        {project.outcome ? (
          <p className="type-meta mt-3 max-w-[52ch] text-muted">{project.outcome}</p>
        ) : null}
        <p className="type-meta mt-3 max-w-[52ch] text-muted">{project.tags.join(", ")}</p>

        <div className="type-meta mt-4 flex flex-wrap items-center gap-x-6 text-ink">
          {/* Names where the stretched title link goes; not a link itself. */}
          <span aria-hidden="true" className="inline-flex items-center gap-1 py-2">
            <span className="rule-link group-hover:decoration-ink">{primary.label}</span>
            <RowArrow className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>

          {secondary.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link relative z-10 inline-flex items-center gap-1 py-2"
            >
              <span className="rule-link group-hover/link:decoration-ink">{link.label}</span>
              <RowArrow className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function RowArrow({ className }: { className: string }) {
  return (
    <ArrowUpRight
      aria-hidden="true"
      className={cn("size-4 transition-transform duration-200 ease-out", className)}
    />
  );
}
