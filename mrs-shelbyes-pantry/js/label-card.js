/* Printable Rustic QR Label / Meal Card Canvas Renderer */
/* Draws sharp 900x560 print-ready cards using local ShelbyeQR encoder */
(function (global) {
  'use strict';

  const BASE_SHARE_URL = 'https://kyleepley1418-a11y.github.io/kyle_apps/mrs-shelbyes-pantry/';

  function buildPermanentUrl(type, id) {
    const param = type === 'meal' ? 'meal' : 'item';
    return `${BASE_SHARE_URL}?${param}=${encodeURIComponent(id)}`;
  }

  function wrapText(ctx, text, maxWidth, maxLines) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const lines = [];
    let current = words[0];

    for (let i = 1; i < words.length; i++) {
      const test = `${current} ${words[i]}`;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        lines.push(current);
        current = words[i];
        if (lines.length === maxLines - 1) break;
      }
    }
    lines.push(current);
    if (lines.length > maxLines) lines.length = maxLines;
    return lines;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      if (!src) return resolve(null);
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function renderLabelCard(canvas, data) {
    const W = 900;
    const H = 560;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const type = data.type === 'meal' ? 'meal' : 'item';
    const id = data.id || 'MSP-0001';
    const name = data.name || (type === 'meal' ? 'Homemade Meal' : 'Pantry Item');
    const description = data.description || '';
    const size = data.size || '';
    const category = data.category || (type === 'meal' ? 'Meals' : 'Pantry');
    const qrUrl = buildPermanentUrl(type, id);

    // Outer parchment background
    ctx.fillStyle = '#F6F1E7';
    ctx.fillRect(0, 0, W, H);

    // Soft oatmeal card body
    drawRoundedRect(ctx, 20, 20, W - 40, H - 40, 26);
    ctx.fillStyle = '#FBF8F2';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = type === 'meal' ? '#B5893D' : '#5A7254';
    ctx.stroke();

    // Inner rustic double-border
    drawRoundedRect(ctx, 34, 34, W - 68, H - 68, 18);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#DDD0BC';
    ctx.stroke();

    // Top banner stamp
    ctx.fillStyle = type === 'meal' ? '#B5893D' : '#5A7254';
    drawRoundedRect(ctx, 58, 56, 300, 38, 19);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 17px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(type === 'meal' ? '★ MEAL CARD • MRS. SHELBYE' : "MRS. SHELBYE'S PANTRY", 78, 76);

    // Category pill
    ctx.font = 'bold 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    const catText = category.toUpperCase();
    const catW = Math.max(96, ctx.measureText(catText).width + 28);
    drawRoundedRect(ctx, 370, 56, catW, 38, 19);
    ctx.fillStyle = '#EFE8D9';
    ctx.fill();
    ctx.strokeStyle = '#DDD0BC';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#6E5847';
    ctx.fillText(catText, 384, 76);

    // Optional photo thumbnail on the left
    const img = await loadImage(data.photoDataUrl || data.thumbDataUrl || '');
    let textX = 58;
    let textMaxW = 470;
    if (img) {
      const tx = 58;
      const ty = 122;
      const tw = 160;
      const th = 160;
      ctx.save();
      drawRoundedRect(ctx, tx, ty, tw, th, 16);
      ctx.clip();
      const scale = Math.max(tw / img.width, th / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, tx + (tw - dw) / 2, ty + (th - dh) / 2, dw, dh);
      ctx.restore();
      drawRoundedRect(ctx, tx, ty, tw, th, 16);
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#DDD0BC';
      ctx.stroke();

      textX = 238;
      textMaxW = 300;
    }

    // Item / Meal Name (farmhouse serif)
    ctx.fillStyle = '#3B2A1E';
    ctx.font = 'bold 38px Georgia, "Palatino Linotype", serif';
    ctx.textBaseline = 'top';
    const nameLines = wrapText(ctx, name, textMaxW, 3);
    let cursorY = img ? 124 : 136;
    nameLines.forEach((line) => {
      ctx.fillText(line, textX, cursorY);
      cursorY += 44;
    });

    // Size / Servings line
    if (size) {
      cursorY += 6;
      ctx.fillStyle = type === 'meal' ? '#8F6A29' : '#465B41';
      ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(size, textX, cursorY);
      cursorY += 34;
    }

    // Description
    if (description) {
      const descX = img && cursorY > 290 ? 58 : textX;
      const descW = img && cursorY > 290 ? 480 : textMaxW;
      ctx.fillStyle = '#6E5847';
      ctx.font = '21px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      const descLines = wrapText(ctx, description, descW, 3);
      descLines.forEach((line) => {
        ctx.fillText(line, descX, cursorY);
        cursorY += 28;
      });
    }

    // Bottom dashed rule & permanent ID block
    ctx.save();
    ctx.setLineDash([7, 6]);
    ctx.strokeStyle = '#C5B398';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(58, 434);
    ctx.lineTo(525, 434);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#6E5847';
    ctx.font = 'bold 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('PERMANENT ID', 58, 456);

    ctx.fillStyle = '#3B2A1E';
    ctx.font = 'bold 34px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(id, 58, 476);

    ctx.fillStyle = '#6E5847';
    ctx.font = '15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('Scan to view & update pantry', 290, 488);

    // High-contrast QR container on right
    const qrBoxX = 562;
    const qrBoxY = 104;
    const qrBoxSize = 286;
    drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 18);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#3B2A1E';
    ctx.stroke();

    const qrCanvas = document.createElement('canvas');
    global.ShelbyeQR.drawToCanvas(qrCanvas, qrUrl, {
      size: 256,
      quietZone: 2,
      foreground: '#1F150E',
      background: '#FFFFFF'
    });
    ctx.drawImage(qrCanvas, qrBoxX + 15, qrBoxY + 15, 256, 256);

    // Caption under QR
    ctx.fillStyle = '#6E5847';
    ctx.font = 'bold 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PERMANENT • SCAN ANYTIME', qrBoxX + qrBoxSize / 2, 408);
    ctx.textAlign = 'left';

    return qrUrl;
  }

  function canvasToBlob(canvas) {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/png');
    });
  }

  async function shareOrDownloadPng(canvas, filename) {
    const blob = await canvasToBlob(canvas);
    if (!blob) throw new Error('Could not export PNG from canvas.');
    const file = new File([blob], filename, { type: 'image/png' });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: filename.replace(/\.png$/i, ''),
          text: "Mrs. Shelbye's Pantry QR Label"
        });
        return 'shared';
      } catch (err) {
        if (err && err.name === 'AbortError') return 'cancelled';
      }
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return 'downloaded';
  }

  async function shareOrDownloadTextFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const file = new File([blob], filename, { type: mimeType });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: filename
        });
        return 'shared';
      } catch (err) {
        if (err && err.name === 'AbortError') return 'cancelled';
      }
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return 'downloaded';
  }

  global.ShelbyeLabelCard = {
    BASE_SHARE_URL,
    buildPermanentUrl,
    renderLabelCard,
    shareOrDownloadPng,
    shareOrDownloadTextFile
  };
})(window);
