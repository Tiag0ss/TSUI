import { useState, type CSSProperties } from 'react';

export function Compare({
  before,
  after,
  beforeAlt = 'Before',
  afterAlt = 'After',
  beforeStyle,
  afterStyle,
}: {
  before: string;
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeStyle?: CSSProperties;
  afterStyle?: CSSProperties;
}) {
  const [value, setValue] = useState(50);
  return (
    <div className="tsui-compare">
      <img src={after} alt={afterAlt} style={afterStyle} />
      <img src={before} alt={beforeAlt} style={{ ...beforeStyle, clipPath: `inset(0 ${100 - value}% 0 0)` }} />
      <input
        className="tsui-compare-slider"
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label="Compare"
        onChange={(event) => setValue(Number(event.target.value))}
      />
      <span className="tsui-compare-handle" style={{ left: `${value}%` }} />
    </div>
  );
}
