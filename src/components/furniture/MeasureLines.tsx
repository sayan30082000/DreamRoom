"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils/cn";

interface MeasureLinesProps {
  /** Width and height of the piece, in cm. */
  width: number;
  height: number;
  /** "plain" over a light product backdrop (catalogue), "photo" over a photograph (homepage). */
  tone?: "plain" | "photo";
  className?: string;
}

/**
 * "Measured to true size": the first time a card comes into view, a faint
 * blueprint grid fades in and dimension lines draw out from their centres,
 * width along the bottom and height up the side, with end ticks and the real
 * measurements. They stay on quietly afterwards and brighten on hover. The
 * motion is CSS (`.measure` in globals.css); this only marks the moment the
 * card is seen. Reduced motion shows the finished drawing.
 */
export function MeasureLines({ width, height, tone = "plain", className }: MeasureLinesProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.measured = "";
        observer.disconnect();
      },
      { threshold: 0.45 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden data-tone={tone} className={cn("measure", className)}>
      <span className="measure-grid" />
      <span className="measure-line measure-w">
        <span className="measure-label">{width} cm</span>
      </span>
      <span className="measure-line measure-h">
        <span className="measure-label">{height} cm</span>
      </span>
    </div>
  );
}
