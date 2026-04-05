# General State Window Template

## Purpose
A state window is a compact snapshot of the current reality of one project area.

It exists to show:
- what is true now
- what is stable now
- what is in progress
- what is still uncertain
- what other threads need to know next

## Core rules
- Treat the file as a current snapshot, not as a history log.
- Rewrite outdated information instead of appending old context.
- Keep only high-signal, currently relevant information.
- Do not store discussion history, brainstorming, or detailed change logs here.
- Do not duplicate code diffs, commit history, or iteration tape entries.
- Prefer short, explicit, operational statements.

## What to include
- current phase
- stable facts
- work in progress
- blockers or open questions
- important context for other threads
- likely next step

## What to exclude
- past iteration history
- long explanations of why something was discussed
- detailed implementation logs
- speculative ideas with no current relevance
- obsolete information kept “just in case”

## Update policy
- Update the file after meaningful progress, not after every micro-step.
- Replace stale statements with current ones.
- Keep the structure stable between updates.
- Preserve only what is needed for correct continuation of work.

## Style
- concise
- concrete
- readable
- neutral
- no fluff
- no repeated points

## Size policy
- Keep the file compact.
- Respect the size limits defined by the thematic template.
- If the file grows too much, compress it instead of extending it.

## Relationship with other project memory
- `state-window` = current snapshot
- `iteration-tape` = short record of important accepted decisions
- thread/chat history = discussion and exploration
- code/diffs = implementation detail

## Quality check
Before saving an update, verify:
- Does this file describe the current state, not the past?
- Can another thread understand the area quickly?
- Is there any outdated or duplicated information left?
- Is the file still compact enough to scan in under a minute?