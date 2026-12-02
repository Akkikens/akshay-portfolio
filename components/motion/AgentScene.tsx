/**
 * What the lens finds under the portrait, on top of its thermal twin: a small
 * agent system at work around him. Three tilted orbits circle his head and
 * shoulders with labelled nodes travelling along them, a companion node sits
 * at his shoulder sending out pulses, a scan line sweeps the frame and an
 * activity meter ticks in the corner.
 *
 * Pure SVG with SMIL motion, so it costs no script and no React renders.
 * Decorative: hidden from assistive technology, and removed entirely under
 * reduced motion (`.agent-scene` in globals.css). Labels come from content.
 *
 * The 400 × 500 viewBox is sliced like the portrait's `object-cover`, and the
 * scene is centred on where the face sits in that crop.
 */
export default function AgentScene({ labels, companion }: { labels: string[]; companion: string }) {
  const orbits = [
    { id: "orbit-a", rx: 150, ry: 46, tilt: -18, dur: 14 },
    { id: "orbit-b", rx: 118, ry: 150, tilt: 24, dur: 19 },
    { id: "orbit-c", rx: 176, ry: 96, tilt: 8, dur: 24 },
  ];
  const cx = 200;
  const cy = 176;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      className="agent-scene pointer-events-none absolute inset-0 h-full w-full text-band-ink"
    >
      <defs>
        {orbits.map((o) => (
          <path
            key={o.id}
            id={o.id}
            transform={`rotate(${o.tilt} ${cx} ${cy})`}
            d={`M ${cx - o.rx} ${cy} a ${o.rx} ${o.ry} 0 1 0 ${o.rx * 2} 0 a ${o.rx} ${o.ry} 0 1 0 ${-o.rx * 2} 0`}
          />
        ))}
        <linearGradient id="scan" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0" />
          <stop offset="0.85" stopColor="currentColor" stopOpacity="0.32" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* The scan line: one bright edge trailing a soft band, top to bottom. */}
      <rect x="0" y="-70" width="400" height="70" fill="url(#scan)">
        <animate attributeName="y" from="-70" to="500" dur="3.6s" repeatCount="indefinite" />
      </rect>

      {/* The orbits themselves. */}
      {orbits.map((o) => (
        <use
          key={o.id}
          href={`#${o.id}`}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeDasharray="2 5"
        />
      ))}

      {/* Labelled nodes travelling the orbits, two per orbit, half a lap apart. */}
      {labels.slice(0, 6).map((label, i) => {
        const o = orbits[i % orbits.length];
        const begin = -(i >= orbits.length ? o.dur / 2 : 0) - i * 0.9;
        return (
          <g key={label}>
            <circle r="5" className="fill-band-ink stroke-accent" strokeWidth="2.5" />
            <text
              x="10"
              y="4"
              fontSize="11.5"
              fontWeight="650"
              className="fill-band-ink stroke-band"
              strokeWidth="3"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              {label}
            </text>
            <animateMotion dur={`${o.dur}s`} begin={`${begin}s`} repeatCount="indefinite">
              <mpath href={`#${o.id}`} />
            </animateMotion>
          </g>
        );
      })}

      {/* The companion at his shoulder, pulsing. */}
      <g transform="translate(296 330)">
        {[0, 1.1].map((delay) => (
          <circle key={delay} r="9" fill="none" stroke="currentColor" strokeWidth="1.5">
            <animate attributeName="r" from="9" to="46" dur="2.2s" begin={`${delay}s`} repeatCount="indefinite" />
            <animate
              attributeName="stroke-opacity"
              from="0.9"
              to="0"
              dur="2.2s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
        <circle r="9" className="fill-accent stroke-band-ink" strokeWidth="2.5" />
        <text
          x="-6"
          y="30"
          fontSize="12.5"
          fontWeight="700"
          textAnchor="middle"
          className="fill-band-ink stroke-band"
          strokeWidth="3.5"
          paintOrder="stroke"
          strokeLinejoin="round"
        >
          {companion}
        </text>
      </g>

      {/* Activity meter, lower left. */}
      <g transform="translate(22 462)" className="fill-band-ink">
        {[14, 26, 9, 20, 30, 12, 22].map((h, i) => (
          <rect key={i} x={i * 7} y={-h} width="4" height={h}>
            <animate
              attributeName="height"
              values={`${h};${Math.max(4, 34 - h)};${h}`}
              dur={`${1.1 + i * 0.17}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="y"
              values={`${-h};${-Math.max(4, 34 - h)};${-h}`}
              dur={`${1.1 + i * 0.17}s`}
              repeatCount="indefinite"
            />
          </rect>
        ))}
      </g>
    </svg>
  );
}
