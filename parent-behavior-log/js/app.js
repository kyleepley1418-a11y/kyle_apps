/**
 * Parent Behavior Log — Application Controller (Steps 1 & 2)
 * Handles first-launch disclaimer, instant-timestamp quick logging,
 * 5-second Undo snackbar, Settings chip editor, manifest shortcuts,
 * Episode List (newest first, date filters), tap-to-edit, and confirm-delete.
 */

import {
  MEDICAL_DISCLAIMER,
  DEFAULT_CHIPS,
  INTENSITY_LEVELS,
  CHIP_CATEGORY_META,
  SIDE_EFFECT_TYPES,
  SEVERITY_LEVELS,
} from './defaults.js';
import {
  generateId,
  saveEpisode,
  deleteEpisode,
  getAllEpisodes,
  getTodaySummary,
  getSetting,
  setSetting,
  getChipLists,
  saveChipLists,
  saveMedication,
  deleteMedication,
  getAllMedications,
  saveSideEffect,
  deleteSideEffect,
  getAllSideEffects,
  exportAllData,
  importAllData,
  loadDemoData,
  clearDemoData,
  clearAllData,
} from './db.js';
import { buildDemoDataset } from './demo.js';
import {
  resolveDateBounds,
  computeTrendMetrics,
  renderEpisodesBarChart,
  renderIntensityLineChart,
  renderTimeHeatmapCanvas,
  formatPeakCell,
} from './trends.js';
import { buildPediatricianPdfBlob, shareOrDownloadPdf } from './report.js';
import { syncWidgetSharedData, registerDeepLinkListener } from './widget-bridge.js';

// Application state
const state = {
  chipLists: structuredClone(DEFAULT_CHIPS),
  currentDraft: null,
  isEditingExisting: false,
  previousView: 'home',
  lastSavedId: null,
  snackbarTimer: null,
  pendingShortcut: false,
  episodeFilter: {
    range: 'all', // 'all' | 'today' | '7d' | '30d' | 'custom'
    from: '',
    to: '',
  },
  trendsFilter: {
    range: '30d', // '7d' | '30d' | '90d' | 'custom'
    from: '',
    to: '',
    granularity: 'day', // 'day' | 'week'
  },
  barChartInstance: null,
  lineChartInstance: null,
  editingMedId: null,
  editingSideEffectId: null,
  seSelectedTypes: [],
  seSeverity: null,
  pendingDeleteTarget: null,
  reportFilter: {
    range: '30d',
    from: '',
    to: '',
  },
  theme: 'dark',
  pinMode: null, // 'unlock' | 'setup-1' | 'setup-2'
  pinBuffer: '',
  pinFirstEntry: '',
  clearAllStep: 0,
  isWidgetQuickMode: false,
  pendingWidgetDeepLink: false,
};

// Cached DOM elements
const els = {
  appShell: document.querySelector('.app-shell'),
  headerTitle: document.getElementById('header-title'),
  btnBack: document.getElementById('btn-back'),
  btnOpenSettings: document.getElementById('btn-open-settings'),
  bottomNav: document.getElementById('bottom-nav'),
  navTabHome: document.getElementById('nav-tab-home'),
  navTabEpisodes: document.getElementById('nav-tab-episodes'),
  navTabTrends: document.getElementById('nav-tab-trends'),
  navTabMeds: document.getElementById('nav-tab-meds'),
  navTabReport: document.getElementById('nav-tab-report'),

  viewHome: document.getElementById('view-home'),
  viewQuickLog: document.getElementById('view-quick-log'),
  viewEpisodes: document.getElementById('view-episodes'),
  viewTrends: document.getElementById('view-trends'),
  viewMeds: document.getElementById('view-meds'),
  viewReport: document.getElementById('view-report'),
  viewSettings: document.getElementById('view-settings'),

  todayCount: document.getElementById('today-count'),
  todayLast: document.getElementById('today-last'),
  btnLogEpisode: document.getElementById('btn-log-episode'),

  quickLogHeading: document.getElementById('quick-log-heading'),
  savedTimestampLabel: document.getElementById('saved-timestamp-label'),
  btnDiscardDraft: document.getElementById('btn-discard-draft'),
  btnDeleteEpisode: document.getElementById('btn-delete-episode'),
  btnSaveEpisode: document.getElementById('btn-save-episode'),
  quickLogForm: document.getElementById('quick-log-form'),

  editDatetimeWrap: document.getElementById('edit-datetime-wrap'),
  editEpisodeDate: document.getElementById('edit-episode-date'),
  editEpisodeTime: document.getElementById('edit-episode-time'),
  episodeNotesInput: document.getElementById('episode-notes-input'),
  fieldsetTriggers: document.getElementById('fieldset-triggers'),
  fieldsetBehaviors: document.getElementById('fieldset-behaviors'),
  fieldsetDurations: document.getElementById('fieldset-durations'),
  fieldsetInterventions: document.getElementById('fieldset-interventions'),
  fieldsetIntensity: document.getElementById('fieldset-intensity'),
  fieldsetNotes: document.getElementById('fieldset-notes'),

  chipsTriggers: document.getElementById('chips-triggers'),
  chipsBehaviors: document.getElementById('chips-behaviors'),
  chipsDurations: document.getElementById('chips-durations'),
  chipsInterventions: document.getElementById('chips-interventions'),
  intensityGroup: document.getElementById('intensity-group'),

  otherTriggersWrap: document.getElementById('other-triggers-wrap'),
  otherTriggersInput: document.getElementById('other-triggers-input'),
  otherBehaviorsWrap: document.getElementById('other-behaviors-wrap'),
  otherBehaviorsInput: document.getElementById('other-behaviors-input'),
  otherInterventionsWrap: document.getElementById('other-interventions-wrap'),
  otherInterventionsInput: document.getElementById('other-interventions-input'),

  episodesCountLabel: document.getElementById('episodes-count-label'),
  episodeFilterPresets: document.getElementById('episode-filter-presets'),
  customDateRangeWrap: document.getElementById('custom-date-range-wrap'),
  filterDateFrom: document.getElementById('filter-date-from'),
  filterDateTo: document.getElementById('filter-date-to'),
  episodesList: document.getElementById('episodes-list'),

  trendsRangeSummary: document.getElementById('trends-range-summary'),
  trendsFilterPresets: document.getElementById('trends-filter-presets'),
  trendsCustomDateWrap: document.getElementById('trends-custom-date-wrap'),
  trendsDateFrom: document.getElementById('trends-date-from'),
  trendsDateTo: document.getElementById('trends-date-to'),
  kpiTotalEpisodes: document.getElementById('kpi-total-episodes'),
  kpiAvgDay: document.getElementById('kpi-avg-day'),
  kpiAvgIntensity: document.getElementById('kpi-avg-intensity'),
  barGranularityToggle: document.getElementById('bar-granularity-toggle'),
  trendsMedLegend: document.getElementById('trends-med-legend'),
  chartEpisodesBar: document.getElementById('chart-episodes-bar'),
  chartIntensityLine: document.getElementById('chart-intensity-line'),
  heatmapPeakLabel: document.getElementById('heatmap-peak-label'),
  chartTimeHeatmap: document.getElementById('chart-time-heatmap'),
  topTriggersList: document.getElementById('top-triggers-list'),
  interventionsShortList: document.getElementById('interventions-short-list'),

  medsSubtabs: document.getElementById('meds-subtabs'),
  subtabMedsBtn: document.getElementById('subtab-meds-btn'),
  subtabSideEffectsBtn: document.getElementById('subtab-sideeffects-btn'),
  panelMeds: document.getElementById('panel-meds'),
  panelSideEffects: document.getElementById('panel-sideeffects'),

  medForm: document.getElementById('med-form'),
  medFormTitle: document.getElementById('med-form-title'),
  btnMedCancelEdit: document.getElementById('btn-med-cancel-edit'),
  medNameInput: document.getElementById('med-name-input'),
  medDoseInput: document.getElementById('med-dose-input'),
  medDateInput: document.getElementById('med-date-input'),
  medTimeInput: document.getElementById('med-time-input'),
  medNotesInput: document.getElementById('med-notes-input'),
  btnSaveMed: document.getElementById('btn-save-med'),
  medsList: document.getElementById('meds-list'),

  sideEffectForm: document.getElementById('sideeffect-form'),
  seFormTitle: document.getElementById('se-form-title'),
  btnSeCancelEdit: document.getElementById('btn-se-cancel-edit'),
  seDateInput: document.getElementById('se-date-input'),
  seTimeInput: document.getElementById('se-time-input'),
  seTypeChips: document.getElementById('se-type-chips'),
  seOtherWrap: document.getElementById('se-other-wrap'),
  seOtherInput: document.getElementById('se-other-input'),
  seSeverityGroup: document.getElementById('se-severity-group'),
  seNotesInput: document.getElementById('se-notes-input'),
  btnSaveSe: document.getElementById('btn-save-se'),
  sideEffectsList: document.getElementById('sideeffects-list'),

  reportChildInitial: document.getElementById('report-child-initial'),
  reportFilterPresets: document.getElementById('report-filter-presets'),
  reportCustomDateWrap: document.getElementById('report-custom-date-wrap'),
  reportDateFrom: document.getElementById('report-date-from'),
  reportDateTo: document.getElementById('report-date-to'),
  reportQuestionsInput: document.getElementById('report-questions-input'),
  reportPreviewCounts: document.getElementById('report-preview-counts'),
  btnGeneratePdf: document.getElementById('btn-generate-pdf'),
  reportFooterDisclaimer: document.getElementById('report-footer-disclaimer'),

  chipEditorContainer: document.getElementById('chip-editor-container'),

  btnToggleTheme: document.getElementById('btn-toggle-theme'),
  themeStatusLabel: document.getElementById('theme-status-label'),
  pinStatusBadge: document.getElementById('pin-status-badge'),
  btnSetupPin: document.getElementById('btn-setup-pin'),
  btnDisablePin: document.getElementById('btn-disable-pin'),
  btnExportJson: document.getElementById('btn-export-json'),
  btnImportJson: document.getElementById('btn-import-json'),
  inputImportJson: document.getElementById('input-import-json'),
  btnLoadDemo: document.getElementById('btn-load-demo'),
  btnClearDemo: document.getElementById('btn-clear-demo'),
  btnClearAllData: document.getElementById('btn-clear-all-data'),

  clearAllModal: document.getElementById('clear-all-modal'),
  clearAllTitle: document.getElementById('clear-all-title'),
  clearAllBody: document.getElementById('clear-all-body'),
  btnClearAllCancel: document.getElementById('btn-clear-all-cancel'),
  btnClearAllNext: document.getElementById('btn-clear-all-next'),

  pinModal: document.getElementById('pin-modal'),
  pinModalTitle: document.getElementById('pin-modal-title'),
  pinModalSubtitle: document.getElementById('pin-modal-subtitle'),
  pinDots: document.getElementById('pin-dots'),
  pinErrorMsg: document.getElementById('pin-error-msg'),
  pinKeypad: document.getElementById('pin-keypad'),
  btnPinCancel: document.getElementById('btn-pin-cancel'),

  footerDisclaimerText: document.getElementById('footer-disclaimer-text'),
  settingsDisclaimerText: document.getElementById('settings-disclaimer-text'),

  undoSnackbar: document.getElementById('undo-snackbar'),
  snackbarMessage: document.getElementById('snackbar-message'),
  btnUndoSave: document.getElementById('btn-undo-save'),
  snackbarProgress: document.getElementById('snackbar-progress'),

  confirmDeleteModal: document.getElementById('confirm-delete-modal'),
  confirmDeleteBody: document.getElementById('confirm-delete-body'),
  btnCancelDelete: document.getElementById('btn-cancel-delete'),
  btnConfirmDelete: document.getElementById('btn-confirm-delete'),

  disclaimerModal: document.getElementById('disclaimer-modal'),
  disclaimerModalBody: document.getElementById('disclaimer-modal-body'),
  btnAcceptDisclaimer: document.getElementById('btn-accept-disclaimer'),
};

