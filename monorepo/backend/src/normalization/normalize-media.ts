import type { MediaCandidate, OfferIdentity, ParsedXmlItemGroup, ParsedYmlOffer } from '../shared/types.js';
import { uniqueStrings } from '../shared/utils.js';

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp', '.svg']);

export const isImageUrl = (value: string): boolean => {
  try {
    const url = new URL(value);
    const lowerPathname = url.pathname.toLowerCase();

    for (const extension of IMAGE_EXTENSIONS) {
      if (lowerPathname.endsWith(extension)) {
        return true;
      }
    }

    return false;
  } catch {
    return false;
  }
};

export const normalizeMedia = (
  offer: ParsedYmlOffer,
  xmlGroup: ParsedXmlItemGroup | null,
  offerIdentity?: OfferIdentity
): MediaCandidate => {
  const ymlMain = offer.pictureUrl && isImageUrl(offer.pictureUrl) ? offer.pictureUrl : null;
  const matchingVariantColorPhotos =
    offerIdentity?.variantId && xmlGroup
      ? xmlGroup.colors
          .filter((color) => color.article === offerIdentity.variantId)
          .map((color) => color.photoUrl)
          .filter(Boolean)
      : [];
  const otherColorPhotos =
    xmlGroup?.colors
      .filter((color) => color.article !== offerIdentity?.variantId)
      .map((color) => color.photoUrl)
      .filter(Boolean) ?? [];
  const xmlMainCandidates = [...matchingVariantColorPhotos, ...otherColorPhotos] as string[];
  const xmlExtraCandidates = xmlGroup?.extraMediaUrls ?? [];

  const validXmlMain = (xmlMainCandidates ?? []).find((value) => isImageUrl(value)) ?? null;
  const galleryCandidates = [...(xmlMainCandidates ?? []), ...xmlExtraCandidates];
  const galleryUrls = uniqueStrings(galleryCandidates.filter((value) => isImageUrl(value)));
  const ignoredUrls = uniqueStrings(galleryCandidates.filter((value) => !isImageUrl(value)));
  const mainImageUrl = ymlMain ?? validXmlMain ?? galleryUrls[0] ?? null;
  const mainImageSource = ymlMain
    ? 'yml-picture'
    : validXmlMain
      ? 'xml-color-photo'
      : mainImageUrl
        ? 'xml-extra-media-fallback'
        : 'none';

  return {
    mainImageUrl,
    mainImageSource,
    galleryUrls: galleryUrls.filter((value) => value !== mainImageUrl),
    ignoredUrls,
  };
};
