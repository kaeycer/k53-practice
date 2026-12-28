import type { ScenarioId } from '../../data/types';

export interface SceneVehicle {
  label: string;
  x: number;
  y: number;
  angle: number; // degrees, 0 = facing North (up)
  color: string;
  badge?: string;
  intentPath?: string; // SVG path showing intended direction
  emergency?: boolean;
}

export interface IntersectionScenario {
  id: ScenarioId;
  title: string;
  layout: '4way' | 'T' | 'circle';
  caption: string;
  controlType: 'fourway-stop' | 'robot-green' | 'dead-robot' | 'green-arrow' | 'circle' | 'none';
  vehicles: SceneVehicle[];
  pedestrian?: { x: number; y: number; path: string };
}

/**
 * South African keep-left top-down intersection scenarios (viewBox 0 0 360 260).
 * Keep-left reminder:
 * - Going North (up): left lane is x = 152
 * - Going South (down): left lane is x = 208
 * - Going East (right): left lane is y = 102
 * - Going West (left): left lane is y = 158
 */
export const INTERSECTION_SCENARIOS: Record<ScenarioId, IntersectionScenario> = {
  'fourway-order': {
    id: 'fourway-order',
    title: 'Four-way stop',
    layout: '4way',
    controlType: 'fourway-stop',
    caption: 'Arrival order: Car A (1st), Car B (2nd), Car C (3rd)',
    vehicles: [
      { label: 'A', x: 152, y: 204, angle: 0, color: '#c8102e', badge: '1st', intentPath: 'M152 178 V84' },
      { label: 'B', x: 256, y: 158, angle: -90, color: '#1f5fbf', badge: '2nd', intentPath: 'M230 158 H120' },
      { label: 'C', x: 208, y: 56, angle: 180, color: '#0f7a3d', badge: '3rd', intentPath: 'M208 82 V176' },
    ],
  },
  'right-turn-oncoming': {
    id: 'right-turn-oncoming',
    title: 'Turning right across oncoming traffic',
    layout: '4way',
    controlType: 'robot-green',
    caption: 'Car A turns right; Car B approaches straight ahead',
    vehicles: [
      { label: 'A', x: 152, y: 202, angle: 0, color: '#c8102e', intentPath: 'M152 176 V112 Q152 102 174 102 H246' },
      { label: 'B', x: 208, y: 56, angle: 180, color: '#1f5fbf', intentPath: 'M208 82 V196' },
    ],
  },
  'traffic-circle': {
    id: 'traffic-circle',
    title: 'Traffic circle (give way to the right)',
    layout: 'circle',
    controlType: 'circle',
    caption: 'Car B is already inside the circle approaching from the right',
    vehicles: [
      { label: 'A', x: 152, y: 214, angle: 0, color: '#c8102e', intentPath: 'M152 190 Q152 170 140 156' },
      { label: 'B', x: 222, y: 154, angle: -135, color: '#1f5fbf', intentPath: 'M216 164 Q180 184 142 162' },
    ],
  },
  'left-turn-pedestrian': {
    id: 'left-turn-pedestrian',
    title: 'Turning left with pedestrians crossing',
    layout: '4way',
    controlType: 'robot-green',
    caption: 'Pedestrian is crossing the side road Car A is turning into',
    vehicles: [
      { label: 'A', x: 152, y: 202, angle: 0, color: '#c8102e', intentPath: 'M152 176 Q152 158 118 158 H74' },
    ],
    pedestrian: { x: 112, y: 146, path: 'M112 108 V164' },
  },
  'dead-robot': {
    id: 'dead-robot',
    title: 'Out-of-order traffic lights (robots)',
    layout: '4way',
    controlType: 'dead-robot',
    caption: 'Robots are dark — treat as a four-way stop',
    vehicles: [
      { label: 'A', x: 152, y: 204, angle: 0, color: '#c8102e', intentPath: 'M152 178 V84' },
      { label: 'B', x: 104, y: 102, angle: 90, color: '#1f5fbf', intentPath: 'M130 102 H246' },
    ],
  },
  'emergency-siren': {
    id: 'emergency-siren',
    title: 'Emergency vehicle approaching',
    layout: '4way',
    controlType: 'none',
    caption: 'Ambulance with siren & flashing lights behind Car A',
    vehicles: [
      { label: 'A', x: 152, y: 146, angle: 0, color: '#1f5fbf', intentPath: 'M152 122 Q132 104 132 76' },
      { label: 'AMB', x: 152, y: 214, angle: 0, color: '#c8102e', emergency: true, intentPath: 'M152 186 V70' },
    ],
  },
  't-junction-end': {
    id: 't-junction-end',
    title: 'Uncontrolled T-junction',
    layout: 'T',
    controlType: 'none',
    caption: "Car A's road ends; Car B continues along the through-road",
    vehicles: [
      { label: 'A', x: 152, y: 204, angle: 0, color: '#c8102e', intentPath: 'M152 178 Q152 158 114 158 H76' },
      { label: 'B', x: 266, y: 158, angle: -90, color: '#1f5fbf', intentPath: 'M238 158 H88' },
    ],
  },
  'green-arrow': {
    id: 'green-arrow',
    title: 'Red light with green right-turn arrow',
    layout: '4way',
    controlType: 'green-arrow',
    caption: 'Green right arrow permits right turn while yielding to pedestrians',
    vehicles: [
      { label: 'A', x: 152, y: 202, angle: 0, color: '#c8102e', intentPath: 'M152 176 V114 Q152 102 178 102 H250' },
    ],
  },
};
