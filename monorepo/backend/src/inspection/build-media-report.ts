import { mergeOffers } from '../normalization/merge-offers.js';
import { normalizeMedia } from '../normalization/normalize-media.js';
import type { MainImageSource, MediaReport, MediaReportExample, ParsedXmlItem, ParsedYmlOffer } from '../shared/types.js';

const LIMIT = 10;

const EMPTY_COUNTS: Record<MainImageSource, number> = {
  'yml-picture': 0,
  'xml-color-photo': 0,
  'xml-extra-media-fallback': 0,
  none: 0,
};

export const buildMediaReport = (
  offers: ParsedYmlOffer[],
  xmlItems: ParsedXmlItem[]
): MediaReport => {
  const mergedOffers = mergeOffers(offers, xmlItems);
  const unresolvedExamples: MediaReportExample[] = [];
  const ignoredMediaExamples: MediaReportExample[] = [];
  const sourceCounts = { ...EMPTY_COUNTS };
  let withResolvedMainImage = 0;
  let offersWithIgnoredMedia = 0;

  for (const candidate of mergedOffers) {
    const media = normalizeMedia(candidate.offer, candidate.xmlItem);
    sourceCounts[media.mainImageSource] += 1;

    if (media.mainImageSource !== 'none') {
      withResolvedMainImage += 1;
    }

    if (media.ignoredUrls.length > 0) {
      offersWithIgnoredMedia += 1;

      if (ignoredMediaExamples.length < LIMIT) {
        ignoredMediaExamples.push({
          offerId: candidate.offer.id,
          offerName: candidate.offer.name,
          mainImageSource: media.mainImageSource,
          mainImageUrl: media.mainImageUrl,
          ignoredUrls: media.ignoredUrls,
          hasXmlPair: candidate.xmlItem !== null,
        });
      }
    }

    if (media.mainImageSource === 'none' && unresolvedExamples.length < LIMIT) {
      unresolvedExamples.push({
        offerId: candidate.offer.id,
        offerName: candidate.offer.name,
        mainImageSource: media.mainImageSource,
        mainImageUrl: media.mainImageUrl,
        ignoredUrls: media.ignoredUrls,
        hasXmlPair: candidate.xmlItem !== null,
      });
    }
  }

  return {
    totalOffers: offers.length,
    withResolvedMainImage,
    withoutResolvedMainImage: offers.length - withResolvedMainImage,
    sourceCounts,
    offersWithIgnoredMedia,
    unresolvedExamples,
    ignoredMediaExamples,
  };
};
