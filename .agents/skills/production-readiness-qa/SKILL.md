---
name: production-readiness-qa
description: Production engineering workflow combining concise-planning, test-driven-development, lint-and-validate, systematic-debugging, and git-pushing for InteractUp Reimagined.
---

# Production Readiness & Engineering Workflow

## 1. Planning (`concise-planning`)
- Every feature or redesign starts with an atomic, verb-first checklist with explicit **In/Out** scope and concrete file targets.

## 2. Test-Driven Behavior (`test-driven-development`)
- Pure business logic (e.g., Cohort Budget Estimator math, Circle Matchmaker scoring, Event Gallery filters, Peer Radar filtering) must have deterministic unit tests written before or alongside implementation.

## 3. Lint & Type Validation (`lint-and-validate`)
- Before any commit or completion claim, run:
  - `npm run lint`
  - `npx tsc --noEmit`
  - `npm run build`
- Report exact exit codes and any unrun checks honestly.

## 4. Systematic Debugging (`systematic-debugging`)
- Never guess or stack quick patches. Reproduce the failure, trace the root cause (e.g., breakpoint width, CSS cascade, or state bug), apply one minimal fix, and re-verify.

## 5. Safe Git Pushing (`git-pushing`)
- Inspect `git status --short --branch` before staging, stage only intended files, and use conventional commit messages (`feat:`, `fix:`, `docs:`, `refactor:`).
