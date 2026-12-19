/**
 * Antique Lister — Application Controller
 * V1 workflow: Snap/Upload (1-3 compressed photos) -> AI Draft (Gemini Vision) ->
 * Review/Verify -> Export Whatnot CSV + Photos ZIP + Two-Phone JSON Merge.
 */

import {
  DEFAULT_GEMINI_MODEL,
  generateId,
  getSettings,
  saveSetting,
  peekNextSku,
  allocateNextSku,
  getAllItems,
  saveItem,
  deleteItem,
  clearSampleItems,
  clearAllItems,
  exportJsonBatch,
  mergeJsonBatch,
} from './db.js';
import { compressImageFile, dataUrlToBytes } from './image-utils.js';
import { draftListingWithGemini } from './gemini.js';
import { SHIPPING_PROFILES, buildWhatnotCsv } from './csv.js';
import { buildZipBlob } from './zip.js';
import { buildSampleAntiques } from './sample.js';

const state = {
  items: [],
  invFilter: 'all', // 'all' | 'verified' | 'draft'
  invSearch: '',
  editingItem: null,
  isEditingExisting: false,
  photos: { front: null, mark: null, flaw: null },
  snackbarTimer: null,
  confirmAction: null, // () => Promise<void>
  clearAllStep: 0,
};

const els = {
  headerTitle: document.getElementById('header-title'),
  deviceTagPill: document.getElementById('device-tag-pill'),

  viewInventory: document.getElementById('view-inventory'),
  viewCapture: document.getElementById('view-capture'),
  viewExport: document.getElementById('view-export'),
  viewSettings: document.getElementById('view-settings'),

  navInventory: document.getElementById('nav-inventory'),
  navCapture: document.getElementById('nav-capture'),
  navExport: document.getElementById('nav-export'),
  navSettings: document.getElementById('nav-settings'),

  invCountLabel: document.getElementById('inventory-count-label'),
  invSearch: document.getElementById('inv-search'),
  invFilterPills: document.getElementById('inv-filter-pills'),
  inventoryList: document.getElementById('inventory-list'),

  captureHeading: document.getElementById('capture-heading'),
  captureSkuLabel: document.getElementById('capture-sku-label'),
  btnNewItem: document.getElementById('btn-new-item'),

  previewFront: document.getElementById('preview-front'),
  previewMark: document.getElementById('preview-mark'),
  previewFlaw: document.getElementById('preview-flaw'),
  inputPhotoFront: document.getElementById('input-photo-front'),
  inputPhotoMark: document.getElementById('input-photo-mark'),
  inputPhotoFlaw: document.getElementById('input-photo-flaw'),

  itemHint: document.getElementById('item-hint'),
  btnDraftAi: document.getElementById('btn-draft-ai'),
  aiStatusMsg: document.getElementById('ai-status-msg'),

  itemForm: document.getElementById('item-form'),
  itemTitle: document.getElementById('item-title'),
  titleCharCount: document.getElementById('title-char-count'),
  itemCategory: document.getElementById('item-category'),
  itemSubCategory: document.getElementById('item-subcategory'),
  itemCondition: document.getElementById('item-condition'),
  itemEra: document.getElementById('item-era'),
  itemDescription: document.getElementById('item-description'),
  itemType: document.getElementById('item-type'),
  itemPrice: document.getElementById('item-price'),
  itemQty: document.getElementById('item-qty'),
  itemShipping: document.getElementById('item-shipping'),
  itemOfferable: document.getElementById('item-offerable'),
  itemVerified: document.getElementById('item-verified'),
  btnSaveItem: document.getElementById('btn-save-item'),
  btnDeleteItem: document.getElementById('btn-delete-item'),

  exportScope: document.getElementById('export-scope'),
  exportShippingDefault: document.getElementById('export-shipping-default'),
  exportIncludeSku: document.getElementById('export-include-sku'),
  exportPreview: document.getElementById('export-preview'),
  btnExportCsv: document.getElementById('btn-export-csv'),
  btnExportZip: document.getElementById('btn-export-zip'),
  btnExportJson: document.getElementById('btn-export-json'),
  btnImportJson: document.getElementById('btn-import-json'),
  inputImportJson: document.getElementById('input-import-json'),

  settingDeviceTag: document.getElementById('setting-device-tag'),
  settingNextSku: document.getElementById('setting-next-sku'),
  settingApiKey: document.getElementById('setting-api-key'),
  btnToggleKey: document.getElementById('btn-toggle-key'),
  settingModel: document.getElementById('setting-model'),
  btnLoadSample: document.getElementById('btn-load-sample'),
  btnClearSample: document.getElementById('btn-clear-sample'),
  btnClearAll: document.getElementById('btn-clear-all'),

  snackbar: document.getElementById('snackbar'),
  snackbarMsg: document.getElementById('snackbar-msg'),

  confirmModal: document.getElementById('confirm-modal'),
  confirmTitle: document.getElementById('confirm-title'),
  confirmBody: document.getElementById('confirm-body'),
  btnConfirmCancel: document.getElementById('btn-confirm-cancel'),
  btnConfirmOk: document.getElementById('btn-confirm-ok'),
};

