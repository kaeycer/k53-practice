import type { SectionId } from './types';

export interface SectionMeta {
  id: SectionId;
  name: string;
  shortName: string;
  mockCount: number;
  passMark: number;
  passPct: number;
  description: string;
}

export const SECTIONS: Record<SectionId, SectionMeta> = {
  controls: {
    id: 'controls',
    name: 'Vehicle controls',
    shortName: 'Controls',
    mockCount: 8,
    passMark: 6,
    passPct: 75,
    description: 'Pedals, gears, stalks, dashboard gauges, and warning lights for Code B vehicles.',
  },
  signs: {
    id: 'signs',
    name: 'Signs and markings',
    shortName: 'Signs',
    mockCount: 28,
    passMark: 23,
    passPct: 82,
    description: 'Regulatory, warning, temporary, guidance signs, traffic signals, and road paint.',
  },
  rules: {
    id: 'rules',
    name: 'Rules of the road',
    shortName: 'Rules',
    mockCount: 28,
    passMark: 22,
    passPct: 79,
    description: 'Speed limits, right of way, overtaking, headlights, freeways, and legal limits.',
  },
};

/** Real eNaTIS Code B grouped section order */
export const MOCK_SECTION_ORDER: SectionId[] = ['controls', 'signs', 'rules'];

/** Display order on Dashboard & Learn */
export const DISPLAY_SECTION_ORDER: SectionId[] = ['signs', 'rules', 'controls'];

export const MOCK_TOTAL_QUESTIONS = 64;
export const MOCK_DURATION_MS = 60 * 60 * 1000; // 60 minutes
