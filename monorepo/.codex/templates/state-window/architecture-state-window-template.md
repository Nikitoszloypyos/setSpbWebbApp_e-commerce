# Architecture State Window Template

This template extends `general-state-window-template.md`.

## Thematic focus
The architecture state window must describe the current system-level picture of the project.

Main focus:
- current project phase
- major architectural assumptions
- source-of-truth model
- backend ↔ frontend boundary
- current role of backend
- current role of frontend
- SEO/rendering direction
- current major risks and unresolved zones

## What must be visible here
- what type of system this project currently is
- what architectural assumptions are already working assumptions
- how backend and frontend currently connect
- what parts of the system are stable enough to build around
- what parts remain intentionally open
- what the current main risks are
- what the next architectural focus most likely is

## What counts as stable in this window
Examples of stable architectural facts:
- project is catalog + SEO + lead generation, not heavy e-commerce
- supplier feed remains the source of truth
- backend is primarily a data pipeline
- frontend consumes normalized data instead of raw supplier structure
- SSG/prerender is preferred over immediate SSR

## What counts as an open issue in this window
Examples:
- whether a DB is needed and for what
- exact contract shape for all frontend needs
- SEO admin model
- local overrides model
- final auth role model
- future SSR necessity

## What other threads should be able to learn from this file
Other threads should quickly understand:
- what overall project direction is currently valid
- what assumptions are safe to preserve
- what open questions should not be treated as resolved
- where major cross-cutting risk still exists

## What to avoid
Do not turn this file into:
- a full project report
- a merged copy of backend and frontend state files
- a long architecture essay
- a historical log of all decisions

## Size policy
Target size: 250-550 words.
Keep it high-level, current, and decisive.