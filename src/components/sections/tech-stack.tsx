import { SKILLS } from "@/data/skills";

import { Reveal } from "../primitives/reveal";
import { Section } from "../primitives/section";

export function TechStack() {
  return (
    <Section id="stack" label="Stack">
      <dl className="space-y-10">
        {SKILLS.map((category) => (
          <Reveal key={category.id} className="grid gap-x-6 gap-y-2 md:grid-cols-[12rem_1fr]">
            <dt className="type-meta text-muted md:pt-1.5">{category.title}</dt>
            <dd className="flex flex-wrap gap-x-6 gap-y-1 text-lg text-ink">
              {category.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
