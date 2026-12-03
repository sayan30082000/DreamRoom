"use client";

import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";

/** One piece hung in the gallery. */
export interface GalleryPiece {
  id: string;
  name: string;
  /** Small second line on the wall label (category · price). */
  detail: string;
  image: string;
}

/** What the page's buttons can ask of the gallery. */
export interface GalleryHandle {
  step: (direction: 1 | -1) => void;
  focus: (index: number | null) => void;
}

interface GallerySceneProps {
  pieces: GalleryPiece[];
  handle: MutableRefObject<GalleryHandle | null>;
  /** The piece straight ahead changed. */
  onPast: (index: number) => void;
  /** The pointer is over a piece (or none); `open` when it is the one being looked at, so a click opens it. */
  onHover: (index: number | null, open: boolean) => void;
  onFocus: (index: number | null) => void;
  /** The piece already being looked at was clicked again: open it. */
  onOpen: (index: number) => void;
  /** Off screen: stop drawing. */
  paused: boolean;
  /** Prefers reduced motion: no slow walk on its own. */
  still: boolean;
}

/* The room: a ring-shaped corridor. The whole collection hangs along the
   outer wall, which sweeps away ahead as you walk, and the whole collection
   again (in a different order) along the curved inner wall, so pieces pass
   on both sides. Each piece stands in its own arch of light. */
const R = 16; // outer wall radius
const CORE = 10; // inner wall radius: big enough for the whole collection at full size
const H = 6.6; // wall height
const EYE = 2.25; // camera height while walking
const STAND = 13; // the visitor's path, midway between the walls
const LOOK = 0.2; // the visitor looks down the corridor at its middle line, this far ahead (radians)
const HANG = 2.3; // centre height of each piece
const SIDE = 2.3; // longest side of every piece, on both walls, metres
const FOCUS_DISTANCE = 3.8; // how far from a piece you stand to look closer
const WALK_SPEED = 0.04; // rad/s, a slow stroll
const BG = "#f2f2f0";

/* ───────────── Painted textures (canvas, generated once) ───────────── */

function canvasTexture(width: number, height: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext("2d")!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** The wall: a soft pale grey, a touch deeper toward the floor, so the arches of light stand out. */
function wallTexture() {
  return canvasTexture(4, 256, (ctx) => {
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#e6e5e1");
    g.addColorStop(0.45, "#ebeae6");
    g.addColorStop(0.9, "#e4e3de");
    g.addColorStop(1, "#d9d8d3");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 4, 256);
  });
}

/** An arch of white light (round top, straight sides, soft edges) washing the wall behind a piece. */
function archTexture() {
  return canvasTexture(256, 512, (ctx) => {
    const left = 46;
    const right = 210;
    const r = (right - left) / 2;
    ctx.filter = "blur(20px)";
    ctx.fillStyle = "rgba(255,255,255,1)";
    ctx.beginPath();
    ctx.moveTo(left, 600);
    ctx.lineTo(left, 44 + r);
    ctx.arc(left + r, 44 + r, r, Math.PI, 0);
    ctx.lineTo(right, 600);
    ctx.closePath();
    ctx.fill();
  });
}

/** Floor and ceiling of the ring: shaded along the middle of the corridor, lit where they meet the walls. */
function ringTexture(stops: [number, string][]) {
  return canvasTexture(1024, 1024, (ctx) => {
    const g = ctx.createRadialGradient(512, 512, 0, 512, 512, 512);
    for (const [at, color] of stops) g.addColorStop(at, color);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 1024);
  });
}

