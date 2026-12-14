import { useCallback, useEffect, useMemo, useState } from "react";
import { DEFAULT_SIZE, FLOORS } from "../../Content/liftConfig";
import { ELEVATOR_TYPES, DEFAULT_ELEVATOR_TYPE } from "../../Content/elevatorTypes";
import CabinShaftSize from "./CabinShaftSize";
import ElevatorDxfDiagram from "./ElevatorDxfDiagram";
import Elevator3D from "./MRLElevator3D";

/* ---------- floor options ---------- */
// "G+N" = ground + N floors, so it has N + 1 stops.
const FLOOR_PRESETS = [1, 2, 3]; // shown in the dropdown, "Other" is added after them
const MIN_FLOORS = 1;
const MAX_FLOORS = 30; // largest value allowed in "Other"
const clampFloors = (n) => Math.min(MAX_FLOORS, Math.max(MIN_FLOORS, n));

// Index of the FLOORS entry with the closest stop count. Parts of the app
// (download / summary) still read FLOORS[activeFloor], so this keeps that index
// in step with the dropdown and never points outside the list.
const floorIndexFor = (stops) => {
  if (!Array.isArray(FLOORS) || FLOORS.length === 0) return 0;
  let best = 0;
  let bestDiff = Infinity;
  FLOORS.forEach((f, i) => {
    const diff = Math.abs((f?.stops ?? 0) - stops);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = i;
    }
  });
  return best;
};

// Floor entry in the same shape as FLOORS ({ floor, stops, to }).
// Values that are not in FLOORS (G+4, G+7 ...) are built on the fly.
const buildFloorInfo = (n) => {
  const stops = n + 1;
  const match = Array.isArray(FLOORS) ? FLOORS.find((f) => f?.stops === stops) : null;
  return { ...(match ?? {}), floor: `G+${n}`, stops, to: n };
};

// same look for every dropdown / field in this bar
const fieldClass =
  "cursor-pointer rounded-[20px] border-[1px] border-[#E9A60F4D] bg-[#0000004D] px-[20px] py-[10px] font-inter text-[16px] text-white outline-none transition-all duration-300 hover:border-[#E9A60F] focus:border-[#E9A60F] focus:shadow-[0_0_15px_#E9A60F40]";

const stepButtonClass =
  "flex h-[28px] w-[28px] shrink-0 cursor-pointer items-center justify-center rounded-full border-[1px] border-[#E9A60F4D] bg-[#00000059] font-inter text-[16px] font-bold leading-none text-white transition-all duration-300 hover:border-[#E9A60F] hover:bg-[#E9A60F] hover:text-[#141210] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#E9A60F4D] disabled:hover:bg-[#00000059] disabled:hover:text-white";

