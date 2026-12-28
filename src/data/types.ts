export type SectionId = 'signs' | 'rules' | 'controls';

export type FamilyId =
  | 'control'
  | 'prohibition'
  | 'command'
  | 'derestriction'
  | 'reservation'
  | 'warning'
  | 'temporary'
  | 'guidance'
  | 'markings'
  | 'robots'
  | 'speed'
  | 'rightofway'
  | 'overtaking'
  | 'lights'
  | 'parking'
  | 'freeway'
  | 'emergency'
  | 'towing'
  | 'safety'
  | 'learner'
  | 'controls';

export type SignCategory =
  | 'control'
  | 'prohibition'
  | 'command'
  | 'derestriction'
  | 'reservation'
  | 'warning'
  | 'temporary'
  | 'guidance'
  | 'signals'
  | 'markings';

export type SignId =
  // Legacy 22
  | 'stop'
  | 'yield'
  | 'fourway'
  | 'noentry'
  | 'speed60'
  | 'nopark'
  | 'nouturn'
  | 'keepleft'
  | 'minspeed'
  | 'derestrict'
  | 'cross'
  | 'tjunc'
  | 'curve'
  | 'robotahead'
  | 'temp'
  | 'hospital'
  | 'robotamber'
  | 'robotarrow'
  | 'solid'
  | 'broken'
  | 'yellow'
  | 'zebra'
  | 'island'
  // New SA K53 signs (19+)
  | 'nostop'
  | 'noovertake'
  | 'noleft'
  | 'noright'
  | 'nohorn'
  | 'pedestrianonly'
  | 'oneway'
  | 'buslane'
  | 'children'
  | 'railway'
  | 'chevrons'
  | 'roadworks'
  | 'speedhump'
  | 'roadnarrows'
  | 'minicircle'
  | 'animals'
  | 'slippery'
  | 'tourist'
  | 'freewaystart'
  | 'stopline'
  | 'yieldline'
  | 'lanearrows';

export type ControlId =
  | 'steering'
  | 'hooter'
  | 'indicator'
  | 'lights'
  | 'wipers'
  | 'hazards'
  | 'ignition'
  | 'speedometer'
  | 'revcounter'
  | 'warninglights'
  | 'gearlever'
  | 'handbrake'
  | 'clutch'
  | 'brake'
  | 'accelerator'
  | 'mirror'
  | 'demister';

export type ScenarioId =
  | 'fourway-order'
  | 'right-turn-oncoming'
  | 'traffic-circle'
  | 'left-turn-pedestrian'
  | 'dead-robot'
  | 'emergency-siren'
  | 't-junction-end'
  | 'green-arrow';

export type VisualRef =
  | { kind: 'sign'; id: SignId }
  | {
      kind: 'controls';
      view: 'cockpit' | 'pedals';
      highlight?: ControlId;
      numbered?: boolean;
      transmission?: 'manual' | 'auto';
    }
  | { kind: 'intersection'; scenario: ScenarioId };

export interface Question {
  id: string;
  section: SectionId;
  family: FamilyId;
  prompt: string;
  answer: string;
  distractors: [string, string, string];
  explanation: string;
  visual?: VisualRef;
  answerFormat?: 'text' | 'number' | 'vehicleLabel';
}

export interface Lesson {
  id: FamilyId;
  order: number;
  section: SectionId;
  title: string;
  summary: string;
  body: string[];
  visuals: VisualRef[];
  interactive?: 'cockpit' | 'intersection';
}

export type MasteryStatus = 'new' | 'learning' | 'mastered';
