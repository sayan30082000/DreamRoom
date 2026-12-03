"use client";

import { Suspense, useEffect } from "react";
import * as THREE from "three";
import { Canvas, useThree } from "@react-three/fiber";
import type { HeroLightMode } from "@/types";
import { MoodProvider } from "../components/SceneMood";
import { RoomShell, type RoomFinish } from "../components/RoomShell";
import { LightingRig } from "../components/LightingRig";
import { CameraRig, type Framing } from "../controls/CameraRig";
import { HotspotProjector, type HotspotAnchor, type HotspotRegistry } from "../controls/HotspotProjector";
import { RealArmchair, RealCoffeeTable, RealSideTable, RealSofa } from "../models/HeroFurniture";
import { FloorLamp } from "../models/FloorLamp";
import { OliveTree } from "../models/OliveTree";
import { MovingBoxes, Rug, WallArtPair } from "../models/Decor";
import { ReadySignal } from "../components/ReadySignal";
import { HERO_LAYOUT } from "./heroLayout";
import { AdaptiveResolution } from "../components/AdaptiveResolution";

export { HERO_LAYOUT } from "./heroLayout";

/**
 * The photoreal pieces differ in size from the procedural ones the scroll story
 * uses, so the hero places them on its own: the chair a little further out so
 * the side table and its lamp show, the marble table scaled to the sofa.
 */
const REAL = {
  chair: { position: [2.42, 0, -0.22] as [number, number, number], rotationY: -1.98 },
  coffeeTableScale: 0.86,
};

export interface HeroSceneProps {
  /** Sofa upholstery colour. */
  fabric: string;
  mode: HeroLightMode;
  finish?: RoomFinish;
  tier?: "low" | "high";
  /** Gentle pointer parallax. Off for reduced motion and stills. */
  parallax?: boolean;
  /** A slow idle orbit of the camera (renders continuously while on screen; 30 fps on the low tier). */
  drift?: boolean;
  /** Dolly in from a wider shot on mount (off when a matching poster is shown underneath). */
  intro?: boolean;
  /** Pause rendering entirely when false (e.g. scrolled out of view). */
  active?: boolean;
  hotspots?: { anchors: HotspotAnchor[]; registry: HotspotRegistry };
  onReady?: () => void;
  /** Keep the drawing buffer so screenshots of the canvas work (render rig). */
  preserveDrawingBuffer?: boolean;
  /** Override the automatic, aspect-based camera framing. */
  framing?: Framing;
}

export default function HeroScene({
  fabric,
  mode,
  finish = "styled",
  tier = "high",
  parallax = true,
  drift = false,
  intro = false,
  active = true,
  hotspots,
  onReady,
  preserveDrawingBuffer = false,
  framing,
}: HeroSceneProps) {
  const styled = finish === "styled";

  return (
    <Canvas
      shadows="percentage"
      frameloop={active ? "demand" : "never"}
      dpr={tier === "high" ? [1, 1.75] : 1}
      camera={{ fov: 40, near: 0.1, far: 40, position: [3.35, 1.5, 4.35] }}
      gl={{ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NeutralToneMapping;
        gl.toneMappingExposure = 1;
      }}
      aria-hidden
    >
      <MoodProvider initialEvening={mode === "evening" ? 1 : 0}>
        <ResumeOnActive active={active} />
        <LightingRig mode={mode} finish={finish} shadowMapSize={tier === "high" ? 2048 : 1024} />
        <CameraRig intro={intro} parallax={parallax} drift={drift} driftFps={tier === "low" ? 30 : 0} framing={framing} />
        <RoomShell finish={finish} />

        {/* The photoreal models load as files; until they (and so this whole boundary) are in,
            the poster stays up, because the ready signal waits inside the same boundary. */}
        <Suspense fallback={null}>
          {styled ? (
            <>
              <Rug position={HERO_LAYOUT.rug.position} />
              <RealSofa color={fabric} position={HERO_LAYOUT.sofa.position} />
              <RealCoffeeTable position={HERO_LAYOUT.coffeeTable.position} scale={REAL.coffeeTableScale} />
              <RealArmchair position={REAL.chair.position} rotation={[0, REAL.chair.rotationY, 0]} />
              <RealSideTable position={HERO_LAYOUT.sideTable.position} />
              <FloorLamp position={HERO_LAYOUT.floorLamp.position} />
              <OliveTree position={HERO_LAYOUT.olive.position} />
              <WallArtPair position={HERO_LAYOUT.art.position} />
            </>
          ) : (
            <MovingBoxes position={[1.4, 0, -2.2]} />
          )}
          {onReady && <ReadySignal onReady={onReady} />}
        </Suspense>

        {hotspots && <HotspotProjector anchors={hotspots.anchors} registry={hotspots.registry} />}
        {/* Not for the still-render rig, which needs a fixed resolution. */}
        {!preserveDrawingBuffer && <AdaptiveResolution max={tier === "high" ? 1.75 : 1} min={tier === "high" ? 1 : 0.8} />}
      </MoodProvider>
    </Canvas>
  );
}

/** Request a frame when rendering resumes after being paused. */
function ResumeOnActive({ active }: { active: boolean }) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    if (active) invalidate();
  }, [active, invalidate]);
  return null;
}

