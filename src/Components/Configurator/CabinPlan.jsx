


const CabinPlan = ({
  breadth = 1000,       // mm (cabin width, shown on top)
  length = 1200,        // mm (cabin depth, shown on the right)
  capacity = 450,       // kg
  persons,              // optional, auto-calculated from capacity if not passed
  clearance = 100,      // mm gap between cabin and dashed shaft outline
  note = "DOOR SIDE · SHAFT SIZE TO BE CONFIRMED",
}) => {
  const GOLD = "#E9A60F";
  const TEXT = "#EDE3D2";

  const people = persons ?? Math.floor(capacity / 75);

  // fit the drawing inside a fixed area, whatever the mm values are
  const MAX_W = 200;
  const MAX_H = 240;
  const scale = Math.min(MAX_W / breadth, MAX_H / length);

  const cabinW = breadth * scale;
  const cabinH = length * scale;
  const gap = clearance * scale;

  const shaftW = cabinW + gap * 2;
  const shaftH = cabinH + gap * 2;

  const svgW = 360;
  const shaftX = (svgW - 60 - shaftW) / 2;
  const shaftY = 46;

  const cabinX = shaftX + gap;
  const cabinY = shaftY + gap;

  const svgH = shaftY + shaftH + 12;

  const dimX = shaftX + shaftW + 22; // right dimension line

  const doorW = cabinW * 0.6;

  return (
    <div className="flex-1 bg-[#0F0C09] p-[15px] border-[1px] border-[#E9A60F59] rounded-[20px] flex flex-col">
      <p className="text-[12px] font-inter font-bold text-[#E9A60F]">
        CABIN PLAN
      </p>

      <div className="flex-1 flex items-center justify-center">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full max-w-[420px]"
          role="img"
          aria-label="Cabin plan diagram"
          style={{ fontFamily: "inherit" }}
        >
          {/* top dimension: breadth */}
          <text
            x={cabinX + cabinW / 2}
            y={18}
            textAnchor="middle"
            fill={TEXT}
            fontSize="13"
            fontWeight="700"
          >
            {`Breadth ${breadth} mm`}
          </text>
          <line
            x1={cabinX}
            x2={cabinX + cabinW}
            y1={28}
            y2={28}
            stroke={TEXT}
            strokeOpacity="0.8"
            strokeWidth="1.5"
          />

          {/* dashed shaft outline */}
          <rect
            x={shaftX}
            y={shaftY}
            width={shaftW}
            height={shaftH}
            rx="3"
            fill="none"
            stroke={GOLD}
            strokeOpacity="0.5"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* cabin */}
          <rect
            x={cabinX}
            y={cabinY}
            width={cabinW}
            height={cabinH}
            fill="#1a1511"
            stroke={GOLD}
            strokeWidth="4"
          />

          {/* inner wall line */}
          <rect
            x={cabinX + 8}
            y={cabinY + 8}
            width={cabinW - 16}
            height={cabinH - 16}
            fill="none"
            stroke={GOLD}
            strokeOpacity="0.3"
            strokeWidth="1"
          />

          {/* door (bottom side) */}
          <rect
            x={cabinX + (cabinW - doorW) / 2}
            y={cabinY + cabinH - 9}
            width={doorW}
            height={9}
            fill={GOLD}
          />

          {/* right dimension: length */}
          <line
            x1={dimX}
            x2={dimX}
            y1={cabinY}
            y2={cabinY + cabinH}
            stroke={TEXT}
            strokeOpacity="0.8"
            strokeWidth="1.5"
          />
          <text
            x={dimX + 16}
            y={cabinY + cabinH / 2}
            textAnchor="middle"
            fill={TEXT}
            fontSize="13"
            fontWeight="700"
            transform={`rotate(90 ${dimX + 16} ${cabinY + cabinH / 2})`}
          >
            {`Length ${length} mm`}
          </text>
        </svg>
      </div>

      <p className="text-center text-[10px] font-inter font-bold text-[#E9A60F] tracking-wide">
        {note}
      </p>
      <p className="text-center text-[13px] font-inter font-bold text-white mt-2">
        Capacity {capacity} kg · about {people} persons
      </p>
    </div>
  );
};

export default CabinPlan;