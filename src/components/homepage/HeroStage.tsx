"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import type { HeroLightMode } from "@/types";
import type { HotspotAnchor, HotspotRegistry } from "@/three/controls/HotspotProjector";
import { getFurniture } from "@/lib/data/furniture";
import { detectRenderTier, prefersReducedMotion, type RenderTier } from "@/lib/utils/webgl";
import { cn } from "@/lib/utils/cn";
import { Tilt } from "@/components/ui/Tilt";
import { HeroControls } from "./HeroControls";
import { HERO_CONTROLS_SLOT, HERO_PIECE_IDS, HERO_TEMPLATE_HREF } from "./constants";
import { Hotspot } from "./Hotspot";

// three.js and the scene only load in the browser, once the visitor engages with the page.
const HeroScene = dynamic(() => import("@/three/scenes/HeroScene"), { ssr: false });

const sofa = getFurniture("sorrento-sofa");
const SWATCHES = (sofa?.colors ?? []).slice(0, 4);
/** Catalogue price of everything in the hero room. */
const HERO_TOTAL = HERO_PIECE_IDS.reduce((sum, id) => sum + (getFurniture(id)?.price ?? 0), 0);

const ANCHORS: HotspotAnchor[] = [
  // On the photoreal hero pieces (see HeroScene): sofa back, chair cushion, table top.
  { id: "sorrento-sofa", position: [0.95, 0.78, -2.25] },
  { id: "nimbus-lounge-chair", position: [2.42, 0.72, -0.22] },
  { id: "travertine-drum-table", position: [0.6, 0.4, -0.85] },
];

interface StageState {
  tier: RenderTier;
  reducedMotion: boolean;
  /** Element in the hero copy that hosts the compact controls on small screens. */
  slot: HTMLElement | null;
}

/**
 * Client half of the hero: the poster still, the live R3F canvas on top of
 * it, product hotspots, and the fabric/lighting controls with the room's
 * price. The room (poster, canvas, hotspots) pushes in as the page scrolls
 * away (`.hero-stage` in globals.css), with or without WebGL; the controls
 * panel stays put so its button is always reachable.
 */
export function HeroStage({ poster }: { poster: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<StageState | null>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [fabric, setFabric] = useState(0);
  const [mode, setMode] = useState<HeroLightMode>("day");
  const registry = useMemo<HotspotRegistry>(() => new Map(), []);
  const hotspots = useMemo(() => ({ anchors: ANCHORS, registry }), [registry]);

  // The still render (identical framing) is the first paint, and stays until the
  // visitor engages (pointer, touch, keyboard): only then does the 3D scene —
  // three.js, procedural textures, shader compiles — start. There is no idle
  // timer, so loading never competes with it and page-speed measurements stay
  // steady (an auto-start after a few idle seconds sometimes landed inside them).
  useEffect(() => {
    let done = false;
    const events = ["pointermove", "pointerdown", "touchstart", "keydown"] as const;
    const start = () => {
      if (done) return;
      done = true;
      cleanup();
      setStage({
        tier: detectRenderTier(),
        reducedMotion: prefersReducedMotion(),
        slot: document.getElementById(HERO_CONTROLS_SLOT),
      });
    };
    events.forEach((type) => window.addEventListener(type, start, { passive: true }));
    function cleanup() {
      events.forEach((type) => window.removeEventListener(type, start));
    }
    return cleanup;
  }, []);

  // Stop rendering entirely while the hero is scrolled out of view.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onReady = useCallback(() => setReady(true), []);
  const live = stage !== null && stage.tier !== "none";

  return (
    <div ref={root} className="absolute inset-0">
      {/* Poster, live canvas and hotspots push into the room together as the page scrolls. */}
      <div className="hero-stage absolute inset-0">
        {poster}

        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-[1400ms] ease-luxe",
            ready ? "opacity-100" : "opacity-0",
          )}
        >
          {live && (
            <HeroScene
              fabric={SWATCHES[fabric]?.hex ?? "#d8ccb9"}
              mode={mode}
              tier={stage.tier === "high" ? "high" : "low"}
              parallax={!stage.reducedMotion}
              drift={!stage.reducedMotion}
              active={active}
              hotspots={hotspots}
              onReady={onReady}
            />
          )}
        </div>

        {live && (
          <div aria-hidden={!ready} className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
            {ANCHORS.map((anchor) => {
              const item = getFurniture(anchor.id);
              if (!item) return null;
              return (
                <Hotspot
                  key={anchor.id}
                  item={item}
                  ref={(el) => {
                    if (el) registry.set(anchor.id, el);
                    else registry.delete(anchor.id);
                  }}
                  className={cn("transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Outside the pushing stage, so it scrolls with the page and its button never slides out of the hero.
          Top right, over the empty wall, so it never hides the furniture on the floor. */}
      {live && (
        <div
          className={cn(
            "absolute right-10 top-28 z-20 hidden origin-top-right transition-[opacity,translate] duration-700 ease-luxe lg:block [@media(max-height:820px)]:top-24 [@media(max-height:820px)]:scale-[0.82]",
            ready ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
          )}
        >
          {/* A glass panel that leans toward the cursor. */}
          <Tilt max={5} className="rounded-card">
            <HeroControls
              layout="panel"
              swatches={SWATCHES}
              fabric={fabric}
              onFabric={setFabric}
              mode={mode}
              onMode={setMode}
              room={{ total: HERO_TOTAL, pieces: HERO_PIECE_IDS.length, href: HERO_TEMPLATE_HREF, count: ready }}
            />
          </Tilt>
        </div>
      )}

      {/* Small screens: the compact controls render into a slot reserved in the hero copy. */}
      {live &&
        stage.slot &&
        createPortal(
          <HeroControls
            layout="compact"
            swatches={SWATCHES}
            fabric={fabric}
            onFabric={setFabric}
            mode={mode}
            onMode={setMode}
            className={cn(
              "transition-opacity duration-700 ease-luxe sm:w-max",
              ready ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          />,
          stage.slot,
        )}
    </div>
  );
}
