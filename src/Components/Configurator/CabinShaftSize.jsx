

import RangeSlider from "./RangeSlider";
import { SLIDERS } from "../../Content/liftConfig";

const CabinShaftSize = ({ size, stops, onChange }) => {
  const totalShaftHeight =
    size.pit + (stops - 1) * size.floorHeight + size.overhead;

  return (
    <div className="flex-1 bg-[linear-gradient(180deg,#25201A_0%,#120F0B_100%)] p-[15px] border-[1px] border-[#E9A60F59] rounded-[20px] flex flex-col">
      <p className="text-[28px] font-bebas font-bold text-[#E9A60F]">
        CABIN &amp; SHAFT SIZE
      </p>

      <div className="mt-[10px] flex flex-col gap-[14px]">
        {SLIDERS.map(({ key, ...slider }) => (
          <RangeSlider
            key={key}
            id={key}
            {...slider}
            value={size[key]}
            onChange={(value) => onChange(key, value)}
          />
        ))}
      </div>

      <div className="mt-auto pt-[16px]">
        <div className="flex items-center justify-between gap-[10px] rounded-[16px] border border-dashed border-[#E9A60F80] px-[18px] py-[12px]">
          <div>
            <p className="text-[15px] font-inter text-white/80">Total shaft height</p>
            <p className="text-[18px] font-inter font-bold text-white">
              ≈ {totalShaftHeight.toLocaleString("en-US")} mm
            </p>
          </div>
          <span className="whitespace-nowrap rounded-full border border-[#E9A60F] px-[14px] py-[6px] text-[10px] font-inter font-bold text-[#E9A60F]">
            TO BE CONFIRMED
          </span>
        </div>
      </div>
    </div>
  );
};

export default CabinShaftSize;