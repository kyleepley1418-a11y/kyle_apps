/**
 * Shared Grouping, Filtering & Trend Computation (Steps 3 & 5)
 * Used by both the "By Goal" UI view and the One-Page PDF generator.
 */

/**
 * Formats a YYYY-MM-DD date string to a compact readable date (e.g. "Dec 16, 2026").
 */
export function formatDateStr(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  if ([y, m, d].some((n) => Number.isNaN(n))) return dateStr;
  return new Date(y, m - 1, d).toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Computes inclusive YYYY-MM-DD date bounds for filter presets ('all'|'7d'|'30d'|'90d'|'custom').
 */
export function resolveDateStrBounds(range, customFrom, customTo) {
  if (range === 'all') {
    return { fromStr: '', toStr: '' };
  }
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const toYmd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  if (range === '7d' || range === '30d' || range === '90d') {
    const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1));
    return { fromStr: toYmd(start), toStr: toYmd(now) };
  }

  return {
    fromStr: customFrom || '',
    toStr: customTo || '',
  };
}

/**
 * Filters observations by date bounds and optional student initials.
 */
export function filterObservations(observations, { range, from, to, initials }) {
  const { fromStr, toStr } = resolveDateStrBounds(range, from, to);
  const targetInit = (initials || '').trim().toUpperCase();

  return observations.filter((obs) => {
    if (fromStr && (obs.date || '') < fromStr) return false;
    if (toStr && (obs.date || '') > toStr) return false;
    if (targetInit && targetInit !== 'ALL' && (obs.initials || '').toUpperCase() !== targetInit) {
      return false;
    }
    return true;
  });
}

/**
 * Computes trend ('Up' | 'Down' | 'Flat') chronologically across observations for one goal.
 */
export function computeGoalTrend(obsList) {
  const rated = obsList
    .filter((o) => typeof o.rating === 'number' && o.rating >= 1 && o.rating <= 5)
    .slice()
    .sort((a, b) => {
      if (a.date !== b.date) return (a.date || '').localeCompare(b.date || '');
      return (a.timestamp || 0) - (b.timestamp || 0);
    });

  if (rated.length < 2) {
    return 'Flat';
  }

  const mid = Math.floor(rated.length / 2);
  const firstHalf = rated.slice(0, mid);
  const secondHalf = rated.slice(mid);

  const avg = (arr) => arr.reduce((sum, x) => sum + x.rating, 0) / arr.length;
  const diff = avg(secondHalf) - avg(firstHalf);

  if (diff >= 0.25) return 'Up';
  if (diff <= -0.25) return 'Down';
  return 'Flat';
}

/**
 * Groups filtered observations by IEP goal in goal display order.
 * Includes unmapped observations under "Other / Unassigned" if any exist.
 */
export function groupObservationsByGoal(goals, filteredObservations) {
  const groups = goals.map((goal) => {
    const items = filteredObservations.filter((o) => o.goalId === goal.id);
    const rated = items.filter((o) => typeof o.rating === 'number');
    const avgRating = rated.length
      ? Number((rated.reduce((s, o) => s + o.rating, 0) / rated.length).toFixed(1))
      : null;
    const trend = computeGoalTrend(items);

    const dates = items.map((o) => o.date).filter(Boolean).sort();
    const dateRangeLabel =
      dates.length === 0
        ? 'No dates'
        : dates[0] === dates[dates.length - 1]
          ? formatDateStr(dates[0])
          : `${formatDateStr(dates[0])} – ${formatDateStr(dates[dates.length - 1])}`;

    return {
      goal,
      observations: items,
      avgRating,
      trend,
      dateRangeLabel,
    };
  });

  // Catch any orphaned observations whose goal was deleted
  const goalIds = new Set(goals.map((g) => g.id));
  const unassigned = filteredObservations.filter((o) => !goalIds.has(o.goalId));
  if (unassigned.length > 0) {
    const rated = unassigned.filter((o) => typeof o.rating === 'number');
    const dates = unassigned.map((o) => o.date).filter(Boolean).sort();
    groups.push({
      goal: { id: '__unassigned__', label: 'Unassigned Goal', fullText: '' },
      observations: unassigned,
      avgRating: rated.length
        ? Number((rated.reduce((s, o) => s + o.rating, 0) / rated.length).toFixed(1))
        : null,
      trend: computeGoalTrend(unassigned),
      dateRangeLabel:
        dates.length === 0
          ? 'No dates'
          : dates[0] === dates[dates.length - 1]
            ? formatDateStr(dates[0])
            : `${formatDateStr(dates[0])} – ${formatDateStr(dates[dates.length - 1])}`,
    });
  }

  return groups;
}
