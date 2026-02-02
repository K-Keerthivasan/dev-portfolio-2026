"use client";

import { useId, useState } from "react";

type BeforeAfterSliderProps = {
  beforeLabel: string;
  afterLabel: string;
};

export default function BeforeAfterSlider({
  beforeLabel,
  afterLabel,
}: BeforeAfterSliderProps) {
  const [value, setValue] = useState(50);
  const sliderId = useId();

  return (
    <div className="before-after">
      <div className="before-after-frame">
        <div className="before-panel">
          <span>{beforeLabel}</span>
        </div>
        <div className="after-panel" style={{ width: `${value}%` }}>
          <span>{afterLabel}</span>
        </div>
      </div>
      <label className="before-after-label" htmlFor={sliderId}>
        Drag to compare
      </label>
      <input
        id={sliderId}
        className="before-after-slider"
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
      />
    </div>
  );
}