/**
 * Formats a timestamp in ms to local short time (e.g., "5:14 PM").
 */
function formatTime(ms) {
  return new Date(ms).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

/**
 * Formats a timestamp in ms to local date + time (e.g., "Dec 15, 2026 · 5:14 PM").
 */
function formatDateTime(ms) {
  const d = new Date(ms);
  const datePart = d.toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return `${datePart} · ${formatTime(ms)}`;
}

/**
 * Formats a timestamp in ms as YYYY-MM-DD and HH:MM local values for form inputs.
 */
function toLocalDateAndTimeInputs(ms) {
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  const dateStr = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const timeStr = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  return { dateStr, timeStr };
}

/**
 * Parses YYYY-MM-DD and HH:MM inputs back into a local timestamp (ms).
 */
function fromLocalDateAndTimeInputs(dateStr, timeStr, fallbackMs) {
  if (!dateStr || !timeStr) return fallbackMs;
  const [y, m, d] = dateStr.split('-').map(Number);
  const [hh, mm] = timeStr.split(':').map(Number);
  if ([y, m, d, hh, mm].some((n) => Number.isNaN(n))) return fallbackMs;
  return new Date(y, m - 1, d, hh, mm, 0, 0).getTime();
}

/**
 * Switches the visible screen view and updates header + bottom navigation.
 * @param {'home' | 'quick-log' | 'episodes' | 'settings'} viewName
 */
function showView(viewName) {
  const allViews = [
    els.viewHome,
    els.viewQuickLog,
    els.viewEpisodes,
    els.viewTrends,
    els.viewMeds,
    els.viewReport,
    els.viewSettings,
  ];
  allViews.forEach((v) => {
    v.classList.add('hidden');
    v.classList.remove('active');
  });

  // Update bottom tab active state
  const showBottomNav =
    viewName === 'home' ||
    viewName === 'episodes' ||
    viewName === 'trends' ||
    viewName === 'meds' ||
    viewName === 'report';
  els.bottomNav.classList.toggle('hidden', !showBottomNav);
  els.appShell.classList.toggle('no-bottom-nav', !showBottomNav);

  const tabMap = {
    home: els.navTabHome,
    episodes: els.navTabEpisodes,
    trends: els.navTabTrends,
    meds: els.navTabMeds,
    report: els.navTabReport,
  };
  Object.entries(tabMap).forEach(([key, btn]) => {
    const active = key === viewName;
    btn.classList.toggle('active', active);
    if (active) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });

  if (viewName === 'home') {
    els.viewHome.classList.remove('hidden');
    els.viewHome.classList.add('active');
    els.headerTitle.textContent = 'Parent Behavior Log';
    els.btnBack.classList.add('hidden');
    els.btnOpenSettings.classList.remove('hidden');
  } else if (viewName === 'episodes') {
    els.viewEpisodes.classList.remove('hidden');
    els.viewEpisodes.classList.add('active');
    els.headerTitle.textContent = 'Episodes';
    els.btnBack.classList.add('hidden');
    els.btnOpenSettings.classList.remove('hidden');
  } else if (viewName === 'trends') {
    els.viewTrends.classList.remove('hidden');
    els.viewTrends.classList.add('active');
    els.headerTitle.textContent = 'Trends';
    els.btnBack.classList.add('hidden');
    els.btnOpenSettings.classList.remove('hidden');
  } else if (viewName === 'meds') {
    els.viewMeds.classList.remove('hidden');
    els.viewMeds.classList.add('active');
    els.headerTitle.textContent = 'Meds & Side Effects';
    els.btnBack.classList.add('hidden');
    els.btnOpenSettings.classList.remove('hidden');
  } else if (viewName === 'report') {
    els.viewReport.classList.remove('hidden');
    els.viewReport.classList.add('active');
    els.headerTitle.textContent = 'Pediatrician Report';
    els.btnBack.classList.add('hidden');
    els.btnOpenSettings.classList.remove('hidden');
  } else if (viewName === 'quick-log') {
    els.viewQuickLog.classList.remove('hidden');
    els.viewQuickLog.classList.add('active');
    els.headerTitle.textContent = state.isEditingExisting ? 'Edit Episode' : 'Log Episode';
    els.btnBack.classList.remove('hidden');
    els.btnOpenSettings.classList.add('hidden');
  } else if (viewName === 'settings') {
    els.viewSettings.classList.remove('hidden');
    els.viewSettings.classList.add('active');
    els.headerTitle.textContent = 'Settings';
    els.btnBack.classList.remove('hidden');
    els.btnOpenSettings.classList.add('hidden');
  }
}

/**
 * Updates the Home screen summary card with today's count and last timestamp.
 */
async function refreshTodaySummary() {
  const summary = await getTodaySummary();
  els.todayCount.textContent = String(summary.count);
  els.todayLast.textContent = summary.lastTimestamp
    ? formatTime(summary.lastTimestamp)
    : 'None today';
  await syncWidgetSharedData(summary);
}

/**
 * Merges configured chip items with any historical selections on an edited episode
 * so editing older entries never loses previously saved labels.
 */
function mergeChipOptions(configuredItems, selectedItems) {
  const combined = [...configuredItems];
  (selectedItems || []).forEach((item) => {
    if (item && !combined.includes(item)) {
      combined.push(item);
    }
  });
  return combined;
}

/**
 * Renders a group of selectable chip buttons (>= 56px tall).
 */
function renderChipGroup(container, items, selectedItems, allowMulti, onChange) {
  container.innerHTML = '';

  items.forEach((label) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn';
    btn.textContent = label;
    const isPressed = selectedItems.includes(label);
    btn.setAttribute('aria-pressed', String(isPressed));

    btn.addEventListener('click', () => {
      if (allowMulti) {
        const idx = selectedItems.indexOf(label);
        if (idx >= 0) {
          selectedItems.splice(idx, 1);
        } else {
          selectedItems.push(label);
        }
      } else {
        const wasSelected = selectedItems[0] === label;
        selectedItems.length = 0;
        if (!wasSelected) {
          selectedItems.push(label);
        }
      }
      onChange([...selectedItems]);
      renderChipGroup(container, items, selectedItems, allowMulti, onChange);
    });

    container.appendChild(btn);
  });
}

/**
 * Shows or hides the "Other" short text input when an "Other" chip is toggled.
 */
function syncOtherInputVisibility(selectedList, wrapEl, inputEl) {
  const hasOther = (selectedList || []).some(
    (item) => item.trim().toLowerCase() === 'other'
  );
  if (hasOther) {
    wrapEl.classList.remove('hidden');
  } else {
    wrapEl.classList.add('hidden');
    inputEl.value = '';
  }
}

/**
 * Renders the 1-5 intensity buttons.
 */
