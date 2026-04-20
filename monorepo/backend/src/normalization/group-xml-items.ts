import type { ParsedXmlColor, ParsedXmlItem, ParsedXmlItemGroup, ParsedXmlProperty } from '../shared/types.js';
import { uniqueStrings } from '../shared/utils.js';

const getColorKey = (color: ParsedXmlColor): string => {
  return [
    color.article,
    color.colorName,
    color.stockText,
    color.priceText,
    color.price2Text,
    color.barcode,
    color.photoUrl,
  ].join('\u0000');
};

const getPropertyKey = (property: ParsedXmlProperty): string => {
  return `${property.name}\u0000${property.value}`;
};

const uniqueBy = <T>(items: T[], getKey: (item: T) => string): T[] => {
  const seen = new Set<string>();
  const result: T[] = [];

  for (const item of items) {
    const key = getKey(item);

    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    result.push(item);
  }

  return result;
};

export const groupXmlItems = (xmlItems: ParsedXmlItem[]): ParsedXmlItemGroup[] => {
  const groupsByArticle = new Map<string, ParsedXmlItem[]>();

  for (const item of xmlItems) {
    const items = groupsByArticle.get(item.article) ?? [];
    items.push(item);
    groupsByArticle.set(item.article, items);
  }

  return [...groupsByArticle.entries()].map(([article, items]) => {
    const colors = uniqueBy(
      items.flatMap((item) => item.colors),
      getColorKey
    );
    const properties = uniqueBy(
      items.flatMap((item) => item.properties),
      getPropertyKey
    );
    const extraMediaUrls = uniqueStrings(items.flatMap((item) => item.extraMediaUrls));
    const websiteUrls = uniqueStrings(items.map((item) => item.websiteUrl));

    return {
      article,
      name: items[0]?.name ?? article,
      items,
      colors,
      extraMediaUrls,
      properties,
      websiteUrls,
    };
  });
};

export const indexXmlItemGroupsByArticle = (
  xmlItems: ParsedXmlItem[]
): Map<string, ParsedXmlItemGroup> => {
  return new Map(groupXmlItems(xmlItems).map((group) => [group.article, group]));
};
