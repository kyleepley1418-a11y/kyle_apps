/**
 * IEP Meeting Prep — Application Controller (Steps 1 & 2)
 * Offline-first, IndexedDB-backed, initials-only privacy.
 */

import {
  IEP_DISCLAIMER,
  SETTING_CHIPS,
  RATING_LEVELS,
  validateStudentInitials,
  buildSampleDataset,
} from './defaults.js';
import {
  generateId,
  getSetting,
  setSetting,
  getAllGoals,
  saveGoal,
  saveGoalsOrder,
  deleteGoal,
  saveObservation,
  getAllObservations,
  deleteObservation,
  getAllQuestions,
  saveQuestion,
  deleteQuestion,
  loadSampleDataset,
  hasSampleData,
  clearSampleData,
  exportAllData,
  importAllData,
  clearAllData,
} from './db.js';
import {
  formatDateStr,
  resolveDateStrBounds,
  filterObservations,
  groupObservationsByGoal,
} from './summary.js';
import { buildOnePageSummaryPdf, shareOrDownloadSummaryPdf } from './pdf.js';

const state = {
  goals: [],
  editingGoalId: null,
  editingObsId: null,
  editingQuestionId: null,
  obsReturnToSummary: false,
  obsSetting: 'Classroom',
  obsGoalId: '',
  obsRating: null,
  summaryFilter: {
    range: 'all', // 'all' | '7d' | '30d' | '90d' | 'custom'
    from: '',
    to: '',
    initials: 'ALL',
  },
  pdfFilter: {
    range: 'all',
    from: '',
    to: '',
    initials: 'ALL',
  },
  theme: 'light',
  feedbackType: 'Helpful',
  previousView: 'observe',
  clearAllStep: 0,
  pendingDeleteTarget: null,
  snackbarTimer: null,
};

const els = {
  appShell: document.querySelector('.app-shell'),
  headerTitle: document.getElementById('header-title'),
  btnBack: document.getElementById('btn-back'),
  btnOpenSettings: document.getElementById('btn-open-settings'),
  bottomNav: document.getElementById('bottom-nav'),
  navTabObserve: document.getElementById('nav-tab-observe'),
  navTabSummary: document.getElementById('nav-tab-summary'),
  navTabQuestions: document.getElementById('nav-tab-questions'),
  navTabGoals: document.getElementById('nav-tab-goals'),
  navTabPdf: document.getElementById('nav-tab-pdf'),

  viewObserve: document.getElementById('view-observe'),
  viewSummary: document.getElementById('view-summary'),
  viewQuestions: document.getElementById('view-questions'),
  viewGoals: document.getElementById('view-goals'),
  viewPdf: document.getElementById('view-pdf'),
  viewSettings: document.getElementById('view-settings'),

  // Step 2: Observation form
  obsForm: document.getElementById('obs-form'),
  obsFormTitle: document.getElementById('obs-form-title'),
  btnObsCancelEdit: document.getElementById('btn-obs-cancel-edit'),
  obsDateInput: document.getElementById('obs-date-input'),
  obsInitialsInput: document.getElementById('obs-initials-input'),
  obsInitialsError: document.getElementById('obs-initials-error'),
  obsSettingChips: document.getElementById('obs-setting-chips'),
  obsOtherSettingWrap: document.getElementById('obs-other-setting-wrap'),
  obsOtherSettingInput: document.getElementById('obs-other-setting-input'),
  obsBehaviorInput: document.getElementById('obs-behavior-input'),
  obsGoalChips: document.getElementById('obs-goal-chips'),
  obsRatingGroup: document.getElementById('obs-rating-group'),
  obsNotesInput: document.getElementById('obs-notes-input'),
  btnSaveObs: document.getElementById('btn-save-obs'),
  btnDeleteObs: document.getElementById('btn-delete-obs'),
  obsFooterDisclaimer: document.getElementById('obs-footer-disclaimer'),

  // Step 3: Summary grouped by goal
  summaryCountLabel: document.getElementById('summary-count-label'),
  summaryInitialsFilter: document.getElementById('summary-initials-filter'),
  summaryDatePresets: document.getElementById('summary-date-presets'),
  summaryCustomDates: document.getElementById('summary-custom-dates'),
  summaryDateFrom: document.getElementById('summary-date-from'),
  summaryDateTo: document.getElementById('summary-date-to'),
  groupedGoalsContainer: document.getElementById('grouped-goals-container'),
  btnQuickPdf: document.getElementById('btn-quick-pdf'),
  summaryFooterDisclaimer: document.getElementById('summary-footer-disclaimer'),

  // Step 4: Open questions
  questionForm: document.getElementById('question-form'),
  questionFormTitle: document.getElementById('question-form-title'),
  btnQuestionCancelEdit: document.getElementById('btn-question-cancel-edit'),
  questionTextInput: document.getElementById('question-text-input'),
  questionGoalSelect: document.getElementById('question-goal-select'),
  btnSaveQuestion: document.getElementById('btn-save-question'),
  questionsList: document.getElementById('questions-list'),
  questionsFooterDisclaimer: document.getElementById('questions-footer-disclaimer'),

  // Step 1: Goals setup
  goalForm: document.getElementById('goal-form'),
  goalFormTitle: document.getElementById('goal-form-title'),
  btnGoalCancelEdit: document.getElementById('btn-goal-cancel-edit'),
  goalLabelInput: document.getElementById('goal-label-input'),
  goalFullInput: document.getElementById('goal-full-input'),
  btnSaveGoal: document.getElementById('btn-save-goal'),
  goalsList: document.getElementById('goals-list'),
  goalsFooterDisclaimer: document.getElementById('goals-footer-disclaimer'),

  // Step 5: PDF Summary
  pdfInitialsSelect: document.getElementById('pdf-initials-select'),
  pdfDatePresets: document.getElementById('pdf-date-presets'),
  pdfCustomDates: document.getElementById('pdf-custom-dates'),
  pdfDateFrom: document.getElementById('pdf-date-from'),
  pdfDateTo: document.getElementById('pdf-date-to'),
  pdfPreviewBox: document.getElementById('pdf-preview-box'),
  btnGeneratePdf: document.getElementById('btn-generate-pdf'),
  pdfFooterDisclaimer: document.getElementById('pdf-footer-disclaimer'),

  // Step 6: Settings
  btnToggleTheme: document.getElementById('btn-toggle-theme'),
  themeStatusLabel: document.getElementById('theme-status-label'),
  btnClearSample: document.getElementById('btn-clear-sample'),
  btnLoadSample: document.getElementById('btn-load-sample'),
  demoBanner: document.getElementById('demo-banner'),
  btnBannerClearDemo: document.getElementById('btn-banner-clear-demo'),
  btnPrintFromGoals: document.getElementById('btn-print-from-goals'),
  btnPrintSummary: document.getElementById('btn-print-summary'),
  btnExportJson: document.getElementById('btn-export-json'),
  btnImportJson: document.getElementById('btn-import-json'),
  inputImportJson: document.getElementById('input-import-json'),
  btnClearAll: document.getElementById('btn-clear-all'),
  settingsDisclaimerText: document.getElementById('settings-disclaimer-text'),

  clearAllModal: document.getElementById('clear-all-modal'),
  clearAllTitle: document.getElementById('clear-all-title'),
  clearAllBody: document.getElementById('clear-all-body'),
  btnClearAllCancel: document.getElementById('btn-clear-all-cancel'),
  btnClearAllNext: document.getElementById('btn-clear-all-next'),

  snackbar: document.getElementById('snackbar'),
  snackbarMsg: document.getElementById('snackbar-msg'),

  confirmDeleteModal: document.getElementById('confirm-delete-modal'),
  confirmDeleteTitle: document.getElementById('confirm-delete-title'),
  confirmDeleteBody: document.getElementById('confirm-delete-body'),
  btnCancelDelete: document.getElementById('btn-cancel-delete'),
  btnConfirmDelete: document.getElementById('btn-confirm-delete'),

  disclaimerModal: document.getElementById('disclaimer-modal'),
  disclaimerModalBody: document.getElementById('disclaimer-modal-body'),
  btnAcceptDisclaimer: document.getElementById('btn-accept-disclaimer'),

  feedbackModal: document.getElementById('feedback-modal'),
  feedbackTypeGroup: document.getElementById('feedback-type-group'),
  feedbackNoteInput: document.getElementById('feedback-note-input'),
  btnSettingsFeedback: document.getElementById('btn-settings-feedback'),
  btnFooterFeedback: document.getElementById('btn-footer-feedback'),
  btnFeedbackShare: document.getElementById('btn-feedback-share'),
  btnFeedbackCopy: document.getElementById('btn-feedback-copy'),
  btnFeedbackSave: document.getElementById('btn-feedback-save'),
  btnFeedbackClose: document.getElementById('btn-feedback-close'),
};