function renderIntensityButtons() {
  els.intensityGroup.innerHTML = '';

  INTENSITY_LEVELS.forEach((level) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'intensity-btn';
    btn.dataset.level = String(level.value);
    const isSelected = state.currentDraft?.intensity === level.value;
    btn.setAttribute('aria-pressed', String(isSelected));
    btn.setAttribute('aria-label', `Intensity ${level.value}, ${level.hint}`);

    const numSpan = document.createElement('span');
    numSpan.className = 'intensity-num';
    numSpan.textContent = level.label;

    const hintSpan = document.createElement('span');
    hintSpan.className = 'intensity-hint';
    hintSpan.textContent = level.hint;

    btn.append(numSpan, hintSpan);

    btn.addEventListener('click', () => {
      if (!state.currentDraft) return;
      state.currentDraft.intensity =
        state.currentDraft.intensity === level.value ? null : level.value;
      renderIntensityButtons();
    });

    els.intensityGroup.appendChild(btn);
  });
}

/**
 * Prepares the Quick-Log / Edit screen UI for either a new draft or existing episode.
 */
function populateQuickLogForm(episode, isEditingExisting, widgetQuick = false) {
  state.currentDraft = structuredClone(episode);
  state.isEditingExisting = isEditingExisting;
  state.isWidgetQuickMode = Boolean(widgetQuick && !isEditingExisting);
  state.previousView = isEditingExisting ? 'episodes' : 'home';

  els.quickLogHeading.textContent = isEditingExisting
    ? 'Edit Episode'
    : state.isWidgetQuickMode
      ? 'Quick Widget Log (Behavior & Intensity)'
      : 'Quick Details (Optional)';
  els.savedTimestampLabel.textContent = isEditingExisting
    ? `Logged: ${formatDateTime(episode.timestamp)}`
    : `Timestamp saved: ${formatTime(episode.timestamp)}`;

  els.btnDiscardDraft.classList.toggle('hidden', isEditingExisting);
  els.btnDeleteEpisode.classList.toggle('hidden', !isEditingExisting);
  els.editDatetimeWrap.classList.toggle('hidden', !isEditingExisting);
  els.btnSaveEpisode.textContent = isEditingExisting ? 'Save Changes' : 'Save Episode';

  // In widget deep-link mode (`behaviorlog://log/quick`), skip every other step
  // and go straight to Behavior + Intensity.
  els.fieldsetTriggers.classList.toggle('hidden', state.isWidgetQuickMode);
  els.fieldsetDurations.classList.toggle('hidden', state.isWidgetQuickMode);
  els.fieldsetInterventions.classList.toggle('hidden', state.isWidgetQuickMode);
  els.fieldsetNotes.classList.toggle('hidden', state.isWidgetQuickMode);
  els.fieldsetBehaviors.classList.remove('hidden');
  els.fieldsetIntensity.classList.remove('hidden');

  if (isEditingExisting) {
    const { dateStr, timeStr } = toLocalDateAndTimeInputs(episode.timestamp);
    els.editEpisodeDate.value = dateStr;
    els.editEpisodeTime.value = timeStr;
  }

  els.otherTriggersInput.value = episode.otherTrigger || '';
  els.otherBehaviorsInput.value = episode.otherBehavior || '';
  els.otherInterventionsInput.value = episode.otherIntervention || '';
  els.episodeNotesInput.value = episode.notes || '';

  syncOtherInputVisibility(
    state.currentDraft.triggers,
    els.otherTriggersWrap,
    els.otherTriggersInput
  );
  syncOtherInputVisibility(
    state.currentDraft.behaviors,
    els.otherBehaviorsWrap,
    els.otherBehaviorsInput
  );
  syncOtherInputVisibility(
    state.currentDraft.interventions,
    els.otherInterventionsWrap,
    els.otherInterventionsInput
  );

  renderQuickLogControls();
  showView('quick-log');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/**
 * Immediately saves a timestamped episode to IndexedDB and opens the quick-log screen.
 */
async function startNewEpisode({ widgetQuick = false } = {}) {
  const now = Date.now();
  const draft = {
    id: generateId(),
    timestamp: now,
    createdAt: now,
    updatedAt: now,
    triggers: [],
    otherTrigger: '',
    behaviors: [],
    otherBehavior: '',
    duration: '',
    interventions: [],
    otherIntervention: '',
    intensity: null,
    notes: '',
  };

  // Save right away so the timestamp is preserved even if the parent puts the phone down
  await saveEpisode(draft);
  await refreshTodaySummary();
  populateQuickLogForm(draft, false, widgetQuick);
}

/**
 * Opens an existing saved episode in Edit mode.
 */
function openEpisodeForEdit(episode) {
  hideSnackbar();
  populateQuickLogForm(episode, true);
}

/**
 * Renders all chip groups and intensity buttons for the current draft.
 */
function renderQuickLogControls() {
  const draft = state.currentDraft;
  if (!draft) return;

  const durationSelection = draft.duration ? [draft.duration] : [];

  renderChipGroup(
    els.chipsTriggers,
    mergeChipOptions(state.chipLists.triggers, draft.triggers),
    draft.triggers,
    true,
    (next) => {
      draft.triggers = next;
      syncOtherInputVisibility(next, els.otherTriggersWrap, els.otherTriggersInput);
    }
  );

  renderChipGroup(
    els.chipsBehaviors,
    mergeChipOptions(state.chipLists.behaviors, draft.behaviors),
    draft.behaviors,
    true,
    (next) => {
      draft.behaviors = next;
      syncOtherInputVisibility(next, els.otherBehaviorsWrap, els.otherBehaviorsInput);
    }
  );

  renderChipGroup(
    els.chipsDurations,
    mergeChipOptions(state.chipLists.durations, durationSelection),
    durationSelection,
    false,
    (next) => {
      draft.duration = next[0] || '';
    }
  );

  renderChipGroup(
    els.chipsInterventions,
    mergeChipOptions(state.chipLists.interventions, draft.interventions),
    draft.interventions,
    true,
    (next) => {
      draft.interventions = next;
      syncOtherInputVisibility(
        next,
        els.otherInterventionsWrap,
        els.otherInterventionsInput
      );
    }
  );

  renderIntensityButtons();
}

/**
 * Saves the completed quick-log or edited episode.
 */
async function handleSaveEpisode(event) {
  event.preventDefault();
  if (!state.currentDraft) return;

  if (state.isEditingExisting) {
    const orig = toLocalDateAndTimeInputs(state.currentDraft.timestamp);
    if (
      els.editEpisodeDate.value !== orig.dateStr ||
      els.editEpisodeTime.value !== orig.timeStr
    ) {
      state.currentDraft.timestamp = fromLocalDateAndTimeInputs(
        els.editEpisodeDate.value,
        els.editEpisodeTime.value,
        state.currentDraft.timestamp
      );
    }
  }

  state.currentDraft.otherTrigger = els.otherTriggersInput.value.trim();
  state.currentDraft.otherBehavior = els.otherBehaviorsInput.value.trim();
  state.currentDraft.otherIntervention = els.otherInterventionsInput.value.trim();
  state.currentDraft.notes = els.episodeNotesInput.value.trim();
  state.currentDraft.updatedAt = Date.now();

  const savedId = state.currentDraft.id;
  const wasEditing = state.isEditingExisting;
  await saveEpisode(state.currentDraft);
  state.currentDraft = null;
  state.isEditingExisting = false;

  await refreshTodaySummary();

  if (wasEditing) {
    await renderEpisodesList();
    showView('episodes');
    showMessageSnackbar('Episode updated');
  } else {
    showView('home');
    showUndoSnackbar(savedId);
  }
}

/**
 * Discards a newly started draft episode from IndexedDB and returns home.
 */
async function handleDiscardDraft() {
  if (state.currentDraft && !state.isEditingExisting) {
    await deleteEpisode(state.currentDraft.id);
    state.currentDraft = null;
  }
  await refreshTodaySummary();
  showView('home');
}

/**
 * Opens the confirmation modal before deleting an episode, medication, or side effect.
 */
function openDeleteConfirmation(target = null) {
  const deleteTarget =
    target && target.kind
      ? target
      : state.currentDraft
        ? { kind: 'episode', id: state.currentDraft.id, timestamp: state.currentDraft.timestamp }
        : null;
  if (!deleteTarget) return;

  state.pendingDeleteTarget = deleteTarget;
  const labelMap = {
    episode: 'episode',
    med: 'medication entry',
    sideEffect: 'side-effect entry',
  };
  const titleMap = {
    episode: 'Delete this episode?',
    med: 'Delete this medication entry?',
    sideEffect: 'Delete this side-effect entry?',
  };
  document.getElementById('confirm-delete-title').textContent =
    titleMap[deleteTarget.kind] || 'Delete this entry?';
  els.confirmDeleteBody.textContent =
    `This will permanently remove the ${labelMap[deleteTarget.kind] || 'entry'} logged on ${formatDateTime(deleteTarget.timestamp)}.`;
  els.confirmDeleteModal.classList.remove('hidden');
  els.btnCancelDelete.focus();
}

/**
 * Executes confirmed deletion of the pending episode, medication, or side-effect entry.
 */
async function handleConfirmDelete() {
  const target = state.pendingDeleteTarget;
  if (!target) return;
  state.pendingDeleteTarget = null;
  els.confirmDeleteModal.classList.add('hidden');

  if (target.kind === 'episode') {
    state.currentDraft = null;
    state.isEditingExisting = false;
    await deleteEpisode(target.id);
    await refreshTodaySummary();
    await renderEpisodesList();
    showView('episodes');
    showMessageSnackbar('Episode deleted');
  } else if (target.kind === 'med') {
    if (state.editingMedId === target.id) resetMedForm();
    await deleteMedication(target.id);
    await renderMedsList();
    showMessageSnackbar('Medication deleted');
  } else if (target.kind === 'sideEffect') {
    if (state.editingSideEffectId === target.id) resetSideEffectForm();
    await deleteSideEffect(target.id);
    await renderSideEffectsList();
    showMessageSnackbar('Side effect deleted');
  }
}

/**
 * Displays the 5-second Undo snackbar after saving a new episode.
 */
function showUndoSnackbar(savedId) {
  if (state.snackbarTimer) {
    clearTimeout(state.snackbarTimer);
    state.snackbarTimer = null;
  }

  state.lastSavedId = savedId;
  els.snackbarMessage.textContent = 'Episode saved';
  els.btnUndoSave.classList.remove('hidden');
  els.undoSnackbar.classList.remove('hidden');

  els.snackbarProgress.classList.remove('animate');
  void els.snackbarProgress.offsetWidth;
  els.snackbarProgress.classList.add('animate');

  state.snackbarTimer = setTimeout(() => {
    hideSnackbar();
  }, 5000);
}

/**
 * Displays a brief status snackbar without an Undo button.
 */
function showMessageSnackbar(message) {
  if (state.snackbarTimer) {
    clearTimeout(state.snackbarTimer);
    state.snackbarTimer = null;
  }
  state.lastSavedId = null;
  els.snackbarMessage.textContent = message;
  els.btnUndoSave.classList.add('hidden');
  els.snackbarProgress.classList.remove('animate');
  els.undoSnackbar.classList.remove('hidden');

  state.snackbarTimer = setTimeout(() => {
    hideSnackbar();
  }, 2500);
}

/**
 * Hides the snackbar and clears pending timer state.
 */
function hideSnackbar() {
  if (state.snackbarTimer) {
    clearTimeout(state.snackbarTimer);
    state.snackbarTimer = null;
  }
  state.lastSavedId = null;
  els.undoSnackbar.classList.add('hidden');
  els.snackbarProgress.classList.remove('animate');
}

/**
 * Undoes the most recently saved episode if clicked within the 5-second window.
 */
async function handleUndoSave() {
  if (!state.lastSavedId) return;
  const idToDelete = state.lastSavedId;
  hideSnackbar();

  await deleteEpisode(idToDelete);
  await refreshTodaySummary();
  showMessageSnackbar('Episode undone');
}

/**
 * Formats a chip array + optional "Other" text into a readable summary string.
 */
function formatTagSummary(items, otherText) {
  if (!items || items.length === 0) return '';
  return items
    .map((item) => {
      if (item.trim().toLowerCase() === 'other' && otherText) {
        return `Other: ${otherText}`;
      }
      return item;
    })
    .join(', ');
}

/**
 * Filters episodes according to the active date-range filter.
 */
function filterEpisodesByDateRange(episodes) {
  const { range, from, to } = state.episodeFilter;
  if (range === 'all') return episodes;

  const now = new Date();
  let startMs = null;
  let endMs = null;

  if (range === 'today') {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    startMs = start.getTime();
  } else if (range === '7d') {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6, 0, 0, 0, 0);
    startMs = start.getTime();
  } else if (range === '30d') {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 29, 0, 0, 0, 0);
    startMs = start.getTime();
  } else if (range === 'custom') {
    if (from) {
      const [y, m, d] = from.split('-').map(Number);
      startMs = new Date(y, m - 1, d, 0, 0, 0, 0).getTime();
    }
    if (to) {
      const [y, m, d] = to.split('-').map(Number);
      endMs = new Date(y, m - 1, d, 23, 59, 59, 999).getTime();
    }
  }

  return episodes.filter((ep) => {
    if (startMs !== null && ep.timestamp < startMs) return false;
    if (endMs !== null && ep.timestamp > endMs) return false;
    return true;
  });
}

