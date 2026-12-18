/**
 * Default constants, chip lists, and required medical disclaimer text
 * for Parent Behavior Log.
 */

export const MEDICAL_DISCLAIMER =
  "This app is a personal logging tool only. It does not diagnose, treat, or give medical advice. Always follow your pediatrician's guidance on medications and care.";

export const DEFAULT_CHIPS = {
  triggers: [
    'Screen time ended',
    'Told no',
    'Transition',
    'Tired',
    'Hungry',
    'Sibling conflict',
    'Homework',
    'Other',
  ],
  behaviors: [
    'Yelling',
    'Crying',
    'Hitting or kicking',
    'Throwing',
    'Running off',
    'Shutdown',
    'Other',
  ],
  durations: [
    'Under 1 min',
    '1 to 5',
    '5 to 15',
    '15 to 30',
    '30 plus',
  ],
  interventions: [
    'Calm voice',
    'Space or break',
    'Removed device',
    'Redirect',
    'Hug or comfort',
    'Consequence',
    'Other',
  ],
};

export const INTENSITY_LEVELS = [
  { value: 1, label: '1', hint: 'Mild' },
  { value: 2, label: '2', hint: 'Low' },
  { value: 3, label: '3', hint: 'Moderate' },
  { value: 4, label: '4', hint: 'High' },
  { value: 5, label: '5', hint: 'Severe' },
];

export const CHIP_CATEGORY_META = [
  { key: 'triggers', title: 'Triggers', allowMulti: true },
  { key: 'behaviors', title: 'Behavior Types', allowMulti: true },
  { key: 'durations', title: 'Duration Options', allowMulti: false },
  { key: 'interventions', title: 'Interventions', allowMulti: true },
];

export const SIDE_EFFECT_TYPES = [
  'Appetite',
  'Sleep',
  'Stomach',
  'Headache',
  'Mood',
  'Other',
];

export const SEVERITY_LEVELS = [
  { value: 1, label: '1', hint: 'Mild' },
  { value: 2, label: '2', hint: 'Low' },
  { value: 3, label: '3', hint: 'Moderate' },
  { value: 4, label: '4', hint: 'High' },
  { value: 5, label: '5', hint: 'Severe' },
];
