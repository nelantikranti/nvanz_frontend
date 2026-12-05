import { useCallback, useState } from "react";
import ShaftElevation from "./ShaftElevator";
import CabinPlan from "./CabinPlan";

import { DEFAULT_SIZE } from "../../Content/liftConfig";

import CabinShaftSize from "./CabinShaftSize";

    const floors=[
        {
           floor:"G+ 1",
           stops:"2",
           to:"1"
        },
        { 
            floor:"G+ 2",
           stops:"3",
           to:"2"

        },
         { 
            floor:"G+ 3",
           stops:"4",
           to:"3"

        }
    ]


const Configurator = () => {




     const [activeFloor, setActiveFloor] = useState(1); 
  const [size, setSize] = useState(DEFAULT_SIZE);

  const handleSizeChange = useCallback(
    (key, value) => setSize((prev) => ({ ...prev, [key]: value })),
    []
  );

 
  const stops = floors[activeFloor].stops;
  const persons = Math.floor(size.capacity / 75);



    return(
        <div className="w-full h-full mt-[20px]">

            <div className="flex gap-[10px]">

                <div className="flex-1 bg-[linear-gradient(180deg,#25201A_0%,#120F0B_100%)] p-[15px] border-[1px] border-[#E9A60F59] rounded-[20px]">
<p className="text-[28px] font-bebas font-bold text-[#E9A60F] ">FLOOR COUNT</p>

<div className="flex flex-col gap-[10px]">
{floors?.map((floor, index) => (
 <button
  key={index}
  onClick={() => setActiveFloor(index)}
  className={`
    group w-full py-[10px] px-[20px] cursor-pointer
    flex justify-between items-center
    border-[1px] rounded-[20px]
    transition-all duration-300 ease-in-out
    ${
      activeFloor === index
        ? "bg-[#E9A60F] border-[#E9A60F] text-[#141210] shadow-[0_0_15px_#E9A60F40]"
        : "bg-[#0000004D] border-[#E9A60F4D] text-white hover:bg-[#E9A60F] hover:border-[#E9A60F] hover:text-[#141210] hover:shadow-[0_0_15px_#E9A60F40]"
    }
  `}
>
    <p className="text-[40px] font-bebas text-inherit">
      {floor?.floor}
    </p>

    <div>
      <p className="font-bold font-inter text-[16px]">
        {floor?.stops} Stops
      </p>

     <p className={`text-[11px] font-inter transition-colors duration-300 ${
  activeFloor === index
    ? "text-[#141210]"
    : "text-[#A79F90] group-hover:text-[#141210]"
}`}>
  Ground to floor {floor?.to}
</p>
    </div>
  </button>
))}
   
</div>

                </div>

             <ShaftElevation
          stops={stops}
          floorHeight={size.floorHeight}
          pit={size.pit}
          overhead={size.overhead}
          cabinHeight={size.cabinHeight} 
          currentFloor={0}
        />

        {/* CABIN PLAN */}
        <CabinPlan
          breadth={size.breadth}
          length={size.length}
          capacity={size.capacity}
          persons={persons}
        />
              
 <CabinShaftSize size={size} stops={stops} onChange={handleSizeChange} />
                </div>

        </div>
    )
}

export default Configurator