/**
 * Renders the Episode History list (newest first) with date filters.
 */
async function renderEpisodesList() {
  const allEpisodes = await getAllEpisodes();
  const filtered = filterEpisodesByDateRange(allEpisodes);

  const countWord = filtered.length === 1 ? 'episode' : 'episodes';
  els.episodesCountLabel.textContent =
    filtered.length === allEpisodes.length
      ? `${filtered.length} ${countWord} (newest first)`
      : `Showing ${filtered.length} of ${allEpisodes.length} episodes`;

  els.episodesList.innerHTML = '';

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state-card';

    const title = document.createElement('p');
    title.className = 'empty-state-title';
    title.textContent =
      allEpisodes.length === 0
        ? 'No episodes logged yet'
        : 'No episodes match this date range';

    const sub = document.createElement('p');
    sub.className = 'empty-state-sub';
    sub.textContent =
      allEpisodes.length === 0
        ? 'Tap Log Episode to save your first entry locally on this device.'
        : 'Try choosing All or adjusting your From / To dates.';

    empty.append(title, sub);

    if (allEpisodes.length === 0) {
      const cta = document.createElement('button');
      cta.type = 'button';
      cta.className = 'primary-save-btn';
      cta.textContent = '+ Log First Episode';
      cta.addEventListener('click', () => startNewEpisode());
      empty.appendChild(cta);
    }

    els.episodesList.appendChild(empty);
    return;
  }

  filtered.forEach((ep) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'episode-card';
    card.setAttribute('aria-label', `Edit episode from ${formatDateTime(ep.timestamp)}`);

    const top = document.createElement('div');
    top.className = 'episode-card-top';

    const dateEl = document.createElement('span');
    dateEl.className = 'episode-card-date';
    dateEl.textContent = formatDateTime(ep.timestamp);

    const badge = document.createElement('span');
    badge.className = 'intensity-badge';
    if (ep.intensity) {
      badge.dataset.level = String(ep.intensity);
      badge.textContent = `Intensity ${ep.intensity}/5`;
    } else {
      badge.textContent = 'No intensity';
    }

    top.append(dateEl, badge);

    const rows = document.createElement('div');
    rows.className = 'episode-card-rows';

    const triggerTxt = formatTagSummary(ep.triggers, ep.otherTrigger);
    const behaviorTxt = formatTagSummary(ep.behaviors, ep.otherBehavior);
    const interventionTxt = formatTagSummary(ep.interventions, ep.otherIntervention);

    const addDetailRow = (label, value) => {
      if (!value) return;
      const row = document.createElement('div');
      row.className = 'episode-card-row';
      const strong = document.createElement('strong');
      strong.textContent = `${label}: `;
      row.append(strong, document.createTextNode(value));
      rows.appendChild(row);
    };

    addDetailRow('Trigger', triggerTxt);
    addDetailRow('Behavior', behaviorTxt);
    addDetailRow('Duration', ep.duration);
    addDetailRow('Intervention', interventionTxt);

    if (rows.children.length === 0 && !ep.notes) {
      const minimal = document.createElement('div');
      minimal.className = 'episode-card-row';
      minimal.textContent = 'Timestamp only (tap to add details)';
      rows.appendChild(minimal);
    }

    card.append(top, rows);

    if (ep.notes) {
      const notesEl = document.createElement('p');
      notesEl.className = 'episode-card-notes';
      notesEl.textContent = `"${ep.notes}"`;
      card.appendChild(notesEl);
    }

    const hint = document.createElement('span');
    hint.className = 'episode-card-hint';
    hint.textContent = 'Tap to edit or delete';
    card.appendChild(hint);

    card.addEventListener('click', () => openEpisodeForEdit(ep));
    els.episodesList.appendChild(card);
  });
}

/**
 * Updates date range filter pills and re-renders the episode list.
 */
function setEpisodeDatePreset(range) {
  state.episodeFilter.range = range;
  els.episodeFilterPresets.querySelectorAll('.filter-pill').forEach((btn) => {
    const active = btn.dataset.range === range;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  els.customDateRangeWrap.classList.toggle('hidden', range !== 'custom');
  renderEpisodesList();
}

/**
 * Renders the Settings screen chip-list editor for all four categories.
 */
function renderChipEditor() {
  els.chipEditorContainer.innerHTML = '';

  CHIP_CATEGORY_META.forEach((meta) => {
    const card = document.createElement('section');
    card.className = 'settings-card';
    card.setAttribute('aria-labelledby', `editor-heading-${meta.key}`);

    const header = document.createElement('div');
    header.className = 'settings-card-header';

    const title = document.createElement('h3');
    title.id = `editor-heading-${meta.key}`;
    title.className = 'settings-card-title';
    title.textContent = meta.title;

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'secondary-btn';
    resetBtn.textContent = 'Reset defaults';
    resetBtn.setAttribute('aria-label', `Reset ${meta.title} to default options`);
    resetBtn.addEventListener('click', async () => {
      state.chipLists[meta.key] = [...DEFAULT_CHIPS[meta.key]];
      await saveChipLists(state.chipLists);
      renderChipEditor();
    });

    header.append(title, resetBtn);

    const pillsWrap = document.createElement('div');
    pillsWrap.className = 'editable-chips-wrap';

    const currentItems = state.chipLists[meta.key] || [];
    currentItems.forEach((chipText, idx) => {
      const pill = document.createElement('span');
      pill.className = 'editable-chip-pill';

      const textSpan = document.createElement('span');
      textSpan.textContent = chipText;

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'chip-remove-btn';
      removeBtn.textContent = '×';
      removeBtn.setAttribute('aria-label', `Remove ${chipText} from ${meta.title}`);
      removeBtn.addEventListener('click', async () => {
        state.chipLists[meta.key].splice(idx, 1);
        await saveChipLists(state.chipLists);
        renderChipEditor();
      });

      pill.append(textSpan, removeBtn);
      pillsWrap.appendChild(pill);
    });

    const addForm = document.createElement('form');
    addForm.className = 'add-chip-row';

    const inputId = `add-chip-${meta.key}`;
    const label = document.createElement('label');
    label.htmlFor = inputId;
    label.className = 'sr-only';
    label.textContent = `Add new option to ${meta.title}`;

    const input = document.createElement('input');
    input.id = inputId;
    input.type = 'text';
    input.className = 'text-input';
    input.maxLength = 40;
    input.placeholder = `Add ${meta.title.toLowerCase()} option`;

    const addBtn = document.createElement('button');
    addBtn.type = 'submit';
    addBtn.className = 'add-chip-btn';
    addBtn.textContent = 'Add';

    addForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const value = input.value.trim();
      if (!value) return;
      const exists = state.chipLists[meta.key].some(
        (existing) => existing.toLowerCase() === value.toLowerCase()
      );
      if (exists) {
        input.value = '';
        return;
      }
      state.chipLists[meta.key].push(value);
      await saveChipLists(state.chipLists);
      renderChipEditor();
    });

    addForm.append(label, input, addBtn);
    card.append(header, pillsWrap, addForm);
    els.chipEditorContainer.appendChild(card);
  });
}

