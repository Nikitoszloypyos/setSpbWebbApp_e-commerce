import type { MergeCandidate, ParsedXmlItem, ParsedYmlOffer } from '../shared/types.js';
import { indexXmlItemGroupsByArticle } from './group-xml-items.js';
import { getOfferIdentity } from './offer-identity.js';

export const mergeOffers = (
  offers: ParsedYmlOffer[],
  xmlItems: ParsedXmlItem[]
): MergeCandidate[] => {
  const xmlGroupsByArticle = indexXmlItemGroupsByArticle(xmlItems);

  return offers.map((offer) => {
    const offerIdentity = getOfferIdentity(offer.id);
    const exactMatch = xmlGroupsByArticle.get(offerIdentity.offerId) ?? null;

    if (exactMatch) {
      return {
        offer,
        offerIdentity,
        xmlGroup: exactMatch,
        matchType: 'exact',
      };
    }

    const baseIdMatch = offerIdentity.isVariant ? xmlGroupsByArticle.get(offerIdentity.baseId) ?? null : null;

    return {
      offer,
      offerIdentity,
      xmlGroup: baseIdMatch,
      matchType: baseIdMatch ? 'base-id' : 'none',
    };
  });
};
