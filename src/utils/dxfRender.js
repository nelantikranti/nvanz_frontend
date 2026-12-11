import DxfParser from "dxf-parser";

export async function loadDxf(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`DXF loading failed: ${res.status}`);

  const text = await res.text();
  if (text.trimStart().startsWith("<")) {
    throw new Error("DXF path is wrong (server returned HTML).");
  }

  const drawing = new DxfParser().parseSync(text);
  if (!drawing || !Array.isArray(drawing.entities)) {
    throw new Error("Invalid or empty DXF drawing");
  }
  return drawing;
}

/* ---------- colors ---------- */
const toHex = (n) => "#" + (n & 0xffffff).toString(16).padStart(6, "0");

export function resolveColor(entity, layers = {}, inherited = "#ffffff") {
  if (entity.colorIndex === 0) return inherited; // BYBLOCK
  const byLayer = entity.colorIndex === 256 || entity.color === undefined;
  if (!byLayer) return toHex(entity.color);
  if (entity.layer === "0") return inherited;
  const layerColor = layers[entity.layer]?.color;
  return layerColor !== undefined ? toHex(layerColor) : inherited;
}

/* ---------- matrices: [a,b,c,d,e,f] same as SVG matrix() ---------- */
export const mul = (m, n) => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];

export function insertMatrix(e, block) {
  const r = ((e.rotation || 0) * Math.PI) / 180;
  const sx = e.xScale ?? 1;
  const sy = e.yScale ?? 1;
  const p = e.position || { x: 0, y: 0 };
  const b = block?.position || { x: 0, y: 0 };
  const m = [
    Math.cos(r) * sx,
    Math.sin(r) * sx,
    -Math.sin(r) * sy,
    Math.cos(r) * sy,
    p.x,
    p.y,
  ];
  return mul(m, [1, 0, 0, 1, -b.x, -b.y]);
}

/* ---------- bounds (LINE vertices, INSERT, DIMENSION blocks) ---------- */
function collect(entities, blocks, m, out, pred, depth = 0) {
  const add = (x, y) => {
    if (Number.isFinite(x) && Number.isFinite(y)) {
      out.push([m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]);
    }
  };

  for (const e of entities) {
    if (pred && !pred(e)) continue;

    switch (e.type) {
      case "LINE":
      case "LWPOLYLINE":
      case "POLYLINE":
        e.vertices?.forEach((v) => add(v.x, v.y));
        break;

      case "CIRCLE":
      case "ARC":
        if (e.center && Number.isFinite(e.radius)) {
          add(e.center.x - e.radius, e.center.y - e.radius);
          add(e.center.x + e.radius, e.center.y + e.radius);
        }
        break;

      case "INSERT": {
        const block = blocks[e.name];
        if (block?.entities && depth < 5) {
          collect(block.entities, blocks, mul(m, insertMatrix(e, block)), out, null, depth + 1);
        }
        break;
      }

      case "DIMENSION": {
        const block = blocks[e.block];
        if (block?.entities && depth < 5) {
          collect(block.entities, blocks, m, out, null, depth + 1);
        }
        break;
      }

      default:
        break;
    }
  }
}

export function getDxfBounds(entities = [], blocks = {}, pred = null) {
  const pts = [];
  collect(entities, blocks, [1, 0, 0, 1, 0, 0], pts, pred);
  if (!pts.length) return null;

  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  return {
    minX,
    minY,
    maxX,
    maxY,
    width: Math.max(maxX - minX, 1),
    height: Math.max(maxY - minY, 1),
  };
}

/* map base rect -> target rect (non-uniform scale) */
export function fitMatrix(base, t) {
  const sx = t.width / base.width;
  const sy = t.height / base.height;
  return [sx, 0, 0, sy, t.x - base.minX * sx, t.y - base.minY * sy];
}