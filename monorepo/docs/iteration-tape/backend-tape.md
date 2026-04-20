## [ITER-001] [tentative] 2026-04-08
Files: backend/src, backend/data, backend/package.json, backend/tsconfig.json
Decision: Backend foundation is organized as a narrow pipeline with separate ingestion, parsing, inspection, normalization, and application layers.
Impact: Further backend work can now evolve around real feed inspection without mixing raw parsing, investigation, and normalized contract logic.

## [ITER-002] [tentative] 2026-04-08
Files: backend/src/application/run-feed-inspection.ts, backend/src/inspection, backend/data/debug
Decision: Feed inspection now emits persistent debug reports for merge coverage, media resolution, and variant-like YML ids.
Impact: Backend merge and media rules can now be refined from generated artifacts instead of ad hoc manual feed reading.

## [ITER-003] [tentative] 2026-04-20
Files: backend/src/normalization/offer-identity.ts, backend/src/normalization/merge-offers.ts, backend/src/inspection
Decision: YML variant offer ids are now interpreted as `baseId-variantId`, and merge falls back from exact id to XML base article.
Impact: Real-feed merge coverage increased from exact-only 162/738 offers to 570/738 matched offers, while product/variant modeling remains intentionally unresolved.

## [ITER-004] [tentative] 2026-04-20
Files: backend/src/normalization/group-xml-items.ts, backend/src/normalization/normalize-media.ts, backend/src/inspection
Decision: XML `Номенклатура` entries are grouped by `Артикул` before enrichment, preserving duplicate-entry colors, media, properties, and links.
Impact: XML duplicate data is no longer dropped by `Map(article -> item)`; latest inspect shows XML media overlaps YML image-bearing offers and does not add images for empty YML `picture` offers.