function showSnackbar(message) {
  if (state.snackbarTimer) clearTimeout(state.snackbarTimer);
  els.snackbarMsg.textContent = message;
  els.snackbar.classList.remove('hidden');
  state.snackbarTimer = setTimeout(() => els.snackbar.classList.add('hidden'), 2800);
}

function downloadBlobFallback(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

async function downloadBlob(blob, filename, title) {
  const file = new File([blob], filename, { type: blob.type || 'application/octet-stream' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: title || filename });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      // Fall through to the blob download link on share failure.
    }
  }
  downloadBlobFallback(blob, filename);
}

function populateShippingSelects() {
  [els.itemShipping, els.exportShippingDefault].forEach((sel) => {
    sel.innerHTML = '';
    SHIPPING_PROFILES.forEach((profile) => {
      const opt = document.createElement('option');
      opt.value = profile;
      opt.textContent = profile;
      sel.appendChild(opt);
    });
  });
}

function refreshHeaderAndSettingsBadges() {
  const s = getSettings();
  els.deviceTagPill.textContent = `Tag: ${s.deviceTag}`;
  els.settingNextSku.textContent = peekNextSku(s.deviceTag);
  if (!state.isEditingExisting) {
    els.captureSkuLabel.textContent = `Next SKU: ${peekNextSku(s.deviceTag)}`;
  }
}

function showView(name) {
  const views = {
    inventory: [els.viewInventory, els.navInventory, 'Antique Lister'],
    capture: [els.viewCapture, els.navCapture, state.isEditingExisting ? 'Edit Item' : 'Capture Item'],
    export: [els.viewExport, els.navExport, 'Export & Merge'],
    settings: [els.viewSettings, els.navSettings, 'Settings'],
  };

  Object.values(views).forEach(([el, navBtn]) => {
    el.classList.add('hidden');
    navBtn.classList.remove('active');
    navBtn.removeAttribute('aria-current');
  });

  const [targetEl, targetNav, title] = views[name];
  targetEl.classList.remove('hidden');
  targetNav.classList.add('active');
  targetNav.setAttribute('aria-current', 'page');
  els.headerTitle.textContent = title;
}

// --- Photo Slots ---

const PHOTO_LABELS = {
  front: '1. Overall / Front',
  mark: "2. Bottom / Maker's Mark",
  flaw: '3. Flaws / Details',
};

function renderPhotoSlot(slot) {
  const previewMap = {
    front: els.previewFront,
    mark: els.previewMark,
    flaw: els.previewFlaw,
  };
  const previewEl = previewMap[slot];
  const removeBtn = document.querySelector(`.photo-remove-btn[data-remove="${slot}"]`);
  const dataUrl = state.photos[slot];

  previewEl.innerHTML = '';
  if (dataUrl) {
    const img = document.createElement('img');
    img.src = dataUrl;
    img.alt = PHOTO_LABELS[slot];
    previewEl.appendChild(img);
    removeBtn.classList.remove('hidden');
  } else {
    const span = document.createElement('span');
    span.className = 'photo-placeholder';
    span.textContent = PHOTO_LABELS[slot];
    previewEl.appendChild(span);
    removeBtn.classList.add('hidden');
  }
}

function renderAllPhotoSlots() {
  renderPhotoSlot('front');
  renderPhotoSlot('mark');
  renderPhotoSlot('flaw');
}

