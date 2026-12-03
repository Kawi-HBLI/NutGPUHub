# UAT Re-test of F-05 to F-08

Status: run by the UAT Team on 2026-12-03. All four cases passed with no findings. Signed by one of the two UAT Team members; the second has not yet confirmed.

These cases let the UAT Team check the Sprint 2 and Sprint 3 behavior of NutGPUHub on the public URL without help from us. They cover cancel (F-05), move (F-06), close a slot (F-07) and the booking summary (F-08). The Sprint 1 journey was accepted in the Lab 6 UAT ([Lab 6 UAT cases](../../labs/lab-06/uat-cases.md)); UAT-07 to UAT-10 reuse its accounts and conventions and continue its numbering.

## Handoff

| Item | Value |
|---|---|
| Product | NutGPUHub: students book one-hour GPU slots that operators open on their assigned machines |
| Product Team | Thawat Boonsuk (`Chessuker`), Tanadet Nuchaikaew (`Kawi-HBLI`) |
| UAT Team | The Lab 6 UAT Team; names are confirmed with them before they are written in the report |
| Public URL | https://nutgpuhub-656822189084.asia-southeast1.run.app |
| Version under test | `main` at `5c48cf6` (tag `d2-candidate`), Cloud Run revision `nutgpuhub-00012-jbc`. The page footer shows "Release 5c48cf6". |
| Later changes not deployed | PR #81 (a browser test only) and PR #83 (the three summary counts read in one database snapshot) are merged into `sprint-3-staging` but not deployed. Neither changes what a user sees in these cases. |
| In scope | F-05 cancel a booking, F-06 move a booking, F-07 close a slot, F-08 booking summary |
| Out of scope | The Sprint 1 journey (accepted in Lab 6), load and security testing, direct API calls |
| Browser | Any current desktop browser. Use a private window for each account so two accounts can be signed in at the same time. |
| Time zone | The app shows all times in Asia/Bangkok. |

Before testing, check that the footer shows the release above. If it shows a different release, stop and tell the Product Team. We do not deploy during the UAT session.

### Accounts

| Label | Username | Role | Assigned machine |
|---|---|---|---|
| Student A | `student-a` | student | — |
| Student B | `student-b` | student | — |
| Operator A | `operator-a` | operator | `GPU-01` |
| Operator B | `operator-b` | operator | `GPU-02` |

All four accounts share one password, sent privately through the course handoff, as in Lab 6. It is not written in this document or in Git.

### Test data, order and cleanup

