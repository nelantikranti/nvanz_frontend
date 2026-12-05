import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, Lightformer, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

// ---------- cabin dimensions (meters) ----------
const W = 2, D = 2.2, H = 2.4, T = 0.06;

// ---------- vertical column layout ----------
const COLS = [0.3, 0.4, 0.3];   // width of column 1, 2, 3 as a fraction of the wall (middle one is wider)
const GAP = 0.02;
const BACK_LEN = W - 2 * T;     // back wall sits between the two side walls

// Numbering reads left → right as you stand inside the cabin facing each wall:
// A1 (door side) → A3 (back),  B1 (left) → B3 (right),  C1 (back) → C3 (door side)
function columnLayout(row, n) {
  const L = row === "B" ? BACK_LEN : D;
  const i = n - 1;
  const start = COLS.slice(0, i).reduce((a, b) => a + b, 0) * L;
  const w = COLS[i] * L;
  const mid = start + w / 2;
  const size = w - GAP;
  if (row === "A") return { position: [-W / 2 + T / 2, H / 2, L / 2 - mid], size: [T, H, size] };
  if (row === "B") return { position: [-L / 2 + mid, H / 2, -D / 2 + T / 2], size: [size, H, T] };
  return { position: [W / 2 - T / 2, H / 2, -L / 2 + mid], size: [T, H, size] };
}


// ---------- material lookup tables ----------
const FINISH = {
  Matte: { roughness: 0.85, metalness: 0 },
  Glossy: { roughness: 0.15, metalness: 0.1 },
  Metallic: { roughness: 0.3, metalness: 0.9 },
  Rustic: { roughness: 1, metalness: 0.05 },
};
const WOOD = { Oak: "#b08850", Walnut: "#5a3a24", Ash: "#cdbb99", Teak: "#8a5a2b" };
const FROST = { Frosted: 0.5, Reeded: 0.3, Etched: 0.6, Gradient: 0.4 };