/** A soft shadow under a hung piece. */
function shadowTexture() {
  return canvasTexture(128, 128, (ctx) => {
    const g = ctx.createRadialGradient(64, 64, 24, 64, 64, 64);
    g.addColorStop(0, "rgba(40,40,36,0.28)");
    g.addColorStop(1, "rgba(40,40,36,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  });
}

function cssFont(variable: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value ? `${value}, ${fallback}` : fallback;
}

/** The small card on the wall under each piece: its name and a line of detail, like a museum label. */
function labelTexture(name: string, detail: string) {
  const display = cssFont("--font-instrument-serif", "Georgia, serif");
  const mono = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  return canvasTexture(512, 240, (ctx) => {
    ctx.fillStyle = "#fbfbf9";
    ctx.fillRect(0, 0, 512, 240);
    ctx.fillStyle = "#1a1a18";
    ctx.font = `400 62px ${display}`;
    ctx.fillText(name, 30, 96, 452);
    ctx.fillStyle = "#6b6b67";
    ctx.font = `400 26px ${mono}`;
    ctx.fillText(detail.toUpperCase(), 32, 160, 452);
    ctx.fillStyle = "#a3a39e";
    ctx.fillText("DREAMROOM", 32, 204, 452);
  });
}

/* ───────────── Layout ───────────── */

/** One place on a wall where a piece hangs. */
interface Slot {
  piece: number;
  angle: number;
  inner: boolean;
}

/** Every piece on the outer wall (slot i is piece i), then every piece again on the inner wall, half a turn round and between the outer ones. */
function hang(n: number): Slot[] {
  const step = (Math.PI * 2) / n;
  const slots: Slot[] = Array.from({ length: n }, (_, i) => ({ piece: i, angle: i * step, inner: false }));
  const shift = Math.floor(n / 2);
  for (let i = 0; i < n; i++) slots.push({ piece: (i + shift) % n, angle: (i + 0.5) * step, inner: true });
  return slots;
}

/* ───────────── Camera path ───────────── */

/** Where the visitor stands and looks while walking, for walk angle `phi`: straight down the curving corridor, so both walls show alike. */
function walkPose(phi: number, position: THREE.Vector3, target: THREE.Vector3) {
  position.set(Math.sin(phi) * STAND, EYE, Math.cos(phi) * STAND);
  target.set(Math.sin(phi + LOOK) * STAND, HANG - 0.15, Math.cos(phi + LOOK) * STAND);
}

/** How far round (radians) from the visitor the line of sight meets the outer wall: that piece is the one "straight ahead". */
const AHEAD = (() => {
  // Visitor at angle 0, looking at the corridor's middle line LOOK ahead; where does that ray reach radius R?
  const px = 0;
  const pz = STAND;
  const dx = Math.sin(LOOK) * STAND - px;
  const dz = Math.cos(LOOK) * STAND - pz;
  const a = dx * dx + dz * dz;
  const b = 2 * (px * dx + pz * dz);
  const c = px * px + pz * pz - R * R;
  const s = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
  return Math.atan2(px + dx * s, pz + dz * s);
})();

/** Where to stand and look to see one slot up close. */
function focusPose(slot: Slot, position: THREE.Vector3, target: THREE.Vector3) {
  const a = slot.angle;
  const wall = slot.inner ? CORE : R;
  const stand = slot.inner ? CORE + FOCUS_DISTANCE : R - FOCUS_DISTANCE;
  // Look a little below the piece so it sits high in the frame, clear of the caption.
  target.set(Math.sin(a) * wall, HANG - 0.5, Math.cos(a) * wall);
  position.set(Math.sin(a) * stand, HANG - 0.05, Math.cos(a) * stand);
}

/** The walk angle that puts outer piece `index` straight ahead. */
const angleFacing = (index: number, step: number) => index * step - AHEAD;
/** The piece straight ahead at walk angle `phi` (not wrapped). */
const aheadOf = (phi: number, step: number) => Math.round((phi + AHEAD) / step);
/** `angle` moved by whole turns to sit nearest `near`. */
const nearest = (angle: number, near: number) => angle + Math.round((near - angle) / (Math.PI * 2)) * Math.PI * 2;

const ease = (t: number) => t * t * (3 - 2 * t);
const wrap = (i: number, n: number) => ((i % n) + n) % n;

/* ───────────── Scene ───────────── */

interface Shared {
  arch: THREE.Texture;
  shadow: THREE.Texture;
  wall: THREE.Texture;
}

/** A curved strip of wall (part of a cylinder) from the floor up, for an arch of light that hugs the wall. */
function WallArch({ angle, radius, width, height, inner, texture }: { angle: number; radius: number; width: number; height: number; inner: boolean; texture: THREE.Texture }) {
  const span = width / radius;
  return (
    <mesh position={[0, height / 2, 0]}>
      <cylinderGeometry args={[radius, radius, height, 24, 1, true, angle - span / 2, span]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} side={inner ? THREE.FrontSide : THREE.BackSide} />
    </mesh>
  );
}

function Piece({
  slot,
  slotIndex,
  piece,
  shared,
  onOver,
  onOut,
  onPick,
}: {
  slot: Slot;
  slotIndex: number;
  piece: GalleryPiece;
  shared: Shared;
  onOver: (slot: number) => void;
  onOut: (slot: number) => void;
  onPick: (slot: number, event: ThreeEvent<MouseEvent>) => void;
}) {
  const [art, setArt] = useState<{ texture: THREE.Texture; aspect: number } | null>(null);
  const fade = useRef<THREE.MeshBasicMaterial>(null);
  // Painted once the page fonts are ready, so the label uses the site's typefaces.
  const [label, setLabel] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    let texture: THREE.Texture | null = null;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      texture = labelTexture(piece.name, piece.detail);
      texture.anisotropy = 4;
      setLabel(texture);
    });
    return () => {
      cancelled = true;
      texture?.dispose();
    };
  }, [piece.name, piece.detail]);

  useEffect(() => {
    let cancelled = false;
    let loaded: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    loader.load(piece.image, (texture) => {
      loaded = texture;
      if (cancelled) return texture.dispose();
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      const image = texture.image as { width: number; height: number };
      setArt({ texture, aspect: image.width / image.height || 1 });
    });
    return () => {
      cancelled = true;
      loaded?.dispose();
    };
  }, [piece.image]);

  // The photo fades in once it has loaded.
  useFrame((_, dt) => {
    if (fade.current && fade.current.opacity < 1) fade.current.opacity = Math.min(1, fade.current.opacity + dt * 1.4);
  });

  const aspect = art?.aspect ?? 1.25;
  const w = aspect >= 1 ? SIDE : SIDE * aspect;
  const h = aspect >= 1 ? SIDE / aspect : SIDE;
  const { angle, inner } = slot;
  // A flat piece on the concave outer wall must stand off far enough for its edges to clear the curve.
  const off = inner ? 0.05 : (w * w) / (8 * R) + 0.05;
  const radius = inner ? CORE + off : R - off;
  const archHeight = HANG + h / 2 + 1.5;

  return (
    <>
      <WallArch angle={angle} radius={inner ? CORE + 0.015 : R - 0.015} width={w + (inner ? 0.4 : 1.5)} height={archHeight} inner={inner} texture={shared.arch} />
      <group position={[Math.sin(angle) * radius, 0, Math.cos(angle) * radius]} rotation={[0, inner ? angle : angle + Math.PI, 0]}>
        <mesh position={[0.05, HANG - 0.12, -0.02]}>
          <planeGeometry args={[w + 0.55, h + 0.6]} />
          <meshBasicMaterial map={shared.shadow} transparent depthWrite={false} />
        </mesh>
        <mesh
          position={[0, HANG, 0]}
          onPointerOver={(event) => {
            event.stopPropagation();
            onOver(slotIndex);
          }}
          onPointerOut={() => onOut(slotIndex)}
          onClick={(event) => onPick(slotIndex, event)}
        >
          <planeGeometry args={[w, h]} />
          {art ? (
            <meshBasicMaterial key="art" ref={fade} map={art.texture} color="#ffffff" transparent opacity={0} />
          ) : (
            <meshBasicMaterial key="wait" color="#dcdbd6" />
          )}
        </mesh>
        {/* Wall label, below the piece's left corner. */}
        <mesh position={[-w / 2 + 0.36, HANG - h / 2 - 0.38, 0]}>
          <planeGeometry args={[0.72, 0.3375]} />
          {label ? <meshBasicMaterial key="label" map={label} color="#ffffff" /> : <meshBasicMaterial key="wait" color="#fbfbf9" />}
        </mesh>
      </group>
    </>
  );
}

