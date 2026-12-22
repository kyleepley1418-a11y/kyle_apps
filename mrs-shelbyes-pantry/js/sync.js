/* Google Sheet Apps Script Sync Module for Mrs. Shelbye's Pantry */
/* Local-first: changes save locally immediately; sync merges with remote Sheet rows */
(function (global) {
  'use strict';

  function isConfigured() {
    const s = global.ShelbyeStorage.getSettings();
    return Boolean(s.sheetUrl && s.sheetUrl.trim().startsWith('https://'));
  }

  function buildGetUrl(baseUrl, passcode, action = 'pull') {
    const url = new URL(baseUrl.trim());
    url.searchParams.set('action', action);
    if (passcode) url.searchParams.set('passcode', passcode);
    url.searchParams.set('t', String(Date.now()));
    return url.toString();
  }

  async function testConnection(sheetUrl, passcode) {
    if (!sheetUrl || !sheetUrl.trim().startsWith('https://')) {
      throw new Error('Please enter a valid https:// Apps Script Web App URL.');
    }
    const url = buildGetUrl(sheetUrl, passcode, 'ping');
    const res = await fetch(url, { method: 'GET', mode: 'cors' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) {
      throw new Error(data.error || `Connection failed (${res.status}). Check URL and passcode.`);
    }
    return data;
  }

  function mergeByIdAndTimestamp(localList, remoteList) {
    const map = new Map();
    const put = (row) => {
      if (!row || !row.id) return;
      const existing = map.get(row.id);
      if (!existing) {
        map.set(row.id, row);
        return;
      }
      const existingTime = Date.parse(existing.updatedAt || 0) || 0;
      const nextTime = Date.parse(row.updatedAt || 0) || 0;
      if (nextTime >= existingTime) {
        // Keep local thumbnail if remote metadata lacks thumbDataUrl
        const merged = { ...existing, ...row };
        if (!row.thumbDataUrl && existing.thumbDataUrl) merged.thumbDataUrl = existing.thumbDataUrl;
        map.set(row.id, merged);
      }
    };
    (localList || []).forEach(put);
    (remoteList || []).forEach(put);
    return Array.from(map.values());
  }

  async function syncNow() {
    const settings = global.ShelbyeStorage.getSettings();
    if (!settings.sheetUrl || !settings.sheetUrl.trim().startsWith('https://')) {
      return { ok: false, localOnly: true, message: 'Local only (no Sheet URL set).' };
    }

    // Step 1: Pull remote rows
    const getRes = await fetch(buildGetUrl(settings.sheetUrl, settings.passcode, 'pull'), {
      method: 'GET',
      mode: 'cors'
    });
    const remote = await getRes.json().catch(() => ({}));
    if (!getRes.ok || remote.ok === false) {
      throw new Error(remote.error || `Pull failed (${getRes.status}).`);
    }

    const mergedInventory = mergeByIdAndTimestamp(
      global.ShelbyeStorage.getInventory(),
      Array.isArray(remote.inventory) ? remote.inventory : []
    );
    const mergedLabels = mergeByIdAndTimestamp(
      global.ShelbyeStorage.getQRLabels(),
      Array.isArray(remote.qrLabels) ? remote.qrLabels : []
    );

    // Step 2: Push merged state (strip large dataURLs from Sheet sync payload)
    const labelMetaForSheet = mergedLabels.map((l) => ({
      id: l.id,
      type: l.type,
      name: l.name,
      description: l.description,
      size: l.size,
      category: l.category,
      url: l.url,
      updatedAt: l.updatedAt
    }));

    const postRes = await fetch(settings.sheetUrl.trim(), {
      method: 'POST',
      mode: 'cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'sync',
        passcode: settings.passcode || '',
        inventory: mergedInventory,
        qrLabels: labelMetaForSheet,
        log: global.ShelbyeStorage.getLog().slice(0, 25)
      })
    });
    const postData = await postRes.json().catch(() => ({}));
    if (!postRes.ok || postData.ok === false) {
      throw new Error(postData.error || `Push failed (${postRes.status}).`);
    }

    global.ShelbyeStorage.saveInventory(mergedInventory);
    global.ShelbyeStorage.saveQRLabels(mergedLabels);

    const now = new Date();
    const hhmm = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    global.ShelbyeStorage.saveSettings({ lastSyncedAt: hhmm });

    return {
      ok: true,
      hhmm,
      inventoryCount: mergedInventory.length,
      qrCount: mergedLabels.length
    };
  }

  global.ShelbyeSync = {
    isConfigured,
    testConnection,
    syncNow
  };
})(window);
