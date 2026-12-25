import { EDUCATION } from "@/data/experience";

import { Reveal } from "../primitives/reveal";
import { Section } from "../primitives/section";

export function Education() {
  return (
    <Section id="education" label="Education">
      <ol className="grid gap-10 md:grid-cols-2">
        {EDUCATION.map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 0.06}>
            <p className="type-meta text-muted">
              {item.start} to {item.end}
            </p>
            <h3 className="mt-2 text-lg leading-snug font-medium text-ink">{item.credential}</h3>
            <p className="mt-1 text-base text-ink">{item.institution}</p>
            {item.detail ? <p className="type-meta mt-3 text-muted">{item.detail}</p> : null}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
