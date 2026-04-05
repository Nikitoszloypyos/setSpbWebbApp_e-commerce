# General Iteration Tape Template

## Purpose
An iteration tape is a compact record of important accepted shifts in one project area.

It exists to preserve:
- meaningful decisions
- important architectural or implementation direction changes
- accepted temporary solutions
- deprecated or superseded approaches

It is not a state snapshot.
It is not a discussion log.
It is not a detailed changelog.

## Core rules
- Treat the file as a short historical tape of meaningful iterations.
- Append new entries only when a change is significant enough to matter later.
- Do not record every micro-step.
- Do not store brainstorming, open discussion, or raw debugging notes here.
- Keep each entry compact and high-signal.
- Prefer accepted reality over speculative thought.

## What to include
Each entry should capture:
- iteration identifier
- status
- date
- files affected
- decision
- impact

## Statuses
Use only these statuses unless explicitly extended:
- `stable` — accepted and currently reliable
- `tentative` — accepted for now, but still subject to revision
- `deprecated` — no longer recommended as the current direction

## Entry policy
Add an entry only when at least one of the following is true:
- a new technical direction was accepted
- a contract changed
- an architectural boundary changed
- a temporary solution was explicitly adopted
- a previous direction was deprecated
- a decision is important for future debugging, refactoring, or coordination

## What to exclude
Do not include:
- routine edits
- small implementation details with no future significance
- long explanations
- repeated information already captured in recent entries
- unresolved discussion that has not produced a decision

## Style
- concise
- explicit
- operational
- low-noise
- no storytelling
- no repeated context blocks

## Entry size
A single entry should usually stay within 2-5 short lines.

## Relationship with other project memory
- `state-window` = current reality now
- `iteration-tape` = short history of meaningful accepted shifts
- thread/chat history = exploration and discussion
- code/diffs = implementation details

## Recommended entry format

## [ITER-XXX] [status] YYYY-MM-DD
Files: path/to/file, path/to/file
Decision: One short sentence.
Impact: One short sentence.

## Quality check
Before adding an entry, verify:
- Is this important enough to matter later?
- Is this a decision or accepted shift, not a discussion?
- Is the entry compact?
- Does it help future debugging, refactoring, or coordination?