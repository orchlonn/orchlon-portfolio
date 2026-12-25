"use client";

import { useInView } from "framer-motion";
import { type ReactNode, useRef } from "react";

interface DrawOnViewProps {
  children: ReactNode;
  className?: string;
}

/** Sets data-drawn once, when the element is well into view. CSS does the rest. */
export function DrawOnView({ children, className }: DrawOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const drawn = useInView(ref, { once: true, amount: 0.45 });

  return (
    <div ref={ref} data-drawn={drawn ? "" : undefined} className={className}>
      {children}
    </div>
  );
}
