# Contributing Guide

## Branching strategy
- Never work directly on `main`.
- Create one branch per feature or fix with prefix `codex/`.
- Example names:
  - `codex/landing-page`
  - `codex/auth-flow`
  - `codex/resume-bot-improvements`

## Delivery flow
1. Sync latest `main`.
2. Create a new feature branch.
3. Commit small logical changes with clear messages.
4. Push branch and open a pull request into `main`.
5. Wait for GitHub Actions CI to pass.
6. Merge only after CI is green and review is complete.

## Pull request checklist
- Frontend builds (`frontend`).
- Backend dependencies install (`backend`).
- No secrets committed (`.env` files excluded).
- Changes are scoped to one feature.
