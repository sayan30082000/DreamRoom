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

/** Top cruising speed of the ribbon, in cards per second (it slows right down as each card passes the middle). */
const SPEED = 0.8;
/** Share of the top speed kept while a card is in the middle: the lower, the longer each card lingers there. */
const LINGER = 0.15;
/** Easing time constant of a glide to a chosen card (s): fast start, soft landing. */
const GLIDE = 0.3;

/*
 * The track. Not a circle: a bell-shaped crown with a small ripple crest on each
 * shoulder, so the ribbon reads as a draped, designed line. `t` is a position along
 * it in cards (0 = the middle). X is a share of the half-width (--rx), Y a share of
 * the height (--ry) below the top. The same functions place the cards and draw the
 * ribbon, so the cards always ride on it.
 */
const trackX = (t: number) => 1.1 * Math.tanh(0.52 * t);
const trackY = (t: number) => 1 - Math.exp(-0.42 * t * t) - 0.1 * Math.exp(-((Math.abs(t) - 1.5) ** 2) / 0.16);

/** Where card `index` sits when the ribbon has moved `offset` cards: -n/2 … n/2, 0 = the middle. */
function slot(index: number, offset: number, count: number) {
  const t = (((index - offset) % count) + count) % count;
  return t >= count / 2 ? t - count : t;
}

/** The track's direction at `t`, in degrees on screen (for a track `rx` wide and `ry` tall). */
function slope(t: number, rx: number, ry: number) {
  const h = 0.01;
  return (Math.atan2((trackY(t + h) - trackY(t - h)) * ry, (trackX(t + h) - trackX(t - h)) * rx) * 180) / Math.PI;
}

/** Track size in px; measured on the page, with desktop values until then. */
type Geometry = { rx: number; ry: number };
const DESKTOP: Geometry = { rx: 544, ry: 432 };

/** The CSS variables that place a card on the track (see `.arch-card` in globals.css). */
function pose(t: number, { rx, ry }: Geometry) {
  const distance = Math.abs(t);
  return {
    "--sx": trackX(t).toFixed(4),
    "--cy": trackY(t).toFixed(4),
    // Leans with the track, but straightens up as it reaches the middle.
    "--rot": (slope(t, rx, ry) * 0.5 * (1 - Math.exp(-4 * t * t))).toFixed(2),
    // Only the middle card is full size; every other card is small and grows as it reaches the middle.
    "--s": (0.5 + 0.5 * Math.exp(-2.6 * t * t)).toFixed(4),
    "--o": Math.min(1, Math.max(0, (2.9 - distance) / 0.5)).toFixed(3),
    "--dim": Math.min(0.4, distance * 0.24).toFixed(3),
    zIndex: String(100 - Math.round(distance * 10)),
  };
}

/** Reduced-motion preference as React state (false while server rendering). */
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function applyPose(el: HTMLElement, t: number, geometry: Geometry) {
  for (const [key, value] of Object.entries(pose(t, geometry))) {
    if (key === "zIndex") el.style.zIndex = value;
    else el.style.setProperty(key, value);
  }
  // Cards faded out at the ends of the ribbon take no clicks.
  el.style.pointerEvents = Math.abs(t) > 2.6 ? "none" : "";
}

/**
 * The ribbon itself, in px: a band along the track that is widest under each card
 * and twists to a narrow pinch between cards. The twist moves with `offset`, so the
 * ribbon visibly travels with the cards. Returns the band outline.
 */
function ribbonPaths(offset: number, { rx, ry }: Geometry) {
  const width = rx * 0.14;
  const upper: string[] = [];
  const lower: string[] = [];
  const from = -3.3;
  const to = 3.3;
  const samples = 132;
  for (let i = 0; i <= samples; i++) {
    const t = from + ((to - from) * i) / samples;
    const x = rx + trackX(t) * rx;
    const y = trackY(t) * ry;
    const angle = (slope(t, rx, ry) * Math.PI) / 180;
    const twist = Math.abs(Math.cos(Math.PI * (t + offset)));
    const half = width * (0.4 + 0.6 * Math.exp(-0.25 * t * t)) * (0.14 + 0.86 * twist);
    const nx = -Math.sin(angle) * half;
    const ny = Math.cos(angle) * half;
    upper.push(`${(x + nx).toFixed(1)} ${(y + ny).toFixed(1)}`);
    lower.unshift(`${(x - nx).toFixed(1)} ${(y - ny).toFixed(1)}`);
  }
  return `M${upper.join("L")}L${lower.join("L")}Z`;
}

const control =
  "grid size-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ivory";

/**
 * Selected projects riding a designed, arch-like (∩) ribbon. The ribbon keeps
 * flowing, slowing as each card passes the middle; that card grows to full size
 * and is highlighted, and its story shows inside the arch. Drag or swipe to turn
 * it, click a card (or Tab to it) to bring it to the middle, or pause it. It only
 * moves while on screen, and starts paused with reduced motion.
 */
