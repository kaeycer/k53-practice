import { CommandDisc, ProhibitionDisc, SIGN_COLORS, SignFrame } from './primitives';

const R = SIGN_COLORS.red;
const B = SIGN_COLORS.blue;

export function StopSign() {
  return (
    <SignFrame label="Red octagonal road sign">
      <path
        d="M62 8h76l54 54v76l-54 54H62L8 138V62z"
        fill={R}
        stroke="#fff"
        strokeWidth="6"
      />
      <text
        x="100"
        y="118"
        textAnchor="middle"
        fontFamily="Overpass, Arial, sans-serif"
        fontWeight="800"
        fontSize="52"
        fill="#fff"
      >
        STOP
      </text>
    </SignFrame>
  );
}

export function FourWayStopSign() {
  return (
    <SignFrame label="Red octagonal sign with supplementary plate">
      <path
        d="M62 4h76l50 50v70l-50 50H62L12 124V54z"
        fill={R}
        stroke="#fff"
        strokeWidth="6"
      />
      <text
        x="100"
        y="108"
        textAnchor="middle"
        fontFamily="Overpass, Arial, sans-serif"
        fontWeight="800"
        fontSize="48"
        fill="#fff"
      >
        STOP
      </text>
      <rect x="44" y="176" width="112" height="22" rx="3" fill="#fff" stroke="#111" strokeWidth="3" />
      <text
        x="100"
        y="194"
        textAnchor="middle"
        fontFamily="Overpass, Arial, sans-serif"
        fontWeight="800"
        fontSize="19"
        fill="#111"
      >
        4-WAY
      </text>
    </SignFrame>
  );
}

export function YieldSign() {
  return (
    <SignFrame label="Inverted white triangle with red border">
      <path
        d="M10 22 L190 22 L100 178 Z"
        fill="#fff"
        stroke={R}
        strokeWidth="18"
        strokeLinejoin="round"
      />
    </SignFrame>
  );
}

export function NoEntrySign() {
  return (
    <SignFrame label="Red circular sign with horizontal white bar">
      <circle cx="100" cy="100" r="90" fill={R} />
      <rect x="36" y="84" width="128" height="32" rx="2" fill="#fff" />
    </SignFrame>
  );
}

export function Speed60Sign() {
  return (
    <ProhibitionDisc label="White circle with red ring and number 60">
      <text
        x="100"
        y="128"
        textAnchor="middle"
        fontFamily="Overpass, Arial, sans-serif"
        fontWeight="800"
        fontSize="78"
        fill="#111"
      >
        60
      </text>
    </ProhibitionDisc>
  );
}

export function NoParkSign() {
  return (
    <ProhibitionDisc slash label="White circle with red ring, letter P, and red slash">
      <text
        x="100"
        y="134"
        textAnchor="middle"
        fontFamily="Overpass, Arial, sans-serif"
        fontWeight="800"
        fontSize="96"
        fill="#111"
      >
        P
      </text>
    </ProhibitionDisc>
  );
}

export function NoStopSign() {
  return (
    <ProhibitionDisc slash label="White circle with red ring, letter S, and red slash">
      <text
        x="100"
        y="134"
        textAnchor="middle"
        fontFamily="Overpass, Arial, sans-serif"
        fontWeight="800"
        fontSize="96"
        fill="#111"
      >
        S
      </text>
    </ProhibitionDisc>
  );
}

export function NoUTurnSign() {
  return (
    <ProhibitionDisc slash label="Red-ring sign with crossed U-shaped arrow">
      <path
        d="M80 150 V92 Q80 62 104 62 Q128 62 128 92 V112"
        fill="none"
        stroke="#111"
        strokeWidth="14"
      />
      <path d="M112 108 L144 108 L128 136 Z" fill="#111" />
    </ProhibitionDisc>
  );
}

export function NoOvertakeSign() {
  return (
    <ProhibitionDisc slash label="Red-ring sign with two side-by-side car silhouettes">
      {/* Left car (red/overtaking) */}
      <rect x="46" y="88" width="44" height="32" rx="6" fill={R} />
      <rect x="54" y="76" width="28" height="16" rx="4" fill={R} />
      <rect x="52" y="118" width="10" height="12" rx="2" fill={R} />
      <rect x="74" y="118" width="10" height="12" rx="2" fill={R} />
      {/* Right car (black) */}
      <rect x="110" y="88" width="44" height="32" rx="6" fill="#111" />
      <rect x="118" y="76" width="28" height="16" rx="4" fill="#111" />
      <rect x="116" y="118" width="10" height="12" rx="2" fill="#111" />
      <rect x="138" y="118" width="10" height="12" rx="2" fill="#111" />
    </ProhibitionDisc>
  );
}

