/**
 * Pic2Lot — Local Storage & IndexedDB Layer
 * - Photos & items live in IndexedDB (`antique-lister-db`) to avoid localStorage size limits.
 *   The original database and localStorage keys are kept so existing inventory survives the rename.
 * - API key & device preferences live ONLY in localStorage (never included in JSON batch exports).
 */

const DB_NAME = 'antique-lister-db';
const DB_VERSION = 1;
const STORE_ITEMS = 'items';

const LS_KEYS = {
  apiKey: 'antique_lister_gemini_api_key',
  model: 'antique_lister_gemini_model',
  deviceTag: 'antique_lister_device_tag',
  skuCounters: 'antique_lister_sku_counters',
  shippingProfile: 'antique_lister_default_shipping',
  offerable: 'antique_lister_default_offerable',
  includeSkuInDesc: 'antique_lister_include_sku_desc',
};

export const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';

let dbPromise = null;

export function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

// --- Settings (localStorage only) ---

export function getSettings() {
  let counters = {};
  try {
    counters = JSON.parse(localStorage.getItem(LS_KEYS.skuCounters) || '{}') || {};
  } catch {
    counters = {};
  }
  const rawTag = (localStorage.getItem(LS_KEYS.deviceTag) || 'A').replace(/[^a-zA-Z]/g, '').slice(0, 1).toUpperCase();
  return {
    apiKey: localStorage.getItem(LS_KEYS.apiKey) || '',
    model: localStorage.getItem(LS_KEYS.model) || DEFAULT_GEMINI_MODEL,
    deviceTag: rawTag || 'A',
    skuCounters: counters,
    defaultShippingProfile: localStorage.getItem(LS_KEYS.shippingProfile) || '1-2 lbs',
    defaultOfferable: localStorage.getItem(LS_KEYS.offerable) !== 'false',
    includeSkuInDesc: localStorage.getItem(LS_KEYS.includeSkuInDesc) !== 'false',
  };
}

export function saveSetting(key, value) {
  if (!(key in LS_KEYS)) return;
  if (key === 'skuCounters') {
    localStorage.setItem(LS_KEYS.skuCounters, JSON.stringify(value || {}));
  } else if (key === 'deviceTag') {
    const clean = String(value || 'A').replace(/[^a-zA-Z]/g, '').slice(0, 1).toUpperCase() || 'A';
    localStorage.setItem(LS_KEYS.deviceTag, clean);
  } else if (key === 'model') {
    const clean = String(value || DEFAULT_GEMINI_MODEL).trim() || DEFAULT_GEMINI_MODEL;
    localStorage.setItem(LS_KEYS.model, clean);
  } else {
    localStorage.setItem(LS_KEYS[key], String(value));
  }
}

export function peekNextSku(deviceTag = null) {
  const settings = getSettings();
  const tag = (deviceTag || settings.deviceTag || 'A').toUpperCase();
  const current = Number(settings.skuCounters[tag] || 0);
  return `${tag}-${String(current + 1).padStart(3, '0')}`;
}

export function allocateNextSku(deviceTag = null) {
  const settings = getSettings();
  const tag = (deviceTag || settings.deviceTag || 'A').toUpperCase();
  const nextNum = Number(settings.skuCounters[tag] || 0) + 1;
  settings.skuCounters[tag] = nextNum;
  saveSetting('skuCounters', settings.skuCounters);
  return `${tag}-${String(nextNum).padStart(3, '0')}`;
}

function advanceSkuCounterFromSku(sku) {
  const m = /^([A-Z])-(\d+)$/.exec(String(sku || '').trim().toUpperCase());
  if (!m) return;
  const tag = m[1];
  const num = Number(m[2]);
  if (!Number.isFinite(num)) return;
  const settings = getSettings();
  const current = Number(settings.skuCounters[tag] || 0);
  if (num > current) {
    settings.skuCounters[tag] = num;
    saveSetting('skuCounters', settings.skuCounters);
  }
}

// --- IndexedDB (items + compressed photos) ---