function todayLocalDateStr() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function showSnackbar(message) {
  if (state.snackbarTimer) clearTimeout(state.snackbarTimer);
  els.snackbarMsg.textContent = message;
  els.snackbar.classList.remove('hidden');
  state.snackbarTimer = setTimeout(() => {
    els.snackbar.classList.add('hidden');
  }, 2600);
}

function showView(viewName) {
  [
    els.viewObserve,
    els.viewSummary,
    els.viewQuestions,
    els.viewGoals,
    els.viewPdf,
    els.viewSettings,
  ].forEach((v) => {
    v.classList.add('hidden');
    v.classList.remove('active');
  });

  const isSettings = viewName === 'settings';
  els.bottomNav.classList.toggle('hidden', isSettings);
  els.appShell.classList.toggle('no-bottom-nav', isSettings);
  els.btnBack.classList.toggle('hidden', !isSettings);
  els.btnOpenSettings.classList.toggle('hidden', isSettings);

  const tabMap = {
    observe: els.navTabObserve,
    summary: els.navTabSummary,
    questions: els.navTabQuestions,
    goals: els.navTabGoals,
    pdf: els.navTabPdf,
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

  if (viewName === 'observe') {
    els.viewObserve.classList.remove('hidden');
    els.viewObserve.classList.add('active');
    els.headerTitle.textContent = state.editingObsId ? 'Edit Observation' : 'IEP Meeting Prep';
  } else if (viewName === 'summary') {
    els.viewSummary.classList.remove('hidden');
    els.viewSummary.classList.add('active');
    els.headerTitle.textContent = 'Notes by Goal';
  } else if (viewName === 'questions') {
    els.viewQuestions.classList.remove('hidden');
    els.viewQuestions.classList.add('active');
    els.headerTitle.textContent = 'Open Questions';
  } else if (viewName === 'goals') {
    els.viewGoals.classList.remove('hidden');
    els.viewGoals.classList.add('active');
    els.headerTitle.textContent = 'IEP Goals';
  } else if (viewName === 'pdf') {
    els.viewPdf.classList.remove('hidden');
    els.viewPdf.classList.add('active');
    els.headerTitle.textContent = 'Summary PDF';
  } else if (viewName === 'settings') {
    els.viewSettings.classList.remove('hidden');
    els.viewSettings.classList.add('active');
    els.headerTitle.textContent = 'Settings';
  }
}

// --- Step 2: Observation Entry ---

function renderObsSettingChips() {
  els.obsSettingChips.innerHTML = '';
  SETTING_CHIPS.forEach((label) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn';
    btn.textContent = label;
    btn.setAttribute('aria-pressed', String(state.obsSetting === label));
    btn.addEventListener('click', () => {
      state.obsSetting = label;
      els.obsOtherSettingWrap.classList.toggle('hidden', label !== 'Other');
      if (label !== 'Other') els.obsOtherSettingInput.value = '';
      renderObsSettingChips();
    });
    els.obsSettingChips.appendChild(btn);
  });
}

function renderObsGoalChips() {
  els.obsGoalChips.innerHTML = '';
  if (state.goals.length === 0) {
    const msg = document.createElement('p');
    msg.className = 'empty-state-sub';
    msg.textContent = 'Add goals on the Goals tab first.';
    els.obsGoalChips.appendChild(msg);
    return;
  }

  // Ensure a valid default goal selection when adding a new observation
  if (!state.obsGoalId || !state.goals.some((g) => g.id === state.obsGoalId)) {
    state.obsGoalId = state.goals[0].id;
  }

  state.goals.forEach((goal) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn';
    btn.textContent = goal.label;
    btn.setAttribute('aria-pressed', String(state.obsGoalId === goal.id));
    btn.addEventListener('click', () => {
      state.obsGoalId = goal.id;
      renderObsGoalChips();
    });
    els.obsGoalChips.appendChild(btn);
  });
}

