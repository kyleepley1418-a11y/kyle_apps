/**
 * Local-only IndexedDB storage layer for Parent Behavior Log.
 * All data stays strictly on the device; no network calls are ever made.
 */

import { DEFAULT_CHIPS } from './defaults.js';

const DB_NAME = 'parent-behavior-log-db';
const DB_VERSION = 1;

let dbPromise = null;

/**
 * Generates a unique ID for records.
 * @returns {string}
 */
export function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Opens (and initializes/upgrades if needed) the IndexedDB database.
 * @returns {Promise<IDBDatabase>}
 */
export function openDB() {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      if (!db.objectStoreNames.contains('episodes')) {
        const episodeStore = db.createObjectStore('episodes', { keyPath: 'id' });
        episodeStore.createIndex('timestamp', 'timestamp', { unique: false });
      }

      if (!db.objectStoreNames.contains('medications')) {
        const medStore = db.createObjectStore('medications', { keyPath: 'id' });
        medStore.createIndex('timestamp', 'timestamp', { unique: false });
      }

      if (!db.objectStoreNames.contains('sideEffects')) {
        const seStore = db.createObjectStore('sideEffects', { keyPath: 'id' });
        seStore.createIndex('timestamp', 'timestamp', { unique: false });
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

/**
 * Runs a single IndexedDB request wrapped in a Promise.
 */
function promisifyRequest(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Saves (inserts or updates) an episode record in IndexedDB.
 * @param {object} episode
 * @returns {Promise<object>}
 */
export async function saveEpisode(episode) {
  const db = await openDB();
  const tx = db.transaction('episodes', 'readwrite');
  const store = tx.objectStore('episodes');
  await promisifyRequest(store.put(episode));
  return episode;
}

/**
 * Fetches a single episode by ID.
 * @param {string} id
 * @returns {Promise<object|undefined>}
 */
export async function getEpisode(id) {
  const db = await openDB();
  const tx = db.transaction('episodes', 'readonly');
  return promisifyRequest(tx.objectStore('episodes').get(id));
}

/**
 * Deletes an episode by ID.
 * @param {string} id
 * @returns {Promise<void>}
 */
export async function deleteEpisode(id) {
  const db = await openDB();
  const tx = db.transaction('episodes', 'readwrite');
  await promisifyRequest(tx.objectStore('episodes').delete(id));
}

/**
 * Returns all episodes sorted newest-first by timestamp.
 * @returns {Promise<Array<object>>}
 */
export async function getAllEpisodes() {
  const db = await openDB();
  const tx = db.transaction('episodes', 'readonly');
  const all = await promisifyRequest(tx.objectStore('episodes').getAll());
  return all.sort((a, b) => b.timestamp - a.timestamp);
}

/**
 * Computes today's local episode count and latest episode timestamp.
 * @returns {Promise<{count: number, lastTimestamp: number|null}>}
 */
export async function getTodaySummary() {
  const episodes = await getAllEpisodes();
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const startMs = startOfDay.getTime();

  const todayEpisodes = episodes.filter((ep) => ep.timestamp >= startMs);
  const lastTimestamp = todayEpisodes.length > 0 ? todayEpisodes[0].timestamp : null;

  return {
    count: todayEpisodes.length,
    lastTimestamp,
  };
}

/**
 * Reads a setting value by key, returning fallback if unset.
 * @param {string} key
 * @param {*} fallback
 */
export async function getSetting(key, fallback = null) {
  const db = await openDB();
  const tx = db.transaction('settings', 'readonly');
  const record = await promisifyRequest(tx.objectStore('settings').get(key));
  return record ? record.value : fallback;
}

/**
 * Persists a setting value by key.
 * @param {string} key
 * @param {*} value
 */
export async function setSetting(key, value) {
  const db = await openDB();
  const tx = db.transaction('settings', 'readwrite');
  await promisifyRequest(tx.objectStore('settings').put({ key, value }));
  return value;
}

/**
 * Returns the user's customized chip lists merged with defaults.
 * @returns {Promise<object>}
 */
export async function getChipLists() {
  const saved = await getSetting('chipLists', null);
  if (!saved) {
    return structuredClone(DEFAULT_CHIPS);
  }
  return {
    triggers: Array.isArray(saved.triggers) ? saved.triggers : [...DEFAULT_CHIPS.triggers],
    behaviors: Array.isArray(saved.behaviors) ? saved.behaviors : [...DEFAULT_CHIPS.behaviors],
    durations: Array.isArray(saved.durations) ? saved.durations : [...DEFAULT_CHIPS.durations],
    interventions: Array.isArray(saved.interventions)
      ? saved.interventions
      : [...DEFAULT_CHIPS.interventions],
  };
}

/**
 * Saves updated chip lists to IndexedDB.
 * @param {object} chipLists
 */
export async function saveChipLists(chipLists) {
  return setSetting('chipLists', chipLists);
}

/**
 * Restores default chip lists in IndexedDB.
 */
export async function resetChipLists() {
  const fresh = structuredClone(DEFAULT_CHIPS);
  await setSetting('chipLists', fresh);
  return fresh;
}

/**
 * Saves (inserts or updates) a medication log entry.
 */
export async function saveMedication(med) {
  const db = await openDB();
  const tx = db.transaction('medications', 'readwrite');
  await promisifyRequest(tx.objectStore('medications').put(med));
  return med;
}

/**
 * Deletes a medication log entry by ID.
 */
export async function deleteMedication(id) {
  const db = await openDB();
  const tx = db.transaction('medications', 'readwrite');
  await promisifyRequest(tx.objectStore('medications').delete(id));
}

/**
 * Returns all medication entries sorted newest-first by timestamp.
 */
export async function getAllMedications() {
  const db = await openDB();
  const tx = db.transaction('medications', 'readonly');
  const all = await promisifyRequest(tx.objectStore('medications').getAll());
  return all.sort((a, b) => b.timestamp - a.timestamp);
}

/**
 * Saves (inserts or updates) a side-effect log entry.
 */
export async function saveSideEffect(sideEffect) {
  const db = await openDB();
  const tx = db.transaction('sideEffects', 'readwrite');
  await promisifyRequest(tx.objectStore('sideEffects').put(sideEffect));
  return sideEffect;
}

/**
 * Deletes a side-effect log entry by ID.
 */
export async function deleteSideEffect(id) {
  const db = await openDB();
  const tx = db.transaction('sideEffects', 'readwrite');
  await promisifyRequest(tx.objectStore('sideEffects').delete(id));
}

/**
 * Returns all side-effect entries sorted newest-first by timestamp.
 */
export async function getAllSideEffects() {
  const db = await openDB();
  const tx = db.transaction('sideEffects', 'readonly');
  const all = await promisifyRequest(tx.objectStore('sideEffects').getAll());
  return all.sort((a, b) => b.timestamp - a.timestamp);
}

/**
 * Exports all local stores into a portable JSON backup payload.
 */
export async function exportAllData() {
  const db = await openDB();
  const tx = db.transaction(['episodes', 'medications', 'sideEffects', 'settings'], 'readonly');
  const [episodes, medications, sideEffects, settingsRows] = await Promise.all([
    promisifyRequest(tx.objectStore('episodes').getAll()),
    promisifyRequest(tx.objectStore('medications').getAll()),
    promisifyRequest(tx.objectStore('sideEffects').getAll()),
    promisifyRequest(tx.objectStore('settings').getAll()),
  ]);

  const settings = {};
  settingsRows.forEach((row) => {
    if (row.key !== 'pinHash') {
      settings[row.key] = row.value;
    }
  });

  return {
    app: 'Parent Behavior Log',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    episodes,
    medications,
    sideEffects,
    settings,
  };
}

/**
 * Imports a JSON backup payload into IndexedDB (upserts records by ID).
 */
export async function importAllData(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Invalid backup file format.');
  }
  const episodes = Array.isArray(payload.episodes) ? payload.episodes : [];
  const medications = Array.isArray(payload.medications) ? payload.medications : [];
  const sideEffects = Array.isArray(payload.sideEffects) ? payload.sideEffects : [];
  const settings = payload.settings && typeof payload.settings === 'object' ? payload.settings : {};

  const db = await openDB();
  const tx = db.transaction(['episodes', 'medications', 'sideEffects', 'settings'], 'readwrite');
  const epStore = tx.objectStore('episodes');
  const medStore = tx.objectStore('medications');
  const seStore = tx.objectStore('sideEffects');
  const setStore = tx.objectStore('settings');

  episodes.forEach((ep) => {
    if (ep && ep.id && typeof ep.timestamp === 'number') epStore.put(ep);
  });
  medications.forEach((m) => {
    if (m && m.id && typeof m.timestamp === 'number') medStore.put(m);
  });
  sideEffects.forEach((se) => {
    if (se && se.id && typeof se.timestamp === 'number') seStore.put(se);
  });
  Object.entries(settings).forEach(([key, value]) => {
    if (key !== 'pinHash') {
      setStore.put({ key, value });
    }
  });

  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });

  return {
    episodes: episodes.length,
    medications: medications.length,
    sideEffects: sideEffects.length,
  };
}

