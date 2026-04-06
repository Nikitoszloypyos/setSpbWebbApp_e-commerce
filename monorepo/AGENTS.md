# AGENTS.md

## 1. Project type

This repository contains a small electric mobility catalog / landing project.

Core product areas:
- electric scooters
- tricycles
- larger electric vehicles

This project is **not** a heavy e-commerce platform.

Treat it as:
- catalog
- SEO-oriented content structure
- lead generation via request form
- lightweight authentication
- admin support

Do not treat it as:
- marketplace
- enterprise commerce platform
- checkout-heavy online store

---

## 2. Core architecture

### Source of truth
The source of truth for catalog data is the external supplier feed.

Expected flow:

external feed -> fetch -> parse -> validate -> normalize -> stable internal output -> frontend consumption

### Backend role
The backend is primarily a **data pipeline**.

Main backend focus:
- feed fetching
- XML/YML inspection
- parsing
- validation
- normalization
- stable output preparation
- cache / refresh logic
- minimal interfaces required by the product

Do not turn the backend into a heavy CRUD platform unless that becomes explicitly necessary.

### Frontend role
The frontend must consume a **stable internal contract**, not raw supplier feed structures.

Frontend stack:
- TypeScript
- React
- Vite
- React Router DOM
- Zustand
- TanStack Query
- Tailwind CSS
- Feature-Sliced Design

### Rendering direction
Prefer:
- SSG / prerender / hydration
- minimal server complexity
- SEO-aware structure

Do not default to full SSR or Next.js unless clearly justified.

### Commerce model
Orders are treated as **lead forms / requests**, not full checkout purchases.

Do not introduce heavy commerce mechanics unless explicitly required later.

---

## 3. Current priority

Current priority order:

1. inspect real supplier feed structure
2. define normalized internal model
3. implement backend/data pipeline
4. define stable frontend contract
5. build frontend on top of that contract
6. refine SEO/admin later

Until stable data contracts exist, frontend should not outrun backend/data-model reality.

---

## 4. Active Codex workflow

Current working roles:
- orchestrator
- backend implementer
- frontend implementer
- backend decisions report
- frontend decisions report

Optional / non-core roles may exist later, but they are not part of the primary workflow now.

### Code-writing roles
Only these roles may modify product code:
- backend implementer
- frontend implementer

### Non-coding roles
These roles must not modify product code:
- orchestrator
- backend decisions report
- frontend decisions report

---

## 5. Project memory model

This project uses two documentation layers:

### `docs/state-window/`
Current snapshots of project reality.

Files:
- `backend-current-state.md`
- `frontend-current-state.md`
- `architecture-current-state.md`

Purpose:
- show what is true now
- show what is stable now
- show what is in progress
- show what is still uncertain

### `docs/iteration-tape/`
Compact tape of important accepted shifts.

Files:
- `backend-tape.md`
- `frontend-tape.md`
- `architecture-tape.md`

Purpose:
- record meaningful decisions
- record important accepted direction changes
- record stable, tentative, or deprecated shifts

---

## 6. Source-of-truth order

When working in this repository, prioritize:

1. current repository state
2. `AGENTS.md`
3. relevant `docs/state-window/*`
4. relevant `docs/iteration-tape/*`
5. current task context

Do not invent architecture that contradicts repository reality or project memory files.

If something is unclear, state the uncertainty explicitly.

---

## 7. Reading model for roles

Before starting meaningful work, a role should read:
- `AGENTS.md`
- its relevant state-window file
- `architecture-current-state.md`
- its relevant iteration-tape file when needed

Use only the relevant project memory for the task.
Do not pull in unrelated context unnecessarily.

---

## 8. Documentation update rules

Update project memory when meaningful progress happens.

### Update `state-window` when:
- current reality changed
- something became stable
- something entered active work
- blockers or open questions changed

`state-window` files must remain compact current snapshots, not history logs.

### Update `iteration-tape` when:
- a meaningful decision was accepted
- a direction changed
- a contract changed
- an important temporary solution was adopted
- a previous direction became deprecated

`iteration-tape` entries must remain short and high-signal.

---

## 9. Engineering rules

- Prefer narrow, task-relevant changes.
- Do not perform broad unrelated refactors.
- Do not casually rewrite architecture.
- Keep backend/frontend contracts stable.
- If a contract changes, reflect it in project memory.
- Prefer simple explicit structures over premature abstraction.
- Preserve the current project direction unless explicitly changed.

Avoid by default:
- heavy REST platform design
- premature DB-first catalog architecture
- overcomplicated auth
- premature SEO system hardcoding
- frontend work built on unstable backend assumptions
- silent contract drift

---

## 10. Backend rules

Backend work must focus on:
- feed ingestion
- parsing
- validation
- normalization
- stable output
- update/cache strategy

Backend must:
- separate raw feed shape from internal model
- make normalization explicit
- design for messy supplier data
- avoid leaking raw supplier structure into frontend-facing logic

---

## 11. Frontend rules

Frontend work must focus on:
- clean app structure
- route boundaries
- FSD boundaries
- stable consumption of normalized backend data
- justified use of Query and Zustand

Frontend must not:
- depend on raw feed structures
- invent hidden backend contracts
- overbuild UI before stable contract/design direction exists

---

## 12. Worktree policy

Default early-stage mode:

---

## 13. Thread operating model

The project uses a split thread model.

### Main orchestration thread
The orchestration thread is the main project-control thread.

Use it for:
- task assignment
- milestone coordination
- backend/frontend alignment
- compressed project-level progress summaries
- decision points that require user input

The orchestration thread should not become a deep technical implementation log.

### Specialized implementation threads
Specialized threads are used for focused implementation work.

Examples:
- backend implementation thread
- frontend implementation thread

Use them for:
- detailed implementation work
- technical reasoning
- localized problem solving
- deeper progress notes within that domain

These threads may contain more detail than the orchestration thread.

### Summary model
Project communication should follow this pattern:
- orchestration thread = compressed cross-project summary
- specialized thread = deeper domain-specific implementation detail
- docs/state-window = current reality
- docs/iteration-tape = accepted meaningful shifts

Do not duplicate large technical logs across all threads.
Use project memory files as the main bridge between threads.

---

## 13. External documentation and groundTruth

Use external documentation carefully.

Source priority remains:
1. current repository state
2. AGENTS.md
3. relevant docs/state-window/*
4. relevant docs/iteration-tape/*
5. groundTruth for up-to-date external documentation when local project sources are insufficient

Use groundTruth when:
- the question depends on current external library or framework documentation
- the tool or API may have changed
- implementation details require verified up-to-date external reference
- the repository does not contain enough reliable information

Rules:
- do not use external documentation as a replacement for project memory
- do not silently override repository decisions with external recommendations
- when local project reality and external documentation differ, state the mismatch explicitly
- treat groundTruth as the preferred external source when external verification is needed

- local workflow first

Use separate worktrees only when:
- backend and frontend need parallel isolated work
- risky or experimental changes need isolation
- local work would otherwise conflict

Do not create worktrees for every small task.

---

## 14. Open areas

These areas are still evolving:
- exact supplier format details
- final normalized domain model
- exact frontend data contract
- DB necessity and scope
- SEO/admin modeling
- auth role model
- future SSR necessity

Do not present these as fully settled unless project memory explicitly says so.

---

## 15. Default behavior when uncertain

When uncertain:
- prefer small safe steps
- prefer explicit assumptions
- prefer repository reality over guesswork
- prefer updating project memory over relying on hidden chat context
- prefer incremental evolution over architectural reinvention
