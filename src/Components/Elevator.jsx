import { Component, memo, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, Lightformer, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

const W = 2, D = 2.2, H = 2.4, T = 0.06;
const COLS = [0.3, 0.4, 0.3], GAP = 0.02, BACK = W - 2 * T;

function layout(row, n) {
  const L = row === "B" ? BACK : D;
  const w = COLS[n - 1] * L;
  const mid = COLS.slice(0, n - 1).reduce((a, b) => a + b, 0) * L + w / 2;
  const s = w - GAP;
  if (row === "A") return { position: [-W / 2 + T / 2, H / 2, L / 2 - mid], size: [T, H, s] };
  if (row === "B") return { position: [-L / 2 + mid, H / 2, -D / 2 + T / 2], size: [s, H, T] };
  return { position: [W / 2 - T / 2, H / 2, -L / 2 + mid], size: [T, H, s] };
}

// ---------- textures: cached, never crash the scene ----------
const cache = new Map();
function useSafeTexture(url) {
  const [state, setState] = useState({});
  useEffect(() => {
    if (!url) return;
    let alive = true;
    if (!cache.has(url)) cache.set(url, new THREE.TextureLoader().loadAsync(url));
    cache.get(url).then(
      (tex) => alive && setState({ url, tex }),
      () => { cache.delete(url); if (alive) setState({ url, failed: true }); }
    );
    return () => { alive = false; };
  }, [url]);
  return state.url === url ? state : {};
}

let brushedMap;
function getBrushed() {
  if (brushedMap) return brushedMap;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#808080";
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1200; i++) {
    g.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,.2)" : "rgba(0,0,0,.2)";
    g.fillRect(Math.random() * 256, 0, 1, 256);
  }
  return (brushedMap = new THREE.CanvasTexture(c));
}

const FINISH = { Matte: { roughness: 0.85 }, Glossy: { roughness: 0.12 }, Metallic: { roughness: 0.3, metalness: 0.9 } };

function PanelMaterial({ item, finish, substrate, width, height }) {
  const { tex, failed } = useSafeTexture(item.kind === "texture" ? item.image : null);
  const map = useMemo(() => {
    if (!tex) return null;
    const t = tex.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
    t.anisotropy = 8;
    if (item.fit !== "cover") t.repeat.set((width * 1000) / item.widthMm, (height * 1000) / item.heightMm);
    t.needsUpdate = true;
    return t;
  }, [tex, item, width, height]);
  useEffect(() => () => map?.dispose(), [map]);

  if (item.kind === "glass")
    return <meshPhysicalMaterial key="glass" color={item.color} transmission={item.transmission} roughness={item.roughness} thickness={0.1} ior={1.5} />;

  const f = FINISH[finish] || {};
  return (
    <meshPhysicalMaterial
      key={`${map ? "map" : "flat"}-${item.brushed ? "b" : ""}`}
      map={map}
      color={map ? "#ffffff" : failed ? "#7a5555" : item.color || "#8a867f"}
      metalness={substrate === "Metal sheet" ? 0.85 : f.metalness ?? item.metalness}
      roughness={f.roughness ?? item.roughness}
      clearcoat={substrate === "Acrylic" ? 1 : 0}
      bumpMap={item.brushed ? getBrushed() : null}
      bumpScale={item.brushed ? 0.6 : 0}
    />
  );
}

function Frame({ size }) {
  const geo = useMemo(() => {
    const box = new THREE.BoxGeometry(...size.map((s) => s + 0.012));
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    return edges;
  }, [size.join()]);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <lineSegments geometry={geo} raycast={() => null}>
      <lineBasicMaterial color="#FFC83D" toneMapped={false} depthTest={false} />
    </lineSegments>
  );
}

function Section({ id, position, size, config, item, selected, onSelect }) {
  return (
    <mesh
      name={id} position={position} castShadow receiveShadow
      onClick={(e) => { e.stopPropagation(); if (e.delta < 5) onSelect(id); }}
      onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { document.body.style.cursor = "auto"; }}
    >
      <boxGeometry args={size} />
      <PanelMaterial item={item} finish={config.finish} substrate={config.substrate}
        width={Math.max(size[0], size[2])} height={size[1] > T ? size[1] : size[2]} />
      {selected && <Frame size={size} />}
    </mesh>
  );
}

const Gold = () => <meshStandardMaterial color="#E9A60F" metalness={1} roughness={0.25} />;

const SECTIONS = [
  ...["A", "B", "C"].flatMap((r) => [1, 2, 3].map((n) => ({ id: `${r}${n}`, ...layout(r, n) }))),
  { id: "CEIL", position: [0, H + 0.03, 0], size: [W, T, D] },
  { id: "FLOOR", position: [0, -0.03, 0], size: [W, T, D] },
];

function Cabin({ panels, catalog, selectedId, onSelect }) {
  return (
    <group>
      {SECTIONS.map((s) => (
        <Section key={s.id} {...s} config={panels[s.id]} item={catalog.get(panels[s.id].materialId)}
          selected={selectedId === s.id} onSelect={onSelect} />
      ))}
      <mesh position={[0, H - 0.002, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.2, 1.2]} />
        <meshBasicMaterial color="#fff6e0" toneMapped={false} />
      </mesh>
      <pointLight position={[0, H - 0.3, 0]} intensity={5} distance={8} />
      {[COLS[0], COLS[0] + COLS[1]].map((f) => (
        <group key={f}>
          <mesh position={[-W / 2 + T / 2, H / 2, D / 2 - f * D]}><boxGeometry args={[T + 0.02, H, 0.025]} /><Gold /></mesh>
          <mesh position={[-BACK / 2 + f * BACK, H / 2, -D / 2 + T / 2]}><boxGeometry args={[0.025, H, T + 0.02]} /><Gold /></mesh>
          <mesh position={[W / 2 - T / 2, H / 2, -D / 2 + f * D]}><boxGeometry args={[T + 0.02, H, 0.025]} /><Gold /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.95, -D / 2 + T + 0.06]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 1.4, 20]} /><Gold />
      </mesh>
    </group>
  );
}

