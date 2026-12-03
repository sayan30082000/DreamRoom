"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play, Star } from "lucide-react";
import type { Testimonial } from "@/types";
import { cn } from "@/lib/utils/cn";

/** Each card has its own look, in turn (`.review-card[data-design]` in globals.css). */
const DESIGNS = ["frost", "dusk", "print", "tint"] as const;

/** Cards per second while it moves on its own: steady, but slow enough to stay calm. */
const DRIFT = 0.16;
/** Share of that speed while the pointer is over the wall: it slows to a crawl for reading. */
const HOVER_SPEED = 0.25;
/** Beyond this angle (radians) a card is behind the edge of the curve and hidden. */
const HIDE_AT = 1.2;

/**
 * Client stories on a curved wall, seen from inside it: the middle card sits
 * furthest back and the side cards turn toward you and grow, like standing in
 * the middle of a gallery's curved room. It moves on its own, slows to a crawl
 * while the pointer is over it (time to read) and can be dragged, clicked
 * (a side card comes to the middle), moved with the buttons or paused.
 * Reduced motion: no auto movement, and moves jump.
 *
 * Geometry: card i sits at angle θ on a cylinder of radius R whose centre is
 * the camera (perspective P). Its on-screen scale is P / (R cos θ).
 */
export function ReviewCurve({ reviews }: { reviews: Testimonial[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const offset = useRef(0);
  const target = useRef(0);
  const holdUntil = useRef(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const [current, setCurrent] = useState(0);
  const nudge = useRef<(step: number) => void>(() => {});
  const wakeRef = useRef<() => void>(() => {});
  const count = reviews.length;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = stage.clientWidth;
    let geo = geometry(width);
    const resize = new ResizeObserver(() => {
      width = stage.clientWidth;
      geo = geometry(width);
      stage.style.setProperty("--card-w", `${geo.w}px`);
      stage.style.perspective = `${geo.p}px`;
      draw();
    });
    resize.observe(stage);
    stage.style.setProperty("--card-w", `${geo.w}px`);
    stage.style.perspective = `${geo.p}px`;

    let shown = -1;
    function draw() {
      const { r, p, step } = geo;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        let d = (i - offset.current) % count;
        if (d < -count / 2) d += count;
        if (d >= count / 2) d -= count;
        const angle = d * step;
        const hidden = Math.abs(angle) > HIDE_AT;
        card.style.visibility = hidden ? "hidden" : "visible";
        if (hidden) return;
        card.style.transform = `translate(-50%, -50%) translateZ(${p}px) rotateY(${-angle}rad) translateZ(${-r}px)`;
        // Fade out toward the edge of the curve, and keep the middle card in front for clicks.
        card.style.opacity = String(Math.min(1, Math.max(0, (HIDE_AT - Math.abs(angle)) / 0.25)));
        card.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
      });
      const middle = (((Math.round(offset.current) % count) + count) % count);
      if (middle !== shown) {
        shown = middle;
        setCurrent(middle);
      }
    }

    // Visible on screen, and not held by hover or drag.
    let onScreen = true;
    let hovering = false;
    let dragging = false;
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) wake();
    });
    io.observe(stage);

    let raf = 0;
    let last = 0;
    // Eases between full speed and the hover crawl, so it never lurches.
    let speed = 1;
    function frame(now: number) {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      // It moves on its own unless paused (button), reduced motion or a drag; a click or
      // button press holds it a few seconds first. The loop keeps running through that
      // hold, so the drift picks up again by itself.
      const autoplay = !reduced && !pausedRef.current && !dragging;
      speed += ((hovering ? HOVER_SPEED : 1) - speed) * Math.min(1, dt * 2);
      if (autoplay && now > holdUntil.current) target.current += DRIFT * speed * dt;
      if (!dragging) {
        const gap = target.current - offset.current;
        offset.current = reduced || Math.abs(gap) < 0.0005 ? target.current : offset.current + gap * Math.min(1, dt * 3.2);
      }
      draw();
      const settled = Math.abs(target.current - offset.current) < 0.0005;
      if (onScreen && (autoplay || !settled || dragging)) raf = requestAnimationFrame(frame);
      else {
        raf = 0;
        last = 0;
      }
    }
    function wake() {
      if (!raf) raf = requestAnimationFrame(frame);
    }
    wakeRef.current = wake;

    nudge.current = (stepBy: number) => {
      target.current = Math.round(target.current) + stepBy;
      holdUntil.current = performance.now() + 4000;
      wake();
    };

    // Drag to turn the wall.
    let startX = 0;
    let startOffset = 0;
    let moved = false;
    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      dragging = true;
      moved = false;
      startX = event.clientX;
      startOffset = offset.current;
      wake();
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - startX;
      if (Math.abs(dx) > 6 && !moved) {
        moved = true;
        stage.setPointerCapture(event.pointerId);
      }
      if (!moved) return;
      const perCard = geo.p * Math.tan(geo.step);
      offset.current = startOffset - dx / perCard;
      target.current = offset.current;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      if (moved) {
        target.current = Math.round(offset.current);
        holdUntil.current = performance.now() + 5000;
      }
      wake();
    };
    // A click on a side card brings it to the middle (ignored after a drag).
    const click = (event: MouseEvent) => {
      if (moved) return;
      const card = (event.target as HTMLElement).closest<HTMLElement>("[data-review]");
      if (!card) return;
      const i = Number(card.dataset.review);
      let d = (i - Math.round(target.current)) % count;
      if (d < -count / 2) d += count;
      if (d >= count / 2) d -= count;
      if (d !== 0) nudge.current(d);
    };
    const enter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hovering = true;
    };
    const leave = () => {
      hovering = false;
      wake();
    };

    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("click", click);
    stage.addEventListener("pointerenter", enter);
    stage.addEventListener("pointerleave", leave);
    draw();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      io.disconnect();
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
      stage.removeEventListener("click", click);
      stage.removeEventListener("pointerenter", enter);
      stage.removeEventListener("pointerleave", leave);
    };
  }, [count]);

  // Resuming from the pause button needs a frame loop again.
  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) wakeRef.current();
  }, [paused]);

  return (
    <div>
      {/* The curved wall is visual; the same stories are listed for screen readers below. */}
      <div ref={stageRef} aria-hidden className="review-stage relative cursor-grab select-none overflow-hidden active:cursor-grabbing">
        {reviews.map((review, i) => (
          <article
            key={review.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            data-review={i}
            data-design={DESIGNS[i % DESIGNS.length]}
            className="review-card"
            style={{ "--tint": review.tint ?? "#e8dfd2" } as React.CSSProperties}
          >
            <div className="review-photo">
              {review.image && <Image src={review.image} alt="" fill sizes="420px" draggable={false} className="object-cover" />}
              <span className="review-tag">{review.project}</span>
            </div>
            <div className="review-panel">
              <span className="review-stars">
                {Array.from({ length: 5 }, (_, s) => (
                  <Star key={s} strokeWidth={0} className={cn("review-star", s < (review.rating ?? 5) && "review-star-on")} />
                ))}
              </span>
              <p className="review-quote">&ldquo;{review.quote}&rdquo;</p>
              <p className="review-who">
                <span className="review-name">{review.name}</span>
                <span className="review-place">
                  {review.location} · <span className="review-sample">Sample</span>
                </span>
              </p>
            </div>
          </article>
        ))}
      </div>

      <ul className="sr-only">
        {reviews.map((review) => (
          <li key={review.id}>
            <blockquote>{review.quote}</blockquote>
            <p>
              {review.name}, {review.project}, {review.location}. Sample story.
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex items-center justify-center gap-3">
        <button type="button" onClick={() => nudge.current(-1)} aria-label="Previous story" className="review-ctrl">
          <ArrowLeft aria-hidden strokeWidth={1.6} className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play the stories" : "Pause the stories"}
          aria-pressed={paused}
          className="review-ctrl"
        >
          {paused ? <Play aria-hidden strokeWidth={1.6} className="size-4" /> : <Pause aria-hidden strokeWidth={1.6} className="size-4" />}
        </button>
        <button type="button" onClick={() => nudge.current(1)} aria-label="Next story" className="review-ctrl">
          <ArrowRight aria-hidden strokeWidth={1.6} className="size-4" />
        </button>
        <p aria-hidden className="ml-2 w-14 text-sm tabular-nums text-stone">
          <span className="text-ink">{String(current + 1).padStart(2, "0")}</span> / {String(count).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}

/** Size of the curve for a stage `s` px wide: card width, radius, perspective and the angle between cards. */
function geometry(s: number) {
  const phone = s < 700;
  const w = phone ? s * 0.64 : Math.min(400, Math.max(300, s * 0.26));
  const r = w / (phone ? 0.5 : 0.4);
  const p = r * (phone ? 0.92 : 0.74);
  const step = (w * 1.1) / r;
  return { w, r, p, step };
}
