# Backend Current State

Current phase: backend pipeline can parse real supplier feeds and generate a frontend-shaped `CatalogSnapshot`, but the snapshot still has known data-quality gaps.

What is already true now:
- Backend is structured as a data pipeline, not as a CRUD platform.
- The codebase now has explicit backend stages for `ingestion`, `parsing`, `inspection`, `normalization`, and `application`.
- `inspect` mode now persists structured debug reports for merge coverage, media resolution, and variant-like YML ids into `backend/data/debug`.
- Merge now supports both exact offer-id matches and variant offer fallback by base id, for example `021494-1982 -> 021494`.
- XML entries are now grouped by `Артикул` before merge/enrichment, so duplicate XML `Номенклатура` entries no longer collapse into a single arbitrary item.
- YML is currently the strongest candidate for category tree, offer list, availability, and base pricing.
- XML is currently the strongest candidate for enrichment: attributes, brand extraction, and media fallback.
- Product image coverage is constrained by feed data: latest inspect shows 117 resolved main images, all from YML `picture`; XML image candidates exist for 85 offers, but all 85 already have YML pictures. No inspected offer currently has empty YML `picture` plus usable XML image candidates.
- Snapshot build now preserves YML ids with leading zeroes, so product `categoryId` values link to generated categories instead of falling back to `uncategorized`.
- Product slugs are unique at snapshot level; duplicate URL slugs from variant offers are disambiguated with product ids.
- Build mode writes `snapshot-validation-report.json` into `backend/data/debug` to make frontend-readiness issues visible.
- Backend now has explicit catalog build/export scripts: `catalog:build` writes the backend snapshot, and `catalog:export-frontend` writes one generated snapshot to both the backend snapshot file and `frontend/public/data/products.json`.
- Snapshot export is gated by critical validation errors: empty products/categories, unknown product categories, or duplicate product slugs. Missing images/descriptions/brands and zero prices are currently warnings.

What is still unstable or unclear:
- Final product/variant modeling is still unresolved. Current merge can attach variant offers to XML base items, but it does not yet decide whether variants should become separate products or grouped variants.
- `oldPrice` semantics are unclear and should not be treated as stable yet.
- Description, category-to-SEO mapping, and final product SEO generation rules are still open.
- Latest validation still shows feed/content gaps: many products lack images/descriptions, 205 products lack brand, and 8 products have zero price.

What frontend and orchestration should assume:
- A backend foundation exists now, but the normalized output is still provisional.
- The current `CatalogSnapshot` shape is frontend-compatible, but not yet a finalized product contract.
- Media fallback logic exists, but current real feed data does not provide XML image fallback for offers with empty YML `picture`.
- Backend now has a safer path for making merge/media decisions based on generated debug artifacts instead of one-off manual feed reading.

Most likely next backend step:
- decide whether the first frontend integration can consume one YML offer as one product;
- run frontend against the exported real supplier snapshot and collect UI/contract breakages;
- treat missing images/descriptions/brands as feed-quality gaps unless product requirements demand fallback content.
