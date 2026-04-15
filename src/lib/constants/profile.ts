export const DEFAULT_PROMPTS = [
  {
    id: 'ideal-partnership',
    question: 'My ideal partnership looks like...',
  },
  {
    id: 'arrangement-needs',
    question: 'What I need from this arrangement...',
  },
  {
    id: 'future-life',
    question: 'What kind of life I want to build...',
  },
  {
    id: 'important-note',
    question: 'Something important people should know about me...',
  },
] as const;

export const LOOKING_FOR_OPTIONS = [
  'Lavender marriage',
  'Intentional partnership',
  'Companionship with clear expectations',
  'Family-aligned long-term arrangement',
] as const;

export const ARRANGEMENT_OPTIONS = [
  'Emotionally supportive partnership',
  'Co-parenting aligned arrangement',
  'Companionate marriage',
  'Private long-term partnership',
] as const;

export const FAMILY_VISIBILITY_OPTIONS = [
  'Very private',
  'Private but family-aware',
  'Open within trusted circles',
  'Comfortable being visible',
] as const;

export const CHILDREN_OPTIONS = [
  'Undecided',
  'Open to children',
  'Prefer no children',
  'Already parenting',
] as const;

export const RELOCATION_OPTIONS = [
  'Prefer to stay local',
  'Open to relocation',
  'Would relocate for the right fit',
  'Remote / long-distance first',
] as const;
