import type { ReactNode } from 'react';

export const SIGN_COLORS = {
  red: '#c8102e',
  blue: '#1f5fbf',
  yellow: '#f2c200',
  green: '#0f7a3d',
  brown: '#7a4b2a',
  asphalt: '#2b2d31',
  roadSurface: '#3a3c41',
  ink: '#111111',
  white: '#ffffff',
} as const;

export function SignFrame({
  children,
  viewBox = '0 0 200 200',
  label = 'Road sign',
  className,
}: {
  children: ReactNode;
  viewBox?: string;
  label?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className={className ?? 'h-auto w-full'}
    >
      {children}
    </svg>
  );
}

export function WarningTriangle({
  children,
  temporary = false,
  label = 'Triangular warning sign',
}: {
  children: ReactNode;
  temporary?: boolean;
  label?: string;
}) {
  return (
    <SignFrame label={label}>
      <path
        d="M100 14 L190 172 L10 172 Z"
        fill={temporary ? SIGN_COLORS.yellow : SIGN_COLORS.white}
        stroke={SIGN_COLORS.red}
        strokeWidth="16"
        strokeLinejoin="round"
      />
      {children}
    </SignFrame>
  );
}

export function ProhibitionDisc({
  children,
  ring = true,
  slash = false,
  label = 'Round prohibition sign',
}: {
  children: ReactNode;
  ring?: boolean;
  slash?: boolean;
  label?: string;
}) {
  return (
    <SignFrame label={label}>
      <circle
        cx="100"
        cy="100"
        r="88"
        fill={SIGN_COLORS.white}
        stroke={ring ? SIGN_COLORS.red : 'none'}
        strokeWidth="18"
      />
      {children}
      {slash && (
        <path
          d="M44 44 L156 156"
          stroke={SIGN_COLORS.red}
          strokeWidth="16"
          strokeLinecap="round"
        />
      )}
    </SignFrame>
  );
}

export function CommandDisc({
  children,
  label = 'Round blue command sign',
}: {
  children: ReactNode;
  label?: string;
}) {
  return (
    <SignFrame label={label}>
      <circle cx="100" cy="100" r="90" fill={SIGN_COLORS.blue} />
      {children}
    </SignFrame>
  );
}

export function RoadFrame({
  children,
  label = 'Road surface marking',
}: {
  children: ReactNode;
  label?: string;
}) {
  return (
    <SignFrame viewBox="0 0 320 180" label={label}>
      <rect width="320" height="180" rx="8" fill={SIGN_COLORS.roadSurface} />
      {children}
    </SignFrame>
  );
}
