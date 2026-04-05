# Backend State Window Template

This template extends `general-state-window-template.md`.

## Thematic focus
The backend state window must describe the current state of the backend primarily as a data pipeline.

Main focus:
- supplier feed ingestion
- XML/YML structure understanding
- parsing
- validation
- normalization
- internal data model
- output contract for frontend
- cache / refresh logic
- minimal backend responsibilities beyond the pipeline

## What must be visible here
- what stage the backend is currently in
- what is already stable in the pipeline
- what is currently known about the supplier feed
- what is currently stable in the normalized model
- what is still uncertain or blocked
- what frontend must know right now
- what the next backend step most likely is

## What counts as stable in this window
Examples of stable backend facts:
- parsing direction is chosen
- normalized product shape is partially or fully fixed
- raw feed and internal model are clearly separated
- output contract boundaries are defined
- update cadence or snapshot strategy is decided

## What counts as an open issue in this window
Examples:
- unclear XML/YML field meaning
- unstable supplier data quality
- unresolved image/media mapping
- unclear category normalization
- unresolved storage/caching strategy
- unresolved backend/auth/admin boundary

## What other threads should be able to learn from this file
Other threads should quickly understand:
- what backend truths they can rely on
- what is still unsafe to assume
- whether frontend can already consume a stable contract
- whether architecture assumptions have shifted

## What to avoid
Do not turn this file into:
- a file list
- a commit log
- a parser implementation diary
- a long feed-research report
- a full API spec

## Size policy
Target size: 200-450 words.
Keep it dense and operational.