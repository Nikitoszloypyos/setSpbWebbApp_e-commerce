# Architecture Iteration Tape Template

This template extends `general-iteration-tape-template.md`.

## Thematic focus
The architecture iteration tape records meaningful accepted shifts at the whole-system level.

Main focus:
- project shape and system type
- source-of-truth model
- backend ↔ frontend boundary
- rendering / SEO direction
- role of backend in the system
- role of frontend in the system
- major architectural risks and accepted tradeoffs
- global temporary decisions with cross-cutting impact

## What counts as a significant architecture iteration
Add an entry when the project accepts or changes something that affects at least one of these:
- overall project type and direction
- source-of-truth assumptions
- major system boundaries
- frontend/backend responsibility split
- SEO/rendering strategy
- persistence/storage strategy at a system level
- auth/admin model at a system level
- any accepted cross-cutting compromise that other areas must respect

## What kind of impact should be recorded
Impact should be described in terms of:
- effect on overall project direction
- effect on backend and frontend alignment
- effect on future refactoring constraints
- effect on unresolved project risks

## What should usually NOT become an entry
Do not record:
- local implementation details
- backend-only or frontend-only changes without system-level effect
- repeated restatements of already accepted architecture
- abstract ideas not tied to repository reality
- discussion that did not produce a working decision

## Reading priority
When any major thread starts important work, it should read:
- `docs/state-window/architecture-current-state.md`
- the last 5 significant architecture entries
- then the last 5 relevant entries from its own thematic tape

## Entry interpretation guidance
Prefer:
- cross-cutting meaning
- system-level boundaries
- project-shaping decisions
- major accepted tradeoffs

Avoid:
- mixing this tape with backend or frontend local history
- turning this file into a long ADR document
- logging every important-looking thought

## Target signal
A future reader should quickly understand:
- what kind of system the project currently is
- what global assumptions are safe
- what major decisions are still tentative
- what backend and frontend must align with