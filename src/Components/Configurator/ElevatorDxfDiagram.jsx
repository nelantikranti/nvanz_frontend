import { useEffect, useMemo, useState } from "react";
import {
  loadDxf,
  getDxfBounds,
  resolveColor,
  insertMatrix,
} from "../../utils/dxfRender";
import { DRAWING } from "../elevatorCalculation";

import "./ElevatorDxfDiagram.css";

/* =====================================================================
   DIAGRAM REGISTRY

   Two kinds of entries:

   1) RESIZABLE  (has car + shaft + drawing numbers)
      The cabin and shaft are re-drawn live from the breadth / length /
      bracket / gap props, and live dimension lines are shown.

   2) AS-IS      (only a url)
      The DXF is drawn exactly as it is in the file. No stretching,
      nothing hidden. Use this for any new diagram you just want to show.
      Optional: hide: ["MTEXT", "DIMENSION", ...] to hide entity types.

   To add a diagram: put the .dxf in public/cad/ and add an entry here.
   Then use <ElevatorDxfDiagram diagram="yourKey" />
   ===================================================================== */
/* Measured numbers for the traction drawing (/cad/traction.dxf).
   Because these exist, the cabin/shaft of this drawing follow the sliders. */
const TRACTION_DIAGRAM = {
  url: "/cad/traction.dxf",
  car: { left: 6186, right: 7232, bottom: 5634, top: 7241 },
  shaft: { innerLeft: 6031, innerRight: 7387, outerRight: 7454, bottom: 5362, top: 7602 },
  small: 400, // parts smaller than this move as a whole
  drawing: DRAWING,
};

export const DIAGRAMS = {
  default: TRACTION_DIAGRAM, // fallback for unknown keys

  // RESIZABLE: follows the sliders
  traction: TRACTION_DIAGRAM,
  panorama: TRACTION_DIAGRAM, // no panorama DXF yet: reuses the traction drawing

  // AS-IS: drawn exactly like the file (no measured numbers yet).
  // To make one of these follow the sliders, add car / shaft / small / drawing
  // measured from that DXF, like TRACTION_DIAGRAM above.
  mrl: { url: "/cad/mrl-diagram.dxf" },
  hydraulic: { url: "/cad/hydralic-diagram.dxf" }, // spelled as in your file name
  circular: { url: "/cad/circular.dxf" },
};

/* ---------- layout calculation (uses the selected diagram's own numbers) ---------- */
function calculateLayout(d, { shaftWidth, shaftDepth, leftBracket, rightBracket, backGap, frontGap }) {
  const cabinWidth = Math.max(
    d.carWidth +
      (shaftWidth - d.shaftWidth) -
      (leftBracket - d.leftBracket) -
      (rightBracket - d.rightBracket),
    300
  );
  const cabinDepth = Math.max(
    d.carDepth +
      (shaftDepth - d.shaftDepth) -
      (backGap - d.backGap) -
      (frontGap - d.frontGap),
    300
  );
  return { shaftWidth, shaftDepth, leftBracket, rightBracket, backGap, frontGap, cabinWidth, cabinDepth };
}

/* ---------- piecewise-linear mapping ---------- */
function pw(v, from, to) {
  const n = from.length - 1;
  if (v <= from[0]) return v + (to[0] - from[0]);
  if (v >= from[n]) return v + (to[n] - from[n]);
  for (let i = 0; i < n; i++) {
    if (v <= from[i + 1]) {
      const t = (v - from[i]) / (from[i + 1] - from[i]);
      return to[i] + t * (to[i + 1] - to[i]);
    }
  }
  return v;
}

// Where the walls and the cabin sit for the current values
function buildGeometry(cfg, layout) {
  const { car: CAR, shaft: SHAFT, drawing: D } = cfg;

  const gapL = Math.max(CAR.left - SHAFT.innerLeft + (layout.leftBracket - D.leftBracket), 10);
  const gapR = Math.max(SHAFT.innerRight - CAR.right + (layout.rightBracket - D.rightBracket), 10);
  const front = Math.max(CAR.bottom - SHAFT.bottom + (layout.frontGap - D.frontGap), 10);
  const back = Math.max(SHAFT.top - CAR.top + (layout.backGap - D.backGap), 10);

  const carL = SHAFT.innerLeft + gapL;
  const carR = carL + layout.cabinWidth;
  const shaftR = carR + gapR;

  const carB = SHAFT.bottom + front;
  const carT = carB + layout.cabinDepth;
  const shaftT = carT + back;

  const fromX = [SHAFT.innerLeft, CAR.left, CAR.right, SHAFT.innerRight];
  const toX = [SHAFT.innerLeft, carL, carR, shaftR];
  const fromY = [SHAFT.bottom, CAR.bottom, CAR.top, SHAFT.top];
  const toY = [SHAFT.bottom, carB, carT, shaftT];

  return {
    carL, carR, carB, carT, shaftR, shaftT,
    wallOuterR: shaftR + (SHAFT.outerRight - SHAFT.innerRight),
    mapX: (v) => pw(v, fromX, toX),
    mapY: (v) => pw(v, fromY, toY),
  };
}

