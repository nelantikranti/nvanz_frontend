

const ShaftElevation = ({
  stops = 3,         
  floorHeight = 3000, 
  pit = 1200,         
  overhead = 3600,    
  currentFloor = 0,   
  cabinHeight = 2200, 
}) => {
  const GOLD = "#E9A60F";
  const SCALE = 0.046; 
  const shaftX = 50;
  const shaftW = 140;
  const top = 20;

  const overheadPx = overhead * SCALE;
  const floorPx = floorHeight * SCALE;
  const pitPx = pit * SCALE;

  const groundY = top + overheadPx + (stops - 1) * floorPx;
  const bottom = groundY + pitPx;
  const svgH = bottom + 20;

  const floorY = (i) => groundY - i * floorPx;
  const floorLabel = (i) => (i === 0 ? "G" : i);

  const carW = 38;
  const carH = Math.min(cabinHeight * SCALE, floorPx - 8);
  const carX = shaftX + shaftW / 2 - carW / 2;
  const carY = floorY(currentFloor) - carH - 2;

  const dimX = 205;

  // vertical dimension line with end ticks + label
  const Dimension = ({ y1, y2, label }) => (
    <g stroke="#8a7a63" strokeWidth="1">
      <line x1={dimX} y1={y1} x2={dimX} y2={y2} />
      <line x1={dimX - 5} y1={y1} x2={dimX + 5} y2={y1} />
      <line x1={dimX - 5} y1={y2} x2={dimX + 5} y2={y2} />
      <text
        x={dimX + 14}
        y={(y1 + y2) / 2 + 4}
        fill="#EDE3D2"
        stroke="none"
        fontSize="11"
        fontWeight="700"
      >
        {label}
      </text>
    </g>
  );

  return (
    <div className="flex-1 bg-[#0F0C09] p-[15px] border-[1px] border-[#E9A60F59] rounded-[20px] flex flex-col">
      <p className="text-[12px] font-inter font-bold text-[#E9A60F]">
        SHAFT ELEVATION
      </p>

      <div className="flex-1 flex items-center justify-center">
        <svg
          viewBox={`0 0 300 ${svgH}`}
          className="w-full max-w-[320px]"
          role="img"
          aria-label="Shaft elevation diagram"
        >
          <defs>
            <pattern
              id="pit-hatch"
              patternUnits="userSpaceOnUse"
              width="8"
              height="8"
              patternTransform="rotate(45)"
            >
              <line x1="0" y1="0" x2="0" y2="8" stroke={GOLD} strokeOpacity="0.45" strokeWidth="1.5" />
            </pattern>
          </defs>

          {/* shaft background */}
          <rect x={shaftX} y={top} width={shaftW} height={bottom - top} rx="4" fill="#1a1511" />

          {/* center darker strip between rails */}
          <rect x={shaftX + shaftW / 3} y={top} width={shaftW / 3} height={groundY - top} fill="#0F0C09" opacity="0.6" />

          {/* pit hatch */}
          <rect x={shaftX} y={groundY} width={shaftW} height={pitPx} fill="url(#pit-hatch)" />

          {/* guide rails (dashed) */}
          {[1, 2].map((n) => (
            <line
              key={n}
              x1={shaftX + (shaftW / 3) * n}
              y1={top}
              x2={shaftX + (shaftW / 3) * n}
              y2={bottom}
              stroke={GOLD}
              strokeOpacity="0.6"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          ))}

          {/* floor lines + labels */}
          {Array.from({ length: stops }).map((_, i) => (
            <g key={i}>
              <line
                x1={shaftX}
                x2={shaftX + shaftW}
                y1={floorY(i)}
                y2={floorY(i)}
                stroke={GOLD}
                strokeOpacity={i === 0 ? 1 : 0.5}
                strokeWidth={i === 0 ? 3 : 1}
              />
              <text
                x={shaftX - 22}
                y={floorY(i) + 5}
                textAnchor="middle"
                fill={GOLD}
                fontSize="15"
                fontWeight="700"
              >
                {floorLabel(i)}
              </text>
            </g>
          ))}

          {/* car */}
          <rect
            x={carX}
            y={carY}
            width={carW}
            height={carH}
            rx="3"
            fill="#2b2008"
            stroke={GOLD}
            strokeWidth="4"
            style={{ transition: "y 0.4s ease" }}
          />

          {/* shaft outline */}
          <rect
            x={shaftX}
            y={top}
            width={shaftW}
            height={bottom - top}
            rx="4"
            fill="none"
            stroke={GOLD}
            strokeWidth="3"
          />

          {/* dimensions */}
          <Dimension y1={top} y2={floorY(stops - 1)} label={`Overhead ${overhead}`} />
          {stops > 1 && (
            <Dimension y1={floorY(1)} y2={floorY(0)} label={`Floor ${floorHeight}`} />
          )}
          <Dimension y1={groundY} y2={bottom} label={`Pit ${pit}`} />
        </svg>
      </div>

      <p className="text-center text-[12px] font-inter font-semibold text-[#EDE3D2]/70">
        G+{stops - 1} · {stops} stops
      </p>
    </div>
  );
};

export default ShaftElevation;