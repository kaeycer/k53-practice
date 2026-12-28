import { SIGN_COLORS, SignFrame, WarningTriangle } from './primitives';

const R = SIGN_COLORS.red;

export function CrossroadsSign() {
  return (
    <WarningTriangle label="Warning triangle with cross symbol">
      <path d="M100 72v84M64 122h72" stroke="#111" strokeWidth="16" />
    </WarningTriangle>
  );
}

export function TJunctionSign() {
  return (
    <WarningTriangle label="Warning triangle with T-shaped symbol">
      <path d="M100 156v-52M62 104h76" stroke="#111" strokeWidth="16" />
    </WarningTriangle>
  );
}

export function CurveSign() {
  return (
    <WarningTriangle label="Warning triangle with arrow curving right">
      <path d="M86 158 V118 Q86 96 108 88 L122 82" fill="none" stroke="#111" strokeWidth="14" />
      <path d="M114 66 L140 76 L124 98 Z" fill="#111" />
    </WarningTriangle>
  );
}

export function TempCurveSign() {
  return (
    <WarningTriangle temporary label="Yellow temporary warning triangle with arrow curving right">
      <path d="M86 158 V118 Q86 96 108 88 L122 82" fill="none" stroke="#111" strokeWidth="14" />
      <path d="M114 66 L140 76 L124 98 Z" fill="#111" />
    </WarningTriangle>
  );
}

export function RobotAheadSign() {
  return (
    <WarningTriangle label="Warning triangle with three-light traffic signal">
      <rect x="84" y="70" width="32" height="88" rx="8" fill="#111" />
      <circle cx="100" cy="88" r="9" fill={R} />
      <circle cx="100" cy="114" r="9" fill="#f2c200" />
      <circle cx="100" cy="140" r="9" fill="#1aa34a" />
    </WarningTriangle>
  );
}

export function ChildrenSign() {
  return (
    <WarningTriangle label="Warning triangle with two children walking">
      <circle cx="84" cy="96" r="8" fill="#111" />
      <path d="M84 106 L80 132 L70 156 M84 114 L94 134 L98 156 M82 112 L68 124" stroke="#111" strokeWidth="7" strokeLinecap="round" fill="none" />
      <circle cx="118" cy="104" r="7" fill="#111" />
      <path d="M118 112 L114 134 L108 156 M118 118 L126 138 L130 156 M116 118 L100 124" stroke="#111" strokeWidth="6.5" strokeLinecap="round" fill="none" />
    </WarningTriangle>
  );
}

export function RailwaySign() {
  return (
    <WarningTriangle label="Warning triangle with steam train silhouette">
      <rect x="64" y="114" width="70" height="28" rx="4" fill="#111" />
      <rect x="108" y="96" width="24" height="20" rx="2" fill="#111" />
      <rect x="74" y="96" width="12" height="20" fill="#111" />
      <circle cx="76" cy="148" r="7" fill="#111" />
      <circle cx="98" cy="148" r="7" fill="#111" />
      <circle cx="122" cy="148" r="7" fill="#111" />
      <circle cx="84" cy="82" r="6" fill="#444" />
      <circle cx="96" cy="74" r="8" fill="#444" />
    </WarningTriangle>
  );
}

export function ChevronsSign() {
  return (
    <SignFrame viewBox="0 0 320 120" label="Red and white chevron hazard marker board">
      <rect x="8" y="14" width="304" height="92" rx="8" fill={R} stroke="#fff" strokeWidth="4" />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${44 + i * 86} 26 L${84 + i * 86} 60 L${44 + i * 86} 94 L${76 + i * 86} 94 L${116 + i * 86} 60 L${76 + i * 86} 26 Z`}
          fill="#fff"
        />
      ))}
    </SignFrame>
  );
}

export function RoadworksSign() {
  return (
    <WarningTriangle temporary label="Yellow temporary warning triangle with worker digging">
      <circle cx="108" cy="88" r="9" fill="#111" />
      <path d="M104 100 L96 128 L86 154 M104 108 L118 130 L122 154 M102 106 L80 122 L66 146" stroke="#111" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M54 156 Q68 134 82 156 Z" fill="#111" />
    </WarningTriangle>
  );
}

export function SpeedHumpSign() {
  return (
    <WarningTriangle label="Warning triangle with raised hump in road">
      <rect x="50" y="144" width="100" height="10" fill="#111" />
      <path d="M68 146 Q100 104 132 146 Z" fill="#111" />
    </WarningTriangle>
  );
}

export function RoadNarrowsSign() {
  return (
    <WarningTriangle label="Warning triangle with road lines narrowing from both sides">
      <path d="M74 156 L74 128 L88 106 L88 80" stroke="#111" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M126 156 L126 128 L112 106 L112 80" stroke="#111" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </WarningTriangle>
  );
}

export function MiniCircleSign() {
  return (
    <WarningTriangle label="Warning triangle with circular arrows">
      <circle cx="100" cy="122" r="24" fill="none" stroke="#111" strokeWidth="10" strokeDasharray="34 16" />
      <path d="M100 88 L114 98 L98 106 Z" fill="#111" />
      <path d="M128 132 L114 142 L114 124 Z" fill="#111" />
      <path d="M72 128 L80 112 L88 128 Z" fill="#111" />
    </WarningTriangle>
  );
}

export function AnimalsSign() {
  return (
    <WarningTriangle label="Warning triangle with silhouette of leaping antelope">
      <path
        d="M72 134 Q90 114 114 112 L126 94 L138 92 M122 96 L116 78 M126 96 L130 78 M82 128 L70 156 M106 120 L122 152"
        stroke="#111"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </WarningTriangle>
  );
}

export function SlipperySign() {
  return (
    <WarningTriangle label="Warning triangle with car skidding">
      <rect x="78" y="84" width="44" height="24" rx="5" fill="#111" />
      <rect x="86" y="74" width="28" height="14" rx="3" fill="#111" />
      <path d="M84 114 Q70 128 88 140 Q100 148 84 158" stroke="#111" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M116 114 Q102 128 120 140 Q132 148 116 158" stroke="#111" strokeWidth="7" fill="none" strokeLinecap="round" />
    </WarningTriangle>
  );
}
