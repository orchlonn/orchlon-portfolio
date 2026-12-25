"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type Status = "idle" | "copied" | "failed";

const LABEL: Record<Status, string> = {
  idle: "Copy email",
  copied: "Email copied",
  failed: "Couldn’t copy. Select the address instead.",
};

export function CopyButton({ value }: { value: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let next: Status = "copied";
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      next = "failed";
    }
    setStatus(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2400);
  };

  const copied = status === "copied";
  const icon = "absolute inset-0 size-4 transition-[opacity,scale] duration-200 ease-out";

  return (
    <button
      type="button"
      onClick={copy}
      className="type-meta inline-flex min-h-11 items-center gap-2 border border-line-strong px-4 text-ink transition-[border-color,scale] duration-150 hover:border-ink active:scale-[0.97]"
    >
      <span aria-hidden="true" className="relative size-4">
        <Copy className={cn(icon, copied && "scale-75 opacity-0")} />
        <Check className={cn(icon, "text-accent", !copied && "scale-75 opacity-0")} />
      </span>
      <span aria-live="polite">{LABEL[status]}</span>
    </button>
  );
}
