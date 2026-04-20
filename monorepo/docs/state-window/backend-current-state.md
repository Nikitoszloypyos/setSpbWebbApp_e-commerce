# Backend Current State

Current phase: backend foundation has been created, but the real supplier-driven pipeline is still in early discovery and validation mode.

What is already true now:
- Backend is structured as a data pipeline, not as a CRUD platform.
- The codebase now has explicit backend stages for `ingestion`, `parsing`, `inspection`, `normalization`, and `application`.
- `inspect` mode now persists structured debug reports for merge coverage, media resolution, and variant-like YML ids into `backend/data/debug`.
- Merge now supports both exact offer-id matches and variant offer fallback by base id, for example `021494-1982 -> 021494`.
- XML entries are now grouped by `Артикул` before merge/enrichment, so duplicate XML `Номенклатура` entries no longer collapse into a single arbitrary item.
- YML is currently the strongest candidate for category tree, offer list, availability, and base pricing.
- XML is currently the strongest candidate for enrichment: attributes, brand extraction, and media fallback.
- Product image coverage is constrained by feed data: latest inspect shows 117 resolved main images, all from YML `picture`; XML image candidates exist for 85 offers, but all 85 already have YML pictures. No inspected offer currently has empty YML `picture` plus usable XML image candidates.

What is still unstable or unclear:
- Final product/variant modeling is still unresolved. Current merge can attach variant offers to XML base items, but it does not yet decide whether variants should become separate products or grouped variants.
- `oldPrice` semantics are unclear and should not be treated as stable yet.
- Description, category-to-SEO mapping, and final product SEO generation rules are still open.

What frontend and orchestration should assume:
- A backend foundation exists now, but the normalized output is still provisional.
- The current normalization layer is only a safe starting point and must not yet be treated as a frozen contract.
- Media fallback logic exists, but current real feed data does not provide XML image fallback for offers with empty YML `picture`.
- Backend now has a safer path for making merge/media decisions based on generated debug artifacts instead of one-off manual feed reading.

Most likely next backend step:
- decide whether to keep one YML offer as one normalized product for now, or introduce a grouped product + variants model;
- only after that, tighten snapshot output and frontend contract assumptions;
- treat missing images as feed-quality gaps unless a later supplier feed exposes additional media.
