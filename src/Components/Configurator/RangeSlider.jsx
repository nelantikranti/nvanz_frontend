const RangeSlider = ({ id, label, unit, hint, min, max, step, value, onChange }) => {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-[18px] font-inter font-bold text-white">
          {label}
        </label>
        <output htmlFor={id} className="text-[22px] font-inter font-extrabold text-[#E9A60F]">
          {value} {unit}
        </output>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="lift-range mt-[10px] w-full"
        style={{ "--pct": `${pct}%` }}
      />

      <p className="mt-[6px] text-[13px] font-inter text-[#A79F90]">{hint}</p>
    </div>
  );
};

export default RangeSlider;