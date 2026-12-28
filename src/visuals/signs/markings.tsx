import { RoadFrame } from './primitives';

export function SolidLineMarking() {
  return (
    <RoadFrame label="Road with solid white centre line">
      <rect x="0" y="86" width="320" height="8" fill="#fff" />
      <rect x="0" y="14" width="320" height="5" fill="#fff" opacity=".7" />
      <rect x="0" y="161" width="320" height="5" fill="#fff" opacity=".7" />
    </RoadFrame>
  );
}

export function BrokenLineMarking() {
  return (
    <RoadFrame label="Road with broken white centre line">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={i * 56 + 6} y="86" width="34" height="8" fill="#fff" />
      ))}
      <rect x="0" y="14" width="320" height="5" fill="#fff" opacity=".7" />
      <rect x="0" y="161" width="320" height="5" fill="#fff" opacity=".7" />
    </RoadFrame>
  );
}

export function YellowEdgeMarking() {
  return (
    <RoadFrame label="Road with solid yellow line on the left edge">
      <rect x="0" y="0" width="320" height="34" fill="#55585e" />
      <rect x="0" y="34" width="320" height="7" fill="#f2c200" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={i * 56 + 6} y="108" width="34" height="7" fill="#fff" />
      ))}
    </RoadFrame>
  );
}

export function ZebraMarking() {
  return (
    <RoadFrame label="Road with white pedestrian crossing stripes">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={52 + i * 32} y="20" width="18" height="140" fill="#fff" />
      ))}
    </RoadFrame>
  );
}

export function PaintedIslandMarking() {
  return (
    <RoadFrame label="Road with painted diagonal island stripes">
      <path d="M0 60 H120 L250 90 L120 120 H0" fill="none" stroke="#fff" strokeWidth="6" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M${132 + i * 22} 68 L${112 + i * 22} 112`}
          stroke="#fff"
          strokeWidth="7"
        />
      ))}
      <path d="M0 90 H30 M60 90 H90" stroke="#fff" strokeWidth="5" />
    </RoadFrame>
  );
}

export function StopLineMarking() {
  return (
    <RoadFrame label="Solid white line painted across a lane">
      <rect x="0" y="14" width="320" height="5" fill="#fff" opacity=".6" />
      <rect x="0" y="161" width="320" height="5" fill="#fff" opacity=".6" />
      <rect x="196" y="19" width="16" height="142" fill="#fff" />
      <path d="M90 90 H156" stroke="#fff" strokeWidth="8" strokeDasharray="14 10" opacity=".5" />
    </RoadFrame>
  );
}

export function YieldLineMarking() {
  return (
    <RoadFrame label="Broken white yield line painted across a lane">
      <rect x="0" y="14" width="320" height="5" fill="#fff" opacity=".6" />
      <rect x="0" y="161" width="320" height="5" fill="#fff" opacity=".6" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="198" y={24 + i * 28} width="12" height="18" fill="#fff" />
      ))}
      {/* Yield triangle on road */}
      <path d="M132 68 L132 112 L176 90 Z" fill="none" stroke="#fff" strokeWidth="6" />
    </RoadFrame>
  );
}

export function LaneArrowsMarking() {
  return (
    <RoadFrame label="White directional arrows painted inside lanes">
      <rect x="0" y="88" width="320" height="5" fill="#fff" opacity=".8" />
      {/* Top lane: straight */}
      <path d="M110 46 H200" stroke="#fff" strokeWidth="10" />
      <path d="M194 30 L226 46 L194 62 Z" fill="#fff" />
      {/* Bottom lane: turn right */}
      <path d="M110 134 H174 V152" stroke="#fff" strokeWidth="10" fill="none" />
      <path d="M158 148 L174 172 L190 148 Z" fill="#fff" />
    </RoadFrame>
  );
}