function renderObsRatingButtons() {
  els.obsRatingGroup.innerHTML = '';
  RATING_LEVELS.forEach((lvl) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'rating-btn';
    btn.dataset.rating = String(lvl.value);
    btn.setAttribute('aria-pressed', String(state.obsRating === lvl.value));
    btn.setAttribute('aria-label', `Rating ${lvl.value}: ${lvl.hint}`);

    const num = document.createElement('span');
    num.className = 'rating-num';
    num.textContent = lvl.label;

    const hint = document.createElement('span');
    hint.className = 'rating-hint';
    hint.textContent = lvl.value === 1 ? 'Lots support' : lvl.value === 5 ? 'Independent' : '';

    btn.append(num, hint);
    btn.addEventListener('click', () => {
      state.obsRating = lvl.value;
      renderObsRatingButtons();
    });
    els.obsRatingGroup.appendChild(btn);
  });
}

function checkInitialsPrivacyLive() {
  const val = els.obsInitialsInput.value;
  if (!val.trim()) {
    els.obsInitialsError.classList.add('hidden');
    els.obsInitialsError.textContent = '';
    return { valid: false, normalized: '', error: '' };
  }
  const result = validateStudentInitials(val);
  if (!result.valid) {
    els.obsInitialsError.textContent = result.error;
    els.obsInitialsError.classList.remove('hidden');
  } else {
    els.obsInitialsError.classList.add('hidden');
    els.obsInitialsError.textContent = '';
  }
  return result;
}

async function resetObsForm() {
  state.editingObsId = null;
  state.obsSetting = 'Classroom';
  state.obsRating = null;
  state.obsGoalId = state.goals[0]?.id || '';

  els.obsFormTitle.textContent = 'New Observation';
  els.btnObsCancelEdit.classList.add('hidden');
  els.btnDeleteObs.classList.add('hidden');
  els.btnSaveObs.textContent = 'Save Observation';

  els.obsDateInput.value = todayLocalDateStr();
  const lastInitials = await getSetting('lastInitials', '');
  els.obsInitialsInput.value = lastInitials || '';
  els.obsInitialsError.classList.add('hidden');
  els.obsOtherSettingInput.value = '';
  els.obsOtherSettingWrap.classList.add('hidden');
  els.obsBehaviorInput.value = '';
  els.obsNotesInput.value = '';

  renderObsSettingChips();
  renderObsGoalChips();
  renderObsRatingButtons();
}

async function handleSaveObservation(event) {
  event.preventDefault();

  const initialsCheck = validateStudentInitials(els.obsInitialsInput.value);
  if (!initialsCheck.valid) {
    els.obsInitialsError.textContent = initialsCheck.error;
    els.obsInitialsError.classList.remove('hidden');
    els.obsInitialsInput.focus();
    return;
  }
  els.obsInitialsInput.value = initialsCheck.normalized;

  const behavior = els.obsBehaviorInput.value.trim();
  if (!behavior) {
    showSnackbar('Enter a short behavior or skill observed');
    els.obsBehaviorInput.focus();
    return;
  }

  if (!state.obsGoalId) {
    showSnackbar('Select or create an IEP goal first');
    return;
  }

  if (!state.obsRating) {
    showSnackbar('Tap a rating from 1 to 5');
    return;
  }

  const now = Date.now();
  const dateStr = els.obsDateInput.value || todayLocalDateStr();
  const isEdit = Boolean(state.editingObsId);

  const obs = {
    id: state.editingObsId || generateId(),
    date: dateStr,
    timestamp: now,
    initials: initialsCheck.normalized,
    setting: state.obsSetting,
    otherSetting: state.obsSetting === 'Other' ? els.obsOtherSettingInput.value.trim() : '',
    behavior,
    goalId: state.obsGoalId,
    rating: state.obsRating,
    notes: els.obsNotesInput.value.trim(),
    isSample: false,
    createdAt: now,
    updatedAt: now,
  };

  await saveObservation(obs);
  await setSetting('lastInitials', initialsCheck.normalized);
  const returnToSummary = state.obsReturnToSummary;
  state.obsReturnToSummary = false;
  await resetObsForm();
  if (returnToSummary) {
    await renderGroupedSummary();
    showView('summary');
  }
  showSnackbar(isEdit ? 'Observation updated' : `Observation saved for ${initialsCheck.normalized}`);
}

