# Learning Hub teaching audit

Scope: the five courses released after the R for Finance benchmark, as of
`163e9577`. The inventory uses the provisioned catalog, not just source
templates. It counts prose in reading, introduction, workshop and interactive
sessions; videos, timed assessments, and coding submissions are excluded. English
word counts help locate thin material; they are not a teaching target and do
not assess Vietnamese quality. Some resources are wired separately from lesson
text, so counts of inline links alone are not a resource inventory.

| Course | Teaching sessions | English median | Under 150 words | Finding |
| --- | ---: | ---: | ---: | --- |
| R for Finance (benchmark) | 199 | 425 | 1 | Standalone explanations, practice files, output interpretation |
| Introduction to Python in Finance | 106 | 141 | 59 | Small inputs and limited downloadable practice; add reproducible larger cases |
| Machine Learning | 162 | 67 | 152 | Short explanations and repetitive workshops; no original lesson downloads |
| Data Mining | 163 | 67 | 153 | Narrow Weka examples; missing spreadsheet walkthroughs, tables, and worksheets |
| Microeconomics | 146 | 132 | 92 | Worked calculations are often compressed; improve diagrams, units and intermediate steps |
| Macroeconomics I | 138 | 95 | 107 | Add explanations connecting indicators, charts, and policy conclusions; keep useful textbook assignments |

Existing bank and code checks proved particular submissions can be scored.
They did not establish depth, transfer, or the reading experience in either
language. Do not mark the full-course audit complete on that basis.

The introductory Python and Machine Learning timed banks mostly rotate
inputs around the same small functions and bug types. The executable labs
are worth keeping, but add new-context questions that require choosing a
method, interpreting output, or finding a failure not already named in
the prompt. Data Mining's current bank mainly rotates short concept and
workshop scenarios; add file-based and chart-reading cases with enough
evidence to justify a decision. The economics banks already include
contextual cases, but numerical distractors alone do not check graph
reasoning, choice of denominator, or whether a policy conclusion follows
from the assumptions. No timed assessment was replaced in this first pass.

## Guide for each course

- Apply the [theory-first audit](../THEORY-FIRST-AUDIT.md). For each main idea,
  check the definition, mechanism, relevant tradeoffs and textbook passage
  before the first substantive example, lab or assessment.
- Read the learner path in Vietnamese and English, including inherited sessions,
  not only new chapters. Keep stable session IDs and fix, merge, or distinguish
  overlapping explanations instead of multiplying short sessions.
- Show how a result follows from defined inputs: label dates, units,
  denominators, comparison groups, and intermediate outputs. Explain one
  plausible mistake and when the conclusion would change.
- Provide original data, worksheets, or an authorized reading where students
  actually use them. Confirm that the assignment says what to open or check and
  does not link to an unrelated session or chapter just to fill a resource slot.
- Compare the bank and practice tasks to the actual course outcomes. Test
  distinct inputs and plausible wrong code for coding courses. In Data Mining,
  let students produce and interpret substantive artifacts in a spreadsheet or
  Weka without coding. In economics, check diagrams and interpretation as well
  as arithmetic.
- Provision against saved stock and instructor-edited fixtures; retain existing
  progress and attempts. Verify the live route and distinguish anonymous checks
  from testing authenticated student workflows.

## Remediation in progress

Machine Learning: one core teaching sequence per section now separates the
concept, worked arithmetic, and a new independent coding task with an original
bilingual worksheet. This covers 24 lessons across eight sections. The
foundations section now has nine more rewritten lessons distinguishing target
construction, outcome coverage, and generalization. These cases run in Python;
the outcome-coverage practice uses a downloadable synthetic cohort. Six more
topics (18 lessons) cover regression residuals, rolling forecasts, market
exposure, odds, separation, and capacity-aware review. The Python exercises
include a future-data leakage check and two lesson-specific CSVs. Six further
topics (18 lessons) cover neighbor coverage, voting, frozen k selection,
conditional independence, text encodings, and comparison with a held-out
probability baseline using a downloadable cohort. The final nine inherited
topics (27 lessons) cover margins, kernels, probability evaluation, regression
splits, pruning, leaf audits, bootstrap voting, random feature selection, and
joint permutation. Both new CSVs are assigned to the practice that uses them.
All ten timed assessments now rotate 1,584 new bilingual cases alongside the
remaining code-debugging items. The bank checks execute output-tracing snippets,
verify scoring and rotation, and preserve custom settings and saved attempts.
The Bernoulli reference is assigned only to the lesson comparing text encodings.
Each of the eight decision memos now supplies evidence, a Python deliverable,
and a worked recommendation. The eight interactive labs now explain an actual
controlled change, a third case, and what the resulting number cannot show;
the controls and their completion checks stay in place.

