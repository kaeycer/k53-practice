import { useState } from 'react';
import type { ControlId } from '../../data/types';
import { CONTROL_BY_ID, CONTROLS_MAP, type ControlInfo } from './controlsMap';

interface CockpitDiagramProps {
  mode?: 'explore' | 'quiz';
  highlight?: ControlId;
  numbered?: boolean;
  transmission?: 'manual' | 'auto';
  onTransmissionChange?: (t: 'manual' | 'auto') => void;
}

export function CockpitDiagram({
  mode = 'quiz',
  highlight,
  numbered = true,
  transmission = 'manual',
  onTransmissionChange,
}: CockpitDiagramProps) {
  const [selected, setSelected] = useState<ControlInfo | null>(
    mode === 'explore' ? CONTROL_BY_ID.clutch : null
  );

  const visibleControls =
    transmission === 'auto'
      ? CONTROLS_MAP.filter((c) => c.id !== 'clutch')
      : CONTROLS_MAP;

  return (
    <div className="w-full space-y-3">
      {mode === 'explore' && onTransmissionChange && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-wide text-muted uppercase">
            SA Right-Hand Drive Cockpit — tap any number
          </span>
          <div className="inline-flex rounded-full border border-line bg-surface p-0.5 text-xs font-semibold">
            {(['manual', 'auto'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  onTransmissionChange(t);
                  if (t === 'auto' && selected?.id === 'clutch') {
                    setSelected(CONTROL_BY_ID.brake);
                  }
                }}
                className={`rounded-full px-3 py-1 transition ${
                  transmission === t
                    ? 'bg-asphalt text-white'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {t === 'manual' ? 'Manual (C-B-A)' : 'Automatic (B-A)'}
              </button>
            ))}
          </div>
        </div>
      )}

      <svg
        viewBox="0 0 640 380"
        role="img"
        aria-label="South African right-hand-drive vehicle cockpit diagram"
        className="h-auto w-full rounded-xl bg-[#24262b] shadow-inner"
      >
        {/* Windscreen & interior frame */}
        <path d="M24 72 Q320 46 616 72 L616 20 Q320 4 24 20 Z" fill="#32363e" />
        {/* Rear-view mirror */}
        <rect x="266" y="22" width="108" height="24" rx="8" fill="#18191c" stroke="#6c727f" strokeWidth="2" />

        {/* Dashboard body */}
        <path d="M20 74 Q320 56 620 74 L620 266 Q460 282 320 272 Q160 282 20 266 Z" fill="#2d3036" stroke="#454952" strokeWidth="2" />

        {/* Passenger glovebox (left side in RHD) */}
        <rect x="44" y="138" width="142" height="72" rx="10" fill="#23252a" stroke="#3f434c" strokeWidth="1.5" />
        <line x1="88" y1="154" x2="142" y2="154" stroke="#5a5f6b" strokeWidth="4" strokeLinecap="round" />

        {/* Centre console */}
        <rect x="214" y="96" width="104" height="270" rx="14" fill="#1e2024" stroke="#454952" strokeWidth="2" />
        {/* Hazard button */}
        <rect x="248" y="122" width="36" height="28" rx="6" fill="#c8102e" />
        <path d="M266 128 L276 144 L256 144 Z" fill="none" stroke="#fff" strokeWidth="2" />
        {/* Climate / demister */}
        <rect x="234" y="168" width="64" height="36" rx="6" fill="#2d3036" stroke="#525660" strokeWidth="1.5" />
        <path d="M254 192 Q254 180 266 180 Q278 180 278 192" fill="none" stroke="#f2c200" strokeWidth="2" />

        {/* Gear lever */}
        <rect x="238" y="228" width="56" height="68" rx="10" fill="#151619" stroke="#454952" strokeWidth="1.5" />
        <circle cx="266" cy="262" r="16" fill="#3a3d45" stroke="#8b909c" strokeWidth="2" />
        <text x="266" y="266" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800" fontFamily="Overpass, sans-serif">
          {transmission === 'manual' ? '1-5 R' : 'PRND'}
        </text>

        {/* Handbrake */}
        <rect x="256" y="308" width="20" height="48" rx="6" fill="#3a3d45" stroke="#7d828e" strokeWidth="2" />

        {/* Instrument binnacle (right side in RHD) */}
        <path d="M356 154 Q458 64 560 154 Z" fill="#17191c" stroke="#4f5460" strokeWidth="2" />
        {/* Speedometer */}
        <circle cx="424" cy="118" r="24" fill="#101215" stroke="#6c727f" strokeWidth="2" />
        <line x1="424" y1="118" x2="436" y2="104" stroke="#c8102e" strokeWidth="2.5" strokeLinecap="round" />
        {/* Rev counter */}
        <circle cx="492" cy="118" r="24" fill="#101215" stroke="#6c727f" strokeWidth="2" />
        <line x1="492" y1="118" x2="506" y2="112" stroke="#f2c200" strokeWidth="2.5" strokeLinecap="round" />
        {/* Warning light bar */}
        <rect x="434" y="84" width="48" height="14" rx="4" fill="#111" />
        <circle cx="445" cy="91" r="3" fill="#c8102e" />
        <circle cx="458" cy="91" r="3" fill="#f2c200" />
        <circle cx="471" cy="91" r="3" fill="#4cc27e" />

        {/* Stalks */}
        <rect x="358" y="190" width="44" height="10" rx="5" fill="#4d515c" />
        <rect x="514" y="190" width="46" height="10" rx="5" fill="#4d515c" />
        <rect x="538" y="228" width="38" height="10" rx="5" fill="#4d515c" />
        {/* Ignition */}
        <circle cx="526" cy="256" r="10" fill="#191b1f" stroke="#7d828e" strokeWidth="2" />

        {/* Steering wheel */}
        <circle cx="458" cy="196" r="64" fill="none" stroke="#141518" strokeWidth="14" />
        <circle cx="458" cy="196" r="64" fill="none" stroke="#3f434c" strokeWidth="2" />
        <line x1="398" y1="196" x2="518" y2="196" stroke="#181a1e" strokeWidth="12" />
        <line x1="458" y1="196" x2="458" y2="258" stroke="#181a1e" strokeWidth="12" />
        <circle cx="458" cy="204" r="22" fill="#23252a" stroke="#525660" strokeWidth="2" />

        {/* Footwell & Pedals */}
        <rect x="366" y="286" width="184" height="80" rx="12" fill="#16181c" stroke="#3b3e47" strokeWidth="1.5" />
        {transmission === 'manual' && (
          <g>
            <rect x="388" y="308" width="32" height="44" rx="6" fill="#454952" stroke="#8b909c" strokeWidth="2" />
            <text x="404" y="362" textAnchor="middle" fill="#a9adb4" fontSize="11" fontWeight="700" fontFamily="Overpass, sans-serif">
              C
            </text>
          </g>
        )}
        <g>
          <rect
            x={transmission === 'auto' ? 426 : 442}
            y="308"
            width={transmission === 'auto' ? 46 : 32}
            height="44"
            rx="6"
            fill="#454952"
            stroke="#8b909c"
            strokeWidth="2"
          />
          <text x="458" y="362" textAnchor="middle" fill="#a9adb4" fontSize="11" fontWeight="700" fontFamily="Overpass, sans-serif">
            B
          </text>
        </g>
        <g>
          <rect x="498" y="302" width="28" height="50" rx="6" fill="#454952" stroke="#8b909c" strokeWidth="2" />
          <text x="512" y="362" textAnchor="middle" fill="#a9adb4" fontSize="11" fontWeight="700" fontFamily="Overpass, sans-serif">
            A
          </text>
        </g>

        {/* Interactive / Highlighted Numbered Badges */}
        {visibleControls.map((ctrl) => {
          const isHighlighted = highlight === ctrl.id;
          const isSelected = mode === 'explore' && selected?.id === ctrl.id;
          const showBadge = numbered || isHighlighted || mode === 'explore';
          if (!showBadge) return null;

          const fill = isHighlighted || isSelected ? '#f2c200' : '#c8102e';
          const textFill = isHighlighted || isSelected ? '#17181b' : '#ffffff';

          return (
            <g
              key={ctrl.id}
              role={mode === 'explore' ? 'button' : undefined}
              tabIndex={mode === 'explore' ? 0 : undefined}
              aria-label={mode === 'explore' ? `${ctrl.num}: ${ctrl.name}` : `Control ${ctrl.num}`}
              onClick={mode === 'explore' ? () => setSelected(ctrl) : undefined}
              onKeyDown={
                mode === 'explore'
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelected(ctrl);
                      }
                    }
                  : undefined
              }
              className={mode === 'explore' ? 'cursor-pointer focus:outline-none' : undefined}
            >
              {(isHighlighted || isSelected) && (
                <circle cx={ctrl.cx} cy={ctrl.cy} r="20" fill="#f2c200" opacity="0.28" />
              )}
              <circle
                cx={ctrl.cx}
                cy={ctrl.cy}
                r="13"
                fill={fill}
                stroke="#ffffff"
                strokeWidth="2"
              />
              <text
                x={ctrl.cx}
                y={ctrl.cy + 4}
                textAnchor="middle"
                fill={textFill}
                fontSize="11"
                fontWeight="800"
                fontFamily="Overpass, sans-serif"
              >
                {ctrl.num}
              </text>
            </g>
          );
        })}
      </svg>

      {mode === 'explore' && selected && (
        <div className="rounded-xl border border-line bg-surface p-3.5 text-sm shadow-xs">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-road-yellow text-xs font-extrabold text-asphalt">
              {selected.num}
            </span>
            <strong className="text-base font-bold text-ink">{selected.name}</strong>
            <span className="ml-auto rounded-full bg-surface-2 px-2.5 py-0.5 text-xs font-semibold text-muted">
              {selected.operatedBy}
            </span>
          </div>
          <p className="mt-1.5 text-muted">{selected.usage}</p>
        </div>
      )}
    </div>
  );
}
