/* Mrs. Shelbye's Pantry — Main App Controller */
(function () {
  'use strict';

  const S = window.ShelbyeStorage;
  const G = window.ShelbyeGemini;
  const Sync = window.ShelbyeSync;
  const Label = window.ShelbyeLabelCard;

  const CATEGORIES = ['Pantry', 'Fridge', 'Freezer', 'Produce', 'Spices & Baking', 'Household', 'Meals', 'Other'];
  const UNITS = ['jar', 'box', 'bag', 'can', 'lb', 'oz', 'ct', 'bottle'];

  const state = {
    activeTab: 'scan',
    scanMode: 'in', // 'in' | 'out'
    scanCompressed: null,
    scanReviewItems: [],
    pantryFilter: 'All',
    pantrySearch: '',
    qrType: 'item', // 'item' | 'meal'
    qrId: S.generatePermanentId('MSP'),
    qrPhotoDataUrl: '',
    qrThumbDataUrl: '',
    qrCompressed: null
  };

  const $ = (id) => document.getElementById(id);

  function showToast(msg, duration = 2600) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), duration);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    });
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle('active', isActive);
      if (isActive) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    if (tabName === 'pantry') renderPantry();
    if (tabName === 'qr') {
      refreshQRExistingSelect();
      renderQRLibrary();
      updateQRCanvas();
    }
    if (tabName === 'settings') populateSettingsForm();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------------- SYNC STATUS ---------------- */
  function updateSyncPills(overrideState = null) {
    const settings = S.getSettings();
    const configured = Boolean(settings.sheetUrl && settings.sheetUrl.trim().startsWith('https://'));
    let label = 'Local only';
    let cls = 'sync-pill';

    if (overrideState === 'syncing') {
      label = 'Syncing...';
    } else if (overrideState === 'error') {
      label = 'Sync error';
      cls = 'sync-pill error';
    } else if (configured) {
      if (settings.lastSyncedAt) {
        label = `Synced with Google Sheet • ${settings.lastSyncedAt}`;
        cls = 'sync-pill synced';
      } else {
        label = 'Sheet linked • Ready';
        cls = 'sync-pill synced';
      }
    }

    ['pantry-sync-pill', 'settings-sync-pill'].forEach((id) => {
      const el = $(id);
      if (el) {
        el.textContent = label;
        el.className = cls;
      }
    });
  }

  async function triggerSync(silentIfUnconfigured = false) {
    if (!Sync.isConfigured()) {
      if (!silentIfUnconfigured) {
        showToast('Add a Google Apps Script URL in Settings to sync.');
      }
      updateSyncPills();
      return;
    }
    updateSyncPills('syncing');
    const msgEl = $('sync-status-msg');
    try {
      const result = await Sync.syncNow();
      updateSyncPills();
      renderPantry();
      renderQRLibrary();
      refreshQRExistingSelect();
      if (msgEl) {
        msgEl.textContent = `Synced ${result.inventoryCount} items & ${result.qrCount} QR labels at ${result.hhmm}.`;
        msgEl.className = 'inline-alert success';
      }
      if (!silentIfUnconfigured) showToast(`Synced at ${result.hhmm}`);
    } catch (err) {
      updateSyncPills('error');
      if (msgEl) {
        msgEl.textContent = err.message || 'Sync failed.';
        msgEl.className = 'inline-alert error';
      }
      if (!silentIfUnconfigured) showToast(err.message || 'Sync failed.');
    }
  }

  /* ---------------- TAB 1: SCAN ---------------- */
  function setScanMode(mode) {
    state.scanMode = mode === 'out' ? 'out' : 'in';
    const btnIn = $('mode-stock-in');
    const btnOut = $('mode-stock-out');
    const hint = $('mode-hint');
    const confirmBtn = $('btn-confirm-scan');

    btnIn.classList.toggle('active', state.scanMode === 'in');
    btnIn.setAttribute('aria-selected', String(state.scanMode === 'in'));
    btnOut.classList.toggle('active', state.scanMode === 'out');
    btnOut.setAttribute('aria-selected', String(state.scanMode === 'out'));

    if (state.scanMode === 'in') {
      hint.textContent = 'Snap groceries or jars to add them to your pantry shelves.';
      confirmBtn.className = 'btn btn-primary btn-block';
      confirmBtn.textContent = 'Confirm & Add Stock In';
    } else {
      hint.textContent = 'Snap items you used so quantities subtract from your pantry.';
      confirmBtn.className = 'btn btn-terra btn-block';
      confirmBtn.textContent = 'Confirm & Take Stock Out';
    }
    renderScanReviewList();
  }

  async function handleScanFileChange(e) {
    const file = e.target.files && e.target.files[0];
    const errEl = $('scan-error');
    errEl.classList.add('hidden');
    if (!file) return;

    try {
      const compressed = await G.compressImageToJpeg(file, 1200, 0.82);
      state.scanCompressed = compressed;
      $('scan-preview-img').src = compressed.dataUrl;
      $('scan-preview-img').classList.remove('hidden');
      $('scan-photo-placeholder').classList.add('hidden');
      $('btn-scan-clear-photo').hidden = false;
    } catch (err) {
      state.scanCompressed = null;
      errEl.textContent = err.message || 'Could not load this photo.';
      errEl.classList.remove('hidden');
    }
  }

  function clearScanPhoto() {
    state.scanCompressed = null;
    $('scan-file-input').value = '';
    $('scan-preview-img').src = '';
    $('scan-preview-img').classList.add('hidden');
    $('scan-photo-placeholder').classList.remove('hidden');
    $('btn-scan-clear-photo').hidden = true;
    $('scan-error').classList.add('hidden');
  }

  async function identifyWithGemini() {
    const errEl = $('scan-error');
    errEl.classList.add('hidden');
    if (!state.scanCompressed) {
      errEl.textContent = 'Please take or choose a photo first.';
      errEl.classList.remove('hidden');
      return;
    }
    const settings = S.getSettings();
    if (!settings.geminiApiKey) {
      errEl.textContent = 'Add your free Gemini API key in Settings first (or use Manual Entry below).';
      errEl.classList.remove('hidden');
      return;
    }

    const btn = $('btn-identify-gemini');
    btn.disabled = true;
    btn.textContent = 'Identifying...';
    try {
      const items = await G.identifyInventoryItems(state.scanCompressed, settings);
      state.scanReviewItems = items.map((item) => {
        const matches = S.findFuzzyMatches(item.name, item.brand);
        return {
          ...item,
          matchedId: matches[0]?.id || '',
          matches
        };
      });
      renderScanReviewList();
      showToast(`Found ${items.length} item${items.length === 1 ? '' : 's'}!`);
      $('scan-review-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      errEl.textContent = err.message || 'Gemini Vision failed.';
      errEl.classList.remove('hidden');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Identify with Gemini';
    }
  }

  function renderScanReviewList() {
    const section = $('scan-review-section');
    const list = $('scan-review-list');
    if (!state.scanReviewItems.length) {
      section.classList.add('hidden');
      list.innerHTML = '';
      return;
    }

    section.classList.remove('hidden');
    const allInventory = S.getInventory();
    list.innerHTML = state.scanReviewItems
      .map((item, idx) => {
        const matchOptions = [
          `<option value="">— Create new pantry item —</option>`,
          ...allInventory.map(
            (inv) =>
              `<option value="${escapeHtml(inv.id)}" ${inv.id === item.matchedId ? 'selected' : ''}>${escapeHtml(inv.name)} (${escapeHtml(inv.qty)} ${escapeHtml(inv.unit)} • ${escapeHtml(inv.id)})</option>`
          )
        ].join('');

        return `
          <div class="review-card ${state.scanMode === 'out' ? 'mode-out' : ''}" data-idx="${idx}">
            <div class="review-card-head">
              <strong>Item ${idx + 1}</strong>
              <button type="button" class="text-link" data-remove-review="${idx}">Remove</button>
            </div>
            <div class="form-grid">
              <div class="form-group full">
                <label>Name</label>
                <input type="text" class="form-input" data-field="name" data-idx="${idx}" value="${escapeHtml(item.name)}">
              </div>
              <div class="form-group">
                <label>Brand</label>
                <input type="text" class="form-input" data-field="brand" data-idx="${idx}" value="${escapeHtml(item.brand)}">
              </div>
              <div class="form-group">
                <label>Size</label>
                <input type="text" class="form-input" data-field="size" data-idx="${idx}" value="${escapeHtml(item.size)}">
              </div>
              <div class="form-group full">
                <label>Description</label>
                <input type="text" class="form-input" data-field="description" data-idx="${idx}" value="${escapeHtml(item.description)}">
              </div>
              <div class="form-group">
                <label>Unit</label>
                <select class="form-input" data-field="unit" data-idx="${idx}">
                  ${UNITS.map((u) => `<option value="${u}" ${u === item.unit ? 'selected' : ''}>${u}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label>Category</label>
                <select class="form-input" data-field="category" data-idx="${idx}">
                  ${CATEGORIES.map((c) => `<option value="${c}" ${c === item.category ? 'selected' : ''}>${c}</option>`).join('')}
                </select>
              </div>
              <div class="form-group full">
                <label>${state.scanMode === 'in' ? 'Qty to Add' : 'Qty to Remove'}</label>
                <input type="number" class="form-input" min="1" step="1" data-field="quantity" data-idx="${idx}" value="${escapeHtml(item.quantity)}">
              </div>
            </div>
            ${allInventory.length ? `
              <div class="review-match-box">
                <label>Matches existing item (optional):</label>
                <select class="form-input" data-field="matchedId" data-idx="${idx}">
                  ${matchOptions}
                </select>
              </div>
            ` : ''}
          </div>
        `;
      })
      .join('');
  }

  function handleReviewInput(e) {
    const idx = e.target.dataset.idx;
    const field = e.target.dataset.field;
    if (idx === undefined || !field) return;
    const item = state.scanReviewItems[Number(idx)];
    if (!item) return;
    if (field === 'quantity') {
      item.quantity = Math.max(1, parseInt(e.target.value, 10) || 1);
    } else {
      item[field] = e.target.value;
    }
  }

  function confirmScanUpdates() {
    if (!state.scanReviewItems.length) return;
    let updatedCount = 0;

    state.scanReviewItems.forEach((item) => {
      const qtyDelta = Math.max(1, parseInt(item.quantity, 10) || 1);
      if (item.matchedId) {
        const delta = state.scanMode === 'in' ? qtyDelta : -qtyDelta;
        S.adjustItemQty(item.matchedId, delta, state.scanMode === 'in' ? 'Scan Stock In' : 'Scan Take Out');
        updatedCount++;
      } else if (state.scanMode === 'in') {
        const created = S.upsertItem({
          name: item.name,
          brand: item.brand,
          description: item.description,
          size: item.size,
          unit: item.unit,
          category: item.category,
          qty: qtyDelta,
          minQty: 1
        });
        S.appendLog({
          action: 'stock_in',
          itemId: created.id,
          name: created.name,
          delta: qtyDelta,
          newQty: created.qty,
          reason: 'Scan Stock In (new)'
        });
        updatedCount++;
      } else {
        // Take out without matched item: create record at 0 only if user wants to track it
        const matches = S.findFuzzyMatches(item.name, item.brand);
        if (matches[0]) {
          S.adjustItemQty(matches[0].id, -qtyDelta, 'Scan Take Out');
          updatedCount++;
        } else {
          showToast(`No matching item found to remove for "${item.name}".`);
        }
      }
    });

    state.scanReviewItems = [];
    renderScanReviewList();
    clearScanPhoto();
    renderPantry();
    refreshQRExistingSelect();
    showToast(`Updated ${updatedCount} item${updatedCount === 1 ? '' : 's'}!`);
    triggerSync(true);
    switchTab('pantry');
  }

  /* ---------------- TAB 2: PANTRY ---------------- */
  function renderPantry() {
    const allItems = S.getInventory();
    const listEl = $('pantry-list');
    const emptyEl = $('pantry-empty-state');
    const countEl = $('pantry-count-text');

    if (!allItems.length) {
      listEl.innerHTML = '';
      emptyEl.classList.remove('hidden');
      countEl.textContent = '0 items';
      const lowChip = $('btn-jump-low-stock');
      if (lowChip) lowChip.classList.add('hidden');
      return;
    }

    emptyEl.classList.add('hidden');
    const q = state.pantrySearch.trim().toLowerCase();
    const filtered = allItems.filter((item) => {
      if (state.pantryFilter === 'Low Stock' && Number(item.qty) > Number(item.minQty ?? 1)) return false;
      if (state.pantryFilter !== 'All' && state.pantryFilter !== 'Low Stock' && item.category !== state.pantryFilter) {
        return false;
      }
      if (!q) return true;
      const hay = `${item.id} ${item.name} ${item.brand || ''} ${item.description || ''} ${item.size || ''} ${item.category || ''}`.toLowerCase();
      return hay.includes(q);
    });

    countEl.textContent = `${filtered.length} of ${allItems.length} item${allItems.length === 1 ? '' : 's'}`;

    const lowCount = allItems.filter((item) => Number(item.qty) <= Number(item.minQty ?? 1)).length;
    const lowChip = $('btn-jump-low-stock');
    if (lowChip) {
      lowChip.textContent = `${lowCount} low stock`;
      lowChip.classList.toggle('hidden', lowCount === 0);
    }

    if (!filtered.length) {
      listEl.innerHTML = `<div class="card"><p class="field-help" style="text-align:center;">No items match your current search or filter.</p></div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((item) => {
        const isLow = Number(item.qty) <= Number(item.minQty ?? 1);
        const sub = [item.brand, item.size, item.unit].filter(Boolean).join(' • ');
        return `
          <article class="item-card ${isLow ? 'low-stock' : ''}" data-id="${escapeHtml(item.id)}">
            <div class="item-top">
              <div class="item-info">
                <h3 class="item-name">${escapeHtml(item.name)}</h3>
                ${sub ? `<p class="item-meta">${escapeHtml(sub)}</p>` : ''}
                ${item.description ? `<p class="item-meta">${escapeHtml(item.description)}</p>` : ''}
                <div class="item-badges">
                  <span class="badge badge-muted">${escapeHtml(item.category)}</span>
                  <span class="badge badge-muted mono">${escapeHtml(item.id)}</span>
                  ${isLow ? `<span class="badge badge-low">Low Stock (min ${escapeHtml(item.minQty)})</span>` : `<span class="badge badge-sage">Min ${escapeHtml(item.minQty)}</span>`}
                </div>
              </div>
              <div class="qty-control" aria-label="Quantity controls for ${escapeHtml(item.name)}">
                <button type="button" class="qty-btn minus" data-action="dec" data-id="${escapeHtml(item.id)}" aria-label="Decrease quantity">−</button>
                <span class="qty-val">${escapeHtml(item.qty)}</span>
                <button type="button" class="qty-btn plus" data-action="inc" data-id="${escapeHtml(item.id)}" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <div class="item-actions">
              <span>${item.updatedAt ? `Updated ${new Date(item.updatedAt).toLocaleDateString()}` : ''}</span>
              <div class="item-action-btns">
                <button type="button" class="btn btn-outline btn-small" data-action="qr" data-id="${escapeHtml(item.id)}">QR</button>
                <button type="button" class="btn btn-outline btn-small" data-action="edit" data-id="${escapeHtml(item.id)}">Edit</button>
                <button type="button" class="btn btn-danger-outline btn-small" data-action="delete" data-id="${escapeHtml(item.id)}">Delete</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function handlePantryClick(e) {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;

    if (action === 'inc') {
      S.adjustItemQty(id, 1, 'Quick +');
      renderPantry();
      triggerSync(true);
    } else if (action === 'dec') {
      S.adjustItemQty(id, -1, 'Quick −');
      renderPantry();
      triggerSync(true);
    } else if (action === 'edit') {
      const item = S.getInventory().find((i) => i.id === id);
      if (item) openItemModal(item);
    } else if (action === 'qr') {
      const item = S.getInventory().find((i) => i.id === id);
      if (item) {
        switchTab('qr');
        loadItemIntoQRBuilder(item);
      }
    } else if (action === 'delete') {
      if (window.confirm('Delete this item from your pantry?')) {
        S.deleteItem(id);
        renderPantry();
        refreshQRExistingSelect();
        showToast('Item deleted.');
        triggerSync(true);
      }
    }
  }

  /* ---------------- MODAL: ADD / EDIT ITEM ---------------- */
  function openItemModal(item = null) {
    const modal = $('item-modal');
    const isEdit = Boolean(item && item.id);
    $('item-modal-title').textContent = isEdit ? `Edit ${item.name}` : (state.scanMode === 'out' ? 'Take Out Item Manually' : 'Add Pantry Item');
    $('modal-item-id').value = isEdit ? item.id : '';
    $('modal-name').value = item?.name || '';
    $('modal-brand').value = item?.brand || '';
    $('modal-size').value = item?.size || '';
    $('modal-desc').value = item?.description || '';
    $('modal-unit').value = item?.unit || 'can';
    $('modal-category').value = item?.category || 'Pantry';
    $('modal-qty').value = item?.qty ?? 1;
    $('modal-min-qty').value = item?.minQty ?? 1;
    $('modal-qty-label').textContent = isEdit ? 'Current Quantity' : 'Quantity';
    modal.classList.remove('hidden');
    $('modal-name').focus();
  }

  function closeItemModal() {
    $('item-modal').classList.add('hidden');
  }

  function handleItemModalSubmit(e) {
    e.preventDefault();
    const id = $('modal-item-id').value.trim();
    const name = $('modal-name').value.trim();
    if (!name) return;

    const record = S.upsertItem({
      id: id || undefined,
      name,
      brand: $('modal-brand').value.trim(),
      size: $('modal-size').value.trim(),
      description: $('modal-desc').value.trim(),
      unit: $('modal-unit').value,
      category: $('modal-category').value,
      qty: Math.max(0, parseInt($('modal-qty').value, 10) || 0),
      minQty: Math.max(0, parseInt($('modal-min-qty').value, 10) || 0)
    });

    S.appendLog({
      action: id ? 'edit' : 'stock_in',
      itemId: record.id,
      name: record.name,
      newQty: record.qty,
      reason: id ? 'Manual edit' : 'Manual entry'
    });

    closeItemModal();
    renderPantry();
    refreshQRExistingSelect();
    showToast(id ? `Saved ${record.name}` : `Added ${record.name} (${record.id})`);
    triggerSync(true);
    if (state.activeTab === 'scan') switchTab('pantry');
  }

  /* ---------------- TAB 3: QR LABELS ---------------- */
  function setQRType(type) {
    state.qrType = type === 'meal' ? 'meal' : 'item';
    $('qr-type-item').classList.toggle('active', state.qrType === 'item');
    $('qr-type-meal').classList.toggle('active', state.qrType === 'meal');
    $('qr-name-label').textContent = state.qrType === 'meal' ? 'Meal Name' : 'Item Name';
    $('qr-size-label').textContent = state.qrType === 'meal' ? 'Servings / Container' : 'Size / Qty';
    if (state.qrType === 'meal' && $('qr-category').value === 'Pantry') {
      $('qr-category').value = 'Meals';
    }
    updateQRCanvas();
  }

  function refreshQRExistingSelect() {
    const sel = $('qr-existing-select');
    const items = S.getInventory();
    const cur = sel.value;
    sel.innerHTML = [
      `<option value="">— Create new permanent QR ID —</option>`,
      ...items.map((i) => `<option value="${escapeHtml(i.id)}">${escapeHtml(i.name)} (${escapeHtml(i.id)})</option>`)
    ].join('');
    if (cur && items.some((i) => i.id === cur)) sel.value = cur;
  }

  function loadItemIntoQRBuilder(item) {
    setQRType(item.category === 'Meals' ? 'meal' : 'item');
    state.qrId = item.id;
    $('qr-existing-select').value = item.id;
    $('qr-id-display').value = item.id;
    $('qr-name').value = item.name || '';
    $('qr-desc').value = item.description || '';
    $('qr-size').value = [item.size, item.unit].filter(Boolean).join(' ');
    $('qr-category').value = item.category || 'Pantry';
    updateQRCanvas();
  }

  async function handleQRFileChange(e) {
    const file = e.target.files && e.target.files[0];
    const errEl = $('qr-error');
    errEl.classList.add('hidden');
    if (!file) return;

    try {
      const full = await G.compressImageToJpeg(file, 900, 0.82);
      const thumb = await G.compressImageToJpeg(file, 260, 0.72);
      state.qrCompressed = full;
      state.qrPhotoDataUrl = full.dataUrl;
      state.qrThumbDataUrl = thumb.dataUrl;
      $('qr-preview-img').src = full.dataUrl;
      $('qr-preview-img').classList.remove('hidden');
      $('qr-photo-placeholder').classList.add('hidden');
      $('btn-qr-clear-photo').hidden = false;
      updateQRCanvas();
    } catch (err) {
      errEl.textContent = err.message || 'Could not load photo.';
      errEl.classList.remove('hidden');
    }
  }

  function clearQRPhoto() {
    state.qrCompressed = null;
    state.qrPhotoDataUrl = '';
    state.qrThumbDataUrl = '';
    $('qr-file-input').value = '';
    $('qr-preview-img').src = '';
    $('qr-preview-img').classList.add('hidden');
    $('qr-photo-placeholder').classList.remove('hidden');
    $('btn-qr-clear-photo').hidden = true;
    updateQRCanvas();
  }

  async function fillQRDetailsWithGemini() {
    const errEl = $('qr-error');
    errEl.classList.add('hidden');
    if (!state.qrCompressed) {
      errEl.textContent = 'Add a photo above first to fill details with Gemini.';
      errEl.classList.remove('hidden');
      return;
    }
    const settings = S.getSettings();
    if (!settings.geminiApiKey) {
      errEl.textContent = 'Add your Gemini API key in Settings first.';
      errEl.classList.remove('hidden');
      return;
    }
    const btn = $('btn-qr-gemini-fill');
    btn.disabled = true;
    btn.textContent = 'Reading photo...';
    try {
      const draft = await G.draftLabelDetails(state.qrCompressed, state.qrType, settings);
      if (draft.name) $('qr-name').value = draft.name;
      if (draft.description) $('qr-desc').value = draft.description;
      if (draft.size) $('qr-size').value = draft.size;
      if (draft.category) $('qr-category').value = draft.category;
      updateQRCanvas();
      showToast('Details drafted from photo!');
    } catch (err) {
      errEl.textContent = err.message || 'Could not read photo.';
      errEl.classList.remove('hidden');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Fill Details with Gemini';
    }
  }

  async function updateQRCanvas() {
    const canvas = $('qr-label-canvas');
    if (!canvas) return;
    $('qr-id-display').value = state.qrId;
    const url = await Label.renderLabelCard(canvas, {
      type: state.qrType,
      id: state.qrId,
      name: $('qr-name').value.trim() || (state.qrType === 'meal' ? 'Homemade Meal' : 'Pantry Item'),
      description: $('qr-desc').value.trim(),
      size: $('qr-size').value.trim(),
      category: $('qr-category').value,
      photoDataUrl: state.qrPhotoDataUrl || state.qrThumbDataUrl
    });
    $('qr-url-preview').textContent = url;
  }

  function saveQRToLibrary() {
    const name = $('qr-name').value.trim();
    if (!name) {
      showToast('Please enter an Item or Meal Name first.');
      $('qr-name').focus();
      return;
    }
    const url = Label.buildPermanentUrl(state.qrType, state.qrId);
    S.upsertQRLabel({
      id: state.qrId,
      type: state.qrType,
      name,
      description: $('qr-desc').value.trim(),
      size: $('qr-size').value.trim(),
      category: $('qr-category').value,
      url,
      thumbDataUrl: state.qrThumbDataUrl
    });
    renderQRLibrary();
    showToast(`Saved ${state.qrId} to My QR Library!`);
    triggerSync(true);
  }

  function renderQRLibrary() {
    const list = S.getQRLabels();
    const wrap = $('qr-library-list');
    const empty = $('qr-library-empty');
    $('qr-library-count').textContent = `${list.length} saved`;

    if (!list.length) {
      wrap.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');
    wrap.innerHTML = list
      .map(
        (l) => `
          <div class="qr-lib-item">
            <div class="qr-lib-info">
              <strong>${escapeHtml(l.name)}</strong>
              <span>${l.type === 'meal' ? 'Meal Card' : 'Item'} • <span class="mono">${escapeHtml(l.id)}</span>${l.size ? ` • ${escapeHtml(l.size)}` : ''}</span>
            </div>
            <div class="qr-lib-actions">
              <button type="button" class="btn btn-outline btn-small" data-qr-load="${escapeHtml(l.id)}">Load</button>
              <button type="button" class="btn btn-danger-outline btn-small" data-qr-del="${escapeHtml(l.id)}">×</button>
            </div>
          </div>
        `
      )
      .join('');
  }

  async function exportQRPng() {
    await updateQRCanvas();
    const safeName = ($('qr-name').value.trim() || state.qrId)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const filename = `shelbye-qr-${state.qrId}-${safeName || 'label'}.png`;
    try {
      const outcome = await Label.shareOrDownloadPng($('qr-label-canvas'), filename);
      if (outcome === 'shared') showToast('Shared label PNG!');
      else if (outcome === 'downloaded') showToast('Saved label PNG!');
    } catch (err) {
      showToast(err.message || 'Could not export PNG.');
    }
  }

  /* ---------------- TAB 4: SETTINGS ---------------- */
  function populateSettingsForm() {
    const s = S.getSettings();
    $('setting-gemini-key').value = s.geminiApiKey || '';
    $('setting-gemini-model').value = s.geminiModel || 'gemini-2.5-flash';
    $('setting-sheet-url').value = s.sheetUrl || '';
    $('setting-passcode').value = s.passcode || '';
    updateSyncPills();
  }

  /* ---------------- DEEP LINKS (?item= / ?meal=) ---------------- */
  function handleDeepLink() {
    const params = new URLSearchParams(window.location.search);
    const itemId = params.get('item');
    const mealId = params.get('meal');
    if (itemId) {
      const found = S.getInventory().find((i) => i.id === itemId);
      if (found) {
        switchTab('pantry');
        $('pantry-search').value = itemId;
        state.pantrySearch = itemId;
        renderPantry();
        showToast(`Opened ${found.name} (${itemId})`);
      } else {
        switchTab('qr');
        state.qrId = itemId;
        $('qr-id-display').value = itemId;
        updateQRCanvas();
        showToast(`ID ${itemId} ready to add or view.`);
      }
    } else if (mealId) {
      const found = S.getQRLabels().find((l) => l.id === mealId);
      switchTab('qr');
      setQRType('meal');
      state.qrId = mealId;
      if (found) {
        $('qr-name').value = found.name || '';
        $('qr-desc').value = found.description || '';
        $('qr-size').value = found.size || '';
        $('qr-category').value = found.category || 'Meals';
        state.qrThumbDataUrl = found.thumbDataUrl || '';
        state.qrPhotoDataUrl = found.thumbDataUrl || '';
      }
      updateQRCanvas();
      showToast(`Opened meal card ${mealId}`);
    }
  }

  /* ---------------- WIRE EVENTS ---------------- */
  function init() {
    // Bottom nav
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Scan tab
    $('mode-stock-in').addEventListener('click', () => setScanMode('in'));
    $('mode-stock-out').addEventListener('click', () => setScanMode('out'));
    $('scan-file-input').addEventListener('change', handleScanFileChange);
    $('btn-scan-clear-photo').addEventListener('click', clearScanPhoto);
    $('btn-identify-gemini').addEventListener('click', identifyWithGemini);
    $('btn-open-manual-entry').addEventListener('click', () => openItemModal(null));
    $('btn-add-review-row').addEventListener('click', () => {
      state.scanReviewItems.push({
        name: '',
        brand: '',
        description: '',
        size: '',
        unit: 'ct',
        category: 'Pantry',
        quantity: 1,
        matchedId: '',
        matches: []
      });
      renderScanReviewList();
    });
    $('scan-review-list').addEventListener('input', handleReviewInput);
    $('scan-review-list').addEventListener('change', handleReviewInput);
    $('scan-review-list').addEventListener('click', (e) => {
      const rm = e.target.closest('[data-remove-review]');
      if (rm) {
        state.scanReviewItems.splice(Number(rm.dataset.removeReview), 1);
        renderScanReviewList();
      }
    });
    $('btn-confirm-scan').addEventListener('click', confirmScanUpdates);

    // Pantry tab
    $('pantry-search').addEventListener('input', (e) => {
      state.pantrySearch = e.target.value;
      renderPantry();
    });
    $('pantry-filters').addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;
      document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      state.pantryFilter = pill.dataset.filter;
      renderPantry();
    });
    $('pantry-list').addEventListener('click', handlePantryClick);
    $('btn-pantry-add-item').addEventListener('click', () => openItemModal(null));
    $('btn-jump-low-stock').addEventListener('click', () => {
      state.pantryFilter = 'Low Stock';
      document.querySelectorAll('.filter-pill').forEach((p) => {
        p.classList.toggle('active', p.dataset.filter === 'Low Stock');
      });
      renderPantry();
    });
    $('btn-load-sample').addEventListener('click', () => {
      S.loadSamplePantry();
      renderPantry();
      refreshQRExistingSelect();
      showToast('Loaded 4 fictional sample pantry items!');
    });
    $('btn-empty-go-scan').addEventListener('click', () => switchTab('scan'));
    $('btn-pantry-sync').addEventListener('click', () => triggerSync(false));

    // Modal
    $('btn-close-item-modal').addEventListener('click', closeItemModal);
    $('btn-cancel-item-modal').addEventListener('click', closeItemModal);
    $('item-modal-form').addEventListener('submit', handleItemModalSubmit);
    $('item-modal').addEventListener('click', (e) => {
      if (e.target === $('item-modal')) closeItemModal();
    });

    // QR tab
    $('qr-type-item').addEventListener('click', () => setQRType('item'));
    $('qr-type-meal').addEventListener('click', () => setQRType('meal'));
    $('qr-existing-select').addEventListener('change', (e) => {
      const id = e.target.value;
      if (!id) {
        state.qrId = S.generatePermanentId('MSP');
        $('qr-id-display').value = state.qrId;
        updateQRCanvas();
        return;
      }
      const item = S.getInventory().find((i) => i.id === id);
      if (item) loadItemIntoQRBuilder(item);
    });
    $('qr-file-input').addEventListener('change', handleQRFileChange);
    $('btn-qr-clear-photo').addEventListener('click', clearQRPhoto);
    $('btn-qr-gemini-fill').addEventListener('click', fillQRDetailsWithGemini);
    $('btn-qr-new-id').addEventListener('click', () => {
      state.qrId = S.generatePermanentId('MSP');
      $('qr-existing-select').value = '';
      updateQRCanvas();
    });
    ['qr-name', 'qr-desc', 'qr-size', 'qr-category'].forEach((id) => {
      $(id).addEventListener('input', updateQRCanvas);
      $(id).addEventListener('change', updateQRCanvas);
    });
    $('btn-qr-save-library').addEventListener('click', saveQRToLibrary);
    $('btn-qr-share-png').addEventListener('click', exportQRPng);
    $('btn-qr-print').addEventListener('click', () => window.print());
    $('qr-library-list').addEventListener('click', (e) => {
      const loadBtn = e.target.closest('[data-qr-load]');
      const delBtn = e.target.closest('[data-qr-del]');
      if (loadBtn) {
        const rec = S.getQRLabels().find((l) => l.id === loadBtn.dataset.qrLoad);
        if (rec) {
          setQRType(rec.type);
          state.qrId = rec.id;
          $('qr-name').value = rec.name || '';
          $('qr-desc').value = rec.description || '';
          $('qr-size').value = rec.size || '';
          $('qr-category').value = rec.category || 'Pantry';
          state.qrThumbDataUrl = rec.thumbDataUrl || '';
          state.qrPhotoDataUrl = rec.thumbDataUrl || '';
          if (state.qrPhotoDataUrl) {
            $('qr-preview-img').src = state.qrPhotoDataUrl;
            $('qr-preview-img').classList.remove('hidden');
            $('qr-photo-placeholder').classList.add('hidden');
            $('btn-qr-clear-photo').hidden = false;
          }
          updateQRCanvas();
          showToast(`Loaded ${rec.id}`);
        }
      } else if (delBtn) {
        if (window.confirm('Remove this saved QR label from your library?')) {
          S.deleteQRLabel(delBtn.dataset.qrDel);
          renderQRLibrary();
          showToast('Removed from QR Library.');
        }
      }
    });

    // Settings tab
    $('btn-toggle-key').addEventListener('click', () => {
      const input = $('setting-gemini-key');
      const hidden = input.type === 'password';
      input.type = hidden ? 'text' : 'password';
      $('btn-toggle-key').textContent = hidden ? 'Hide' : 'Show';
    });
    $('btn-save-gemini').addEventListener('click', () => {
      S.saveSettings({
        geminiApiKey: $('setting-gemini-key').value.trim(),
        geminiModel: $('setting-gemini-model').value
      });
      showToast('Gemini settings saved locally!');
    });
    $('btn-save-sync').addEventListener('click', () => {
      S.saveSettings({
        sheetUrl: $('setting-sheet-url').value.trim(),
        passcode: $('setting-passcode').value.trim()
      });
      updateSyncPills();
      showToast('Sync settings saved!');
    });
    $('btn-test-sync').addEventListener('click', async () => {
      const msgEl = $('sync-status-msg');
      msgEl.className = 'inline-alert';
      msgEl.textContent = 'Testing connection...';
      try {
        const res = await Sync.testConnection($('setting-sheet-url').value, $('setting-passcode').value);
        msgEl.className = 'inline-alert success';
        msgEl.textContent = `Connected! Sheet ready (${res.sheetName || 'Mrs. Shelbye Pantry'}).`;
        showToast('Google Sheet connection OK!');
      } catch (err) {
        msgEl.className = 'inline-alert error';
        msgEl.textContent = err.message || 'Connection test failed.';
      }
    });
    $('btn-sync-now').addEventListener('click', () => triggerSync(false));

    $('btn-export-csv').addEventListener('click', async () => {
      const csv = S.exportInventoryCSV();
      const dateStr = new Date().toISOString().slice(0, 10);
      const outcome = await Label.shareOrDownloadTextFile(csv, `shelbyes-pantry-${dateStr}.csv`, 'text/csv;charset=utf-8');
      if (outcome !== 'cancelled') showToast('Exported Inventory CSV!');
    });
    $('btn-export-json').addEventListener('click', async () => {
      const json = S.exportJSONBackup();
      const dateStr = new Date().toISOString().slice(0, 10);
      const outcome = await Label.shareOrDownloadTextFile(json, `shelbyes-pantry-backup-${dateStr}.json`, 'application/json');
      if (outcome !== 'cancelled') showToast('Exported JSON Backup!');
    });
    $('input-import-json').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const result = S.importJSONBackup(text);
        renderPantry();
        renderQRLibrary();
        refreshQRExistingSelect();
        showToast(`Imported ${result.inventoryCount} items & ${result.qrCount} labels!`);
      } catch (err) {
        showToast(err.message || 'Import failed.');
      } finally {
        e.target.value = '';
      }
    });
    $('btn-clear-all-data').addEventListener('click', () => {
      if (window.confirm('Clear all local inventory, QR labels, and logs on this device? (Keys/URLs stay saved.)')) {
        S.clearAllData();
        renderPantry();
        renderQRLibrary();
        refreshQRExistingSelect();
        showToast('Local data cleared.');
      }
    });

    // Initial render
    setScanMode('in');
    updateSyncPills();
    renderPantry();
    renderQRLibrary();
    refreshQRExistingSelect();
    populateSettingsForm();
    updateQRCanvas();
    handleDeepLink();

    // Register service worker (relative path)
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch((err) => {
          console.warn('Service worker registration skipped:', err);
        });
      });
    }

    // Android Chrome native install prompt
    let deferredInstallPrompt = null;
    const installBtn = $('btn-pwa-install');
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (installBtn) installBtn.classList.remove('hidden');
    });
    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        const { outcome } = await deferredInstallPrompt.userChoice;
        if (outcome === 'accepted') {
          installBtn.classList.add('hidden');
          showToast('Installed Mrs. Shelbye\'s Pantry!');
        }
        deferredInstallPrompt = null;
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
