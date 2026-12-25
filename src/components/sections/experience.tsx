import { EXPERIENCE } from "@/data/experience";

import { Section } from "../primitives/section";

/* The hero's optimiser trace, carried down the career. It swings widest at the
   earliest role and settles by the current one. Offsets are percentages of the
   trace column, one per role from newest to oldest. */
const SWING = [50, 44, 60, 32, 76, 16, 92] as const;
const swingAt = (i: number) => SWING[Math.min(i, SWING.length - 1)];

export function ExperienceSection() {
  return (
    <Section id="experience" label="Experience">
      <ol>
        {EXPERIENCE.map((role, i) => {
          const isLast = i === EXPERIENCE.length - 1;
          return (
            <li
              key={role.id}
              className="scroll-trace grid grid-cols-[1.75rem_1fr] gap-x-5 md:grid-cols-[4.5rem_1fr] md:gap-x-8"
            >
              <Trace from={swingAt(i)} to={isLast ? null : swingAt(i + 1)} current={i === 0} />

              <div className={isLast ? undefined : "pb-14 md:pb-16"}>
                <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-lg leading-tight font-medium text-ink">{role.role}</h3>
                  <p className="type-meta mt-1 shrink-0 text-muted sm:mt-0">
                    {role.start} to {role.end === "Present" ? "present" : role.end}
                  </p>
                </div>
                <p className="mt-1 text-base text-ink">{role.company}</p>

                <ul className="mt-4 max-w-[64ch] space-y-2 text-base leading-[1.6] text-muted">
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <p className="type-meta mt-4 text-muted">{role.skills.join(", ")}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

interface TraceProps {
  from: number;
  /** Null for the last role, where the trace ends. */
  to: number | null;
  current: boolean;
}

/** One segment: a marker level with the role's title, and the curve to the next. */
function Trace({ from, to, current }: TraceProps) {
  const curve = to === null ? null : `M${from} 0C${from} 45 ${to} 55 ${to} 100`;

  return (
    <div aria-hidden="true" className="relative">
      {curve ? (
        <div className="absolute inset-x-0 top-3 -bottom-3">
          <TraceCurve d={curve} className="text-line-strong" />
          <TraceCurve d={curve} className="scroll-trace-line text-accent" />
        </div>
      ) : null}
      <span className="absolute top-3 -mt-[5px] -ml-[5px]" style={{ left: `${from}%` }}>
        <span className="block size-2.5 rounded-full border-[1.5px] border-line-strong bg-bg" />
        <span className="scroll-trace-mark absolute inset-0 rounded-full border-[1.5px] border-accent bg-bg" />
        {current ? (
          <span className="scroll-trace-mark absolute -inset-[5px] rounded-full border border-accent" />
        ) : null}
      </span>
    </div>
  );
}

function TraceCurve({ d, className }: { d: string; className: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`absolute inset-0 size-full overflow-visible ${className}`}
    >
      <path d={d} fill="none" stroke="currentColor" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
