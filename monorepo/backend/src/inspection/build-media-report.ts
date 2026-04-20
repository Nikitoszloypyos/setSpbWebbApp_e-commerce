import { mergeOffers } from '../normalization/merge-offers.js';
import { isImageUrl, normalizeMedia } from '../normalization/normalize-media.js';
import type { MainImageSource, MediaReport, MediaReportExample, ParsedXmlItem, ParsedYmlOffer } from '../shared/types.js';

const LIMIT = 10;

const isPresentString = (value: string | null): value is string => value !== null;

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
  let offersWithXmlImageCandidates = 0;
  let offersWithYmlPictureAndXmlImageCandidates = 0;
  let offersWithEmptyYmlPictureAndXmlImageCandidates = 0;

  for (const candidate of mergedOffers) {
    const media = normalizeMedia(candidate.offer, candidate.xmlGroup, candidate.offerIdentity);
    const xmlImageCandidates = [
      ...(candidate.xmlGroup?.colors.map((color) => color.photoUrl).filter(Boolean) ?? []),
      ...(candidate.xmlGroup?.extraMediaUrls ?? []),
    ].filter(isPresentString).filter((value) => isImageUrl(value));
    const hasXmlImageCandidate = xmlImageCandidates.length > 0;

    if (hasXmlImageCandidate) {
      offersWithXmlImageCandidates += 1;

      if (candidate.offer.pictureUrl) {
        offersWithYmlPictureAndXmlImageCandidates += 1;
      } else {
        offersWithEmptyYmlPictureAndXmlImageCandidates += 1;
      }
    }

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
          mergeMatchType: candidate.matchType,
          xmlArticle: candidate.xmlGroup?.article ?? null,
          mainImageSource: media.mainImageSource,
          mainImageUrl: media.mainImageUrl,
          ignoredUrls: media.ignoredUrls,
          hasXmlPair: candidate.xmlGroup !== null,
        });
      }
    }

    if (media.mainImageSource === 'none' && unresolvedExamples.length < LIMIT) {
      unresolvedExamples.push({
        offerId: candidate.offer.id,
        offerName: candidate.offer.name,
        mergeMatchType: candidate.matchType,
        xmlArticle: candidate.xmlGroup?.article ?? null,
        mainImageSource: media.mainImageSource,
        mainImageUrl: media.mainImageUrl,
        ignoredUrls: media.ignoredUrls,
        hasXmlPair: candidate.xmlGroup !== null,
      });
    }
  }

  return {
    totalOffers: offers.length,
    withResolvedMainImage,
    withoutResolvedMainImage: offers.length - withResolvedMainImage,
    sourceCounts,
    offersWithXmlImageCandidates,
    offersWithYmlPictureAndXmlImageCandidates,
    offersWithEmptyYmlPictureAndXmlImageCandidates,
    offersWithIgnoredMedia,
    unresolvedExamples,
    ignoredMediaExamples,
  };
};
