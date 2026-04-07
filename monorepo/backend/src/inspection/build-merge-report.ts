import type { MergeReport, MergeReportExample, ParsedXmlItem, ParsedYmlOffer } from '../shared/types.js';

const LIMIT = 10;

const toOfferExample = (offer: ParsedYmlOffer): MergeReportExample => ({
  id: offer.id,
  name: offer.name,
});

const toXmlExample = (item: ParsedXmlItem): MergeReportExample => ({
  id: item.article,
  name: item.name,
});

export const buildMergeReport = (
  offers: ParsedYmlOffer[],
  xmlItems: ParsedXmlItem[]
): MergeReport => {
  const xmlByArticle = new Map(xmlItems.map((item) => [item.article, item]));
  const matchedXmlIds = new Set<string>();

  const unmatchedOffers: ParsedYmlOffer[] = [];

  for (const offer of offers) {
    const matchedItem = xmlByArticle.get(offer.id);

    if (matchedItem) {
      matchedXmlIds.add(matchedItem.article);
      continue;
    }

    unmatchedOffers.push(offer);
  }

  const unmatchedXmlItems = xmlItems.filter((item) => !matchedXmlIds.has(item.article));

  return {
    totalOffers: offers.length,
    totalXmlItems: xmlItems.length,
    exactMatches: offers.length - unmatchedOffers.length,
    unmatchedOffers: unmatchedOffers.length,
    unmatchedXmlItems: unmatchedXmlItems.length,
    unmatchedOfferExamples: unmatchedOffers.slice(0, LIMIT).map(toOfferExample),
    unmatchedXmlExamples: unmatchedXmlItems.slice(0, LIMIT).map(toXmlExample),
  };
};
