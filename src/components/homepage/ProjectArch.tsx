"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { prefersReducedMotion } from "@/lib/motion/gsap";
import { cn } from "@/lib/utils/cn";

export interface ArchProject {
  id: string;
  title: string;
  location: string;
  style: string;
  year: number;
  areaSqm: number;
  room: string;
  image: string;
  alt: string;
  summary: string;
}

/** Degrees between neighbouring cards on the arch. */
const STEP = 37;
/** How long the ribbon rests with a card at the top, once it has settled, before moving on (ms). */
const DWELL = 3200;
/** Easing time constant of the glide to the next card (s): fast start, soft landing. */
const GLIDE = 0.3;

/** Where card `index` sits when the ribbon has moved `offset` cards: -n/2 … n/2, 0 = top of the arch. */
function slot(index: number, offset: number, count: number) {
  const t = (((index - offset) % count) + count) % count;
  return t >= count / 2 ? t - count : t;
}

/** The CSS variables that place a card on the arch (see `.arch-card` in globals.css). */
function pose(t: number) {
  const angle = (t * STEP * Math.PI) / 180;
  const distance = Math.abs(t);
  return {
    "--sx": Math.sin(angle).toFixed(4),
    "--cy": (1 - Math.cos(angle)).toFixed(4),
    "--rot": (t * STEP * 0.42).toFixed(2),
    "--s": (0.62 + 0.38 * Math.exp(-0.9 * t * t)).toFixed(4),
    "--o": Math.min(1, Math.max(0, (2.75 - distance) / 0.5)).toFixed(3),
    "--dim": Math.min(0.5, distance * 0.32).toFixed(3),
    zIndex: String(100 - Math.round(distance * 10)),
  };
}

/** Reduced-motion preference as React state (false while server rendering). */
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function applyPose(el: HTMLElement, t: number) {
  for (const [key, value] of Object.entries(pose(t))) {
    if (key === "zIndex") el.style.zIndex = value;
    else el.style.setProperty(key, value);
  }
  // Cards faded out at the foot of the arch take no clicks.
  el.style.pointerEvents = Math.abs(t) > 2.6 ? "none" : "";
}

const control =
  "grid size-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ivory";

/**
 * Selected projects on a ribbon shaped like an arch (∩). The ribbon glides one
 * card at a time; whichever card reaches the top is highlighted and its story
 * shows inside the arch. Drag or swipe to turn it, click a card (or Tab to it)
 * to bring it up, hover or focus to hold it, or pause it. It only animates
 * while on screen, and never on its own with reduced motion.
 */
