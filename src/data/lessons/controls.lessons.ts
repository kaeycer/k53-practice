import type { Lesson } from '../types';

export const CONTROLS_LESSONS: Lesson[] = [
  {
    id: 'controls',
    order: 21,
    section: 'controls',
    title: "The car's controls",
    summary: 'Manual pedals left to right: clutch, brake, accelerator (C, B, A). Tap the cockpit to explore every control.',
    visuals: [{ kind: 'controls', view: 'cockpit', numbered: true }],
    interactive: 'cockpit',
    body: [
      '**Manual car pedals, left to right: clutch, brake, accelerator.** Remember **C, B, A**.',
      '**Clutch (left foot):** disconnects the engine to change gear. **Brake (right foot):** slows and stops. **Accelerator (right foot):** engine power and speed.',
      '**Parking brake:** holds the car still once stopped, especially on hills. **Automatic:** only brake and accelerator, both with the right foot.',
      '**Dashboard gauges & warning lights:** speedometer shows km/h, rev counter shows RPM, and a red oil or temperature warning light means stop safely as soon as possible.',
    ],
  },
];
