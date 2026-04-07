import type { MediaCandidate, ParsedXmlItem, ParsedYmlOffer } from '../shared/types.js';
import { uniqueStrings } from '../shared/utils.js';

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp', '.svg']);

const isImageUrl = (value: string): boolean => {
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
  xmlItem: ParsedXmlItem | null
): MediaCandidate => {
  const ymlMain = offer.pictureUrl && isImageUrl(offer.pictureUrl) ? offer.pictureUrl : null;
  const xmlMainCandidates = xmlItem?.colors.map((color) => color.photoUrl).filter(Boolean) as string[] | undefined;
  const xmlExtraCandidates = xmlItem?.extraMediaUrls ?? [];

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
