import type { ScenarioId } from '../../data/types';
import { INTERSECTION_SCENARIOS } from './scenarios';

export function IntersectionScene({ scenario }: { scenario: ScenarioId }) {
  const scene = INTERSECTION_SCENARIOS[scenario];

  return (
    <div className="w-full max-w-[380px]">
      <svg
        viewBox="0 0 360 260"
        role="img"
        aria-label={`Top-down intersection diagram: ${scene.title}`}
        className="h-auto w-full rounded-xl bg-[#4c6b47] shadow-sm"
      >
        <defs>
          <marker
            id="k53-arrow"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f2c200" />
          </marker>
        </defs>

        {/* Horizontal road */}
        <rect x="0" y="76" width="360" height="108" fill="#3a3c41" />
        {/* Vertical road */}
        {scene.layout === 'T' ? (
          <rect x="126" y="130" width="108" height="130" fill="#3a3c41" />
        ) : (
          <rect x="126" y="0" width="108" height="260" fill="#3a3c41" />
        )}

        {/* Lane centre lines */}
        <line x1="0" y1="130" x2="116" y2="130" stroke="#fff" strokeWidth="3" strokeDasharray="12 10" opacity="0.8" />
        <line x1="244" y1="130" x2="360" y2="130" stroke="#fff" strokeWidth="3" strokeDasharray="12 10" opacity="0.8" />
        <line x1="180" y1="194" x2="180" y2="260" stroke="#fff" strokeWidth="3" strokeDasharray="12 10" opacity="0.8" />
        {scene.layout !== 'T' && (
          <line x1="180" y1="0" x2="180" y2="66" stroke="#fff" strokeWidth="3" strokeDasharray="12 10" opacity="0.8" />
        )}

        {/* Traffic circle centre island */}
        {scene.layout === 'circle' && (
          <g>
            <circle cx="180" cy="130" r="66" fill="#3a3c41" stroke="#fff" strokeWidth="2" strokeDasharray="8 8" opacity="0.5" />
            <circle cx="180" cy="130" r="30" fill="#4c6b47" stroke="#fff" strokeWidth="4" />
            <path
              d="M168 118 A 18 18 0 1 1 164 136"
              fill="none"
              stroke="#fff"
              strokeWidth="3"
              opacity="0.9"
            />
            <path d="M162 128 L166 140 L176 132 Z" fill="#fff" opacity="0.9" />
          </g>
        )}

        {/* Stop lines */}
        {(scene.controlType === 'fourway-stop' ||
          scene.controlType === 'robot-green' ||
          scene.controlType === 'dead-robot' ||
          scene.controlType === 'green-arrow') && (
          <g>
            <rect x="126" y="182" width="52" height="5" fill="#fff" />
            <rect x="182" y="73" width="52" height="5" fill="#fff" />
            <rect x="121" y="76" width="5" height="52" fill="#fff" />
            <rect x="234" y="132" width="5" height="52" fill="#fff" />
          </g>
        )}

        {/* 4-Way Stop mini octagon badges */}
        {scene.controlType === 'fourway-stop' && (
          <g>
            {[
              [112, 198],
              [248, 62],
              [112, 62],
              [248, 198],
            ].map(([cx, cy], i) => (
              <g key={i} transform={`translate(${cx}, ${cy})`}>
                <circle r="10" fill="#c8102e" stroke="#fff" strokeWidth="1.5" />
                <text y="3" textAnchor="middle" fill="#fff" fontSize="6" fontWeight="800">
                  STOP
                </text>
              </g>
            ))}
          </g>
        )}

        {/* Robot indicator */}
        {(scene.controlType === 'robot-green' ||
          scene.controlType === 'dead-robot' ||
          scene.controlType === 'green-arrow') && (
          <g transform="translate(106, 186)">
            <rect x="-8" y="-18" width="16" height="36" rx="4" fill="#18191c" stroke="#fff" strokeWidth="1" />
            <circle
              cx="0"
              cy="-10"
              r="3.5"
              fill={scene.controlType === 'green-arrow' ? '#c8102e' : '#3a2326'}
            />
            <circle cx="0" cy="0" r="3.5" fill="#3a3320" />
            <circle
              cx="0"
              cy="10"
              r="3.5"
              fill={
                scene.controlType === 'robot-green' || scene.controlType === 'green-arrow'
                  ? '#22c55e'
                  : '#1d2d22'
              }
            />
          </g>
        )}

        {/* Intent paths */}
        {scene.vehicles.map(
          (v) =>
            v.intentPath && (
              <path
                key={`path-${v.label}`}
                d={v.intentPath}
                fill="none"
                stroke="#f2c200"
                strokeWidth="3"
                strokeDasharray="6 5"
                markerEnd="url(#k53-arrow)"
                opacity="0.95"
              />
            )
        )}

        {/* Pedestrian */}
        {scene.pedestrian && (
          <g>
            <path
              d={scene.pedestrian.path}
              stroke="#fff"
              strokeWidth="2.5"
              strokeDasharray="4 4"
              opacity="0.85"
            />
            <circle cx={scene.pedestrian.x} cy={scene.pedestrian.y} r="7" fill="#f2c200" stroke="#17181b" strokeWidth="2" />
            <text
              x={scene.pedestrian.x}
              y={scene.pedestrian.y + 3}
              textAnchor="middle"
              fill="#17181b"
              fontSize="8"
              fontWeight="800"
            >
              P
            </text>
          </g>
        )}

        {/* Vehicles */}
        {scene.vehicles.map((v) => (
          <g key={v.label} transform={`translate(${v.x}, ${v.y}) rotate(${v.angle})`}>
            <rect
              x="-13"
              y="-22"
              width="26"
              height="44"
              rx="7"
              fill={v.color}
              stroke="#ffffff"
              strokeWidth="2"
            />
            {/* Windscreen */}
            <rect x="-9" y="-12" width="18" height="8" rx="2" fill="#1b1c1f" opacity="0.7" />
            {v.emergency && (
              <>
                <rect x="-8" y="-3" width="7" height="4" fill="#38bdf8" />
                <rect x="1" y="-3" width="7" height="4" fill="#f2c200" />
              </>
            )}
            <text
              x="0"
              y="11"
              textAnchor="middle"
              fill="#ffffff"
              fontSize={v.label.length > 1 ? '8' : '12'}
              fontWeight="800"
              fontFamily="Overpass, sans-serif"
              transform={`rotate(${-v.angle} 0 8)`}
            >
              {v.label}
            </text>
          </g>
        ))}

        {/* Arrival badges */}
        {scene.vehicles.map(
          (v) =>
            v.badge && (
              <g key={`badge-${v.label}`} transform={`translate(${v.x + 22}, ${v.y - 16})`}>
                <rect x="-13" y="-9" width="26" height="18" rx="9" fill="#f2c200" stroke="#17181b" strokeWidth="1.5" />
                <text y="4" textAnchor="middle" fill="#17181b" fontSize="9.5" fontWeight="800">
                  {v.badge}
                </text>
              </g>
            )
        )}

        {/* Keep-left badge */}
        <g transform="translate(8, 8)">
          <rect width="74" height="20" rx="10" fill="#2b2d31" opacity="0.88" />
          <text x="37" y="13.5" textAnchor="middle" fill="#f2c200" fontSize="9.5" fontWeight="700">
            SA KEEP LEFT
          </text>
        </g>
      </svg>
      <p className="mt-2 text-center text-xs font-medium text-muted">{scene.caption}</p>
    </div>
  );
}