export function NoLeftTurnSign() {
  return (
    <ProhibitionDisc slash label="Red-ring sign with crossed left-turn arrow">
      <path d="M122 152 V92 Q122 76 106 76 H76" fill="none" stroke="#111" strokeWidth="15" />
      <path d="M84 56 L54 76 L84 96 Z" fill="#111" />
    </ProhibitionDisc>
  );
}

export function NoRightTurnSign() {
  return (
    <ProhibitionDisc slash label="Red-ring sign with crossed right-turn arrow">
      <path d="M78 152 V92 Q78 76 94 76 H124" fill="none" stroke="#111" strokeWidth="15" />
      <path d="M116 56 L146 76 L116 96 Z" fill="#111" />
    </ProhibitionDisc>
  );
}

export function NoHornSign() {
  return (
    <ProhibitionDisc slash label="Red-ring sign with crossed horn symbol">
      <path d="M52 104 L92 94 L132 74 V126 L92 106 L52 104 Z" fill="#111" />
      <ellipse cx="136" cy="100" rx="8" ry="24" fill="#111" />
      <circle cx="54" cy="100" r="10" fill="#111" />
    </ProhibitionDisc>
  );
}

export function KeepLeftSign() {
  return (
    <CommandDisc label="Blue circle with white arrow pointing down-left">
      <path d="M136 64 L78 122" stroke="#fff" strokeWidth="20" strokeLinecap="round" />
      <path d="M58 142 L60 98 L102 140 Z" fill="#fff" />
    </CommandDisc>
  );
}

export function MinSpeedSign() {
  return (
    <CommandDisc label="Blue circle with white number 40">
      <text
        x="100"
        y="128"
        textAnchor="middle"
        fontFamily="Overpass, Arial, sans-serif"
        fontWeight="800"
        fontSize="78"
        fill="#fff"
      >
        40
      </text>
    </CommandDisc>
  );
}

export function PedestrianOnlySign() {
  return (
    <CommandDisc label="Blue circle with white walking pedestrian figure">
      <circle cx="102" cy="52" r="13" fill="#fff" />
      <path
        d="M98 70 L92 110 L74 152 M100 76 L114 108 L128 152 M96 80 L74 102 M102 80 L126 98"
        stroke="#fff"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </CommandDisc>
  );
}

export function DerestrictSign() {
  return (
    <SignFrame label="Greyed-out 60 sign with black diagonal bar">
      <circle cx="100" cy="100" r="88" fill="#fff" stroke="#8a8d93" strokeWidth="10" />
      <text
        x="100"
        y="128"
        textAnchor="middle"
        fontFamily="Overpass, Arial, sans-serif"
        fontWeight="800"
        fontSize="78"
        fill="#9a9da3"
      >
        60
      </text>
      <path d="M48 152 L152 48" stroke="#111" strokeWidth="14" strokeLinecap="round" />
    </SignFrame>
  );
}

export function BusLaneSign() {
  return (
    <SignFrame label="Blue rectangular reservation sign with white bus symbol">
      <rect x="20" y="14" width="160" height="172" rx="14" fill={B} />
      <rect x="52" y="38" width="96" height="74" rx="12" fill="#fff" />
      <rect x="64" y="50" width="72" height="30" rx="4" fill={B} />
      <circle cx="72" cy="96" r="7" fill={B} />
      <circle cx="128" cy="96" r="7" fill={B} />
      <rect x="60" y="110" width="16" height="14" rx="3" fill="#fff" />
      <rect x="124" y="110" width="16" height="14" rx="3" fill="#fff" />
      <text
        x="100"
        y="162"
        textAnchor="middle"
        fontFamily="Overpass, Arial, sans-serif"
        fontWeight="800"
        fontSize="26"
        fill="#fff"
      >
        BUS ONLY
      </text>
    </SignFrame>
  );
}
