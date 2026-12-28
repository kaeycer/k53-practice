import type { ControlId } from '../../data/types';

export interface ControlInfo {
  id: ControlId;
  num: number;
  name: string;
  operatedBy: string;
  usage: string;
  cx: number;
  cy: number;
}

/**
 * Right-hand-drive (South Africa) cockpit control hotspots (viewBox 0 0 640 380).
 */
export const CONTROLS_MAP: ControlInfo[] = [
  {
    id: 'mirror',
    num: 16,
    name: 'Rear-view mirror',
    operatedBy: 'Eyes (check every 5–8 s)',
    usage: 'Shows traffic behind you. Always check before braking, turning, or changing lanes.',
    cx: 320,
    cy: 34,
  },
  {
    id: 'steering',
    num: 1,
    name: 'Steering wheel',
    operatedBy: 'Both hands (9-and-3 or 10-and-2)',
    usage: 'Controls the direction of the front wheels.',
    cx: 458,
    cy: 176,
  },
  {
    id: 'hooter',
    num: 2,
    name: 'Hooter (horn)',
    operatedBy: 'Thumb / palm on wheel centre',
    usage: 'Warn other road users of danger only — never out of impatience.',
    cx: 458,
    cy: 214,
  },
  {
    id: 'indicator',
    num: 3,
    name: 'Indicator stalk',
    operatedBy: 'Right hand (RHD cars)',
    usage: 'Signal turns and lane changes in good time.',
    cx: 544,
    cy: 196,
  },
  {
    id: 'lights',
    num: 4,
    name: 'Light / dip switch',
    operatedBy: 'Right hand stalk or dash dial',
    usage: 'Switches parking lights, dipped beam (45 m), and bright beam (100 m).',
    cx: 562,
    cy: 234,
  },
  {
    id: 'wipers',
    num: 5,
    name: 'Windscreen wipers',
    operatedBy: 'Left hand stalk',
    usage: 'Clears rain and sprays washer fluid onto the windscreen.',
    cx: 372,
    cy: 196,
  },
  {
    id: 'hazards',
    num: 6,
    name: 'Hazard warning switch',
    operatedBy: 'Left hand on centre console',
    usage: 'Flashes all four indicators when your stopped car is a hazard (e.g. breakdown).',
    cx: 266,
    cy: 136,
  },
  {
    id: 'ignition',
    num: 7,
    name: 'Ignition switch',
    operatedBy: 'Right hand (key or push button)',
    usage: 'Starts and stops the engine. Ensure manual gearbox is in neutral first.',
    cx: 526,
    cy: 256,
  },
  {
    id: 'speedometer',
    num: 8,
    name: 'Speedometer',
    operatedBy: 'Dashboard gauge',
    usage: 'Displays your current road speed in km/h.',
    cx: 424,
    cy: 118,
  },
  {
    id: 'revcounter',
    num: 9,
    name: 'Rev counter (tachometer)',
    operatedBy: 'Dashboard gauge',
    usage: 'Shows engine speed in RPM to help you time smooth gear changes.',
    cx: 492,
    cy: 118,
  },
  {
    id: 'warninglights',
    num: 10,
    name: 'Dashboard warning lights',
    operatedBy: 'Instrument cluster',
    usage: 'Alerts for oil pressure, battery charging, overheating, ABS, or handbrake.',
    cx: 458,
    cy: 92,
  },
  {
    id: 'demister',
    num: 17,
    name: 'Demister / defroster',
    operatedBy: 'Left hand on climate panel',
    usage: 'Clears mist and condensation from the windscreen and rear window.',
    cx: 266,
    cy: 186,
  },
  {
    id: 'gearlever',
    num: 11,
    name: 'Gear lever',
    operatedBy: 'Left hand (RHD cars)',
    usage: 'Selects forward gears (1–5/6), neutral (N), or reverse (R when stationary).',
    cx: 266,
    cy: 264,
  },
  {
    id: 'handbrake',
    num: 12,
    name: 'Parking brake (handbrake)',
    operatedBy: 'Left hand',
    usage: 'Holds the stationary vehicle securely, especially on hills and when parked.',
    cx: 266,
    cy: 332,
  },
  {
    id: 'clutch',
    num: 13,
    name: 'Clutch pedal (C)',
    operatedBy: 'Left foot only (manual)',
    usage: 'Disconnects engine from wheels to change gear or stop without stalling.',
    cx: 404,
    cy: 330,
  },
  {
    id: 'brake',
    num: 14,
    name: 'Service / foot brake (B)',
    operatedBy: 'Right foot',
    usage: 'Slows down and brings the vehicle to a controlled stop.',
    cx: 458,
    cy: 330,
  },
  {
    id: 'accelerator',
    num: 15,
    name: 'Accelerator pedal (A)',
    operatedBy: 'Right foot',
    usage: 'Controls engine power and vehicle speed.',
    cx: 512,
    cy: 330,
  },
];

export const CONTROL_BY_ID: Record<ControlId, ControlInfo> = Object.fromEntries(
  CONTROLS_MAP.map((c) => [c.id, c])
) as Record<ControlId, ControlInfo>;
