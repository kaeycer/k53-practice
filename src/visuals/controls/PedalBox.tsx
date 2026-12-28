import type { ControlId } from '../../data/types';

export function PedalBox({
  transmission = 'manual',
  highlight,
}: {
  transmission?: 'manual' | 'auto';
  highlight?: ControlId;
}) {
  const isManual = transmission === 'manual';

  return (
    <svg
      viewBox="0 0 320 170"
      role="img"
      aria-label={isManual ? 'Manual car pedal layout: clutch, brake, accelerator' : 'Automatic car pedal layout: brake and accelerator'}
      className="h-auto w-full max-w-[320px] rounded-xl bg-[#24262b] p-2"
    >
      <text
        x="160"
        y="22"
        textAnchor="middle"
        fill="#cfd1d4"
        fontSize="12"
        fontWeight="700"
        fontFamily="Overpass, sans-serif"
      >
        {isManual ? 'MANUAL PEDALS (LEFT → RIGHT)' : 'AUTOMATIC PEDALS (NO CLUTCH)'}
      </text>

      {isManual && (
        <g>
          <rect
            x="42"
            y="42"
            width="58"
            height="76"
            rx="10"
            fill={highlight === 'clutch' ? '#f2c200' : '#454952'}
            stroke="#fff"
            strokeWidth="2.5"
          />
          <text
            x="71"
            y="88"
            textAnchor="middle"
            fill={highlight === 'clutch' ? '#17181b' : '#fff'}
            fontSize="24"
            fontWeight="800"
            fontFamily="Overpass, sans-serif"
          >
            C
          </text>
          <text x="71" y="140" textAnchor="middle" fill="#a9adb4" fontSize="11" fontWeight="700">
            Left foot
          </text>
        </g>
      )}

      <g>
        <rect
          x={isManual ? 131 : 86}
          y="42"
          width={isManual ? 58 : 82}
          height="76"
          rx="10"
          fill={highlight === 'brake' ? '#f2c200' : '#454952'}
          stroke="#fff"
          strokeWidth="2.5"
        />
        <text
          x={isManual ? 160 : 127}
          y="88"
          textAnchor="middle"
          fill={highlight === 'brake' ? '#17181b' : '#fff'}
          fontSize="24"
          fontWeight="800"
          fontFamily="Overpass, sans-serif"
        >
          B
        </text>
        <text
          x={isManual ? 160 : 127}
          y="140"
          textAnchor="middle"
          fill="#a9adb4"
          fontSize="11"
          fontWeight="700"
        >
          Right foot
        </text>
      </g>

      <g>
        <rect
          x={isManual ? 222 : 196}
          y="36"
          width="48"
          height="84"
          rx="10"
          fill={highlight === 'accelerator' ? '#f2c200' : '#454952'}
          stroke="#fff"
          strokeWidth="2.5"
        />
        <text
          x={isManual ? 246 : 220}
          y="86"
          textAnchor="middle"
          fill={highlight === 'accelerator' ? '#17181b' : '#fff'}
          fontSize="24"
          fontWeight="800"
          fontFamily="Overpass, sans-serif"
        >
          A
        </text>
        <text
          x={isManual ? 246 : 220}
          y="140"
          textAnchor="middle"
          fill="#a9adb4"
          fontSize="11"
          fontWeight="700"
        >
          Right foot
        </text>
      </g>
    </svg>
  );
}