/**
 * Registers the offline Service Worker when supported.
 */
function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const doRegister = () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.warn('Service worker registration skipped:', err);
    });
  };
  if (document.readyState === 'complete') {
    doRegister();
  } else {
    window.addEventListener('load', doRegister);
  }
}

/**
 * Renders the Trend Dashboard charts, heatmap, top triggers, and intervention insights.
 */
async function renderTrendsDashboard() {
  const episodes = await getAllEpisodes();
  const medications = await getAllMedications();
  const { range, from, to, granularity } = state.trendsFilter;
  const { startMs, endMs } = resolveDateBounds(range, from, to, episodes);

  const rangeLabels = {
    '7d': 'Last 7 days',
    '30d': 'Last 30 days',
    '90d': 'Last 90 days',
    custom: 'Custom range',
  };
  const fmtDate = (ms) =>
    new Date(ms).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  els.trendsRangeSummary.textContent = `${rangeLabels[range] || 'Custom'}: ${fmtDate(startMs)} – ${fmtDate(endMs)}`;

  const metrics = computeTrendMetrics(episodes, medications, startMs, endMs);

  els.kpiTotalEpisodes.textContent = String(metrics.totalEpisodes);
  els.kpiAvgDay.textContent = String(metrics.avgPerDay);
  els.kpiAvgIntensity.textContent =
    metrics.avgIntensity !== null ? `${metrics.avgIntensity}/5` : '—';

  const hasMeds =
    metrics.dayMedCounts.some((c) => c > 0) || metrics.weekMedCounts.some((c) => c > 0);
  els.trendsMedLegend.classList.toggle('hidden', !hasMeds);

  state.barChartInstance = renderEpisodesBarChart(
    els.chartEpisodesBar,
    state.barChartInstance,
    metrics,
    granularity
  );
  state.lineChartInstance = renderIntensityLineChart(
    els.chartIntensityLine,
    state.lineChartInstance,
    metrics
  );
  renderTimeHeatmapCanvas(els.chartTimeHeatmap, metrics.heatmap);
  els.heatmapPeakLabel.textContent = formatPeakCell(metrics.peakCell);

  // Top Triggers
  els.topTriggersList.innerHTML = '';
  if (metrics.topTriggers.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state-sub';
    empty.textContent = 'No triggers logged in this date range.';
    els.topTriggersList.appendChild(empty);
  } else {
    const maxCount = metrics.topTriggers[0].count || 1;
    metrics.topTriggers.slice(0, 8).forEach((item) => {
      const row = document.createElement('div');
      row.className = 'ranked-item';

      const top = document.createElement('div');
      top.className = 'ranked-item-top';
      const label = document.createElement('span');
      label.className = 'ranked-item-label';
      label.textContent = item.label;
      const meta = document.createElement('span');
      meta.className = 'ranked-item-meta';
      meta.textContent = `${item.count} (${item.pct}%)`;
      top.append(label, meta);

      const track = document.createElement('div');
      track.className = 'ranked-bar-track';
      const fill = document.createElement('div');
      fill.className = 'ranked-bar-fill';
      fill.style.width = `${Math.max(8, Math.round((item.count / maxCount) * 100))}%`;
      track.appendChild(fill);

      row.append(top, track);
      els.topTriggersList.appendChild(row);
    });
  }

  // Interventions followed by shorter episodes
  els.interventionsShortList.innerHTML = '';
  if (metrics.interventionRanking.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state-sub';
    empty.textContent =
      'Log both Intervention and Duration on episodes to see which interventions correlate with shorter episodes.';
    els.interventionsShortList.appendChild(empty);
  } else {
    metrics.interventionRanking.slice(0, 8).forEach((item) => {
      const row = document.createElement('div');
      row.className = 'ranked-item';

      const top = document.createElement('div');
      top.className = 'ranked-item-top';
      const label = document.createElement('span');
      label.className = 'ranked-item-label';
      label.textContent = item.label;
      const meta = document.createElement('span');
      meta.className = 'ranked-item-meta';
      meta.textContent = `~${item.avgMinutes}m avg · ${item.shortPct}% ≤5m (n=${item.durationCount})`;
      top.append(label, meta);

      const track = document.createElement('div');
      track.className = 'ranked-bar-track';
      const fill = document.createElement('div');
      fill.className = 'ranked-bar-fill success';
      fill.style.width = `${Math.max(8, item.shortPct)}%`;
      track.appendChild(fill);

      row.append(top, track);
      els.interventionsShortList.appendChild(row);
    });
  }
}

/**
 * Sets the Trend Dashboard date preset and refreshes charts.
 */
function setTrendsDatePreset(range) {
  state.trendsFilter.range = range;
  els.trendsFilterPresets.querySelectorAll('.filter-pill').forEach((btn) => {
    const active = btn.dataset.range === range;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  els.trendsCustomDateWrap.classList.toggle('hidden', range !== 'custom');
  renderTrendsDashboard();
}

/**
 * Switches between Medications and Side Effects sub-tabs.
 */
function setMedsSubtab(subtab) {
  const isMeds = subtab === 'meds';
  els.subtabMedsBtn.classList.toggle('active', isMeds);
  els.subtabMedsBtn.setAttribute('aria-selected', String(isMeds));
  els.subtabSideEffectsBtn.classList.toggle('active', !isMeds);
  els.subtabSideEffectsBtn.setAttribute('aria-selected', String(!isMeds));
  els.panelMeds.classList.toggle('hidden', !isMeds);
  els.panelSideEffects.classList.toggle('hidden', isMeds);
}

/**
 * Resets the Medication entry form to "Add new" defaults (today + current time).
 */
function resetMedForm() {
  state.editingMedId = null;
  els.medFormTitle.textContent = 'Log Medication Given';
  els.btnMedCancelEdit.classList.add('hidden');
  els.btnSaveMed.textContent = 'Save Medication Log';
  els.medNameInput.value = '';
  els.medDoseInput.value = '';
  els.medNotesInput.value = '';
  const { dateStr, timeStr } = toLocalDateAndTimeInputs(Date.now());
  els.medDateInput.value = dateStr;
  els.medTimeInput.value = timeStr;
}

/**
 * Renders saved medication logs newest-first with Edit and Delete actions.
 */
async function renderMedsList() {
  const meds = await getAllMedications();
  els.medsList.innerHTML = '';

  if (meds.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state-card';
    const title = document.createElement('p');
    title.className = 'empty-state-title';
    title.textContent = 'No medication logs yet';
    const sub = document.createElement('p');
    sub.className = 'empty-state-sub';
    sub.textContent = 'Entries you log appear here and as markers on the Trend Dashboard charts.';
    empty.append(title, sub);
    els.medsList.appendChild(empty);
    return;
  }

  meds.forEach((med) => {
    const card = document.createElement('article');
    card.className = 'record-card';

    const top = document.createElement('div');
    top.className = 'episode-card-top';
    const title = document.createElement('span');
    title.className = 'episode-card-date';
    title.textContent = med.dose ? `${med.name} (${med.dose})` : med.name;
    const timeEl = document.createElement('span');
    timeEl.className = 'intensity-badge';
    timeEl.textContent = formatDateTime(med.timestamp);
    top.append(title, timeEl);
    card.appendChild(top);

    if (med.prescriberNotes) {
      const notes = document.createElement('p');
      notes.className = 'episode-card-notes';
      notes.textContent = `Prescriber notes: ${med.prescriberNotes}`;
      card.appendChild(notes);
    }

    const actions = document.createElement('div');
    actions.className = 'record-card-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'secondary-btn';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => {
      state.editingMedId = med.id;
      els.medFormTitle.textContent = 'Edit Medication Log';
      els.btnMedCancelEdit.classList.remove('hidden');
      els.btnSaveMed.textContent = 'Save Changes';
      els.medNameInput.value = med.name || '';
      els.medDoseInput.value = med.dose || '';
      els.medNotesInput.value = med.prescriberNotes || '';
      const { dateStr, timeStr } = toLocalDateAndTimeInputs(med.timestamp);
      els.medDateInput.value = dateStr;
      els.medTimeInput.value = timeStr;
      els.medNameInput.focus();
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'text-danger-btn';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () =>
      openDeleteConfirmation({ kind: 'med', id: med.id, timestamp: med.timestamp })
    );

    actions.append(editBtn, delBtn);
    card.appendChild(actions);
    els.medsList.appendChild(card);
  });
}

/**
 * Saves a manual medication log entry to IndexedDB.
 */
async function handleSaveMed(event) {
  event.preventDefault();
  const name = els.medNameInput.value.trim();
  if (!name) {
    showMessageSnackbar('Please enter a medication name');
    els.medNameInput.focus();
    return;
  }

  const ts = fromLocalDateAndTimeInputs(
    els.medDateInput.value,
    els.medTimeInput.value,
    Date.now()
  );

  const isEdit = Boolean(state.editingMedId);
  const record = {
    id: state.editingMedId || generateId(),
    name,
    dose: els.medDoseInput.value.trim(),
    timestamp: ts,
    prescriberNotes: els.medNotesInput.value.trim(),
    updatedAt: Date.now(),
  };

  await saveMedication(record);
  resetMedForm();
  await renderMedsList();
  showMessageSnackbar(isEdit ? 'Medication updated' : 'Medication logged');
}

/**
 * Renders the side-effect chip buttons and 1-5 severity buttons.
 */
function renderSideEffectControls() {
  renderChipGroup(
    els.seTypeChips,
    SIDE_EFFECT_TYPES,
    state.seSelectedTypes,
    true,
    (next) => {
      state.seSelectedTypes = next;
      syncOtherInputVisibility(next, els.seOtherWrap, els.seOtherInput);
    }
  );

  els.seSeverityGroup.innerHTML = '';
  SEVERITY_LEVELS.forEach((level) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'intensity-btn';
    btn.dataset.level = String(level.value);
    btn.setAttribute('aria-pressed', String(state.seSeverity === level.value));
    btn.setAttribute('aria-label', `Severity ${level.value}, ${level.hint}`);

    const numSpan = document.createElement('span');
    numSpan.className = 'intensity-num';
    numSpan.textContent = level.label;
    const hintSpan = document.createElement('span');
    hintSpan.className = 'intensity-hint';
    hintSpan.textContent = level.hint;
    btn.append(numSpan, hintSpan);

    btn.addEventListener('click', () => {
      state.seSeverity = state.seSeverity === level.value ? null : level.value;
      renderSideEffectControls();
    });
    els.seSeverityGroup.appendChild(btn);
  });
}

