# AGENTS.md — Curaçao Connect Pro

## Mission

Build Curaçao Connect Pro as a professional, secure, scalable tourism SaaS platform.

## Source of Truth

Read these files before making changes:

1. `CLAUDE.md`
2. `MASTER_PLAN.md`
3. `PROJECT_PLAN.md`
4. `TECH_ARCHITECTURE.md`
5. `SCHEDULE.md`
6. `FILES_STRUCTURE.md`
7. `INSTRUCTIONS_FOR_EXECUTOR.md`

## Operating Rules

- Do not invent integrations.
- Do not commit secrets.
- Do not push directly to `main`.
- Work on a feature branch.
- Inspect before editing.
- Keep changes scoped and reviewable.
- Use TypeScript strict mode.
- Avoid `any`.
- Validate external inputs with Zod.
- Add tests for business logic.
- Run lint, typecheck, test, and build before completion.
- Update documentation when behavior changes.
- Update `SCHEDULE.md` when a scheduled task is completed.
- One feature equals one file under `docs/features/`.

## MVP Priorities

1. Business onboarding
2. Business listings
3. Subscription flow
4. Travel-agent referral attribution
5. Commission ledger
6. AI concierge
7. WhatsApp integration

Anything outside these priorities should be marked post-MVP.

## Workspace Commands

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```
