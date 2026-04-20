export type { CatalogSnapshot, Category, Product } from '../../../shared/types.js';

export type MainImageSource =
  | 'yml-picture'
  | 'xml-color-photo'
  | 'xml-extra-media-fallback'
  | 'none';

export type MergeMatchType = 'exact' | 'base-id' | 'none';

export interface OfferIdentity {
  offerId: string;
  baseId: string;
  variantId: string | null;
  isVariant: boolean;
}

export interface ParsedXmlColor {
  article: string | null;
  colorName: string | null;
  stockText: string | null;
  priceText: string | null;
  price2Text: string | null;
  barcode: string | null;
  photoUrl: string | null;
}

export interface ParsedXmlProperty {
  name: string;
  value: string;
}

export interface ParsedXmlItem {
  article: string;
  name: string;
  colors: ParsedXmlColor[];
  extraMediaUrls: string[];
  properties: ParsedXmlProperty[];
  websiteUrl: string | null;
}

export interface ParsedXmlItemGroup {
  article: string;
  name: string;
  items: ParsedXmlItem[];
  colors: ParsedXmlColor[];
  extraMediaUrls: string[];
  properties: ParsedXmlProperty[];
  websiteUrls: string[];
}

export interface ParsedYmlCategory {
  id: string;
  parentId: string | null;
  name: string;
}

export interface ParsedYmlOffer {
  id: string;
  name: string;
  available: boolean | null;
  url: string | null;
  priceText: string | null;
  price2Text: string | null;
  categoryId: string | null;
  pictureUrl: string | null;
  vendor: string | null;
  model: string | null;
  countryOfOrigin: string | null;
  unit: string | null;
  restText: string | null;
}

export interface MediaCandidate {
  mainImageUrl: string | null;
  mainImageSource: MainImageSource;
  galleryUrls: string[];
  ignoredUrls: string[];
}

export interface MergeCandidate {
  offer: ParsedYmlOffer;
  offerIdentity: OfferIdentity;
  xmlGroup: ParsedXmlItemGroup | null;
  matchType: MergeMatchType;
}

export interface InspectionSummary {
  source: 'xml' | 'yml';
  itemsCount: number;
  categoriesCount?: number;
  itemsWithMainImage: number;
  itemsWithExtraMedia: number;
  itemsWithoutImages: number;
}

export interface MergeReportExample {
  id: string;
  baseId?: string;
  variantId?: string | null;
  name: string;
  itemCount?: number;
  colorPhotoUrlsCount?: number;
  extraMediaUrlsCount?: number;
}

export interface MergeReport {
  totalOffers: number;
  totalXmlItems: number;
  totalXmlGroups: number;
  duplicateXmlGroups: number;
  duplicateXmlItemEntries: number;
  exactMatches: number;
  baseIdMatches: number;
  totalMatchedOffers: number;
  unmatchedOffers: number;
  unmatchedXmlItems: number;
  unmatchedXmlGroups: number;
  unmatchedOfferExamples: MergeReportExample[];
  unmatchedXmlExamples: MergeReportExample[];
  duplicateXmlGroupExamples: MergeReportExample[];
}

export interface MediaReportExample {
  offerId: string;
  offerName: string;
  mergeMatchType: MergeMatchType;
  xmlArticle: string | null;
  mainImageSource: MainImageSource;
  mainImageUrl: string | null;
  ignoredUrls: string[];
  hasXmlPair: boolean;
}

export interface MediaReport {
  totalOffers: number;
  withResolvedMainImage: number;
  withoutResolvedMainImage: number;
  sourceCounts: Record<MainImageSource, number>;
  offersWithXmlImageCandidates: number;
  offersWithYmlPictureAndXmlImageCandidates: number;
  offersWithEmptyYmlPictureAndXmlImageCandidates: number;
  offersWithIgnoredMedia: number;
  unresolvedExamples: MediaReportExample[];
  ignoredMediaExamples: MediaReportExample[];
}

export interface VariantGroupExample {
  baseId: string;
  offerIds: string[];
  hasXmlBaseMatch: boolean;
}

export interface VariantReport {
  totalVariantOffers: number;
  totalVariantGroups: number;
  groupsWithXmlBaseMatch: number;
  groupsWithoutXmlBaseMatch: number;
  offersWithXmlBaseMatch: number;
  offersWithoutXmlBaseMatch: number;
  exampleGroups: VariantGroupExample[];
}

export interface FeedInspectionReport {
  generatedAt: string;
  summary: {
    xml: InspectionSummary | null;
    yml: InspectionSummary | null;
  };
  mergeReport: MergeReport;
  mediaReport: MediaReport;
  variantReport: VariantReport;
}
