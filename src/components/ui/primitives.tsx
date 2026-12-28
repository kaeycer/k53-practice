import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-150 cursor-pointer active:translate-y-px disabled:opacity-45 disabled:cursor-not-allowed disabled:active:translate-y-0';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary: 'bg-sign-red text-white border border-sign-red hover:bg-sign-red-hover shadow-sm',
    secondary: 'bg-surface text-ink border border-line hover:border-muted/60 shadow-xs',
    ghost: 'bg-transparent text-ink hover:bg-surface-2 border border-transparent',
    danger: 'bg-bad text-white border border-bad hover:opacity-90 shadow-sm',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'min-h-9 px-3.5 text-sm',
    md: 'min-h-11 px-5 text-sm',
    lg: 'min-h-12 px-6 text-base',
  };

  return (
    <button
      type="button"
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-line bg-surface shadow-[0_1px_3px_rgba(0,0,0,0.04)] ${className}`}
    >
      {children}
    </div>
  );
}

export function ProgressBar({
  value,
  passMarkPct,
  colorClass = 'bg-good',
  className = '',
}: {
  value: number;
  passMarkPct?: number;
  colorClass?: string;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={`relative h-2.5 w-full overflow-hidden rounded-full bg-surface-2 ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${colorClass}`}
        style={{ width: `${clamped}%` }}
      />
      {passMarkPct !== undefined && (
        <div
          title={`Pass mark: ${passMarkPct}%`}
          className="absolute top-0 bottom-0 w-0.5 bg-ink/45"
          style={{ left: `${passMarkPct}%` }}
        />
      )}
    </div>
  );
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'good' | 'warn' | 'bad' | 'brand';
}) {
  const tones = {
    neutral: 'bg-surface-2 text-muted border-line',
    good: 'bg-good/12 text-good border-good/25',
    warn: 'bg-road-yellow/25 text-ink border-road-yellow/60',
    bad: 'bg-bad/12 text-bad border-bad/25',
    brand: 'bg-asphalt text-white border-asphalt',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="hidden rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] font-bold text-muted sm:inline-block">
      {children}
    </kbd>
  );
}
