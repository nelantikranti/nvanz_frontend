import { useCallback, useEffect, useState } from "react";
import ShaftElevation from "./ShaftElevator";
import CabinPlan from "./CabinPlan";

import { DEFAULT_SIZE, FLOORS } from "../../Content/liftConfig";

import CabinShaftSize from "./CabinShaftSize";

import ElevatorDxfDiagram from "./ElevatorDxfDiagram";

import { calculateScaleFactor } from "@react-three/drei";
import { calculateElevatorLayout } from "../elevatorCalculation";
import Elevator3D from "./MRLElevator3D";



const Configurator = ({ initialConfiguration, onConfigurationChange }) => {
  const [activeFloor, setActiveFloor] = useState(
    initialConfiguration?.activeFloor ?? 1
  );
  const [size, setSize] = useState(
    () => initialConfiguration?.size ?? DEFAULT_SIZE
  );


    const layout = calculateElevatorLayout({
    shaftWidth: size.breadth,
    shaftDepth: size.length,
    leftBracket: 160,
    rightBracket: 160,
  });

  const handleSizeChange = useCallback(
    (key, value) => setSize((prev) => ({ ...prev, [key]: value })),
    []
  );

  const stops = FLOORS[activeFloor].stops;
  const persons = Math.floor(size.capacity / 75);

  useEffect(() => {
    onConfigurationChange?.({ activeFloor, size });
  }, [activeFloor, size, onConfigurationChange]);

  return (
    <div className="mt-5 w-full">
      <div className="flex flex-col gap-[10px] lg:flex-row">

                <div className="flex-1 bg-[linear-gradient(180deg,#25201A_0%,#120F0B_100%)] p-[15px] border-[1px] border-[#E9A60F59] rounded-[20px]">
{/* <p className="text-[28px] font-bebas font-bold text-[#E9A60F] ">FLOOR COUNT</p>

<div className="flex flex-col gap-[10px]">
{FLOORS.map((floor, index) => (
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
   
</div> */}

<Elevator3D/>
                </div>

             {/* <ShaftElevation
          stops={stops}
          floorHeight={size.floorHeight}
          pit={size.pit}
          overhead={size.overhead}
          cabinHeight={size.cabinHeight} 
          currentFloor={0}
        />

       
        <CabinPlan
          breadth={size.breadth}
          length={size.length}
          capacity={size.capacity}
          persons={persons}
        /> */}

        <ElevatorDxfDiagram  breadth={size.breadth}
  length={size.length}
  bracketLeft={160}
  bracketRight={160}
  backGap={365}
  frontGap={120}
  layout={layout}/>
              
 <CabinShaftSize size={size} stops={stops} onChange={handleSizeChange} />
      </div>
    </div>
  );
};

export default Configurator