function openObservationForEdit(obs) {
  state.editingObsId = obs.id;
  state.obsReturnToSummary = true;
  state.obsSetting = obs.setting || 'Classroom';
  state.obsGoalId = obs.goalId || '';
  state.obsRating = obs.rating ?? null;

  els.obsFormTitle.textContent = 'Edit Observation';
  els.btnObsCancelEdit.classList.remove('hidden');
  els.btnDeleteObs.classList.remove('hidden');
  els.btnSaveObs.textContent = 'Save Changes';

  els.obsDateInput.value = obs.date || todayLocalDateStr();
  els.obsInitialsInput.value = obs.initials || '';
  els.obsInitialsError.classList.add('hidden');
  els.obsOtherSettingWrap.classList.toggle('hidden', state.obsSetting !== 'Other');
  els.obsOtherSettingInput.value = obs.otherSetting || '';
  els.obsBehaviorInput.value = obs.behavior || '';
  els.obsNotesInput.value = obs.notes || '';

  renderObsSettingChips();
  renderObsGoalChips();
  renderObsRatingButtons();
  showView('observe');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// --- Step 3: Notes Grouped by Goal ---

async function renderGroupedSummary() {
  const [goals, allObs] = await Promise.all([getAllGoals(), getAllObservations()]);
  state.goals = goals;

  // Populate initials filter dropdown dynamically from observations
  const distinctInitials = Array.from(
    new Set(allObs.map((o) => (o.initials || '').toUpperCase()).filter(Boolean))
  ).sort();
  const prevChoice = state.summaryFilter.initials;
  els.summaryInitialsFilter.innerHTML = '<option value="ALL">All Students</option>';
  distinctInitials.forEach((initVal) => {
    const opt = document.createElement('option');
    opt.value = initVal;
    opt.textContent = initVal;
    els.summaryInitialsFilter.appendChild(opt);
  });
  els.summaryInitialsFilter.value = distinctInitials.includes(prevChoice) ? prevChoice : 'ALL';
  state.summaryFilter.initials = els.summaryInitialsFilter.value;

  const filtered = filterObservations(allObs, state.summaryFilter);
  const word = filtered.length === 1 ? 'observation' : 'observations';
  els.summaryCountLabel.textContent = `Showing ${filtered.length} of ${allObs.length} ${word}`;

  const groups = groupObservationsByGoal(goals, filtered);
  els.groupedGoalsContainer.innerHTML = '';

  if (groups.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state-card';
    empty.innerHTML = '<p class="empty-state-title">No goals or observations yet</p><p class="empty-state-sub">Add an IEP goal and log an observation to see grouped progress.</p>';
    els.groupedGoalsContainer.appendChild(empty);
    return;
  }

  groups.forEach((group) => {
    const section = document.createElement('section');
    section.className = 'goal-group-card';

    const header = document.createElement('div');
    header.className = 'goal-group-header';

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = group.goal.label;
    header.appendChild(title);

    const stats = document.createElement('div');
    stats.className = 'goal-group-stats';

    const countPill = document.createElement('span');
    countPill.className = 'stat-pill';
    countPill.textContent = `${group.observations.length} ${group.observations.length === 1 ? 'note' : 'notes'}`;

    const avgPill = document.createElement('span');
    avgPill.className = 'stat-pill';
    avgPill.textContent = group.avgRating !== null ? `Avg: ${group.avgRating}/5` : 'Avg: —';

    const trendPill = document.createElement('span');
    const trendClass =
      group.trend === 'Up' ? 'trend-up' : group.trend === 'Down' ? 'trend-down' : '';
    trendPill.className = `stat-pill ${trendClass}`.trim();
    const trendArrow = group.trend === 'Up' ? '↑' : group.trend === 'Down' ? '↓' : '→';
    trendPill.textContent = `Trend: ${group.trend} ${trendArrow}`;

    const rangePill = document.createElement('span');
    rangePill.className = 'stat-pill';
    rangePill.textContent = group.dateRangeLabel;

    stats.append(countPill, avgPill, trendPill, rangePill);
    header.appendChild(stats);
    section.appendChild(header);

    if (group.observations.length === 0) {
      const none = document.createElement('p');
      none.className = 'empty-state-sub';
      none.textContent = 'No observations match current filters for this goal.';
      section.appendChild(none);
    } else {
      group.observations.forEach((obs) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'obs-item-btn';
        btn.setAttribute(
          'aria-label',
          `Edit observation for ${obs.initials} on ${obs.date}: ${obs.behavior}`
        );

        const top = document.createElement('div');
        top.className = 'obs-item-top';
        const settingLabel =
          obs.setting === 'Other' && obs.otherSetting ? `Other: ${obs.otherSetting}` : obs.setting;
        const metaSpan = document.createElement('span');
        metaSpan.textContent = `${formatDateStr(obs.date)} · ${obs.initials} · ${settingLabel}`;
        const rPill = document.createElement('span');
        rPill.className = 'obs-rating-pill';
        rPill.textContent = `${obs.rating}/5`;
        top.append(metaSpan, rPill);

        const beh = document.createElement('div');
        beh.className = 'obs-item-behavior';
        beh.textContent = obs.behavior;

        btn.append(top, beh);

        if (obs.notes) {
          const noteEl = document.createElement('p');
          noteEl.className = 'obs-item-notes';
          noteEl.textContent = `"${obs.notes}"`;
          btn.appendChild(noteEl);
        }

        const hint = document.createElement('span');
        hint.className = 'obs-item-hint';
        hint.textContent = 'Tap to edit or delete';
        btn.appendChild(hint);

        btn.addEventListener('click', () => openObservationForEdit(obs));
        section.appendChild(btn);
      });
    }

    els.groupedGoalsContainer.appendChild(section);
  });
}

// --- Step 1: Goals Setup ---

function resetGoalForm() {
  state.editingGoalId = null;
  els.goalFormTitle.textContent = 'Add IEP Goal';
  els.btnGoalCancelEdit.classList.add('hidden');
  els.btnSaveGoal.textContent = 'Save Goal';
  els.goalLabelInput.value = '';
  els.goalFullInput.value = '';
}

