import { XMLParser } from 'fast-xml-parser';
import type { ParsedXmlColor, ParsedXmlItem, ParsedXmlProperty } from '../shared/types.js';
import { toArray, trimText } from '../shared/utils.js';

interface XmlColorNode {
  Артикул?: string;
  НаимЦвета?: string;
  Остаток?: string;
  Цена?: string;
  Цена2?: string;
  ШК?: string;
  Фото?: string;
}

interface XmlPropertyNode {
  НаимСвойства?: string;
  ЗначСвойства?: string;
}

interface XmlLinkNode {
  Ссылка?: string;
}

interface XmlItemNode {
  Артикул?: string;
  Наименование?: string;
  Цвет?: XmlColorNode | XmlColorNode[];
  ФотоДругие?: string | string[];
  Свойства?: XmlPropertyNode | XmlPropertyNode[];
  СсылкаНаСайте?: XmlLinkNode;
}

interface XmlCatalogRoot {
  Каталог?: {
    Номенклатура?: XmlItemNode | XmlItemNode[];
  };
}

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '',
  trimValues: true,
  isArray: (tagName) =>
    tagName === 'Номенклатура' ||
    tagName === 'Цвет' ||
    tagName === 'ФотоДругие' ||
    tagName === 'Свойства',
});

const parseColor = (node: XmlColorNode): ParsedXmlColor => {
  return {
    article: trimText(node.Артикул),
    colorName: trimText(node.НаимЦвета),
    stockText: trimText(node.Остаток),
    priceText: trimText(node.Цена),
    price2Text: trimText(node.Цена2),
    barcode: trimText(node.ШК),
    photoUrl: trimText(node.Фото),
  };
};

const parseProperty = (node: XmlPropertyNode): ParsedXmlProperty | null => {
  const name = trimText(node.НаимСвойства);
  const value = trimText(node.ЗначСвойства);

  if (!name || !value) {
    return null;
  }

  return { name, value };
};

export const parseXmlCatalog = (source: string): ParsedXmlItem[] => {
  const parsed = parser.parse(source) as XmlCatalogRoot;
  const items = toArray(parsed.Каталог?.Номенклатура);

  return items.flatMap((item): ParsedXmlItem[] => {
    const article = trimText(item.Артикул);
    const name = trimText(item.Наименование);

    if (!article || !name) {
      return [];
    }

    return [
      {
        article,
        name,
        colors: toArray(item.Цвет).map(parseColor),
        extraMediaUrls: toArray(item.ФотоДругие).map((value) => trimText(value)).filter(Boolean) as string[],
        properties: toArray(item.Свойства).map(parseProperty).filter(Boolean) as ParsedXmlProperty[],
        websiteUrl: trimText(item.СсылкаНаСайте?.Ссылка),
      },
    ];
  });
};
