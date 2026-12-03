# NutGPUHub

NutGPUHub lets university students reserve one-hour time slots on GPU machines and lets machine operators manage availability for their assigned machines.

**Course:** CPE 334, Semester 1/2026 · **Theme:** 1. Appointment and Scheduling System · **Repository:** https://github.com/Kawi-HBLI/NutGPUHub · **Releases:** `sprint-1`, `sprint-2`, `d2-candidate`, `final` on `main` · **Demo:** https://nutgpuhub-656822189084.asia-southeast1.run.app

## Team

| Name | GitHub |
|---|---|
| Tanadet Nuchaikaew | `Kawi-HBLI` |
| Thawat Boonsuk | `Chessuker` |

Student IDs are listed in the submitted PDF, not in this public repository.

## Status

| Feature | What it does | Status |
|---|---|---|
| F-01 to F-04 | Sign in, operators open slots, students book, both see saved bookings | Released in `sprint-1` |
| F-05 | A student cancels an upcoming booking | Released in `sprint-2` |
| F-06 | A student moves a booking to another free slot | Released in `sprint-2` |
| F-07 | An operator closes an unbooked slot | Released in `sprint-2` |
| F-08 | An operator sees open, booked and bookable counts for a date range | Released in `final`: API, Summary card, browser test (AC-51) and counts from one snapshot |

