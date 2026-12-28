import { SIGN_COLORS, SignFrame } from './primitives';

const R = SIGN_COLORS.red;

export function RobotAmberSign() {
  return (
    <SignFrame label="Traffic light showing steady amber light">
      <rect x="62" y="10" width="76" height="180" rx="18" fill="#2b2d31" />
      <circle cx="100" cy="48" r="22" fill="#4a2228" />
      <circle cx="100" cy="100" r="22" fill="#f2c200" />
      <circle cx="100" cy="152" r="22" fill="#1d3a26" />
    </SignFrame>
  );
}

export function RobotArrowSign() {
  return (
    <SignFrame label="Traffic light showing red light with green right-turn arrow">
      <rect x="62" y="10" width="76" height="180" rx="18" fill="#2b2d31" />
      <circle cx="100" cy="48" r="22" fill={R} />
      <circle cx="100" cy="100" r="22" fill="#3d3320" />
      <circle cx="100" cy="152" r="22" fill="#11231a" />
      <path d="M86 152h22" stroke="#22c55e" strokeWidth="8" />
      <path d="M104 140l14 12-14 12z" fill="#22c55e" />
    </SignFrame>
  );
}