async function handlePhotoSelected(slot, file) {
  if (!file) return;
  try {
    showSnackbar('Compressing photo...');
    state.photos[slot] = await compressImageFile(file, 1200, 0.8);
    renderPhotoSlot(slot);
    showSnackbar('Photo ready (compressed to JPEG)');
  } catch (err) {
    showSnackbar(err.message || 'Could not process photo');
  }
}

// --- Capture / Edit Form ---

function updateTitleCount() {
  els.titleCharCount.textContent = `${els.itemTitle.value.length} / 80`;
}

function setAiStatus(text, isError = false) {
  if (!text) {
    els.aiStatusMsg.classList.add('hidden');
    els.aiStatusMsg.textContent = '';
    els.aiStatusMsg.classList.remove('error');
    return;
  }
  els.aiStatusMsg.textContent = text;
  els.aiStatusMsg.classList.toggle('error', isError);
  els.aiStatusMsg.classList.remove('hidden');
}

function resetCaptureForm() {
  const s = getSettings();
  state.editingItem = null;
  state.isEditingExisting = false;
  state.photos = { front: null, mark: null, flaw: null };

  els.captureHeading.textContent = 'Capture Item';
  els.captureSkuLabel.textContent = `Next SKU: ${peekNextSku(s.deviceTag)}`;
  els.itemHint.value = '';
  els.itemTitle.value = '';
  els.itemCategory.value = 'Estate Sales & Antiques';
  els.itemSubCategory.value = 'Vintage Decor';
  els.itemCondition.value = 'Good - Vintage Wear';
  els.itemEra.value = '';
  els.itemDescription.value = '';
  els.itemType.value = 'Auction';
  els.itemPrice.value = '';
  els.itemQty.value = '1';
  els.itemShipping.value = s.defaultShippingProfile;
  els.itemOfferable.checked = s.defaultOfferable;
  els.itemVerified.checked = false;
  els.btnSaveItem.textContent = 'Save Item';
  els.btnDeleteItem.classList.add('hidden');

  els.inputPhotoFront.value = '';
  els.inputPhotoMark.value = '';
  els.inputPhotoFlaw.value = '';

  renderAllPhotoSlots();
  updateTitleCount();
  setAiStatus('');
}