export function ProjectArch({ projects, linkBase = "/projects" }: { projects: ArchProject[]; linkBase?: string }) {
  const count = projects.length;
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const svg = useRef<SVGSVGElement>(null);
  const band = useRef<SVGPathElement>(null);
  const geometry = useRef<Geometry>(DESKTOP);
  const motion = useRef({ offset: 0, target: null as number | null, frame: 0, last: 0, visible: false, focus: false });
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

  // Lay every card and the ribbon out for the current offset.
  const layout = useCallback(() => {
    const { offset } = motion.current;
    const g = geometry.current;
    cards.current.forEach((el, index) => el && applyPose(el, slot(index, offset, count), g));
    band.current?.setAttribute("d", ribbonPaths(offset, g));
    const current = ((Math.round(offset) % count) + count) % count;
    setActive((previous) => (previous === current ? previous : current));
  }, [count]);

  /** Whether the ribbon should stay where it is (paused, off screen, keyboard focus inside, or a hidden tab). */
  const held = useCallback(() => {
    const m = motion.current;
    return pausedRef.current || !m.visible || m.focus || document.hidden;
  }, []);

  /** Run the ribbon frame by frame: follow a drag, glide to a chosen card, or flow on its own. */
  const run = useCallback(() => {
    const m = motion.current;
    if (m.frame) return;
    m.last = 0;
    function step(now: number) {
      // Capped so a stalled tab doesn't jump.
      const dt = Math.min(0.1, (now - (m.last || now)) / 1000);
      m.last = now;
      const still = held();
      if (!drag.current) {
        if (m.target === null && still && m.offset !== Math.round(m.offset)) m.target = Math.round(m.offset); // come to rest on a card
        if (m.target !== null) {
          const gap = m.target - m.offset;
          if (prefersReducedMotion() || Math.abs(gap) < 0.0005) {
            m.offset = m.target;
            m.target = null;
          } else m.offset += gap * (1 - Math.exp(-dt / GLIDE));
        } else if (!still) {
          // Flow on, slowing to LINGER as each card passes the middle.
          const phase = Math.sin(Math.PI * (m.offset - Math.floor(m.offset)));
          m.offset += dt * SPEED * (LINGER + (1 - LINGER) * phase * phase);
        }
      }
      layout();
      if (drag.current || m.target !== null || !held()) m.frame = requestAnimationFrame(step);
      else m.frame = 0;
    }
    m.frame = requestAnimationFrame(step);
  }, [layout, held]);

  /** Turn the ribbon by `steps` cards. */
  const turn = useCallback(
    (steps: number) => {
      const m = motion.current;
      m.target = Math.round(m.target ?? m.offset) + steps;
      run();
    },
    [run],
  );

  /** Bring card `index` to the middle by the shortest way round. */
  const bringUp = useCallback(
    (index: number) => {
      const m = motion.current;
      const from = m.target ?? m.offset;
      const t = slot(index, from, count);
      if (Math.abs(t) > 0.001) {
        m.target = Math.round(from + t);
        run();
      }
    },
    [count, run],
  );

  // Measure the track (its size comes from CSS), and keep it laid out on resize.
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const measure = () => {
      const rx = el.clientWidth / 2;
      const ry = el.clientHeight;
      if (!rx || !ry) return;
      geometry.current = { rx, ry };
      el.setAttribute("viewBox", `0 0 ${rx * 2} ${ry}`);
      layout();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [layout]);

  // Flow only while on screen and the tab is visible; a light watchdog restarts it once it's free again.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        motion.current.visible = entry.isIntersecting;
        if (entry.isIntersecting) run();
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    const timer = window.setInterval(() => {
      if (!motion.current.frame && !held()) run();
    }, 250);
    const m = motion.current;
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      cancelAnimationFrame(m.frame);
      m.frame = 0; // or `run` would think the loop is still going and never start it again
    };
  }, [run, held]);

  const togglePause = () => {
    const next = !paused;
    pausedRef.current = next;
    setUserPaused(next);
    run();
  };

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
      motion.current.target = null;
      stage.current?.setPointerCapture(event.pointerId);
    }
    if (!d.moved) return;
    motion.current.offset = d.start - dx / (geometry.current.rx * 0.55);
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
      motion.current.target = Math.round(motion.current.offset);
    }
    run();
  };

  const project = projects[active];
  const initial = (index: number) => {
    const { zIndex, ...vars } = pose(slot(index, 0, count), DESKTOP);
    return { ...vars, zIndex: Number(zIndex) } as CSSProperties;
  };
  const href = (id: string) => `${linkBase}#${id}`;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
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
        {/* The ribbon: a band that twists between the cards, drawn by `layout`. */}
        <svg ref={svg} aria-hidden className="arch-ribbon" viewBox={`0 0 ${DESKTOP.rx * 2} ${DESKTOP.ry}`}>
          <path ref={band} className="arch-band" d={ribbonPaths(0, DESKTOP)} />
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
                  href={href(item.id)}
                  draggable={false}
                  aria-current={current ? "true" : undefined}
                  onFocus={() => bringUp(index)}
                  onClick={(event) => {
                    // A card that isn't in the middle comes to the middle first; the middle card opens the project.
                    if (Math.round(slot(index, motion.current.offset, count)) !== 0) {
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
            <Button href={href(project.id)} size="sm" variant="secondary" arrow className="mt-6" tabIndex={-1}>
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