const isOk = (p) => p && Number.isFinite(p.x) && Number.isFinite(p.y);

function transformEntity(e, g, small) {
  switch (e.type) {
    case "LINE":
    case "LWPOLYLINE":
    case "POLYLINE": {
      const v = (e.vertices || []).filter(isOk);
      if (!v.length) return e;
      const xs = v.map((p) => p.x);
      const ys = v.map((p) => p.y);
      const minX = Math.min(...xs), maxX = Math.max(...xs);
      const minY = Math.min(...ys), maxY = Math.max(...ys);

      if (maxX - minX <= small && maxY - minY <= small) {
        const cx = (minX + maxX) / 2;
        const cy = (minY + maxY) / 2;
        const sx = g.mapX(cx) - cx;
        const sy = g.mapY(cy) - cy;
        return { ...e, vertices: e.vertices.map((p) => ({ ...p, x: p.x + sx, y: p.y + sy })) };
      }
      return {
        ...e,
        vertices: e.vertices.map((p) => ({ ...p, x: g.mapX(p.x), y: g.mapY(p.y) })),
      };
    }
    case "CIRCLE":
    case "ARC":
      if (!isOk(e.center)) return e;
      return { ...e, center: { ...e.center, x: g.mapX(e.center.x), y: g.mapY(e.center.y) } };
    default:
      return e;
  }
}

/* ---------- rendering ---------- */
const cleanMText = (t = "") =>
  t.replace(/\\P/g, " ").replace(/\\[A-Za-z][^;]*;/g, "").replace(/[{}]/g, "");

function Entity({ entity, layers, blocks, inherited = "#ffffff", depth = 0 }) {
  if (!entity) return null;

  const stroke = resolveColor(entity, layers, inherited);
  const common = { stroke, strokeWidth: 1, fill: "none", vectorEffect: "non-scaling-stroke" };

  switch (entity.type) {
    case "LINE": {
      const [a, b] = entity.vertices || [];
      if (!isOk(a) || !isOk(b)) return null;
      return <line {...common} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
    }
    case "LWPOLYLINE":
    case "POLYLINE": {
      const v = (entity.vertices || []).filter(isOk);
      if (v.length < 2) return null;
      const points = v.map((p) => `${p.x},${p.y}`).join(" ");
      return entity.shape ? <polygon {...common} points={points} /> : <polyline {...common} points={points} />;
    }
    case "CIRCLE":
      if (!isOk(entity.center) || !(entity.radius > 0)) return null;
      return <circle {...common} cx={entity.center.x} cy={entity.center.y} r={entity.radius} />;
    case "ARC": {
      if (!isOk(entity.center) || !(entity.radius > 0)) return null;
      const { center: c, radius: r, startAngle: s, endAngle: e } = entity;
      let sweep = (e - s) % (2 * Math.PI);
      if (sweep < 0) sweep += 2 * Math.PI;
      const d = `M ${c.x + r * Math.cos(s)} ${c.y + r * Math.sin(s)} A ${r} ${r} 0 ${
        sweep > Math.PI ? 1 : 0
      } 1 ${c.x + r * Math.cos(e)} ${c.y + r * Math.sin(e)}`;
      return <path {...common} d={d} />;
    }
    case "SOLID": {
      const p = entity.points || [];
      if (p.length < 3 || !p.every(isOk)) return null;
      const order = p.length > 3 ? [0, 1, 3, 2] : [0, 1, 2];
      return <polygon points={order.map((i) => `${p[i].x},${p[i].y}`).join(" ")} fill={stroke} stroke={stroke} />;
    }
    case "TEXT":
    case "MTEXT": {
      const p = entity.startPoint || entity.position;
      const h = entity.textHeight || entity.height || 50;
      if (!isOk(p)) return null;
      return (
        <text transform={`translate(${p.x} ${p.y}) scale(1 -1)`} fontSize={h} fill={stroke}>
          {cleanMText(entity.text)}
        </text>
      );
    }
    case "INSERT": {
      const block = blocks[entity.name];
      if (!block?.entities || depth > 5) return null;
      return (
        <g transform={`matrix(${insertMatrix(entity, block).join(" ")})`}>
          {block.entities.map((child, i) => (
            <Entity key={i} entity={child} layers={layers} blocks={blocks} inherited={stroke} depth={depth + 1} />
          ))}
        </g>
      );
    }
    case "DIMENSION": {
      // A DIMENSION is drawn from its own block (already in world coordinates)
      const block = blocks[entity.block];
      if (!block?.entities || depth > 5) return null;
      return (
        <g>
          {block.entities.map((child, i) => (
            <Entity key={i} entity={child} layers={layers} blocks={blocks} inherited={stroke} depth={depth + 1} />
          ))}
        </g>
      );
    }
    default:
      return null;
  }
}