function openItemForEdit(item) {
  state.editingItem = item;
  state.isEditingExisting = true;
  state.photos = {
    front: item.photos?.front || null,
    mark: item.photos?.mark || null,
    flaw: item.photos?.flaw || null,
  };

  els.captureHeading.textContent = 'Edit Item';
  els.captureSkuLabel.textContent = `SKU: ${item.sku}`;
  els.itemHint.value = item.hint || '';
  els.itemTitle.value = item.title || '';
  els.itemCategory.value = item.category || 'Estate Sales & Antiques';
  els.itemSubCategory.value = item.subCategory || 'Vintage Decor';
  els.itemCondition.value = item.condition || 'Good - Vintage Wear';
  els.itemEra.value = item.eraOrMaker || '';
  els.itemDescription.value = item.description || '';
  els.itemType.value = item.suggestedType || 'Auction';
  els.itemPrice.value = item.suggestedPrice !== '' && item.suggestedPrice !== null ? item.suggestedPrice : '';
  els.itemQty.value = item.quantity || 1;
  els.itemShipping.value = item.shippingProfile || getSettings().defaultShippingProfile;
  els.itemOfferable.checked = Boolean(item.offerable);
  els.itemVerified.checked = Boolean(item.verified);
  els.btnSaveItem.textContent = 'Save Changes';
  els.btnDeleteItem.classList.remove('hidden');

  renderAllPhotoSlots();
  updateTitleCount();
  setAiStatus('');
  showView('capture');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

async function handleDraftWithAi() {
  const s = getSettings();
  els.btnDraftAi.disabled = true;
  els.btnDraftAi.textContent = 'Drafting with Gemini...';
  setAiStatus('Sending compressed photos to Gemini Vision...');

  try {
    const draft = await draftListingWithGemini({
      apiKey: s.apiKey,
      model: s.model,
      photos: state.photos,
      hint: els.itemHint.value,
    });

    if (draft.title) els.itemTitle.value = draft.title;
    if (draft.category) els.itemCategory.value = draft.category;
    if (draft.subCategory) els.itemSubCategory.value = draft.subCategory;
    if (draft.condition) {
      const hasOption = Array.from(els.itemCondition.options).some((o) => o.value === draft.condition);
      if (!hasOption) {
        const opt = document.createElement('option');
        opt.value = draft.condition;
        opt.textContent = draft.condition;
        els.itemCondition.appendChild(opt);
      }
      els.itemCondition.value = draft.condition;
    }
    if (draft.eraOrMaker) els.itemEra.value = draft.eraOrMaker;
    if (draft.description) els.itemDescription.value = draft.description;
    if (draft.suggestedType) els.itemType.value = draft.suggestedType;
    if (draft.suggestedPrice !== '') els.itemPrice.value = draft.suggestedPrice;

    updateTitleCount();
    setAiStatus('Draft ready! Review every field (especially Era/Maker estimate) before marking Verified.');
  } catch (err) {
    setAiStatus(err.message || 'Could not draft with AI. You can enter details manually.', true);
  } finally {
    els.btnDraftAi.disabled = false;
    els.btnDraftAi.textContent = 'Draft with AI (Gemini Vision)';
  }
}

async function handleSaveItem(event) {
  event.preventDefault();
  const s = getSettings();
  const now = Date.now();
  const title = els.itemTitle.value.trim().slice(0, 80);

  if (!title && !state.photos.front && !state.photos.mark && !state.photos.flaw) {
    showSnackbar('Add a photo or title before saving');
    return;
  }

  const sku = state.isEditingExisting
    ? state.editingItem.sku
    : allocateNextSku(s.deviceTag);

  const verified = els.itemVerified.checked;
  const item = {
    id: state.isEditingExisting ? state.editingItem.id : generateId(),
    sku,
    deviceTag: state.isEditingExisting ? state.editingItem.deviceTag : s.deviceTag,
    createdAt: state.isEditingExisting ? state.editingItem.createdAt : now,
    updatedAt: now,
    hint: els.itemHint.value.trim(),
    photos: { ...state.photos },
    title: title || `Untitled Item ${sku}`,
    category: els.itemCategory.value.trim() || 'Estate Sales & Antiques',
    subCategory: els.itemSubCategory.value.trim() || 'Vintage Decor',
    condition: els.itemCondition.value,
    eraOrMaker: els.itemEra.value.trim(),
    description: els.itemDescription.value.trim(),
    suggestedType: els.itemType.value === 'Buy It Now' ? 'Buy It Now' : 'Auction',
    suggestedPrice: els.itemPrice.value === '' ? '' : Number(els.itemPrice.value),
    quantity: Math.max(1, Math.floor(Number(els.itemQty.value) || 1)),
    shippingProfile: els.itemShipping.value,
    offerable: els.itemOfferable.checked,
    verified,
    isSample: false,
    // Keep any V2 fields intact when editing
    costPaid: state.editingItem?.costPaid ?? null,
    binLocation: state.editingItem?.binLocation || '',
    soldPrice: state.editingItem?.soldPrice ?? null,
    whatnotListingId: state.editingItem?.whatnotListingId || '',
    status: verified ? 'verified' : 'draft',
  };

  await saveItem(item);
  resetCaptureForm();
  refreshHeaderAndSettingsBadges();
  await renderInventory();
  showView('inventory');
  showSnackbar(`Saved ${sku}`);
}

// --- Inventory View ---

async function renderInventory() {
  state.items = await getAllItems();
  const q = state.invSearch.trim().toLowerCase();

  const filtered = state.items.filter((item) => {
    if (state.invFilter === 'verified' && !item.verified) return false;
    if (state.invFilter === 'draft' && item.verified) return false;
    if (q) {
      const hay = `${item.sku} ${item.title} ${item.hint} ${item.subCategory} ${item.eraOrMaker}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  els.invCountLabel.textContent =
    filtered.length === state.items.length
      ? `${state.items.length} ${state.items.length === 1 ? 'item' : 'items'}`
      : `Showing ${filtered.length} of ${state.items.length} items`;

  els.inventoryList.innerHTML = '';

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    const h3 = document.createElement('h3');
    h3.textContent = state.items.length === 0 ? 'No antiques yet' : 'No matching items';
    const p = document.createElement('p');
    p.textContent =
      state.items.length === 0
        ? 'Tap Capture to snap your first antique, or load sample antiques in Settings.'
        : 'Try clearing the search box or switching filters.';
    empty.append(h3, p);

    if (state.items.length === 0) {
      const cta = document.createElement('button');
      cta.type = 'button';
      cta.className = 'primary-btn';
      cta.textContent = '+ Capture First Item';
      cta.addEventListener('click', () => {
        resetCaptureForm();
        showView('capture');
      });
      empty.appendChild(cta);
    }
    els.inventoryList.appendChild(empty);
    return;
  }

  filtered.forEach((item) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'inv-card';
    card.setAttribute('aria-label', `Edit ${item.sku} ${item.title}`);

    const thumb = document.createElement('div');
    thumb.className = 'inv-thumb';
    const thumbSrc = item.photos?.front || item.photos?.mark || item.photos?.flaw;
    if (thumbSrc) {
      const img = document.createElement('img');
      img.src = thumbSrc;
      img.alt = item.title || item.sku;
      thumb.appendChild(img);
    } else {
      thumb.textContent = 'No Photo';
    }

    const body = document.createElement('div');
    body.className = 'inv-body';

    const topRow = document.createElement('div');
    topRow.className = 'inv-top-row';
    const skuBadge = document.createElement('span');
    skuBadge.className = 'badge';
    skuBadge.textContent = item.sku;
    const statusBadge = document.createElement('span');
    statusBadge.className = `badge ${item.verified ? 'badge-verified' : ''}`.trim();
    statusBadge.textContent = item.verified ? 'Verified' : 'Draft';
    topRow.append(skuBadge, statusBadge);
    if (item.isSample) {
      const sampleBadge = document.createElement('span');
      sampleBadge.className = 'badge badge-sample';
      sampleBadge.textContent = 'Sample';
      topRow.appendChild(sampleBadge);
    }

    const title = document.createElement('div');
    title.className = 'inv-title';
    title.textContent = item.title || 'Untitled item';

    const priceTxt = item.suggestedPrice !== '' && item.suggestedPrice !== null ? `$${item.suggestedPrice}` : 'No price';
    const meta = document.createElement('div');
    meta.className = 'inv-meta';
    meta.textContent = `${item.suggestedType} · ${priceTxt} · ${item.shippingProfile}`;

    body.append(topRow, title, meta);
    card.append(thumb, body);
    card.addEventListener('click', () => openItemForEdit(item));
    els.inventoryList.appendChild(card);
  });
}

// --- Export & Merge ---

function getExportItems(allItems) {
  return els.exportScope.value === 'verified'
    ? allItems.filter((i) => i.verified)
    : allItems;
}

async function refreshExportPreview() {
  state.items = await getAllItems();
  const selected = getExportItems(state.items);
  const photoCount = selected.reduce(
    (sum, i) => sum + (i.photos?.front ? 1 : 0) + (i.photos?.mark ? 1 : 0) + (i.photos?.flaw ? 1 : 0),
    0
  );
  els.exportPreview.textContent =
    `${selected.length} ${selected.length === 1 ? 'item' : 'items'} selected · ${photoCount} ${photoCount === 1 ? 'photo' : 'photos'} ready for ZIP`;
}

async function handleExportCsv() {
  const all = await getAllItems();
  const selected = getExportItems(all);
  if (selected.length === 0) {
    showSnackbar('No items match export filter');
    return;
  }
  const csv = buildWhatnotCsv(selected, {
    includeSkuInDesc: els.exportIncludeSku.checked,
    defaultShippingProfile: els.exportShippingDefault.value,
  });
  const dateStr = new Date().toISOString().slice(0, 10);
  await downloadBlob(
    new Blob([csv], { type: 'text/csv;charset=utf-8' }),
    `whatnot-antiques-${dateStr}.csv`,
    'Whatnot CSV export'
  );
  showSnackbar(`Exported ${selected.length} items to CSV`);
}

async function handleExportZip() {
  const all = await getAllItems();
  const selected = getExportItems(all);
  const files = [];

  selected.forEach((item) => {
    const sku = (item.sku || item.id).replace(/[^a-zA-Z0-9_-]/g, '');
    const map = [
      ['front', `${sku}_1.jpg`],
      ['mark', `${sku}_2.jpg`],
      ['flaw', `${sku}_3.jpg`],
    ];
    map.forEach(([slot, filename]) => {
      const dataUrl = item.photos?.[slot];
      if (!dataUrl) return;
      const bytes = dataUrlToBytes(dataUrl);
      if (bytes) files.push({ name: filename, data: bytes });
    });
  });

  if (files.length === 0) {
    showSnackbar('No photos found in selected items');
    return;
  }

  const zipBlob = buildZipBlob(files);
  const dateStr = new Date().toISOString().slice(0, 10);
  await downloadBlob(zipBlob, `antique-lister-photos-${dateStr}.zip`, 'Antique Lister photos ZIP');
  showSnackbar(`Downloaded ZIP with ${files.length} photos`);
}

async function handleExportJson() {
  const all = await getAllItems();
  const payload = await exportJsonBatch(all);
  const dateStr = new Date().toISOString().slice(0, 10);
  const tag = getSettings().deviceTag;
  await downloadBlob(
    new Blob([JSON.stringify(payload)], { type: 'application/json' }),
    `antique-lister-batch-${tag}-${dateStr}.json`,
    'Antique Lister JSON batch'
  );
  showSnackbar(`Exported ${all.length} items to JSON batch`);
}

async function handleImportJson(file) {
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    const res = await mergeJsonBatch(parsed);
    refreshHeaderAndSettingsBadges();
    await refreshExportPreview();
    await renderInventory();
    showSnackbar(`Merged: ${res.added} added, ${res.updated} updated, ${res.skipped} skipped`);
  } catch (err) {
    showSnackbar(err.message || 'Invalid JSON batch file');
  } finally {
    els.inputImportJson.value = '';
  }
}

// --- Confirm Modal Helper ---

function openConfirm(title, body, okLabel, onConfirm) {
  state.confirmAction = onConfirm;
  els.confirmTitle.textContent = title;
  els.confirmBody.textContent = body;
  els.btnConfirmOk.textContent = okLabel;
  els.confirmModal.classList.remove('hidden');
  els.btnConfirmCancel.focus();
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const register = () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.warn('Service worker registration skipped:', err);
    });
  };
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register);
}

async function init() {
  populateShippingSelects();

  const s = getSettings();
  els.settingDeviceTag.value = s.deviceTag;
  els.settingApiKey.value = s.apiKey;
  els.settingModel.value = s.model || DEFAULT_GEMINI_MODEL;
  els.exportShippingDefault.value = s.defaultShippingProfile;
  els.exportIncludeSku.checked = s.includeSkuInDesc;

  resetCaptureForm();
  refreshHeaderAndSettingsBadges();
  await renderInventory();

  // Navigation
  els.navInventory.addEventListener('click', async () => {
    await renderInventory();
    showView('inventory');
  });
  els.navCapture.addEventListener('click', () => {
    refreshHeaderAndSettingsBadges();
    showView('capture');
  });
  els.navExport.addEventListener('click', async () => {
    await refreshExportPreview();
    showView('export');
  });
  els.navSettings.addEventListener('click', () => {
    refreshHeaderAndSettingsBadges();
    showView('settings');
  });

  // Inventory search & filters
  els.invSearch.addEventListener('input', () => {
    state.invSearch = els.invSearch.value;
    renderInventory();
  });
  els.invFilterPills.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    state.invFilter = btn.dataset.filter;
    els.invFilterPills.querySelectorAll('.filter-pill').forEach((b) => {
      const active = b.dataset.filter === state.invFilter;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderInventory();
  });

  // Photos
  els.inputPhotoFront.addEventListener('change', (e) => handlePhotoSelected('front', e.target.files?.[0]));
  els.inputPhotoMark.addEventListener('change', (e) => handlePhotoSelected('mark', e.target.files?.[0]));
  els.inputPhotoFlaw.addEventListener('change', (e) => handlePhotoSelected('flaw', e.target.files?.[0]));
  document.querySelectorAll('.photo-remove-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slot = btn.dataset.remove;
      state.photos[slot] = null;
      renderPhotoSlot(slot);
    });
  });

  // Capture form
  els.btnNewItem.addEventListener('click', resetCaptureForm);
  els.itemTitle.addEventListener('input', updateTitleCount);
  els.btnDraftAi.addEventListener('click', handleDraftWithAi);
  els.itemForm.addEventListener('submit', handleSaveItem);
  els.btnDeleteItem.addEventListener('click', () => {
    if (!state.editingItem) return;
    const item = state.editingItem;
    openConfirm(
      'Delete this item?',
      `Permanently remove ${item.sku} ("${item.title}") and its photos?`,
      'Yes, Delete',
      async () => {
        await deleteItem(item.id);
        resetCaptureForm();
        await renderInventory();
        showView('inventory');
        showSnackbar(`Deleted ${item.sku}`);
      }
    );
  });

  // Export
  els.exportScope.addEventListener('change', refreshExportPreview);
  els.exportShippingDefault.addEventListener('change', () => {
    saveSetting('shippingProfile', els.exportShippingDefault.value);
  });
  els.exportIncludeSku.addEventListener('change', () => {
    saveSetting('includeSkuInDesc', els.exportIncludeSku.checked);
  });
  els.btnExportCsv.addEventListener('click', handleExportCsv);
  els.btnExportZip.addEventListener('click', handleExportZip);
  els.btnExportJson.addEventListener('click', handleExportJson);
  els.btnImportJson.addEventListener('click', () => els.inputImportJson.click());
  els.inputImportJson.addEventListener('change', (e) => handleImportJson(e.target.files?.[0]));

  // Settings
  els.settingDeviceTag.addEventListener('input', () => {
    const clean = els.settingDeviceTag.value.replace(/[^a-zA-Z]/g, '').slice(0, 1).toUpperCase() || 'A';
    els.settingDeviceTag.value = clean;
    saveSetting('deviceTag', clean);
    refreshHeaderAndSettingsBadges();
  });
  els.settingApiKey.addEventListener('change', () => {
    saveSetting('apiKey', els.settingApiKey.value.trim());
    showSnackbar('Gemini API key saved to localStorage');
  });
  els.btnToggleKey.addEventListener('click', () => {
    const isPass = els.settingApiKey.type === 'password';
    els.settingApiKey.type = isPass ? 'text' : 'password';
    els.btnToggleKey.textContent = isPass ? 'Hide' : 'Show';
  });
  els.settingModel.addEventListener('change', () => {
    saveSetting('model', els.settingModel.value.trim() || DEFAULT_GEMINI_MODEL);
    showSnackbar(`Model set to ${getSettings().model}`);
  });

  els.btnLoadSample.addEventListener('click', async () => {
    const samples = buildSampleAntiques(getSettings().deviceTag);
    for (const item of samples) {
      await saveItem(item);
    }
    await renderInventory();
    await refreshExportPreview();
    showSnackbar('Loaded 2 sample antiques');
  });

  els.btnClearSample.addEventListener('click', async () => {
    const removed = await clearSampleItems();
    await renderInventory();
    await refreshExportPreview();
    showSnackbar(removed > 0 ? `Cleared ${removed} sample items` : 'No sample items to clear');
  });

  els.btnClearAll.addEventListener('click', () => {
    state.clearAllStep = 1;
    openConfirm(
      'Clear all data? (Step 1 of 2)',
      'This will erase every saved antique and photo from IndexedDB on this device. Your Gemini API key in Settings is kept.',
      'Continue',
      async () => {
        // Re-open for step 2 confirmation
        setTimeout(() => {
          state.clearAllStep = 2;
          openConfirm(
            'Final Confirmation (Step 2 of 2)',
            'Are you completely sure? Export a JSON batch first if you want a backup.',
            'Yes, Erase All',
            async () => {
              state.clearAllStep = 0;
              await clearAllItems();
              resetCaptureForm();
              await renderInventory();
              await refreshExportPreview();
              showSnackbar('All items cleared');
            }
          );
        }, 60);
      }
    );
  });

  // Confirm modal
  els.btnConfirmCancel.addEventListener('click', () => {
    state.confirmAction = null;
    state.clearAllStep = 0;
    els.confirmModal.classList.add('hidden');
  });
  els.btnConfirmOk.addEventListener('click', async () => {
    const fn = state.confirmAction;
    state.confirmAction = null;
    els.confirmModal.classList.add('hidden');
    if (fn) await fn();
  });

  registerServiceWorker();
}

init().catch((err) => {
  console.error('Antique Lister init failed:', err);
});
