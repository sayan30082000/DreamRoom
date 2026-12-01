"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { getLenis } from "@/components/layout/SmoothScroll";

/** When the plan has been drawn and raised (globals.css), so the walk-in may start; and how long that takes. */
const BUILT_AT = 3100;
const WALK_FOR = 950;
/** The longest the intro waits for the hero's picture before walking in anyway. */
const MAX_WAIT = 6500;

/**
 * Runs before the overlay is ever painted (an inline script right after it in
 * the HTML): turns the intro on for the first homepage visit of a browser
 * session, and notes when it started (the drawing is timed by CSS from then).
 * Skipped on later visits, with reduced motion, with ?nointro, and without
 * JavaScript (the overlay stays hidden). It carries its own failsafe too: if
 * the page's scripts never take over (a file fails to load, say), it removes
 * the overlay after 9 s by itself, so nobody is ever stuck behind it.
 */
const GATE = `(function(){var el=document.getElementById("dr-intro");if(!el)return;try{if(/[?&]nointro\\b/.test(location.search)||matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("dr-intro"))return;sessionStorage.setItem("dr-intro","1")}catch(e){}window.__drIntroAt=performance.now();el.setAttribute("data-state","draw");setTimeout(function(){if(el.getAttribute("data-state")==="draw"&&!window.__drIntroLive)el.setAttribute("data-state","off")},9000)})();`;

/** Furniture in plan, in the order it is drawn (the hero room's own pieces and layout). */
const PIECES = ["rug", "sofa", "table", "chair", "side", "lamp", "olive"] as const;

/** Small plan labels: what, and where (percent of the plan). */
const LABELS: { text: string; left: string; top: string }[] = [
  { text: "Sofa", left: "50%", top: "21%" },
  { text: "Travertine table", left: "50%", top: "62%" },
  { text: "Lounge chair", left: "80%", top: "68%" },
  { text: "Window", left: "15%", top: "49%" },
];

/**
 * The opening, on the first homepage visit of a session: the hero room as an
 * architect's floor plan, on drafting paper.
 *   0.2–1.0 s  the walls are drawn, one after another, like a pen going round
 *   0.8–1.3 s  the window, the door and its swing, the dimensions
 *   1.05–1.9 s the furniture appears piece by piece; the labels and the area
 *   2.0–3.0 s  the plan tilts back into 3D and the walls rise out of the
 *              drawing; the furniture lifts off the paper
 *   then       once the hero's picture is ready, we zoom into the room while
 *              the sheet fades, and the hero settles in behind it
 * Everything moving is CSS keyframes on transform and opacity (the compositor);
 * this component only starts the walk-in and cleans up. The page behind loads
 * and paints as usual (it is only covered), stays inert and unscrollable until
 * the end, and Skip or Escape end it at any time.
 */
