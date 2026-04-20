import type { Product } from '../../../shared/types.js';
import type { MergeCandidate } from '../shared/types.js';
import { normalizeMedia } from './normalize-media.js';
import { parseInteger, slugify } from '../shared/utils.js';

const findProperty = (candidate: MergeCandidate, propertyName: string): string | null => {
  const property = candidate.xmlGroup?.properties.find((item) => item.name === propertyName);
  return property?.value ?? null;
};

export const normalizeProduct = (candidate: MergeCandidate): Product => {
  const media = normalizeMedia(candidate.offer, candidate.xmlGroup, candidate.offerIdentity);
  const price = parseInteger(candidate.offer.priceText) ?? 0;
  const brand = findProperty(candidate, 'БРЕНД') ?? candidate.offer.vendor ?? '';
  const name = candidate.offer.name || candidate.xmlGroup?.name || candidate.offer.id;
  const urlSlug =
    candidate.offer.url?.split('/').filter(Boolean).pop()?.replace(/\.html$/i, '') ?? slugify(name);

  return {
    id: candidate.offer.id,
    sku: candidate.matchType === 'exact' ? candidate.xmlGroup?.article ?? candidate.offer.id : candidate.offer.id,
    name,
    price,
    brand,
    categoryId: candidate.offer.categoryId ?? 'uncategorized',
    description: '',
    mainImage: media.mainImageUrl ?? '',
    images: media.galleryUrls,
    attributes: candidate.xmlGroup?.properties ?? [],
    seo: {
      title: name,
      description: name,
      h1: name,
      slug: urlSlug,
    },
  };
};
