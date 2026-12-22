import { useEffect, useState } from "react";
import images from "../../assets/Images"
import ElevatorViewer from "../Elevator";



const Studio = ({ initialConfiguration, onConfigurationChange }) => {
  const colors = [
    {
      name: "Amethyst Copper",
      color: "#5B2A4A"
    },
    {
      name: "Champagne Classic",
      color: "#C9A46A"
    },
    {
      name: "Midnight Gold",
      color: "#16130F"
    },
    {
      name: "Walnut Lounge",
      color: "#5A3A24"
    },
    {
      name: "Frost Pearl",
      color: "#CFD9DC"
    }
  ];




const ROWS = [
  { key: "A", label: "Left wall" },
  { key: "B", label: "Back wall" },
  { key: "C", label: "Right wall" },
];
const EXTRA = [{ id: "CEIL", label: "Ceiling" }, { id: "FLOOR", label: "Floor" }];

const base = { finish: "Matte", material: "HPL laminate" };


const DEFAULT_SECTION = "A2";

const buildDefaultPanels = () => {
  const p = {};
  ROWS.forEach(({ key }) =>
    [1, 2, 3].forEach((n) => {
      p[`${key}${n}`] =
        n === 2
          ? { ...base, type: "Blur glass", surface: "Frosted", color: "#ffffff" }
          : { ...base, type: "Color", surface: "", color: key === "B" ? "#3A3836" : "#C9A46A" };
    })
  );
  p.CEIL = { ...base, type: "Color", surface: "", color: "#ECE3D0" };
  p.FLOOR = { ...base, type: "Color", surface: "", color: "#16130F" };
  return p;
};

const initialSection = initialConfiguration?.activeSection ?? DEFAULT_SECTION;

const [panels, setPanels] = useState(
  () => initialConfiguration?.panels ?? buildDefaultPanels()
);



const [activeSection, setActiveSection] = useState(initialSection);
const selectedPanel = panels[activeSection] ?? panels.A2;

// edit only the selected section
const updateActive = (patch) =>
  setPanels((p) => ({ ...p, [activeSection]: { ...p[activeSection], ...patch } }));

// clicking in 3D or in the list loads that section into the right-hand controls
const selectSection = (id) => {
  setActiveSection(id);
  const p = panels[id];
  setActiveType(p.type);
  setSelectedColor(p.color);
  if (p.type !== "Color") setSelectedSurface((s) => ({ ...s, [p.type]: p.surface }));
  SetFinish(p.finish);
  SetMaterial(p.material);
};

// "Apply to A2, B2, C2" – copies the active section to the same band on all walls
const isWallSection = /^[ABC]\d$/.test(activeSection);
const applyToRow = () => {
  if (!isWallSection) return;
  const n = activeSection.slice(1);
  setPanels((p) => {
    const next = { ...p };
    ["A", "B", "C"].forEach((r) => (next[`${r}${n}`] = { ...p[activeSection] }));
    return next;
  });
};


  const colorTypes=[

    "All",
    "White",
    "Beige",
    "Grey",
    "Black",
    "Brown",
    "Blue",
    "Green",
    "Yellow",
    "Pink"

  ]

  const types=[

    {
        type:"Color",
        colors:[
            "#C9A46A",
            "#ECE3D0",
            "#B9B5AC",
            "#3A3836",
            "#16130F",
            "#8D9A82",
            "#2F6F73",
            "#B66A4D",
            "#5B2A4A",
            "#B87A5D",
            "#1F2A44",
            "#D6C19A"
        ]

    },

    {
        type:"Texture",

    },
     {
        type:"Wood glass",

    },


     {
        type:"Blur glass",

    },
  ]

  const surfaceOptions = {
     Texture: ["Brushed", "Stone", "Fabric", "Linear"],
     "Wood glass": ["Oak", "Walnut", "Ash", "Teak"],
     "Blur glass": ["Frosted", "Reeded", "Etched", "Gradient"],
  };

  const finishTypes=[
    "Matte",
    "Glossy",
    "Metallic",
    "Rustic" 
  ]


  const material=[
    "HPL laminate",
    "Acrylic",
    "Stone veneer",
    "Solid wood",
    "Metal sheet"
  ]
  const [activeType, setActiveType] = useState(selectedPanel.type);

const [colorType,SetColorType]=useState("All")

  const [selectedColor, setSelectedColor] = useState(selectedPanel.color);

  const [selectedSurface, setSelectedSurface] = useState(() => ({
    Texture: selectedPanel.type === "Texture" ? selectedPanel.surface : "Brushed",
    "Wood glass": selectedPanel.type === "Wood glass" ? selectedPanel.surface : "Oak",
    "Blur glass": selectedPanel.type === "Blur glass" ? selectedPanel.surface : "Frosted",
  }));

const [finish,SetFinish]=useState(selectedPanel.finish)

const [materialType,SetMaterial]=useState(selectedPanel.material)

const sidesButton = [
  "Front",
  "Left wall",
  "Back wall",
  "Right wall",
  "Ceiling",
  "Floor",
  "Auto-sway",
];

const [activeSide, setActiveSide] = useState(sidesButton?.[0]);

useEffect(() => {
  onConfigurationChange?.({ panels, activeSection });
}, [panels, activeSection, onConfigurationChange]);



const clearAll = () => {
  const defaults = buildDefaultPanels();
  const first = defaults[DEFAULT_SECTION];

  setPanels(defaults);
  setActiveSection(DEFAULT_SECTION);

  // reset the right-hand controls
  setActiveType(first.type);          
  setSelectedColor(first.color);
  setSelectedSurface({
    Texture: "Brushed",
    "Wood glass": "Oak",
    "Blur glass": first.surface,      
  });
  SetFinish(first.finish);
  SetMaterial(first.material);
  SetColorType("All");
  setActiveSide(sidesButton[0]);     
};


  return (
    <div className="mt-5 w-full">
      <div className="flex items-center gap-[10px] flex-wrap">

        {colors.map((color, index) => (
          <div
            key={index}
            className="bg-[#00000059] border-[2px] border-[#E9A60F80] rounded-full flex items-center gap-[5px] p-[5px] w-[230px]"
          >
            <div
              style={{ backgroundColor: color.color }}
              className="w-[40px] h-[40px] shrink-0 border-[2px] border-[#E9A60F] rounded-full"
            />

            <p className="text-[#FFFFFF] font-inter font-[700] text-[13px] text-center">
              {color.name}
            </p>
          </div>
        ))}

      </div>


      <div className="mt-5 flex flex-col items-stretch gap-[10px] lg:flex-row">

        <div className="w-full shrink-0 rounded-[20px] border-[2px] border-[#E9A60F80] bg-[linear-gradient(180deg,#25201A_0%,#120F0B_100%)] p-[20px] lg:w-[280px] xl:w-[320px]">
  <p className="text-[#E9A60F] font-inter  text-[28px] ">
    CABIN PANELS
  </p>

  {/* <div className="flex flex-col gap-[12px]">
    {walls.map((wall) => {
        const isActive = activeWall === wall.option;

        return (
          <button
            key={wall.option}
            onClick={() => setActiveWall(wall.option)}
            className={`w-full flex justify-between items-center gap-[10px] 
              border-[1px] cursor-pointer rounded-[20px] py-[10px] px-[20px]
              transition-all duration-300 ease-in-out
              ${
                isActive
                  ? "bg-[#E9A60F] border-[#E9A60F] "
                  : "bg-[#0000004D] border-[#E9A60F40] translate-x-0"
              }
              
              `}
          >

            <div className="flex items-center gap-[30px]">

              <p
                className={`font-bebas text-[30px] font-[700] transition-colors duration-300
                  ${isActive ? "text-[#141210]" : "text-white"}`}
              >
                {wall.option}
              </p>

              <div className="text-left">

                <p
                  className={`font-inter text-[13px] font-[700] transition-colors duration-300
                    ${isActive ? "text-[#141210]" : "text-white"}`}
                >
                  {wall.wallSide}
                </p>

                <p
                  className={`font-inter text-[10px] transition-colors duration-300
                    ${isActive ? "text-[#141210]" : "text-white"}`}
                >
                  {wall.description}
                </p>

              </div>

            </div>

            <div
              style={{ backgroundColor: wall.color }}
              className="w-[40px] h-[40px] shrink-0 rounded-[10px] border-[1px] border-white"
            />

          </button>
        );
      })}

    </div> */}

    <div className="flex flex-col gap-[12px] mt-[10px]">
  {ROWS.map((row) => (
    <div key={row.key}>
      <p className="text-[#D8D2C6] font-inter text-[11px] mb-[5px]">{row.label}</p>
      <div className="flex gap-[8px]">
        {[1, 2, 3].map((n) => {
          const id = `${row.key}${n}`;
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              onClick={() => selectSection(id)}
              className={`flex-1 flex items-center justify-center gap-[8px] rounded-[12px] py-[10px] border-[1px] cursor-pointer transition-all duration-300 ${
                isActive ? "bg-[#E9A60F] border-[#E9A60F] text-[#141210]" : "bg-[#0000004D] border-[#E9A60F40] text-white"
              }`}
            >
              <span style={{ backgroundColor: panels[id].color }} className="w-[14px] h-[14px] rounded-[4px] border border-white" />
              <span className="font-inter text-[13px] font-bold">{id}</span>
            </button>
          );
        })}
      </div>
    </div>
  ))}

  <div className="flex gap-[8px]">
    {EXTRA.map(({ id, label }) => (
      <button
        key={id}
        onClick={() => selectSection(id)}
        className={`flex-1 rounded-[12px] py-[10px] border-[1px] text-[13px] font-bold cursor-pointer transition-all duration-300 ${
          activeSection === id ? "bg-[#E9A60F] border-[#E9A60F] text-[#141210]" : "bg-[#0000004D] border-[#E9A60F40] text-white"
        }`}
      >
        {label}
      </button>
    ))}
  </div>
</div>


    <p className="mt-[10px] text-[#E9A60F] font-inter text-[11px] font-bold " >REFERENCE RENDER</p>

    <img
    className="mt-[10px] h-[160px] w-full rounded-[10px] object-cover"
    src={images?.BlogImg1}
    alt="Elevator cabin design reference"
    title="Elevator cabin design reference"
    width="1000"
    height="160"
    loading="lazy"
    decoding="async"
/>
  </div>

<div className="h-[min(90vw,700px)] w-full shrink-0 self-center rounded-[20px] border-[2px] border-[#E9A60F80] px-[12px] py-[12px] sm:h-[600px] sm:px-[20px] sm:py-[20px] lg:min-w-0 lg:flex-1 xl:h-[700px] xl:w-auto xl:max-w-[700px]">

   <div className="border-[2px] border-[#D9A526] rounded-[10px] h-[100%] relative">
       <div className="absolute inset-0 rounded-[8px] overflow-hidden">
    {/* <ElevatorViewer
      panels={panels}
      selectedId={activeSection}
      onSelect={selectSection}
      view={activeSide}
    /> */}
    <ElevatorViewer  panels={panels}
      selectedId={activeSection}
      onSelect={selectSection}
      view={activeSide}/>
  </div>
  
  
  <div className="scrollbar-hide absolute bottom-[20px] left-1/2 flex w-[90%] -translate-x-1/2 items-center justify-between gap-2 overflow-x-auto rounded-full border-[1px] border-[#E9A60F66] bg-[#0000008C] px-[10px] py-[5px]">
    {sidesButton?.map((btn, index) => {
      const isActive = activeSide === btn;

      return (
        <button
          key={index}
          onClick={() => setActiveSide(btn)}
          className={`shrink-0 text-[11px] font-inter font-[700] cursor-pointer transition-colors duration-300 ${
            isActive ? "text-[#E9A60F]" : "text-white"
          }`}
        >
          {btn}
        </button>
      );
    })}
  </div>
</div>

    

</div>

       <div className="w-full shrink-0 rounded-[20px] border-[2px] border-[#E9A60F80] bg-[linear-gradient(180deg,#25201A_0%,#120F0B_100%)] p-[20px] lg:w-[280px] xl:w-[320px]">
  <p className="text-[#E9A60F] font-inter font-[600]  text-[20px] ">
    SPECIFICATION OPTIONS
  </p>

  <div className="flex gap-[20px] items-center">
    <p className="text-[#D8D2C6] font-inter text-[13px] ">Editing</p>
    <p className="text-[#E9A60F] font-inter font-700 text-[13px] ">Panel A Left Wall </p>
  </div>

   <div className="flex items-center gap-[10px] flex-wrap mt-[20px]">
   {types.map((type) => {
    const isActive = activeType === type?.type;

    return (
      <button
        key={type.type}
        // onClick={() => setActiveType(type.type)}
        onClick={() => { setActiveType(type.type); updateActive({ type: type.type, surface: selectedSurface[type.type] || "" }); }}
        className={`rounded-[10px] text-[11px] border-[1px] border-[#E9A60F4D] font-bold px-[15px] py-[8px] cursor-pointer transition-all duration-300
          ${
            isActive
              ? "bg-[#E9A60F] text-[#141210]"
              : "bg-[#00000059] text-white"
          }`}
      >
        {type?.type}
      </button>
    );
  })}
  </div>

  {activeType === "Color" && (
   <div className="flex items-center gap-[10px] flex-wrap mt-[20px]">
   {colorTypes.map((type) => {
    const isActive = colorType === type;

    return (
      <button
        key={type}
        onClick={() => SetColorType(type)}
        className={`rounded-[10px] text-[11px] border-[1px] border-[#E9A60F4D] font-bold px-[15px] py-[8px] cursor-pointer transition-all duration-300
          ${
            isActive
              ? "bg-[#E9A60F] text-[#141210]"
              : "bg-[#00000059] text-white"
          }`}
      >
        {type}
      </button>
    );
  })}
  </div>
  )}
  {activeType === "Color" ? (
    <div className="mt-[20px] flex gap-[10px] flex-wrap">

    {
        types[0]?.colors?.map((col,index)=>(
            <button
              key={index}
              type="button"
              aria-label={`Select color ${col}`}
              aria-pressed={selectedColor === col}
            //   onClick={() => setSelectedColor(col)}
            onClick={() => { setSelectedColor(col); updateActive({ color: col }); }}
              style={{ backgroundColor: col }}
              className={`border-[1px] border-[#FFFFFF] rounded-[10px] w-[40px] h-[40px] cursor-pointer ${
                selectedColor === col ? "ring-2 ring-[#E9A60F] ring-offset-2 ring-offset-[#18130E]" : ""
              }`}
            />
        ))
    }
  </div>
  ) : (
    <div className="mt-[20px] flex gap-[10px] flex-wrap">
      {surfaceOptions[activeType]?.map((option) => (
        <button
          key={option}
          type="button"
          className={`rounded-[10px] text-[11px] border-[1px] border-[#E9A60F4D] font-bold px-[15px] py-[8px] cursor-pointer transition-all duration-300 ${
            selectedSurface[activeType] === option
              ? "bg-[#E9A60F] text-[#141210]"
              : "bg-[#00000059] text-white"
          }`}
          aria-pressed={selectedSurface[activeType] === option}
        //   onClick={() =>
        //     setSelectedSurface((current) => ({ ...current, [activeType]: option }))
        //   }

        onClick={() => {
  setSelectedSurface((c) => ({ ...c, [activeType]: option }));
  updateActive({ surface: option });
}}
        >
          {option}
        </button>
      ))}
    </div>
  )}

  <p className="text-[#D8D2C6] font-inter text-[12px] mt-[10px]">
    {colors.find((color) => color.color === selectedColor)?.name} · {selectedSurface[activeType === "Color" ? "Texture" : activeType]} · {finish} · {materialType}
  </p>

<p className="text-[#E9A60F] text-[10px] font-bold font-inter mt-[20px]">FINISH</p>
 

<div className="flex items-center gap-[10px] flex-wrap mt-[5px]">
   {finishTypes.map((type) => {
    const isActive = finish === type;

    return (
      <button
        key={type}
        // onClick={() => SetFinish(type)}
        onClick={() => { SetFinish(type); updateActive({ finish: type }); }}
        className={`rounded-full text-[11px] border-[1px] border-[#E9A60F4D] font-bold px-[15px] py-[8px] cursor-pointer transition-all duration-300
          ${
            isActive
              ? "bg-[#E9A60F] text-[#141210]"
              : "bg-[#00000059] text-white"
          }`}
      >
        {type}
      </button>
    );
  })}
  </div>



  <p className="text-[#E9A60F] text-[10px] font-bold font-inter mt-[20px]">MATERIAL</p>
 

<div className="flex items-center gap-[10px] flex-wrap mt-[5px]">
   {material.map((type) => {
    const isActive = materialType === type;

    return (
      <button
        key={type}
        // onClick={() => SetMaterial(type)}
        onClick={() => { SetMaterial(type); updateActive({ material: type }); }}
        className={`rounded-full text-[11px] border-[1px] border-[#E9A60F4D] font-bold px-[15px] py-[8px] cursor-pointer transition-all duration-300
          ${
            isActive
              ? "bg-[#E9A60F] text-[#141210]"
              : "bg-[#00000059] text-white"
          }`}
      >
        {type}
      </button>
    );
  })}
  </div>


 <button
  onClick={applyToRow}
  disabled={!isWallSection}
  className="border-[2px] px-[20px] py-[10px] w-[100%] text-center mt-[10px] rounded-full text-[15px] font-bold text-white disabled:opacity-40 cursor-pointer"
>
  {isWallSection ? `Apply to ${["A","B","C"].map((r) => r + activeSection.slice(1)).join(", ")}` : "Select a wall section"}
</button>

<button
  type="button"
  onClick={clearAll}
  className="border-[2px] border-[#E9A60F] px-[20px] py-[10px] w-[100%] text-center mt-[10px] rounded-full text-[15px] font-bold text-[#E9A60F] hover:bg-[#E9A60F] hover:text-[#141210] transition-all duration-300 cursor-pointer"
>
  Clear All
</button>

   
  </div>


        </div>

       
      </div>
   
  );
};

export default Studio;