async function renderGoalsList() {
  state.goals = await getAllGoals();
  els.goalsList.innerHTML = '';

  if (state.goals.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state-card';
    const title = document.createElement('p');
    title.className = 'empty-state-title';
    title.textContent = 'No IEP goals added yet';
    const sub = document.createElement('p');
    sub.className = 'empty-state-sub';
    sub.textContent = 'Add your first goal above (e.g., "Reading fluency" or "Staying on task").';
    empty.append(title, sub);
    els.goalsList.appendChild(empty);
    return;
  }

  state.goals.forEach((goal, index) => {
    const card = document.createElement('article');
    card.className = 'goal-card';

    const top = document.createElement('div');
    top.className = 'goal-card-top';

    const badge = document.createElement('span');
    badge.className = 'goal-order-pill';
    badge.textContent = `#${index + 1}`;

    const labelEl = document.createElement('span');
    labelEl.className = 'goal-label-text';
    labelEl.textContent = goal.label;

    top.append(badge, labelEl);
    card.appendChild(top);

    if (goal.fullText) {
      const fullEl = document.createElement('p');
      fullEl.className = 'goal-full-text';
      fullEl.textContent = goal.fullText;
      card.appendChild(fullEl);
    }

    const actions = document.createElement('div');
    actions.className = 'goal-actions-row';

    const upBtn = document.createElement('button');
    upBtn.type = 'button';
    upBtn.className = 'secondary-btn';
    upBtn.textContent = 'Move Up';
    upBtn.disabled = index === 0;
    upBtn.setAttribute('aria-label', `Move ${goal.label} up`);
    upBtn.addEventListener('click', async () => {
      if (index === 0) return;
      const reordered = [...state.goals];
      [reordered[index - 1], reordered[index]] = [reordered[index], reordered[index - 1]];
      await saveGoalsOrder(reordered);
      await renderGoalsList();
    });

    const downBtn = document.createElement('button');
    downBtn.type = 'button';
    downBtn.className = 'secondary-btn';
    downBtn.textContent = 'Move Down';
    downBtn.disabled = index === state.goals.length - 1;
    downBtn.setAttribute('aria-label', `Move ${goal.label} down`);
    downBtn.addEventListener('click', async () => {
      if (index >= state.goals.length - 1) return;
      const reordered = [...state.goals];
      [reordered[index], reordered[index + 1]] = [reordered[index + 1], reordered[index]];
      await saveGoalsOrder(reordered);
      await renderGoalsList();
    });

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'secondary-btn';
    editBtn.textContent = 'Edit';
    editBtn.setAttribute('aria-label', `Edit ${goal.label}`);
    editBtn.addEventListener('click', () => {
      state.editingGoalId = goal.id;
      els.goalFormTitle.textContent = 'Edit IEP Goal';
      els.btnGoalCancelEdit.classList.remove('hidden');
      els.btnSaveGoal.textContent = 'Save Changes';
      els.goalLabelInput.value = goal.label || '';
      els.goalFullInput.value = goal.fullText || '';
      els.goalLabelInput.focus();
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'text-danger-btn';
    delBtn.textContent = 'Delete';
    delBtn.setAttribute('aria-label', `Delete ${goal.label}`);
    delBtn.addEventListener('click', () => {
      state.pendingDeleteTarget = { kind: 'goal', id: goal.id, label: goal.label };
      els.confirmDeleteTitle.textContent = 'Delete this goal?';
      els.confirmDeleteBody.textContent = `Remove "${goal.label}" from your IEP goals list?`;
      els.confirmDeleteModal.classList.remove('hidden');
      els.btnCancelDelete.focus();
    });

    actions.append(upBtn, downBtn, editBtn, delBtn);
    card.appendChild(actions);
    els.goalsList.appendChild(card);
  });
}

async function handleSaveGoal(event) {
  event.preventDefault();
  const label = els.goalLabelInput.value.trim();
  if (!label) {
    showSnackbar('Please enter a short goal label');
    els.goalLabelInput.focus();
    return;
  }

  const now = Date.now();
  const isEdit = Boolean(state.editingGoalId);
  const existing = isEdit ? state.goals.find((g) => g.id === state.editingGoalId) : null;

  const goal = {
    id: state.editingGoalId || generateId(),
    label,
    fullText: els.goalFullInput.value.trim(),
    order: existing ? existing.order : state.goals.length,
    isSample: false,
    createdAt: existing ? existing.createdAt : now,
    updatedAt: now,
  };

  await saveGoal(goal);
  resetGoalForm();
  await renderGoalsList();
  renderObsGoalChips();
  showSnackbar(isEdit ? 'Goal updated' : 'Goal added');
}

function resetQuestionForm() {
  state.editingQuestionId = null;
  els.questionFormTitle.textContent = 'Add Question';
  els.btnQuestionCancelEdit.classList.add('hidden');
  els.btnSaveQuestion.textContent = 'Add Question';
  els.questionTextInput.value = '';
  els.questionGoalSelect.value = '';
}

function populateQuestionGoalOptions() {
  const prev = els.questionGoalSelect.value;
  els.questionGoalSelect.innerHTML = '<option value="">General / Not tied to one goal</option>';
  state.goals.forEach((g) => {
    const opt = document.createElement('option');
    opt.value = g.id;
    opt.textContent = g.label;
    els.questionGoalSelect.appendChild(opt);
  });
  els.questionGoalSelect.value = state.goals.some((g) => g.id === prev) ? prev : '';
}

async function renderQuestionsList() {
  state.goals = await getAllGoals();
  populateQuestionGoalOptions();
  const questions = await getAllQuestions();
  const goalMap = new Map(state.goals.map((g) => [g.id, g.label]));
  els.questionsList.innerHTML = '';

  if (questions.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state-card';
    empty.innerHTML = '<p class="empty-state-title">No open questions yet</p><p class="empty-state-sub">Jot down questions to ask the IEP team above.</p>';
    els.questionsList.appendChild(empty);
    return;
  }

  questions.forEach((q) => {
    const card = document.createElement('article');
    card.className = `question-card ${q.answered ? 'answered' : ''}`.trim();

    const label = document.createElement('label');
    label.className = 'question-check-label';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'question-checkbox';
    checkbox.checked = Boolean(q.answered);
    checkbox.setAttribute('aria-label', `Mark question answered: ${q.text}`);
    checkbox.addEventListener('change', async () => {
      q.answered = checkbox.checked;
      q.updatedAt = Date.now();
      await saveQuestion(q);
      await renderQuestionsList();
    });

    const textSpan = document.createElement('span');
    textSpan.className = 'question-text';
    textSpan.textContent = q.text;

    label.append(checkbox, textSpan);
    card.appendChild(label);

    if (q.goalId && goalMap.has(q.goalId)) {
      const tag = document.createElement('span');
      tag.className = 'question-goal-tag';
      tag.textContent = `Goal: ${goalMap.get(q.goalId)}`;
      card.appendChild(tag);
    }

    const actions = document.createElement('div');
    actions.className = 'goal-actions-row';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'secondary-btn';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => {
      state.editingQuestionId = q.id;
      els.questionFormTitle.textContent = 'Edit Question';
      els.btnQuestionCancelEdit.classList.remove('hidden');
      els.btnSaveQuestion.textContent = 'Save Changes';
      els.questionTextInput.value = q.text || '';
      els.questionGoalSelect.value = q.goalId || '';
      els.questionTextInput.focus();
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'text-danger-btn';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => {
      state.pendingDeleteTarget = { kind: 'question', id: q.id };
      els.confirmDeleteTitle.textContent = 'Delete this question?';
      els.confirmDeleteBody.textContent = 'Remove this question from your meeting list?';
      els.confirmDeleteModal.classList.remove('hidden');
      els.btnCancelDelete.focus();
    });

    actions.append(editBtn, delBtn);
    card.appendChild(actions);
    els.questionsList.appendChild(card);
  });
}

async function handleSaveQuestion(event) {
  event.preventDefault();
  const text = els.questionTextInput.value.trim();
  if (!text) {
    showSnackbar('Please enter a question');
    els.questionTextInput.focus();
    return;
  }

  const now = Date.now();
  const isEdit = Boolean(state.editingQuestionId);
  const existing = isEdit ? (await getAllQuestions()).find((q) => q.id === state.editingQuestionId) : null;

  const question = {
    id: state.editingQuestionId || generateId(),
    text,
    goalId: els.questionGoalSelect.value || '',
    answered: existing ? Boolean(existing.answered) : false,
    isSample: false,
    createdAt: existing ? existing.createdAt : now,
    updatedAt: now,
  };

  await saveQuestion(question);
  resetQuestionForm();
  await renderQuestionsList();
  showSnackbar(isEdit ? 'Question updated' : 'Question added');
}

// --- Step 5: One-Page Summary PDF ---

function formatFilterDateRangeLabel(filterObj, filteredObs) {
  const { fromStr, toStr } = resolveDateStrBounds(filterObj.range, filterObj.from, filterObj.to);
  if (fromStr || toStr) {
    const f = fromStr ? formatDateStr(fromStr) : 'Start';
    const t = toStr ? formatDateStr(toStr) : 'Today';
    return f === t ? f : `${f} – ${t}`;
  }
  const dates = filteredObs.map((o) => o.date).filter(Boolean).sort();
  if (dates.length === 0) return 'All dates';
  return dates[0] === dates[dates.length - 1]
    ? formatDateStr(dates[0])
    : `${formatDateStr(dates[0])} – ${formatDateStr(dates[dates.length - 1])}`;
}

async function refreshPdfPreview() {
  const [goals, allObs, questions] = await Promise.all([
    getAllGoals(),
    getAllObservations(),
    getAllQuestions(),
  ]);

  const distinctInitials = Array.from(
    new Set(allObs.map((o) => (o.initials || '').toUpperCase()).filter(Boolean))
  ).sort();
  const prev = state.pdfFilter.initials;
  els.pdfInitialsSelect.innerHTML = '<option value="ALL">All Students</option>';
  distinctInitials.forEach((initVal) => {
    const opt = document.createElement('option');
    opt.value = initVal;
    opt.textContent = initVal;
    els.pdfInitialsSelect.appendChild(opt);
  });
  els.pdfInitialsSelect.value = distinctInitials.includes(prev) ? prev : 'ALL';
  state.pdfFilter.initials = els.pdfInitialsSelect.value;

  const filtered = filterObservations(allObs, state.pdfFilter);
  const openCount = questions.filter((q) => !q.answered).length;
  const rangeTxt = formatFilterDateRangeLabel(state.pdfFilter, filtered);
  const initLabel =
    state.pdfFilter.initials === 'ALL'
      ? distinctInitials.join(', ') || 'None'
      : state.pdfFilter.initials;

  els.pdfPreviewBox.textContent =
    `Ready: Student ${initLabel} · ${rangeTxt} · ${goals.length} goals · ${filtered.length} observations · ${openCount} open questions (fits on 1 printable page).`;
}

async function generateAndExportPdf(filterObj) {
  const [goals, allObs, questions] = await Promise.all([
    getAllGoals(),
    getAllObservations(),
    getAllQuestions(),
  ]);
  const filtered = filterObservations(allObs, filterObj);
  const distinctInitials = Array.from(
    new Set(filtered.map((o) => (o.initials || '').toUpperCase()).filter(Boolean))
  );
  const initialsLabel =
    filterObj.initials && filterObj.initials !== 'ALL'
      ? filterObj.initials
      : distinctInitials.join(', ') || 'Not specified';
  const dateRangeLabel = formatFilterDateRangeLabel(filterObj, filtered);

  const { blob, pageCount } = buildOnePageSummaryPdf({
    initialsLabel,
    dateRangeLabel,
    goals,
    observations: filtered,
    questions,
  });

  const safeInit = initialsLabel.replace(/[^A-Z]/g, '').slice(0, 4) || 'summary';
  const filename = `iep-summary-${safeInit}-${todayLocalDateStr()}.pdf`;
  const outcome = await shareOrDownloadSummaryPdf(blob, filename);
  if (outcome === 'shared') {
    showSnackbar(`Shared ${pageCount}-page IEP summary PDF`);
  } else if (outcome === 'downloaded') {
    showSnackbar(`Downloaded ${pageCount}-page IEP summary PDF`);
  }
}

// --- Step 6: Theme, Backup, Sample Data, Clear All ---

function applyTheme(theme) {
  const normalized = theme === 'dark' ? 'dark' : 'light';
  state.theme = normalized;
  document.documentElement.dataset.theme = normalized;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', normalized === 'dark' ? '#0f1720' : '#183446');
  }
  const isDark = normalized === 'dark';
  els.btnToggleTheme.textContent = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  els.btnToggleTheme.setAttribute('aria-pressed', String(isDark));
  els.themeStatusLabel.textContent = isDark ? 'Dark mode is active.' : 'Light mode is active.';
}

async function handleExportJson() {
  const payload = await exportAllData();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const filename = `iep-meeting-prep-backup-${todayLocalDateStr()}.json`;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  showSnackbar('JSON backup exported');
}

async function handleImportJsonFile(file) {
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    const counts = await importAllData(parsed);
    const savedTheme = await getSetting('theme', 'light');
    applyTheme(savedTheme);
    await renderGoalsList();
    await resetObsForm();
    await renderQuestionsList();
    showSnackbar(
      `Imported ${counts.goals} goals, ${counts.observations} notes, ${counts.questions} questions`
    );
  } catch (err) {
    console.error('Import error:', err);
    showSnackbar('Invalid JSON backup file');
  } finally {
    els.inputImportJson.value = '';
  }
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const doRegister = () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch((err) => {
      console.warn('Service worker registration skipped:', err);
    });
  };
  if (document.readyState === 'complete') {
    doRegister();
  } else {
    window.addEventListener('load', doRegister);
  }
}

