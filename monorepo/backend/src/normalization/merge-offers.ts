import type { MergeCandidate, ParsedXmlItem, ParsedYmlOffer } from '../shared/types.js';

export const mergeOffers = (
  offers: ParsedYmlOffer[],
  xmlItems: ParsedXmlItem[]
): MergeCandidate[] => {
  const xmlByArticle = new Map(xmlItems.map((item) => [item.article, item]));

  return offers.map((offer) => ({
    offer,
    xmlItem: xmlByArticle.get(offer.id) ?? null,
  }));
};