export function Intro() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.state !== "draw") return;
    // Tell the failsafe in GATE that the intro is being run from here.
    (window as Window & { __drIntroLive?: boolean }).__drIntroLive = true;

    const hero = document.querySelector<HTMLElement>(".hero-scope");
    const startedAt = (window as Window & { __drIntroAt?: number }).__drIntroAt ?? performance.now();
    const timers: number[] = [];
    let ended = false;

    // The page behind: inert (keyboard and screen readers stay in the intro), not scrollable, at the top.
    const inerted: HTMLElement[] = [];
    for (let node: HTMLElement | null = el; node && node !== document.body; node = node.parentElement) {
      for (const sibling of node.parentElement?.children ?? []) {
        if (sibling !== node && sibling instanceof HTMLElement && sibling.tagName !== "SCRIPT" && !sibling.inert) {
          sibling.inert = true;
          inerted.push(sibling);
        }
      }
    }
    window.scrollTo(0, 0);
    getLenis()?.stop();
    const block = (event: Event) => event.preventDefault();
    const SCROLL_KEYS = new Set([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"]);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") skip();
      else if (SCROLL_KEYS.has(event.key) && !(event.target instanceof HTMLButtonElement)) event.preventDefault();
    };
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("keydown", onKey);
    if (hero) hero.dataset.intro = "behind";
    const skipButton = el.querySelector(".intro__skip");
    skipButton?.addEventListener("click", skip);

    function land() {
      if (hero) hero.dataset.intro = "land";
      timers.push(window.setTimeout(() => hero && delete hero.dataset.intro, 2200));
    }

    function finish(keepRunning = false) {
      if (ended) return;
      ended = true;
      // Unmounted mid-drawing (React's development double mount): leave it for the next mount.
      if (!(keepRunning && el!.dataset.state === "draw")) {
        el!.dataset.state = "off";
        delete el!.dataset.skip;
      }
      inerted.forEach((node) => (node.inert = false));
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
      window.removeEventListener("keydown", onKey);
      skipButton?.removeEventListener("click", skip);
      getLenis()?.start();
    }

    function walk() {
      if (ended || el!.dataset.state !== "draw" || "skip" in el!.dataset) return;
      el!.dataset.state = "walk";
      land();
      timers.push(window.setTimeout(finish, WALK_FOR));
    }

    function skip() {
      if (ended || "skip" in el!.dataset) return;
      el!.dataset.skip = "";
      land();
      timers.push(window.setTimeout(finish, 400));
    }

    // Walk in once the plan is raised AND the hero's picture is there (or the wait runs out).
    const poster = document.querySelector<HTMLImageElement>(".hero-stage img");
    const posterReady =
      poster && !poster.complete
        ? new Promise<void>((resolve) => {
            poster.addEventListener("load", () => resolve(), { once: true });
            poster.addEventListener("error", () => resolve(), { once: true });
          })
        : Promise.resolve();
    const after = (ms: number) => new Promise((resolve) => timers.push(window.setTimeout(resolve, Math.max(0, ms - (performance.now() - startedAt)))));
    Promise.all([after(BUILT_AT), Promise.race([posterReady, after(MAX_WAIT)])]).then(walk);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      finish(true);
    };
  }, []);

  return (
    <>
      <div id="dr-intro" ref={ref} className="intro" suppressHydrationWarning>
        <p className="sr-only" role="status">
          Loading DreamRoom
        </p>
        <div className="intro__sheet" />

        <div className="intro__meta" aria-hidden>
          <span>Sheet 01 · Living room</span>
          <span className="intro__status">
            <span>Drawing your room</span>
            <span>Raising the walls</span>
          </span>
        </div>

        <div className="intro__model" aria-hidden>
          <div className="intro__tilt">
            <div className="intro__plan">
              <span className="intro__dim intro__dim--w">
                <b>6.80 m</b>
              </span>
              <span className="intro__dim intro__dim--d">
                <b>5.10 m</b>
              </span>

              <span className="intro__rug" />
              {PIECES.filter((piece) => piece !== "rug").map((piece) => (
                <span key={piece} className={`intro__piece intro__piece--${piece}`} />
              ))}

              <span className="intro__wall intro__wall--back">
                <i />
                <i />
              </span>
              <span className="intro__wall intro__wall--right">
                <i />
                <i />
              </span>
              <span className="intro__wall intro__wall--front-r">
                <i />
                <i />
              </span>
              <span className="intro__wall intro__wall--front-l">
                <i />
                <i />
              </span>
              <span className="intro__wall intro__wall--left-low">
                <i />
                <i />
              </span>
              <span className="intro__wall intro__wall--left-high">
                <i />
                <i />
              </span>
              <span className="intro__wall intro__wall--glass">
                <i />
                <i />
              </span>
              <span className="intro__door">
                <i />
              </span>

              {LABELS.map((label, i) => (
                <span key={label.text} className="intro__label" style={{ left: label.left, top: label.top, "--d": i } as CSSProperties}>
                  {label.text}
                </span>
              ))}
              <span className="intro__area">
                Living room
                <small>34.7 m²</small>
              </span>
            </div>
          </div>
        </div>

        <div className="intro__title" aria-hidden>
          <strong>DREAMROOM</strong>
          <span>Plan 1 : 50 · Your space, drawn to scale</span>
        </div>

        <button type="button" className="intro__skip">
          Skip intro
        </button>
      </div>
      {/* Must stay right after the overlay: it decides, before the first paint, whether it shows. */}
      <script dangerouslySetInnerHTML={{ __html: GATE }} />
    </>
  );
}
