/**
 * Google Gemini Vision API Client (User-Supplied Free-Tier Key)
 * Sends compressed photos + optional hint to Gemini and requests structured JSON
 * for drafting Whatnot antique listings. Only called when the user taps "Draft with AI".
 */

import { splitDataUrl } from './image-utils.js';

const SYSTEM_PROMPT = `You are an experienced estate-sale and antique lister preparing accurate listings for Whatnot.
Examine the provided photos (1: Overall/Front, 2: Bottom/Maker's Mark, 3: Flaws/Details) and optional seller hint.
Be strictly honest about visible wear, patina, chips, cracks, tarnish, or damage. Do NOT invent provenance, authenticity guarantees, or unverified dates.

Return ONLY valid JSON matching these exact keys:
{
  "title": "concise, Whatnot-ready listing title, max 80 characters",
  "category": "Estate Sales & Antiques",
  "subCategory": "one of: Vintage Decor, Collectibles, Glassware, Ceramics & Pottery, Jewelry, Silver & Metalware, Furniture & Smalls, Ephemera & Books, Vintage Toys, Other",
  "condition": "short honest condition label such as Excellent, Good - Vintage Wear, or Fair - Visible Flaws",
  "eraOrMaker": "best visual estimate of era/style/maker or 'Unknown' — clearly an estimate",
  "description": "buyer-friendly 2-4 sentence description highlighting materials, style, approximate visible details, and any visible flaws honestly. No made-up guarantees.",
  "suggestedType": "Auction or Buy It Now",
  "suggestedPrice": 25
}`;

function parseJsonResponse(text) {
  const cleaned = String(text || '')
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '');
  return JSON.parse(cleaned);
}

/**
 * Calls the Gemini generateContent endpoint with up to 3 compressed JPEG photos.
 */
export async function draftListingWithGemini({ apiKey, model, photos, hint }) {
  const key = (apiKey || '').trim();
  if (!key) {
    throw new Error('Add your Google AI Studio Gemini API key in Settings first.');
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('You appear to be offline. You can fill in the listing fields manually.');
  }

  const orderedPhotos = [
    { label: 'Photo 1 (Overall / Front)', dataUrl: photos?.front },
    { label: "Photo 2 (Bottom / Maker's Mark)", dataUrl: photos?.mark },
    { label: 'Photo 3 (Flaws / Details)', dataUrl: photos?.flaw },
  ].filter((p) => Boolean(p.dataUrl));

  if (orderedPhotos.length === 0) {
    throw new Error('Add at least 1 photo before tapping Draft with AI.');
  }

  const parts = [];
  const hintText = (hint || '').trim();
  parts.push({
    text: `${SYSTEM_PROMPT}\n\nSeller quick hint: ${hintText || 'None provided.'}`,
  });

  orderedPhotos.forEach((p) => {
    const parsed = splitDataUrl(p.dataUrl);
    if (!parsed) return;
    parts.push({ text: p.label });
    parts.push({
      inline_data: {
        mime_type: parsed.mimeType,
        data: parsed.base64,
      },
    });
  });

  const cleanModel = encodeURIComponent((model || 'gemini-2.5-flash').trim());
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent?key=${encodeURIComponent(key)}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts }],
      generationConfig: {
        temperature: 0.3,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    let detail = '';
    try {
      const errBody = await response.json();
      detail = errBody?.error?.message || '';
    } catch {
      detail = '';
    }
    if (response.status === 400 || response.status === 403) {
      throw new Error(`Gemini rejected the request (${response.status}). Check your API key and model name. ${detail}`.trim());
    }
    if (response.status === 429) {
      throw new Error('Gemini free-tier rate limit reached. Wait a moment and try again.');
    }
    throw new Error(`Gemini API error (${response.status}). ${detail}`.trim());
  }

  const json = await response.json();
  const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  if (!rawText) {
    throw new Error('Gemini returned an empty draft. Please try again or enter manually.');
  }

  let draft;
  try {
    draft = parseJsonResponse(rawText);
  } catch {
    throw new Error('Could not parse Gemini JSON response. Try again or fill manually.');
  }

  const priceNum = Number(draft.suggestedPrice);
  return {
    title: String(draft.title || '').trim().slice(0, 80),
    category: String(draft.category || 'Estate Sales & Antiques').trim(),
    subCategory: String(draft.subCategory || 'Vintage Decor').trim(),
    condition: String(draft.condition || 'Good - Vintage Wear').trim(),
    eraOrMaker: String(draft.eraOrMaker || 'Unknown').trim(),
    description: String(draft.description || '').trim(),
    suggestedType:
      String(draft.suggestedType || '').toLowerCase().includes('buy')
        ? 'Buy It Now'
        : 'Auction',
    suggestedPrice: Number.isFinite(priceNum) && priceNum >= 0 ? Number(priceNum.toFixed(2)) : '',
  };
}
