"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * A calm entrance (`.soft-reveal` in globals.css): the first time the block
 * scrolls into view it fades in, rises a little and comes into focus, slowly.
 * `order` staggers neighbours. Nothing is hidden without JS or for
 * reduced-motion users (the CSS only hides it when script can bring it back).
 */
export function SoftReveal({ children, className, order = 0 }: { children: ReactNode; className?: string; order?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.shown = "";
        observer.disconnect();
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("soft-reveal", className)} style={{ "--i": order } as CSSProperties}>
      {children}
    </div>
  );
}
