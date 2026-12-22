/* Local-first storage layer for Mrs. Shelbye's Pantry */
/* Manages Inventory, QR Labels, Transaction Log, Settings, and permanent MSP-XXXX IDs */
(function (global) {
  'use strict';

  const STORAGE_KEYS = {
    inventory: 'msp_inventory_v1',
    qrLabels: 'msp_qr_labels_v1',
    log: 'msp_tx_log_v1',
    settings: 'msp_settings_v1',
    meta: 'msp_meta_v1'
  };

  const DEFAULT_SETTINGS = {
    geminiApiKey: '',
    geminiModel: 'gemini-2.5-flash',
    sheetUrl: '',
    passcode: '',
    lastSyncedAt: ''
  };

  const SAMPLE_ITEMS = [
    {
      id: 'MSP-1001',
      name: 'San Marzano Whole Tomatoes',
      brand: 'Hearthside Farms',
      description: 'Whole peeled plum tomatoes in rich puree',
      size: '28 oz',
      unit: 'can',
      category: 'Pantry',
      qty: 4,
      minQty: 2,
      updatedAt: new Date().toISOString()
    },
    {
      id: 'MSP-1002',
      name: 'All-Purpose Unbleached Flour',
      brand: 'Millbrook',
      description: 'Everyday baking flour in sealed canister',
      size: '5 lb',
      unit: 'bag',
      category: 'Spices & Baking',
      qty: 1,
      minQty: 2,
      updatedAt: new Date().toISOString()
    },
    {
      id: 'MSP-1003',
      name: 'Farmhouse Vegetable Soup',
      brand: 'Homemade',
      description: 'Freezer batch — thaw overnight, simmer 10 min',
      size: '1 quart',
      unit: 'jar',
      category: 'Meals',
      qty: 3,
      minQty: 1,
      updatedAt: new Date().toISOString()
    },
    {
      id: 'MSP-1004',
      name: 'Raw Wildflower Honey',
      brand: 'Clover Ridge Apiary',
      description: 'Unfiltered golden honey for tea & baking',
      size: '16 oz',
      unit: 'jar',
      category: 'Pantry',
      qty: 2,
      minQty: 1,
      updatedAt: new Date().toISOString()
    }
  ];

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      console.warn('Storage write warning:', err);
      return false;
    }
  }

  function getInventory() {
    const list = safeRead(STORAGE_KEYS.inventory, []);
    return Array.isArray(list) ? list : [];
  }

  function saveInventory(list) {
    safeWrite(STORAGE_KEYS.inventory, list);
  }

  function getQRLabels() {
    const list = safeRead(STORAGE_KEYS.qrLabels, []);
    return Array.isArray(list) ? list : [];
  }

  function saveQRLabels(list) {
    safeWrite(STORAGE_KEYS.qrLabels, list);
  }

  function getLog() {
    const list = safeRead(STORAGE_KEYS.log, []);
    return Array.isArray(list) ? list : [];
  }

  function appendLog(entry) {
    const log = getLog();
    log.unshift({
      timestamp: new Date().toISOString(),
      ...entry
    });
    // Keep last 200 entries
    safeWrite(STORAGE_KEYS.log, log.slice(0, 200));
  }

  function getSettings() {
    return {
      ...DEFAULT_SETTINGS,
      ...(safeRead(STORAGE_KEYS.settings, {}) || {})
    };
  }

  function saveSettings(partial) {
    const next = { ...getSettings(), ...partial };
    safeWrite(STORAGE_KEYS.settings, next);
    return next;
  }

  function generatePermanentId(prefix = 'MSP') {
    const existing = new Set([
      ...getInventory().map((i) => i.id),
      ...getQRLabels().map((l) => l.id)
    ]);
    // Random 4-char uppercase alphanumeric (excluding ambiguous chars)
    const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    for (let attempt = 0; attempt < 100; attempt++) {
      let code = '';
      for (let i = 0; i < 4; i++) {
        code += chars[Math.floor(Math.random() * chars.length)];
      }
      const id = `${prefix}-${code}`;
      if (!existing.has(id)) return id;
    }
    return `${prefix}-${Date.now().toString(36).slice(-4).toUpperCase()}`;
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function findFuzzyMatches(name, brand = '') {
    const target = normalizeText(`${brand} ${name}`);
    const nameOnly = normalizeText(name);
    if (!nameOnly) return [];

    const items = getInventory();
    const scored = items.map((item) => {
      const iName = normalizeText(item.name);
      const iFull = normalizeText(`${item.brand || ''} ${item.name}`);
      let score = 0;

      if (iName === nameOnly) score = 1.0;
      else if (iName.includes(nameOnly) || nameOnly.includes(iName)) score = 0.85;
      else {
        const aTokens = new Set(target.split(' ').filter(Boolean));
        const bTokens = new Set(iFull.split(' ').filter(Boolean));
        let overlap = 0;
        aTokens.forEach((t) => {
          if (bTokens.has(t)) overlap++;
        });
        const denom = Math.max(aTokens.size, bTokens.size, 1);
        score = overlap / denom;
      }
      return { item, score };
    });

    return scored
      .filter((s) => s.score >= 0.45)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((s) => s.item);
  }

  function upsertItem(itemData) {
    const list = getInventory();
    const now = new Date().toISOString();
    const id = itemData.id || generatePermanentId('MSP');
    const idx = list.findIndex((i) => i.id === id);

    const record = {
      id,
      name: String(itemData.name || 'Unnamed Item').trim(),
      brand: String(itemData.brand || '').trim(),
      description: String(itemData.description || '').trim(),
      size: String(itemData.size || '').trim(),
      unit: String(itemData.unit || 'ct').trim(),
      category: String(itemData.category || 'Pantry').trim(),
      qty: Math.max(0, Number(itemData.qty) || 0),
      minQty: Math.max(0, Number(itemData.minQty ?? 1)),
      updatedAt: itemData.updatedAt || now
    };

    if (idx >= 0) {
      list[idx] = { ...list[idx], ...record, updatedAt: now };
    } else {
      list.unshift(record);
    }
    saveInventory(list);
    return record;
  }

  function adjustItemQty(id, delta, reason = 'Manual adjust') {
    const list = getInventory();
    const idx = list.findIndex((i) => i.id === id);
    if (idx < 0) return null;
    const prev = Number(list[idx].qty) || 0;
    const next = Math.max(0, prev + Number(delta || 0));
    list[idx].qty = next;
    list[idx].updatedAt = new Date().toISOString();
    saveInventory(list);
    appendLog({
      action: delta >= 0 ? 'stock_in' : 'stock_out',
      itemId: id,
      name: list[idx].name,
      delta,
      newQty: next,
      reason
    });
    return list[idx];
  }

  function deleteItem(id) {
    const list = getInventory().filter((i) => i.id !== id);
    saveInventory(list);
    appendLog({ action: 'delete', itemId: id, reason: 'Deleted from Pantry' });
  }

  function upsertQRLabel(labelData) {
    const list = getQRLabels();
    const now = new Date().toISOString();
    const id = labelData.id || generatePermanentId('MSP');
    const idx = list.findIndex((l) => l.id === id);

    const record = {
      id,
      type: labelData.type === 'meal' ? 'meal' : 'item',
      name: String(labelData.name || 'Untitled Label').trim(),
      description: String(labelData.description || '').trim(),
      size: String(labelData.size || '').trim(),
      category: String(labelData.category || 'Pantry').trim(),
      url: labelData.url || '',
      thumbDataUrl: labelData.thumbDataUrl || '',
      updatedAt: labelData.updatedAt || now
    };

    if (idx >= 0) {
      list[idx] = { ...list[idx], ...record, updatedAt: now };
    } else {
      list.unshift(record);
    }
    saveQRLabels(list);
    return record;
  }

  function deleteQRLabel(id) {
    const list = getQRLabels().filter((l) => l.id !== id);
    saveQRLabels(list);
  }

  function loadSamplePantry() {
    const now = new Date().toISOString();
    const current = getInventory();
    const existingIds = new Set(current.map((i) => i.id));
    SAMPLE_ITEMS.forEach((sample) => {
      if (!existingIds.has(sample.id)) {
        current.push({ ...sample, updatedAt: now });
      }
    });
    saveInventory(current);
    appendLog({ action: 'sample_load', reason: 'Loaded 4 fictional sample pantry items' });
    return current;
  }

  function exportJSONBackup() {
    return JSON.stringify(
      {
        app: "Mrs. Shelbye's Pantry",
        version: 1,
        exportedAt: new Date().toISOString(),
        inventory: getInventory(),
        qrLabels: getQRLabels(),
        log: getLog()
      },
      null,
      2
    );
  }

  function importJSONBackup(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || !Array.isArray(parsed.inventory)) {
      throw new Error('Invalid backup file format (missing inventory array).');
    }
    saveInventory(parsed.inventory);
    if (Array.isArray(parsed.qrLabels)) saveQRLabels(parsed.qrLabels);
    if (Array.isArray(parsed.log)) safeWrite(STORAGE_KEYS.log, parsed.log);
    return {
      inventoryCount: parsed.inventory.length,
      qrCount: Array.isArray(parsed.qrLabels) ? parsed.qrLabels.length : 0
    };
  }

  function exportInventoryCSV() {
    const headers = ['ID', 'Name', 'Brand', 'Description', 'Size', 'Unit', 'Category', 'Qty', 'MinQty', 'UpdatedAt'];
    const escape = (val) => {
      const s = String(val ?? '');
      if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
      return s;
    };
    const rows = getInventory().map((item) => [
      item.id,
      item.name,
      item.brand,
      item.description,
      item.size,
      item.unit,
      item.category,
      item.qty,
      item.minQty,
      item.updatedAt
    ].map(escape).join(','));
    return [headers.join(','), ...rows].join('\r\n');
  }

  function clearAllData() {
    localStorage.removeItem(STORAGE_KEYS.inventory);
    localStorage.removeItem(STORAGE_KEYS.qrLabels);
    localStorage.removeItem(STORAGE_KEYS.log);
  }

  global.ShelbyeStorage = {
    getInventory,
    saveInventory,
    getQRLabels,
    saveQRLabels,
    getLog,
    appendLog,
    getSettings,
    saveSettings,
    generatePermanentId,
    findFuzzyMatches,
    upsertItem,
    adjustItemQty,
    deleteItem,
    upsertQRLabel,
    deleteQRLabel,
    loadSamplePantry,
    exportJSONBackup,
    importJSONBackup,
    exportInventoryCSV,
    clearAllData
  };
})(window);
