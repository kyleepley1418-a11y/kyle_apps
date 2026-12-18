/**
 * Trend Dashboard Analytics & Chart Rendering (Step 3)
 * Uses local Chart.js (offline) for bar/line charts and high-DPI Canvas
 * for the weekday x hour heat map. No outside network calls.
 */

const DURATION_MIDPOINT_MINUTES = {
  'Under 1 min': 0.5,
  '1 to 5': 3,
  '5 to 15': 10,
  '15 to 30': 22.5,
  '30 plus': 35,
};

const SHORT_DURATION_LABELS = new Set(['Under 1 min', '1 to 5']);
const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Formats a Date as local YYYY-MM-DD key.
 */
export function toDayKey(ms) {
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * Formats a YYYY-MM-DD key into a short label like "Dec 15".
 */
function formatShortDay(dayKey) {
  const [y, m, d] = dayKey.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Returns the Monday-start week key (YYYY-MM-DD of that Monday) for a timestamp.
 */
function toWeekKey(ms) {
  const d = new Date(ms);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diffToMonday);
  return toDayKey(d.getTime());
}

/**
 * Computes inclusive [startMs, endMs] bounds for a preset ('7d'|'30d'|'90d'|'custom').
 */
export function resolveDateBounds(range, customFrom, customTo, episodes = []) {
  const now = new Date();
  const endOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    23,
    59,
    59,
    999
  ).getTime();

  if (range === '7d' || range === '30d' || range === '90d') {
    const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
    const start = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - (days - 1),
      0,
      0,
      0,
      0
    ).getTime();
    return { startMs: start, endMs: endOfToday };
  }

  // Custom range
  let startMs = null;
  let endMs = null;
  if (customFrom) {
    const [y, m, d] = customFrom.split('-').map(Number);
    startMs = new Date(y, m - 1, d, 0, 0, 0, 0).getTime();
  }
  if (customTo) {
    const [y, m, d] = customTo.split('-').map(Number);
    endMs = new Date(y, m - 1, d, 23, 59, 59, 999).getTime();
  }

  if (startMs === null && episodes.length > 0) {
    const minTs = Math.min(...episodes.map((e) => e.timestamp));
    const d = new Date(minTs);
    startMs = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0).getTime();
  } else if (startMs === null) {
    startMs = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - 29,
      0,
      0,
      0,
      0
    ).getTime();
  }

  if (endMs === null) {
    endMs = endOfToday;
  }

  if (startMs > endMs) {
    return { startMs: endMs, endMs: startMs };
  }
  return { startMs, endMs };
}

/**
 * Generates an ordered list of YYYY-MM-DD day keys from startMs to endMs (capped safely).
 */
function buildDayKeys(startMs, endMs) {
  const keys = [];
  const cursor = new Date(startMs);
  cursor.setHours(0, 0, 0, 0);
  const limit = 400; // safety cap
  while (cursor.getTime() <= endMs && keys.length < limit) {
    keys.push(toDayKey(cursor.getTime()));
    cursor.setDate(cursor.getDate() + 1);
  }
  return keys;
}

/**
 * Computes all trend aggregates for the given episodes & optional medications within bounds.
 */
