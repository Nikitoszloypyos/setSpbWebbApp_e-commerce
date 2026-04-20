import { XMLParser } from 'fast-xml-parser';
import type { ParsedYmlCategory, ParsedYmlOffer } from '../shared/types.js';
import { toArray, trimText } from '../shared/utils.js';

interface YmlCategoryNode {
  id?: string;
  parentId?: string;
  '#text'?: string;
}

interface YmlOfferNode {
  id?: string;
  name?: string;
  available?: boolean | string;
  url?: string;
  price?: string | number;
  price2?: string | number;
  categoryId?: string;
  picture?: string;
  vendor?: string;
  model?: string;
  country_of_origin?: string;
  unit?: string;
  rest?: string | number;
}

interface YmlCatalogRoot {
  yml_catalog?: {
    shop?: {
      categories?: {
        category?: YmlCategoryNode | YmlCategoryNode[];
      };
      offers?: {
        offer?: YmlOfferNode | YmlOfferNode[];
      };
    };
  };
}

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '',
  parseAttributeValue: false,
  parseTagValue: false,
  trimValues: true,
  isArray: (tagName) => tagName === 'category' || tagName === 'offer',
});

const normalizeTextValue = (value: string | number | undefined): string | null => {
  if (typeof value === 'number') {
    return String(value);
  }

  return trimText(value);
};

export const parseYmlCatalog = (
  source: string
): { categories: ParsedYmlCategory[]; offers: ParsedYmlOffer[] } => {
  const parsed = parser.parse(source) as YmlCatalogRoot;
  const categories = toArray(parsed.yml_catalog?.shop?.categories?.category).flatMap((category) => {
    const id = trimText(category.id);
    const name = trimText(category['#text']);

    if (!id || !name) {
      return [];
    }

    return [
      {
        id,
        parentId: trimText(category.parentId),
        name,
      },
    ];
  });

  const offers = toArray(parsed.yml_catalog?.shop?.offers?.offer).flatMap((offer) => {
    const id = trimText(offer.id);
    const name = trimText(offer.name);

    if (!id || !name) {
      return [];
    }

    const available =
      typeof offer.available === 'boolean'
        ? offer.available
        : trimText(offer.available) === null
          ? null
          : trimText(offer.available) === 'true';

    return [
      {
        id,
        name,
        available,
        url: trimText(offer.url),
        priceText: normalizeTextValue(offer.price),
        price2Text: normalizeTextValue(offer.price2),
        categoryId: trimText(offer.categoryId),
        pictureUrl: trimText(offer.picture),
        vendor: trimText(offer.vendor),
        model: trimText(offer.model),
        countryOfOrigin: trimText(offer.country_of_origin),
        unit: trimText(offer.unit),
        restText: normalizeTextValue(offer.rest),
      },
    ];
  });

  return { categories, offers };
};
