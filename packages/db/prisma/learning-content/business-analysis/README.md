# Business Analysis

Status: [live course](https://learn.tamph.com/courses/business-analysis).
The original release has 150 teaching/workshop sessions, eight introductions,
eight section reviews, a midterm, a final, and an instructor-graded capstone.
The production setup hook provisions and publishes only the expected
versioned course, without modifying instructor-created courses.

Primary textbook: Debra Paul, James Cadle, Malcolm Eva, Craig Rollason, and
Jonathan Hunsley, [Business Analysis, fourth edition](https://www.oreilly.com/library/view/business-analysis-4th/9781780175126/),
BCS, 2020. Print ISBN 9781780175102. UEL outline 58, read from the
synced Drive copy, lists the 2014 BCS edition and the older IIBA BABOK.
No matching textbook PDF was found in the synced UEL Ebook collection
by title and author. Use the fourth edition's exact sections and original
lesson text; do not upload a purchased copy. The free
[IIBA Business Analysis Standard](https://www.iiba.org/knowledgehub/the-business-analysis-standard/)
supplies an accessible companion. Neither a paid account nor coding
is required for the course exercises.

## Sequence And Coverage

The original outline groups its learning outcomes into five chapters.
The eight LMS modules below separate strategy, feasibility, planning,
change control, and evidence into teachable steps while retaining the
syllabus coverage. Use one fictional campus reimbursement service
with different, clearly bounded samples for different lessons.

| Module | Primary passage in BCS 4e | Learner evidence | Status |
| --- | --- | --- | --- |
| Needs, stakeholders and decisions | Ch. 1, range of analysis activities and role variants; ch. 4, situation investigation and service context; ch. 6, stakeholder perspectives and responsibility charts; ch. 10, types of requirement | Define a measurable problem and trace benefits, assumptions and trade-offs before choosing a change | 18 sessions and the section review |
| Current operations and the target state | Ch. 3, strategic alignment; ch. 7, enterprise level, process hierarchy, and measurement; ch. 8, gap analysis and POPIT | Trace handoffs, identify a bottleneck, compare batch schedules, and distinguish first-pass success from eventual completion | 21 teaching sessions and the section review |
| Feasibility, risk and quantitative reasoning | Ch. 9, assessing feasibility, investment appraisal, and structure of a business case; ch. 5, quantitative approaches | Compare cost, payback, forecast risk and sensitivity to assumptions without confusing a relative ranking with a required threshold | 22 sessions and the section review |
| Planning requirements work | Ch. 4, the analysis service framework; ch. 6, role assignments; ch. 13, delivery lifecycles and roles | Reconcile specialist capacity and approval cutoffs, preserve evidence ownership, and make deferrals explicit | 19 sessions and the section review |
| Requirements scope and change control | Ch. 12, managing requirements; ch. 11, requirements catalogues | Trace a baseline, scope temporary exceptions, and verify rollout readiness and actual adoption before closing | 19 sessions and the section review |
| Elicitation and evidence | Ch. 5, investigation techniques, quantitative approaches and applicability; ch. 10, requirements elicitation | Design non-leading questions, reconcile survey coverage, limit personal data and distinguish independent from derivative records | 17 teaching sessions and the section review |
| Prototyping and existing systems | Ch. 5, scenarios and prototyping; ch. 8, design thinking; ch. 11, using models to maintain a solution | Compare protocols, audit first exposure, rehearse backstage handoff and assess legacy workarounds in a shadow trial | 19 sessions and the section review |
| Model, verify and validate requirements | Ch. 11, modelling functional and data requirements and cross-checking models; ch. 12, requirements validation; ch. 13, deliverables | Link models to versioned tests; check decision coverage, retry behavior, migration, and the evidence required to release | 23 sessions and the section review |

Release rehearsal: built the draft, published it once, repeated the hook
without changes, redeemed a code twice with one recorded use, and checked
that an existing enrollment and completion were unchanged. A local
student authenticated, opened English and Vietnamese lessons, fetched the
assigned survey file, failed then passed a reading check, and completed
all ten assessments through the Learn API. The course page displayed the
assessment-based finish date. The localized capstone rejected a one-file
submission, accepted the full two-PDF submission, and recorded a separate
completion after instructor grading. The app and database were local
test instances.

The reading inventory was generated from each assembled lesson, not from
the folder's reference list. The linked BCS and IIBA passages were matched
to the stated chapters and tasks where used. The BPMN gateway PDF opens at
PDF page 320 and the parallel example follows on pages 323–324. Both W3C
pages were checked in the browser, where the keyboard and error criteria
were readable; the command-line fetch was blocked.

## Textbook Chapter Practice

Each existing section now opens with its BCS chapter map and two standalone
explanations before the worked material. A separate untimed practice set
appears immediately before each timed review. It contains four original
conceptual checks with collapsed solutions in English and Vietnamese. The
new readings cite exact BCS 4e chapters and topics as optional references
and assign the relevant pages of the free 2025 IIBA standard. Neither the
theory nor the original practice requires an O'Reilly subscription.

| Section | Concept path before the worked material |
| --- | --- |
| Needs and stakeholders | Need, value, solution and roles; authority versus impact (BCS 1, 4, 6, 10) |
| Enterprise | Capability versus process; current state, target state and gaps (BCS 7–8) |
| Feasibility | Mandatory screening, do-minimum baseline, incremental value and liquidity (BCS 9) |
| Planning | Evidence deliverables and forecast effort; authority across delivery approaches (BCS 4, 13) |
| Change control | Versions and approved baselines; impact, approval and adoption (BCS 11–12) |
| Elicitation | Select evidence by question; confirm claims without erasing discrepancies (BCS 5, 10) |
| Prototyping | Fidelity, observed behavior and what a shadow pilot can establish (BCS 5, 8, 11) |
| Validation | Cross-check models; distinguish verification, validation, acceptance and outcomes (BCS 11–13) |

The upgrade adds 16 required readings and eight optional practice sessions.
The populated database rehearsal retains the original session URLs, all ten
assessments and 1,277 bank items, a frozen attempt, and a Vietnamese
instructor edit. New readings receive credit in already passed sections.

## First Module Audit

The first required lesson defines each IIBA core concept before the
reimbursement case. The following lessons separate funding authority from
analysis, then teach requirements before asking learners to compare proposed
designs. Stakeholder impact is distinct from influence. The later worksheet
counts only eligible cases observed for the full period and distinguishes
incidence from call workload and the error guardrail. It is the sole lesson
that downloads `receipt-evidence.csv`. The integrative brief requires a
specific decision and authority, not merely a description of the pilot.
New lessons ask learners to separate observed symptoms from proposed
causes, set an owner and response for a safeguard, and scale the required
evidence to the consequences and reversibility of the decision.

The timed section bank uses separate settings and figures. It assesses
requirement categories, authority, conflicting observations, comparable
denominators, and what to do when an option violates a guardrail. It is not
the midterm or the final bank.

The 76 inline checks in Needs, stakeholders and decisions (17), Current
operations and the target state (20), Feasibility (21) and Planning (18)
explain the answer after either a correct or incorrect submission in both
languages. This update leaves question wording, options, keys, graded banks
and saved records unchanged and skips instructor-edited lessons. Feedback
for the remaining four sections is still open.

## Enterprise module audit

The sequence defines process boundaries first, then shows role handoffs,
exclusive and parallel branches, queue reconciliation, and cohorts that
include overdue open cases. POPIT and the decision table precede target-state
testing. The subsequent case-mix and handoff reconciliation lessons prepare
students to audit a synthetic pilot before rehearsing exceptions. Only that
audit lesson downloads `enterprise-service-pilot.csv`. The choice to retain
overdue open cases and the separate check-recorded denominator were both
verified at minutes 45 and 60 against the CSV.

Only the follow-on shift worksheet uses `enterprise-shift-workload.csv`.
The test independently reconstructs the 12-minute review overload at the
evening counter and shows why transferring 15 minutes creates a deficit
in another shift. The timed review draws ten questions on process interpretation,
measurement, control and pilot decisions. Its 104 items support ten non-repeating draws
and use different evidence from the worksheet. The assigned BCS and BPMN
pages introduce SIPOC, gap analysis and gateway semantics where learners need
them, not in the quiz or the introductory session.

## Quantitative Coverage

UEL outline 58 names initial risk assessment, linear combinations of random
variables, time series and matrix algebra. The feasibility module teaches
these through an initial risk log, a joint workload distribution, rolling
forecasts evaluated using only data already observed, and a per-role staffing
matrix. The end-of-module decision brief integrates screening, sensitivities,
dated incremental cash flows, and approval staging. Only the cash timetable
workshop assigns `feasibility-cash-timetable.csv`. Its check reproduces the
reserve breach under a delayed receipt, a deferred payment and a reversal
of same-week event order. The 107-item section review includes distinct
cash-flow and forecast exercises, an overload probability check, and
observer-to-action matching.

## Planning And Change Control

Planning distinguishes accountability from work, then teaches effort by role,
calendar dependencies and approval access. Only the planning rehearsal uses
`planning-work-plan.csv`. The numbers and dependency chain are checked
independently, including the optional prototype and a missed review slot.
The extension separates a resource conflict from a dependency, works
backwards from the actual packet cutoff, and sets limits on early work and
on which decisions a substitute source supports. The 105-item review
assesses these decisions with examples distinct from the lessons.

Change control defines scope and a baseline before introducing traceability,
priority and impact. Only the register workshop uses
`requirement-impact-register.csv`. The test separates the proposed and
effective versions, follows all six descendants of the notice rule, and keeps
the unrelated independent-approval rule and its test intact. Further lessons
compare incompatible requests, recheck what still needs work when a baseline
changes, and separate a deployment rollback from reversing a payment.
Only the exception workshop assigns `change-exception-audit.csv`. Its
reconciliation checks the inclusive start, exclusive expiry, missing time,
and a prior final decision that must not be reinterpreted. Each of the two
timed reviews supports ten full draws without repeating items.

## Elicitation Audit

Method selection precedes interviews, observation, documents, interfaces and
group techniques. Confirmation lessons separate the source, the finding and
the proposed requirement from the approval decision. Only the worksheet
links to the synthetic `elicitation-evidence-log.csv`. The test reconstructs
the four matched waits and excludes incomplete, reversed and non-event
records. The section bank uses separate evidence and covers technique choice,
source conflicts, authorization, sampling limits and matched records.
Only the survey workshop uses `elicitation-survey-reach.csv`. The checks
distinguish the denominator at invitation, reply and question level and
do not turn absent responses into zero reported problems. The quiz tests
survey wording and coverage, data minimization and traceable corroboration.

## Prototyping Audit

Prototype fidelity and neutral scenario design precede keyboard, error
recovery, and paper tests. Legacy state reconstruction distinguishes observed
behavior from applicable policy and stays within permitted synthetic samples.
Only the threshold workshop links to `prototype-legacy-cases.csv`. The test
reconstructs the exact two boundary conflicts, holds the unknown eligibility
cases, and distinguishes the two notice events from a single logical case.
Only the first-exposure workshop links to `prototype-first-exposure.csv`.
It preserves an invalid first attempt as unknown, separates helped
completions from independent ones, and checks disclosures across all valid
attempts, including retries. Later lessons distinguish timing from
think-aloud observations and validate the internal evidence behind a
visible status. The legacy comparison checks scope and authorized
differences without permitting live actions. The 109-item timed review
uses distinct settings and tests those boundaries.

## Validation And Capstone

Validation lessons distinguish verification of the requirement, confirmation
of stakeholder value, and acceptance of the delivered behavior. The workshop
tests the exact threshold, ineligible cases and missing receipt evidence with
`validation-acceptance.csv`, preserving older-version regression evidence.
The capstone uses a separate `capstone-pilot-claims.csv` with unknown outcomes;
students submit two PDFs and an instructor grades the results. Both data
files have independent reconciliation tests and are assigned only to the
activity that uses them.

The expanded validation lessons distinguish approval permissions from reporting
access, a denied action from its downstream effects, and coverage from passing
results. The cutover walkthrough checks the exact boundary, the correct source
clock and the holdings queue for records without a trustworthy receipt time.
The final sign-off lesson distinguishes permission to run a limited trial
from permission to release.
The follow-on lessons separate confirmation, regression, and a blocked
test. The migration example keeps totals constant while exposing a missing
key and a duplicate. The section bank checks these distinctions with
separate cases. It also checks how missing values affect a decision,
whether a decision table covers an exact threshold, and how to bound
acceptance results when notices have not yet been matched.

## Timed Exams

The midterm scope follows the nearest instructional boundary to 70% of the
course. The final covers every section. Neither uses the section review
questions. Tests build ten non-repeating bilingual draws for each exam,
verify complete grading and separate published answer data from student
question data. Recheck topics and scope after expanding the teaching
sequence; passing the bank tests does not make the course ready to publish.
