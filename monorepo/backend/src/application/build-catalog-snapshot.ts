import type { CatalogSnapshot, ParsedXmlItem, ParsedYmlCategory, ParsedYmlOffer, Product } from '../shared/types.js';
import { mergeOffers } from '../normalization/merge-offers.js';
import { normalizeCategory } from '../normalization/normalize-category.js';
import { normalizeProduct } from '../normalization/normalize-product.js';
import { slugify } from '../shared/utils.js';

const ensureUniqueProductSlugs = (products: Product[]): Product[] => {
  const slugCounts = new Map<string, number>();
  const usedSlugs = new Set<string>();

  for (const product of products) {
    const baseSlug = product.seo.slug || slugify(product.name) || product.id;
    slugCounts.set(baseSlug, (slugCounts.get(baseSlug) ?? 0) + 1);
  }

  return products.map((product) => {
    const baseSlug = product.seo.slug || slugify(product.name) || product.id;
    const idSlug = slugify(product.id) || product.id;
    const shouldAddId = (slugCounts.get(baseSlug) ?? 0) > 1;
    let nextSlug = shouldAddId ? `${baseSlug}-${idSlug}` : baseSlug;
    let duplicateIndex = 2;

    while (usedSlugs.has(nextSlug)) {
      nextSlug = `${baseSlug}-${idSlug}-${duplicateIndex}`;
      duplicateIndex += 1;
    }

    usedSlugs.add(nextSlug);

    return {
      ...product,
      seo: {
        ...product.seo,
        slug: nextSlug,
      },
    };
  });
};

export const buildCatalogSnapshot = (params: {
  categories: ParsedYmlCategory[];
  offers: ParsedYmlOffer[];
  xmlItems?: ParsedXmlItem[];
}): CatalogSnapshot => {
  const xmlItems = params.xmlItems ?? [];
  const mergedOffers = mergeOffers(params.offers, xmlItems);
  const products = mergedOffers.map(normalizeProduct);

  return {
    updatedAt: new Date().toISOString(),
    categories: params.categories.map(normalizeCategory),
    products: ensureUniqueProductSlugs(products),
  };
};
