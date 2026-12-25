"use client";

import { type CSSProperties, useEffect, useId, useRef, useState } from "react";

import { NAV, SOCIALS } from "@/data/site";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  activeId: string;
}

export function MobileNav({ activeId }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    return () => {
      body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => (open ? close() : setOpen(true))}
        className="type-meta -mx-2 min-h-11 px-2 text-ink"
      >
        {open ? "Close" : "Menu"}
      </button>

      {/* Stays mounted so it can animate out; visibility keeps it out of the tab
          order and the accessibility tree while closed. Below 48rem only. */}
        <div
          ref={panelRef}
          id={panelId}
          data-open={open ? "" : undefined}
          className="group/panel invisible fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between overflow-y-auto bg-bg px-5 pt-2 pb-10 opacity-0 transition-[opacity,visibility] duration-200 ease-out data-open:visible data-open:opacity-100 data-open:duration-300 data-open:[transition-property:opacity]"
        >
          <nav aria-label="Mobile">
            <ul>
              {NAV.map((item, i) => (
                <li
                  key={item.id}
                  // Staggered on the way in; the exit is one quick fade.
                  style={{ "--i": i } as CSSProperties}
                  className="translate-y-3 opacity-0 transition-[translate,opacity] duration-200 ease-out group-data-open/panel:translate-y-0 group-data-open/panel:opacity-100 group-data-open/panel:delay-[calc(var(--i)*35ms)] group-data-open/panel:duration-300"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={close}
                    aria-current={activeId === item.id ? "true" : undefined}
                    className={cn(
                      "block py-3.5 text-3xl",
                      activeId === item.id ? "text-ink" : "text-muted",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="mt-10 flex flex-wrap gap-x-6">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="type-meta block py-3 text-muted transition-colors hover:text-ink"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
    </div>
  );
}
