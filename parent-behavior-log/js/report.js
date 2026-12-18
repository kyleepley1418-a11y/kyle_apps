/**
 * On-Device Pediatrician PDF Report Generator (Step 5)
 * Uses local jsPDF + Chart.js (100% offline, zero external network calls).
 * Shows the child by first initial only and puts the medical disclaimer
 * in the footer of every page.
 */

import { MEDICAL_DISCLAIMER } from './defaults.js';
import {
  computeTrendMetrics,
  renderEpisodesBarChart,
  renderIntensityLineChart,
  renderTimeHeatmapCanvas,
  formatPeakCell,
} from './trends.js';

/**
 * Formats a timestamp in ms as short date + time for PDF tables.
 */
function fmtDateTime(ms) {
  const d = new Date(ms);
  return `${d.toLocaleDateString([], { month: 'short', day: 'numeric' })} ${d.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  })}`;
}

/**
 * Renders an offscreen white-background chart canvas to a crisp PNG data URL.
 */
function renderOffscreenChartImage(width, height, drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);

  const chart = drawFn(canvas);
  // Composite white background behind Chart.js drawing
  const out = document.createElement('canvas');
  out.width = canvas.width;
  out.height = canvas.height;
  const outCtx = out.getContext('2d');
  outCtx.fillStyle = '#ffffff';
  outCtx.fillRect(0, 0, out.width, out.height);
  outCtx.drawImage(canvas, 0, 0);

  if (chart && typeof chart.destroy === 'function') {
    chart.destroy();
  }
  return out.toDataURL('image/jpeg', 0.9);
}

/**
 * Generates a multi-page Letter PDF Blob for the pediatrician visit.
 */
