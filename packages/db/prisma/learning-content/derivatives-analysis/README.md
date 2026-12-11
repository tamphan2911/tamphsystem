# Derivatives Analysis

An Advanced, standalone course on contractual cash flows and hedging.
Financial Investment, time value of money and elementary probability are
recommended. Students can work by hand or in a spreadsheet. The separate
R for Finance derivatives material and URLs are not replaced.

## Primary Text

John C. Hull, [Options, Futures, and Other Derivatives, 11th Global Edition](https://www.pearson.com/en-gb/subject-catalog/p/options-futures-and-other-derivatives-global-edition/P200000004519),
Pearson, copyright 2022, ISBN `9781292410623`. The publisher lists release
in 2021. The synced Drive collection `UEL/Ebook` and connected Drive
title searches did not find a matching copy. Confirm the Global Edition
page numbers from the [distributed preview](https://api.pageplace.de/preview/DT0400.9781292410623_A42194213/preview-9781292410623_A42194213.pdf#page=6),
not the U.S. edition. Lessons are original and self-contained, with open
companion readings relevant to individual sessions. No publisher pages
are hosted.

## Course Sequence

| Unit | Hull anchor | Theory before application | Required comparison |
| --- | --- | --- | --- |
| 1. Contract mechanics | Chapters 1–2 | Obligations vs. rights; contract unit, tick and sign; clearing and margin; settlement and exit | Reconcile a physical FX forward and a daily margin ledger |
| 2. Hedge sizing and basis | Chapter 3 | Exposure direction, hedge horizon, basis, minimum-variance hedge ratio, contract rounding and rolls | Compare a full and partial hedge under different spot/futures changes, with a dated margin cash check |
| 3. Discounting and forward prices | Chapters 4–5 | Timing and compounding; no-arbitrage replication, income, carry, FX and current value versus new delivery price | Build offsetting cash flows and test when a frictionless bound is not executable |
| 4. Swaps | Chapter 7, with Chapter 4 | Notional, floating reset, accrual and fixed-leg equivalence; net cash versus value; rate and currency swaps | Reconcile a dated payer swap, then revalue after a curve change |
| 5. Option rights and no-arbitrage | Chapters 10–12 | Premium and payoff, moneyness, American versus European, bounds and matched put–call parity | Test a before-expiry quote against parity, with executable assumptions and a separate payoff/profit exercise |
| 6. Binomial valuation and replication | Chapter 13 | Replicating holdings and risk-neutral probabilities, backward induction and early exercise | Reconcile replication and risk-neutral value, then test where early exercise changes the result |
| 7. Black–Scholes–Merton and Greeks | Chapters 15 and 19–20 | Model inputs and units, delta/gamma/vega/theta, implied volatility and model limits | Compare repricing with a Greek approximation and explain residual exposure |
| 8. Hedge performance and controls | Chapters 3 and 19–20, with risk cases | Hedge P&L decomposition, discrete rebalancing, costs, model and liquidity limits | Explain why a nominally effective hedge might miss a cash cutoff; produce a hedge decision memo |

Build separate midterm and cumulative final banks after the assessed scope is
known. The instructor-graded capstone must reconcile exposure, hedge sizing,
contract cash flows, shock outcomes, and funding limits with an original
dated evidence appendix. Do not publish before checking all lessons, both
languages, resources, timed attempts and preservation of existing records.

## Unit 1: Contract Mechanics

| Theory lesson | Book location | Assigned companion |
| --- | --- | --- |
| Underlying exposure, contractual obligation and rights | Ch. 1 | MIT OpenCourseWare, Forward and Futures Contracts recitation |
| Contract specifications and ticks | §§2.2 and 2.6 | CFTC, exchange-standardized terms |
| Centrally cleared and bilateral obligations | §§2.4–2.5 | Bank of England, central counterparties, netting and margin |
| Daily marks, initial/maintenance margin | §2.4 | UK HMRC, operational overview of exchange-traded margin |
| Close-out, net and physical settlement | §§2.7 and 2.11 | CFTC Futures Glossary, delivery, cash settlement, final settlement price |

The partially hedged importer needs 3,780 or 3,730 million VND, depending
on the scenario. An afternoon net settlement instead of physical delivery
leaves the entire USD invoice to fund by noon. In the second workshop,
both paths would earn 1.6 million VND at the planned exit; only one can
meet every margin call with available cash. The other needs 4.1 million
against 4.0 million available and would realize a 4.1 million loss at the
separately assumed early close. Exact maintenance equality does not trigger
a call under the invented broker rule.

The opening course is provisioned privately. The workshops provide
complete inputs and collapsed solutions. Seven original self-checks precede
a timed 32-minute review drawing ten questions from 100 bilingual items.
The five companion destinations were checked, as were quantitative keys,
all ten form rotations and retention of learner progress, saved attempts
and instructor edits on rerun. All ten session routes were rehearsed in
desktop English and mobile Vietnamese, including opening both workshop
solutions and starting the review without exposing grading keys.

## Unit 2: Futures Hedge Sizing and Basis Risk

| Theory lesson | Book location | Assigned companion |
| --- | --- | --- |
| Exposure direction and tradeoffs | §§3.1–3.2, pp. 70 and 72 | Iowa State Extension, Crop Price Hedging Basics |
| Signed basis and effective price | §3.3, p. 75 | Iowa State Extension, Using Hedging in a Marketing Program |
| Cross-hedge ratio and price-change variance | §3.4, p. 79 | MIT OpenCourseWare, Risk Management, cross-hedge derivation |
| Whole contracts and cash feasibility | §3.4 and §2.4 | Bank of England, System-Wide Exploratory Scenario, cash needs and responses |
| Rolling and applying an index beta target | §§3.5–3.6, pp. 84 and 89 | Iowa State Extension, rolling examples and calendar spread risk |

The sale workshop compares 0, 8 and 12 short contracts against the same
120-tonne local sale. After fees, the one-for-one hedge yields 18.588 or
18.638 million VND per tonne, rather than fixing the local price. The
independent case finds a theoretical 9.75 contracts but 10 would need
180 million VND against 170 million available. Nine minimizes the modeled
variance among feasible sizes; a lower correlation changes the best size
to five. Both provide all inputs and keep their solutions collapsed.

Five assigned companion destinations returned successfully. Independent
checks reproduced workshop receipts, both funding outcomes and both basis
signs, and exercised ten distinct forms from a 100-item bilingual review.
The append requires exactly the existing mechanics unit on a private course
and preserves edited content, enrollments, dated completions and attempts.
Desktop English and mobile Vietnamese checks covered all ten new routes,
the exact reading placements, both solutions and the timed review.

## Unit 3: Discounting and Forward Valuation

| Theory lesson | Book location (starting pages) | Assigned companion |
| --- | --- | --- |
| Dated discount factors and compounding | §§4.4–4.5, pp. 101 and 104 | OpenStax, stated versus effective rates |
| Cash-and-carry replication and its reverse | §§5.2–5.4, pp. 125–127 | MIT OpenCourseWare, spot and futures parity |
| Known cash income, yield and storage | §§5.5–5.6, 5.9 and 5.11, pp. 130, 132, 135 and 141 | CNMV, carry costs and dividends |
| Existing long value, and forwards versus futures | §§5.7–5.8, pp. 133 and 135 | OpenStax, present value of a dated payment |
| FX replication and the executable band | §5.10, p. 137 | BIS, covered interest parity and funding frictions |

The dividend workshop distinguishes a new reference delivery price of
101.1042 thousand VND per share from an old long worth 3.94 thousand VND
per share today. The apparent gain disappears at the executable spot ask
of 100.30 and forward bid of 101.40; an independent bid change to 101.50
makes the paired trade positive before further costs. The currency
practice prices a new fair forward at 25,970.87 VND/USD, then compares
the actual bid of 26,120 against the funded upper edge of 26,175.48.
Students also calculate the signed value of the old long and the actual
payment for a new hedge at the ask.

Both bilingual workshops provide complete inputs and collapsed solutions.
Seven independent checks prepare students for a 32-minute section
review with ten variants per assessment slot (100 bank questions). The
append is private, checks the two prior units and their order, and does
not reset old edits, enrollment dates, completions or attempts.