/**
 * Removes all records tagged `isDemo: true`, leaving user-entered logs intact.
 */
export async function clearDemoData() {
  const db = await openDB();
  const tx = db.transaction(['episodes', 'medications', 'sideEffects'], 'readwrite');
  let removed = 0;

  const cleanStore = async (storeName) => {
    const store = tx.objectStore(storeName);
    const rows = await promisifyRequest(store.getAll());
    rows.forEach((row) => {
      if (row.isDemo) {
        store.delete(row.id);
        removed += 1;
      }
    });
  };

  await Promise.all([
    cleanStore('episodes'),
    cleanStore('medications'),
    cleanStore('sideEffects'),
  ]);

  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  return removed;
}

/**
 * Inserts a demo dataset after clearing any prior demo records.
 */
export async function loadDemoData({ episodes, medications, sideEffects }) {
  await clearDemoData();
  const db = await openDB();
  const tx = db.transaction(['episodes', 'medications', 'sideEffects'], 'readwrite');
  episodes.forEach((ep) => tx.objectStore('episodes').put(ep));
  medications.forEach((m) => tx.objectStore('medications').put(m));
  sideEffects.forEach((se) => tx.objectStore('sideEffects').put(se));

  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Permanently clears all episodes, medications, side effects, and user settings.
 */
export async function clearAllData() {
  const db = await openDB();
  const tx = db.transaction(['episodes', 'medications', 'sideEffects', 'settings'], 'readwrite');
  tx.objectStore('episodes').clear();
  tx.objectStore('medications').clear();
  tx.objectStore('sideEffects').clear();
  tx.objectStore('settings').clear();

  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}