/**
 * Resets the Side-Effect form to "Add new" defaults.
 */
function resetSideEffectForm() {
  state.editingSideEffectId = null;
  state.seSelectedTypes = [];
  state.seSeverity = null;
  els.seFormTitle.textContent = 'Log Side Effect';
  els.btnSeCancelEdit.classList.add('hidden');
  els.btnSaveSe.textContent = 'Save Side Effect';
  els.seOtherInput.value = '';
  els.seOtherWrap.classList.add('hidden');
  els.seNotesInput.value = '';
  const { dateStr, timeStr } = toLocalDateAndTimeInputs(Date.now());
  els.seDateInput.value = dateStr;
  els.seTimeInput.value = timeStr;
  renderSideEffectControls();
}

/**
 * Renders saved side-effect logs newest-first with Edit and Delete actions.
 */
async function renderSideEffectsList() {
  const list = await getAllSideEffects();
  els.sideEffectsList.innerHTML = '';

  if (list.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state-card';
    const title = document.createElement('p');
    title.className = 'empty-state-title';
    title.textContent = 'No side effects logged yet';
    const sub = document.createElement('p');
    sub.className = 'empty-state-sub';
    sub.textContent = 'Log any observed changes such as appetite, sleep, stomach, headache, or mood.';
    empty.append(title, sub);
    els.sideEffectsList.appendChild(empty);
    return;
  }

  list.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'record-card';

    const top = document.createElement('div');
    top.className = 'episode-card-top';
    const dateEl = document.createElement('span');
    dateEl.className = 'episode-card-date';
    dateEl.textContent = formatDateTime(item.timestamp);

    const badge = document.createElement('span');
    badge.className = 'intensity-badge';
    if (item.severity) {
      badge.dataset.level = String(item.severity);
      badge.textContent = `Severity ${item.severity}/5`;
    } else {
      badge.textContent = 'No severity';
    }
    top.append(dateEl, badge);
    card.appendChild(top);

    const summaryText = formatTagSummary(item.types, item.otherType);
    if (summaryText) {
      const row = document.createElement('div');
      row.className = 'episode-card-row';
      const strong = document.createElement('strong');
      strong.textContent = 'Side effect: ';
      row.append(strong, document.createTextNode(summaryText));
      card.appendChild(row);
    }

    if (item.notes) {
      const notes = document.createElement('p');
      notes.className = 'episode-card-notes';
      notes.textContent = `"${item.notes}"`;
      card.appendChild(notes);
    }

    const actions = document.createElement('div');
    actions.className = 'record-card-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'secondary-btn';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => {
      state.editingSideEffectId = item.id;
      state.seSelectedTypes = [...(item.types || [])];
      state.seSeverity = item.severity ?? null;
      els.seFormTitle.textContent = 'Edit Side Effect';
      els.btnSeCancelEdit.classList.remove('hidden');
      els.btnSaveSe.textContent = 'Save Changes';
      els.seOtherInput.value = item.otherType || '';
      els.seNotesInput.value = item.notes || '';
      const { dateStr, timeStr } = toLocalDateAndTimeInputs(item.timestamp);
      els.seDateInput.value = dateStr;
      els.seTimeInput.value = timeStr;
      syncOtherInputVisibility(state.seSelectedTypes, els.seOtherWrap, els.seOtherInput);
      renderSideEffectControls();
      els.seDateInput.focus();
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'text-danger-btn';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () =>
      openDeleteConfirmation({ kind: 'sideEffect', id: item.id, timestamp: item.timestamp })
    );

    actions.append(editBtn, delBtn);
    card.appendChild(actions);
    els.sideEffectsList.appendChild(card);
  });
}

/**
 * Saves a side-effect log entry to IndexedDB.
 */
async function handleSaveSideEffect(event) {
  event.preventDefault();
  const ts = fromLocalDateAndTimeInputs(
    els.seDateInput.value,
    els.seTimeInput.value,
    Date.now()
  );

  if (state.seSelectedTypes.length === 0 && !els.seNotesInput.value.trim()) {
    showMessageSnackbar('Select a side effect or enter notes');
    return;
  }

  const isEdit = Boolean(state.editingSideEffectId);
  const record = {
    id: state.editingSideEffectId || generateId(),
    timestamp: ts,
    types: [...state.seSelectedTypes],
    otherType: els.seOtherInput.value.trim(),
    severity: state.seSeverity,
    notes: els.seNotesInput.value.trim(),
    updatedAt: Date.now(),
  };

  await saveSideEffect(record);
  resetSideEffectForm();
  await renderSideEffectsList();
  showMessageSnackbar(isEdit ? 'Side effect updated' : 'Side effect logged');
}

/**
 * Opens the Meds & Side Effects view and refreshes lists/defaults.
 */
async function openMedsView() {
  if (!state.editingMedId) resetMedForm();
  if (!state.editingSideEffectId) resetSideEffectForm();
  await Promise.all([renderMedsList(), renderSideEffectsList()]);
  showView('meds');
}

/**
 * Refreshes the Report preview counts and saved Child Initial / Questions fields.
 */
async function refreshReportPreview() {
  const [episodes, meds, sideEffects] = await Promise.all([
    getAllEpisodes(),
    getAllMedications(),
    getAllSideEffects(),
  ]);
  const { range, from, to } = state.reportFilter;
  const { startMs, endMs } = resolveDateBounds(range, from, to, episodes);

  const epCount = episodes.filter((e) => e.timestamp >= startMs && e.timestamp <= endMs).length;
  const medCount = meds.filter((m) => m.timestamp >= startMs && m.timestamp <= endMs).length;
  const seCount = sideEffects.filter((s) => s.timestamp >= startMs && s.timestamp <= endMs).length;

  const fmtDate = (ms) =>
    new Date(ms).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  els.reportPreviewCounts.textContent =
    `Included (${fmtDate(startMs)} – ${fmtDate(endMs)}): ${epCount} episodes, ${medCount} medication logs, ${seCount} side effects.`;
}

/**
 * Opens the Pediatrician Report view.
 */
async function openReportView() {
  const [savedInitial, savedQuestions] = await Promise.all([
    getSetting('childInitial', ''),
    getSetting('doctorQuestions', ''),
  ]);
  els.reportChildInitial.value = savedInitial || '';
  els.reportQuestionsInput.value = savedQuestions || '';
  await refreshReportPreview();
  showView('report');
}

/**
 * Sets report date range preset and refreshes preview counts.
 */
