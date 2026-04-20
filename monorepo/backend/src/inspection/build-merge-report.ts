import type { MergeReport, MergeReportExample, ParsedXmlItem, ParsedYmlOffer } from '../shared/types.js';
import { groupXmlItems } from '../normalization/group-xml-items.js';
import { mergeOffers } from '../normalization/merge-offers.js';

const LIMIT = 10;

const countColorPhotoUrls = (items: ParsedXmlItem[]): number => {
  return items.flatMap((item) => item.colors).filter((color) => color.photoUrl).length;
};

const toXmlExample = (group: ReturnType<typeof groupXmlItems>[number]): MergeReportExample => ({
  id: group.article,
  name: group.name,
  itemCount: group.items.length,
  colorPhotoUrlsCount: countColorPhotoUrls(group.items),
  extraMediaUrlsCount: group.extraMediaUrls.length,
});

export const buildMergeReport = (
  offers: ParsedYmlOffer[],
  xmlItems: ParsedXmlItem[]
): MergeReport => {
  const xmlGroups = groupXmlItems(xmlItems);
  const mergedOffers = mergeOffers(offers, xmlItems);
  const matchedXmlIds = new Set<string>();
  const unmatchedOffers: MergeReportExample[] = [];
  let exactMatches = 0;
  let baseIdMatches = 0;

  for (const candidate of mergedOffers) {
    if (candidate.xmlGroup) {
      matchedXmlIds.add(candidate.xmlGroup.article);
    }

    if (candidate.matchType === 'exact') {
      exactMatches += 1;
      continue;
    }

    if (candidate.matchType === 'base-id') {
      baseIdMatches += 1;
      continue;
    }

    unmatchedOffers.push({
      id: candidate.offer.id,
      baseId: candidate.offerIdentity.baseId,
      variantId: candidate.offerIdentity.variantId,
      name: candidate.offer.name,
    });
  }

  const unmatchedXmlGroups = xmlGroups.filter((group) => !matchedXmlIds.has(group.article));
  const unmatchedXmlItems = unmatchedXmlGroups.reduce((total, group) => total + group.items.length, 0);
  const duplicateXmlGroups = xmlGroups.filter((group) => group.items.length > 1);
  const duplicateXmlItemEntries = duplicateXmlGroups.reduce(
    (total, group) => total + group.items.length - 1,
    0
  );
  const totalMatchedOffers = exactMatches + baseIdMatches;

  return {
    totalOffers: offers.length,
    totalXmlItems: xmlItems.length,
    totalXmlGroups: xmlGroups.length,
    duplicateXmlGroups: duplicateXmlGroups.length,
    duplicateXmlItemEntries,
    exactMatches,
    baseIdMatches,
    totalMatchedOffers,
    unmatchedOffers: unmatchedOffers.length,
    unmatchedXmlItems,
    unmatchedXmlGroups: unmatchedXmlGroups.length,
    unmatchedOfferExamples: unmatchedOffers.slice(0, LIMIT),
    unmatchedXmlExamples: unmatchedXmlGroups.slice(0, LIMIT).map(toXmlExample),
    duplicateXmlGroupExamples: duplicateXmlGroups.slice(0, LIMIT).map(toXmlExample),
  };
};