export function buildPediatricianPdfBlob({
  childInitial,
  questions,
  startMs,
  endMs,
  episodes,
  medications,
  sideEffects,
}) {
  const jsPDF = window.jspdf?.jsPDF;
  if (!jsPDF) {
    throw new Error('Offline PDF library is not loaded.');
  }

  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 42;
  const contentW = pageW - margin * 2;
  const footerReserved = 48;
  let y = margin;

  const sanitizedInitial = (childInitial || '').trim().slice(0, 1).toUpperCase();
  const childLabel = sanitizedInitial ? `${sanitizedInitial}.` : 'Not specified';

  const fmtDate = (ms) =>
    new Date(ms).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });

  const filteredMeds = medications.filter(
    (m) => m.timestamp >= startMs && m.timestamp <= endMs
  );
  const filteredSideEffects = sideEffects.filter(
    (se) => se.timestamp >= startMs && se.timestamp <= endMs
  );
  const metrics = computeTrendMetrics(episodes, filteredMeds, startMs, endMs);

  const ensureSpace = (neededPt) => {
    if (y + neededPt > pageH - footerReserved) {
      doc.addPage();
      y = margin;
    }
  };

  // --- Title Header ---
  doc.setFillColor(23, 32, 42);
  doc.rect(margin, y, contentW, 56, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text('Parent Behavior Log — Pediatrician Summary', margin + 14, y + 23);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(
    `Child Initial: ${childLabel}   |   Range: ${fmtDate(startMs)} – ${fmtDate(endMs)}   |   Generated: ${fmtDate(Date.now())}`,
    margin + 14,
    y + 42
  );
  y += 70;

  // --- Summary Counts ---
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('Summary Counts', margin, y);
  y += 10;

  const kpis = [
    { label: 'Total Episodes', value: String(metrics.totalEpisodes) },
    { label: 'Avg / Day', value: String(metrics.avgPerDay) },
    {
      label: 'Avg Intensity',
      value: metrics.avgIntensity !== null ? `${metrics.avgIntensity} / 5` : 'N/A',
    },
    { label: 'Med Logs', value: String(filteredMeds.length) },
    { label: 'Side Effects', value: String(filteredSideEffects.length) },
  ];
  const boxW = contentW / kpis.length;
  kpis.forEach((k, idx) => {
    const bx = margin + idx * boxW;
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.rect(bx, y, boxW - 4, 42, 'FD');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(k.label, bx + 8, y + 14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(15, 23, 42);
    doc.text(k.value, bx + 8, y + 32);
  });
  y += 58;

  // --- Questions for the Doctor ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('Questions for the Doctor', margin, y);
  y += 8;

  const qText = (questions || '').trim();
  const qLines = qText
    ? doc.splitTextToSize(qText, contentW - 20)
    : ['(No questions entered before export — space for notes during visit)', '', ''];
  const qBoxH = Math.max(46, qLines.length * 14 + 18);
  ensureSpace(qBoxH + 10);
  doc.setDrawColor(148, 163, 184);
  doc.setFillColor(255, 251, 235);
  doc.rect(margin, y, contentW, qBoxH, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  doc.text(qLines, margin + 10, y + 18);
  y += qBoxH + 18;

  // --- Charts ---
  const granularity = metrics.dayCount > 35 ? 'week' : 'day';
  const barImg = renderOffscreenChartImage(760, 260, (canvas) =>
    renderEpisodesBarChart(canvas, null, metrics, granularity, true)
  );
  const lineImg = renderOffscreenChartImage(760, 240, (canvas) =>
    renderIntensityLineChart(canvas, null, metrics, true)
  );
  const heatImg = renderOffscreenChartImage(600, 230, (canvas) => {
    renderTimeHeatmapCanvas(canvas, metrics.heatmap, true);
    return null;
  });

  ensureSpace(190);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text(
    `Episodes Over Time (${granularity === 'week' ? 'Weekly' : 'Daily'})` +
      (filteredMeds.length ? ' — yellow dashed lines mark med doses' : ''),
    margin,
    y
  );
  y += 8;
  doc.addImage(barImg, 'JPEG', margin, y, contentW, 165);
  y += 178;

  ensureSpace(180);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('Average Intensity Over Time (1–5)', margin, y);
  y += 8;
  doc.addImage(lineImg, 'JPEG', margin, y, contentW, 155);
  y += 168;

  ensureSpace(205);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('Time-of-Day Heat Map (Hour by Weekday)', margin, y);
  y += 13;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(formatPeakCell(metrics.peakCell), margin, y);
  y += 6;
  doc.addImage(heatImg, 'JPEG', margin, y, contentW, 175);
  y += 192;

  // --- Top Triggers & Interventions ---
  ensureSpace(110);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('Top Triggers & Interventions', margin, y);
  y += 14;

  const colW = (contentW - 16) / 2;
  const trigStartY = y;

  // Left: Top Triggers
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Top Triggers', margin, y);
  let ty = y + 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  if (metrics.topTriggers.length === 0) {
    doc.text('None logged in range.', margin, ty);
    ty += 14;
  } else {
    metrics.topTriggers.slice(0, 8).forEach((t) => {
      const line = doc.splitTextToSize(`• ${t.label}: ${t.count} (${t.pct}%)`, colW);
      doc.text(line, margin, ty);
      ty += line.length * 13;
    });
  }

  // Right: Interventions
  const rightX = margin + colW + 16;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Interventions (Shortest Avg Duration First)', rightX, trigStartY);
  let iy = trigStartY + 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const ivList =
    metrics.interventionRanking.length > 0
      ? metrics.interventionRanking.slice(0, 8).map(
          (iv) =>
            `• ${iv.label}: ~${iv.avgMinutes}m avg (${iv.shortPct}% ≤5m, n=${iv.durationCount})`
        )
      : metrics.allInterventions.slice(0, 8).map((iv) => `• ${iv.label}: ${iv.totalCount} uses`);

  if (ivList.length === 0) {
    doc.text('None logged in range.', rightX, iy);
    iy += 14;
  } else {
    ivList.forEach((txt) => {
      const line = doc.splitTextToSize(txt, colW);
      doc.text(line, rightX, iy);
      iy += line.length * 13;
    });
  }
  y = Math.max(ty, iy) + 16;

  // --- Medication & Side-Effect Table ---
  const drawTableSection = (title, headers, rows) => {
    ensureSpace(64);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text(title, margin, y);
    y += 10;

    if (rows.length === 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(71, 85, 105);
      doc.text('No entries in selected date range.', margin, y + 10);
      y += 26;
      return;
    }

    const colWidths = headers.map((h) => h.width);
    const drawHeaderRow = () => {
      doc.setFillColor(226, 232, 240);
      doc.setDrawColor(148, 163, 184);
      doc.rect(margin, y, contentW, 20, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42);
      let cx = margin + 6;
      headers.forEach((h) => {
        doc.text(h.label, cx, y + 13);
        cx += h.width;
      });
      y += 20;
    };

    drawHeaderRow();

    rows.forEach((cells) => {
      const wrapped = cells.map((val, idx) =>
        doc.splitTextToSize(String(val || '—'), colWidths[idx] - 10)
      );
      const maxLines = Math.max(...wrapped.map((w) => w.length));
      const rowH = Math.max(20, maxLines * 12 + 8);
      if (y + rowH > pageH - footerReserved) {
        doc.addPage();
        y = margin;
        drawHeaderRow();
      }
      doc.setDrawColor(203, 213, 225);
      doc.rect(margin, y, contentW, rowH, 'S');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(30, 41, 59);
      let cx = margin + 6;
      wrapped.forEach((lines, idx) => {
        doc.text(lines, cx, y + 13);
        cx += colWidths[idx];
      });
      y += rowH;
    });
    y += 16;
  };

  drawTableSection(
    'Medication Log (Parent-Entered)',
    [
      { label: 'Date & Time', width: 115 },
      { label: 'Medication & Dose', width: 155 },
      { label: 'Prescriber Notes', width: contentW - 270 },
    ],
    filteredMeds.map((m) => [
      fmtDateTime(m.timestamp),
      m.dose ? `${m.name} (${m.dose})` : m.name,
      m.prescriberNotes || '—',
    ])
  );

  drawTableSection(
    'Side-Effect Log',
    [
      { label: 'Date & Time', width: 115 },
      { label: 'Side Effect', width: 135 },
      { label: 'Severity', width: 65 },
      { label: 'Notes', width: contentW - 315 },
    ],
    filteredSideEffects.map((se) => {
      const typeTxt = (se.types || [])
        .map((t) =>
          t.trim().toLowerCase() === 'other' && se.otherType ? `Other: ${se.otherType}` : t
        )
        .join(', ');
      return [
        fmtDateTime(se.timestamp),
        typeTxt || '—',
        se.severity ? `${se.severity} / 5` : '—',
        se.notes || '—',
      ];
    })
  );

  // --- Medical Disclaimer Footer on EVERY Page ---
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(203, 213, 225);
    doc.line(margin, pageH - 38, pageW - margin, pageH - 38);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    const footerLines = doc.splitTextToSize(MEDICAL_DISCLAIMER, contentW - 50);
    doc.text(footerLines, margin, pageH - 26);
    doc.setFont('helvetica', 'normal');
    doc.text(`Page ${p} of ${totalPages}`, pageW - margin, pageH - 22, { align: 'right' });
  }

  return doc.output('blob');
}

/**
 * Shares the generated PDF via Web Share API when supported, or downloads it locally.
 */
export async function shareOrDownloadPdf(blob, filename) {
  const file = new File([blob], filename, { type: 'application/pdf' });

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.canShare === 'function' &&
    typeof navigator.share === 'function'
  ) {
    try {
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'Pediatrician Behavior Summary',
          files: [file],
        });
        return 'shared';
      }
    } catch (err) {
      // If user dismissed share sheet, don't force duplicate download
      if (err && err.name === 'AbortError') {
        return 'cancelled';
      }
    }
  }

  // Fallback: direct local download
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  return 'downloaded';
}
