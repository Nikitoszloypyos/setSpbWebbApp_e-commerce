# Backend Iteration Tape Template

This template extends `general-iteration-tape-template.md`.

## Thematic focus
The backend iteration tape records meaningful accepted shifts in the backend as a data pipeline.

Main focus:
- supplier feed ingestion strategy
- XML/YML parsing direction
- validation rules
- normalization logic
- internal data model boundaries
- output contract direction
- cache / refresh strategy
- minimal backend responsibility boundaries

## What counts as a significant backend iteration
Add an entry when the backend accepts or changes something that affects at least one of these:
- raw feed parsing approach
- normalized domain model structure
- mapping rules from supplier data to internal entities
- frontend-facing data shape
- storage / snapshot / refresh approach
- backend scope boundaries
- meaningful temporary backend workaround

## What kind of impact should be recorded
Impact should be described in terms of:
- effect on frontend data consumption
- effect on normalized model stability
- effect on future backend work
- effect on architectural assumptions when relevant

## What should usually NOT become an entry
Do not record:
- minor parser cleanup
- small refactors with no contract or model impact
- utility changes with no architectural meaning
- routine endpoint implementation details
- debugging notes that did not result in a decision

## Reading priority
When a backend-related thread starts work, it should read:
- `docs/state-window/backend-current-state.md`
- `docs/state-window/architecture-current-state.md`
- the last 5 significant backend entries
- if needed, the last 5 architecture entries

## Entry interpretation guidance
Prefer:
- model-level meaning
- contract-level meaning
- responsibility-boundary meaning

Avoid:
- low-level code commentary
- implementation diary style

## Target signal
A future reader should quickly understand:
- what backend direction was accepted
- what is still tentative
- what frontend or architecture must adapt to