export function computeTrendMetrics(episodes, medications, startMs, endMs) {
  const filteredEps = episodes.filter(
    (ep) => ep.timestamp >= startMs && ep.timestamp <= endMs
  );
  const filteredMeds = (medications || []).filter(
    (m) => m.timestamp >= startMs && m.timestamp <= endMs
  );

  const dayKeys = buildDayKeys(startMs, endMs);
  const dayCounts = Object.fromEntries(dayKeys.map((k) => [k, 0]));
  const dayIntensitySum = {};
  const dayIntensityCount = {};
  const dayMedLabels = {};

  // Heat map 7 weekdays (0=Sun..6=Sat) x 24 hours
  const heatmap = Array.from({ length: 7 }, () => Array(24).fill(0));
  const triggerCounts = {};
  const interventionStats = {};

  let ratedSum = 0;
  let ratedCount = 0;

  filteredEps.forEach((ep) => {
    const dk = toDayKey(ep.timestamp);
    if (dk in dayCounts) {
      dayCounts[dk] += 1;
    }

    if (typeof ep.intensity === 'number' && ep.intensity >= 1 && ep.intensity <= 5) {
      ratedSum += ep.intensity;
      ratedCount += 1;
      dayIntensitySum[dk] = (dayIntensitySum[dk] || 0) + ep.intensity;
      dayIntensityCount[dk] = (dayIntensityCount[dk] || 0) + 1;
    }

    const dt = new Date(ep.timestamp);
    heatmap[dt.getDay()][dt.getHours()] += 1;

    (ep.triggers || []).forEach((t) => {
      const label =
        t.trim().toLowerCase() === 'other' && ep.otherTrigger
          ? `Other: ${ep.otherTrigger}`
          : t;
      triggerCounts[label] = (triggerCounts[label] || 0) + 1;
    });

    const durationMins =
      ep.duration && ep.duration in DURATION_MIDPOINT_MINUTES
        ? DURATION_MIDPOINT_MINUTES[ep.duration]
        : null;
    const isShort = ep.duration ? SHORT_DURATION_LABELS.has(ep.duration) : false;

    (ep.interventions || []).forEach((iv) => {
      const label =
        iv.trim().toLowerCase() === 'other' && ep.otherIntervention
          ? `Other: ${ep.otherIntervention}`
          : iv;
      if (!interventionStats[label]) {
        interventionStats[label] = {
          label,
          totalCount: 0,
          durationCount: 0,
          durationSum: 0,
          shortCount: 0,
        };
      }
      const st = interventionStats[label];
      st.totalCount += 1;
      if (durationMins !== null) {
        st.durationCount += 1;
        st.durationSum += durationMins;
        if (isShort) st.shortCount += 1;
      }
    });
  });

  // Track medication timestamps by day & week for chart markers (Step 4 integration)
  const weekMedLabels = {};
  filteredMeds.forEach((med) => {
    const dk = toDayKey(med.timestamp);
    const wk = toWeekKey(med.timestamp);
    const shortLabel = `${med.name || 'Med'}${med.dose ? ` (${med.dose})` : ''}`;
    if (!dayMedLabels[dk]) dayMedLabels[dk] = [];
    dayMedLabels[dk].push(shortLabel);
    if (!weekMedLabels[wk]) weekMedLabels[wk] = [];
    weekMedLabels[wk].push(shortLabel);
  });

  // Weekly aggregation
  const weekKeys = [];
  const weekCounts = {};
  dayKeys.forEach((dk) => {
    const [y, m, d] = dk.split('-').map(Number);
    const wk = toWeekKey(new Date(y, m - 1, d).getTime());
    if (!(wk in weekCounts)) {
      weekKeys.push(wk);
      weekCounts[wk] = 0;
    }
    weekCounts[wk] += dayCounts[dk] || 0;
  });

  // Intensity series per day (null for unrated days so line bridges cleanly)
  const intensityDaily = dayKeys.map((dk) =>
    dayIntensityCount[dk]
      ? Number((dayIntensitySum[dk] / dayIntensityCount[dk]).toFixed(2))
      : null
  );

  // Top triggers sorted desc
  const topTriggers = Object.entries(triggerCounts)
    .map(([label, count]) => ({
      label,
      count,
      pct: filteredEps.length ? Math.round((count / filteredEps.length) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  // Interventions sorted by shortest average duration (when duration logged)
  const interventionRanking = Object.values(interventionStats)
    .filter((st) => st.durationCount > 0)
    .map((st) => ({
      ...st,
      avgMinutes: Number((st.durationSum / st.durationCount).toFixed(1)),
      shortPct: Math.round((st.shortCount / st.durationCount) * 100),
    }))
    .sort((a, b) => a.avgMinutes - b.avgMinutes || b.shortPct - a.shortPct);

  // Peak time-of-day cell
  let peakCell = null;
  for (let wd = 0; wd < 7; wd++) {
    for (let hr = 0; hr < 24; hr++) {
      const c = heatmap[wd][hr];
      if (c > 0 && (!peakCell || c > peakCell.count)) {
        peakCell = { weekday: wd, hour: hr, count: c };
      }
    }
  }

  return {
    totalEpisodes: filteredEps.length,
    dayCount: dayKeys.length,
    avgPerDay: dayKeys.length
      ? Number((filteredEps.length / dayKeys.length).toFixed(1))
      : 0,
    avgIntensity: ratedCount ? Number((ratedSum / ratedCount).toFixed(1)) : null,
    dayKeys,
    dayLabels: dayKeys.map(formatShortDay),
    dayCounts: dayKeys.map((k) => dayCounts[k]),
    weekKeys,
    weekLabels: weekKeys.map((wk) => `Wk ${formatShortDay(wk)}`),
    weekCounts: weekKeys.map((wk) => weekCounts[wk]),
    intensityDaily,
    dayMedCounts: dayKeys.map((k) => (dayMedLabels[k] ? dayMedLabels[k].length : 0)),
    dayMedLabels,
    weekMedCounts: weekKeys.map((k) => (weekMedLabels[k] ? weekMedLabels[k].length : 0)),
    weekMedLabels,
    heatmap,
    peakCell,
    topTriggers,
    interventionRanking,
    allInterventions: Object.values(interventionStats).sort(
      (a, b) => b.totalCount - a.totalCount
    ),
  };
}

/**
 * Custom Chart.js plugin to draw subtle vertical medication markers and labels.
 */
const medMarkerPlugin = {
  id: 'medMarkers',
  afterDatasetsDraw(chart, _args, options) {
    const markers = options?.medCounts || [];
    if (!markers.length) return;
    const xScale = chart.scales.x;
    const yScale = chart.scales.y;
    if (!xScale || !yScale) return;

    const ctx = chart.ctx;
    ctx.save();
    markers.forEach((count, idx) => {
      if (!count) return;
      const x = xScale.getPixelForValue(idx);
      ctx.strokeStyle = options.color || '#f2c94c';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(x, yScale.top);
      ctx.lineTo(x, yScale.bottom);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.fillStyle = options.color || '#f2c94c';
      ctx.beginPath();
      ctx.arc(x, yScale.top + 6, 4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  },
};

/**
 * Reads theme-aware chart colors from CSS custom properties.
 */
function getChartPalette(forcePrintLight = false) {
  if (forcePrintLight) {
    return {
      text: '#334155',
      textStrong: '#0f172a',
      grid: '#cbd5e1',
      accent: '#1d70b8',
      surface: '#ffffff',
      chipBg: '#f1f5f9',
      medMarker: '#ca8a04',
      intensityLine: '#d97706',
    };
  }
  const styles = getComputedStyle(document.documentElement);
  return {
    text: styles.getPropertyValue('--text-secondary').trim() || '#b4c2d0',
    textStrong: styles.getPropertyValue('--text-primary').trim() || '#f3f6f9',
    grid: styles.getPropertyValue('--border-subtle').trim() || '#2f4154',
    accent: styles.getPropertyValue('--accent').trim() || '#4ea8de',
    surface: styles.getPropertyValue('--bg-surface').trim() || '#17202a',
    chipBg: styles.getPropertyValue('--bg-chip').trim() || '#22303f',
    medMarker: '#f2c94c',
    intensityLine: '#f2994a',
  };
}

/**
 * Renders the Episodes Per Day / Per Week Bar Chart using local Chart.js.
 */
export function renderEpisodesBarChart(
  canvas,
  existingChart,
  metrics,
  granularity,
  forcePrintLight = false
) {
  if (existingChart) {
    existingChart.destroy();
  }
  const ChartLib = window.Chart;
  if (!ChartLib || !canvas) return null;

  const palette = getChartPalette(forcePrintLight);
  const isWeekly = granularity === 'week';
  const labels = isWeekly ? metrics.weekLabels : metrics.dayLabels;
  const data = isWeekly ? metrics.weekCounts : metrics.dayCounts;
  const medCounts = isWeekly ? metrics.weekMedCounts : metrics.dayMedCounts;
  const medLabelsMap = isWeekly ? metrics.weekMedLabels : metrics.dayMedLabels;
  const keys = isWeekly ? metrics.weekKeys : metrics.dayKeys;

  return new ChartLib(canvas.getContext('2d'), {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: isWeekly ? 'Episodes per week' : 'Episodes per day',
          data,
          backgroundColor: palette.accent,
          borderRadius: 6,
          maxBarThickness: 28,
        },
      ],
    },
    options: {
      responsive: !forcePrintLight,
      maintainAspectRatio: false,
      animation: false,
      devicePixelRatio: forcePrintLight ? 2 : undefined,
      layout: { padding: { top: 10 } },
      plugins: {
        legend: { display: false },
        medMarkers: {
          medCounts,
          color: palette.medMarker,
        },
        tooltip: {
          callbacks: {
            afterBody(items) {
              const idx = items[0]?.dataIndex;
              if (idx == null) return '';
              const meds = medLabelsMap[keys[idx]];
              return meds && meds.length ? `Meds: ${meds.join(', ')}` : '';
            },
          },
        },
      },
      scales: {
        x: {
          ticks: { color: palette.text, maxRotation: 45, autoSkip: true, maxTicksLimit: 8 },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          suggestedMax: 3,
          ticks: { color: palette.text, precision: 0 },
          grid: { color: palette.grid },
        },
      },
    },
    plugins: [medMarkerPlugin],
  });
}

/**
 * Renders the Average Intensity Over Time Line Chart using local Chart.js.
 */
export function renderIntensityLineChart(
  canvas,
  existingChart,
  metrics,
  forcePrintLight = false
) {
  if (existingChart) {
    existingChart.destroy();
  }
  const ChartLib = window.Chart;
  if (!ChartLib || !canvas) return null;

  const palette = getChartPalette(forcePrintLight);

  return new ChartLib(canvas.getContext('2d'), {
    type: 'line',
    data: {
      labels: metrics.dayLabels,
      datasets: [
        {
          label: 'Average Intensity (1–5)',
          data: metrics.intensityDaily,
          borderColor: palette.intensityLine,
          backgroundColor: 'rgba(242, 153, 74, 0.2)',
          pointBackgroundColor: palette.intensityLine,
          pointRadius: 4,
          pointHoverRadius: 6,
          borderWidth: 2.5,
          tension: 0.25,
          spanGaps: true,
        },
      ],
    },
    options: {
      responsive: !forcePrintLight,
      maintainAspectRatio: false,
      animation: false,
      devicePixelRatio: forcePrintLight ? 2 : undefined,
      layout: { padding: { top: 10 } },
      plugins: {
        legend: { display: false },
        medMarkers: {
          medCounts: metrics.dayMedCounts,
          color: palette.medMarker,
        },
        tooltip: {
          callbacks: {
            afterBody(items) {
              const idx = items[0]?.dataIndex;
              if (idx == null) return '';
              const meds = metrics.dayMedLabels[metrics.dayKeys[idx]];
              return meds && meds.length ? `Meds: ${meds.join(', ')}` : '';
            },
          },
        },
      },
      scales: {
        x: {
          ticks: { color: palette.text, maxRotation: 45, autoSkip: true, maxTicksLimit: 8 },
          grid: { display: false },
        },
        y: {
          min: 1,
          max: 5,
          ticks: { color: palette.text, stepSize: 1 },
          grid: { color: palette.grid },
        },
      },
    },
    plugins: [medMarkerPlugin],
  });
}

/**
 * Renders the 7 weekdays x 24 hours Heat Map on a crisp high-DPI Canvas.
 */
export function renderTimeHeatmapCanvas(canvas, heatmap, forcePrintLight = false) {
  if (!canvas) return;
  const palette = getChartPalette(forcePrintLight);

  const cssWidth = forcePrintLight
    ? 600
    : Math.max(canvas.parentElement?.clientWidth || 340, 280);
  const cssHeight = 230;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = cssWidth * dpr;
  canvas.height = cssHeight * dpr;
  canvas.style.width = `${cssWidth}px`;
  canvas.style.height = `${cssHeight}px`;

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssWidth, cssHeight);

  const leftPad = 36;
  const topPad = 10;
  const rightPad = 8;
  const bottomPad = 26;
  const gridW = cssWidth - leftPad - rightPad;
  const gridH = cssHeight - topPad - bottomPad;
  const cellW = gridW / 24;
  const cellH = gridH / 7;

  let maxVal = 0;
  for (let wd = 0; wd < 7; wd++) {
    for (let hr = 0; hr < 24; hr++) {
      if (heatmap[wd][hr] > maxVal) maxVal = heatmap[wd][hr];
    }
  }

  ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textBaseline = 'middle';

  for (let wd = 0; wd < 7; wd++) {
    // Weekday label
    ctx.fillStyle = palette.text;
    ctx.textAlign = 'right';
    ctx.fillText(WEEKDAY_NAMES[wd], leftPad - 6, topPad + wd * cellH + cellH / 2);

    for (let hr = 0; hr < 24; hr++) {
      const count = heatmap[wd][hr];
      const x = leftPad + hr * cellW;
      const y = topPad + wd * cellH;

      if (count === 0 || maxVal === 0) {
        ctx.fillStyle = palette.chipBg;
      } else {
        const ratio = count / maxVal;
        const alpha = 0.28 + ratio * 0.72;
        ctx.fillStyle = `rgba(78, 168, 222, ${alpha.toFixed(2)})`;
      }

      const gap = 1.5;
      ctx.fillRect(x + gap / 2, y + gap / 2, Math.max(cellW - gap, 2), Math.max(cellH - gap, 2));

      if (count > 0 && cellW >= 12) {
        ctx.fillStyle = palette.textStrong;
        ctx.textAlign = 'center';
        ctx.font = 'bold 9px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(String(count), x + cellW / 2, y + cellH / 2);
        ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      }
    }
  }

  // Hour axis labels every 4 hours
  ctx.fillStyle = palette.text;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  [0, 4, 8, 12, 16, 20, 23].forEach((hr) => {
    const label =
      hr === 0 ? '12a' : hr === 12 ? '12p' : hr < 12 ? `${hr}a` : `${hr - 12}p`;
    ctx.fillText(label, leftPad + hr * cellW + cellW / 2, topPad + gridH + 6);
  });
}

/**
 * Formats a weekday + hour peak summary string.
 */
export function formatPeakCell(peakCell) {
  if (!peakCell) return 'No episodes in selected range.';
  const hr = peakCell.hour;
  const hrLabel =
    hr === 0 ? '12 AM' : hr === 12 ? '12 PM' : hr < 12 ? `${hr} AM` : `${hr - 12} PM`;
  const unit = peakCell.count === 1 ? 'episode' : 'episodes';
  return `Peak window: ${WEEKDAY_NAMES[peakCell.weekday]} around ${hrLabel} (${peakCell.count} ${unit})`;
}