// Dimension line with the value written on it
function DimLine({ x1, y1, x2, y2, label, fs, color = "#ffffff", vertical = false }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const tick = fs * 0.6;
  const ne = { vectorEffect: "non-scaling-stroke" };
  return (
    <g stroke={color} strokeWidth={1}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} {...ne} />
      {vertical ? (
        <>
          <line x1={x1 - tick} y1={y1} x2={x1 + tick} y2={y1} {...ne} />
          <line x1={x2 - tick} y1={y2} x2={x2 + tick} y2={y2} {...ne} />
        </>
      ) : (
        <>
          <line x1={x1} y1={y1 - tick} x2={x1} y2={y1 + tick} {...ne} />
          <line x1={x2} y1={y2 - tick} x2={x2} y2={y2 + tick} {...ne} />
        </>
      )}
      <text
        stroke="none"
        fill={color}
        fontSize={fs}
        textAnchor="middle"
        transform={
          vertical
            ? `translate(${mx - fs * 0.4} ${my}) scale(1 -1) rotate(-90)`
            : `translate(${mx} ${my + fs * 0.5}) scale(1 -1)`
        }
      >
        {label}
      </text>
    </g>
  );
}

export default function ElevatorDxfDiagram({
  diagram = "default", // key from DIAGRAMS
  breadth,
  length,
  bracketLeft = 160,
  bracketRight = 160,
  backGap = 365,
  frontGap = 120,
}) {
  // Unknown key -> fall back to the default diagram
  const cfg = DIAGRAMS[diagram] || DIAGRAMS.default;

  // Tell the developer when a type points to a diagram key that is not registered
  useEffect(() => {
    if (!DIAGRAMS[diagram]) {
      console.warn(`ElevatorDxfDiagram: unknown diagram "${diagram}", using default.`);
    }
  }, [diagram]);

  // Only diagrams with measured car/shaft numbers get the live resizing.
  // Everything else is drawn exactly as it is in the DXF file.
  const dynamic = Boolean(cfg.car && cfg.shaft && cfg.drawing);

  const [drawing, setDrawing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // (re)load whenever the selected diagram's file changes
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    setDrawing(null);

    const fetchDrawing = async () => {
      try {
        const data = await loadDxf(cfg.url);
        if (!cancelled) setDrawing(data);
      } catch (err) {
        console.error("DXF loading error:", err);
        if (!cancelled) setError(err.message || "Unable to load DXF drawing.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchDrawing();
    return () => {
      cancelled = true;
    };
  }, [cfg.url]);

  const model = useMemo(() => {
    if (!drawing) return null;

    const layers = drawing.tables?.layer?.layers || {};
    const blocks = drawing.blocks || {};

    // Entity types to hide. Resizable diagrams keep the old behaviour
    // (we draw live dimensions instead); as-is diagrams show everything
    // unless the registry entry sets `hide`.
    const hide = cfg.hide || (dynamic ? ["INSERT", "TEXT", "MTEXT", "DIMENSION"] : []);
    const visible = drawing.entities.filter((e) => !hide.includes(e.type));

    /* ---- AS-IS: no transform at all ---- */
    if (!dynamic) {
      const b = getDxfBounds(visible, blocks);
      if (!b) return null;
      return { layers, blocks, items: visible, g: null, layout: null, view: b, fs: 0 };
    }

    /* ---- RESIZABLE (MRL etc.): same as before ---- */
    const W = Number(breadth) > 0 ? Number(breadth) : cfg.drawing.shaftWidth;
    const L = Number(length) > 0 ? Number(length) : cfg.drawing.shaftDepth;

    const layout = calculateLayout(cfg.drawing, {
      shaftWidth: W,
      shaftDepth: L,
      leftBracket: Number(bracketLeft),
      rightBracket: Number(bracketRight),
      backGap: Number(backGap),
      frontGap: Number(frontGap),
    });
    const g = buildGeometry(cfg, layout);

    const items = visible.map((e) => transformEntity(e, g, cfg.small));

    const b = getDxfBounds(items, blocks);
    if (!b) return null;

    const fs = Math.max(b.width, b.height) * 0.02;
    const view = {
      minX: b.minX,
      minY: b.minY,
      maxX: Math.max(b.maxX, g.wallOuterR + 400 + fs * 2),
      maxY: Math.max(b.maxY, g.shaftT + 400 + fs * 2),
    };
    view.width = view.maxX - view.minX;
    view.height = view.maxY - view.minY;

    return { layers, blocks, items, g, layout, view, fs };
  }, [drawing, cfg, dynamic, breadth, length, bracketLeft, bracketRight, backGap, frontGap]);

  if (loading) return <div className="dxf-message">Loading CAD drawing...</div>;
  if (error) return <div className="dxf-message dxf-error">{error}</div>;
  if (!model) return <div className="dxf-message">No supported DXF geometry found.</div>;

  const { view, layers, blocks, items, g, layout, fs } = model;
  const SHAFT = cfg.shaft;
  const pad = Math.max(view.width, view.height) * 0.05;
  const GOLD = "#E9A60F";

  return (
    <div className="dxf-container">
      <h2 className="dxf-heading text-[#E9A60F]">ELEVATOR CAD CONFIGURATION</h2>

      <div className="dxf-canvas">
        <svg
          viewBox={`${view.minX - pad} ${-view.maxY - pad} ${view.width + pad * 2} ${view.height + pad * 2}`}
          preserveAspectRatio="xMidYMid meet"
          className="dxf-svg"
        >
          <g transform="scale(1,-1)">
            {items.map((entity, i) => (
              <Entity key={i} entity={entity} layers={layers} blocks={blocks} />
            ))}

            {/* Live dimensions (resizable diagrams only) */}
            {dynamic && (
              <>
                <DimLine
                  x1={g.carL} y1={g.shaftT + 150} x2={g.carR} y2={g.shaftT + 150}
                  label={`CABIN WIDTH ${Math.round(layout.cabinWidth)}`} fs={fs} color={GOLD}
                />
                <DimLine
                  x1={SHAFT.innerLeft} y1={g.shaftT + 400} x2={g.shaftR} y2={g.shaftT + 400}
                  label={`SHAFT WIDTH ${Math.round(g.shaftR - SHAFT.innerLeft)}`} fs={fs}
                />
                <DimLine
                  x1={g.wallOuterR + 150} y1={g.carB} x2={g.wallOuterR + 150} y2={g.carT}
                  label={`CABIN DEPTH ${Math.round(layout.cabinDepth)}`} fs={fs} color={GOLD} vertical
                />
                <DimLine
                  x1={g.wallOuterR + 400} y1={SHAFT.bottom} x2={g.wallOuterR + 400} y2={g.shaftT}
                  label={`SHAFT DEPTH ${Math.round(g.shaftT - SHAFT.bottom)}`} fs={fs} vertical
                />
              </>
            )}
          </g>
        </svg>
      </div>

      {/* {!dynamic && (
        <p className="mt-[10px] text-center font-inter text-[12px] text-[#A79F90]">
          This drawing is shown as designed. The size sliders do not change it.
        </p>
      )} */}

      {dynamic && (
        <div className="dxf-info text-white">
          <div><span>Shaft Width</span><strong>{Math.round(g.shaftR - SHAFT.innerLeft)} mm</strong></div>
          <div><span>Shaft Depth</span><strong>{Math.round(g.shaftT - SHAFT.bottom)} mm</strong></div>
          <div><span>Cabin Width</span><strong>{Math.round(layout.cabinWidth)} mm</strong></div>
          <div><span>Cabin Depth</span><strong>{Math.round(layout.cabinDepth)} mm</strong></div>
          <div><span>Left to Cabin</span><strong>{bracketLeft} mm</strong></div>
          <div><span>Right to Cabin</span><strong>{bracketRight} mm</strong></div>
          <div><span>Back to Cabin</span><strong>{backGap} mm</strong></div>
          <div><span>Front to Cabin</span><strong>{frontGap} mm</strong></div>
        </div>
      )}
    </div>
  );
}