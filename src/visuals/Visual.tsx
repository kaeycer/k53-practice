import type { VisualRef } from '../data/types';
import { CockpitDiagram } from './controls/CockpitDiagram';
import { PedalBox } from './controls/PedalBox';
import { IntersectionScene } from './intersection/IntersectionScene';
import { SIGN_REGISTRY } from './signs/registry';

export function Visual({
  visual,
  compact = false,
  interactive = false,
  transmission,
  onTransmissionChange,
}: {
  visual: VisualRef;
  compact?: boolean;
  interactive?: boolean;
  transmission?: 'manual' | 'auto';
  onTransmissionChange?: (t: 'manual' | 'auto') => void;
}) {
  if (visual.kind === 'sign') {
    const entry = SIGN_REGISTRY[visual.id];
    if (!entry) return null;
    const SignComp = entry.Component;
    const sizeClass = compact
      ? entry.wide
        ? 'w-28'
        : 'w-16'
      : entry.wide
        ? 'w-full max-w-[320px]'
        : 'w-full max-w-[180px]';

    return (
      <div className={`${sizeClass} drop-shadow-[0_6px_12px_rgba(0,0,0,0.16)]`}>
        <SignComp />
      </div>
    );
  }

  if (visual.kind === 'controls') {
    if (visual.view === 'pedals') {
      return (
        <PedalBox
          transmission={transmission ?? visual.transmission ?? 'manual'}
          highlight={visual.highlight}
        />
      );
    }
    return (
      <CockpitDiagram
        mode={interactive ? 'explore' : 'quiz'}
        highlight={visual.highlight}
        numbered={visual.numbered ?? true}
        transmission={transmission ?? visual.transmission ?? 'manual'}
        onTransmissionChange={onTransmissionChange}
      />
    );
  }

  if (visual.kind === 'intersection') {
    return <IntersectionScene scenario={visual.scenario} />;
  }

  return null;
}
