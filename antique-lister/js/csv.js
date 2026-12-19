/**
 * Whatnot US Bulk Import CSV Generator for Antique Lister.
 * Produces UTF-8 RFC 4180 CSV matching Whatnot's bulk import columns.
 */

export const SHIPPING_PROFILES = [
  '0-1 oz',
  '4-7 oz',
  '8-11 oz',
  '12-15 oz',
  '1 lb',
  '1-2 lbs',
  '2-3 lbs',
  '3-4 lbs',
  '4-6 lbs',
];

export const WHATNOT_CSV_HEADERS = [
  'Category',
  'Sub Category',
  'Title',
  'Description',
  'Quantity',
  'Type',
  'Price',
  'Shipping Profile',
  'Offerable',
  'Condition',
  'Image URL 1',
  'Image URL 2',
  'Image URL 3',
];

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Generates a UTF-8 Whatnot Bulk Import CSV string for the supplied items.
 */
export function buildWhatnotCsv(items, { includeSkuInDesc = true, defaultShippingProfile = '1-2 lbs' } = {}) {
  const lines = [WHATNOT_CSV_HEADERS.map(escapeCsvCell).join(',')];

  items.forEach((item) => {
    const descParts = [];
    if (item.description) descParts.push(item.description.trim());
    if (item.eraOrMaker) descParts.push(`Era/Maker (est., verify): ${item.eraOrMaker.trim()}`);
    if (includeSkuInDesc && item.sku) descParts.push(`[SKU: ${item.sku}]`);
    const finalDesc = descParts.join('\n\n');

    const img1 = item.photos?.front && item.sku ? `${item.sku}_1.jpg` : '';
    const img2 = item.photos?.mark && item.sku ? `${item.sku}_2.jpg` : '';
    const img3 = item.photos?.flaw && item.sku ? `${item.sku}_3.jpg` : '';

    const row = [
      item.category || 'Estate Sales & Antiques',
      item.subCategory || 'Vintage Decor',
      (item.title || '').slice(0, 80),
      finalDesc,
      item.quantity || 1,
      item.suggestedType === 'Buy It Now' ? 'Buy It Now' : 'Auction',
      item.suggestedPrice !== '' && item.suggestedPrice !== null ? item.suggestedPrice : '',
      item.shippingProfile || defaultShippingProfile,
      item.offerable ? 'TRUE' : 'FALSE',
      item.condition || 'Good - Vintage Wear',
      img1,
      img2,
      img3,
    ];

    lines.push(row.map(escapeCsvCell).join(','));
  });

  // Prepend UTF-8 BOM for clean Excel / Seller Hub handling
  return `\uFEFF${lines.join('\r\n')}`;
}