The 32 existing Machine Learning teaching topic pairs now share runnable
English and Vietnamese Jupyter materials between the worked example and
independent practice, covering 64 existing pages. Eight core worksheets
now have executable examples and solutions, and their lesson pages reveal
the combined worksheet and answer PDF only inside the solution panel.
The six CSV exercises use their assigned fixture, while their worked
examples run without data downloads. All 128 notebook variants ran in
Python, including checks for forecasting leakage, class-condition and
missing-outcome distinctions, capacity, and minimum leaf sizes. The
upgrade rehearsal preserved original lesson positions, self-checks,
instructor wording, enrollment, completion and a frozen final attempt.
The separate Machine Learning pathways now have notebook support across
52 pages: eight studios (readings, traces, comparisons, and independent
practice), eight decision memos, nine scientific Python labs, the final
synthesis, and two recorded lessons. All 112 localized files match their
lesson and hide the solution link by default. The eight studio notebooks
reproduce their three scores and use a fourth, controlled input. The
scientific exercises distinguish prediction from evaluation, use synthetic
data, and state which kernel packages are needed. Solutions check paired
forecasts, fixed validation thresholds, independent model selection, and
correlated-feature permutation. The video notes are original summaries,
not transcripts. An upgrade rehearsal preserved all 182 session positions,
existing assessment configuration and keys, a saved completion, an
instructor edit, and a frozen final attempt. The populated course contains
2,640 active bilingual graded questions and no active short-answer items.
### Machine Learning: Syllabus Coverage

