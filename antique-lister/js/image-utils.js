/**
 * Client-side image compression for Antique Lister.
 * Resizes uploaded/captured photos to max 1200px on the longest edge
 * and encodes as JPEG (~0.8 quality) before storing in IndexedDB.
 */

export async function compressImageFile(file, maxDimension = 1200, quality = 0.8) {
  if (!file) {
    throw new Error('Please choose a valid image file.');
  }
  // Some phones omit MIME type; let the decode step validate those files.
  const mime = String(file.type || '').trim();
  if (mime && !mime.startsWith('image/')) {
    throw new Error('Please choose a valid image file.');
  }

  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error(
      'This photo could not be opened. If it is a HEIC photo from an iPhone, convert it to JPEG or take a new photo, then try again.'
    ));
    el.src = dataUrl;
  });

  let { width, height } = img;
  if (width > maxDimension || height > maxDimension) {
    if (width >= height) {
      height = Math.round((height / width) * maxDimension);
      width = maxDimension;
    } else {
      width = Math.round((width / height) * maxDimension);
      height = maxDimension;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  // White backdrop avoids black edges for transparent PNGs converted to JPEG
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  return canvas.toDataURL('image/jpeg', quality);
}

/**
 * Extracts raw base64 data and MIME type from a data URL.
 */
export function splitDataUrl(dataUrl) {
  const match = /^data:([^;]+);base64,(.+)$/.exec(String(dataUrl || ''));
  if (!match) return null;
  return { mimeType: match[1], base64: match[2] };
}

/**
 * Converts a data URL into a Uint8Array suitable for ZIP bundling.
 */
export function dataUrlToBytes(dataUrl) {
  const parsed = splitDataUrl(dataUrl);
  if (!parsed) return null;
  const binary = atob(parsed.base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}
