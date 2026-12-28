import type { FamilyId, SignCategory, SignId } from './types';

export interface SpeedRunEntry {
  signId: SignId;
  label: string;
  category: SignCategory;
  family: FamilyId;
}

export const SPEED_RUN_SIGNS: SpeedRunEntry[] = [
  // Control
  { signId: 'stop', label: 'Stop', category: 'control', family: 'control' },
  { signId: 'yield', label: 'Yield (give way)', category: 'control', family: 'control' },
  { signId: 'fourway', label: '4-Way Stop', category: 'control', family: 'control' },
  // Prohibition
  { signId: 'noentry', label: 'No entry', category: 'prohibition', family: 'prohibition' },
  { signId: 'speed60', label: 'Max speed 60 km/h', category: 'prohibition', family: 'prohibition' },
  { signId: 'nopark', label: 'No parking', category: 'prohibition', family: 'prohibition' },
  { signId: 'nostop', label: 'No stopping', category: 'prohibition', family: 'prohibition' },
  { signId: 'nouturn', label: 'No U-turn', category: 'prohibition', family: 'prohibition' },
  { signId: 'noovertake', label: 'No overtaking', category: 'prohibition', family: 'prohibition' },
  { signId: 'noleft', label: 'No left turn', category: 'prohibition', family: 'prohibition' },
  { signId: 'noright', label: 'No right turn', category: 'prohibition', family: 'prohibition' },
  { signId: 'nohorn', label: 'No hooting', category: 'prohibition', family: 'prohibition' },
  // Command & De-restriction & Reservation
  { signId: 'keepleft', label: 'Keep left', category: 'command', family: 'command' },
  { signId: 'minspeed', label: 'Minimum speed 40', category: 'command', family: 'command' },
  { signId: 'pedestrianonly', label: 'Pedestrians only', category: 'command', family: 'command' },
  { signId: 'derestrict', label: 'End of 60 km/h limit', category: 'derestriction', family: 'derestriction' },
  { signId: 'buslane', label: 'Bus lane reserved', category: 'reservation', family: 'reservation' },
  // Warning
  { signId: 'cross', label: 'Crossroads ahead', category: 'warning', family: 'warning' },
  { signId: 'tjunc', label: 'T-junction ahead', category: 'warning', family: 'warning' },
  { signId: 'curve', label: 'Sharp bend right', category: 'warning', family: 'warning' },
  { signId: 'robotahead', label: 'Traffic lights ahead', category: 'warning', family: 'warning' },
  { signId: 'children', label: 'Children crossing', category: 'warning', family: 'warning' },
  { signId: 'railway', label: 'Railway crossing', category: 'warning', family: 'warning' },
  { signId: 'chevrons', label: 'Sharp bend chevrons', category: 'warning', family: 'warning' },
  { signId: 'speedhump', label: 'Speed hump ahead', category: 'warning', family: 'warning' },
  { signId: 'roadnarrows', label: 'Road narrows', category: 'warning', family: 'warning' },
  { signId: 'minicircle', label: 'Traffic circle ahead', category: 'warning', family: 'warning' },
  { signId: 'animals', label: 'Animals crossing', category: 'warning', family: 'warning' },
  { signId: 'slippery', label: 'Slippery road', category: 'warning', family: 'warning' },
  // Temporary
  { signId: 'temp', label: 'Temporary sharp bend', category: 'temporary', family: 'temporary' },
  { signId: 'roadworks', label: 'Temporary roadworks', category: 'temporary', family: 'temporary' },
  // Guidance
  { signId: 'hospital', label: 'Hospital nearby', category: 'guidance', family: 'guidance' },
  { signId: 'tourist', label: 'Tourist attraction', category: 'guidance', family: 'guidance' },
  { signId: 'freewaystart', label: 'Freeway starts', category: 'guidance', family: 'guidance' },
  { signId: 'oneway', label: 'One-way roadway', category: 'guidance', family: 'guidance' },
  // Signals
  { signId: 'robotamber', label: 'Amber robot (stop)', category: 'signals', family: 'robots' },
  { signId: 'robotarrow', label: 'Green right arrow', category: 'signals', family: 'robots' },
  // Markings
  { signId: 'solid', label: 'Solid centre line', category: 'markings', family: 'markings' },
  { signId: 'broken', label: 'Broken centre line', category: 'markings', family: 'markings' },
  { signId: 'yellow', label: 'Yellow road-edge line', category: 'markings', family: 'markings' },
  { signId: 'zebra', label: 'Pedestrian crossing', category: 'markings', family: 'markings' },
  { signId: 'island', label: 'Painted traffic island', category: 'markings', family: 'markings' },
  { signId: 'stopline', label: 'Solid stop line', category: 'markings', family: 'markings' },
  { signId: 'yieldline', label: 'Broken yield line', category: 'markings', family: 'markings' },
  { signId: 'lanearrows', label: 'Mandatory lane arrows', category: 'markings', family: 'markings' },
];
