import type { InspectionSummary, ParsedXmlItem } from '../shared/types.js';

export const inspectXmlShape = (items: ParsedXmlItem[]): InspectionSummary => {
  let itemsWithMainImage = 0;
  let itemsWithExtraMedia = 0;
  let itemsWithoutImages = 0;

  for (const item of items) {
    const hasMainImage = item.colors.some((color) => color.photoUrl);
    const hasExtraMedia = item.extraMediaUrls.length > 0;

    if (hasMainImage) {
      itemsWithMainImage += 1;
    }

    if (hasExtraMedia) {
      itemsWithExtraMedia += 1;
    }

    if (!hasMainImage && !hasExtraMedia) {
      itemsWithoutImages += 1;
    }
  }

  return {
    source: 'xml',
    itemsCount: items.length,
    itemsWithMainImage,
    itemsWithExtraMedia,
    itemsWithoutImages,
  };
};