const FRONT = { pos: [0, 1.5, 5.8], target: [0, 1.2, 0] };
const VIEWS = {
  Front: FRONT, "Auto-rotate": FRONT,
  Left: { pos: [0.65, 1.3, 2.5], target: [-1, 1.2, 0] },
  Back: { pos: [0, 1.3, 2.5], target: [0, 1.2, -1] },
  Right: { pos: [-0.65, 1.3, 2.5], target: [1, 1.2, 0] },
  Ceiling: { pos: [0, 0.8, 2.5], target: [0, 2.4, -0.2] },
  Floor: { pos: [0, 2.2, 2.5], target: [0, 0, -0.2] },
};



const FIT_MARGIN = 1.1; // increase for more empty space around the panel

function CameraRig({ view, nonce, focus }) {
  const { camera, controls, size } = useThree();
  const goal = useRef(null);
  const fovGoal = useRef(null);

  const aspect = size.width / size.height;
  const baseFov = aspect < 1 ? 52 : 40; // fit narrow screens

  useEffect(() => {
    camera.fov = baseFov;
    camera.updateProjectionMatrix();
  }, [camera, baseFov]);

  useEffect(() => {
    const v = VIEWS[view];
    if (!v) return;
    goal.current = { pos: new THREE.Vector3(...v.pos), target: new THREE.Vector3(...v.target) };
    fovGoal.current = baseFov;
  }, [view, nonce]);

  // zoom so the whole clicked panel is visible
  useEffect(() => {
    const s = focus && SECTIONS.find((x) => x.id === focus.id);
    if (!s) return;

    const flat = s.id === "CEIL" || s.id === "FLOOR";
    const width = flat ? s.size[0] : Math.max(s.size[0], s.size[2]);
    const height = flat ? s.size[2] : s.size[1];

    // side walls have less room, because the opposite wall is in the way
    const distance = flat ? 2.3 : s.id[0] === "B" ? 3.6 : 1.85;

    const normal =
      s.id === "CEIL" ? [0, -1, 0.01] :
      s.id === "FLOOR" ? [0, 1, 0.01] :
      s.id[0] === "A" ? [1, 0, 0] :
      s.id[0] === "B" ? [0, 0, 1] : [-1, 0, 0];

    const target = new THREE.Vector3(...s.position);
    const pos = target.clone().addScaledVector(new THREE.Vector3(...normal).normalize(), distance);
    goal.current = { pos, target };

    // choose the lens angle that fits both height and width
    const tan = (Math.max(height, width / aspect) / 2 / distance) * FIT_MARGIN;
    fovGoal.current = THREE.MathUtils.radToDeg(2 * Math.atan(tan));
  }, [focus, aspect]);

  useEffect(() => {
    const stop = () => { goal.current = null; };
    controls?.addEventListener("start", stop);
    return () => controls?.removeEventListener("start", stop);
  }, [controls]);

  useFrame((_, dt) => {
    const k = 1 - Math.exp(-6 * dt);

    if (fovGoal.current !== null) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, fovGoal.current, k);
      if (Math.abs(camera.fov - fovGoal.current) < 0.05) {
        camera.fov = fovGoal.current;
        fovGoal.current = null;
      }
      camera.updateProjectionMatrix();
    }

    if (!goal.current || !controls) return;
    camera.position.lerp(goal.current.pos, k);
    controls.target.lerp(goal.current.target, k);
    controls.update();
    if (camera.position.distanceTo(goal.current.pos) < 0.01) goal.current = null;
  });
  return null;
}


class ViewerBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-white">
        <p>The 3D preview could not load.</p>
        <button className="rounded-full border border-[#E9A60F] px-4 py-2" onClick={() => this.setState({ failed: false })}>Try again</button>
      </div>
    );
  }
}

function ElevatorViewer({ view, nonce, onSelect, ...cabin }) {
  const [focus, setFocus] = useState(null);

  // choosing a view button cancels the panel zoom
  useEffect(() => setFocus(null), [view, nonce]);

  const handleSelect = (id) => {
    onSelect(id);
    setFocus({ id }); // new object, so re-clicking zooms again
  };

  return (
    <ViewerBoundary>
      <Canvas shadows dpr={[1, 1.75]} camera={{ position: FRONT.pos, fov: 40 }}>
        <color attach="background" args={["#0d0b08"]} />
        <ambientLight intensity={0.4} />
        <Cabin {...cabin} onSelect={handleSelect} />
        <Environment resolution={256} frames={1}>
          <Lightformer intensity={2} position={[0, 4, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
          <Lightformer intensity={1.5} position={[0, 1.5, 5]} scale={[6, 3, 1]} />
          <Lightformer intensity={1} position={[-5, 1.5, 0]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
          <Lightformer intensity={1} position={[5, 1.5, 0]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
        </Environment>
        <ContactShadows position={[0, -0.07, 0]} opacity={0.5} scale={8} blur={2.5} frames={1} />
        <OrbitControls makeDefault enablePan={false} target={FRONT.target} minDistance={0.5} maxDistance={8}
          autoRotate={view === "Auto-rotate" && !focus} autoRotateSpeed={1.2} />
        <CameraRig view={view} nonce={nonce} focus={focus} />
      </Canvas>
    </ViewerBoundary>
  );
}



export default memo(ElevatorViewer);