function Gallery({ pieces, handle, onPast, onHover, onFocus, onOpen, still }: Omit<GallerySceneProps, "paused">) {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera;
  const gl = useThree((state) => state.gl);
  const size = useThree((state) => state.size);
  const n = pieces.length;
  const step = (Math.PI * 2) / n;
  const slots = useMemo(() => hang(n), [n]);

  const shared = useMemo<Shared>(() => ({ arch: archTexture(), shadow: shadowTexture(), wall: wallTexture() }), []);
  const room = useMemo(() => {
    const inner = CORE / R; // where the ring starts, as a share of the outer radius
    const across = (t: number) => inner + (1 - inner) * t;
    return {
      floor: ringTexture([
        [inner, "#eeeeeb"],
        [across(0.14), "#dad9d5"],
        [across(0.5), "#c9c8c4"],
        [across(0.84), "#dcdbd7"],
        [1, "#f1f1ee"],
      ]),
      ceiling: ringTexture([
        [inner, "#f1f1ee"],
        [across(0.5), "#fbfbfa"],
        [1, "#eeeeeb"],
      ]),
    };
  }, []);
  useEffect(
    () => () => {
      Object.values(shared).forEach((t) => t.dispose());
      Object.values(room).forEach((t) => t.dispose());
    },
    [shared, room],
  );

  // Portrait screens see less of the room across, so widen the lens.
  useEffect(() => {
    camera.fov = size.width / size.height < 1 ? 74 : 60;
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  /* Walking state, kept out of React: angle, where it's heading, the slot looked at, focus blend. */
  const walk = useRef({ phi: angleFacing(0, step), target: angleFacing(0, step), focus: null as number | null, blend: 0, hovered: null as number | null, dragging: false, past: -1 });
  const pose = useMemo(
    () => ({ walkPos: new THREE.Vector3(), walkLook: new THREE.Vector3(), focusPos: new THREE.Vector3(), focusLook: new THREE.Vector3(), look: new THREE.Vector3() }),
    [],
  );

  // Looking at a slot: also turn the walk to face it, by the shortest way round, so stepping back lands beside it.
  const focusSlot = useMemo(
    () => (slotIndex: number | null) => {
      const w = walk.current;
      w.focus = slotIndex;
      if (slotIndex !== null) {
        const slot = slots[slotIndex];
        // Inner pieces pass close on the left, a little ahead of where you stand.
        w.target = nearest(slot.inner ? slot.angle - LOOK * 0.6 : slot.angle - AHEAD, w.phi);
      }
      onFocus(slotIndex === null ? null : slots[slotIndex].piece);
      // Still pointing at the piece just clicked: a second click now opens it.
      if (w.hovered !== null) onHover(slots[w.hovered].piece, w.hovered === slotIndex);
    },
    [slots, onFocus, onHover],
  );

  // The page's buttons drive the walk through this handle.
  useEffect(() => {
    handle.current = {
      step: (direction) => {
        const w = walk.current;
        if (w.focus !== null) {
          // Looking closely: move to the next piece along the outer wall.
          focusSlot(wrap(slots[w.focus].piece + direction, n));
          return;
        }
        w.target = angleFacing(aheadOf(w.target, step) + direction, step);
      },
      focus: (index) => focusSlot(index),
    };
    return () => {
      handle.current = null;
    };
  }, [handle, n, step, slots, focusSlot]);

  // Drag (mouse or a sideways swipe) to walk round; a sideways trackpad scroll walks too.
  useEffect(() => {
    const el = gl.domElement;
    let last: number | null = null;
    let moved = 0;
    const down = (event: PointerEvent) => {
      last = event.clientX;
      moved = 0;
    };
    const move = (event: PointerEvent) => {
      if (last === null) return;
      const dx = event.clientX - last;
      last = event.clientX;
      moved += Math.abs(dx);
      if (moved < 6) return;
      const w = walk.current;
      w.dragging = true;
      if (w.focus !== null) return;
      w.target -= dx * 0.0036;
      el.style.cursor = "grabbing";
    };
    const up = () => {
      last = null;
      el.style.cursor = "";
      // Let the click that ends a drag see `dragging`, then clear it.
      window.setTimeout(() => (walk.current.dragging = false), 0);
    };
    const wheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || walk.current.focus !== null) return;
      event.preventDefault();
      walk.current.target += event.deltaX * 0.002;
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      el.removeEventListener("wheel", wheel);
    };
  }, [gl]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const w = walk.current;
    // A slow stroll on its own, unless the visitor is looking at something.
    if (!still && w.focus === null && w.hovered === null && !w.dragging) w.target += WALK_SPEED * dt;
    w.phi += (w.target - w.phi) * (1 - Math.exp(-dt * 2.2));
    w.blend += ((w.focus !== null ? 1 : 0) - w.blend) * (1 - Math.exp(-dt * 2.4));

    walkPose(w.phi, pose.walkPos, pose.walkLook);
    if (w.focus !== null) focusPose(slots[w.focus], pose.focusPos, pose.focusLook);
    const t = ease(Math.min(1, Math.max(0, w.blend)));
    camera.position.lerpVectors(pose.walkPos, pose.focusPos, t);
    pose.look.lerpVectors(pose.walkLook, pose.focusLook, t);
    camera.lookAt(pose.look);

    const past = wrap(aheadOf(w.phi, step), n);
    if (past !== w.past) {
      w.past = past;
      onPast(past);
    }
  });

  const over = (slotIndex: number) => {
    walk.current.hovered = slotIndex;
    gl.domElement.style.cursor = "pointer";
    onHover(slots[slotIndex].piece, walk.current.focus === slotIndex);
  };
  const out = (slotIndex: number) => {
    if (walk.current.hovered !== slotIndex) return;
    walk.current.hovered = null;
    gl.domElement.style.cursor = "";
    onHover(null, false);
  };
  const pick = (slotIndex: number, event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (walk.current.dragging) return;
    if (walk.current.focus === slotIndex) onOpen(slots[slotIndex].piece);
    else focusSlot(slotIndex);
  };

  // The room itself catches the pointer, so pieces hidden behind a wall can't be hovered or clicked through it,
  // and clicking the room steps back from a close look.
  const block = {
    onPointerOver: (event: ThreeEvent<PointerEvent>) => event.stopPropagation(),
    onClick: (event: ThreeEvent<MouseEvent>) => {
      event.stopPropagation();
      if (!walk.current.dragging && walk.current.focus !== null) focusSlot(null);
    },
  };

  return (
    <group>
      <group {...block}>
        <mesh position={[0, H / 2, 0]}>
          <cylinderGeometry args={[R, R, H, 180, 1, true]} />
          <meshBasicMaterial map={shared.wall} side={THREE.BackSide} />
        </mesh>
        <mesh position={[0, H / 2, 0]}>
          <cylinderGeometry args={[CORE, CORE, H, 128, 1, true]} />
          <meshBasicMaterial map={shared.wall} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[CORE, R, 180, 1]} />
          <meshBasicMaterial map={room.floor} />
        </mesh>
        <mesh position={[0, H, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[CORE, R, 180, 1]} />
          <meshBasicMaterial map={room.ceiling} />
        </mesh>
      </group>
      {slots.map((slot, index) => (
        <Piece
          key={`${slot.inner ? "in" : "out"}-${index}`}
          slot={slot}
          slotIndex={index}
          piece={pieces[slot.piece]}
          shared={shared}
          onOver={over}
          onOut={out}
          onPick={pick}
        />
      ))}
    </group>
  );
}

/**
 * A round white gallery you walk through: the collection hangs on both
 * walls of a ring-shaped corridor, each piece in its own arch of light. The
 * visitor strolls slowly past, drags to walk, clicks a piece to step up
 * close and clicks it again to open it. Lit by painted textures only (no
 * real lights, no tone mapping), so it stays bright and light on phones.
 */
export default function GalleryScene({ paused, ...props }: GallerySceneProps) {
  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      frameloop={paused ? "never" : "always"}
      camera={{ fov: 60, near: 0.1, far: 80, position: [0, EYE, STAND] }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
      onPointerMissed={() => props.handle.current?.focus(null)}
      aria-hidden
    >
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 20, 58]} />
      <Gallery {...props} />
    </Canvas>
  );
}
