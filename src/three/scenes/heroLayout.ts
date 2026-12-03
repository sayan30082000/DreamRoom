/**
 * Where furniture sits in the hero living room. Shared by the homepage hero
 * (HeroScene) and the How it works scroll story (ScrollRoomScene). A module of
 * its own so the scroll story doesn't import the hero scene and, with it, the
 * hero's photoreal model downloads.
 */
type V3 = [number, number, number];

/** Where furniture sits in the hero room (metres, floor-level origins). */
export const HERO_LAYOUT: Record<string, { position: V3; rotationY?: number }> = {
  sofa: { position: [0.35, 0, -2.3] },
  coffeeTable: { position: [0.35, 0, -0.95] },
  rug: { position: [0.35, 0, -1.05] },
  chair: { position: [2.2, 0, -0.5], rotationY: -1.86 },
  sideTable: { position: [1.86, 0, -2.42] },
  floorLamp: { position: [-1.18, 0, -2.42] },
  olive: { position: [-2.95, 0, -2.3] },
  art: { position: [0.35, 1.62, -2.8] },
};