const Configurator = ({ initialConfiguration, onConfigurationChange }) => {
  const [size, setSize] = useState(() => initialConfiguration?.size ?? DEFAULT_SIZE);
  const [elevatorType, setElevatorType] = useState(
    initialConfiguration?.elevatorType ?? DEFAULT_ELEVATOR_TYPE
  );

  /* ---------- floors (G+N) ---------- */
  // Restore a saved value; older saves only had activeFloor, so use its stops.
  const [floorCount, setFloorCount] = useState(() => {
    if (Number.isInteger(initialConfiguration?.floorCount)) {
      return clampFloors(initialConfiguration.floorCount);
    }
    const legacyStops = FLOORS?.[initialConfiguration?.activeFloor ?? 1]?.stops;
    return clampFloors(Number.isFinite(legacyStops) ? legacyStops - 1 : 2);
  });
  const [isCustom, setIsCustom] = useState(() => !FLOOR_PRESETS.includes(floorCount));
  const [customText, setCustomText] = useState(() => String(floorCount));

  const stops = floorCount + 1;
  const activeFloor = floorIndexFor(stops); // always follows the dropdown
  const floorInfo = useMemo(() => buildFloorInfo(floorCount), [floorCount]);

  const handleFloorSelect = (e) => {
    const value = e.target.value;
    if (value === "other") {
      setIsCustom(true);
      setCustomText(String(floorCount));
      return;
    }
    setIsCustom(false);
    setFloorCount(Number(value));
  };

  // typing: digits only, applied as soon as the number is valid
  const handleCustomChange = (e) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 3);
    setCustomText(raw);
    const n = Number(raw);
    if (raw !== "" && n >= MIN_FLOORS && n <= MAX_FLOORS) setFloorCount(n);
  };

  // leaving the field: empty / out-of-range text goes back to the applied value
  const handleCustomBlur = () => setCustomText(String(floorCount));

  const stepCustom = (delta) => {
    const next = clampFloors(floorCount + delta);
    setFloorCount(next);
    setCustomText(String(next));
  };

  /* ---------- elevator type ---------- */
  // Unknown / removed type -> fall back to the default one
  const selected = ELEVATOR_TYPES[elevatorType] || ELEVATOR_TYPES[DEFAULT_ELEVATOR_TYPE];

  const handleSizeChange = useCallback(
    (key, value) => setSize((prev) => ({ ...prev, [key]: value })),
    []
  );

  useEffect(() => {
    onConfigurationChange?.({
      activeFloor, // index in FLOORS, kept in step for older consumers
      size,
      elevatorType,
      floorCount, // N in G+N
      stops, // N + 1
      floorLabel: `G+${floorCount}`,
      floor: floorInfo, // { floor, stops, to } for summaries / downloads
    });
  }, [activeFloor, size, elevatorType, floorCount, stops, floorInfo, onConfigurationChange]);

  return (
    <div className="mt-5 w-full">
      {/* Controls bar: elevator type + floors */}
      <div className="mb-[15px] flex flex-col gap-[15px] lg:flex-row lg:flex-wrap lg:items-center lg:gap-[30px]">
        {/* Elevator type dropdown */}
        <div className="flex flex-col gap-[8px] sm:flex-row sm:items-center">
          <label
            htmlFor="elevator-type"
            className="text-[28px] font-bebas font-bold text-[#E9A60F]"
          >
            ELEVATOR TYPE
          </label>

          <select
            id="elevator-type"
            value={elevatorType}
            onChange={(e) => setElevatorType(e.target.value)}
            className={`w-full sm:w-[280px] ${fieldClass}`}
          >
            {Object.entries(ELEVATOR_TYPES).map(([key, type]) => (
              <option key={key} value={key} className="bg-[#141210] text-white">
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Floors dropdown: G+1, G+2, G+3, Other */}
        <div className="flex flex-col gap-[8px] sm:flex-row sm:flex-wrap sm:items-center">
          <label
            htmlFor="floor-count"
            className="text-[28px] font-bebas font-bold text-[#E9A60F]"
          >
            FLOORS
          </label>

          <select
            id="floor-count"
            value={isCustom ? "other" : String(floorCount)}
            onChange={handleFloorSelect}
            className={`w-full sm:w-[160px] ${fieldClass}`}
          >
            {FLOOR_PRESETS.map((n) => (
              <option key={n} value={n} className="bg-[#141210] text-white">
                G+{n}
              </option>
            ))}
            <option value="other" className="bg-[#141210] text-white">
              Other
            </option>
          </select>

          {/* Custom G+N entry, only when "Other" is selected */}
          {isCustom && (
            <div className="flex items-center gap-[8px] rounded-[20px] border-[1px] border-[#E9A60F4D] bg-[#0000004D] px-[12px] py-[6px] transition-all duration-300 focus-within:border-[#E9A60F] focus-within:shadow-[0_0_15px_#E9A60F40]">
              <button
                type="button"
                aria-label="Decrease floors"
                onClick={() => stepCustom(-1)}
                disabled={floorCount <= MIN_FLOORS}
                className={stepButtonClass}
              >
                −
              </button>

              <span className="font-inter text-[16px] font-bold text-[#E9A60F]">G+</span>
              <input
                type="text"
                inputMode="numeric"
                aria-label={`Number of floors above ground, ${MIN_FLOORS} to ${MAX_FLOORS}`}
                value={customText}
                onChange={handleCustomChange}
                onBlur={handleCustomBlur}
                className="w-[44px] bg-transparent text-center font-inter text-[16px] font-bold text-white outline-none"
              />

              <button
                type="button"
                aria-label="Increase floors"
                onClick={() => stepCustom(1)}
                disabled={floorCount >= MAX_FLOORS}
                className={stepButtonClass}
              >
                +
              </button>
            </div>
          )}

          <p className="font-inter text-[13px] text-[#A79F90]">
            G+{floorCount} · {stops} stops
            {isCustom && ` · up to G+${MAX_FLOORS}`}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-[10px] lg:flex-row">
        <div className="flex-1 bg-[linear-gradient(180deg,#25201A_0%,#120F0B_100%)] p-[15px] border-[1px] border-[#E9A60F59] rounded-[20px]">
          <Elevator3D model={selected.model} />
        </div>

        <ElevatorDxfDiagram
          diagram={selected.diagram}
          breadth={size.breadth}
          length={size.length}
          bracketLeft={160}
          bracketRight={160}
          backGap={365}
          frontGap={120}
        />

        <CabinShaftSize size={size} stops={stops} onChange={handleSizeChange} />
      </div>
    </div>
  );
};

export default Configurator;