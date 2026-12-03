/**
 * Packs the hero's photoreal furniture (sources in assets-src/models/) into
 * single, web-sized GLB files in public/models/hero/:
 *  - Poly Haven models (CC0): glTF + .bin + 1k JPEG textures → one GLB.
 *  - Wayfair's GlamVelvetSofa (CC BY 4.0, via the Khronos glTF sample assets):
 *    its 2k PNG normal/occlusion maps come down to 1k JPEG, and its embedded
 *    "Key Light" is dropped so it can't add a light to the scene.
 * Every texture is re-encoded with sharp (JPEG, at most 1024 px).
 *
 *   node scripts/build-models.mjs
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = path.join(root, "assets-src", "models");
const out = path.join(root, "public", "models", "hero");

const MODELS = [
  { name: "sofa", file: "khronos/GlamVelvetSofa/GlamVelvetSofa.glb" },
  { name: "armchair", file: "polyhaven/modern_arm_chair_01/modern_arm_chair_01_1k.gltf" },
  { name: "coffee-table", file: "polyhaven/coffee_table_round_01/coffee_table_round_01_1k.gltf" },
  { name: "side-table", file: "polyhaven/side_table_01/side_table_01_1k.gltf" },
];

/** Reads a .glb or .gltf into its JSON and a list of binary buffers. */
async function load(file) {
  const bytes = await readFile(file);
  if (file.endsWith(".glb")) {
    const jsonLength = bytes.readUInt32LE(12);
    const json = JSON.parse(bytes.subarray(20, 20 + jsonLength).toString("utf8"));
    const binStart = 20 + jsonLength + 8;
    const binLength = bytes.readUInt32LE(20 + jsonLength);
    return { json, buffers: [bytes.subarray(binStart, binStart + binLength)], dir: path.dirname(file) };
  }
  const json = JSON.parse(bytes.toString("utf8"));
  const dir = path.dirname(file);
  const buffers = await Promise.all(json.buffers.map((buffer) => readFile(path.join(dir, decodeURIComponent(buffer.uri)))));
  return { json, buffers, dir };
}

const viewBytes = (doc, index) => {
  const view = doc.json.bufferViews[index];
  return doc.buffers[view.buffer].subarray(view.byteOffset ?? 0, (view.byteOffset ?? 0) + view.byteLength);
};

/** Smaller JPEG; normal maps get a higher quality so their detail survives. */
async function encode(bytes, isNormal) {
  return sharp(bytes)
    .resize(1024, 1024, { fit: "inside", withoutEnlargement: true })
    .flatten({ background: "#808080" })
    .jpeg({ quality: isNormal ? 90 : 82, mozjpeg: true })
    .toBuffer();
}

async function pack({ name, file }) {
  const doc = await load(path.join(src, file));
  const { json } = doc;

  // Which images are normal maps (by use, not by file name).
  const normalImages = new Set(
    (json.materials ?? []).flatMap((material) => {
      const texture = material.normalTexture?.index;
      return texture === undefined ? [] : [json.textures[texture].source];
    }),
  );

  // One binary chunk: every existing buffer view, then the re-encoded images.
  const chunks = [];
  let offset = 0;
  const append = (bytes) => {
    const start = offset;
    chunks.push(bytes);
    offset += bytes.length;
    const pad = (4 - (offset % 4)) % 4;
    if (pad) {
      chunks.push(Buffer.alloc(pad));
      offset += pad;
    }
    return start;
  };

  const imageViews = new Set((json.images ?? []).map((image) => image.bufferView).filter((view) => view !== undefined));
  const views = (json.bufferViews ?? []).map((view, index) => {
    if (imageViews.has(index)) return null; // replaced below
    const bytes = viewBytes(doc, index);
    const { byteStride, target } = view;
    return {
      buffer: 0,
      byteOffset: append(bytes),
      byteLength: bytes.length,
      ...(byteStride ? { byteStride } : {}),
      ...(target ? { target } : {}),
    };
  });

  let before = 0;
  let after = 0;
  for (const [index, image] of (json.images ?? []).entries()) {
    const original = image.uri ? await readFile(path.join(doc.dir, decodeURIComponent(image.uri))) : viewBytes(doc, image.bufferView);
    const jpeg = await encode(original, normalImages.has(index));
    before += original.length;
    after += jpeg.length;
    const view = { buffer: 0, byteOffset: append(jpeg), byteLength: jpeg.length };
    if (image.bufferView !== undefined) views[image.bufferView] = view;
    else views.push(view);
    json.images[index] = { name: image.name, mimeType: "image/jpeg", bufferView: image.bufferView ?? views.length - 1 };
  }

  json.bufferViews = views;
  json.buffers = [{ byteLength: offset }];

  // Drop embedded lights (the sofa's showroom "Key Light").
  for (const node of json.nodes ?? []) {
    if (node.extensions?.KHR_lights_punctual) delete node.extensions.KHR_lights_punctual;
    if (node.extensions && !Object.keys(node.extensions).length) delete node.extensions;
  }
  if (json.extensions?.KHR_lights_punctual) delete json.extensions.KHR_lights_punctual;
  json.extensionsUsed = (json.extensionsUsed ?? []).filter((ext) => ext !== "KHR_lights_punctual");
  json.extensionsRequired = (json.extensionsRequired ?? []).filter((ext) => ext !== "KHR_lights_punctual");
  if (!json.extensionsRequired.length) delete json.extensionsRequired;

  // GLB: header, JSON chunk (space-padded), BIN chunk (zero-padded).
  let jsonBytes = Buffer.from(JSON.stringify(json), "utf8");
  jsonBytes = Buffer.concat([jsonBytes, Buffer.alloc((4 - (jsonBytes.length % 4)) % 4, 0x20)]);
  const bin = Buffer.concat(chunks);
  const header = Buffer.alloc(12);
  header.write("glTF", 0, "ascii");
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(12 + 8 + jsonBytes.length + 8 + bin.length, 8);
  const chunkHeader = (length, type) => {
    const head = Buffer.alloc(8);
    head.writeUInt32LE(length, 0);
    head.write(type, 4, "ascii");
    return head;
  };
  const glb = Buffer.concat([header, chunkHeader(jsonBytes.length, "JSON"), jsonBytes, chunkHeader(bin.length, "BIN\0"), bin]);
  await writeFile(path.join(out, `${name}.glb`), glb);
  console.log(`${name}.glb  ${(glb.length / 1e6).toFixed(2)} MB  (textures ${(before / 1e6).toFixed(2)} → ${(after / 1e6).toFixed(2)} MB)`);
}

await mkdir(out, { recursive: true });
for (const model of MODELS) await pack(model);
