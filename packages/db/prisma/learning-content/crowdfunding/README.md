# Crowdfunding and Crowd Markets

Status: [catalog course](https://learn.tamph.com/courses/crowdfunding-and-crowd-markets).
The deployment provisions and publishes the audited curriculum after
validating session order and assessment capacity.

Primary text: Rotem Shneor, Liang Zhao, and Bjørn-Tore Flåten (eds.), [Advances in Crowdfunding: Research and Practice](https://link.springer.com/book/10.1007/978-3-030-46309-0), Palgrave Macmillan, 2020, DOI 10.1007/978-3-030-46309-0. The publisher provides open chapter pages. Check the license and third-party exclusions for the exact material before redistributing an excerpt. Assign a chapter or passage only where students use it.

Drive discovery: the synced UEL Ebook collection contains `Print/5/01. The Fintech Book The Financial Technology Handbook.pdf`. Wiley's table of contents confirms that _The FINTECH Book_ includes a crowdfunding and marketplace lending reading (pp. 144–146). Keep it as an optional comparison rather than the primary text. The publisher's open crowdfunding volume is more focused and accessible.

The Drive course folder `UEL/Gọi vốn cộng đồng` also contains syllabus 59 and a PDF copy of the adopted Springer volume under `Cô Trúc`. The site links to the publisher's open chapters and five assigned CC BY 4.0 excerpts from the [published copy at the University of Strathclyde](https://strathprints.strath.ac.uk/90595/). Students do not need access to the private Drive copy.

| Teaching sequence             | Primary reading and applied work                                                                                                                                                                                                               |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Crowd financing models        | Ch. 2 and selected comparisons from chs. 5–7. Compare contractual claims, all-or-nothing and keep-it-all terms, campaign goals, collection, reward delivery and net cash. Use the same fictional workshop campaign across the opening lessons. |
| Platforms and matching        | Chs. 2 and 11, with Rochet and Tirole on two-sided markets. Measure conversion and both sides of a marketplace separately, then audit a matching and settlement timeline.                                                                      |
| Lending and investment        | Chs. 4–5. Trace cash flows to backers and borrowers; distinguish promised returns from realized net returns, liquidity and concentration. Add transparent pricing and credit loss scenarios with synthetic inputs.                             |
| Governance and controls       | Chs. 8–9. Audit conflicts, custody, disclosures, and disputes. Historical chapters are not current law. For any local regulatory claim, check the applicable jurisdiction and official effective text.                                         |
| Outcomes and network evidence | Chs. 3 and 11 provide context. Supplement them with original exercises on cohort selection, missing outcomes, model validation and fairness, and with documented public research where appropriate.                                            |
| Capstone                      | Compare two proposed platform policies using an independent synthetic campaign and lender dataset, an auditable workbook or script, and a short decision memo.                                                                                 |

The UEL outline is a coverage checklist, not a required chapter order. Keep prediction markets and crowdsourcing as separate comparisons and cover the original credit, outcome-metric, and network-data topics before publication. Do not encode the book's historical country examples as live rules.

Each section now teaches definitions, mechanisms and tradeoffs before its
first applied lesson. The five foundations assign Chapter 1's stakeholders and
process, Chapter 11's framework, Chapter 5's equity process, Chapter 8's
platform risks, and Chapter 3's volume figures, respectively. Learners read
the designated passage with a question to answer, then see a small
illustration and check their understanding before the longer cases.

## Opening section

Thirty-five bilingual sessions start with contributor claims and model choice,
then apply restrictions, collection thresholds, net cash and time cutoffs.
New worked readings compare a break-even goal with the production ceiling,
derive a cap for each reward mix, isolate shipping geography, and budget for
replacements as an obligation without new sales. The staged release example
distinguishes a positive closing balance from a timing gap. Chapter 2 supports
the promises and governing model choice, and Chapter 6's post-campaign
discussion supports the reward capacity decision.

Three worksheets use different inputs and decisions. The original
workshop-campaigns.csv traces pledged, collected, and available cash under
fee and failed-payment scenarios. The new production-reservation-tiers.csv
has one row per tier, number of kits and proposed orders, and price and
shipping in thousand VND per order. It is synthetic and has no missing
values. Learners compare two feasible mixes and recheck costs at fixed
capacity. Campaign-procurement-calendar.csv compares two alternative supplier
plans, with one complete synthetic row per plan, amounts in thousand VND,
and orders, minimum and capacity in kits. Learners contrast positive campaign
remainder with a missed deposit, then move the payout date and compare
minimum cash. The preceding cases distinguish a waitlist from settled orders,
refund fee bases, sponsor timing, capacity after quality inspection, committed
costs after cancellation and consent for substitute rewards. Each CSV is
linked solely to its own workshop.

Students also check a funding trigger that depends on a major pending
contribution, a paid add-on with its own production bottleneck, and a stretch
reward owed to existing backers. Further cases trace a supplier credit to the
correct bill, distinguish sunk costs from future cash, and account for
packaging costs that jump at capacity boundaries. The separate
campaign-joint-stress.csv worksheet compares paid demand and delivery costs
under a shared disruption and checks capacity before ranking alternatives.

The 32-minute opening review draws ten questions from 138 bilingual items,
including the permitted-use gap and capacity versus funding distinction.
Tests reproduce the worksheet and reading calculations, cutoff accounting,
and ten non-repeating review draws.

## Marketplace participation and matching

Twenty-nine bilingual sessions cover crowdsourcing versus funding and forecasting,
practical access, same-side and cross-side effects, unique supply across
platforms, fee allocation, contribution after costs, and visitor cohorts. An
allocation case shows who gets which slot, not just how many slots fill.
A documented marketplace experiment supports the separate lesson on shared
capacity and interference. Payment practice distinguishes attempts, copied
rows, settlements, completed transfers and the closing payout queue. Additional
worked cases compare reservation deadlines with confirmed release, enforce
inventory quotas across storefronts, and measure 48-hour checkout on orders
observed for the full window. Other cases trace voucher reimbursements,
vendor concentration and backup capacity, and staffing costs and limits.

The real-case comparison assigns Kickstarter's explanation of its funding
model and Kiva's guide to partner repayment reporting. Learners trace an
actual repayment record to a loan before interpreting a separate, hypothetical
net-transfer example. The lesson does not treat either reading as a current
regulatory rule or compare incompatible success metrics.

The original marketplace-cohorts.csv compares four outcome rates across
matched windows. The separate checkout-and-payout-capacity.csv workshop
compares one-day policies with common demand, fees and costs in thousand
VND, and a queue opening count and throughput cap. The inputs are synthetic
and complete. Learners justify a second pilot subject to service and budget
constraints, and retest costs or staffing separately. In the processor
comparison worksheet (processor-clearing-comparison.csv), learners tie a batch
to the bank, compute current vendor payouts and contribution separately, and
recheck the decision when a reserve is released before closing. Each worksheet
is assigned only where used. The 32-minute review draws ten questions from
128 bilingual items, including fixed-window settlement and dated cash
reconciliation, with ten non-repeating attempts and matching keys checked.

## Lending and investment

Thirty bilingual sessions follow Chapters 4–5 from borrower and lender
cash flows through loan servicing, repayment schedules, effective fees,
and dated cash coverage. Learners separate exposure at default, loss
severity and expected loss; compare recoveries at a common date; simulate
priority and pro-rata allocations; and measure default on a common
observation horizon. Equity practice distinguishes ownership dilution
from new cash raised and proceeds to a selling founder. Additional cases
reconcile partial installments and early payoff, model three interest
treatments during a payment pause, and separate capped guarantee claims
from cash, overdue installments from affected balances, and distributions
from estimated remaining value. A follow-on issue adds the cash cost of
keeping an ownership share. Chapter 4 is
assigned only for the loan process and risk assessment discussion.
Chapter 5 is assigned in the foundation where learners study the share issue process.

Only the portfolio workshop uses one-year-loan-cases.csv to compare a
probability-weighted outcome with a shared-default stress. The separate
underwriting-payment-calendar.csv is for the repayment calendar workshop;
it is synthetic, one row per month, with complete amounts in million VND.
The worksheet moves a receipt between periods without deleting it. Its
bilingual chart uses the same running balances, and the text states the
exact values. The separate workshop-financing-offers.csv compares three offers
against two constraints: dated cash and founder ownership. Learners calculate
how much of a customer payment can arrive a month late without missing the
minimum cash requirement.
Tests verify the worked cases, the attachment placement, and ten non-repeating
attempts from the 123-item lending review bank.

## Governance and payout controls

Twenty-eight bilingual sessions cover disclosure and recusal, access by role,
verification of changed payment instructions and evidence age, reconciliation
and reversals, dispute reserves, and investigation priorities. They
distinguish platform policy from public law and show how to interpret hold
queues and audit samples. Worked cases bind approval to a specific revision,
track paid and queued commitments against one obligation, and account for
verified overlap in reserves. Learners apply a dated policy change and test
whether both reviews can finish before closing. Other examples preserve
appeal history and distinguish backlog repairs from defects on new files.
Chapters 8 and 9 are linked for control design and formal institutions,
respectively. The controls, cutoffs and money movements are
fictional, not rules of a real payment provider.

Three data files are assigned independently. Payout-review-cases.csv tests
each failed check and a row with multiple holds. Event-cutoff-reconciliation.csv
is a synthetic event feed with positive amounts in million VND, separate
event and recording hours, and one deliberate exact repeat. Learners
reconstruct the original close, correct only the same time window, and
distinguish the subsequent close. Payout-authority-and-reserves.csv asks
learners to reconstruct the proposed batch, document each hold and recheck
two separate changes in evidence. Checks reproduce cash, ratios and control
failures, and reject conflicting rows with the same ID. The 32-minute review
draws ten questions from 123 bilingual items and was checked for ten
non-repeating attempts, scoring and answer privacy.

## Outcomes and network evidence

Drive contains the primary textbook in the course's shared reference folder.
Use the publisher's open chapter links for learner access. The original UEL
outline's analytics topics require performance measures, predictive and
econometric models, applied network analysis, and alternative data. Twenty-eight
sessions cover follow-up windows, coverage, case mix, missing outcomes,
calibration and prevalence, shared-backer networks, and differences between
assignment, adherence, and observed outcomes. New cases reconstruct
decision-time records and networks, compare equal-district with pooled
rates and measure review burden separately by group. Learners distinguish
cash collected per campaign from cash per successful campaign, interpret
sampling uncertainty, and test a result fixed before a pilot began.
Chapter 3 figures 3.1–3.2
support the historical volume comparison. Outside readings are limited to
the relevant confusion matrix, calibration and policy lessons. The
calibration points and the same-language table show the exact band results.

Repayment-review-cohorts.csv supports a frozen threshold, stable ordering,
capacity and channel-specific recall. Review-policy-costs.csv supports a
separate budget decision. Each of its four complete synthetic rows represents
one policy applied to one cohort, with shared denominators within each cohort,
cost per contact in thousand VND and a stated staff capacity. Learners pick
on validation, compare the untouched test and show how break-even depends
on an assumed benefit, not realized savings. In the separate rollout worksheet,
rollout-evidence-by-organizer.csv, learners bound differences before and after
verifying outcomes, check two preset thresholds, and state what earlier
performance cannot establish. Each file is linked only in its own workshop.
Tests reproduce the metrics, graph, network counts, budget ranking and
rollout conditions. The timed review draws ten questions from 123 bilingual items.

## Capstone and cumulative assessment

An independent decision brief compares staffing a payout exception desk with
running a loan follow-up pilot. Its two original CSVs include a payout with
multiple holds, equal-score loans competing for one slot, and an unverified
repayment. The instructor rubric supports a memo and reproducible calculation
appendix. Neither assigning the employee nor measuring the held amount
establishes an avoided loss or a causal benefit. The local PostgreSQL test
submits two PDFs, checks no AI grading job is scheduled, and records completion
after an instructor passes the project. The capstone follows the final exam.

The midterm follows the first three sections at 63% of the teaching sequence;
it draws nine questions from 105. The final draws 15 from 175 across all
five sections. Separate scenarios distinguish the timed reviews, midterm
and final. Both exams support ten non-repeating attempts with bilingual
scoring and public question payloads that omit the answers.

## Release readiness

The curriculum now has 150 teaching sessions, seven timed assessments with
915 questions, and one capstone. Fifteen new lessons teach the general rule
before the case and include contrasting examples, independent practice and
distinct review prompts. Eighteen original CSVs remain linked only from the
sessions that use them, with matching targets in both languages.

The fresh-database rehearsal checked the release gate and redeemed an
enrollment code. The in-place rehearsal upgraded the historical 135-session
draft without removing a translated lesson edit, edited question, frozen
attempt, reading record or earned completion. An instructor-created draft
without the repository's provenance marker is not changed or published.

See the [theory-first audit](../THEORY-FIRST-AUDIT.md#crowdfunding-and-crowd-markets-before-application)
for the topic and assessment map.

## Textbook Chapter Practice

The chapter update adds ten standalone readings at the front of the five
sections and five optional practice sets before the timed section reviews.
The existing case lessons remain after the foundations. The chapter maps
assign the specific book topic, table, or figure that supports the theory.
The questions and expandable bilingual explanations are original because the
primary text is a research collection, not a workbook.

| Section | Read before cases | Check before the review |
| --- | --- | --- |
| Funding models | Ch. 2: rights, model choice and release thresholds | Classify a hybrid claim; separate the funding threshold from usable cash |
| Platform markets | Chs. 11 and 2: financial function, technology and intermediaries | Distinguish unique campaigns, compatible matches and completed trades |
| Lending and investment | Chs. 4 and 5: allocation of credit risk, ownership and exit | Distinguish servicing from exposure, and dilution from a realized loss |
| Governance | Ch. 8: stakeholder conflicts, disclosure and safeguards | Separate prevention from detection and connect evidence to an approval |
| Outcomes | Ch. 3: scope and units of historical market figures | Separate volume from delivery; compare equal follow-up and report missing outcomes |

This update keeps the existing session URLs and all seven timed assessments.
Its PostgreSQL rehearsal verified a frozen attempt, all 915 bank items,
reading progress, and an instructor-edited Vietnamese introduction. A passed
section keeps credit after the new readings appear; optional practice never
counts toward completion.

## Syllabus 3.7: Banking as a Service

The banking-partner reading now defines the service delivery arrangement before its repayment case. It contrasts funding, loan ownership, servicing and payment processing. Chapter 4 supports the funding-model comparison. The U.S. agencies' third-party deposit statement supports the separate discussion of split records, but is not presented as a Vietnamese rule or as a rule for the exercise's loan. The existing case and collapsed practice still reconcile the app event, settlement and posting.

Two new conceptual questions were added to each of the existing lending review, midterm and final pools. The formats, difficulty rules, scope, scores and draw sizes are unchanged. The migration only updates the stock lesson; the rehearsal preserved a customized lesson, all previous questions and blueprints, earned progress and a frozen attempt. Local enrolled checks exercised both languages.

The resource audit found matching link targets across all 173 bilingual session bodies, including chapter introductions and ungraded practice. All 18 assigned local files exist, and all 145 worked-practice bodies checked contain an expandable answer in both languages. The prediction-market lesson now uses the [published journal copy](https://www.aeaweb.org/articles?id=10.1257/0895330041371321), which offers the full article; the threshold exercise explicitly requests the [English confusion-matrix guide](https://developers.google.com/machine-learning/crash-course/classification/thresholding?hl=en). Both migrations preserve customized language versions and leave assessment data alone. A full lesson-by-lesson bilingual editorial review remains separate from this resource check.

## Syllabus 1.1–1.2: Online capital markets and access

The funding-model foundation now uses Chapter 10, “A Brief History of Crowdfunding” and Figure 10.1, to contrast a newspaper donation drive, an early online reward offer, and peer-to-peer lending. It separates changes in reach and recordkeeping from the underlying contribution rights, and includes independent practice with an expandable explanation. The access lesson uses Chapter 11, Table 11.1, to connect shared services to visibility, eligibility and practical access before the existing application case. It distinguishes shared infrastructure from shared ownership and does not treat opening a portal as evidence of equal participation.

All 145 stock self-checks have bilingual feedback for correct and incorrect submissions: funding models (34), platforms and matching (28), lending and investment (29), governance and controls (27), and outcomes and network evidence (27). Each explanation addresses the specific result or distinction being tested. The rollout leaves the original prompts, options, correct answers, recorded progress and graded question banks unchanged.

The two revisions retain their session URLs, original practice and self-check keys. Each adds a distinct question to its own review, the midterm and the final. The database rehearsal checked exact bank and blueprint preservation, prior credit and reading progress, a frozen final, instructor-edited text, and repeat execution. An enrolled local browser check verified the order, readings and collapsed practice in both languages.
