/**
 * Constants, IEP Disclaimer, Initials Privacy Validator, and Sample Data
 * for IEP Meeting Prep.
 */

export const IEP_DISCLAIMER =
  'These are personal observation notes to support discussion. They are not an official evaluation or part of the IEP record. All decisions belong to the full IEP team.';

export const SETTING_CHIPS = [
  'Classroom',
  'Small group',
  'Lunch',
  'Recess',
  'Specials',
  'Home',
  'Other',
];

export const RATING_LEVELS = [
  { value: 1, label: '1', hint: 'Needs a lot of support' },
  { value: 2, label: '2', hint: 'Frequent prompts' },
  { value: 3, label: '3', hint: 'Some support' },
  { value: 4, label: '4', hint: 'Mostly independent' },
  { value: 5, label: '5', hint: 'Independent' },
];

/**
 * Validates and normalizes student initials to protect student privacy.
 * Blocks full names (e.g., "Sarah", "Sam Taylor", "John D.") and normalizes valid
 * initials (e.g., "st" -> "S.T.", "S.T." -> "S.T.", "j r b" -> "J.R.B.").
 *
 * @param {string} rawInput
 * @returns {{ valid: boolean, normalized: string, error: string }}
 */
export function validateStudentInitials(rawInput) {
  const trimmed = (rawInput || '').trim();
  if (!trimmed) {
    return {
      valid: false,
      normalized: '',
      error: 'Enter student initials (e.g., S.T.). Do not enter a full name.',
    };
  }

  // Reject digits or unusual symbols
  if (/[0-9@#$%^*_+=<>/\\]/.test(trimmed)) {
    return {
      valid: false,
      normalized: '',
      error: 'Initials should contain letters only (e.g., S.T.).',
    };
  }

  // Detect TitleCase or multi-letter words separated by spaces (looks like a name)
  const spaceTokens = trimmed.split(/\s+/).filter(Boolean);
  const hasMultiLetterSpaceToken = spaceTokens.some(
    (tok) => tok.replace(/\./g, '').length >= 2
  );
  if (spaceTokens.length > 1 && hasMultiLetterSpaceToken) {
    return {
      valid: false,
      normalized: '',
      error: 'Privacy block: that looks like a full name. Enter initials only (e.g., S.T.).',
    };
  }

  // Detect single TitleCase word like "Sam" or "Jo" (capital followed by lowercase letters)
  if (/^[A-Z][a-z]{1,}$/.test(trimmed.replace(/\./g, ''))) {
    return {
      valid: false,
      normalized: '',
      error: 'Privacy block: please enter initials only (e.g., S.T.), not a first name.',
    };
  }

  const lettersOnly = trimmed.replace(/[^a-zA-Z]/g, '');
  if (lettersOnly.length === 0) {
    return {
      valid: false,
      normalized: '',
      error: 'Enter 1 to 3 student initials (e.g., S.T.).',
    };
  }

  // Reject 3+ all-lowercase letters (likely typed name like "sam") or 4+ letters total
  if (lettersOnly.length >= 4 || (lettersOnly.length === 3 && /^[a-z]{3}$/.test(trimmed))) {
    return {
      valid: false,
      normalized: '',
      error: 'Privacy block: please enter initials only (1–3 letters, e.g., S.T.).',
    };
  }

  // Normalize to dotted uppercase initials: "st" -> "S.T.", "S.T" -> "S.T."
  const normalized = `${lettersOnly.toUpperCase().split('').join('.')}.`;
  return { valid: true, normalized, error: '' };
}

/**
 * Generates clearly fake sample data for initial same-day testing:
 * - 3 sample goals (observations span two goals)
 * - 4 fake observations for student "S.T."
 * - 1 fake open question
 */
export function buildSampleDataset(nowMs = Date.now()) {
  const pad = (n) => String(n).padStart(2, '0');
  const daysAgoStr = (daysAgo) => {
    const d = new Date(nowMs);
    d.setDate(d.getDate() - daysAgo);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  };

  const goal1Id = 'sample-goal-reading';
  const goal2Id = 'sample-goal-ontask';
  const goal3Id = 'sample-goal-help';

  const goals = [
    {
      id: goal1Id,
      label: 'Reading fluency',
      fullText: 'Read grade-level passages aloud with steady pacing and self-correction.',
      order: 0,
      isSample: true,
      createdAt: nowMs - 14 * 86400000,
      updatedAt: nowMs - 14 * 86400000,
    },
    {
      id: goal2Id,
      label: 'Staying on task',
      fullText: 'Begin independent work within 2 minutes and remain engaged for 10 minutes.',
      order: 1,
      isSample: true,
      createdAt: nowMs - 14 * 86400000,
      updatedAt: nowMs - 14 * 86400000,
    },
    {
      id: goal3Id,
      label: 'Asking for help',
      fullText: 'Use a help card or raise hand when stuck instead of shutting down.',
      order: 2,
      isSample: true,
      createdAt: nowMs - 14 * 86400000,
      updatedAt: nowMs - 14 * 86400000,
    },
  ];

  const observations = [
    {
      id: 'sample-obs-1',
      date: daysAgoStr(10),
      timestamp: nowMs - 10 * 86400000,
      initials: 'S.T.',
      setting: 'Small group',
      otherSetting: '',
      behavior: 'Sounded out unfamiliar multisyllable words with finger tracking',
      goalId: goal1Id,
      rating: 2,
      notes: '[SAMPLE] Needed gentle prompt to slow down at punctuation.',
      isSample: true,
      createdAt: nowMs - 10 * 86400000,
      updatedAt: nowMs - 10 * 86400000,
    },
    {
      id: 'sample-obs-2',
      date: daysAgoStr(3),
      timestamp: nowMs - 3 * 86400000,
      initials: 'S.T.',
      setting: 'Classroom',
      otherSetting: '',
      behavior: 'Read 2 paragraphs aloud smoothly and self-corrected 2 words',
      goalId: goal1Id,
      rating: 4,
      notes: '[SAMPLE] Visual line guide helped pacing noticeably.',
      isSample: true,
      createdAt: nowMs - 3 * 86400000,
      updatedAt: nowMs - 3 * 86400000,
    },
    {
      id: 'sample-obs-3',
      date: daysAgoStr(7),
      timestamp: nowMs - 7 * 86400000,
      initials: 'S.T.',
      setting: 'Classroom',
      otherSetting: '',
      behavior: 'Started math warm-up after 1 visual cue; stayed focused 8 min',
      goalId: goal2Id,
      rating: 3,
      notes: '[SAMPLE] Used desk timer.',
      isSample: true,
      createdAt: nowMs - 7 * 86400000,
      updatedAt: nowMs - 7 * 86400000,
    },
    {
      id: 'sample-obs-4',
      date: daysAgoStr(1),
      timestamp: nowMs - 1 * 86400000,
      initials: 'S.T.',
      setting: 'Home',
      otherSetting: '',
      behavior: 'Completed reading log for 12 minutes without distraction',
      goalId: goal2Id,
      rating: 4,
      notes: '[SAMPLE] Quiet corner setup worked well.',
      isSample: true,
      createdAt: nowMs - 1 * 86400000,
      updatedAt: nowMs - 1 * 86400000,
    },
  ];

  const questions = [
    {
      id: 'sample-q-1',
      text: '[SAMPLE] Can we try a visual line tracker during independent reading in class too?',
      goalId: goal1Id,
      answered: false,
      isSample: true,
      createdAt: nowMs - 2 * 86400000,
      updatedAt: nowMs - 2 * 86400000,
    },
  ];

  return { goals, observations, questions };
}