- **UAT date (D):** a future date the teams agree on, at least one day after the session, with no slots yet on `GPU-01` or `GPU-02`. Use date D in every case.
- **Hours:** the cases use `GPU-01` at 09:00, 10:00, 11:00 and 15:00 and `GPU-02` at 09:00 on D. Each case uses its own hours.
- **Order:** run UAT-07 to UAT-10 in order. UAT-10 counts the slots that UAT-07 to UAT-09 leave behind.
- **Date after reload:** the booking and schedule dates go back to today after every page reload or sign-in. Set the date to D again before reading a list.
- **Shared data:** the live database holds our own earlier records (for example bookings #1 to #10). Ignore records on other dates.
- **Cleanup:** cancelled, moved and closed records stay in the database as history. If you need to run the cases again, pick a new date D.
- **Booking numbers:** write down each booking number (`#N`) when it appears; later steps refer to it.

## Cases

Each case lists the feature, acceptance criteria (AC) and requirements it checks. "Expected" gives the exact text the page should show.

### UAT-07: A student cancels a booking and the slot can be booked again

- **Covers:** F-05 · AC-24, AC-27 · FR-06, BR-01
- **Role:** Operator A, Operator B, Student A, Student B
- **Preconditions:** no slot on `GPU-01` or `GPU-02` at D 09:00.

| Step | Action | Expected |
|---|---|---|
| 1 | Sign in as `operator-a` and open `GPU-01` at D `09:00`. | "Opened 09:00–10:00." |
| 2 | In a second private window, sign in as `student-a`, set the booking date to D and book `GPU-01` 09:00. | "Your booking is confirmed." Write down the booking number N. |
| 3 | Under **My bookings**, click **Cancel** on booking #N. | The page asks for confirmation with **Confirm cancellation** and **Keep booking**. Nothing is cancelled yet. |
| 4 | Click **Keep booking**. | The booking stays **Confirmed**. |
| 5 | Click **Cancel** again, then **Confirm cancellation**. | "Booking cancelled." Booking #N stays in the list as **Cancelled** with "Cancelled at HH:MM on YYYY-MM-DD". It has no **Cancel** or **Move** button. |
| 6 | Reload, set the booking date to D again. | Booking #N is still **Cancelled**. `GPU-01` 09:00 is offered again with a **Book** button. |
| 7 | In a third private window, sign in as `student-b`, set the date to D and book `GPU-01` 09:00. | "Your booking is confirmed." Write down the booking number. |
| 8 | In the operator window, reload and set the schedule date to D. | 09:00–10:00 shows "Booked by **student-b**". |
| 9 | Sign out, sign in as `operator-b` and open `GPU-02` at D `09:00`. | "Opened 09:00–10:00." |
| 10 | As `student-a`, set the date to D and book `GPU-02` 09:00. | "Your booking is confirmed." The cancelled booking #N no longer blocks `student-a` at 09:00. |

### UAT-08: A student moves a booking to another free slot

- **Covers:** F-06 · AC-30 · FR-07, BR-01, BR-03
- **Role:** Operator A, Student A
- **Preconditions:** no slots on `GPU-01` at D 10:00 or 11:00.

| Step | Action | Expected |
|---|---|---|
| 1 | As `operator-a`, open `GPU-01` at D `10:00` and at D `11:00`. | "Opened 10:00–11:00." and "Opened 11:00–12:00." |
| 2 | As `student-a`, set the date to D and book `GPU-01` 10:00. | "Your booking is confirmed." Write down the booking number P. |
| 3 | Under **My bookings**, click **Move** on booking #P, and set the date to D. | The available slots show **Move here** buttons, and a **Stop moving** button appears. |
| 4 | Click **Move here** on `GPU-01` 11:00. | The page asks for confirmation with **Confirm move** and **Keep current booking**. |
| 5 | Click **Confirm move**. | "Your booking was moved." Booking #P is **Rescheduled** with a link "New booking #Q". Booking #Q is **Confirmed** on `GPU-01` D 11:00–12:00 with "Moved from booking #P". Write down Q. |
| 6 | Reload, set the date to D again. | `GPU-01` 10:00 is offered again with a **Book** button; 11:00 is not offered. |
| 7 | As `operator-a`, reload and set the schedule date to D. | 10:00–11:00 is **Available**. 11:00–12:00 shows "Booked by **student-a**" with "(booking #Q)". |

### UAT-09: An operator closes an unbooked slot

- **Covers:** F-07 · AC-37, AC-38, AC-39 (UI side: no Close on a booked slot) · FR-08
- **Role:** Operator A, Student A
- **Preconditions:** no slot on `GPU-01` at D 15:00; UAT-08 done.

| Step | Action | Expected |
|---|---|---|
| 1 | As `operator-a`, open `GPU-01` at D `15:00`. | "Opened 15:00–16:00." |
| 2 | In the schedule for D, look at the 11:00 row booked in UAT-08. | It has no **Close** button. Only free upcoming slots can be closed. |
| 3 | Click **Close** on the 15:00 row. | The page asks for confirmation with **Confirm close** and **Keep open**. |
| 4 | Click **Keep open**. | 15:00–16:00 is still **Available**. |
| 5 | Click **Close** again, then **Confirm close**. | "Slot closed." 15:00–16:00 shows **Closed** and has no **Close** button. |
| 6 | As `student-a`, reload and set the booking date to D. | `GPU-01` 15:00 is not offered. |

### UAT-10: An operator reads the booking summary

- **Covers:** F-08 · AC-45, AC-47, AC-49, AC-51, AC-50 (UI side: no Summary for a student) · FR-09
- **Role:** Operator A, Student A, Student B
- **Preconditions:** UAT-07 to UAT-09 done. On `GPU-01` at D: 09:00 booked by `student-b`, 10:00 free, 11:00 booked by `student-a` (#Q), 15:00 closed.

| Step | Action | Expected |
|---|---|---|
| 1 | As `operator-a`, find the **Summary** card. Set **From** and **To** to D, **Machine** to `GPU-01`, and click **Show summary**. | The line "GPU-01, D to D" and the counts **Open slots** 3, **Booked** 2, **Bookable now** 1. The closed 15:00 slot is not counted. |
| 2 | Compare with the schedule for D. | Open slots = rows that are not Closed (09:00, 10:00, 11:00). Booked = rows booked by a student (09:00, 11:00). Bookable now = free rows more than 30 minutes away (10:00). |
| 3 | Set **Machine** to **All my machines** and click **Show summary**. | "All my machines, D to D" with the same counts 3, 2, 1, because `operator-a` has only `GPU-01`. |
| 4 | As `student-a`, book `GPU-01` 10:00 on D. | "Your booking is confirmed." |
| 5 | As `operator-a`, click **Show summary** again. | **Open slots** 3, **Booked** 3, **Bookable now** 0. |
| 6 | Set **From** to the day after D and **To** to D, and click **Show summary**. | The error "Choose a From and To date (YYYY-MM-DD), From not after To, at most 31 days." and no counts. |
| 7 | Sign in as `operator-b` and open the Summary card for D with **All my machines**. | Counts for `GPU-02` only; the `GPU-01` slots from these cases are not included. The **Machine** list shows `GPU-02` only. |
| 8 | Sign in as `student-b`. | The student workspace has no **Summary** card. |

## Results

Filled in by the UAT Team. Use one row per case; a case passes only when every step matches "Expected".

The Product Team copied the rows below, the limits and the sign-off from the UAT Team's results file of 2026-12-03 (`uat-nutgpuhub-results.md`), sent to us by the UAT Team and kept by the Product Team outside Git. Only the wording was shortened; no result was changed.

| Case | Date and tester | Version (footer) | Result (Pass / Fail) | Observations | Finding ID |
|---|---|---|---|---|---|
| UAT-07 | 2026-12-03, Bank848 (Claude-driven) | 5c48cf6 | Pass | All 10 steps matched. Booking #11 (`student-a`, 09:00) cancelled with "Cancelled at 11:14 on 2026-12-03" and no Cancel or Move button; 09:00 offered again; `student-b` booked it as #14 and the schedule showed "Booked by student-b (booking #14)". Steps 9 and 10: `operator-b` opened `GPU-02` 09:00 and `student-a` booked it as #16 although the cancelled #11 was at 09:00. See limits 3 and 4. | none |
| UAT-08 | 2026-12-03, Bank848 (Claude-driven) | 5c48cf6 | Pass | #12 (10:00) moved to 11:00: "Your booking was moved.", #12 Rescheduled with "New booking #13", #13 Confirmed on 11:00 with "Moved from booking #12". After reload 10:00 offered, 11:00 not. Operator schedule: 10:00 Available, 11:00 "Booked by student-a (booking #13)". See limits 3 and 5. | none |
| UAT-09 | 2026-12-03, Bank848 (Claude-driven) | 5c48cf6 | Pass | The booked 11:00 row had no Close button. 15:00: Keep open left it Available; Confirm close gave "Slot closed." and the row Closed with no Close button. `student-a` no longer saw 15:00. See limit 6. | none |
| UAT-10 | 2026-12-03, Bank848 (Claude-driven) | 5c48cf6 | Pass | `GPU-01` and All my machines: 3 / 2 / 1. After `student-a` booked #15 (10:00): 3 / 3 / 0. Reversed dates gave the range error and no counts. `operator-b`: Machine list `GPU-02` only; 0 / 0 / 0 before UAT-07 step 9 and 1 / 1 / 0 after step 10, no `GPU-01` slots counted. `student-b`: no Summary card. | none |

"Claude-driven": the UAT Team ran the cases through Claude in their own browser (BrowserOS) on behalf of Sitthichai Phirompan, as their results file states. The Product Team did not take part in the run.

#### Limits of the run

As reported by the UAT Team:

1. One browser profile was used, so the four accounts were signed in one after another, not at the same time. Each account was signed out first.
2. The order differed from the handoff: `operator-a` opened 09:00, 10:00, 11:00 and 15:00 in one session, and `student-a` booked 09:00 and 10:00 together. The state before each case still matched its preconditions.
3. The UAT-07 step 3 and 4 dialog (Confirm cancellation / Keep booking) was checked on booking #12 before it was moved, not on #11. #11 was then cancelled with Confirm cancellation as in step 5.
4. UAT-07 step 8 and UAT-08 step 7 were read as page text of the operator schedule. No screenshots were taken.
5. In UAT-08 step 3 the buttons were read by their accessible name "Move to GPU-01 at HH:MM"; the visible label "Move here" was not checked separately.
6. UAT-09 step 2 was checked by the absence of a Close button on the 09:00 and 11:00 rows.
7. Steps 1 to 8 of UAT-07 were run on handoff 0.1; steps 9 and 10 and the `operator-b` re-read in UAT-10 step 7 were run after 0.2 arrived. The version under test was the same.
8. Data left in the live database: `GPU-01` slots on 2026-12-21 at 09:00, 10:00, 11:00 and 15:00, a `GPU-02` slot at 09:00 on the same date, and bookings #11 to #16. A rerun needs a new date D.

### Findings

Use one row per finding, with IDs NF-03 onward (NF-01 and NF-02 were the Lab 6 findings). The Product Team adds each accepted finding to the [Sprint 2 change register](../sprint-2/change-register.md).

| ID | Case and step | What happened | Expected | Severity (Major / Minor / Cosmetic) | Product Team response |
|---|---|---|---|---|---|
| — | — | None reported | — | — | — |

### Sign-off

Accept is the UAT Team's own decision, copied as written. Product Team note: no step failed, and the eight limits concern how the run was done (one browser profile, order, no screenshots, accessible names), not how the product behaved.

| Item | Value |
|---|---|
| UAT Team decision | Accept |
| Signed by | Sitthichai Phirompan (`Bank848`). The second UAT Team member has not yet confirmed. |
| Date | 2026-12-03 |

## Version history

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-12-03 | Tanadet Nuchaikaew | UAT-07 to UAT-10 for F-05 to F-08, handoff for the deployed `d2-candidate`, results and findings forms. |
| 0.2 | 2026-12-03 | Tanadet Nuchaikaew | PR #84 review: UAT-07 covers the second part of AC-27; AC-39 and AC-50 UI sides added to the Covers lines. |
| 0.3 | 2026-12-03 | Tanadet Nuchaikaew | UAT Team results recorded: four passes, no findings, limits of the run, sign-off by one member. |
| 0.4 | 2026-12-03 | Tanadet Nuchaikaew | PR #85 review: source of the results stated; the unconfirmed member is not named; note on the Accept decision. |
