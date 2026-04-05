# Frontend State Window Template

This template extends `general-state-window-template.md`.

## Thematic focus
The frontend state window must describe the current state of frontend architectural readiness, not a wishlist of UI ideas.

Main focus:
- app structure
- route boundaries
- FSD layer readiness
- stable data consumption assumptions
- dependence on backend contract
- dependence on design/mockups
- readiness of reusable catalog primitives
- justified state management choices

## What must be visible here
- how far frontend can realistically move right now
- what backend contract is already stable enough to build against
- what frontend assumptions are already safe
- what is still blocked by missing design or missing backend contract
- what architecture choices are already forming
- what backend and orchestration should know
- what the next frontend step most likely is

## What counts as stable in this window
Examples of stable frontend facts:
- route structure direction is chosen
- FSD boundary direction is accepted
- data should come only from normalized backend contract
- certain state belongs in Query or Zustand
- some entities/widgets/pages can already be shaped safely

## What counts as an open issue in this window
Examples:
- missing final design/mockups
- unstable product/filter contract
- unresolved SEO rendering constraints
- uncertain page composition
- temporary state strategy pending backend clarification

## What other threads should be able to learn from this file
Other threads should quickly understand:
- what frontend can already implement safely
- what frontend must postpone
- where frontend depends on backend clarification
- where architecture may still shift

## What to avoid
Do not turn this file into:
- a list of future screens
- a UI brainstorming note
- a React theory note
- a long design narrative
- a frontend changelog

## Size policy
Target size: 200-450 words.
Keep it practical and constraint-aware.