# Backend Current State

Current phase: backend foundation has been created, but the real supplier-driven pipeline is still in early discovery and validation mode.

What is already true now:
- Backend is structured as a data pipeline, not as a CRUD platform.
- The codebase now has explicit backend stages for `ingestion`, `parsing`, `inspection`, `normalization`, and `application`.
- `inspect` mode now persists structured debug reports for merge coverage, media resolution, and variant-like YML ids into `backend/data/debug`.
- YML is currently the strongest candidate for category tree, offer list, availability, and base pricing.
- XML is currently the strongest candidate for enrichment: attributes, brand extraction, and media fallback.
- Product images are still not safe to treat as a single-source concern. YML `picture` is often empty; XML `ФотоДругие` may contain non-image files such as PDFs.

What is still unstable or unclear:
- Final merge strategy for XML and YML is not fully accepted yet.
- Variant handling is unresolved. Some YML offer ids look variant-like (for example ids with suffixes), while XML may represent color differently.
- `oldPrice` semantics are unclear and should not be treated as stable yet.
- Description, category-to-SEO mapping, and final product SEO generation rules are still open.

What frontend and orchestration should assume:
- A backend foundation exists now, but the normalized output is still provisional.
- The current normalization layer is only a safe starting point and must not yet be treated as a frozen contract.
- Media handling requires additional feed inspection before it becomes stable.
- Backend now has a safer path for making merge/media decisions based on generated debug artifacts instead of one-off manual feed reading.

Most likely next backend step:
- place real feed samples into `backend/data/raw` and run `inspect` against them;
- review `backend/data/debug` reports to confirm merge coverage and image fallback behavior;
- only then tighten merge keys and media fallback rules.
