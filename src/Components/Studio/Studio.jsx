import { useCallback, useEffect, useMemo, useState } from "react";
import ElevatorViewer from "../Elevator";
import { fetchCatalog } from "./catalog";

const IDS = ["A1", "A2", "A3", "B1", "B2", "B3", "C1", "C2", "C3", "CEIL", "FLOOR"];
const LABEL = { CEIL: "Ceiling", FLOOR: "Floor" };
const WALL = { A: "Left wall", B: "Back wall", C: "Right wall" };
const VIEW_BUTTONS = ["Front", "Left", "Back", "Right", "Auto-rotate"];
const PAGE = 24;

const defaultFor = (id) => ({
  materialId: id[1] === "2" ? "glass-clear" : id === "CEIL" ? "color-ECE3D0" : id === "FLOOR" || id[0] === "B" ? "brushed-steel" : "champagne-gold",
  finish: "Original",
  substrate: "HPL laminate",
});

const chip = (on) =>
  `rounded-full border px-3 py-1.5 text-[11px] font-bold transition duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFC83D] disabled:opacity-40 ${
    on ? "border-[#E9A60F] bg-[#E9A60F] text-[#141210]" : "border-[#E9A60F4D] bg-black/40 text-white hover:-translate-y-0.5 hover:border-[#E9A60F]"
  }`;
const panelBox = "rounded-[20px] border-2 border-[#E9A60F80] bg-[linear-gradient(180deg,#25201A,#120F0B)] p-4";

const swatchStyle = (m) => ({
  background: m.metalness > 0.5 ? `linear-gradient(135deg, ${m.color}, #ffffffaa 45%, ${m.color} 60%, #0006)` : m.color,
});

function Swatch({ item, active, onPick }) {
  const [broken, setBroken] = useState(false);
  return (
    <button type="button" title={item.name} aria-pressed={active} onClick={() => onPick(item.id)} className="group cursor-pointer text-center">
      <span className={`block aspect-square overflow-hidden rounded-[10px] border transition duration-200 group-hover:scale-105 ${active ? "border-[#FFC83D] ring-2 ring-[#FFC83D]" : "border-white/30"}`}
        style={item.kind === "texture" ? { background: "#3a342c" } : swatchStyle(item)}>
        {item.kind === "texture" && !broken && (
          <img src={item.image} alt="" loading="lazy" decoding="async" onError={() => setBroken(true)} className="h-full w-full object-cover" />
        )}
        {broken && <span className="text-[9px] text-white">No image</span>}
      </span>
      <span className="mt-1 block truncate text-[10px] text-[#D8D2C6]">{item.name}</span>
    </button>
  );
}

function StudioView({ list, initialConfiguration, onConfigurationChange }) {
  const catalog = useMemo(() => new Map(list.map((m) => [m.id, m])), [list]);
  const categories = useMemo(() => [...new Set(list.map((m) => m.category))], [list]);
  

  const [focus, setFocus] = useState(null);
  // unknown or old saved values fall back to a material that exists
  const clean = (saved) => Object.fromEntries(IDS.map((id) => {
    const c = { ...defaultFor(id), ...saved?.[id] };
    if (!catalog.has(c.materialId)) c.materialId = defaultFor(id).materialId;
    if (!catalog.has(c.materialId)) {
      const glass = id[1] === "2" && list.find((m) => m.kind === "glass");
      c.materialId = (glass || list[0]).id;
    }
    return [id, c];
  }));

  const [panels, setPanels] = useState(() => clean(initialConfiguration?.panels));
  const [active, setActive] = useState(() => (IDS.includes(initialConfiguration?.activeSection) ? initialConfiguration.activeSection : "A1"));
  const [view, setView] = useState({ name: "Front", nonce: 0 });
  const [category, setCategory] = useState(categories[0]);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);

  // send readable details to the page (used by the PDF, quote and save)
  useEffect(() => {
    const detailed = Object.fromEntries(Object.entries(panels).map(([id, p]) => {
      const m = catalog.get(p.materialId);
      return [id, {
        ...p,
        material: p.substrate,
        type: m.kind === "color" ? "Color" : m.category,
        surface: m.name,
        color: m.color,
      }];
    }));
    onConfigurationChange?.({ panels: detailed, activeSection: active });
  }, [panels, active, catalog, onConfigurationChange]);

const show = (name) => {
  setFocus(null); // a view button cancels the panel zoom
  setView((v) => ({ name, nonce: v.nonce + 1 }));
};

