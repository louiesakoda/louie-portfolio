# Plan 054: LUMO Bench facts, November 24 to December 14, 2026

**Approved by Louie, 2026-12-16: all rows, as written.** Sources are in the Offboard repository, read
at `origin/main` `109d8caac` on 2026-12-16. Run files are in
`documentation/qa/ai-runs/lumo-bench/`.

## A. New or changed facts on the page

| # | Fact | Source |
|---|---|---|
| A1 | The release set has 77 cases plus 3 control cases in December. | `2026-12-14-s1341-g8.json`: 80 results, 3 controls |
| A2 | 115 full runs are on file from October 23 to December 14. | 99 (plan 052, row A2, recounted the same way) plus 16 later run files with 45 or more cases. Runs that were stopped or not filed are not counted. |
| A3 | The latest four full runs cost 62 to 66 cents each, before tool costs. | `cost` in `s1341-b3`, `b4`, `g2`, `g8`: $0.6314, $0.6218, $0.6566, $0.6554 |
| A4 | Unchanged code after November 23: 73, 68 and 73 of 73; then 74 and 70 of 77. | `s1277-baseline-1` to `-3`, `s1341-b3`, `s1341-b4`. Three of the five misses at 68 were connection errors. |
| A5 | Three new cases failed in both runs of the old code and passed in both runs of the new code. Each new-code run passed 76 of 77. | Cases RS1 to RS3 in the four `s1341` files |
| A6 | The new feature changed an unrelated answer about credits: 5 of 5 misses on the new code, 0 of 4 on the old. One line in a tool's description fixed it before release. | `sprints/sprint-1341-*.md`, "Faults found by the bench", item 3 |
| A7 | 16 reworded community questions are a second test set outside the gate. LUMO did not answer one about filing for unemployment in California, in both runs. The fix is live. | `sprints/sprint-1273-*.md`; `2026-11-24-community-baseline-1` and `-2`; `2026-12-06-s1277-live-c1` |

## B. Corrections to older text

| # | Before | Now | Source |
|---|---|---|---|
| B1 | Each case goes to the deployed LUMO. | Since late September the bench runs LUMO's own code locally, before release. | `manifest.suite` in the run files: `deployed` on 2026-09-22, then `local-integration` in 129 of 131 full run files since October 23 |
| B2 | A change that fails a required case does not ship. | It does not ship without an exception that Louie signs, with the reason on file. | `ownerBypass` in `lumo-release-evidence.json`, for example 2026-11-23, 12-05, 12-09 and 12-14 |
| B3 | The regression set has 32 cases. | It had 32 cases in September. | Plan 052, row A1 |

## C. Planned work

On 2026-12-16 Louie chose "planned" for the unfinished parts of Decision 05
on this page and of the LUMO Sentry page. This replaces the present tense he
approved on 2026-11-23 (plan 052, rows C1 to C5).

## Left out

- The state-law case SL4, which moved with a prompt line. It also misses on
  unchanged code, so the cause is not clear.
- The name of the new feature, which is in beta.
- Community post counts, and any member data or account names.
