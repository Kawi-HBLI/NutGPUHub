# Sprint 3 Status and Remaining Work

Status of the Sprint 3 work at the Deliverable 2 candidate, and what is left for the final release on 13 December 2026. Exams run 1 to 11 December, so the remaining items are kept small. Roles follow the project from Lab 6 on: Tanadet Nuchaikaew writes each change and opens its PR; Thawat Boonsuk reviews and merges.

## F-08 status

| AC | Planned | In progress | Implemented | Tested | Accepted |
|---|---|---|---|---|---|
| AC-45 to AC-50 (API) | Yes | | Yes, PR #77 | Yes: TC-SUM-01 to 07, CI run 46130817201; see the [Sprint 3 verification](verification.md) | Reviewed and merged into `sprint-3-staging` (`b116103`); reaches `main` with the `d2-candidate` release |
| Minimal Summary section | Yes | | Yes, PR #77 | Checked with a temporary Playwright script at the candidate; TC-E2E-08 added later in PR #81 | Reviewed and merged with PR #77 |
| AC-51 (browser summary) | Yes | | Yes, Summary card from PR #77 | Yes: TC-E2E-08 in PR #81, three mutation checks | Reviewed and merged into `sprint-3-staging` (`9b373a0`) |

## Remaining work

| Item | Current status | Remaining action | Owner | Target date |
|---|---|---|---|---|
| F-08 AC-51 and TC-E2E-08 | Done: PR #81 merged (`9b373a0`); no card change was needed | None before the final release | Tanadet (author), Thawat (review) | 6 Dec 2026 |
| F-08 consistent counts (PR #77 review, optional) | Decided yes: TC-SUM-08 showed mixed counts; the counts now run in one `RepeatableRead` transaction (PR #83) | None; PR #83 merged | Tanadet (author), Thawat (review) | 6 Dec 2026 |
| UAT re-test of F-05 to F-08 | Done: UAT-07 to UAT-10 passed on `5c48cf6` with no findings ([UAT re-test](uat-retest.md)); signed by Sitthichai Phirompan | Second UAT Team member to confirm the sign-off; nothing to add to the change register | Tanadet (author), Thawat (review) | 9 Dec 2026 |
| Final regression, release and tag | Done: regression at `b03db1a`, PR #86 merged (`fd31ea7`), Deploy demo run 47071894527, revision `nutgpuhub-00013-c9j`, deployed check passed ([verification](verification.md#final-release)) | Tag `final` on the merge of this record into `main`; close #15 | Tanadet (author), Thawat (review and merge) | 13 Dec 2026 |
| Final report and demonstration video | Not started | Write the report and record the video from the final release | Tanadet and Thawat | 13 Dec 2026 |

## Version history

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-28 | Tanadet Nuchaikaew | F-08 status at the Deliverable 2 candidate and the remaining-work table for 13 December. |
| 0.2 | 2026-12-02 | Tanadet Nuchaikaew | TC-E2E-08 written and passing. |
| 0.3 | 2026-12-02 | Tanadet Nuchaikaew | PR #81 merged; branch references replaced by the PR. |
| 0.4 | 2026-12-02 | Tanadet Nuchaikaew | Consistent counts decided and fixed in PR #83; PR #82 review note on the Summary section row. |
| 0.5 | 2026-12-03 | Tanadet Nuchaikaew | UAT re-test results recorded. |
| 0.6 | 2026-12-03 | Tanadet Nuchaikaew | Final release deployed and checked. |
