# Legacy lesson and assessment alignment

Reviewed 14 December 2026 (Vietnam time). Scope: all 37 sections in Corporate
Finance, Principles of Accounting, Financial Investment, Crowd funding and Data
Mining. The inventory covers 562 untimed sessions (including pre-clinic material
in the 37 sessions that now contain a clinic). The course outlines, older
concept and practice sequences, chapter review prompts and representative
question families were reviewed for subject alignment. The repeatable checks
cover all 47 timed banks and 7,712 records for structure, scope, localization
and rotation. This was not a manual regrade of every generated variant, and
there is no student performance analysis in this audit.

| Course | Sections in order | Main text and outcome checks |
| --- | --- | --- |
| Corporate Finance | Foundations; time value; capital budgeting; project risk; valuation; financing structure; liquidity | Ross et al., 10th Canadian edition, with OpenStax and targeted Damodaran readings. Separate financing from cash generation; match rates and dates; distinguish NPV, IRR and payback; stress project assumptions; match cash flow and discount rate; distinguish payout from value; trace dated cash needs. |
| Principles of Accounting | Foundations; transactions; adjustments; closing; inventory; cash and receivables; capital; cash-flow statements | OpenStax financial accounting: Chapters 1–6, 8–14 and 16 as mapped by unit. Trace statements, source-to-ledger records, accruals, closing, inventory valuation, reconciliation and write-offs, asset disposal and funding, and operating/investing/financing cash. |
| Financial Investment | Policy; returns and allocation; diversification; factor exposures; bonds and FX; rebalancing; performance; governance | Elkamhi and Lee, *Total Portfolio Management*. Check mandate and benchmark, wealth compounding, the long-only frontier, regression versus pricing, curve and FX exposure, settlement and costs, attribution, and risk escalation. Use the English offline excerpts with bilingual lesson explanations; use a specialist companion only where the excerpt does not cover the problem. |
| Crowd funding | Funding models; platforms and matching; lending and investment; governance and controls; outcomes and evidence | Shneor, Zhao and Flåten, *Advances in Crowdfunding*. Specify what the backer receives, distinguish pledge triggers from cash release, measure matching/settlement, trace lender and owner claims, reconcile payout controls, and separate prediction from causal evidence. |
| Data Mining | Workflow; preparation; visualization; features; similarity; generalization; evaluation; web; text | Witten, Frank, Hall and Pal, fourth edition, with the Weka appendix; approved web and information-retrieval references only where needed. Check units and grain, chart denominators, feature leakage, distance and clustering, holdouts, decision metrics, public-data coverage and text features. The core pathway does not require Python. |

## Fixes

- Clarified the NPV reading and the unit of measurement in older exam stems.
- Added a directly relevant disposal reference and a worked debit/credit check;
  clarified depreciation timing and the assumptions in the corresponding bank.
- Removed conflicting old textbook instructions from all eight investment
  chapter-practice pages. Preserved the original solutions and focused reading
  prompts, retained specialist readings with no equivalent excerpt, and clearly
  separated the historical drift worksheet from the fictional rebalancing trade.
- Made the Crowd funding capstone's assessment scope explicit: analyze both
  alternatives, recommend one. Distinguished a specific cleared-cash rule from
  a platform's pledge-based collection trigger in the bank.
- Replaced the unreliable TF–IDF link with the publisher chapter. Corrected the
  Weka workshop heading and removed answer cues from older question stems on
  data preparation, workflow, features, validation, evaluation, web data and text.
- Revised 121 existing question placements without changing answers, IDs,
  points, test formats or previously frozen attempts.

## Recheck

Run against a provisioned copy after setup:

```sh
npx tsx scripts/audit-legacy-course-content.ts
npx tsx scripts/audit-model-clinic-banks.ts
npx tsx --test scripts/provision-legacy-alignment.test.ts
```

The content audit checks bilingual titles and bodies, local file existence,
solution parity, worked-example results, references to the current investment
text and removal of the known answer cues. These checks complement, but do not
replace, reading the material and checking new variants against the unit's
stated objectives.
