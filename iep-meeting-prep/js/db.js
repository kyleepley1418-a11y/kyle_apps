/**
 * Local-only IndexedDB Storage Layer for IEP Meeting Prep.
 * All data stays strictly on the device; zero cloud or network calls.
 */

const DB_NAME = 'iep-meeting-prep-db';
const DB_VERSION = 1;

let dbPromise = null;

/**
 * Generates a unique local record ID.
 */
export function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Opens and initializes the IndexedDB database.
 */
export function openDB() {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      if (!db.objectStoreNames.contains('goals')) {
        const goalStore = db.createObjectStore('goals', { keyPath: 'id' });
        goalStore.createIndex('order', 'order', { unique: false });
      }

      if (!db.objectStoreNames.contains('observations')) {
        const obsStore = db.createObjectStore('observations', { keyPath: 'id' });
        obsStore.createIndex('date', 'date', { unique: false });
        obsStore.createIndex('goalId', 'goalId', { unique: false });
      }

      if (!db.objectStoreNames.contains('questions')) {
        const qStore = db.createObjectStore('questions', { keyPath: 'id' });
        qStore.createIndex('createdAt', 'createdAt', { unique: false });
      }

      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      dbPromise = null;
      reject(request.error);
    };
  });

  return dbPromise;
}

function promisifyRequest(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// --- Settings ---

export async function getSetting(key, fallback = null) {
  const db = await openDB();
  const tx = db.transaction('settings', 'readonly');
  const row = await promisifyRequest(tx.objectStore('settings').get(key));
  return row ? row.value : fallback;
}

export async function setSetting(key, value) {
  const db = await openDB();
  const tx = db.transaction('settings', 'readwrite');
  await promisifyRequest(tx.objectStore('settings').put({ key, value }));
  return value;
}

// --- IEP Goals ---

export async function getAllGoals() {
  const db = await openDB();
  const tx = db.transaction('goals', 'readonly');
  const all = await promisifyRequest(tx.objectStore('goals').getAll());
  return all.sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || (a.createdAt ?? 0) - (b.createdAt ?? 0));
}

export async function saveGoal(goal) {
  const db = await openDB();
  const tx = db.transaction('goals', 'readwrite');
  await promisifyRequest(tx.objectStore('goals').put(goal));
  return goal;
}

export async function saveGoalsOrder(goals) {
  const db = await openDB();
  const tx = db.transaction('goals', 'readwrite');
  const store = tx.objectStore('goals');
  goals.forEach((g, idx) => {
    g.order = idx;
    store.put(g);
  });
  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteGoal(id) {
  const db = await openDB();
  const tx = db.transaction('goals', 'readwrite');
  await promisifyRequest(tx.objectStore('goals').delete(id));
}

// --- Observations ---

export async function getAllObservations() {
  const db = await openDB();
  const tx = db.transaction('observations', 'readonly');
  const all = await promisifyRequest(tx.objectStore('observations').getAll());
  return all.sort((a, b) => {
    if (b.date !== a.date) return (b.date || '').localeCompare(a.date || '');
    return (b.timestamp || 0) - (a.timestamp || 0);
  });
}

export async function saveObservation(obs) {
  const db = await openDB();
  const tx = db.transaction('observations', 'readwrite');
  await promisifyRequest(tx.objectStore('observations').put(obs));
  return obs;
}

export async function deleteObservation(id) {
  const db = await openDB();
  const tx = db.transaction('observations', 'readwrite');
  await promisifyRequest(tx.objectStore('observations').delete(id));
}

// --- Open Questions ---

export async function getAllQuestions() {
  const db = await openDB();
  const tx = db.transaction('questions', 'readonly');
  const all = await promisifyRequest(tx.objectStore('questions').getAll());
  return all.sort((a, b) => (a.answered ? 1 : 0) - (b.answered ? 1 : 0) || (b.createdAt || 0) - (a.createdAt || 0));
}

export async function saveQuestion(question) {
  const db = await openDB();
  const tx = db.transaction('questions', 'readwrite');
  await promisifyRequest(tx.objectStore('questions').put(question));
  return question;
}

export async function deleteQuestion(id) {
  const db = await openDB();
  const tx = db.transaction('questions', 'readwrite');
  await promisifyRequest(tx.objectStore('questions').delete(id));
}

// --- Sample Data, JSON Backup & Clear All ---

export async function loadSampleDataset({ goals, observations, questions }) {
  const db = await openDB();
  const tx = db.transaction(['goals', 'observations', 'questions'], 'readwrite');
  goals.forEach((g) => tx.objectStore('goals').put(g));
  observations.forEach((o) => tx.objectStore('observations').put(o));
  questions.forEach((q) => tx.objectStore('questions').put(q));
  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

export async function clearSampleData() {
  const db = await openDB();
  const tx = db.transaction(['goals', 'observations', 'questions'], 'readwrite');
  let removed = 0;

  const clean = async (storeName) => {
    const store = tx.objectStore(storeName);
    const rows = await promisifyRequest(store.getAll());
    rows.forEach((row) => {
      if (row.isSample) {
        store.delete(row.id);
        removed += 1;
      }
    });
  };

  await Promise.all([clean('goals'), clean('observations'), clean('questions')]);
  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  return removed;
}

export async function exportAllData() {
  const db = await openDB();
  const tx = db.transaction(['goals', 'observations', 'questions', 'settings'], 'readonly');
  const [goals, observations, questions, settingsRows] = await Promise.all([
    promisifyRequest(tx.objectStore('goals').getAll()),
    promisifyRequest(tx.objectStore('observations').getAll()),
    promisifyRequest(tx.objectStore('questions').getAll()),
    promisifyRequest(tx.objectStore('settings').getAll()),
  ]);

  const settings = {};
  settingsRows.forEach((row) => {
    settings[row.key] = row.value;
  });

  return {
    app: 'IEP Meeting Prep',
    schemaVersion: 1,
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
  const goals = Array.isArray(payload.goals) ? payload.goals : [];
  const observations = Array.isArray(payload.observations) ? payload.observations : [];
  const questions = Array.isArray(payload.questions) ? payload.questions : [];
  const settings = payload.settings && typeof payload.settings === 'object' ? payload.settings : {};

  const db = await openDB();
  const tx = db.transaction(['goals', 'observations', 'questions', 'settings'], 'readwrite');
  goals.forEach((g) => { if (g && g.id) tx.objectStore('goals').put(g); });
  observations.forEach((o) => { if (o && o.id) tx.objectStore('observations').put(o); });
  questions.forEach((q) => { if (q && q.id) tx.objectStore('questions').put(q); });
  Object.entries(settings).forEach(([key, value]) => {
    tx.objectStore('settings').put({ key, value });
  });

  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });

  return {
    goals: goals.length,
    observations: observations.length,
    questions: questions.length,
  };
}

export async function clearAllData() {
  const db = await openDB();
  const tx = db.transaction(['goals', 'observations', 'questions', 'settings'], 'readwrite');
  tx.objectStore('goals').clear();
  tx.objectStore('observations').clear();
  tx.objectStore('questions').clear();
  tx.objectStore('settings').clear();
  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}