The final release and its deployed check are recorded in the [Sprint 3 verification](docs/sprints/sprint-3/verification.md#final-release); what is left is in the [Sprint 3 remaining work](docs/sprints/sprint-3/remaining-work.md).

## Branches

Each sprint has a staging branch (`sprint-1-staging`, `sprint-2-staging`, `sprint-3-staging`). Feature branches start from the current staging branch. Tanadet opens each PR; Thawat reviews and merges it into staging. An accepted staging release merges into `main` through a release PR, which deploys the demo.

## Documents

See the verification records for execution results and coverage status.

| Document | Review focus |
|---|---|
| [Software Requirements Specification](docs/srs.md) | Product scope, roles, and business rules |
| [Feature inventory](docs/features.md) | Feature scope and dependencies |
| [Requirements traceability](docs/traceability.md) | Requirements, features, sprints, and planned verification |
| [System-Level SDS](docs/system-sds.md) | Architecture, data, access rules, and deployment plan |
| [Three-sprint plan](docs/sprints/plan.md) | Checkpoints and completion outcomes |
| [Sprint 1 feature contracts](docs/sprints/sprint-1/feature-contracts.md) | Screens, API behavior, acceptance criteria, and definition of done |
| [Sprint 1 test specification](docs/sprints/sprint-1/test-specification.md) | Preconditions, actions, and expected results |
| [Sprint 1 issue drafts](docs/sprints/sprint-1/issue-drafts.md) | Work order, verification, and PR review handoff |
| [Work tracking](docs/work-tracking.md) | Issue links, labels, milestones, ownership and dependencies |
| [Sprint 1 verification](docs/sprints/sprint-1/verification.md) | AC-to-actual-test mapping, tested commits and explicit gaps |
| [Deliverable 1 checklist](docs/sprints/sprint-1/submission-checklist.md) | Complete A-F content, release evidence and private PDF submission gates |
| [UI-01 verification](docs/sprints/sprint-1/ui-verification.md) | Shared visual system, before/after screenshots, keyboard/contrast checks and UI regression results |
| [Sprint 2 feature contracts](docs/sprints/sprint-2/feature-contracts.md) and [test specification](docs/sprints/sprint-2/test-specification.md) | F-05 to F-07 behavior, AC-24 to AC-44 and their tests |
| [Sprint 2 verification](docs/sprints/sprint-2/verification.md) | TDD runs, AC results and the deployed release check |
| [Sprint 2 change register](docs/sprints/sprint-2/change-register.md) | Changes, defects and baseline revisions since Sprint 1 |
| [Sprint 3 feature contracts](docs/sprints/sprint-3/feature-contracts.md) and [test specification](docs/sprints/sprint-3/test-specification.md) | F-08 behavior, AC-45 to AC-51 and their tests |
| [Sprint 3 verification](docs/sprints/sprint-3/verification.md) | F-08 TDD runs, AC results and mutation checks |
| [Sprint 3 remaining work](docs/sprints/sprint-3/remaining-work.md) | Status and the work left for the final release |

Use the [project board](https://github.com/users/Kawi-HBLI/projects/6), [Issues](https://github.com/Kawi-HBLI/NutGPUHub/issues) and [milestones](https://github.com/Kawi-HBLI/NutGPUHub/milestones) to follow current work. The original nine FR IDs stay stable; dotted subrequirements explain their observable behavior without adding new features.

## Run locally

Use Node.js 24 and PostgreSQL. Create separate development and test databases and give the configured database user access to each. From the repository root, copy `.env.example` to `.env`, update both database URLs, and set a private `DEMO_PASSWORD` for the prepared accounts.

The student workspace now lists available hourly GPU slots by Bangkok date. A successful booking has an **Open saved booking** link that can be reloaded. Booking ownership and concurrent reservations are checked by the API and database. See [F-03 verification](docs/sprints/sprint-1/f03-verification.md) for the test evidence.

```powershell
Copy-Item .env.example .env
npm ci
npm run db:generate
npm run db:migrate
npm run db:seed
```

Run `npm run dev:api` in one terminal and `npm run dev:web` in another. Open `http://localhost:5173` and use `student-a` or `operator-a` with the password you set. The seed also prepares `student-b` and `operator-b`, and the GPU machines `GPU-01` (assigned to `operator-a`) and `GPU-02` (assigned to `operator-b`). Sign in as an operator to open one-hour slots on an assigned machine.

`npm run verify:dev` checks development routing without a database or demo password. It loads the real Vite proxy matching rules, directs them to an isolated local HTTP backend, and checks that `/api.ts` is JavaScript while `/api/v1/auth/me` still reaches that backend. Both test servers use temporary OS-assigned ports, so a running development server can stay open. This check also runs in `npm test`; see the [development proxy verification](docs/sprints/sprint-1/dev-proxy-verification.md).

To serve the built UI and API from one local address, run `npm run build`, set `APP_ORIGIN` in `.env` to `http://localhost:3000`, and run `npm start`. Restore `http://localhost:5173` in `.env` when returning to the Vite development server. Use `SESSION_TTL_MINUTES=60` and `COOKIE_SECURE=false` for local HTTP.

If you seeded demo accounts with the earlier scrypt draft, run `npm run db:seed` again with your private `DEMO_PASSWORD`. This updates the demo credentials to Argon2id and ends existing sessions for those accounts.

To run the unit/API suite, migrate the test database once in a separate PowerShell window. Set the temporary `DATABASE_URL` to the same value as `TEST_DATABASE_URL` in `.env`, then clear it so the app and tests use their respective databases.

```powershell
$env:DATABASE_URL = '<test PostgreSQL URL>'
npm run db:migrate
Remove-Item Env:DATABASE_URL
npm test
```

The browser journeys (`TC-E2E-01` to `TC-E2E-08`, in `e2e/`) use Playwright against the migrated test database. Install Chromium once, then run the suite. Playwright builds the app and starts it on `http://127.0.0.1:3100` with `TEST_DATABASE_URL`, so port 3100 must be free.

```powershell
npx playwright install chromium
npm run test:e2e
```

`TC-PERSIST-01` and `TC-PERSIST-02` also have a system-level check that stops and restarts the real Node process. It builds the app, books a slot through a server on port 3101 using `TEST_DATABASE_URL`, cancels a booking, closes a slot and moves a booking, stops that process, starts a new one, and reads everything back with the same session. It removes its own records afterwards.

```powershell
npm run verify:restart
```

Students see their saved reservations under **My bookings**, where they can cancel or move an upcoming booking. Operators see who booked each slot in the machine schedule, can close an unbooked slot, and read slot counts in the **Summary** card.

Keep real run output, screenshots and TDD evidence locally under `evidence/<feature>/`; Git excludes that directory. Copy the selected evidence into the private submission PDF and follow the [verification record](docs/sprints/sprint-1/verification.md).