Cross-checked the eight chapters and four learning outcomes in the supplied
UEL syllabus (source 52). The primary text is [An Introduction to Statistical
Learning with Applications in Python](https://www.statlearning.com/resources-python).
Use Forecasting: Principles and Practice for ARIMA, OpenStax Principles of
Finance for CAPM, and scikit-learn's Naive Bayes guide where ISLP does not
provide dedicated coverage. Assign these readings only in the matching lessons.

| Syllabus topic | Practice and assessed evidence |
| --- | --- |
| Learning problems and development | Define a target and its observation window, distinguish supervised and unsupervised learning, inspect label availability, and compare validation splits for new customers or later cohorts. |
| Linear regression and applications | Fit and compare simple and multiple models, trace gradient steps, compare paired ARIMA forecasts, and distinguish the CAPM expected return from a fit conditional on a realized market return. |
| Logistic regression | Interpret score and probability, choose thresholds under fixed capacity, and check measured cost and missing outcomes for synthetic credit or tax reviews. |
| K-nearest neighbors | Trace votes, handle tied distances and distant cases, standardize from training data, and check accuracy together with prediction coverage. |
| Naive Bayes | Use class priors and conditional likelihoods, compare text encodings, and interpret the effects of correlated evidence and changing prevalence. |
| Support vector machines | Interpret margins and kernel behavior, choose settings on validation data, and diagnose a probability mapping scored on the data used to fit it. |
| Decision trees | Trace predictions through splits, work with leaf size and pruning, and prefer the simpler tree when validation errors tie under that selection rule. |
| Random forests | Distinguish per-tree bootstrap rows and per-split feature selection, check eligibility for out-of-bag voting, and interpret joint permutation of correlated features. |

Each section has its own review pool. The midterm uses the existing
Learning Hub placement rather than copying the syllabus week; the final
draws from all eight sections. LO1 (algorithm principles) and LO3 (evaluation
and tuning) are assessed in the timed banks; LO2 (building a financial model)
is also practiced in executable notebooks and coding exercises. The optional
synthesis presentation supports LO4 (teamwork and presentation); the
self-paced LMS does not certify teamwork or apply the classroom grade weights.

The regression review, midterm and final each have 36 stronger ARIMA/CAPM
items in their existing linear-model slots. They test differencing and ARMA
terms, fair comparisons, matched excess returns and cutoff reasoning, not
just arithmetic. They retain the blueprint, scoring policy, rotation capacity
and published question IDs. The four refreshed lessons keep their position,
timing and completion rules. The upgraded ARIMA notebook uses two seeded
series to show that adding the MA term does not always reduce out-of-sample
error. Local tests executed both comparisons and rehearsed an existing
course upgrade with an instructor edit, enrollment, completion and frozen
final attempt. A signed-in production walkthrough is still outstanding.

Data Mining: all nine sections now have a revised concept, worked example,
and independent no-code practice sequence. The second pass covers order
grain, grouped scatterplots, PCA, clustering, web coverage, and TF–IDF.
Six new datasets and bilingual reference plots support those tasks.
All eleven timed banks now include fresh evidence questions for the
sections they assess; instructor-edited questions and existing attempts
are retained. The 27 remaining topic sequences now use concrete worked cases
and distinct student tasks with conditional conclusions and checked answers
(81 existing lessons). All nine section decision memos now supply concrete
inputs, request a student artifact, and hide the worked recommendation until
learners choose to reveal it. Nine interactive walkthroughs now explain
the differences in their inputs and results; the synthesis asks learners
to freeze a threshold on validation, then check it on a different cohort.
Across the eleven timed banks, 384 stock topic-recognition questions are
replaced with decisions from concrete inputs, without changing difficulty,
points or rotation. The link check replaced two inaccessible reading links
and corrected two Weka PDF page targets. The 408 matching items now pair
independent cases with specific results; the 384 multi-select items use two
separately supported statements and plausible incorrect alternatives. The
bank audit checks scoring in both formats, rotation, and retention of
instructor edits and existing attempts.

The no-code practice audit found that all nine guided studio tasks stopped at
a calculation hint and all nine desktop workshops showed the result inline.
Both now have an independent task and a collapsed worked answer. The guided
tasks compare two cases rather than asking for a single number; the original
quick checks remain and now explain their answers. Four spreadsheet workshops
have original English and Vietnamese starter and solution workbooks for
order totals, charts of counts and rates, distance scaling, and threshold
evaluation. The web and text workshops give spreadsheet steps for their
own data; no coding is required. Weka 3.8.6 reproduced the missing-value
filter, feature ranking, and J48 and ZeroR results. The exported workbooks
were checked for formulas, saved values, empty starter cells, and the two
editable chart series. The populated upgrade kept all eleven assessment banks,
saved answers, lesson positions, completion and instructor edits.

The primary book remains Witten et al., [Data Mining, fourth
edition](https://www.sciencedirect.com/book/monograph/9780128042915/data-mining),
with the authors' [Weka Workbench appendix](https://ml.cms.waikato.ac.nz/weka/Witten_et_al_2016_appendix.pdf).
Both support the existing textbook path. The supplied UEL outline (source
41) maps to the nine sections below. The populated catalog audit found 204
bilingual sessions, no required coding sessions or missing local download
targets, and 1,968 active bilingual questions across eleven assessments with
no short-answer items.

### Data Mining: Syllabus Coverage

All 48 existing inline quick checks now have English and Vietnamese feedback.
The 39 new explanations use the inputs in the question, including review
yield, histogram density, score cutoffs and training-only preprocessing.
The optional text-encoding lesson now has separate English and Vietnamese
Jupyter starter and solution files. A new exercise distinguishes token
counts from phrase counts, with a solution hidden until expanded.
All four notebook variants ran; the required course remains no-code.
The populated upgrade preserved lesson positions, timed banks, instructor
edits, a saved answer, enrollment progress, and a frozen final attempt.

Ten brief inherited concepts now explain how the method works, then give
a worked comparison and separate practice with a collapsed answer in both
languages. They cover prediction cutoffs, independent verification, data
types, density, feature filters, nearest neighbors, regularization,
confusion matrices, event grain, and tokens. Nine further readings explain
scaling, dated transformations and charts, feature-selection methods,
learning curves, fair comparisons, and evaluation of document models.
Both releases preserve existing textbook assignments and grading, and add
no coding prerequisite.

| Syllabus topic | Evidence students use |
| --- | --- |
| Workflow | Define the decision and observation unit, preserve the cutoff, and compare queues at equal review capacity. |
| Data preparation | Distinguish missing values from zero, standardize against training data, and interpret a lagged change or an outlier. |
| Visualization | Compare rates and counts, interpret unequal-width histograms, and inspect grouped scatterplots and missing time periods. |
| Feature selection and PCA | Compare rankings and acquisition costs on the same data, then distinguish selecting columns from forming components. |
| Similarity and clustering | Compare scaled distances, choose a neighbor, and interpret linkage and group assignments. |
| Generalization | Read the training–validation gap and a learning curve, then freeze a model before a later cohort. |
| Model evaluation | Compare confusion counts, capacity and cost, and evaluate numerical forecasts on the same rows and scale. |
| Web mining | Use stored page content, a directed link table and an authorized usage export; avoid substituting links or views for clicks and mark missing coverage. |
| Text mining | Preserve negation and word order, compute term weights from training statistics, and assess performance by language or thread. |

Section reviews draw from their own section. The midterm covers the first
six sections; the final draws from all nine. The web section review has 24
revised questions and the final has 18. Each web question slot now has page
content, link structure or usage scenarios available, without requiring
the same topic in every draw. The textbook lesson supplies three matching
CSV files and a collapsed worked answer. Tests read the original
question rows, verified rotation and scoring, and preserved custom copy,
saved attempts, IDs, and progress. LO1–LO4 are supported by the graded
questions and no-code artifacts; the self-paced course does not certify
group participation or presentations (LO5). A signed-in production
walkthrough is still outstanding.

Introduction to Python in Finance: the CSV sequence now starts with the clean
ledger and moves to a realistic export with duplicate IDs, corrected rows,
blank amounts, and malformed records. Both Python solutions reproduce their
totals and rejection logs using the assigned files. All 26 stock timed banks
now include output traces and questions that distinguish a faulty function
from the stated rule on new inputs (3,325 revised items). Timing, scoring,
bilingual options, and the original coding submissions are unchanged. Nine
interactive walkthroughs now reproduce each comparison in Python and explain
the intermediate results. Their nine guided practices ask for code with new
inputs and include runnable solutions behind the answer reveal. Each paired
submission keeps the original starter and three tests but adds two cases
that catch errors the original tests did not. The local rehearsal preserves
existing completion, instructor-authored content, and edited tests. Eight legacy
overviews and 17 inherited lessons have clearer Vietnamese instructions and
accurate Python terminology. The CSV lesson in both languages now distinguishes
missing or duplicate headers from bad records in executable code. Each of the
eight linked readings has a task tied to the worked example. The 17 inherited
fixed-output exercises now keep their original sample but grade four or five
inputs each, including boundaries, malformed data, and different sequences.
Old completion records and instructor-edited starters and grading suites are
unchanged. The desktop Tkinter capstone now supplies two starter files,
an acceptance CSV, and runnable headless tests for parsing, exact rounding,
and recovery after an invalid input. The submission still goes through the
instructor rather than automatic grading. All seven videos have a runnable
bilingual example; four MIT lectures now link to official English transcripts
and offer a lesson-specific check when a learner cannot play the video. The
three Harvard lessons retain their transcript checks.

A clean provision from the current setup script exposed eight inherited
coding tasks still using a single sample output: their session IDs are
generated, so the earlier fixed-ID upgrade missed them. Provisioning now
matches the stock bilingual prompt, title and code contract, and updates
those rows in place. All 17 inherited tasks have four or five graded inputs
and bilingual Jupyter starter and solution downloads. The solution remains
collapsed. The three revised Strings readings distinguish fixed-width
identifiers, first-separator parsing, and an exactly-two-field format.
Each explains the rule before showing code, assigns a precise passage from
Severance, and separates practice from its answer.

Verified: all 68 notebook variants ran, test solutions passed on varied
inputs, and a populated rehearsal retained a customized task, an earned
completion, a frozen midterm attempt, and all 188 session IDs and positions.
The local signed-in browser checked the two language-specific download
pairs and the rewritten two-field reading. The complete inherited lesson
and authenticated production audit remains open.

The conditions, loops and functions review rewrites ten inherited readings
at their existing URLs. The five control-flow readings distinguish branch
selection from output, short-circuiting from nested decisions, accumulation
from display, zero iterations from an unreachable target, and a first match
from normal loop completion. The five functions readings distinguish a
returned value from a printed one, an explicit zero from an omitted
argument, net cash from magnitude, and sorting keys from recursion.
Every reading gives a specific task for its textbook or Python reference,
an executable example and a new coding practice with a collapsed answer.
The 40 Jupyter files use the same runnable code in both languages and
explain what to change. The local upgrade rehearsal keeps all 188 session
positions, an instructor edit, all exercise plans, a completion check,
enrollment, dated progress and a frozen final attempt.

The lists and files review revises seven existing readings. It compares
chronological and ranked running balances, validates account-by-month
rows without substituting zero for missing months, and uses temporary
files to teach UTF-8, JSON, and safe creation, append and overwrite modes.
The CSV lessons distinguish broken headers, short records, blank cells
and recorded zero. The sample-ledger lesson now runs against the actual
assigned download, checks missing and duplicate IDs, and tests a zero
transaction without rewriting the source. All 28 localized starter and
solution notebooks execute in Python. The rollout rehearsal preserves
an instructor's custom file, saved self-checks and a frozen final.

The opening and numbers review revises six existing readings. Students
distinguish a stale result from a fresh run, use a nonzero input to test
the sign of a formula, retain IDs as strings, and convert percentages
before computing. The keyboard lesson separates conversion of decimal
amounts from formatting and tests a fractional share count explicitly.
The 24 localized starter and solution notebooks run in Python, including
the two-line terminal-input example. A populated rehearsal preserves
customized wording, the original self-check, completion and exam attempt
without moving a session.

The Tkinter review separates event registration and layout from the
calculation. The two-input demo shows raw text and is labeled accordingly.
Four rewritten readings provide 16 bilingual notebooks that run without
Tkinter, with separate desktop instructions for testing widgets. The
monthly-deposit practice explicitly differs from the capstone's annual
compounding model. The capstone keeps its starter files and submission
method; its collapsed solution now includes a reference parser and window.
The supplied suite rejects the untouched starter, checks round-once and
maximum inputs against the actual reference files, and proves that errors
give way to a corrected result. A Windows Tk rehearsal invokes the actual
buttons and checks resized layout. The rollout preserves an instructor's
edited capstone, a completed self-check and a frozen final attempt.

The grading audit confirms the old matching items sit in a retired pool and
cannot be drawn. The remaining 2,200 stock questions in active pools now ask
learners to trace a Python program or select an input that exposes a bug. This
removes explanations that could fit more than one snippet. All 5,525 active
stock items across the 26 timed banks now use one of these two formats.
Python verifies the unique keyed answer for each distinct code and option
set. A populated upgrade replay verifies the same IDs, scoring blueprint,
timers, ten-attempt rotation, instructor edits, saved answers and progress.

### Introduction to Python: Syllabus Coverage

All 67 existing inline quick checks now explain their answers in both
languages. Eighteen numerical checks refer learners to the lesson code
and ask for its output. The updated checks do not replace any required
coding submission. Python tests reran the 27 studio scenarios and
confirmed the existing keys; the populated rehearsal retained every
answer option and position, edited lessons, the timed bank, a completed
check, an enrollment, and a frozen final attempt.

The 2023 English and 2024 Vietnamese UEL BFF3010 syllabi in Drive are
coverage references, not the exact teaching order. Charles R. Severance's
[Python for Everybody](https://www.py4e.com/book) is the main reading.
Kenneth Lambert's *Fundamentals of Python: First Programs* was found in
Drive and checked as an alternate. Use the exercise pathways rather than
asking learners to reproduce either source's examples.

| Unit | Where learners practice the main syllabus skills |
| --- | --- |
| Setup and tools | Install Anaconda, choose an environment, launch Notebook from Navigator or from another Windows drive, and run a fresh kernel. VS Code and PyCharm are alternatives. |
| Numbers and input | Convert text explicitly, use integer and decimal operations in the correct order, and distinguish syntax, runtime, and incorrect-result errors. |
| Conditions and loops | Trace branches, short-circuiting, accumulators, while-loop boundaries, first matches, and loop completion. |
| Functions | Return values, scope, defaults, sort keys, and recursion are taught separately; callable utilities are applied in the fee and report exercises. |
| Strings | Keep leading zeros, split once, reject extra fields when required, and format text for a report. |
| Lists | Edit, slice, and sort a copy; preserve the order of transactions; keep one result per inner list or batch. |
| Files | Work with relative paths and UTF-8, use safe file modes, and distinguish a missing CSV field from a blank value and a recorded zero. |
| Tkinter | Use the official Tkinter documentation for events and layout, test the parser without a GUI, and wire and test the capstone. |

Each section has two timed practices and a section review. The midterm
covers the first five units; the cumulative final covers all eight. Minor
syllabus APIs are not all dedicated lessons. Do not require `eval` for input
conversion; use explicit parsers. The full signed-in production lesson and
assessment walkthrough is still open.

The guided-reading pass revises seven stock lessons in place. Each now
introduces a rule, traces a specific mistake and gives a separate coding
task with bilingual starter and solution notebooks. Examples distinguish
rounding a whole order from rounding each share, the current balance from
the opening balance, a fee from its cap, and the path of balances from its
final value. The Strings example explicitly distinguishes a merchant's net
credit from a customer's total charge. The self-check answers are unchanged
and now have explanations in both languages. All 28 notebooks were executed,
and a populated upgrade rehearsal preserved customized wording, all 188
session positions, a saved completion, and a frozen exam attempt.

The eight boundary reviews now require students to run and check cases that
distinguish different implementations. Cases include a nonzero deposit with
no withdrawal, zero shares versus a zero rate, exact spending thresholds,
per-transaction caps, existing IDs with leading zeros, an empty cash-flow
series, and interest before versus after a deposit. The Files review
starts with a four-row rehearsal, then uses the existing branch export to
distinguish an invalid row, a valid correction, and a true duplicate.
All 32 notebook variants executed; deliberately wrong implementations failed
the worked assertions. The upgrade preserves the original self-checks and
answer indexes, adding bilingual explanations without altering any saved
answers, completion records, or timed assessments.

The coding-submission pass covers all eight applied labs and nine studio
submissions that previously lacked a downloadable starter and solution.
Their 68 localized notebooks use the same console inputs and output format
as Learn, with a separate cell running all five checks. The eight applied
labs retain their three original cases and add two boundary checks. The
trading lab now explicitly distinguishes a zero-share order from a
zero-percent commission, matching the preceding lesson. The file lab that
builds CSV rows in memory and the studio that reconciles precomputed totals
both say when no external CSV is needed. All 85 inputs were run through the
reference programs. The populated upgrade preserved the starter programs,
instructor-edited exercises, enrollment, completed work, and timed attempts.

The nine introductory Python studios now link to notebooks that reproduce
their three interactive cases and give the independent workshop its own
practice cell. Nine companion trace lessons now provide worked code and a
different task with concrete input rows, rather than asking for another
manual calculation. Starter and solution files are localized, and the
solution remains collapsed on the lesson page. The Files studio explicitly
works with already-computed import totals; the separate CSV lesson still
uses the actual branch export. All 72 notebook variants executed. Upgrade
verification preserved all 188 positions, instructor-edited material,
completion questions and options, a saved answer, enrollment, and a frozen
midterm attempt.

The ledger sequence now has runnable practice in the seven earlier worked
lessons and in the clean CSV walkthrough. The eight existing submission
notebooks now run all five grader inputs instead of only the first sample.
The Strings submission tests case preservation in mixed-case identifiers.
The Files submission tests a quoted comma before the amount, a multiline
quoted note, and reordered columns. In testing, uppercasing the whole label
and reading the second comma-separated field both passed the old suites
but failed the revised suites. The clean walkthrough continues to use its
assigned CSV and reconciles five posted rows with no rejections. All 64
notebook files ran; the update retained the original starter code, session
positions, instructor edits, saved completions and final attempt.

The eight introductory Python unit readings and five early control-flow and
string lessons now pair a worked example with a different task in a
downloadable notebook. Each has English and Vietnamese starter and solution
files; the lesson hides the solution by default. The conditional fee diagram
is retained, and the Tkinter summary distinguishes notebook tests from a
desktop window. Eight timed practice quizzes now explain what to trace
before starting. All 52 notebook variants ran and the assigned source
anchors were verified. A populated upgrade preserved 188 session positions,
quiz blueprints, instructor edits, a saved reading completion, a timed
attempt, and enrollment progress.

The nine ledger studio overviews now let students reproduce both cases
from each comparison table, run the original practice input, and write
code for a separate transfer task with a boundary or interpretation check.
Each lesson offers English and Vietnamese starter and solution notebooks;
the solution stays collapsed. The CSV overview uses totals after parsing,
so it requires no external file; the interface overview tests the rule
without opening a GUI. The 36 notebook files ran, and a signed-in browser
rehearsal confirmed both languages, the original tables, and explanation
feedback after an incorrect and a correct answer. The nine self-check
questions, answer choices and keyed answers are unchanged. An upgrade
rehearsal preserved all 188 session positions, instructor edits, a saved
completion, a final attempt, and enrollment progress.

The populated Introduction to Python course inventory found localized
practice downloads and collapsed solutions for all 42 coding submissions,
80 text lessons, nine workshops and seven video lessons. The Tkinter
capstone uses desktop Python files. The 26 timed assessments select 5,525
active bilingual multiple-choice questions; the 3,488 nonselected rows
are not used by those assessments. The production public previews and
downloads are checked per release; a signed-in production walkthrough
remains separate from the local learner rehearsal.

All seven Introduction to Python recordings now have English and Vietnamese
study notes that are separate from the original English transcripts. Each
video exercise has a notebook with the original example and a second cell
for the requested change; the matching solution stays collapsed on the
lesson page. All 28 files ran in Python. Self-checks now explain the result
after submission without changing the questions, options, or answers.
The populated upgrade kept all seven sources and completion paths,
instructor notes and custom feedback, and a saved transcript completion
and enrollment. The official English transcript links were checked.

The Introduction to Python course sidebar now offers eight topic-specific
downloads from Charles Severance's 2024 Python 3.12 revision of _Python for
Everybody_. The excerpts retain original pagination, code and figures, and
add links to the source and CC BY-NC-SA 3.0 license. Each listing names the
topic in both languages and identifies the PDF as English in Vietnamese.
The separate online links cover ledger-specific material, including CSV
parsing, and use the Python documentation for Tkinter rather than an
unrelated book chapter. Sidebar downloads and publisher anchors were
verified. This release updates only published reading links and files.

Microeconomics: six original slider labs now connect their equations to a
worked comparison and a new no-code case. Students interpret feasibility,
surplus at a fixed price, budget constraints, shutdown, lost surplus, and
excess labor supply. The existing graph controls and checks are unchanged.
All ten concept workshops now include an independent comparison and a worked
answer. Learners draw a graph or payoff table, change an assumption, or defend
a decision from the numbers, rather than repeating the original example.
The 864 hard questions that used one generic wrong answer now offer a
misconception specific to their case, without altering answer keys, difficulty,
assessment timing, or saved attempts.
Ten scenario studios now ask students to predict and explain a specific result.
Their ten paired practice lessons change an assumption and include a worked
solution. They cover issues such as affordability versus preference, output
sold versus output produced, and a monetary transfer versus social damage.
Existing interactive data, completion checks, and progress are preserved.

All 141 Microeconomics quick checks now explain the answer in both
languages, including all ten optional calculation drills. The opening
workshop identifies the no-resale comparison explicitly. The 135 updated
checks preserve the original choices and keys. Recomputed drill answers
match the existing keys, and a populated upgrade preserves edited lessons,
question banks, and learner work.

Macroeconomics I: nine slider labs now include a prediction, a worked graph
comparison, and a new case with a worked answer. They distinguish price levels
from inflation, inventory surprises from equilibrium changes, model interest
rates from policy implementation, and floating exchange rates from reserve
intervention. The related OpenStax readings remain assigned to their original
lessons. The 26 timed banks now include four different hard reasoning case
families per chapter. For example, the measurement bank assesses the labor
force denominator, GDP double counting, and the difference between household
prices and the prices of domestic output. The 594 updated questions retain
their IDs and slots, so the ten-attempt rotation still applies. Timing, points,
instructor-edited questions, and saved attempts are unchanged. The 16 original
concept workshops now let learners attempt the original and a second case
before revealing either worked solution. The new cases ask learners to explain
the implications of a changed assumption, such as a different CPI weighting,
partial loan repayment, or a delay in settlement. Sixteen scenario labs now
include worked comparisons, and their paired practice sessions check what
changes under a revised assumption. Examples distinguish output gaps from
growth, the actual change in inventories from the surprise against plan, and
nominal rates from realized purchasing power. Existing case data, checks, and
progress are preserved. Ten short theory lessons now include an independent
case and worked solution, including partial fiscal delivery, different lending
contracts under an inflation surprise, and a peg defense that replaces domestic
liquidity without replenishing foreign reserves. All seven recorded lessons
have an original worked example and follow-up in both languages. Four link to
the publisher's English transcript and allow either playback or a comprehension
check for completion; three keep their original playback requirement. This
does not close the audit of the whole course catalog.

All 137 existing Macroeconomics I quick checks now give bilingual feedback,
including the 16 guided calculation clinics. Two prompts clarify which price
basket and which quarter to use. The 128 updated checks keep the original
choices and answer keys. A populated rehearsal confirmed that they preserve
instructor edits, learner progress, a frozen final, and the timed banks.
