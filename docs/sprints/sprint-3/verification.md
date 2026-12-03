# Sprint 3 Verification Record

Execution results for the [Sprint 3 test specification](test-specification.md) (version 0.2) against the [feature contracts](feature-contracts.md) (version 0.2, merged into `sprint-3-staging` in PR #72 as `6383c2f`). A row records what actually ran. Rows not yet run stay planned.

## F-08 booking summary (#15), Deliverable 2 slice

### TDD order

| Step | Commit | Run | Result |
|---|---|---|---|
| Tests first | `718f20a` | Local, then CI run 46130533131 on PR #77 | RED: the 7 TC-SUM tests failed, all with `404` because `GET /api/v1/booking-summary` did not exist; the other 66 tests passed (73 in all) |
| Route and minimal Summary section | `b42fc20` | Local, then CI run 46130817201 on PR #77 | GREEN: `npm test` 73 passed (73), `npm run test:e2e` 7 passed, type checks clean |

Local runs were made through Claude Code by Tanadet Nuchaikaew on the local PostgreSQL 16 test database.

### Acceptance criteria

| AC | Test | Result at `b42fc20` |
|---|---|---|
| AC-45 counts follow book, cancel, move and close | TC-SUM-01 | Passed: (4,0,4), (4,1,3), (4,0,4), (4,1,3), (3,1,2); the schedule shows the move target booked and the original slot free |
| AC-46 both dates inclusive in Bangkok time | TC-SUM-02 | Passed: D..D+1 counts 2 of the 4 edge slots, D..D counts 1 |
| AC-47 machine filter, operator's own machines only, zeros for no machines | TC-SUM-03 | Passed: 2, 1, 3 (`machineId: null`) for operator A; 3 for operator B; all zeros for operator C |
| AC-48 30-minute boundary, past slots | TC-SUM-04 | Passed: `bookable` 1 at 13:29:59.999 and 0 at 13:30:00.000; the past booked and past free slots stay in `booked` and `open` |
| AC-49 invalid ranges | TC-SUM-05 | Passed: six `400 INVALID_DATE_RANGE` with no counts; 31 days returns `200` |
| AC-50 access and machine refusals | TC-SUM-06 | Passed: `403 MACHINE_NOT_ASSIGNED`, four `404 MACHINE_NOT_FOUND` (unknown, `x`, empty, repeated), `403 FORBIDDEN`, `401 AUTH_REQUIRED`; no body contains a count |
| Check order | TC-SUM-07 | Passed: unassigned machine with `from > to` returns `403`, not `400` |
| AC-51 browser summary | TC-E2E-08 | Passed in PR #81 (`9b373a0`), see TC-E2E-08 below |

### Mutation checks

Each change was made by hand in `server/summary.ts`, the TC-SUM tests were run, and the file was restored with `git restore`. Run through Claude Code by Tanadet Nuchaikaew.

| Mutation | Failing test | What it shows |
|---|---|---|
| `bookable` includes a slot exactly 30 minutes away (`gt: now + cutoff - 1 ms`) | TC-SUM-04: `bookable` 1 instead of 0 at 13:30:00.000 | The boundary is tested at the millisecond |
| `booked` counts a slot with a booking of any status (`some: {}`) | TC-SUM-01: cancelled and rescheduled rows counted | Only `confirmed` counts (D-11) |
| The range is checked before the machine | TC-SUM-07: `400` instead of `403` | The contract's check order is pinned |

### Minimal Summary section

The operator page has a Summary card with From, To, a machine choice (All my machines omits `machineId`) and the three counts. It was checked through Claude Code with a temporary Playwright script, not committed, against the local build at 1280 px and 390 px widths: the counts showed 3, 0, 3 for three free slots on one date, and the card stacked under the other cards on the phone width with no horizontal scroll. The committed browser test for it is TC-E2E-08, below.

## TC-E2E-08 browser summary (AC-51)

`e2e/booking-summary.spec.ts`, added in PR #81 from `sprint-3-staging` at `91675cb` and merged as `9b373a0`. Run through Claude Code by Tanadet Nuchaikaew on the local PostgreSQL 16 test database.

The test opens two free slots tomorrow on the fixture machine. The operator picks that date and the machine in the Summary card and reads Open slots 2, Booked 0, Bookable now 2; a student books 12:00 in a second browser context; the operator presses Show summary again and reads 2, 1, 1.

There is no RED run: the Summary card was merged in PR #77 before this test was written, so the test passed on its first run (3 of 3 runs). The mutation checks below show that it fails when the card is wrong. Each change was made by hand in `client/summary.tsx` and restored with `git restore`.

| Mutation | Result | What it shows |
|---|---|---|
| Booked shows the bookable value | Failed: Booked `2` instead of `0` | Each count is read under its own label |
| The machine choice is not sent | Failed: the line with the machine code and date is not found (the card shows All my machines) | The machine filter reaches the request |
| Show summary keeps the old result | Failed: Booked `0` instead of `1` after the booking | The refresh reads the new counts |

Full suites on the branch: `npm test` 74 passed (74), 13 files; `npm run test:e2e` 8 passed; type checks clean.

## TC-SUM-08 counts from one snapshot

The PR #77 review suggested reading the three counts in one `RepeatableRead` transaction. TC-SUM-08 checks that no response shows `booked + bookable` above `open` while bookings are made and cancelled.

| Step | Commit | Run | Result |
|---|---|---|---|
| Tests first | `10ec212` | Local 3 runs, then CI run 46912584000 on PR #83 | RED: TC-SUM-08 failed every time with reads such as `open 8, booked 1, bookable 8`; the other tests passed |
| Counts in one `RepeatableRead` transaction | `f310d1a` | Local 5 runs of the summary file, then CI run 46917613041 on PR #83 (at `8b1dd90`, docs only after `f310d1a`) | GREEN: 8 of 8 summary tests each run; full run `npm test` 75 passed (75), `npm run test:e2e` 8 passed, `npm run verify:restart` passed |

Local runs were made through Claude Code by Tanadet Nuchaikaew on the local PostgreSQL 16 test database.

## Regression on `sprint-3-staging`

Run through Claude Code by Tanadet Nuchaikaew on the local PostgreSQL 16 test database, at `b116103` (PR #76 and #77 merged, so `main` with TC-X-01 is included).

| Check | Result |
|---|---|
| `npm test` | 74 passed (74), 13 files |
| `npm run test:e2e` | 7 passed |
| `npm run verify:restart` | TC-PERSIST-01 and the cancel, close and reschedule parts of TC-PERSIST-02 passed |

The deployed check of `d2-candidate` is in the Deliverable 2 report. The final release check is below.

## Final release

### Regression before the release

Run through Claude Code by Tanadet Nuchaikaew on the local PostgreSQL 16 test database, at `b03db1a` (PR #81 to #85 merged).

| Check | Result |
|---|---|
| Server and client type checks | Clean |
| `npm test` | 75 passed (75), 13 files |
| `npm run test:e2e` | 8 passed |
| `npm run verify:restart` | Passed |
| CI on release PR #86 | `test-and-docker` passed, run 47065473828 |

### Deployed check

PR #86 merged into `main` at `fd31ea7` by Thawat Boonsuk. No migration in this release.

| Item | Result |
|---|---|
| Deploy demo | Run 47071894527, success |
| Smoke test | Health, ready, page and both origin checks passed; sign-in skipped (no smoke credentials configured) |
| Cloud Run revision | `nutgpuhub-00013-c9j` |
| `/api/version` | `fd31ea7c07ae55281eb5d21512810b9c0a78826a` |
| Footer | "Release fd31ea7" for `operator-a` and `student-a` |

Checked through Claude Code in a browser on 2026-12-03; the user signed in to each account.

| Check | Result |
|---|---|
| No session: summary | `401` |
| `operator-a`: summary for 2026-12-21, `GPU-01` and All my machines | 3 / 3 / 0, matching the schedule left by the UAT re-test |
| `operator-a`: schedule for 2026-12-21 on `GPU-01` | 09:00 booking #14 (`student-b`), 10:00 #15 and 11:00 #13 (`student-a`), 15:00 closed: unchanged after the deploy |
| `student-a`: summary | `403 FORBIDDEN`; no Summary card on the page |
| `student-a`: My bookings for 2026-12-21 | #11 cancelled, #12 rescheduled, #13, #15 and #16 (`GPU-02`) confirmed |
| `student-a`: booking #14 of `student-b` | `404` |

Not covered: no new booking was made on the live site, to leave the UAT data as it was. Booking was last checked live in the UAT re-test on `5c48cf6`; this release does not change the booking code.

## Version history

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-28 | Tanadet Nuchaikaew | F-08 slice: TDD order, CI runs 46130533131 (RED) and 46130817201 (GREEN), AC-45 to AC-50 results, three mutation checks, Summary section check. |
| 0.2 | 2026-11-28 | Tanadet Nuchaikaew | Regression on `sprint-3-staging` at `b116103` before the candidate release. |
| 0.3 | 2026-12-02 | Tanadet Nuchaikaew | TC-E2E-08 (AC-51) passed with three mutation checks. |
| 0.4 | 2026-12-02 | Tanadet Nuchaikaew | PR #81 review: branch references replaced by the PR and its merge commit. |
| 0.5 | 2026-12-02 | Tanadet Nuchaikaew | TC-SUM-08 RED and GREEN for the one-snapshot counts. |
| 0.6 | 2026-12-03 | Tanadet Nuchaikaew | Final release: regression at `b03db1a` and the deployed check of `fd31ea7`. |
