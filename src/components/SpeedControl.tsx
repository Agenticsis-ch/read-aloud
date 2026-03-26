import React from 'react';

interface Props {
  speed: number;
  onChange: (speed: number) => void;
}

export const SpeedControl: React.FC<Props> = ({ speed, onChange }) => {
  return (
    <div>
      <label className="block text-[12px] text-[#A3A3A3] font-semibold uppercase tracking-wide mb-1.5">
        Speed
      </label>
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={0.5}
          max={3}
          step={0.1}
          value={speed}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="flex-1"
        />
        <span className="text-[12px] text-[#F5F5F5] bg-[#262626] px-2 py-0.5 rounded-full min-w-[3rem] text-center font-medium">
          {speed.toFixed(1)}x
        </span>
      </div>
    </div>
  );
};
