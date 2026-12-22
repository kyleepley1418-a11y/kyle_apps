/* Client-side photo compression + Google Gemini Vision helper */
/* Calls Gemini API directly from the user's device using their own API key */
(function (global) {
  'use strict';

  async function compressImageToJpeg(file, maxSide = 1200, quality = 0.82) {
    if (!file) throw new Error('No photo selected.');

    // Gracefully handle empty file.type on some iOS Safari uploads
    const name = String(file.name || '').toLowerCase();
    const type = String(file.type || '').toLowerCase();
    const likelyHeic = type.includes('heic') || type.includes('heif') || name.endsWith('.heic') || name.endsWith('.heif');

    let dataUrl;
    try {
      dataUrl = await readFileAsDataUrl(file);
    } catch {
      throw new Error('Could not read the selected photo file. Please try another image.');
    }

    const img = await loadImage(dataUrl).catch(() => {
      if (likelyHeic) {
        throw new Error(
          'This browser could not decode the HEIC photo. On iPhone, set Camera > Formats > Most Compatible, or pick a JPEG/PNG screenshot.'
        );
      }
      throw new Error(
        'Could not decode this image file. It may be an unsupported format (such as HEIC). Please try a JPEG or PNG photo.'
      );
    });

    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    if (!srcW || !srcH) {
      throw new Error('Selected photo appears empty or corrupted.');
    }

    let targetW = srcW;
    let targetH = srcH;
    if (Math.max(srcW, srcH) > maxSide) {
      if (srcW >= srcH) {
        targetW = maxSide;
        targetH = Math.round((srcH * maxSide) / srcW);
      } else {
        targetH = maxSide;
        targetW = Math.round((srcW * maxSide) / srcH);
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const jpegDataUrl = canvas.toDataURL('image/jpeg', quality);
    const base64 = jpegDataUrl.split(',')[1];
    return {
      dataUrl: jpegDataUrl,
      base64,
      mimeType: 'image/jpeg',
      width: targetW,
      height: targetH
    };
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(reader.error || new Error('File read error'));
      reader.readAsDataURL(file);
    });
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Image decode failed'));
      img.src = src;
    });
  }

  function extractJsonObject(text) {
    const cleaned = String(text || '')
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/```$/i, '')
      .trim();
    try {
      return JSON.parse(cleaned);
    } catch {
      const first = cleaned.indexOf('{');
      const last = cleaned.lastIndexOf('}');
      if (first >= 0 && last > first) {
        return JSON.parse(cleaned.slice(first, last + 1));
      }
      throw new Error('Gemini returned unexpected output that could not be parsed as JSON.');
    }
  }

  async function callGeminiVision({ apiKey, model, prompt, base64, mimeType }) {
    if (!apiKey) {
      throw new Error('Please add your free Google AI Studio API key in Settings first.');
    }
    const chosenModel = model || 'gemini-2.5-flash';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(chosenModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const body = {
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inline_data: {
                mime_type: mimeType || 'image/jpeg',
                data: base64
              }
            }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.15,
        responseMimeType: 'application/json'
      }
    };

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = data?.error?.message || `Gemini API request failed (${res.status}).`;
      throw new Error(msg);
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    if (!rawText) {
      throw new Error('Gemini did not return any text. Try a clearer, well-lit photo.');
    }
    return extractJsonObject(rawText);
  }

  async function identifyInventoryItems(compressed, settings) {
    const prompt = [
      'Inspect this kitchen/grocery photo (there may be 1 item or multiple items on a counter).',
      'Return ONLY valid JSON matching this exact schema:',
      '{ "items": [{ "name": "...", "brand": "...", "description": "...", "size": "e.g. 16 oz", "unit": "jar|box|bag|can|lb|oz|ct|bottle", "category": "Pantry|Fridge|Freezer|Produce|Spices & Baking|Household|Meals|Other", "quantity": 1 }] }',
      'Use clean, readable item names. Count identical visible items in quantity. If unsure of brand, leave brand as "".'
    ].join(' ');

    const parsed = await callGeminiVision({
      apiKey: settings.geminiApiKey,
      model: settings.geminiModel || 'gemini-2.5-flash',
      prompt,
      base64: compressed.base64,
      mimeType: compressed.mimeType
    });

    const items = Array.isArray(parsed?.items) ? parsed.items : [];
    if (!items.length) {
      throw new Error('No pantry items were detected. Try retaking the photo or adding manually.');
    }
    return items.map((item) => ({
      name: String(item.name || 'Grocery Item').trim(),
      brand: String(item.brand || '').trim(),
      description: String(item.description || '').trim(),
      size: String(item.size || '').trim(),
      unit: ['jar', 'box', 'bag', 'can', 'lb', 'oz', 'ct', 'bottle'].includes(String(item.unit || '').toLowerCase())
        ? String(item.unit).toLowerCase()
        : 'ct',
      category: [
        'Pantry', 'Fridge', 'Freezer', 'Produce', 'Spices & Baking', 'Household', 'Meals', 'Other'
      ].includes(item.category)
        ? item.category
        : 'Pantry',
      quantity: Math.max(1, parseInt(item.quantity, 10) || 1)
    }));
  }

  async function draftLabelDetails(compressed, labelType, settings) {
    const kind = labelType === 'meal' ? 'homemade meal or recipe' : 'pantry grocery item';
    const prompt = [
      `Inspect this photo of a ${kind}.`,
      'Return ONLY valid JSON matching this schema:',
      '{ "name": "...", "description": "...", "size": "e.g. 28 oz can or 4 servings", "category": "Pantry|Fridge|Freezer|Produce|Spices & Baking|Household|Meals|Other" }',
      labelType === 'meal' ? 'Default category to Meals if it is a prepared dish.' : 'Pick the most accurate pantry storage category.'
    ].join(' ');

    const parsed = await callGeminiVision({
      apiKey: settings.geminiApiKey,
      model: settings.geminiModel || 'gemini-2.5-flash',
      prompt,
      base64: compressed.base64,
      mimeType: compressed.mimeType
    });

    return {
      name: String(parsed?.name || '').trim(),
      description: String(parsed?.description || '').trim(),
      size: String(parsed?.size || '').trim(),
      category: [
        'Pantry', 'Fridge', 'Freezer', 'Produce', 'Spices & Baking', 'Household', 'Meals', 'Other'
      ].includes(parsed?.category)
        ? parsed.category
        : (labelType === 'meal' ? 'Meals' : 'Pantry')
    };
  }

  global.ShelbyeGemini = {
    compressImageToJpeg,
    identifyInventoryItems,
    draftLabelDetails
  };
})(window);