export function openDB() {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_ITEMS)) {
        const store = db.createObjectStore(STORE_ITEMS, { keyPath: 'id' });
        store.createIndex('sku', 'sku', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
        store.createIndex('status', 'status', { unique: false });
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

function promisify(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

/**
 * Ensures every saved item carries V2 expansion fields without requiring future migration.
 */
export function normalizeItemSchema(raw) {
  const verified = Boolean(raw.verified);
  return {
    id: raw.id || generateId(),
    sku: raw.sku || '',
    deviceTag: raw.deviceTag || getSettings().deviceTag,
    createdAt: raw.createdAt || Date.now(),
    updatedAt: raw.updatedAt || Date.now(),
    hint: raw.hint || '',
    photos: {
      front: raw.photos?.front || null,
      mark: raw.photos?.mark || null,
      flaw: raw.photos?.flaw || null,
    },
    title: String(raw.title || '').slice(0, 80),
    category: raw.category || 'Estate Sales & Antiques',
    subCategory: raw.subCategory || 'Vintage Decor',
    condition: raw.condition || 'Good - Vintage Wear',
    eraOrMaker: raw.eraOrMaker || '',
    description: raw.description || '',
    suggestedType: raw.suggestedType === 'Buy It Now' ? 'Buy It Now' : 'Auction',
    suggestedPrice:
      raw.suggestedPrice === '' || raw.suggestedPrice === null || raw.suggestedPrice === undefined
        ? ''
        : Number(raw.suggestedPrice),
    quantity: Number(raw.quantity) > 0 ? Math.floor(Number(raw.quantity)) : 1,
    shippingProfile: raw.shippingProfile || getSettings().defaultShippingProfile,
    offerable: raw.offerable !== undefined ? Boolean(raw.offerable) : true,
    verified,
    isSample: Boolean(raw.isSample),
    // Reserved V2 expansion hooks (profit tracking + direct Whatnot API sync)
    costPaid: raw.costPaid ?? null,
    binLocation: raw.binLocation || '',
    soldPrice: raw.soldPrice ?? null,
    whatnotListingId: raw.whatnotListingId || '',
    status: raw.status || (verified ? 'verified' : 'draft'),
  };
}

export async function getAllItems() {
  const db = await openDB();
  const tx = db.transaction(STORE_ITEMS, 'readonly');
  const rows = await promisify(tx.objectStore(STORE_ITEMS).getAll());
  return rows.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
}

export async function saveItem(item) {
  const normalized = normalizeItemSchema(item);
  const db = await openDB();
  const tx = db.transaction(STORE_ITEMS, 'readwrite');
  await promisify(tx.objectStore(STORE_ITEMS).put(normalized));
  advanceSkuCounterFromSku(normalized.sku);
  return normalized;
}

export async function deleteItem(id) {
  const db = await openDB();
  const tx = db.transaction(STORE_ITEMS, 'readwrite');
  await promisify(tx.objectStore(STORE_ITEMS).delete(id));
}

export async function clearSampleItems() {
  const db = await openDB();
  const tx = db.transaction(STORE_ITEMS, 'readwrite');
  const store = tx.objectStore(STORE_ITEMS);
  const rows = await promisify(store.getAll());
  let removed = 0;
  rows.forEach((row) => {
    if (row.isSample) {
      store.delete(row.id);
      removed += 1;
    }
  });
  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  return removed;
}

export async function clearAllItems() {
  const db = await openDB();
  const tx = db.transaction(STORE_ITEMS, 'readwrite');
  await promisify(tx.objectStore(STORE_ITEMS).clear());
}

/**
 * Exports items (with photos) to a portable JSON batch for two-phone merging.
 * Deliberately NEVER includes the user's Gemini API key.
 */
export async function exportJsonBatch(items) {
  const settings = getSettings();
  return {
    app: 'Pic2Lot',
    schemaVersion: 1,
    exportedFromDevice: settings.deviceTag,
    exportedAt: new Date().toISOString(),
    items: items.map(normalizeItemSchema),
  };
}

/**
 * Imports and merges items from another phone's JSON batch into IndexedDB.
 * Skips exact duplicates only if same id & identical/newer updatedAt exists locally.
 */
export async function mergeJsonBatch(payload) {
  if (!payload || !Array.isArray(payload.items)) {
    throw new Error('Invalid JSON batch file: expected an "items" array.');
  }
  const existing = await getAllItems();
  const existingMap = new Map(existing.map((i) => [i.id, i]));

  let added = 0;
  let updated = 0;
  let skipped = 0;

  const db = await openDB();
  const tx = db.transaction(STORE_ITEMS, 'readwrite');
  const store = tx.objectStore(STORE_ITEMS);

  payload.items.forEach((raw) => {
    if (!raw || typeof raw !== 'object') return;
    const item = normalizeItemSchema(raw);
    const current = existingMap.get(item.id);
    if (!current) {
      store.put(item);
      advanceSkuCounterFromSku(item.sku);
      added += 1;
    } else if ((item.updatedAt || 0) > (current.updatedAt || 0)) {
      store.put(item);
      advanceSkuCounterFromSku(item.sku);
      updated += 1;
    } else {
      skipped += 1;
    }
  });

  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });

  return { added, updated, skipped };
}