async function refreshDemoBanner() {
  if (!els.demoBanner) return;
  const active = await hasSampleData();
  els.demoBanner.classList.toggle('hidden', !active);
}

async function init() {
  els.obsFooterDisclaimer.textContent = IEP_DISCLAIMER;
  els.summaryFooterDisclaimer.textContent = IEP_DISCLAIMER;
  els.questionsFooterDisclaimer.textContent = IEP_DISCLAIMER;
  els.goalsFooterDisclaimer.textContent = IEP_DISCLAIMER;
  els.pdfFooterDisclaimer.textContent = IEP_DISCLAIMER;
  els.settingsDisclaimerText.textContent = IEP_DISCLAIMER;
  els.disclaimerModalBody.textContent = IEP_DISCLAIMER;

  const savedTheme = await getSetting('theme', 'light');
  applyTheme(savedTheme);

  // Pre-load realistic fictional demo data on first visit only
  const demoInitialized = await getSetting('demoInitialized', false);
  if (!demoInitialized) {
    const existingGoals = await getAllGoals();
    const existingObs = await getAllObservations();
    if (existingGoals.length === 0 && existingObs.length === 0) {
      await loadSampleDataset(buildSampleDataset(Date.now()));
      await setSetting('lastInitials', 'S.T.');
    }
    await setSetting('demoInitialized', true);
  }

  await renderGoalsList();
  await resetObsForm();
  await refreshDemoBanner();

  // Navigation
  els.navTabObserve.addEventListener('click', async () => {
    state.goals = await getAllGoals();
    if (!state.editingObsId) renderObsGoalChips();
    showView('observe');
  });
  els.navTabSummary.addEventListener('click', async () => {
    await renderGroupedSummary();
    showView('summary');
  });
  els.navTabQuestions.addEventListener('click', async () => {
    await renderQuestionsList();
    showView('questions');
  });
  els.navTabGoals.addEventListener('click', async () => {
    await renderGoalsList();
    showView('goals');
  });
  els.navTabPdf.addEventListener('click', async () => {
    await refreshPdfPreview();
    showView('pdf');
  });

  els.btnOpenSettings.addEventListener('click', () => {
    const views = [
      ['observe', els.viewObserve],
      ['summary', els.viewSummary],
      ['questions', els.viewQuestions],
      ['goals', els.viewGoals],
      ['pdf', els.viewPdf],
    ];
    const current = views.find(([, el]) => !el.classList.contains('hidden'));
    state.previousView = current ? current[0] : 'observe';
    showView('settings');
  });

  els.btnBack.addEventListener('click', async () => {
    const backTo = state.previousView || 'observe';
    if (backTo === 'summary') await renderGroupedSummary();
    else if (backTo === 'questions') await renderQuestionsList();
    else if (backTo === 'goals') await renderGoalsList();
    else if (backTo === 'pdf') await refreshPdfPreview();
    else {
      state.goals = await getAllGoals();
      renderObsGoalChips();
    }
    showView(backTo);
  });

  // Observation listeners
  els.obsInitialsInput.addEventListener('input', checkInitialsPrivacyLive);
  els.obsForm.addEventListener('submit', handleSaveObservation);
  els.btnObsCancelEdit.addEventListener('click', async () => {
    const goBack = state.obsReturnToSummary;
    state.obsReturnToSummary = false;
    await resetObsForm();
    if (goBack) {
      await renderGroupedSummary();
      showView('summary');
    }
  });
  els.btnDeleteObs.addEventListener('click', () => {
    if (!state.editingObsId) return;
    state.pendingDeleteTarget = { kind: 'obs', id: state.editingObsId };
    els.confirmDeleteTitle.textContent = 'Delete this observation?';
    els.confirmDeleteBody.textContent = 'Permanently remove this observation note from this device?';
    els.confirmDeleteModal.classList.remove('hidden');
    els.btnCancelDelete.focus();
  });

  // Summary filters
  els.summaryInitialsFilter.addEventListener('change', () => {
    state.summaryFilter.initials = els.summaryInitialsFilter.value;
    renderGroupedSummary();
  });
  els.summaryDatePresets.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    state.summaryFilter.range = btn.dataset.range;
    els.summaryDatePresets.querySelectorAll('.filter-pill').forEach((b) => {
      const active = b.dataset.range === state.summaryFilter.range;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    els.summaryCustomDates.classList.toggle('hidden', state.summaryFilter.range !== 'custom');
    renderGroupedSummary();
  });
  els.summaryDateFrom.addEventListener('change', () => {
    state.summaryFilter.from = els.summaryDateFrom.value;
    renderGroupedSummary();
  });
  els.summaryDateTo.addEventListener('change', () => {
    state.summaryFilter.to = els.summaryDateTo.value;
    renderGroupedSummary();
  });

  // Question listeners
  els.questionForm.addEventListener('submit', handleSaveQuestion);
  els.btnQuestionCancelEdit.addEventListener('click', resetQuestionForm);

  // PDF listeners
  els.btnQuickPdf.addEventListener('click', () => {
    generateAndExportPdf(state.summaryFilter).catch((err) => {
      console.error('PDF failed:', err);
      showSnackbar('Could not build PDF');
    });
  });
  if (els.btnPrintFromGoals) {
    els.btnPrintFromGoals.addEventListener('click', () => window.print());
  }
  if (els.btnPrintSummary) {
    els.btnPrintSummary.addEventListener('click', () => window.print());
  }
  els.pdfInitialsSelect.addEventListener('change', () => {
    state.pdfFilter.initials = els.pdfInitialsSelect.value;
    refreshPdfPreview();
  });
  els.pdfDatePresets.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    state.pdfFilter.range = btn.dataset.range;
    els.pdfDatePresets.querySelectorAll('.filter-pill').forEach((b) => {
      const active = b.dataset.range === state.pdfFilter.range;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    els.pdfCustomDates.classList.toggle('hidden', state.pdfFilter.range !== 'custom');
    refreshPdfPreview();
  });
  els.pdfDateFrom.addEventListener('change', () => {
    state.pdfFilter.from = els.pdfDateFrom.value;
    refreshPdfPreview();
  });
  els.pdfDateTo.addEventListener('change', () => {
    state.pdfFilter.to = els.pdfDateTo.value;
    refreshPdfPreview();
  });
  els.btnGeneratePdf.addEventListener('click', () => {
    generateAndExportPdf(state.pdfFilter).catch((err) => {
      console.error('PDF failed:', err);
      showSnackbar('Could not build PDF');
    });
  });

  // Settings listeners
  els.btnToggleTheme.addEventListener('click', async () => {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    await setSetting('theme', next);
  });

  const handleClearDemo = async () => {
    const removed = await clearSampleData();
    await setSetting('demoInitialized', true);
    await renderGoalsList();
    await resetObsForm();
    await renderQuestionsList();
    await renderGroupedSummary();
    await refreshPdfPreview();
    await refreshDemoBanner();
    showSnackbar(removed > 0 ? 'Demo cleared — ready to start fresh!' : 'No demo data to clear');
  };

  els.btnClearSample.addEventListener('click', handleClearDemo);
  if (els.btnBannerClearDemo) {
    els.btnBannerClearDemo.addEventListener('click', handleClearDemo);
  }

  els.btnLoadSample.addEventListener('click', async () => {
    await loadSampleDataset(buildSampleDataset(Date.now()));
    await setSetting('lastInitials', 'S.T.');
    await renderGoalsList();
    await resetObsForm();
    await renderQuestionsList();
    await refreshDemoBanner();
    showSnackbar('Demo data loaded for S.T.');
  });

  els.btnExportJson.addEventListener('click', handleExportJson);
  els.btnImportJson.addEventListener('click', () => els.inputImportJson.click());
  els.inputImportJson.addEventListener('change', (e) => handleImportJsonFile(e.target.files?.[0]));

  els.btnClearAll.addEventListener('click', () => {
    state.clearAllStep = 1;
    els.clearAllTitle.textContent = 'Clear all local data? (Step 1 of 2)';
    els.clearAllBody.textContent =
      'This will erase every IEP goal, observation, question, and setting stored on this device.';
    els.btnClearAllNext.textContent = 'Continue';
    els.clearAllModal.classList.remove('hidden');
    els.btnClearAllCancel.focus();
  });
  els.btnClearAllCancel.addEventListener('click', () => {
    state.clearAllStep = 0;
    els.clearAllModal.classList.add('hidden');
  });
  els.btnClearAllNext.addEventListener('click', async () => {
    if (state.clearAllStep === 1) {
      state.clearAllStep = 2;
      els.clearAllTitle.textContent = 'Final Confirmation (Step 2 of 2)';
      els.clearAllBody.textContent =
        'Are you 100% sure? All local data will be permanently deleted unless you exported a JSON backup.';
      els.btnClearAllNext.textContent = 'Yes, Erase Everything';
      els.btnClearAllCancel.focus();
      return;
    }
    state.clearAllStep = 0;
    els.clearAllModal.classList.add('hidden');
    await clearAllData();
    await setSetting('disclaimerAccepted', true);
    applyTheme('light');
    await renderGoalsList();
    await resetObsForm();
    await renderQuestionsList();
    showView('observe');
    showSnackbar('All local data cleared');
  });

  // Goal listeners
  els.goalForm.addEventListener('submit', handleSaveGoal);
  els.btnGoalCancelEdit.addEventListener('click', resetGoalForm);

  els.btnCancelDelete.addEventListener('click', () => {
    state.pendingDeleteTarget = null;
    els.confirmDeleteModal.classList.add('hidden');
  });

  els.btnConfirmDelete.addEventListener('click', async () => {
    const target = state.pendingDeleteTarget;
    if (!target) return;
    state.pendingDeleteTarget = null;
    els.confirmDeleteModal.classList.add('hidden');
    if (target.kind === 'goal') {
      if (state.editingGoalId === target.id) resetGoalForm();
      await deleteGoal(target.id);
      await renderGoalsList();
      renderObsGoalChips();
      showSnackbar('Goal deleted');
    } else if (target.kind === 'obs') {
      const goBack = state.obsReturnToSummary;
      state.obsReturnToSummary = false;
      if (state.editingObsId === target.id) await resetObsForm();
      await deleteObservation(target.id);
      if (goBack) {
        await renderGroupedSummary();
        showView('summary');
      }
      showSnackbar('Observation deleted');
    } else if (target.kind === 'question') {
      if (state.editingQuestionId === target.id) resetQuestionForm();
      await deleteQuestion(target.id);
      await renderQuestionsList();
      showSnackbar('Question deleted');
    }
  });

  els.btnAcceptDisclaimer.addEventListener('click', async () => {
    await setSetting('disclaimerAccepted', true);
    els.disclaimerModal.classList.add('hidden');
  });

  // Quick In-App Feedback Modal (zero accounts, zero student data, zero dead links)
  const buildFeedbackText = () => {
    const note = (els.feedbackNoteInput?.value || '').trim();
    const lines = [
      `IEP Meeting Prep Beta Feedback`,
      `Type: ${state.feedbackType}`,
      note ? `Note: ${note}` : 'Note: (none)',
      `Screen: ${state.previousView || 'observe'}`,
    ];
    return lines.join('\n');
  };

  const openFeedbackModal = () => {
    if (!els.feedbackModal) return;
    els.feedbackModal.classList.remove('hidden');
    if (els.feedbackNoteInput) els.feedbackNoteInput.focus();
  };

  const closeFeedbackModal = () => {
    if (!els.feedbackModal) return;
    els.feedbackModal.classList.add('hidden');
  };

  if (els.btnSettingsFeedback) els.btnSettingsFeedback.addEventListener('click', openFeedbackModal);
  if (els.btnFooterFeedback) els.btnFooterFeedback.addEventListener('click', openFeedbackModal);
  if (els.btnFeedbackClose) els.btnFeedbackClose.addEventListener('click', closeFeedbackModal);
  if (els.feedbackModal) {
    els.feedbackModal.addEventListener('click', (e) => {
      if (e.target === els.feedbackModal) closeFeedbackModal();
    });
  }

  if (els.feedbackTypeGroup) {
    els.feedbackTypeGroup.addEventListener('click', (e) => {
      const chip = e.target.closest('.feedback-chip');
      if (!chip) return;
      state.feedbackType = chip.dataset.type || 'Helpful';
      els.feedbackTypeGroup.querySelectorAll('.feedback-chip').forEach((c) => {
        const active = c === chip;
        c.classList.toggle('active', active);
        c.setAttribute('aria-pressed', String(active));
      });
    });
  }

  if (els.btnFeedbackShare) {
    els.btnFeedbackShare.addEventListener('click', async () => {
      const text = buildFeedbackText();
      if (navigator.share) {
        try {
          await navigator.share({ title: 'IEP Meeting Prep Beta Feedback', text });
          closeFeedbackModal();
          showSnackbar('Thanks for sharing feedback!');
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        showSnackbar('Feedback copied — paste it in a message or reply!');
      } else {
        showSnackbar('Select & copy your note to share.');
      }
    });
  }

  if (els.btnFeedbackCopy) {
    els.btnFeedbackCopy.addEventListener('click', async () => {
      const text = buildFeedbackText();
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          showSnackbar('Feedback copied!');
        } else {
          showSnackbar('Clipboard unavailable on this browser.');
        }
      } catch {
        showSnackbar('Could not copy automatically.');
      }
    });
  }

  if (els.btnFeedbackSave) {
    els.btnFeedbackSave.addEventListener('click', async () => {
      const note = (els.feedbackNoteInput?.value || '').trim();
      const saved = await getSetting('betaFeedbackNotes', []);
      const list = Array.isArray(saved) ? saved : [];
      list.unshift({
        type: state.feedbackType,
        note,
        savedAt: new Date().toISOString(),
      });
      await setSetting('betaFeedbackNotes', list.slice(0, 50));
      if (els.feedbackNoteInput) els.feedbackNoteInput.value = '';
      closeFeedbackModal();
      showSnackbar('Feedback note saved locally — thank you!');
    });
  }

  const disclaimerAccepted = await getSetting('disclaimerAccepted', false);
  if (!disclaimerAccepted) {
    els.disclaimerModal.classList.remove('hidden');
    els.btnAcceptDisclaimer.focus();
  }

  registerServiceWorker();
}

init().catch((err) => {
  console.error('IEP Meeting Prep init error:', err);
});