const select = useCallback((id) => {
  setActive(id);
  if (id === "CEIL" || id === "FLOOR") {
    setFocus(null);
    setView((v) => ({ name: LABEL[id], nonce: v.nonce + 1 }));
  } else {
    setFocus({ id }); // new object, so clicking again zooms again
  }
}, []);

  const update = (patch) => setPanels((p) => ({ ...p, [active]: { ...p[active], ...patch } }));

  const config = panels[active];
  const current = catalog.get(config.materialId);
  const found = list.filter((m) => m.category === category && m.name.toLowerCase().includes(query.trim().toLowerCase()));
  const isWall = /^[ABC]\d$/.test(active);
  const row = ["A", "B", "C"].map((r) => r + active.slice(1));

  return (
    <div className="mt-5 flex w-full flex-col gap-3 lg:flex-row">
      <aside className={`${panelBox} order-2 lg:order-1 lg:w-[220px]`}>
        <h2 className="text-[20px] text-[#E9A60F]">Cabin panels</h2>
        {["A", "B", "C"].map((r) => (
          <div key={r} className="mt-3">
            <p className="mb-1 text-[11px] text-[#D8D2C6]">{WALL[r]}</p>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((n) => (
                <button key={n} type="button" onClick={() => select(r + n)} aria-pressed={active === r + n} className={chip(active === r + n)}>{r + n}</button>
              ))}
            </div>
          </div>
        ))}
        <div className="mt-3 grid grid-cols-2 gap-2">
          {["CEIL", "FLOOR"].map((id) => (
            <button key={id} type="button" onClick={() => select(id)} aria-pressed={active === id} className={chip(active === id)}>{LABEL[id]}</button>
          ))}
        </div>
      </aside>

      <main className="relative order-1 h-[62vh] min-h-[360px] overflow-hidden rounded-[20px] border-2 border-[#D9A526] lg:order-2 lg:h-[700px] lg:flex-1">
        <ElevatorViewer panels={panels} catalog={catalog} selectedId={active} onSelect={select} view={view.name} nonce={view.nonce} focus={focus} />
        <nav aria-label="Camera views" className="absolute bottom-4 left-1/2 flex w-max max-w-[95%] -translate-x-1/2 gap-2 overflow-x-auto rounded-full bg-black/60 p-2">
          {VIEW_BUTTONS.map((b) => (
            <button key={b} type="button" onClick={() => show(b)} aria-pressed={view.name === b} className={`${chip(view.name === b)} shrink-0`}>{b}</button>
          ))}
        </nav>
      </main>

      <aside className={`${panelBox} order-3 lg:w-[320px]`}>
        <p className="text-[13px] font-bold text-[#E9A60F]">{isWall ? `${WALL[active[0]]}, panel ${active}` : LABEL[active]}</p>
        <p className="text-[12px] text-[#D8D2C6]">{current?.name}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} type="button" className={chip(category === c)} onClick={() => { setCategory(c); setQuery(""); setLimit(PAGE); }}>{c}</button>
          ))}
        </div>
        <input value={query} onChange={(e) => { setQuery(e.target.value); setLimit(PAGE); }} placeholder="Search by name or code" aria-label="Search materials"
          className="mt-3 w-full rounded-full border border-[#E9A60F4D] bg-black/40 px-4 py-2 text-[12px] text-white" />

        <div className="mt-3 grid max-h-[280px] grid-cols-4 gap-2 overflow-y-auto p-1">
          {found.slice(0, limit).map((m) => (
            <Swatch key={m.id} item={m} active={config.materialId === m.id} onPick={(id) => update({ materialId: id })} />
          ))}
        </div>
        {!found.length && <p className="text-[12px] text-[#D8D2C6]">Nothing found. Try another code or category.</p>}
        {found.length > limit && <button type="button" className={`${chip(false)} mt-2 w-full`} onClick={() => setLimit(limit + PAGE)}>Show more ({found.length - limit})</button>}

        {[["Finish", "finish", ["Original", "Matte", "Glossy", "Metallic"]], ["Material", "substrate", ["HPL laminate", "Acrylic", "Stone veneer", "Solid wood", "Metal sheet"]]].map(([title, key, options]) => (
          <div key={key} className="mt-3">
            <p className="mb-1 text-[11px] text-[#E9A60F]">{title}</p>
            <div className="flex flex-wrap gap-2">
              {options.map((o) => (
                <button key={o} type="button" disabled={current?.kind === "glass"} className={chip(config[key] === o)} onClick={() => update({ [key]: o })}>{o}</button>
              ))}
            </div>
          </div>
        ))}

        <button type="button" disabled={!isWall} className={`${chip(false)} mt-4 w-full`}
          onClick={() => setPanels((p) => ({ ...p, ...Object.fromEntries(row.map((id) => [id, { ...p[active] }])) }))}>
          {isWall ? `Apply to ${row.join(", ")}` : "Select a wall panel to copy"}
        </button>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button type="button" className={chip(false)} onClick={() => update(clean()[active])}>Reset panel</button>
          <button type="button" className={chip(false)} onClick={() => { setPanels(clean()); setActive("A1"); show("Front"); }}>Reset all</button>
        </div>
      </aside>
    </div>
  );
}

// loads the materials from the API, then shows the studio
export default function Studio(props) {
  const [list, setList] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setError("");
    fetchCatalog().then(
      (items) => alive && setList(items),
      (e) => alive && setError(e.message),
    );
    return () => { alive = false; };
  }, [attempt]);

  if (list) return <StudioView {...props} list={list} />;

  return (
    <div className={`${panelBox} mt-5 flex min-h-[50vh] flex-col items-center justify-center gap-3 text-white`} role="status">
      <p>{error ? `Could not load materials: ${error}` : "Loading materials..."}</p>
      {error && <button type="button" className={chip(false)} onClick={() => setAttempt(attempt + 1)}>Try again</button>}
    </div>
  );
}