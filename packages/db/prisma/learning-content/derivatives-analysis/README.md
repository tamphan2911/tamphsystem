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
are hosted. The openings and reading library link eight selected companion PDFs:
seven extracts from Matthew Lorig's [open lecture notes v3.58](https://github.com/mattlorig/intro-financial-derivatives/releases/tag/v3.58) (CC BY-SA 4.0), and one from the original [OpenStax edition archived by the Library of Congress](https://www.loc.gov/item/2021387744/) (CC BY 4.0). The OpenStax example uses historical LIBOR; it is assigned for the fixed and floating cash-flow mechanics, not benchmark selection.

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

The midterm follows Unit 6 (57 of 77 instructional sessions). The cumulative
final follows the Unit 8 review. The capstone is a separate submission after
the final. Each unit includes a theory-first sequence, original workshops,
independent checks with explanations, and a timed review.

The Vietnam remaster inserts one illustrated lesson per unit. It uses the
[HNX derivative product specifications](https://knowledge.hnx.vn/vi-vn/huong-dan/chi-tiet-thu-tuc-36-65.html)
for real contract terms and marks worked prices and rates as illustrative.
Review the HNX specification in the contract lesson, then connect it to the
VN30 portfolio hedge and the dated cash-stress exercise. The two timed exams
use single choice, multiple choice, and true/false; they do not use matching
or written responses. The separate capstone keeps its original format.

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

## Unit 4: Interest-Rate and Cross-Currency Swaps

| Theory lesson | Hull anchor | Assigned companion |
| --- | --- | --- |
| Legs, notional and exposure | §§7.1 and 7.3, pp. 172 and 176 | Bank of England, fixed and floating payments on notional |
| Fixing, accrual and payment dates | §§7.1–7.2, pp. 172 and 175 | ARRC, observations in advance and in arrears |
| Floating projections and discounting | §7.6, p. 183 | BIS, historical swap valuation illustration |
| Par rate, old mark and curve shock | §§7.6–7.7, pp. 183 and 185 | OpenStax, present value of fixed payments |
| Currency swap principal and valuation | §§7.8–7.10, pp. 186, 190 and 192 | BIS, compare an FX swap, currency swap and forward |
| Residual basis, collateral and funding | §§7.4 and 7.11, pp. 178 and 193 | BIS, cross-currency basis and funding |

In the matched loan exercise, the borrower pays an all-in 7.30% annualized
under the stated terms. The payer's swap mark rises from 132.375 to
908.600 million VND after the shock, but the first swap payment remains
275 million, 25 million above available funds. The currency exercise
requires both remaining principal transfers, derives a spot sensitivity
from the two currency PVs, and finds independent intraday deficits:
375 million VND at 10:00 and 20,000 USD at noon, before USD arrives at 16:00.

Both exercises include complete fictional inputs and collapsed solutions.
Eight original formative checks precede the 100-item bilingual bank and
its ten distinct 10-question forms. The fourth unit is appended only to
the correctly ordered private draft, without rewriting earlier content,
enrollments, dated completion, reading progress or frozen attempts.

## Unit 5: Option Rights, Payoffs and No-Arbitrage

| Theory lesson | Hull anchor | Assigned companion |
| --- | --- | --- |
| Call and put rights, duties and contract terms | §§10.1 and 10.4, pp. 227 and 233 | OIC, basic option terms |
| Signed payoff, profit and moneyness | §10.2, p. 229; §11.1, p. 247 | OIC, option pricing and moneyness |
| Exercise rules and assignment | §§10.1 and 11.5–11.7, pp. 227, 257–262 | OIC, exercise and funding questions |
| Price inputs and no-arbitrage bounds | §§11.1–11.3, pp. 247–252 | Duke University, option bounds |
| Put-call parity and executable quotes | §§11.4 and 11.7, pp. 255 and 262 | OIC, parity and trading assumptions |
| Protective put, covered call and collar | §§12.2–12.3, pp. 270 and 272 | OIC, protective collar cash flows |

In the parity workshop both portfolios pay max(S_T,K) at expiry. The
higher call bid permits an initial gain of 0.20 thousand VND per share
under the stated assumptions; lowering that bid makes the trade cost
0.10 even with a 0.50 midpoint gap. The independent exercise uses five
expiry prices, distinguishes payoff from profit for all four positions,
applies a 50-share multiplier, and tests premium financing and two
stock-plus-option portfolios.

Both worked solutions are collapsed. Eight ungraded checks lead to the
32-minute, 100-item bilingual bank; the calculations are verified
against displayed numbers in all 50 numeric items. Production appends
the unit only after the four existing private units and preserves saved
content, progress and attempts.

## Unit 6: Binomial Valuation and Dynamic Replication

| Theory lesson | Hull anchor | Assigned companion |
| --- | --- | --- |
| One-step replication and consistency | §13.1, p. 288 | MIT OpenCourseWare, one-step replication |
| Risk-neutral weights and discounting | §13.2, p. 292 | MIT OpenCourseWare, risk-neutral stock weights |
| Recombining trees and backward valuation | §§13.3–13.4, pp. 294 and 297 | NYU Stern, multi-period replication |
| American exercise and continuation | §13.5, p. 298 | MIT OpenCourseWare, the American recursion |
| Conditional delta and funding | §13.6, p. 299 | NYU Courant, binomial hedge ratios |
| Volatility, time step and validation | §§13.7–13.9, pp. 300–302 | CRAN, comparison of binomial trees |

The first workshop shows that holding 0.50 share and borrowing 38.095238
thousand VND replicates a call worth 11.904762 thousand VND. Increasing
bank growth to 1.22 invalidates the tree: selling one share and depositing
its proceeds leaves a positive balance in both states. In the second
workshop the American put exercises only at the date-1 down node before
expiry. Its value is 7.9932 versus 6.2925 for the matched European put,
and students compare initial and conditional hedge holdings.

Both workshops have collapsed original solutions and no programming
prerequisite. Eight independent checks precede the 100-question bank,
with 50 computational items independently recalculated against the
displayed inputs. The sixth unit is appended only to the ordered
private draft without changing prior instructor edits or learner history.

## Unit 7: Black–Scholes–Merton, Greeks and Implied Volatility

| Theory lesson | Hull anchor | Assigned companion |
| --- | --- | --- |
| Continuous replication and model assumptions | §§15.1 and 15.4–15.5, pp. 339, 342 and 346 | MIT OpenCourseWare, the local hedge |
| BSM European call, put and parity | §§15.7–15.9, pp. 351–355 | MIT OpenCourseWare, pricing formula |
| Delta, gamma and discrete hedging | §§19.4 and 19.6, pp. 421 and 429 | OIC, gamma and changes in delta |
| Vega, theta and units | §§19.5 and 19.8, pp. 427 and 434 | OIC, volatility and the Greeks |
| IV inversion and smile | §15.11 and §§20.1–20.3, pp. 358 and 451–456 | OIC, implied volatility and skew |
| Full repricing and residual risk | §§19.4 and 19.7, pp. 421 and 433 | OIC, interpreting the Greeks |

At the base the European call is 6.627078 and the matched put 4.646945
thousand VND per share. Screen quotes of 8.00 bid and 8.02 ask yield
separate volatility brackets inside 24.97% to 25.05%. An apparent ask
of 1.70 is below the modeled bound rather than evidence of a negative
volatility. The independent practice compares full repricing with a
delta–gamma–vega–theta estimate. The small shock leaves a residual
of −0.0116, while the large shock leaves −0.9356. Learners also resize
a signed hedge from 117 to 155 shares and explain uncanceled risks.

Both original workshops supply normal probabilities or trial data,
with complete collapsed solutions. Eight formative checks precede
ten timed forms from the 100-item bank; 50 numeric items are audited
from the shown inputs. Appending checks all six prior units, without
rewriting saved content, progress or attempts.

## Unit 8: Hedge Performance, Funding and Decision Controls

| Theory lesson | Reference | Assigned companion |
| --- | --- | --- |
| Objective, benchmark and effectiveness | Hull §3.1, p. 70 | Iowa State Extension, crop hedge objectives |
| Signed P&L, costs and basis | Hull §§3.3–3.4 and 3.6, pp. 75, 79 and 89 | Iowa State Extension, basis and net receipts |
| Static versus dynamic hedge ledger | Hull §§19.4 and 19.10, pp. 421 and 437 | OIC, gamma and delta changes |
| Cash and collateral by deadline | Hull Chapter 2 and §19.10 | BIS, margin calls in commodity stress |
| Joint stress and first breach | Hull §19.11, p. 437 | Bank of England, margin and liquidity stress |
| Governance, approval and memo | Hull §§19.10–19.11, p. 437 | BIS Financial Stability Institute, liquidity readiness |

In the rebalancing workshop the planned stock trade misses its cash
limit by 12.70 thousand VND. The funded alternative buys 13 rather
than 14 shares, leaves one short share equivalent of delta, and yields
305.70 thousand VND net instead of the counterfactual 291.60.
In the futures practice the two paths have identical terminal prices
but different cash calls. The robust limit is six contracts; receipts
miss the base target by 1.20 million VND and a weaker-basis target by
61.20 million. The recommendation must keep the cash limit, quantify
the exposure left open and identify what evidence would permit a change.

Eight independent self-checks precede a 100-item bilingual section bank.
The 50 numerical choices are audited from the displayed inputs, and
the append preserves earlier content, dated progress and exercise attempts.

## Exams and Capstone

| Assessment | Scope | Per attempt | Bank |
| --- | --- | --- | --- |
| Midterm | Units 1–6 | 18 questions, 48 minutes | 180 bilingual items |
| Final | Units 1–8 | 24 questions, 64 minutes | 240 bilingual items |

Both exams draw three questions per unit on each of ten non-overlapping
forms. The release tests recalculate 230 numeric keys from the question
inputs and verify that the exams have no repeated complete items.

The capstone asks learners to compare an unhedged sale, a short futures
position, and a protective put for the same coffee sale. The sales-receipts
target and the operating-cash reserve are separate constraints. Learners
examine when cash is usable, whether a bridge can be repaid, and whether a
delayed option payment meets the stated deadline. The only built-in check
verifies setup figures. An instructor grades a short decision memo and a
separate dated evidence appendix, both submitted as PDFs.

## Release Checks

The release requires the canonical 88 sessions, including eight timed unit
reviews, the two exams and the capstone, in their intended order. The
provisioner leaves existing lessons and learner records in place and keeps an
existing usable enrollment code. It does not republish after an instructor
unpublishes the course. The local rehearsal verifies dated completion,
progress, a customized lesson, a frozen attempt and the instructor-only
submissions path. Linked source destinations were checked at release.
