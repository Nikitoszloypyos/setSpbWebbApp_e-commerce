import type { InspectionSummary, ParsedYmlCategory, ParsedYmlOffer } from '../shared/types.js';

export const inspectYmlShape = (
  categories: ParsedYmlCategory[],
  offers: ParsedYmlOffer[]
): InspectionSummary => {
  const itemsWithMainImage = offers.filter((offer) => offer.pictureUrl).length;
  const itemsWithoutImages = offers.length - itemsWithMainImage;

  return {
    source: 'yml',
    itemsCount: offers.length,
    categoriesCount: categories.length,
    itemsWithMainImage,
    itemsWithExtraMedia: 0,
    itemsWithoutImages,
  };
};
