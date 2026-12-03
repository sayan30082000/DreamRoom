/**
 * Downloads the sources of the hero's photoreal furniture into
 * assets-src/models/ (not committed); scripts/build-models.mjs then packs them
 * into public/models/hero/.
 *  - Poly Haven (CC0): modern_arm_chair_01, coffee_table_round_01, side_table_01 (1k glTF).
 *  - Khronos glTF sample assets: GlamVelvetSofa, © 2021 Wayfair, LLC, CC BY 4.0.
 *
 *   node scripts/fetch-models.mjs && node scripts/build-models.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const out = path.resolve(path.dirname(path.dirname(fileURLToPath(import.meta.url))), "assets-src", "models");
const get = async (url) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + " " + r.status);
  return Buffer.from(await r.arrayBuffer());
};
const save = (file, buf) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, buf);
  console.log("  ", path.relative(out, file), (buf.length / 1e6).toFixed(2) + " MB");
};
for (const id of ["modern_arm_chair_01", "coffee_table_round_01", "side_table_01"]) {
  console.log(id);
  const files = await (await fetch(`https://api.polyhaven.com/files/${id}`)).json();
  const g = files.gltf["1k"].gltf;
  const dir = path.join(out, "polyhaven", id);
  save(path.join(dir, path.basename(new URL(g.url).pathname)), await get(g.url));
  for (const [rel, inc] of Object.entries(g.include ?? {})) save(path.join(dir, rel), await get(inc.url));
}
console.log("GlamVelvetSofa");
const base = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/GlamVelvetSofa";
save(path.join(out, "khronos", "GlamVelvetSofa", "GlamVelvetSofa.glb"), await get(`${base}/glTF-Binary/GlamVelvetSofa.glb`));
save(path.join(out, "khronos", "GlamVelvetSofa", "LICENSE.md"), await get(`${base}/LICENSE.md`));
save(path.join(out, "khronos", "GlamVelvetSofa", "README.md"), await get(`${base}/README.md`));
