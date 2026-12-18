/**
 * Demo Data Generator (Step 6)
 * Generates 30 days of realistic, clearly fake episodes, medications,
 * and side effects tagged with `isDemo: true` so "Clear demo data"
 * removes only demo records and preserves real parent logs.
 */

/**
 * Deterministic-feeling realistic fake data over the last 30 days.
 */
export function buildDemoDataset(nowMs = Date.now()) {
  const episodes = [];
  const medications = [];
  const sideEffects = [];

  const scenarios = [
    {
      hour: 7,
      minute: 45,
      triggers: ['Transition'],
      behaviors: ['Running off', 'Yelling'],
      duration: '1 to 5',
      interventions: ['Redirect', 'Calm voice'],
      intensity: 2,
      notes: '[DEMO] Getting ready for school',
    },
    {
      hour: 15,
      minute: 40,
      triggers: ['Hungry', 'Tired'],
      behaviors: ['Crying'],
      duration: 'Under 1 min',
      interventions: ['Hug or comfort', 'Redirect'],
      intensity: 2,
      notes: '[DEMO] After-school snack helped quickly',
    },
    {
      hour: 16,
      minute: 30,
      triggers: ['Screen time ended'],
      behaviors: ['Yelling', 'Throwing'],
      duration: '5 to 15',
      interventions: ['Removed device', 'Space or break'],
      intensity: 4,
      notes: '[DEMO] Timer went off before finishing level',
    },
    {
      hour: 17,
      minute: 15,
      triggers: ['Homework', 'Told no'],
      behaviors: ['Shutdown'],
      duration: '15 to 30',
      interventions: ['Calm voice', 'Space or break'],
      intensity: 3,
      notes: '[DEMO] Math worksheet frustration',
    },
    {
      hour: 18,
      minute: 20,
      triggers: ['Sibling conflict'],
      behaviors: ['Hitting or kicking', 'Yelling'],
      duration: '5 to 15',
      interventions: ['Space or break', 'Consequence'],
      intensity: 4,
      notes: '[DEMO] Toy disagreement before dinner',
    },
    {
      hour: 20,
      minute: 5,
      triggers: ['Transition', 'Tired'],
      behaviors: ['Crying', 'Yelling'],
      duration: '1 to 5',
      interventions: ['Calm voice'],
      intensity: 2,
      notes: '[DEMO] Bedtime wind-down',
    },
  ];

  // Generate 30 days of fake data (day 0 = today back to day 29)
  for (let daysAgo = 0; daysAgo < 30; daysAgo++) {
    const dayBase = new Date(nowMs);
    dayBase.setDate(dayBase.getDate() - daysAgo);

    // Daily morning fake medication log (most days)
    if (daysAgo % 7 !== 6) {
      const medDt = new Date(
        dayBase.getFullYear(),
        dayBase.getMonth(),
        dayBase.getDate(),
        7,
        30,
        0,
        0
      );
      medications.push({
        id: `demo-med-${daysAgo}`,
        name: 'DemoMed-A (Sample)',
        dose: '10 mg',
        timestamp: medDt.getTime(),
        prescriberNotes: '[DEMO] Sample morning entry for testing',
        updatedAt: medDt.getTime(),
        isDemo: true,
      });
    }

    // 1 to 2 episodes on most days (with some quiet days)
    const countForDay = daysAgo % 5 === 4 ? 0 : daysAgo % 3 === 0 ? 2 : 1;
    for (let k = 0; k < countForDay; k++) {
      const sc = scenarios[(daysAgo * 2 + k) % scenarios.length];
      const epDt = new Date(
        dayBase.getFullYear(),
        dayBase.getMonth(),
        dayBase.getDate(),
        sc.hour,
        (sc.minute + daysAgo * 3) % 60,
        0,
        0
      );
      // Skip future timestamps on today
      if (epDt.getTime() > nowMs) {
        epDt.setTime(nowMs - (k + 1) * 25 * 60 * 1000);
      }
      episodes.push({
        id: `demo-ep-${daysAgo}-${k}`,
        timestamp: epDt.getTime(),
        createdAt: epDt.getTime(),
        updatedAt: epDt.getTime(),
        triggers: [...sc.triggers],
        otherTrigger: '',
        behaviors: [...sc.behaviors],
        otherBehavior: '',
        duration: sc.duration,
        interventions: [...sc.interventions],
        otherIntervention: '',
        intensity: sc.intensity,
        notes: sc.notes,
        isDemo: true,
      });
    }
  }

  // 6 fake side-effect entries spread across the 30 days
  const seTemplates = [
    { daysAgo: 2, hour: 12, types: ['Appetite'], severity: 2, notes: '[DEMO] Ate half of lunch' },
    { daysAgo: 6, hour: 21, types: ['Sleep'], severity: 3, notes: '[DEMO] Took ~40 min to fall asleep' },
    { daysAgo: 11, hour: 15, types: ['Stomach'], severity: 2, notes: '[DEMO] Mild tummy ache before snack' },
    { daysAgo: 16, hour: 17, types: ['Mood'], severity: 3, notes: '[DEMO] Extra irritable late afternoon' },
    { daysAgo: 21, hour: 16, types: ['Headache'], severity: 1, notes: '[DEMO] Resolved after water and rest' },
    { daysAgo: 26, hour: 12, types: ['Appetite'], severity: 2, notes: '[DEMO] Picky lunch, normal dinner' },
  ];

  seTemplates.forEach((tpl, idx) => {
    const dt = new Date(nowMs);
    dt.setDate(dt.getDate() - tpl.daysAgo);
    dt.setHours(tpl.hour, 15, 0, 0);
    sideEffects.push({
      id: `demo-se-${idx}`,
      timestamp: dt.getTime(),
      types: [...tpl.types],
      otherType: '',
      severity: tpl.severity,
      notes: tpl.notes,
      updatedAt: dt.getTime(),
      isDemo: true,
    });
  });

  return { episodes, medications, sideEffects };
}
