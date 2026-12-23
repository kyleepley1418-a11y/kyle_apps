/**
 * 100% localStorage-only Storage Layer for IEP Meeting Prep.
 * All data stays strictly in the user's browser; zero IndexedDB, cloud, or network calls.
 * Preserves the exact async API used by app.js, summary.js, and pdf.js.
 */

const KEYS = {
  goals: 'iep_prep_goals_v1',
  observations: 'iep_prep_observations_v1',
  questions: 'iep_prep_questions_v1',
  settings: 'iep_prep_settings_v1',
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (err) {
    console.warn(`localStorage read warning for ${key}:`, err);
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`localStorage write warning for ${key}:`, err);
    return false;
  }
}

/**
 * Generates a unique local record ID.
 */
export function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

// --- Settings ---

export async function getSetting(key, fallback = null) {
  const settings = readJson(KEYS.settings, {});
  return Object.prototype.hasOwnProperty.call(settings, key) ? settings[key] : fallback;
}

export async function setSetting(key, value) {
  const settings = readJson(KEYS.settings, {});
  settings[key] = value;
  writeJson(KEYS.settings, settings);
  return value;
}

// --- IEP Goals ---

export async function getAllGoals() {
  const all = readJson(KEYS.goals, []);
  if (!Array.isArray(all)) return [];
  return all.sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || (a.createdAt ?? 0) - (b.createdAt ?? 0));
}

export async function saveGoal(goal) {
  const all = await getAllGoals();
  const idx = all.findIndex((g) => g.id === goal.id);
  if (idx >= 0) all[idx] = goal;
  else all.push(goal);
  writeJson(KEYS.goals, all);
  return goal;
}

export async function saveGoalsOrder(goals) {
  const ordered = goals.map((g, idx) => ({ ...g, order: idx }));
  writeJson(KEYS.goals, ordered);
}

export async function deleteGoal(id) {
  const all = (await getAllGoals()).filter((g) => g.id !== id);
  writeJson(KEYS.goals, all);
}

// --- Observations ---

export async function getAllObservations() {
  const all = readJson(KEYS.observations, []);
  if (!Array.isArray(all)) return [];
  return all.sort((a, b) => {
    if (b.date !== a.date) return (b.date || '').localeCompare(a.date || '');
    return (b.timestamp || 0) - (a.timestamp || 0);
  });
}

export async function saveObservation(obs) {
  const all = await getAllObservations();
  const idx = all.findIndex((o) => o.id === obs.id);
  if (idx >= 0) all[idx] = obs;
  else all.push(obs);
  writeJson(KEYS.observations, all);
  return obs;
}

export async function deleteObservation(id) {
  const all = (await getAllObservations()).filter((o) => o.id !== id);
  writeJson(KEYS.observations, all);
}

// --- Open Questions ---

export async function getAllQuestions() {
  const all = readJson(KEYS.questions, []);
  if (!Array.isArray(all)) return [];
  return all.sort((a, b) => (a.answered ? 1 : 0) - (b.answered ? 1 : 0) || (b.createdAt || 0) - (a.createdAt || 0));
}

export async function saveQuestion(question) {
  const all = await getAllQuestions();
  const idx = all.findIndex((q) => q.id === question.id);
  if (idx >= 0) all[idx] = question;
  else all.push(question);
  writeJson(KEYS.questions, all);
  return question;
}

export async function deleteQuestion(id) {
  const all = (await getAllQuestions()).filter((q) => q.id !== id);
  writeJson(KEYS.questions, all);
}

// --- Demo/Sample Data, JSON Backup & Clear All ---

export async function hasSampleData() {
  const [goals, observations, questions] = await Promise.all([
    getAllGoals(),
    getAllObservations(),
    getAllQuestions(),
  ]);
  return [...goals, ...observations, ...questions].some((row) => Boolean(row && row.isSample));
}

export async function loadSampleDataset({ goals, observations, questions }) {
  const mergeById = (existing, incoming) => {
    const map = new Map(existing.map((r) => [r.id, r]));
    incoming.forEach((r) => map.set(r.id, r));
    return Array.from(map.values());
  };

  writeJson(KEYS.goals, mergeById(await getAllGoals(), goals || []));
  writeJson(KEYS.observations, mergeById(await getAllObservations(), observations || []));
  writeJson(KEYS.questions, mergeById(await getAllQuestions(), questions || []));
}

export async function clearSampleData() {
  let removed = 0;
  const clean = (key) => {
    const rows = readJson(key, []);
    if (!Array.isArray(rows)) return;
    const kept = rows.filter((row) => {
      if (row && row.isSample) {
        removed += 1;
        return false;
      }
      return true;
    });
    writeJson(key, kept);
  };

  clean(KEYS.goals);
  clean(KEYS.observations);
  clean(KEYS.questions);
  return removed;
}

export async function exportAllData() {
  const [goals, observations, questions] = await Promise.all([
    getAllGoals(),
    getAllObservations(),
    getAllQuestions(),
  ]);
  const settings = readJson(KEYS.settings, {});

  return {
    app: 'IEP Meeting Prep',
    schemaVersion: 1,
    storage: 'localStorage',
    exportedAt: new Date().toISOString(),
    goals,
    observations,
    questions,
    settings,
  };
}

export async function importAllData(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Invalid JSON backup.');
  }
  const goals = Array.isArray(payload.goals) ? payload.goals.filter((g) => g && g.id) : [];
  const observations = Array.isArray(payload.observations) ? payload.observations.filter((o) => o && o.id) : [];
  const questions = Array.isArray(payload.questions) ? payload.questions.filter((q) => q && q.id) : [];
  const settings = payload.settings && typeof payload.settings === 'object' ? payload.settings : {};

  const mergeById = (existing, incoming) => {
    const map = new Map(existing.map((r) => [r.id, r]));
    incoming.forEach((r) => map.set(r.id, r));
    return Array.from(map.values());
  };

  writeJson(KEYS.goals, mergeById(await getAllGoals(), goals));
  writeJson(KEYS.observations, mergeById(await getAllObservations(), observations));
  writeJson(KEYS.questions, mergeById(await getAllQuestions(), questions));
  writeJson(KEYS.settings, { ...readJson(KEYS.settings, {}), ...settings });

  return {
    goals: goals.length,
    observations: observations.length,
    questions: questions.length,
  };
}

export async function clearAllData() {
  localStorage.removeItem(KEYS.goals);
  localStorage.removeItem(KEYS.observations);
  localStorage.removeItem(KEYS.questions);
  localStorage.removeItem(KEYS.settings);
}
