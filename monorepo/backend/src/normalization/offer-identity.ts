import type { OfferIdentity } from '../shared/types.js';

export const getOfferIdentity = (offerId: string): OfferIdentity => {
  const separatorIndex = offerId.lastIndexOf('-');
  const hasVariantSuffix = separatorIndex > 0 && separatorIndex < offerId.length - 1;

  if (!hasVariantSuffix) {
    return {
      offerId,
      baseId: offerId,
      variantId: null,
      isVariant: false,
    };
  }

  return {
    offerId,
    baseId: offerId.slice(0, separatorIndex),
    variantId: offerId.slice(separatorIndex + 1),
    isVariant: true,
  };
};