function setReportDatePreset(range) {
  state.reportFilter.range = range;
  els.reportFilterPresets.querySelectorAll('.filter-pill').forEach((btn) => {
    const active = btn.dataset.range === range;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  els.reportCustomDateWrap.classList.toggle('hidden', range !== 'custom');
  refreshReportPreview();
}

/**
 * Builds the Pediatrician PDF locally and shares or downloads it.
 */
async function handleGeneratePdf() {
  const initial = els.reportChildInitial.value.trim().slice(0, 1).toUpperCase();
  els.reportChildInitial.value = initial;
  const questions = els.reportQuestionsInput.value;

  await Promise.all([
    setSetting('childInitial', initial),
    setSetting('doctorQuestions', questions),
  ]);

  const [episodes, medications, sideEffects] = await Promise.all([
    getAllEpisodes(),
    getAllMedications(),
    getAllSideEffects(),
  ]);
  const { range, from, to } = state.reportFilter;
  const { startMs, endMs } = resolveDateBounds(range, from, to, episodes);

  const blob = buildPediatricianPdfBlob({
    childInitial: initial,
    questions,
    startMs,
    endMs,
    episodes,
    medications,
    sideEffects,
  });

  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = initial
    ? `behavior-report-${initial}-${dateStamp}.pdf`
    : `behavior-report-${dateStamp}.pdf`;

  const outcome = await shareOrDownloadPdf(blob, filename);
  if (outcome === 'shared') {
    showMessageSnackbar('Report shared');
  } else if (outcome === 'downloaded') {
    showMessageSnackbar('PDF report downloaded');
  }
}

/**
 * Applies dark or light theme to the document and updates Settings UI controls.
 */
function applyTheme(theme) {
  const normalized = theme === 'light' ? 'light' : 'dark';
  state.theme = normalized;
  document.documentElement.dataset.theme = normalized;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', normalized === 'light' ? '#ffffff' : '#16202a');
  }

  const isLight = normalized === 'light';
  els.btnToggleTheme.textContent = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';
  els.btnToggleTheme.setAttribute('aria-pressed', String(isLight));
  els.themeStatusLabel.textContent = isLight
    ? 'Light mode is active.'
    : 'Dark mode is active (default).';
}

/**
 * Hashes a 4-digit PIN locally with a fixed app salt using SHA-256 (with safe fallback).
 */
async function hashPin(pin) {
  const input = `parent-behavior-log-pin-v1:${pin}`;
  if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
    const data = new TextEncoder().encode(input);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic non-plaintext hash
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fnv-${(h >>> 0).toString(16)}`;
}

/**
 * Updates the PIN status badge and buttons in Settings.
 */
async function refreshPinSettingsUI() {
  const pinHash = await getSetting('pinHash', null);
  const enabled = Boolean(pinHash);
  els.pinStatusBadge.textContent = enabled ? 'Enabled' : 'Off';
  els.btnSetupPin.textContent = enabled ? 'Change 4-Digit PIN' : 'Set 4-Digit PIN';
  els.btnDisablePin.classList.toggle('hidden', !enabled);
}

/**
 * Renders the 4 PIN dots based on current buffer length.
 */
function renderPinDots() {
  const dots = els.pinDots.querySelectorAll('.pin-dot');
  dots.forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < state.pinBuffer.length);
  });
  els.pinDots.setAttribute(
    'aria-label',
    `PIN digits entered: ${state.pinBuffer.length} of 4`
  );
}

/**
 * Opens the 4-digit PIN modal in 'unlock' or 'setup-1' mode.
 */
function openPinModal(mode) {
  state.pinMode = mode;
  state.pinBuffer = '';
  state.pinFirstEntry = '';
  els.pinErrorMsg.classList.add('hidden');
  els.pinErrorMsg.textContent = '';
  renderPinDots();

  if (mode === 'unlock') {
    els.pinModalTitle.textContent = 'Enter 4-Digit PIN';
    els.pinModalSubtitle.textContent = 'Enter your 4-digit PIN to unlock Parent Behavior Log.';
    els.btnPinCancel.classList.add('hidden');
  } else {
    els.pinModalTitle.textContent = 'Set 4-Digit PIN';
    els.pinModalSubtitle.textContent = 'Choose a 4-digit PIN for this device.';
    els.btnPinCancel.classList.remove('hidden');
  }

  els.pinModal.classList.remove('hidden');
  const firstKey = els.pinKeypad.querySelector('.pin-key');
  if (firstKey) firstKey.focus();
}

/**
 * Processes a completed 4-digit PIN entry.
 */
async function handlePinComplete(pin) {
  if (state.pinMode === 'unlock') {
    const savedHash = await getSetting('pinHash', null);
    const enteredHash = await hashPin(pin);
    if (enteredHash === savedHash) {
      state.pinMode = null;
      state.pinBuffer = '';
      els.pinModal.classList.add('hidden');
      if (state.pendingWidgetDeepLink) {
        state.pendingWidgetDeepLink = false;
        await startNewEpisode({ widgetQuick: true });
      } else if (state.pendingShortcut) {
        state.pendingShortcut = false;
        await startNewEpisode();
      }
    } else {
      state.pinBuffer = '';
      renderPinDots();
      els.pinErrorMsg.textContent = 'Wrong PIN — please try again.';
      els.pinErrorMsg.classList.remove('hidden');
    }
    return;
  }

  if (state.pinMode === 'setup-1') {
    state.pinFirstEntry = pin;
    state.pinMode = 'setup-2';
    state.pinBuffer = '';
    els.pinErrorMsg.classList.add('hidden');
    els.pinModalTitle.textContent = 'Confirm 4-Digit PIN';
    els.pinModalSubtitle.textContent = 'Re-enter your 4-digit PIN to confirm.';
    renderPinDots();
    return;
  }

  if (state.pinMode === 'setup-2') {
    if (pin !== state.pinFirstEntry) {
      state.pinMode = 'setup-1';
      state.pinBuffer = '';
      state.pinFirstEntry = '';
      els.pinModalTitle.textContent = 'Set 4-Digit PIN';
      els.pinModalSubtitle.textContent = 'Choose a 4-digit PIN for this device.';
      els.pinErrorMsg.textContent = 'PINs did not match — try again.';
      els.pinErrorMsg.classList.remove('hidden');
      renderPinDots();
      return;
    }
    const hashed = await hashPin(pin);
    await setSetting('pinHash', hashed);
    state.pinMode = null;
    state.pinBuffer = '';
    state.pinFirstEntry = '';
    els.pinModal.classList.add('hidden');
    await refreshPinSettingsUI();
    showMessageSnackbar('4-digit app lock enabled');
  }
}

/**
 * Exports all local data to a downloadable JSON file.
 */
async function handleExportJson() {
  const payload = await exportAllData();
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = `parent-behavior-log-backup-${dateStamp}.json`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  showMessageSnackbar('JSON backup exported');
}

/**
 * Imports a user-selected JSON backup file into local IndexedDB.
 */
async function handleImportJsonFile(file) {
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const counts = await importAllData(parsed);

    state.chipLists = await getChipLists();
    const savedTheme = await getSetting('theme', 'dark');
    applyTheme(savedTheme);
    renderChipEditor();
    await refreshTodaySummary();
    await refreshPinSettingsUI();

    showMessageSnackbar(
      `Imported ${counts.episodes} episodes, ${counts.medications} meds, ${counts.sideEffects} side effects`
    );
  } catch (err) {
    console.error('JSON import failed:', err);
    showMessageSnackbar('Invalid backup JSON file');
  } finally {
    els.inputImportJson.value = '';
  }
}

/**
 * Loads 30 days of clearly fake demo data into IndexedDB.
 */
async function handleLoadDemoData() {
  const dataset = buildDemoDataset(Date.now());
  await loadDemoData(dataset);
  await refreshTodaySummary();
  showMessageSnackbar(
    `Loaded 30 days of demo data (${dataset.episodes.length} episodes)`
  );
}

/**
 * Clears only demo records while keeping real user logs intact.
 */
async function handleClearDemoData() {
  const removed = await clearDemoData();
  await refreshTodaySummary();
  showMessageSnackbar(
    removed > 0 ? `Cleared ${removed} demo entries` : 'No demo data to clear'
  );
}

/**
 * Opens step 1 of the double-confirm Clear All Data dialog.
 */
function openClearAllStep1() {
  state.clearAllStep = 1;
  els.clearAllTitle.textContent = 'Clear all local data? (Step 1 of 2)';
  els.clearAllBody.textContent =
    'This will erase every episode, medication log, side effect, PIN lock, and custom setting stored on this device.';
  els.btnClearAllNext.textContent = 'Continue';
  els.clearAllModal.classList.remove('hidden');
  els.btnClearAllCancel.focus();
}

/**
 * Handles advancing from confirm step 1 -> step 2 -> permanent erase.
 */
async function handleClearAllNext() {
  if (state.clearAllStep === 1) {
    state.clearAllStep = 2;
    els.clearAllTitle.textContent = 'Final Confirmation (Step 2 of 2)';
    els.clearAllBody.textContent =
      'Are you completely sure? All local data will be permanently deleted and cannot be recovered without a JSON backup.';
    els.btnClearAllNext.textContent = 'Yes, Permanently Erase All';
    els.btnClearAllCancel.focus();
    return;
  }

  state.clearAllStep = 0;
  els.clearAllModal.classList.add('hidden');
  await clearAllData();
  await setSetting('disclaimerAccepted', true);

  state.chipLists = await getChipLists();
  applyTheme('dark');
  renderChipEditor();
  await refreshPinSettingsUI();
  await refreshTodaySummary();
  showView('home');
  showMessageSnackbar('All local data cleared');
}

/**
 * Detects whether the app was launched from the home-screen manifest shortcut.
 */
function consumeShortcutLaunchParam() {
  const params = new URLSearchParams(window.location.search);
  const deepLink = params.get('deepLink') || '';
  const isWidgetDeepLink = deepLink.startsWith('behaviorlog://log/quick');
  const isShortcut =
    params.get('shortcut') === 'quick-log' || window.location.hash === '#quick-log';
  if (isShortcut || isWidgetDeepLink) {
    const cleanUrl = window.location.pathname;
    window.history.replaceState({}, '', cleanUrl);
  }
  return { isShortcut, isWidgetDeepLink };
}

/**
 * Initializes the application on load.
 */
async function init() {
  els.footerDisclaimerText.textContent = MEDICAL_DISCLAIMER;
  els.settingsDisclaimerText.textContent = MEDICAL_DISCLAIMER;
  els.disclaimerModalBody.textContent = MEDICAL_DISCLAIMER;
  els.reportFooterDisclaimer.textContent = MEDICAL_DISCLAIMER;

  state.chipLists = await getChipLists();
  const savedTheme = await getSetting('theme', 'dark');
  applyTheme(savedTheme);
  await refreshPinSettingsUI();
  const launchIntent = consumeShortcutLaunchParam();
  state.pendingShortcut = launchIntent.isShortcut;
  state.pendingWidgetDeepLink = launchIntent.isWidgetDeepLink;

  await refreshTodaySummary();

  // Primary navigation
  els.navTabHome.addEventListener('click', async () => {
    await refreshTodaySummary();
    showView('home');
  });

  els.navTabEpisodes.addEventListener('click', async () => {
    await renderEpisodesList();
    showView('episodes');
  });

  els.navTabTrends.addEventListener('click', async () => {
    showView('trends');
    await renderTrendsDashboard();
  });

  els.navTabMeds.addEventListener('click', openMedsView);
  els.navTabReport.addEventListener('click', openReportView);

  // Quick-Log & Edit listeners
  els.btnLogEpisode.addEventListener('click', () => {
    hideSnackbar();
    startNewEpisode();
  });

  els.quickLogForm.addEventListener('submit', handleSaveEpisode);
  els.btnDiscardDraft.addEventListener('click', handleDiscardDraft);
  els.btnDeleteEpisode.addEventListener('click', () => openDeleteConfirmation());
  els.btnUndoSave.addEventListener('click', handleUndoSave);

  els.btnCancelDelete.addEventListener('click', () => {
    els.confirmDeleteModal.classList.add('hidden');
  });
  els.btnConfirmDelete.addEventListener('click', handleConfirmDelete);

  // Date filter listeners
  els.episodeFilterPresets.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    setEpisodeDatePreset(btn.dataset.range);
  });

  els.filterDateFrom.addEventListener('change', () => {
    state.episodeFilter.from = els.filterDateFrom.value;
    renderEpisodesList();
  });

  els.filterDateTo.addEventListener('change', () => {
    state.episodeFilter.to = els.filterDateTo.value;
    renderEpisodesList();
  });

  // Trend Dashboard listeners
  els.trendsFilterPresets.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    setTrendsDatePreset(btn.dataset.range);
  });

  els.trendsDateFrom.addEventListener('change', () => {
    state.trendsFilter.from = els.trendsDateFrom.value;
    renderTrendsDashboard();
  });

  els.trendsDateTo.addEventListener('change', () => {
    state.trendsFilter.to = els.trendsDateTo.value;
    renderTrendsDashboard();
  });

  els.barGranularityToggle.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    state.trendsFilter.granularity = btn.dataset.granularity;
    els.barGranularityToggle.querySelectorAll('.seg-btn').forEach((b) => {
      const active = b.dataset.granularity === state.trendsFilter.granularity;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderTrendsDashboard();
  });

  // Meds & Side Effects listeners
  els.medsSubtabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    setMedsSubtab(btn.dataset.subtab);
  });
  els.medForm.addEventListener('submit', handleSaveMed);
  els.btnMedCancelEdit.addEventListener('click', resetMedForm);
  els.sideEffectForm.addEventListener('submit', handleSaveSideEffect);
  els.btnSeCancelEdit.addEventListener('click', resetSideEffectForm);

  // Pediatrician Report listeners
  els.reportFilterPresets.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    setReportDatePreset(btn.dataset.range);
  });
  els.reportDateFrom.addEventListener('change', () => {
    state.reportFilter.from = els.reportDateFrom.value;
    refreshReportPreview();
  });
  els.reportDateTo.addEventListener('change', () => {
    state.reportFilter.to = els.reportDateTo.value;
    refreshReportPreview();
  });
  els.reportChildInitial.addEventListener('input', () => {
    const cleaned = els.reportChildInitial.value.replace(/[^a-zA-Z]/g, '').slice(0, 1).toUpperCase();
    els.reportChildInitial.value = cleaned;
    setSetting('childInitial', cleaned);
  });
  els.reportQuestionsInput.addEventListener('change', () => {
    setSetting('doctorQuestions', els.reportQuestionsInput.value);
  });
  els.btnGeneratePdf.addEventListener('click', () => {
    handleGeneratePdf().catch((err) => {
      console.error('PDF generation failed:', err);
      showMessageSnackbar('Could not generate PDF');
    });
  });

  // Back & Settings navigation
  els.btnBack.addEventListener('click', async () => {
    const targetView = state.previousView;
    state.currentDraft = null;
    state.isEditingExisting = false;
    await refreshTodaySummary();
    if (targetView === 'episodes') {
      await renderEpisodesList();
      showView('episodes');
    } else if (targetView === 'trends') {
      showView('trends');
      await renderTrendsDashboard();
    } else if (targetView === 'meds') {
      await openMedsView();
    } else if (targetView === 'report') {
      await openReportView();
    } else {
      showView('home');
    }
  });

  els.btnOpenSettings.addEventListener('click', async () => {
    if (!els.viewEpisodes.classList.contains('hidden')) {
      state.previousView = 'episodes';
    } else if (!els.viewTrends.classList.contains('hidden')) {
      state.previousView = 'trends';
    } else if (!els.viewMeds.classList.contains('hidden')) {
      state.previousView = 'meds';
    } else if (!els.viewReport.classList.contains('hidden')) {
      state.previousView = 'report';
    } else {
      state.previousView = 'home';
    }
    await refreshPinSettingsUI();
    renderChipEditor();
    showView('settings');
  });

  // Step 6 Settings listeners (Theme, PIN Lock, Backup, Demo Data, Clear All)
  els.btnToggleTheme.addEventListener('click', async () => {
    const nextTheme = state.theme === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);
    await setSetting('theme', nextTheme);
  });

  els.btnSetupPin.addEventListener('click', () => openPinModal('setup-1'));
  els.btnDisablePin.addEventListener('click', async () => {
    await setSetting('pinHash', null);
    await refreshPinSettingsUI();
    showMessageSnackbar('4-digit app lock disabled');
  });

  els.pinKeypad.addEventListener('click', async (e) => {
    const keyBtn = e.target.closest('.pin-key');
    if (!keyBtn || !state.pinMode) return;
    const digit = keyBtn.dataset.digit;
    const action = keyBtn.dataset.action;

    if (action === 'clear') {
      state.pinBuffer = '';
      renderPinDots();
      return;
    }
    if (action === 'back') {
      state.pinBuffer = state.pinBuffer.slice(0, -1);
      renderPinDots();
      return;
    }
    if (digit !== undefined && state.pinBuffer.length < 4) {
      state.pinBuffer += digit;
      renderPinDots();
      if (state.pinBuffer.length === 4) {
        await handlePinComplete(state.pinBuffer);
      }
    }
  });

  els.btnPinCancel.addEventListener('click', () => {
    state.pinMode = null;
    state.pinBuffer = '';
    state.pinFirstEntry = '';
    els.pinModal.classList.add('hidden');
  });

  els.btnExportJson.addEventListener('click', handleExportJson);
  els.btnImportJson.addEventListener('click', () => els.inputImportJson.click());
  els.inputImportJson.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    handleImportJsonFile(file);
  });

  els.btnLoadDemo.addEventListener('click', handleLoadDemoData);
  els.btnClearDemo.addEventListener('click', handleClearDemoData);

  els.btnClearAllData.addEventListener('click', openClearAllStep1);
  els.btnClearAllCancel.addEventListener('click', () => {
    state.clearAllStep = 0;
    els.clearAllModal.classList.add('hidden');
  });
  els.btnClearAllNext.addEventListener('click', handleClearAllNext);

  els.btnAcceptDisclaimer.addEventListener('click', async () => {
    await setSetting('disclaimerAccepted', true);
    els.disclaimerModal.classList.add('hidden');
    const pinHash = await getSetting('pinHash', null);
    if (pinHash) {
      openPinModal('unlock');
    } else if (state.pendingWidgetDeepLink) {
      state.pendingWidgetDeepLink = false;
      startNewEpisode({ widgetQuick: true });
    } else if (state.pendingShortcut) {
      state.pendingShortcut = false;
      startNewEpisode();
    }
  });

  // First-launch disclaimer + PIN lock check
  const disclaimerAccepted = await getSetting('disclaimerAccepted', false);
  const pinHash = await getSetting('pinHash', null);
  if (!disclaimerAccepted) {
    els.disclaimerModal.classList.remove('hidden');
    els.btnAcceptDisclaimer.focus();
  } else if (pinHash) {
    openPinModal('unlock');
  } else if (state.pendingWidgetDeepLink) {
    state.pendingWidgetDeepLink = false;
    await startNewEpisode({ widgetQuick: true });
  } else if (state.pendingShortcut) {
    state.pendingShortcut = false;
    await startNewEpisode();
  }

  // Native Capacitor deep-link listener (`behaviorlog://log/quick`)
  registerDeepLinkListener(async () => {
    const needsDisclaimer = !(await getSetting('disclaimerAccepted', false));
    const hasPin = Boolean(await getSetting('pinHash', null));
    if (needsDisclaimer || (hasPin && !els.pinModal.classList.contains('hidden'))) {
      state.pendingWidgetDeepLink = true;
      return;
    }
    hideSnackbar();
    await startNewEpisode({ widgetQuick: true });
  });

  registerServiceWorker();
}

init().catch((err) => {
  console.error('Initialization failed:', err);
});
