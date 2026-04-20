import fsExtra from 'fs-extra';
import path from 'node:path';
import { getEnv } from './config/env.js';
import { buildCatalogSnapshot } from './application/build-catalog-snapshot.js';
import { runFeedInspection } from './application/run-feed-inspection.js';
import { validateCatalogSnapshot } from './application/validate-catalog-snapshot.js';
import { loadXmlFeed } from './ingestion/load-xml-feed.js';
import { loadYmlFeed } from './ingestion/load-yml-feed.js';
import { parseXmlCatalog } from './parsing/parse-xml-catalog.js';
import { parseYmlCatalog } from './parsing/parse-yml-catalog.js';

const { ensureDir, outputJson } = fsExtra;

const getSnapshotOutPaths = (primaryPath: string, frontendPath: string | null): string[] => {
  return [...new Set([primaryPath, frontendPath].filter((value): value is string => Boolean(value)))];
};

const main = async (): Promise<void> => {
  const env = getEnv();

  if (!env.xmlFeedPath && !env.ymlFeedPath) {
    throw new Error(
      'Укажи XML_FEED_PATH и/или YML_FEED_PATH. Для сборки snapshot нужен как минимум YML_FEED_PATH.'
    );
  }

  const xmlItems = env.xmlFeedPath ? parseXmlCatalog(await loadXmlFeed(env.xmlFeedPath)) : [];
  const ymlCatalog = env.ymlFeedPath
    ? parseYmlCatalog(await loadYmlFeed(env.ymlFeedPath))
    : { categories: [], offers: [] };

  if (env.mode === 'inspect') {
    const inspectionReport = await runFeedInspection({
      debugDirPath: env.debugDirPath,
      xmlItems,
      categories: ymlCatalog.categories,
      offers: ymlCatalog.offers,
    });

    console.log(
      JSON.stringify(
        {
          summary: inspectionReport.summary,
          mergeReport: inspectionReport.mergeReport,
          mediaReport: {
            totalOffers: inspectionReport.mediaReport.totalOffers,
            withResolvedMainImage: inspectionReport.mediaReport.withResolvedMainImage,
            withoutResolvedMainImage: inspectionReport.mediaReport.withoutResolvedMainImage,
            sourceCounts: inspectionReport.mediaReport.sourceCounts,
            offersWithXmlImageCandidates: inspectionReport.mediaReport.offersWithXmlImageCandidates,
            offersWithYmlPictureAndXmlImageCandidates:
              inspectionReport.mediaReport.offersWithYmlPictureAndXmlImageCandidates,
            offersWithEmptyYmlPictureAndXmlImageCandidates:
              inspectionReport.mediaReport.offersWithEmptyYmlPictureAndXmlImageCandidates,
            offersWithIgnoredMedia: inspectionReport.mediaReport.offersWithIgnoredMedia,
          },
          variantReport: inspectionReport.variantReport,
          debugDirPath: env.debugDirPath,
        },
        null,
        2
      )
    );
    return;
  }

  if (!env.ymlFeedPath) {
    throw new Error('Для BACKEND_MODE=build нужен YML_FEED_PATH.');
  }

  const snapshot = buildCatalogSnapshot({
    categories: ymlCatalog.categories,
    offers: ymlCatalog.offers,
    xmlItems,
  });
  const validationReport = validateCatalogSnapshot(snapshot);

  await ensureDir(env.debugDirPath);
  await outputJson(path.join(env.debugDirPath, 'snapshot-validation-report.json'), validationReport, {
    spaces: 2,
  });

  if (!validationReport.isFrontendReady) {
    throw new Error(
      `Catalog snapshot has critical validation errors:\n${validationReport.criticalErrors.join('\n')}`
    );
  }

  const snapshotOutPaths = getSnapshotOutPaths(env.snapshotOutPath, env.frontendSnapshotOutPath);

  for (const snapshotOutPath of snapshotOutPaths) {
    await outputJson(snapshotOutPath, snapshot, { spaces: 2 });
  }

  console.log(`Catalog snapshot written to ${snapshotOutPaths.join(', ')}`);
  console.log(JSON.stringify({ snapshotValidation: validationReport }, null, 2));
};

main().catch((error: unknown) => {
  if (error instanceof Error) {
    console.error(error.message);
  } else {
    console.error('Unknown backend error');
  }

  process.exitCode = 1;
});
