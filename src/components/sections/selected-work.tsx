import { ARCHIVE, PROJECTS } from "@/data/projects";

import { ExternalLink } from "../primitives/external-link";
import { ProjectRow } from "../primitives/project-row";
import { Section } from "../primitives/section";

export function SelectedWork() {
  return (
    <Section id="work" label="Selected work">
      <ol className="space-y-16 md:space-y-20">
        {PROJECTS.map((project) => (
          <li key={project.slug}>
            <ProjectRow project={project} />
          </li>
        ))}
      </ol>

      <h3 className="mt-20 text-lg font-medium text-ink md:mt-24">Also built</h3>
      <ul className="mt-4 grid gap-x-10 gap-y-4 sm:grid-cols-2">
        {ARCHIVE.map((item) => (
          <li key={item.title}>
            <ExternalLink href={item.href} className="py-1 text-ink">
              <span className="rule-link group-hover/link:decoration-ink">{item.title}</span>
            </ExternalLink>
            <p className="type-meta text-muted">{item.note}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
