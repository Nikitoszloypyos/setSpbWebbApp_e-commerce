import type { ParsedXmlItem, ParsedYmlOffer, VariantGroupExample, VariantReport } from '../shared/types.js';

const LIMIT = 10;

interface VariantGroup {
  baseId: string;
  offers: ParsedYmlOffer[];
}

const getVariantBaseId = (offerId: string): string | null => {
  const separatorIndex = offerId.lastIndexOf('-');

  if (separatorIndex <= 0 || separatorIndex === offerId.length - 1) {
    return null;
  }

  return offerId.slice(0, separatorIndex);
};

export const buildVariantReport = (
  offers: ParsedYmlOffer[],
  xmlItems: ParsedXmlItem[]
): VariantReport => {
  const xmlIds = new Set(xmlItems.map((item) => item.article));
  const groupsMap = new Map<string, ParsedYmlOffer[]>();

  for (const offer of offers) {
    const baseId = getVariantBaseId(offer.id);

    if (!baseId) {
      continue;
    }

    const currentGroup = groupsMap.get(baseId) ?? [];
    currentGroup.push(offer);
    groupsMap.set(baseId, currentGroup);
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
