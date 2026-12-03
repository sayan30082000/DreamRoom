import * as THREE from "three";

/**
 * Geometry for rooms whose back (and front) wall curves out into an oval bay
 * (see `curveDepths` in lib/studio/room). Coordinates are room-centred: x
 * across, z toward the front, the floor at y = 0.
 */

const SEGMENTS = 64;

/**
 * The floor outline in the XZ plane: the width × depth rectangle plus a
 * half-ellipse on each curved end, grown outward by `grow` (wall thickness for
 * the slab and ceiling). Points are (x, z) pairs, in order around the room.
 */
export function outlinePoints(width: number, depth: number, back: number, front: number, grow = 0): [number, number][] {
  const a = width / 2 + grow;
  const hd = depth / 2;
  const points: [number, number][] = [];
  // Back: left to right, along the bay or the straight wall.
  if (back > 0) {
    for (let i = 0; i <= SEGMENTS; i++) {
      const t = Math.PI - (i / SEGMENTS) * Math.PI;
      points.push([a * Math.cos(t), -hd - (back + grow) * Math.sin(t)]);
    }
  } else {
    points.push([-a, -hd - grow], [a, -hd - grow]);
  }
  // Front: right to left.
  if (front > 0) {
    for (let i = 0; i <= SEGMENTS; i++) {
      const t = (i / SEGMENTS) * Math.PI;
      points.push([a * Math.cos(t), hd + (front + grow) * Math.sin(t)]);
    }
  } else {
    points.push([a, hd + grow], [-a, hd + grow]);
  }
  return points;
}

/** A THREE.Shape of the outline, for ShapeGeometry/ExtrudeGeometry (shape y = −z; lay it flat with rotateX(−π/2)). */
function outlineShape(points: [number, number][]) {
  return new THREE.Shape(points.map(([x, z]) => new THREE.Vector2(x, -z)));
}

/**
 * The floor, flat at y = 0. UVs match a width × depth plane (0…1 across the
 * rectangle, running on into the bays), so floor materials tile exactly as
 * they do in a rectangular room.
 */
export function floorGeometry(width: number, depth: number, back: number, front: number) {
  const geometry = new THREE.ShapeGeometry(outlineShape(outlinePoints(width, depth, back, front)));
  const position = geometry.attributes.position as THREE.BufferAttribute;
  const uv = geometry.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, (position.getX(i) + width / 2) / width, (position.getY(i) + depth / 2) / depth);
  }
  uv.needsUpdate = true;
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

/** A slab of the outline grown by `grow`, `thickness` tall, its bottom at y = 0. */
export function slabGeometry(width: number, depth: number, back: number, front: number, grow: number, thickness: number) {
  const geometry = new THREE.ExtrudeGeometry(outlineShape(outlinePoints(width, depth, back, front, grow)), {
    depth: thickness,
    bevelEnabled: false,
    curveSegments: 1,
  });
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

/**
 * A curved wall: a half-elliptical band, `thickness` thick and `height` tall,
 * whose inner face runs along the ellipse with semi-axes `a` (across) and `b`
 * (outward). Built at its straight line (z = 0), bowing toward −z, and drawn
 * facing +z; mirror it (rotate π) for a front wall.
 *
 * Groups: 0 = the inner and outer faces (wall finish), 1 = the top (cap).
 * UVs are in units of `tile` metres along the face, like the straight walls.
 */
export function arcWallGeometry(a: number, b: number, thickness: number, height: number, tile: number) {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const groups: { start: number; count: number; material: number }[] = [];

  const inner = (t: number) => new THREE.Vector2(a * Math.cos(t), -b * Math.sin(t));
  const outer = (t: number) => new THREE.Vector2((a + thickness) * Math.cos(t), -(b + thickness) * Math.sin(t));
  // Outward normal of an ellipse with semi-axes (p, q) at parameter t.
  const normalAt = (t: number, p: number, q: number) => new THREE.Vector2(Math.cos(t) / p, -Math.sin(t) / q).normalize();

  /** A strip of quads following `curve`, from y0 to y1, facing `sign` × the outward normal. */
  function face(curve: (t: number) => THREE.Vector2, p: number, q: number, sign: 1 | -1, y0: number, y1: number) {
    const start = indices.length;
    const base = positions.length / 3;
    let along = 0;
    let previous = curve(0);
    for (let i = 0; i <= SEGMENTS; i++) {
      const t = (i / SEGMENTS) * Math.PI;
      const point = curve(t);
      along += point.distanceTo(previous);
      previous = point;
      const n = normalAt(t, p, q).multiplyScalar(sign);
      for (const y of [y0, y1]) {
        positions.push(point.x, y, point.y);
        normals.push(n.x, 0, n.y);
        uvs.push(along / tile, y / tile);
      }
    }
    for (let i = 0; i < SEGMENTS; i++) {
      const v = base + i * 2;
      // Winding chosen so the face points along its normal.
      if (sign < 0) indices.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
      else indices.push(v, v + 2, v + 1, v + 1, v + 2, v + 3);
    }
    groups.push({ start, count: indices.length - start, material: 0 });
  }

  face(inner, a, b, -1, 0, height);
  face(outer, a + thickness, b + thickness, 1, 0, height);

  // The top of the wall, between the inner and outer curves.
  const start = indices.length;
  const base = positions.length / 3;
  for (let i = 0; i <= SEGMENTS; i++) {
    const t = (i / SEGMENTS) * Math.PI;
    for (const point of [inner(t), outer(t)]) {
      positions.push(point.x, height, point.y);
      normals.push(0, 1, 0);
      uvs.push(point.x / tile, point.y / tile);
    }
  }
  for (let i = 0; i < SEGMENTS; i++) {
    const v = base + i * 2;
    indices.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
  }
  groups.push({ start, count: indices.length - start, material: 1 });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  for (const g of groups) geometry.addGroup(g.start, g.count, g.material);
  return geometry;
}
