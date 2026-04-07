import path from 'node:path';
import fsExtra from 'fs-extra';
import { buildMediaReport } from '../inspection/build-media-report.js';
import { buildMergeReport } from '../inspection/build-merge-report.js';
import { buildVariantReport } from '../inspection/build-variant-report.js';
import { inspectXmlShape } from '../inspection/inspect-xml-shape.js';
import { inspectYmlShape } from '../inspection/inspect-yml-shape.js';
import type { FeedInspectionReport, ParsedXmlItem, ParsedYmlCategory, ParsedYmlOffer } from '../shared/types.js';

const { ensureDir, outputJson } = fsExtra;

export const runFeedInspection = async (params: {
  debugDirPath: string;
  xmlItems: ParsedXmlItem[];
  categories: ParsedYmlCategory[];
  offers: ParsedYmlOffer[];
}): Promise<FeedInspectionReport> => {
  const summary = {
    xml: params.xmlItems.length > 0 ? inspectXmlShape(params.xmlItems) : null,
    yml: params.offers.length > 0 ? inspectYmlShape(params.categories, params.offers) : null,
  };

  const mergeReport = buildMergeReport(params.offers, params.xmlItems);
  const mediaReport = buildMediaReport(params.offers, params.xmlItems);
  const variantReport = buildVariantReport(params.offers, params.xmlItems);

  const report: FeedInspectionReport = {
    generatedAt: new Date().toISOString(),
    summary,
    mergeReport,
    mediaReport,
    variantReport,
  };

  await ensureDir(params.debugDirPath);
  await outputJson(path.join(params.debugDirPath, 'inspection-summary.json'), summary, { spaces: 2 });
  await outputJson(path.join(params.debugDirPath, 'merge-report.json'), mergeReport, { spaces: 2 });
  await outputJson(path.join(params.debugDirPath, 'media-report.json'), mediaReport, { spaces: 2 });
  await outputJson(path.join(params.debugDirPath, 'variant-report.json'), variantReport, { spaces: 2 });
  await outputJson(path.join(params.debugDirPath, 'feed-inspection-report.json'), report, { spaces: 2 });

  return report;
};
