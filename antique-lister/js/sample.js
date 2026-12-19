/**
 * Sample fictional antiques for quick same-day testing.
 * Generates clean local placeholder JPEG photos via Canvas (zero external URLs).
 */

function makeSamplePhotoDataUrl(bgHex, accentHex, title, subtitle) {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 800;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 800, 800);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 14;
  ctx.strokeRect(42, 42, 716, 716);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 400, 360);

  ctx.fillStyle = accentHex;
  ctx.font = 'bold 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(subtitle, 400, 420);

  ctx.fillStyle = '#e5e7eb';
  ctx.font = '22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('SAMPLE PHOTO — ANTIQUE LISTER', 400, 520);

  return canvas.toDataURL('image/jpeg', 0.8);
}

export function buildSampleAntiques(deviceTag = 'A') {
  const now = Date.now();
  const tag = (deviceTag || 'A').toUpperCase();

  return [
    {
      id: 'sample-antique-brass-candlestick',
      sku: `${tag}-901`,
      deviceTag: tag,
      createdAt: now - 3600000,
      updatedAt: now - 3600000,
      hint: 'solid brass, 10 inches tall, mild tarnish near base',
      photos: {
        front: makeSamplePhotoDataUrl('#3b2f24', '#d4a657', 'Brass Candlestick', 'Photo 1: Overall / Front'),
        mark: makeSamplePhotoDataUrl('#2e251c', '#d4a657', 'Stamped Base', "Photo 2: Bottom / Maker's Mark"),
        flaw: makeSamplePhotoDataUrl('#403227', '#e0b870', 'Patina & Wear', 'Photo 3: Flaws / Details'),
      },
      title: 'Vintage Solid Brass Taper Candlestick Holder 10" Patina',
      category: 'Estate Sales & Antiques',
      subCategory: 'Silver & Metalware',
      condition: 'Good - Vintage Wear',
      eraOrMaker: 'Mid-20th century style (unmarked)',
      description:
        'Heavy vintage solid brass taper candlestick holder standing approximately 10 inches tall. Warm aged patina with light surface tarnish near the stepped base and minor candle wax residue inside the cup. No dents or structural bends observed.',
      suggestedType: 'Auction',
      suggestedPrice: 22,
      quantity: 1,
      shippingProfile: '1-2 lbs',
      offerable: true,
      verified: true,
      isSample: true,
      costPaid: null,
      binLocation: '',
      soldPrice: null,
      whatnotListingId: '',
      status: 'verified',
    },
    {
      id: 'sample-antique-blue-bowl',
      sku: `${tag}-902`,
      deviceTag: tag,
      createdAt: now - 7200000,
      updatedAt: now - 7200000,
      hint: 'blue pressed glass bowl, 8 inches wide, tiny fleabite on rim',
      photos: {
        front: makeSamplePhotoDataUrl('#1e3a4c', '#8ecae6', 'Cobalt Glass Bowl', 'Photo 1: Overall / Front'),
        mark: makeSamplePhotoDataUrl('#172d3b', '#8ecae6', 'Pressed Foot Ring', "Photo 2: Bottom / Maker's Mark"),
        flaw: makeSamplePhotoDataUrl('#224256', '#a8d8f0', 'Rim Fleabite', 'Photo 3: Flaws / Details'),
      },
      title: 'Vintage Cobalt Blue Pressed Glass Centerpiece Bowl 8"',
      category: 'Estate Sales & Antiques',
      subCategory: 'Glassware',
      condition: 'Fair - Visible Flaws',
      eraOrMaker: 'Early-to-mid 20th century pressed glass (est.)',
      description:
        'Vibrant cobalt blue pressed glass bowl featuring scalloped rim and geometric starburst pattern. Displays nicely, with one tiny fleabite chip along the inner rim (see Photo 3) and light shelf wear on the foot ring.',
      suggestedType: 'Buy It Now',
      suggestedPrice: 30,
      quantity: 1,
      shippingProfile: '2-3 lbs',
      offerable: true,
      verified: false,
      isSample: true,
      costPaid: null,
      binLocation: '',
      soldPrice: null,
      whatnotListingId: '',
      status: 'draft',
    },
  ];
}
