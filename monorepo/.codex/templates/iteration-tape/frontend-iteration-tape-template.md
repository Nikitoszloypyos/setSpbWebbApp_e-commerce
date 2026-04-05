# Frontend Iteration Tape Template

This template extends `general-iteration-tape-template.md`.

## Thematic focus
The frontend iteration tape records meaningful accepted shifts in frontend architecture and frontend-side data usage.

Main focus:
- route structure
- FSD boundaries
- entity / feature / widget decomposition
- data consumption strategy
- Query / Zustand responsibility split
- frontend constraints caused by backend contract
- frontend temporary solutions caused by missing design or unstable contract
- SEO-related rendering assumptions when relevant

## What counts as a significant frontend iteration
Add an entry when the frontend accepts or changes something that affects at least one of these:
- route boundaries
- FSD layer boundaries
- entity modeling in UI
- server-state vs client-state split
- dependence on backend contract shape
- important temporary architectural workaround
- important rendering assumption tied to SEO or delivery model

## What kind of impact should be recorded
Impact should be described in terms of:
- effect on frontend implementation direction
- effect on dependency on backend
- effect on future UI/app structure
- effect on architectural assumptions when relevant

## What should usually NOT become an entry
Do not record:
- local UI polish
- styling-only changes
- minor component cleanup
- isolated view tweaks
- design brainstorming with no accepted direction
- routine implementation details with no architectural consequence

## Reading priority
When a frontend-related thread starts work, it should read:
- `docs/state-window/frontend-current-state.md`
- `docs/state-window/architecture-current-state.md`
- the last 5 significant frontend entries
- if needed, the last 5 architecture entries

## Entry interpretation guidance
Prefer:
- architecture-level frontend meaning
- contract dependency meaning
- readiness and constraint meaning

Avoid:
- turning the tape into a UI changelog
- turning the tape into React theory notes
- mixing accepted direction with unconfirmed design wishes

## Target signal
A future reader should quickly understand:
- what frontend direction is already accepted
- what still depends on backend or design
- what parts are only tentative
- what architectural consequences follow from the decision