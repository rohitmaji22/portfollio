import { CanvasTexture, SRGBColorSpace } from "three";
import type { SphereSpec } from "./tech";

const cache = new Map<string, CanvasTexture>();
const FONT = "'Archivo Variable', Arial, sans-serif";

/**
 * Draws an equirectangular texture with the logo and name on the front and back of the sphere.
 * 256x128 keeps GPU memory and texture upload time low across all spheres.
 */
export function skillTexture({ key, skill, color }: SphereSpec): CanvasTexture {
  const cached = cache.get(key);
  if (cached) return cached;

  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Long names go on two lines
  const caption = skill.name !== "C";
  const lines = skill.name.length > 9 ? skill.name.split(" ") : [skill.name];
  const widest = 61;
  let size = skill.icon ? 14 : skill.name.length <= 4 ? 26 : 17;
  ctx.font = `800 ${size}px ${FONT}`;
  const measured = Math.max(...lines.map((l) => ctx.measureText(l).width));
  if (measured > widest) size = Math.floor((size * widest) / measured);
  ctx.font = `800 ${size}px ${FONT}`;

  // u = 0.25 faces +Z on three's SphereGeometry, u = 0.75 faces -Z
  for (const cx of [64, 192]) {
    const textY = skill.icon ? 83 : 64;
    if (caption) lines.forEach((line, i) => ctx.fillText(line, cx, textY + (i - (lines.length - 1) / 2) * size * 1.1));
    if (!skill.icon) continue;
    ctx.save();
    const icon = caption ? 34 : 48;
    ctx.translate(cx - icon / 2, caption ? 33 : 64 - icon / 2);
    ctx.scale(icon / 24, icon / 24);
    ctx.fill(new Path2D(skill.icon.path));
    ctx.restore();
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  cache.set(key, texture);
  return texture;
}