export function ProjectArch({ projects }: { projects: ArchProject[] }) {
  const count = projects.length;
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const ribbon = useRef<SVGPathElement>(null);
  const motion = useRef({ offset: 0, target: 0, frame: 0, last: 0, settledAt: 0, visible: false, hover: false, focus: false });
  const drag = useRef<{ x: number; start: number; moved: boolean; id: number } | null>(null);
  const [active, setActive] = useState(0);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);
  // Unset until the visitor presses pause/play: with reduced motion it starts paused.
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const paused = userPaused ?? reducedMotion;
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Lay every card out for the current offset, and slide the ribbon's stitching along with them.
  const layout = useCallback(() => {
    const { offset } = motion.current;
    cards.current.forEach((el, index) => el && applyPose(el, slot(index, offset, count)));
    const width = stage.current?.clientWidth ?? 1000;
    ribbon.current?.style.setProperty("stroke-dashoffset", String(offset * width * 0.42));
    const current = ((Math.round(offset) % count) + count) % count;
    setActive((previous) => (previous === current ? previous : current));
  }, [count]);

  /** Glide toward the target (or follow a drag) frame by frame, stopping once settled. */
  const run = useCallback(() => {
    const m = motion.current;
    if (prefersReducedMotion() && !drag.current) {
      m.offset = m.target;
      m.settledAt = performance.now();
      layout();
      return;
    }
    if (m.frame) return;
    m.last = 0;
    function step(now: number) {
      // Capped so a stalled tab doesn't jump, but loose enough that slow devices still glide on time.
      const dt = Math.min(0.1, (now - (m.last || now)) / 1000);
      m.last = now;
      if (!drag.current) {
        const gap = m.target - m.offset;
        m.offset = Math.abs(gap) < 0.0005 ? m.target : m.offset + gap * (1 - Math.exp(-dt / GLIDE));
      }
      layout();
      if (drag.current || m.offset !== m.target) m.frame = requestAnimationFrame(step);
      else {
        m.frame = 0;
        m.settledAt = now;
      }
    }
    m.frame = requestAnimationFrame(step);
  }, [layout]);

  /** Turn the ribbon by `steps` cards. */
  const turn = useCallback(
    (steps: number) => {
      motion.current.target = Math.round(motion.current.target) + steps;
      run();
    },
    [run],
  );

  /** Bring card `index` to the top by the shortest way round. */
  const bringUp = useCallback(
    (index: number) => {
      const t = slot(index, motion.current.target, count);
      if (Math.round(t) !== 0) turn(Math.round(t));
    },
    [count, turn],
  );

  // Autoplay: the next card DWELL ms after the ribbon settles (however slow the glide was), only while
  // on screen, the tab is visible, and nobody is holding it.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => (motion.current.visible = entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    const timer = window.setInterval(() => {
      const m = motion.current;
      const held = pausedRef.current || !m.visible || m.hover || m.focus || drag.current || document.hidden;
      if (held)
        m.settledAt = performance.now(); // a full rest after being let go
      else if (!m.frame && performance.now() - m.settledAt >= DWELL) turn(1);
    }, 200);
    const frame = motion.current;
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      cancelAnimationFrame(frame.frame);
      frame.frame = 0; // or `run` would think a glide is still going and never start one again
    };
  }, [turn]);

  const togglePause = () => setUserPaused(!paused);

  // Drag / swipe: the ribbon follows the pointer, then settles on the nearest card.
  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    drag.current = { x: event.clientX, start: motion.current.offset, moved: false, id: event.pointerId };
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      stage.current?.setPointerCapture(event.pointerId);
    }
    if (!d.moved) return;
    const width = stage.current?.clientWidth ?? 1000;
    motion.current.offset = d.start - dx / (width * 0.26);
    run();
  };
  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (d.moved) {
      // Keep the click that ends a drag from opening the card under the pointer.
      const swallow = (e: MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
      };
      window.addEventListener("click", swallow, { capture: true, once: true });
      window.setTimeout(() => window.removeEventListener("click", swallow, { capture: true }), 0);
    }
    motion.current.target = Math.round(motion.current.offset);
    run();
  };

  const project = projects[active];
  const initial = (index: number) => {
    const { zIndex, ...vars } = pose(slot(index, 0, count));
    return { ...vars, zIndex: Number(zIndex) } as CSSProperties;
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      onPointerEnter={(event) => event.pointerType === "mouse" && (motion.current.hover = true)}
      onPointerLeave={() => (motion.current.hover = false)}
      onFocus={() => (motion.current.focus = true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) motion.current.focus = false;
      }}
    >
      <div
        ref={stage}
        className="arch-stage relative touch-pan-y select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {/* The ribbon: a wide soft band with a stitched line that travels with the cards. */}
        <svg aria-hidden className="arch-ribbon" viewBox="0 0 200 100" preserveAspectRatio="none">
          <path d="M0 100 A100 100 0 0 1 200 100" className="arch-band" vectorEffect="non-scaling-stroke" />
          <path ref={ribbon} d="M0 100 A100 100 0 0 1 200 100" className="arch-stitch" vectorEffect="non-scaling-stroke" />
        </svg>

        <ul className="contents">
          {projects.map((item, index) => {
            const current = index === active;
            return (
              <li
                key={item.id}
                ref={(el) => {
                  cards.current[index] = el;
                }}
                className={cn("arch-card", current && "is-active")}
                style={initial(index)}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}: ${item.title}`}
              >
                <Link
                  href={`/projects#${item.id}`}
                  draggable={false}
                  aria-current={current ? "true" : undefined}
                  onFocus={() => bringUp(index)}
                  onClick={(event) => {
                    // A card that isn't at the top comes up first; the top card opens the project.
                    if (Math.round(slot(index, motion.current.target, count)) !== 0) {
                      event.preventDefault();
                      bringUp(index);
                    }
                  }}
                  className="arch-face group relative block overflow-hidden rounded-card bg-sand"
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      draggable={false}
                      sizes="(min-width: 1024px) 304px, (min-width: 640px) 240px, 168px"
                      className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgb(29_25_21/0.7),rgb(29_25_21/0))] p-4 pt-14 text-ivory md:p-5 md:pt-20">
                    <p className="eyebrow text-tiny text-ivory/75">{item.room}</p>
                    <p className="mt-1.5 font-display text-title-sm leading-none md:text-title">{item.title}</p>
                  </div>
                  <span aria-hidden className="arch-dim" />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* The highlighted project's story, inside the arch (below it on phones). */}
        <div className="arch-story">
          <div key={project.id} className="animate-settle">
            <p className="eyebrow text-oak">
              <span className="tabular-nums">{String(active + 1).padStart(2, "0")}</span>
              <span className="text-stone"> / {String(count).padStart(2, "0")}</span>
              <span className="text-stone"> · {project.style}</span>
            </p>
            <h3 className="mt-3 font-display text-display-sm text-ink">{project.title}</h3>
            <p className="mt-2 text-note text-stone">
              {project.location} · {project.areaSqm} m² · {project.year}
            </p>
            <p className="mx-auto mt-4 max-w-sm text-body-sm leading-relaxed text-ink/75">{project.summary}</p>
            <Button href={`/projects#${project.id}`} size="sm" variant="secondary" arrow className="mt-6" tabIndex={-1}>
              See the project
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-4 md:mt-6 md:gap-6">
        <button type="button" onClick={() => turn(-1)} aria-label="Previous project" className={control}>
          <ArrowLeft aria-hidden strokeWidth={1.5} className="size-4" />
        </button>
        <div className="flex items-center gap-1">
          {projects.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => bringUp(index)}
              aria-label={`Show ${item.title}`}
              aria-pressed={index === active}
              className="group/dot grid h-8 w-5 place-items-center"
            >
              <span
                className={cn(
                  "block h-1 rounded-full transition-[width,background-color] duration-500 ease-luxe",
                  index === active ? "w-5 bg-ink" : "w-1.5 bg-ink/25 group-hover/dot:bg-ink/50",
                )}
              />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => turn(1)} aria-label="Next project" className={control}>
          <ArrowRight aria-hidden strokeWidth={1.5} className="size-4" />
        </button>
        <button
          type="button"
          onClick={togglePause}
          aria-label={paused ? "Play the project ribbon" : "Pause the project ribbon"}
          className={cn(control, "border-transparent")}
        >
          {paused ? <Play aria-hidden strokeWidth={1.5} className="size-4" /> : <Pause aria-hidden strokeWidth={1.5} className="size-4" />}
        </button>
      </div>
    </div>
  );
}
