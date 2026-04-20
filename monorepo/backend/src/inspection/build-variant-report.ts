import type { ParsedXmlItem, ParsedYmlOffer, VariantGroupExample, VariantReport } from '../shared/types.js';
import { getOfferIdentity } from '../normalization/offer-identity.js';

const LIMIT = 10;

interface VariantGroup {
  baseId: string;
  offers: ParsedYmlOffer[];
}

export const buildVariantReport = (
  offers: ParsedYmlOffer[],
  xmlItems: ParsedXmlItem[]
): VariantReport => {
  const xmlIds = new Set(xmlItems.map((item) => item.article));
  const groupsMap = new Map<string, ParsedYmlOffer[]>();

  for (const offer of offers) {
    const identity = getOfferIdentity(offer.id);

    if (!identity.isVariant) {
      continue;
    }

    const currentGroup = groupsMap.get(identity.baseId) ?? [];
    currentGroup.push(offer);
    groupsMap.set(identity.baseId, currentGroup);
  }

  const groups: VariantGroup[] = [...groupsMap.entries()].map(([baseId, groupedOffers]) => ({
    baseId,
    offers: groupedOffers,
  }));

  let groupsWithXmlBaseMatch = 0;
  let offersWithXmlBaseMatch = 0;
  const exampleGroups: VariantGroupExample[] = [];

  for (const group of groups) {
    const hasXmlBaseMatch = xmlIds.has(group.baseId);

    if (hasXmlBaseMatch) {
      groupsWithXmlBaseMatch += 1;
      offersWithXmlBaseMatch += group.offers.length;
    }

    if (exampleGroups.length < LIMIT) {
      exampleGroups.push({
        baseId: group.baseId,
        offerIds: group.offers.map((offer) => offer.id),
        hasXmlBaseMatch,
      });
    }
  }

  const totalVariantOffers = groups.reduce((total, group) => total + group.offers.length, 0);

  return {
    totalVariantOffers,
    totalVariantGroups: groups.length,
    groupsWithXmlBaseMatch,
    groupsWithoutXmlBaseMatch: groups.length - groupsWithXmlBaseMatch,
    offersWithXmlBaseMatch,
    offersWithoutXmlBaseMatch: totalVariantOffers - offersWithXmlBaseMatch,
    exampleGroups,
  };
};
