import type { CSSProperties } from "react";

import { Reveal } from "../primitives/reveal";
import { Section } from "../primitives/section";

const FACTS = [
  { label: "Focus", value: "AI agents & LLM systems" },
  { label: "Builds", value: "Full-stack web & mobile apps" },
  { label: "Education", value: "B.S. Computer Science, CWU ’26" },
] as const;

const OPENING =
  "I’m an engineer focused on AI development. Most of my work is building agents and the systems around them: multi-agent workflows, tool calling, and retrieval pipelines that ground models in real data. I care about the unglamorous parts too: evaluation, latency, and correctness.";

export function About() {
  const words = OPENING.split(" ");

  return (
    <Section id="about" label="About">
      {/* Each word takes its place in the paragraph, 0 to 1, as --at. */}
      <p className="scroll-read max-w-[34ch] text-xl leading-[1.3] text-ink md:text-3xl md:leading-[1.2]">
        {words.map((word, i) => (
          <span key={i} style={{ "--at": (i / words.length).toFixed(3) } as CSSProperties}>
            {word}{" "}
          </span>
        ))}
      </p>

      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[1fr_16rem] md:gap-16">
        <div className="max-w-[58ch] space-y-5 text-base text-muted">
          <p>
            On the web I work across the stack, from React and Next.js interfaces
            to Python and Node.js APIs, databases, and deployment, so an AI feature
            ships as a product people can use rather than a demo.
          </p>
          <p>
            I also build cross-platform mobile apps in React Native and Expo, from
            the first prototype to releases on the App Store and Google Play.
          </p>
        </div>

        <Reveal>
          <dl className="space-y-5">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="type-meta text-muted">{fact.label}</dt>
                <dd className="text-base text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
