const tick = "M3 6L7 10L17 -3";
const pulse = "M-134 2H-48L-34 -13L-21 18L-4 -49L9 35L26 -17L34 2H134";
function Pages() {
  return (
    <>
      {Array.from({ length: 14 }, (_, i) => (
        <rect
          key={i}
          x="-70"
          y={-65 - i * 1.8}
          width="148"
          height="157"
          rx="3"
          transform={`rotate(${i * 1.45 - 14}) skewY(-12) translate(${i * 1.55 - 13} 0)`}
        />
      ))}
      <g transform="rotate(4.85) skewY(-12) translate(7.15 0)">
        <g className="sheet">
          <rect x="-70" y="-88.4" width="148" height="157" rx="3" fill="#113635" />
          <path d="M-48 -65H21M-48 -58H-8" strokeWidth="3" />
          <path d="M-49 -35H49M-49 1H49M-49 37H49" opacity=".25" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(-39 ${i * 36 - 28})`}>
              <rect width="13" height="13" rx="1.5" />
              <path d="M24 3H86M24 10H67" strokeWidth="1.8" />
              <path d={tick} strokeWidth="2.5" />
              {i === 2 && (
                <path
                  className="check"
                  d={tick}
                  pathLength={1}
                  stroke="#fff9da"
                  strokeWidth="3.5"
                />
              )}
            </g>
          ))}
        </g>
      </g>
    </>
  );
}

function Radar() {
  return (
    <>
      {Array.from({ length: 13 }, (_, i) => (
        <circle key={i} r={14 + i * 7.5} />
      ))}
      {Array.from({ length: 56 }, (_, i) => (
        <path
          key={i}
          d={`M0 -116v${i % 7 === 0 ? 15 : 4}`}
          transform={`rotate(${(i * 360) / 56})`}
        />
      ))}
      <g transform="rotate(34)">
        <g className="needle">
          <path d="M0 -128 26 0 0 122 -26 0Z" fill="#f0cc87" />
          <path d="M0 115 23 0 0 11 -22 0Z" fill="#16403c" />
        </g>
      </g>
    </>
  );
}

function Scan() {
  return (
    <>
      <g className="helix">
        {Array.from({ length: 40 }, (_, i) => (
          <ellipse
            key={i}
            rx={(80 + 24 * Math.cos(i * 0.12)).toFixed(3)}
            ry={(28 + 8 * Math.sin(i * 0.26)).toFixed(3)}
            transform={`rotate(${i * 4.5}) translate(0 44)`}
          />
        ))}
      </g>
      <path d={pulse} stroke="#162428" strokeWidth="7" />
      <path d={pulse} strokeWidth="2.7" />
      <path className="pulse" pathLength={1} d={pulse} stroke="#f9fff0" strokeWidth="3.2" />
    </>
  );
}

export const productCovers = {
  doc2exam: Pages,
  "dawson-skills-radar": Radar,
  "dawson-skill-checkup": Scan,
};
