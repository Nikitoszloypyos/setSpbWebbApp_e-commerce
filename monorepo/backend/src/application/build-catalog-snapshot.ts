import type { CatalogSnapshot, ParsedXmlItem, ParsedYmlCategory, ParsedYmlOffer } from '../shared/types.js';
import { mergeOffers } from '../normalization/merge-offers.js';
import { normalizeCategory } from '../normalization/normalize-category.js';
import { normalizeProduct } from '../normalization/normalize-product.js';

export const buildCatalogSnapshot = (params: {
  categories: ParsedYmlCategory[];
  offers: ParsedYmlOffer[];
  xmlItems?: ParsedXmlItem[];
}): CatalogSnapshot => {
  const xmlItems = params.xmlItems ?? [];
  const mergedOffers = mergeOffers(params.offers, xmlItems);

  return {
    updatedAt: new Date().toISOString(),
    categories: params.categories.map(normalizeCategory),
    products: mergedOffers.map(normalizeProduct),
  };
};
