# Econometrics II (Advanced)

This is a separate course from Econometrics I (`econometrics`), with a new ID
`econometrics-2`. The primary text is Scott Cunningham, [Causal Inference:
The Remix](https://yalebooks.yale.edu/book/9780300272444/causal-inference/),
2nd edition (2026). A fresh title/author search in connected Drive and
the synced My Drive found no matching Cunningham or Wooldridge PDF.
Required readings use the [author's web edition](https://mixtape.scunning.com/);
it is still being edited, so confirm anchors before assigning them.
The primary 2026 text stays online. Eight opening readings also link to
selected passages from Cunningham's Apache-2.0 Mixtape v1.7 (2018), clearly
distinguished from the current edition. Staggered adoption uses the
[Callaway and Sant’Anna guide](https://bcallaway11.github.io/did/articles/multi-period-did.html)
instead, and the final opening includes the applied-time excerpt from Hanck et al.
Labs use original data and R scripts. Econometrics I or equivalent regression and
inference is expected.

| Reading | Planned unit | Learning evidence |
| --- | --- | --- |
| Cunningham Ch. 1 and §§3.1–3.5, 3.7 | Potential outcomes and randomized assignment | Define the estimand, decompose a selection gap, and reproduce exact inference under two assignment protocols. |
| Ch. 4 | Causal graphs and adjustment | Read three annotated DAGs; reproduce the effect of adjusting for a common cause, mediator and collider in base R. |
| Ch. 5 | Unconfoundedness and overlap | Compare exact matching, normalized propensity weights and regression standardization for ATE and ATT; check balance, weight concentration and a missing comparison stratum. |
| Ch. 6 | Regression discontinuity | Verify sharp assignment and the local estimand, fit two limits in R, and check bandwidth, support, baseline outcomes and competing policies. |
| Ch. 7 | Instrumental variables | Derive Wald, 2SLS and LATE; compare strong and weak invitation designs and recover a fuzzy cutoff effect in R. |
| Ch. 8 | Causal panel designs | Use pooled, within and two-way regressions; test balance, residual treatment variation and time-varying confounding. |
| Ch. 9 | Difference-in-differences fundamentals | Derive the two-by-two contrast, reconstruct a missing untreated path, and diagnose anticipation and a concurrent shock in R. |
| Ch. 10 | Staggered adoption and event studies | Audit contaminated comparisons, recover cohort-time estimates, and trace contributors and weights across event horizons. |
| Ch. 11 | Synthetic control | Fit an eligible weighted comparison, audit held-out prefit and assess spillovers, placebos and donor sensitivity. |
| Wooldridge 8e, Ch. 10–12; [Hanck et al., Ch. 14–15](https://www.econometrics-with-r.org/14-ittsraf.html), [rolling-origin supplement](https://otexts.com/fpp3/tscv.html) | Applied time series | Backtest forecasts by origin and regime, then contrast dynamic effects with scheduled and endogenous inputs and compare usual versus HAC inference. |

The opening task uses an original fixed population of eight simulated shops.
Both potential outcomes are available only because this is a simulation.
The voluntary gap is nine orders (one order of volunteer ATT plus eight of
selection); the ATE is two. The realized complete lottery gives a three-order
gap. The exact, inclusive two-sided test uses 26 of 70 allocations; a
two-per-block design with the same observed assignment uses two of 36. The
scripts independently verify that the estimator's average across the actual
draws equals the simulated ATE. The timed review uses separate scenarios in
both languages. Section practice answers and the R solution are collapsed on
the lesson page.

Regenerate opening assets with
`node --import tsx scripts/generate-econometrics-two-randomization.ts`.
Run `node --import tsx --test scripts/provision-econometrics-two.test.ts`.
Set `ECONOMETRICS_TWO_RSCRIPT` if Rscript is not on PATH (on Windows the test
also checks the standard install path for R 4.5.3). For the database
rehearsal, set `ECONOMETRICS_TWO_TEST_DATABASE_URL` to a migrated local
disposable PostgreSQL database.

The second lab uses a 64-row full factorial grid to make regression contrasts
exact. Adjustment for demand recovers the total effect of 2 from a raw gap of
4; holding visits fixed in the separate mediator design changes 5 to 1.
Conditioning on a common effect changes 2 to −1 and induces a D–U coefficient
of −0.5. Doubling the signal noise attenuates the distortion without changing
the true effect. The theory separates the total effect from a controlled
direct effect and checks the limits of overlap and assumed graph structure.
Regenerate with `node --import tsx scripts/generate-econometrics-two-graphs.ts`
and run `node --import tsx --test scripts/provision-econometrics-two-graphs.test.ts`
with the same R and local database settings.

The third lab uses 32 original shop rows with distinct low- and high-demand
effects of 2 and 8 orders. The same within-group contrasts produce an ATE of
5 and ATT of 6.67 because the weights target different populations. Two
high-demand controls contribute half the weighted control mass in ATE
weighting. The script checks the corresponding effective sample size
(48/7), then removes the high-demand controls and refuses unsupported
full-target estimates. The low-demand effect of 2 still describes a
separate, narrower target. Regenerate with
`node --import tsx scripts/generate-econometrics-two-overlap.ts` and test with
`node --import tsx --test scripts/provision-econometrics-two-overlap.test.ts`.

The fourth lab uses 160 simulated firms around a grant score of 50. The
simulation has a three-order-per-week jump at the cutoff, but the raw gap is
much larger. Separate local fits show how curvature changes the linear estimate
as the window widens. A missing-score scenario removes local support on the
left; two other scenarios distinguish a baseline jump from a concurrent policy
that leaves the baseline smooth. Each script saves a language-matched PNG locally and
do not report empirical confidence intervals from the constructed observations.
Regenerate with `node --import tsx scripts/generate-econometrics-two-discontinuity.ts`
and test with `node --import tsx --test scripts/provision-econometrics-two-discontinuity.test.ts`.

The fifth lab separates assignment, participation and weekly orders. Both
simulated lotteries have a complier effect of six orders per week, but the
first stages differ (0.50 vs. 0.125), so a direct invitation effect distorts
the weak design more. The fuzzy cutoff has separate jumps of 0.50 and 3.
Use the same score window for both, and interpret the ratio for compliers at
the cutoff. Regenerate with `node --import tsx scripts/generate-econometrics-two-instruments.ts`
and test with `node --import tsx --test scripts/provision-econometrics-two-instruments.test.ts`.

The sixth lab follows six simulated warehouses for six weeks. Warehouse effects
remove stable capacity; week effects remove shared demand patterns; neither
controls a warehouse-specific demand change. Students compare dummy-variable
regressions and demeaning, then remove a row and use projection rather than the
balanced-panel shortcut. A staffing variable fully absorbed by either set of
effects does not identify a slope. Regenerate with
`node --import tsx scripts/generate-econometrics-two-panel.ts` and test with
`node --import tsx --test scripts/provision-econometrics-two-panel.test.ts`.

The seventh lab follows eight simulated distribution centers for six weeks.
The clean two-period launch estimate is three parcels per center per day. An
affected reference makes the contrast one; switching to a documented clean
baseline restores three in the simulation. A concurrent post-launch demand
shock produces five while the pretrend remains flat. The placebo manual queue
flags the shock but would not generally identify its impact on another outcome.
Regenerate with `node --import tsx scripts/generate-econometrics-two-did.ts`
and test with `node --import tsx --test scripts/provision-econometrics-two-did.test.ts`.

The eighth lab follows ten simulated depots over seven periods. All treated
effects are positive, but the already-treated comparison for the middle cohort
is negative, and the static two-way slope is not the treated-unit-period average.
Students audit negative effect weights, compare event-time summaries with and
without a fixed cohort composition, and leave post-adoption cells without
untreated support missing. An untreated-only additive fit confirms the supported
effects in the constructed setting. Regenerate with
`node --import tsx scripts/generate-econometrics-two-staggered.ts` and test with
`node --import tsx --test scripts/provision-econometrics-two-staggered.test.ts`.

The ninth lab constructs a synthetic port as 60% North and 40% South. It
reproduces an average wait gap of −4.5 minutes with a pre-policy RMSPE of
0.163 minutes. An ineligible spillover port fits the pre period perfectly but
would shift the mean gap to −6.5. Holdout, leave-one-out and in-space placebo
rehearsals compare both fit and the gap rather than declaring a p-value.
Regenerate with `node --import tsx scripts/generate-econometrics-two-synthetic.ts`
and test with `node --import tsx --test scripts/provision-econometrics-two-synthetic.test.ts`.

The tenth lab uses 144 artificial monthly observations. It separates a
rolling forecast evaluation with a structural break from an independent
distributed-lag simulation. Tests alter future observations to check that
existing predictions do not change, and verify full-matrix HAC uncertainty
for a cumulative coefficient. The exercise requires no packages or real
market data. Regenerate with `node --import tsx scripts/generate-econometrics-two-time-series.ts`
and test with `node --import tsx --test scripts/provision-econometrics-two-time-series.test.ts`.

## Cumulative assessments and release audit

The [course](https://learn.tamph.com/courses/econometrics-2) has ten section
reviews, a 21-question midterm after basic DiD (68% of instruction), a 30-question
final, and a separately instructor-graded replication capstone. The two exams
do not share items. Each has a fixed bilingual topic mix and enough questions
for ten nonrepeating forms. Standard assessment completion dates are based on
passing every section review and both exams; overall platform progress also
includes the required lessons and passing the project.

The capstone uses 80 fictional depot-period observations and two language-matched
base R starters. Students reproduce six cohort-time contrasts, validate one
with a regression, compare two event profiles, and audit a deliberately
contaminated donor and missing control support. Two PDFs are submitted to a
five-criterion instructor rubric. The release test reproduces both scripts,
the diagnostic and unsupported cases, tests grading through 100% progress,
and checks that edited content, enrollment, history and frozen attempts survive.
The course-wide audit checked 73 distinct reading links and 50 lab downloads
across 83 bilingual teaching and practice sessions, before the project downloads.
All 53 theory lessons now have bilingual worked interpretations followed by
independent checks. The graded capstone uses ungraded workshops on separate
data for preparation; template output and solved graded scripts are not public.
Rehearse with `node --import tsx --test scripts/provision-econometrics-two-release.test.ts`.
