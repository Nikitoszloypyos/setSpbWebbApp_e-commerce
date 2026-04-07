## [ITER-001] [tentative] 2026-04-08
Files: backend/src, backend/data, backend/package.json, backend/tsconfig.json
Decision: Backend foundation is organized as a narrow pipeline with separate ingestion, parsing, inspection, normalization, and application layers.
Impact: Further backend work can now evolve around real feed inspection without mixing raw parsing, investigation, and normalized contract logic.

## [ITER-002] [tentative] 2026-04-08
Files: backend/src/application/run-feed-inspection.ts, backend/src/inspection, backend/data/debug
Decision: Feed inspection now emits persistent debug reports for merge coverage, media resolution, and variant-like YML ids.
Impact: Backend merge and media rules can now be refined from generated artifacts instead of ad hoc manual feed reading.
