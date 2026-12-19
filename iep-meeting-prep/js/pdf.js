/**
 * One-Page IEP Meeting Summary PDF Generator (Step 5)
 * Generates a strict single-page printable Letter PDF locally via jsPDF.
 * Includes student initials only, date range, each goal with average rating,
 * trend, and 2-3 example observations, open questions, and the IEP disclaimer footer.
 */

import { IEP_DISCLAIMER } from './defaults.js';
import { formatDateStr, groupObservationsByGoal } from './summary.js';

/**
 * Builds a single-page PDF Blob and returns { blob, pageCount }.
 */
export function buildOnePageSummaryPdf({
  initialsLabel,
  dateRangeLabel,
  goals,
  observations,
  questions,
}) {
  const jsPDF = window.jspdf?.jsPDF;
  if (!jsPDF) {
    throw new Error('Offline PDF library is not loaded.');
  }

  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  const pageW = doc.internal.pageSize.getWidth(); // 612 pt
  const pageH = doc.internal.pageSize.getHeight(); // 792 pt
  const margin = 36;
  const contentW = pageW - margin * 2;
  const footerTopY = pageH - 48;
  let y = margin;

  // Header Banner
  doc.setFillColor(24, 52, 70);
  doc.rect(margin, y, contentW, 48, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('IEP Meeting Prep — One-Page Summary', margin + 12, y + 20);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const generatedStr = new Date().toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  doc.text(
    `Student Initials: ${initialsLabel}   |   Date Range: ${dateRangeLabel}   |   Prepared: ${generatedStr}`,
    margin + 12,
    y + 37
  );
  y += 60;

  const groups = groupObservationsByGoal(goals, observations);
  const activeGroups = groups.filter((g) => g.observations.length > 0);
  const displayGroups = activeGroups.length > 0 ? activeGroups : groups;

  // Estimate vertical budget for goals vs open questions so everything fits on 1 page
  const openQuestions = questions.filter((q) => !q.answered);
  const answeredQuestions = questions.filter((q) => q.answered);
  const orderedQuestions = [...openQuestions, ...answeredQuestions];
  const reservedForQuestions = Math.min(145, Math.max(54, 30 + orderedQuestions.length * 16));
  const goalsMaxY = footerTopY - reservedForQuestions - 10;

  const maxExamplesPerGoal = displayGroups.length <= 3 ? 3 : 2;

  // Section Title: Observations by Goal
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Goals & Example Observations', margin, y);
  y += 10;

  if (displayGroups.length === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    doc.text('No goals or observations match the selected filters.', margin, y + 8);
    y += 24;
  } else {
    displayGroups.forEach((group, idx) => {
      if (y + 36 > goalsMaxY) return; // keep strict single-page fit

      // Goal Summary Bar
      doc.setFillColor(241, 245, 249);
      doc.setDrawColor(203, 213, 225);
      doc.rect(margin, y, contentW, 20, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.8);
      doc.setTextColor(15, 23, 42);
      const goalTitle = `${idx + 1}. ${group.goal.label}`;
      doc.text(goalTitle, margin + 6, y + 13.5);

      const avgTxt = group.avgRating !== null ? `Avg ${group.avgRating}/5` : 'Avg N/A';
      const statsTxt = `${avgTxt}  |  Trend: ${group.trend}  |  ${group.observations.length} notes (${group.dateRangeLabel})`;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(51, 65, 85);
      doc.text(statsTxt, pageW - margin - 6, y + 13.5, { align: 'right' });
      y += 24;

      const examples = group.observations.slice(0, maxExamplesPerGoal);
      if (examples.length === 0) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(8.5);
        doc.setTextColor(100, 116, 139);
        doc.text('No observations in range.', margin + 8, y + 8);
        y += 16;
      } else {
        examples.forEach((obs) => {
          if (y + 18 > goalsMaxY) return;
          const settingTxt =
            obs.setting === 'Other' && obs.otherSetting ? obs.otherSetting : obs.setting;
          const noteSuffix = obs.notes ? ` — "${obs.notes}"` : '';
          const bullet = `• [${formatDateStr(obs.date)}, ${obs.initials}, ${settingTxt}, ${obs.rating}/5] ${obs.behavior}${noteSuffix}`;
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(8.6);
          doc.setTextColor(30, 41, 59);
          const lines = doc.splitTextToSize(bullet, contentW - 14).slice(0, 2);
          if (y + lines.length * 10.5 <= goalsMaxY) {
            doc.text(lines, margin + 8, y + 8);
            y += lines.length * 10.5 + 3;
          }
        });
      }
      y += 5;
    });
  }

  // Open Questions Section
  y = Math.max(y + 4, Math.min(y + 8, footerTopY - reservedForQuestions));
  if (y + 28 <= footerTopY) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('Open Questions for the IEP Team', margin, y);
    y += 12;

    if (orderedQuestions.length === 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(71, 85, 105);
      doc.text('No questions added.', margin + 6, y + 6);
    } else {
      const goalMap = new Map(goals.map((g) => [g.id, g.label]));
      orderedQuestions.forEach((q) => {
        if (y + 13 > footerTopY - 4) return;
        const statusMark = q.answered ? '[Answered] ' : '[ ] ';
        const goalSuffix = q.goalId && goalMap.has(q.goalId) ? ` (${goalMap.get(q.goalId)})` : '';
        const lineText = `${statusMark}${q.text}${goalSuffix}`;
        doc.setFont('helvetica', q.answered ? 'italic' : 'normal');
        doc.setFontSize(8.8);
        doc.setTextColor(q.answered ? 100 : 15, q.answered ? 116 : 23, q.answered ? 139 : 42);
        const lines = doc.splitTextToSize(lineText, contentW - 12).slice(0, 2);
        if (y + lines.length * 10.5 <= footerTopY - 2) {
          doc.text(lines, margin + 6, y + 6);
          y += lines.length * 10.5 + 3;
        }
      });
    }
  }

  // IEP-Team Disclaimer Footer (always on the single page)
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, footerTopY, pageW - margin, footerTopY);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  const footerLines = doc.splitTextToSize(IEP_DISCLAIMER, contentW);
  doc.text(footerLines, margin, footerTopY + 12);

  return {
    blob: doc.output('blob'),
    pageCount: doc.getNumberOfPages(),
  };
}

/**
 * Shares the generated 1-page PDF via Web Share API when supported, or downloads it.
 */
export async function shareOrDownloadSummaryPdf(blob, filename) {
  const file = new File([blob], filename, { type: 'application/pdf' });

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.canShare === 'function' &&
    typeof navigator.share === 'function'
  ) {
    try {
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'IEP Meeting One-Page Summary',
          files: [file],
        });
        return 'shared';
      }
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return 'cancelled';
      }
    }
  }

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
