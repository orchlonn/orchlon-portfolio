import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  label: string;
  children: ReactNode;
  className?: string;
  /** Decoration painted behind the content, edge to edge. */
  backdrop?: ReactNode;
}

export function Section({ id, label, children, className, backdrop }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("relative scroll-mt-16", className)}
    >
      {backdrop}
      <div className="relative mx-auto w-full max-w-(--container-page) px-5 py-16 sm:px-8 md:py-24 lg:px-12 lg:py-32">
        <div className="grid grid-cols-4 gap-x-4 lg:grid-cols-12 lg:gap-x-6">
          {/* The heading stays in view for as long as its section does. */}
          <h2
            id={headingId}
            className="col-span-4 self-start text-2xl font-medium text-ink lg:sticky lg:top-28 lg:col-span-3"
          >
            {label}
          </h2>

          <div className="col-span-4 mt-8 md:mt-12 lg:col-span-9 lg:mt-0">{children}</div>
        </div>
      </div>
    </section>
  );
}
