# Financial Investment

Advanced, portfolio-level course. Recommended preparation: Securities Analysis
and introductory statistics (returns, variance, covariance and regression).
Securities Analysis asks what an individual claim is worth. This course asks
what to hold together under an investor's constraints, how to implement that
decision, and how to tell what drove the result. No live brokerage account,
paid data feed or coding prerequisite is required. Calculations may be shown in
a spreadsheet; any optional code should be verified and supplied with the task.

## Primary Textbook

Redouane Elkamhi and Jacky S. H. Lee, [*Total Portfolio Management: An
Introduction to Institutional Investing and Asset Allocation*](https://doi.org/10.1007/978-3-032-36706-8),
1st ed., Palgrave Macmillan (published October 2026; © 2027).
The course serves unmodified selections from the publisher PDF under
CC BY-NC-ND 4.0. Each excerpt includes the original title and license pages.
The book is English; the required teaching and explanations remain available
in both English and Vietnamese. A copy of the full PDF is kept locally rather
than bundled with the site.

| Unit | Publisher selections | Model skills and application |
| --- | --- | --- |
| Policy | §§1.2–1.6 | Objectives, beliefs, constraints, delegation and a valid policy benchmark |
| Returns | §§4.2–4.3.1, §6.2; preview §6.3.5 | Historical inputs versus assumptions, compounding, capital allocation and utility; Excel returns |
| Diversification | §§6.3.1–6.3.5 and 6.3.7–6.3.9 | Long-only frontier, minimum variance and testing changed correlation; Excel FPT–VCB frontier |
| Factors | §§5.5–5.6; §11.3 for tracking error | Regression beta versus CAPM, factor sensitivities and active risk; Excel matched market regressions |
| Bonds and FX | §§3.2.5–3.2.12 and 12.1–12.2.2 | Duration, curves, credit, dated obligations and FX exposure |
| Rebalancing | §§15.1–15.2 | Drift, calendar/band rules and execution; Excel FPT band test |
| Performance | §§11.2–11.3 and 16.2–16.3 | Measurement, matching benchmarks and attribution; Excel allocation bridge |
| Governance | §§16.12, 2.5–2.5.2 and 10.2 | Escalation, liquidity ladder, data checks and risk contributions |

The existing portfolio course sequence and assessments remain stable:
chapter 6 supplies the math before students estimate beta, and chapter 11 is
revisited after implementation to compare results. The retained independent
cases cover course extensions such as money-weighted versus time-weighted
return, liability matching, active risk and implementation costs. They use
original problems and do not require outside access or textbook solutions.

The eight section introductions link to the relevant textbook downloads.
The session audit adds 33 individual worked interpretations and independent
EN/VI checks to the existing theory, charts and applied worksheets. The eight
reviews and the two exams link only to ungraded chapter preparation. The
investment committee capstone retains its dataset and grading and points to
other cases for practice.
The public CSV and bilingual starter/solution workbooks cover 90 matched
Vietnamese trading dates, 4 February–13 June 2025. Stock observations are
CafeF adjusted closes, in thousands of VND per share; the VN-Index series is
a price index in points. The stock basket used for attribution is a separate,
matched equal-weight reference, not the VN-Index. No prices are simulated or
claimed executable. See the [excerpt manifest](offline-readings.json),
[excerpt builder](../../../../../scripts/prepare-investment-readings.py),
[data capture](../../../../../scripts/fetch-investment-market-sample.py) and
[workbook builder](../../../../../scripts/prepare-investment-workbooks.mjs).

## Previous Release Notes

The following records document the prior release, not assigned reading for
the current course.

Zvi Bodie, Alex Kane and Alan J. Marcus, *Investments*, **11th ed.**,
McGraw-Hill Education, 2018, ISBN `9781259277177`,
[library record](https://openlibrary.org/works/OL20739947W/Investments_-_Standalone_Book?edition=key%3A%2Fbooks%2FOL28051074M&mode=all).
The title, copyright and contents pages of a PDF in the synced Drive
`UEL/Ebook/Print/4` match this edition. The connected Drive search did not
return that PDF. Do not use chapter names or page numbers from a later edition
as if they came from the verified copy. Use original cases and cite the book
for optional reading; the assigned open materials must cover prerequisites
without requiring a personal copy of the textbook.

## Draft sequencing and release requirements

| Order | Textbook map | Teach before applying | Assessment evidence |
| --- | --- | --- | --- |
| 1 | Ch. 28 policy; Ch. 1–4 glossary as needed | Portfolio versus position; mandate, return and risk objectives, constraints, eligible instruments and policy benchmark | Write a dated policy for a fictional fund and reject an infeasible allocation even if its estimated return is high |
| 2 | Ch. 5–6 | Total and real return, average versus compounded growth, distribution and estimation risk, allocation to cash and risk aversion | Reconcile a two-period cash-free return and explain why two investors need not choose the same risky share |
| 3 | Ch. 7, *Optimal Risky Portfolios* | Covariance, diversification, feasible set, minimum-variance and efficient portfolios, estimation error and constraints | Compare two feasible portfolios under baseline and higher correlation. Check positive weights, totals and consistent frequency |
| 4 | Ch. 8–10; selected Ch. 11 and 13 | Market beta, common and specific risk, multifactor exposure, tracking error and limits of historical alpha | Explain why adding names does not remove a shared factor; reconcile exposure under a defined stress without claiming foresight |
| 5 | Ch. 16, 23 and 25 | Portfolio duration, relative spread risk, exchange-rate translation and hedge tradeoffs, limits of a single-duration match | Compare domestic-currency returns with and without a simplified hedge and show why key-rate and liquidity risks remain |
| 6 | Ch. 27–28; Ch. 3–4 for implementation | Policy weights and drift, benchmark versus actual exposures, rebalancing bands and explicit fees or turnover limits | Trade only after a breach; specify turnover convention, funding, costs and post-trade weights rather than assuming free rebalancing |
| 7 | Ch. 24 and selected Ch. 27 | Return measurement and appraisal, time-weighted versus money-weighted returns, contribution versus attribution, absolute and active risk | Reconcile arithmetic allocation, selection and interaction to benchmark-relative return; do not attribute skill from one observation |
| 8 | Ch. 28, revisited after Ch. 24 and 27 | Monitoring and governance, update signals, liquidity windows, model uncertainty and conflicts | Write a portfolio recommendation and reset policy only when objectives or circumstances change, not merely because one sleeve underperformed |

Three open support anchors already identified: CFA Institute's
[portfolio planning and construction](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/basics-of-portfolio-planning-and-construction),
OpenStax 2e [risk and return across assets](https://openstax.org/books/principles-finance-2e/pages/15-2-risk-and-return-to-multiple-assets),
and CFA Institute's [performance evaluation](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-performance-evaluation).
Assign further materials only to lessons that actually rely on them.

Status: all eight bilingual teaching units are ready for the assessed release.
Each starts with textbook-mapped theory, then uses a worked example, a
separate practice case with a collapsed solution, chapter-aligned self-checks,
and a timed review. The course also includes a midterm, cumulative final
and instructor-graded allocation and attribution memo. The fictional VND
accounts specify relevant dates and distinguish
gross and net results without implying investment advice.

## Unit 1: Policy, constraints and benchmarking

| Theory lesson | Textbook reference | Assigned companion |
| --- | --- | --- |
| The portfolio and mandate | §28.1, pp. 932–933 | CFA Institute, portfolio planning and construction |
| Return objective and risk tests | §28.1, pp. 933–936 | OpenStax 2e §15.1, realized return and volatility |
| Risk capacity and constraints | §28.2, pp. 937–939 | CFA Institute, Suitability, Compliance Practices |
| Policy weights and a fair benchmark | §28.3, pp. 939–941 | CFA Institute, benchmark selection and evaluation |
| Writing and revising the policy | §28.3, pp. 939–941 | CFA Institute Research and Policy Center, decision authority and monitoring |

The walkthrough compares a feasible 6% expected portfolio with a 7% proposal
that would leave a 60 million VND cash gap and lose 11.30% under the specified
shock. Separately, the observed quarterly gross return of 4.60% is 0.475
percentage points above the policy benchmark. The independent case has no
feasible initial proposal: changing one assumption would reduce the required
return threshold by 0.15 points, but it cannot satisfy a new cash notice that
requires 20 million more. Both workshops and all seven ungraded checks have
collapsed solutions. The separate 32-minute review draws ten questions from
a 100-item bilingual bank spanning five assessment slots and ten distinct
forms. Guest catalog and direct-route checks keep the draft private. The
opening provision also preserves edited lessons, customized bank prompts,
the timed attempt, enrollment progress and the dated completion on rerun.

## Unit 2: Returns, risk and capital allocation

| Theory lesson | Textbook reference | Assigned companion |
| --- | --- | --- |
| Holding return and purchasing power | §§5.1–5.3 | OpenStax 2e §15.1, realized return subsection |
| Compounding and averaging | §§5.2 and 5.5 | OpenStax 2e §8.4, effective-rate calculation |
| Scenario risk and estimation | §§5.4–5.7 | OpenStax 2e §13.5, probability-weighted returns |
| Cash and the capital allocation line | §§6.2–6.4 | CFA Institute, Portfolio Risk and Return, Part I |
| Risk aversion and constrained utility | §§6.1 and 6.5 | Same CFA Institute reading, preference and allocation summary |
| Chapter practice | Chapters 5–6 review | OpenStax chapter 15, exercises 2–4, plus seven original checks |

The first workshop reconciles a 2.00% cumulative nominal return with a
2.50% arithmetic mean, 1.00% annual compounded return and a 4.78% real loss.
The independent allocation case gives risky weights of 56.82% and 65% with
the same minimum cash, and 25.77% and 51.53% after varying state probabilities.
Students compare the preferences and the binding limit without treating a
modeled cash rate or scenario distribution as a market prediction.

Both workshops and all seven quick checks provide collapsed solutions. The
separate 32-minute bank contains 100 bilingual questions across ten distinct
forms, with both binding and nonbinding cash caps. Five distinct source URLs
were checked, including the realized-return subsection anchor. A database
rehearsal verified private sequence, an idempotent append and preservation of
the prior edited lesson and question, saved attempt, enrollment, and completion.

## Unit 3: Diversification and the efficient frontier

| Theory lesson | Textbook reference | Assigned companion |
| --- | --- | --- |
| Diversification and shared exposure | §7.1 | OpenStax 2e §15.2, Diversification |
| Covariance, correlation and paired returns | §§7.1–7.2 | CFA Institute, Portfolio Mathematics |
| Risk and return of two risky assets | §§7.2–7.3 | MIT OpenCourseWare, Portfolio Theory |
| Minimum variance, dominance and the frontier | §7.4 | CFA Institute, Portfolio Risk and Return, Part I |
| Constraints and unstable inputs | §7.4 and Unit 1 review | CFA Institute, Asset Allocation with Real-World Constraints |

An original four-row CSV is assigned only to the paired-return workshop. The
sample correlation is −0.80; the monthly volatility of its 60/40 mix is 2.36%,
versus 3.27% with correlation set to zero. A separate one-year case compares
the minimum-variance and minimum-return choices. A 40% Growth sleeve reaches
7% expected return at 9.82% base volatility. When correlation rises to 0.80,
that same target requires at least 12.53% volatility, above the 11% limit.
Both workshops and seven original self-checks have collapsed solutions.

Five assigned sources returned successfully. Independent checks reproduced
the CSV figures and frontier results, and drew ten non-repeating forms from
the 100-question bilingual review. A database rehearsal confirmed that only
the exact two-unit private draft accepts the append, without replacing edited
lessons or questions, an existing enrollment, a completion, or a saved attempt.

## Unit 4: Beta, factors and tracking risk

| Theory lesson | Textbook reference | Assigned companion |
| --- | --- | --- |
| Beta, the index model and residual variance | §§8.1–8.3 | CFA Institute, Portfolio Risk and Return, Part II |
| CAPM versus historical regression | §§9.1–9.2 | MIT OpenCourseWare, The CAPM and APT |
| Several factors and active exposures | §§10.1–10.5 | CFA Institute, Using Multifactor Models |
| Matched active returns and tracking error | §8.5 and preview of Ch. 24 | CFA Institute, Measuring and Managing Market Risk |
| Alpha versus evidence of skill | §9.3 and selected Ch. 13 | CFA Institute, Portfolio Performance Evaluation |

The original six-row CSV belongs only to the paired-return workshop. Actual
and policy have the same fitted beta (0.80), intercept (0.10 points per month)
and zero mean active return, but monthly tracking error is 0.4733%. The separate
two-factor case reconciles an active loss of 0.59 points to market and currency
sensitivity, then tests a revised allocation that trails policy by 0.335 points
against a 0.50-point limit. Neither case supports a skill or trading claim.
The readings, original CSV and workshop figures were checked independently.
Both workshops and seven self-checks have collapsed solutions. The timed
review uses ten questions in 32 minutes from 100 bilingual questions spanning
ten non-repeating forms. The private append checks all three predecessors and
preserves earlier lesson and bank edits, enrollments, completions and attempts.

## Unit 5: Bond portfolio and currency risk

| Theory lesson | Textbook reference | Assigned companion |
| --- | --- | --- |
| Portfolio duration, DV01 and convexity | §§16.1–16.2 | CFA Institute, fixed-income portfolio duration and convexity |
| Key-rate exposures and nonparallel shocks | §§16.1 and 16.4 | CFA Institute, Yield Curve Strategies |
| Spread duration and liquidity | §16.4 | CFA Institute, Credit Strategies |
| Matching liabilities and cash dates | §16.3 | CFA Institute, Liability-Driven and Index-Based Strategies |
| Translating foreign asset returns | §25.2 | CFA Institute, Currency Management, domestic-currency return summary |
| Forward settlement, residual exposure and fees | §§23.1 and 25.2 | Same currency reading, hedge ratios, forward terms and costs |

The guided workshop starts with two portfolios of duration 4.4. A parallel
50 bp increase implies the same 2.20% loss; a twist plus spread shock gives
losses of 4.37% and 3.14%, so the actual mix breaches a 1-point relative cap by
0.23 points. The independent USD example reconciles unhedged returns of 3.68%
and 12.32% to hedged returns after fees of 7.08% and 7.72%. The fixed notional
leaves USD 8,000 exposed, and the net break-even rate is VND 24,850 per USD.
These outcomes depend on the assumed terminal value and separate settlement fee.

The browser rehearsal covered eleven routes and both collapsed workshop tables
in desktop English and mobile Vietnamese. The five unique assigned destinations,
seven chapter-end checks and the 100-item timed bank were verified. Both
underhedges and overhedges appear in the bank. Database tests checked exact
predecessor order, idempotency and preservation of existing edits, progress,
completion and saved attempts.

## Unit 6: Portfolio implementation and rebalancing

| Theory lesson | Textbook anchor | Assigned companion |
| --- | --- | --- |
| Actual, strategic and tactical weights | §§28.1 and 28.3 | CFA Institute, Principles of Asset Allocation |
| Review calendars, bands and reset destinations | §§28.2–28.3 | CFA Institute, Asset Allocation with Real-World Constraints |
| Contributions, withdrawals and settled cash | §§28.2–28.3 | Investor.gov, Rebalancing 101 |
| Financing orders, turnover and weights after fees | §§27.5–27.6; Ch. 3 | CFA Institute Research and Policy Center, turnover and implementation drag |
| Liquidity, timing and implementation shortfall | Ch. 3; §27.6 as background | CFA Institute, Trade Strategy and Execution |

With 650 million VND in stocks and 350 million in bonds, a fee-funded
trade to 60% uses 10.0050% gross turnover, compared with 20.0050% for the
55% target. Only the 60% option clears the 12% cap; using half-gross would
incorrectly allow both. The independent practice shows that a settled
100 million deposit buys 99.7506 million in bonds and leaves 59.10% in
stocks. The same deposit arriving after the cure deadline is not a remedy.
A separate order has 1.40 million of shortfall but only 0.10 million of
explicit fees. Both workshops include collapsed explanations and all
necessary inputs, with no external data dependency.

Five distinct open reading destinations, seven self-checks and ten
non-repeating review forms from a 100-item bilingual bank were checked.
Adding the unit to the draft is transactional and requires all five preceding
units in order. The test preserves an edited prior lesson and bank question,
enrollment, completion and attempt, and recomputes the assessment's turnover,
funding and signed opportunity costs independently.
The browser rehearsal verified all ten routes, workshop tables, sidebar
readings, and the timed review in desktop English and mobile Vietnamese.

## Unit 7: Performance measurement and attribution

| Theory lesson | Textbook reference | Assigned companion |
| --- | --- | --- |
| Time- and money-weighted returns | §24.1, from p. 811 | GIPS Handbook for Firms, section 2.A on cash flow timing, Modified Dietz and IRR |
| Matching the benchmark and reporting fees | §§24.2–24.3, from pp. 823 and 826 | CFA Institute, Portfolio Performance Evaluation |
| Absolute contribution versus attribution | §24.5, from p. 835 | CFA Institute, Guide for Return Attribution Reporting |
| Arithmetic allocation, selection and interaction | §24.5 | Carl Bacon, Performance Attribution, Foundations, Brinson–Fachler convention |
| Risk-adjusted appraisal | §24.1 and Ch. 27 | CFA Institute, Analysis of Active Portfolio Management |

The first workshop links +10% and −5% to 4.50% TWR even though the
investor earned 1.6013% MWR after adding capital just before the losing
interval. A fee paid at the end reduces TWR to 3.95%, changing an advantage
of 0.30 points against the policy index to a lag of 0.25 points. In the
independent workshop, gross active return of +1.55 points reconciles to
+0.60 allocation, +0.65 selection and +0.30 interaction. A separate
−0.20-point fee leaves +1.35 points net. The exercises supply both sets
of data and have collapsed solutions. Neither a reconciled attribution
nor a short sample establishes persistent skill.

Independent tests verify the calculations and bilingual placement of the
five readings, seven self-checks and a 100-item review across ten forms.
All ten session routes, both collapsed workshop solutions and the timed
review were rehearsed in desktop English and mobile Vietnamese.
The append requires the original six units in order, keeps the course
private, and preserves existing edits, enrollments, completions and attempts.

## Unit 8: Portfolio monitoring and governance

| Theory lesson | Textbook reference | Assigned companion |
| --- | --- | --- |
| Monitoring owners, warnings and hard limits | §§28.1 and 28.3 | CFA Institute Research and Policy Center, roles and monitoring in an IPS |
| Temporary exceptions and formal policy revision | §§28.2–28.4 | CFA Institute, Asset Allocation with Real-World Constraints |
| Dated liquidity and reserve tests | §28.2 and §§28.5–28.6 | Bank of England, system-wide exploratory scenario report, §§2.1–2.2 |
| Model uncertainty, scenarios and stale marks | §§28.3–28.4; review Units 3–5 | CFA Institute, Measuring and Managing Market Risk |
| Conflicts and the decision record | §28.3; Chapter 24 appraisal | CFA Institute, Standard VI(A), Avoid or Disclose Conflicts |

The guided cash ladder compares the base case with delayed bond settlement
and increased collateral demands. Before any draw, there is a 5 million VND
payment shortfall at noon though cash is positive at 15:00. A timely draw
of 60 million maintains the required reserve through the stress, leaving
5 million of facility capacity. In the independent case, a payout brings
the stressed payment gap to 27 million and the cash needed to restore the
reserve to 47 million. Learners must act on funding and investigate an
unverified weight separately, reject late proceeds, disclose an incentive,
and keep the historical benchmark. Both exercises have collapsed solutions.

The five assigned readings, seven practice checks, and all 100 review items
were checked. The bank includes the exact warning, ceiling and scenario-limit
boundaries and both feasible and infeasible funding. The database rehearsal
appends only after the intact seven-unit private sequence and verifies
earlier instructor edits, enrollment progress, completions and attempts.
The browser rehearsal opened all ten routes in desktop English and mobile
Vietnamese, expanded both solutions, and started the timed review without
exposing answer keys.

## Assessed Release

- Midterm: after Unit 6 (75% of instruction), 18 questions in 48 minutes;
  180 distinct bilingual questions across ten forms. Final: all eight
  units, 24 questions in 64 minutes; 240 distinct bilingual questions
  across ten forms. Each form samples every in-scope unit. The eight
  section reviews have 100 questions each.
- The Minh An case requires a committee memo and separate calculation
  appendix, both PDFs. It distinguishes the prior quarter's 0.497-point
  net active return from today's decision. Students must screen the
  candidates for return, stress loss and dated cash, and test whether an
  unexpected restriction changes the decision. Grading uses five localized
  criteria and is instructor-only.
- The release verifies the exact lesson and assessment order and checks
  each bank before making the course public. The transaction keeps old
  lesson URLs, instructor changes, enrollment records, dated completions
  and frozen attempts. It keeps an existing active enrollment code and
  does not republish after an instructor unpublishes. The governance companion
  is refreshed only in locales that still match the previous stock lesson.
- The signed-in rehearsal opened all 84 session routes in both languages,
  expanded solutions, checked the two original CSV placements and downloads,
  submitted and scored both timed exams, uploaded both PDFs, and verified
  private file access and instructor feedback. The full local test run was
  88 passing tests. The reading audit checked 33 distinct external URLs.
