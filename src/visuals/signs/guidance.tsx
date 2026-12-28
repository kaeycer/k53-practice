import { SIGN_COLORS, SignFrame } from './primitives';

const B = SIGN_COLORS.blue;
const G = SIGN_COLORS.green;
const BR = SIGN_COLORS.brown;

export function HospitalSign() {
  return (
    <SignFrame label="Blue square sign with white square and blue letter H">
      <rect x="14" y="14" width="172" height="172" rx="14" fill={B} />
      <rect x="40" y="40" width="120" height="120" rx="6" fill="#fff" />
      <text
        x="100"
        y="140"
        textAnchor="middle"
        fontFamily="Overpass, Arial, sans-serif"
        fontWeight="800"
        fontSize="110"
        fill={B}
      >
        H
      </text>
    </SignFrame>
  );
}

export function TouristSign() {
  return (
    <SignFrame viewBox="0 0 260 160" label="Brown rectangular tourist guidance sign">
      <rect x="10" y="16" width="240" height="128" rx="14" fill={BR} stroke="#fff" strokeWidth="5" />
      <path d="M52 108 L80 58 L108 108 Z" fill="#fff" />
      <path d="M82 108 L104 72 L126 108 Z" fill="#e5d5c8" />
      <text
        x="184"
        y="84"
        textAnchor="middle"
        fontFamily="Overpass, Arial, sans-serif"
        fontWeight="800"
        fontSize="24"
        fill="#fff"
      >
        NATURE
      </text>
      <text
        x="184"
        y="112"
        textAnchor="middle"
        fontFamily="Overpass, Arial, sans-serif"
        fontWeight="700"
        fontSize="20"
        fill="#fff"
      >
        RESERVE
      </text>
    </SignFrame>
  );
}

export function FreewayStartSign() {
  return (
    <SignFrame label="Green square freeway start sign with overpass symbol">
      <rect x="14" y="14" width="172" height="172" rx="14" fill={G} stroke="#fff" strokeWidth="4" />
      {/* Two lanes */}
      <path d="M56 162 L76 48 H94 L82 162 Z" fill="#fff" />
      <path d="M144 162 L124 48 H106 L118 162 Z" fill="#fff" />
      {/* Overpass bridge */}
      <rect x="34" y="88" width="132" height="16" fill={G} />
      <rect x="34" y="92" width="132" height="10" fill="#fff" />
    </SignFrame>
  );
}

export function OneWaySign() {
  return (
    <SignFrame viewBox="0 0 260 140" label="Blue rectangular sign with white arrow pointing right">
      <rect x="10" y="16" width="240" height="108" rx="12" fill={B} stroke="#fff" strokeWidth="4" />
      <path d="M44 70 H176" stroke="#fff" strokeWidth="22" strokeLinecap="round" />
      <path d="M164 38 L216 70 L164 102 Z" fill="#fff" />
    </SignFrame>
  );
}