// ---------- procedural bump textures (no image files needed) ----------
const bumpCache = {};
function getBump(surface) {
  if (bumpCache[surface]) return bumpCache[surface];
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#808080";
  g.fillRect(0, 0, 256, 256);
  if (surface === "Brushed") {
    for (let i = 0; i < 900; i++) {
      const v = Math.random() > 0.5 ? 255 : 0;
      g.fillStyle = `rgba(${v},${v},${v},0.2)`;
      g.fillRect(0, Math.random() * 256, 256, 1);
    }
  } else if (surface === "Linear") {
    g.fillStyle = "#202020";
    for (let x = 0; x < 256; x += 16) g.fillRect(x, 0, 3, 256);
  } else if (surface === "Stone") {
    for (let i = 0; i < 2500; i++) {
      const v = Math.floor(Math.random() * 255);
      g.fillStyle = `rgba(${v},${v},${v},0.5)`;
      g.beginPath();
      g.arc(Math.random() * 256, Math.random() * 256, Math.random() * 3, 0, 7);
      g.fill();
    }
  } else {
    g.strokeStyle = "rgba(0,0,0,0.5)"; // Fabric
    for (let i = 0; i < 256; i += 4) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  bumpCache[surface] = t;
  return t;
}

// ---------- one material for every panel type ----------
function PanelMaterial({ cfg, selected }) {
  const f = FINISH[cfg.finish] || FINISH.Matte;
  const glow = {
    emissive: selected ? "#E9A60F" : "#000000",
    emissiveIntensity: selected ? 0.25 : 0,
  };

  if (cfg.type === "Wood glass")
    return (
      <meshPhysicalMaterial
        key="wg" color={WOOD[cfg.surface] || "#b08850"}
        transmission={0.9} thickness={0.1} roughness={0.08} ior={1.45} {...glow}
      />
    );

  if (cfg.type === "Blur glass")
    return (
      <meshPhysicalMaterial
        key="bg" color="#ffffff" transmission={1} thickness={0.2}
        roughness={FROST[cfg.surface] ?? 0.5} {...glow}
      />
    );

  const bump = cfg.type === "Texture" ? getBump(cfg.surface) : null;
  return (
    <meshPhysicalMaterial
      key={`c-${cfg.type}-${cfg.surface}`}
      color={cfg.color}
      roughness={f.roughness}
      metalness={cfg.material === "Metal sheet" ? Math.max(f.metalness, 0.8) : f.metalness}
      clearcoat={cfg.material === "Acrylic" ? 1 : 0}
      bumpMap={bump}
      bumpScale={bump ? 2 : 0}
      {...glow}
    />
  );
}

// ---------- NEW: thin gold border around the selected section ----------
const FRAME_THICKNESS = 0.016; // make bigger for a bolder border

function SelectionFrame({ size }) {
  const t = FRAME_THICKNESS;
  const [sx, sy, sz] = size.map((s) => s + 0.008); // sits just outside the panel
  const hx = sx / 2, hy = sy / 2, hz = sz / 2;

  // the 12 edges of the box
  const bars = [];
  [-1, 1].forEach((a) =>
    [-1, 1].forEach((b) => {
      bars.push({ p: [0, a * hy, b * hz], s: [sx, t, t] });
      bars.push({ p: [a * hx, 0, b * hz], s: [t, sy, t] });
      bars.push({ p: [a * hx, b * hy, 0], s: [t, t, sz] });
    })
  );

  return (
    <group>
      {bars.map((b, i) => (
        // raycast disabled so the border never blocks clicks
        <mesh key={i} position={b.p} raycast={() => null}>
          <boxGeometry args={b.s} />
          <meshBasicMaterial color="#FFC83D" toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

// ---------- a single clickable section ----------
function Section({ id, position, size, panels, selectedId, onSelect }) {
  const selected = selectedId === id;
  return (
    <mesh
      position={position}
      castShadow
      receiveShadow
      onClick={(e) => { e.stopPropagation(); onSelect(id); }}
      onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { document.body.style.cursor = "auto"; }}
    >
      <boxGeometry args={size} />
      <PanelMaterial cfg={panels[id]} selected={selected} />
      {selected && <SelectionFrame size={size} />}
    </mesh>
  );
}

const Gold = () => <meshStandardMaterial color="#E9A60F" metalness={1} roughness={0.25} />;

function Cabin({ panels, selectedId, onSelect }) {
  const sections = [];
  ["A", "B", "C"].forEach((row) =>
    [1, 2, 3].forEach((n) => sections.push({ id: `${row}${n}`, ...columnLayout(row, n) }))
  );

  const shared = { panels, selectedId, onSelect };
  const edges = [COLS[0], COLS[0] + COLS[1]]; // where column 1|2 and 2|3 meet

  return (
    <group>
      {sections.map((s) => <Section key={s.id} {...s} {...shared} />)}

      {/* ceiling + floor */}
      <Section id="CEIL" position={[0, H + 0.03, 0]} size={[W, 0.06, D]} {...shared} />
      <Section id="FLOOR" position={[0, -0.03, 0]} size={[W, 0.06, D]} {...shared} />

      {/* ceiling light panel */}
      <mesh position={[0, H - 0.002, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.2, 1.2]} />
        <meshBasicMaterial color="#fff6e0" toneMapped={false} />
      </mesh>
      <pointLight position={[0, H - 0.3, 0]} intensity={6} distance={8} />

      {/* vertical gold trims between columns */}
      {edges.map((f) => (
        <group key={f}>
          <mesh position={[-W / 2 + T / 2, H / 2, D / 2 - f * D]}>
            <boxGeometry args={[T + 0.02, H, 0.025]} /><Gold />
          </mesh>
          <mesh position={[-BACK_LEN / 2 + f * BACK_LEN, H / 2, -D / 2 + T / 2]}>
            <boxGeometry args={[0.025, H, T + 0.02]} /><Gold />
          </mesh>
          <mesh position={[W / 2 - T / 2, H / 2, -D / 2 + f * D]}>
            <boxGeometry args={[T + 0.02, H, 0.025]} /><Gold />
          </mesh>
        </group>
      ))}

      {/* handrail on back wall */}
      <mesh position={[0, 0.95, -D / 2 + T + 0.06]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 1.4, 20]} /><Gold />
      </mesh>
    </group>
  );
}

// ---------- camera presets (match your sidesButton names) ----------
// CHANGED: the camera now stands further back (outside the open front)
// so the zoom is smaller. Move "pos" further from "target" to zoom out more.
const FRONT = { pos: [0, 1.5, 5.8], target: [0, 1.2, 0] };

const VIEWS = {
  Front: FRONT,
  "Auto-sway": FRONT,
  "Left wall": { pos: [0.65, 1.3, 2.5], target: [-1, 1.2, 0] },
  "Back wall": { pos: [0, 1.3, 2.5], target: [0, 1.2, -1] },
  "Right wall": { pos: [-0.65, 1.3, 2.5], target: [1, 1.2, 0] },
  Ceiling: { pos: [0, 0.8, 2.5], target: [0, 2.4, -0.2] },
  Floor: { pos: [0, 2.2, 2.5], target: [0, 0, -0.2] },
};

function CameraRig({ view }) {
  const camera = useThree((s) => s.camera);
  const controls = useThree((s) => s.controls);
  const goal = useRef(null);

  useEffect(() => {
    const v = VIEWS[view];
    if (v) goal.current = { pos: new THREE.Vector3(...v.pos), target: new THREE.Vector3(...v.target) };
  }, [view]);

  // stop the animation as soon as the user grabs the model
  useEffect(() => {
    if (!controls) return;
    const stop = () => { goal.current = null; };
    controls.addEventListener("start", stop);
    return () => controls.removeEventListener("start", stop);
  }, [controls]);

  useFrame((_, dt) => {
    if (!goal.current || !controls) return;
    const k = 1 - Math.exp(-6 * dt);
    camera.position.lerp(goal.current.pos, k);
    controls.target.lerp(goal.current.target, k);
    controls.update();
    if (camera.position.distanceTo(goal.current.pos) < 0.01) goal.current = null;
  });
  return null;
}

// ---------- exported viewer ----------
export default function ElevatorViewer({ panels, selectedId, onSelect, view = "Front" }) {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: FRONT.pos, fov: 40 }}>
      <color attach="background" args={["#0d0b08"]} />
      <ambientLight intensity={0.35} />
      <Suspense fallback={null}>
        <Cabin panels={panels} selectedId={selectedId} onSelect={onSelect} />
        {/* local light studio – no network/HDR download needed */}
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2} position={[0, 4, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
          <Lightformer form="rect" intensity={1.5} position={[0, 1.5, 5]} scale={[6, 3, 1]} />
          <Lightformer form="rect" intensity={1} position={[-5, 1.5, 0]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
          <Lightformer form="rect" intensity={1} position={[5, 1.5, 0]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
        </Environment>
        <ContactShadows position={[0, -0.07, 0]} opacity={0.5} scale={8} blur={2.5} />
      </Suspense>

      <OrbitControls
        makeDefault
        enablePan={false}
        target={FRONT.target}
        minDistance={0.5}
        maxDistance={8}
        autoRotate={view === "Auto-sway"}
        autoRotateSpeed={1.2}
      />
      <CameraRig view={view} />
    </Canvas>
  );
}