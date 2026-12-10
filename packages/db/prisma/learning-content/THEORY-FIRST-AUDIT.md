# Theory-first reconciliation

Completion requires a bilingual student-path review, corrections, and a
verified release for each affected current course. The active backlog and
the 17 expansion courses also use this release requirement. The
[authoring standard](README.md#theory-before-application) defines what to
verify. The rows below are the starting review queue; candidate gaps must
be checked against the actual course order before deciding what to change.

| Course | Foundations to trace before the first applied task | State |
| --- | --- | --- |
| Crowdfunding and Crowd Markets | Contract rights and funding models; two-sided platforms and fees; debt and equity; governance and controls; descriptive, predictive and causal evidence | Five foundations inserted before application in the draft. Topic-level sequencing, timed exam alignment and public release still open. |
| Introduction to Python | Types and conversion, expression evaluation, control flow, functions, collections, file/CSV structure and exceptions | Eight openings and nine later concept readings reconciled and rehearsed. Full learner-path and authenticated release review remains open. |
| Machine Learning | Target, features and data splits; estimator vs. prediction; regression, probability, neighbors, margins and trees; assumptions and failure modes | All eight module openings reconciled and rehearsed against learners' current sequence. Review of later topics and authenticated delivery remains open. |
| Data Mining | Unit of analysis and data quality; mining tasks; distance and feature scaling; validation, text and web data | Reviewed the ordered concept path in all nine modules; repaired eleven concept readings and two earlier prerequisites. Rehearsed the no-code path and retained all banks. Authenticated production review remains open. |
| Microeconomics | Scarcity, opportunity cost and assumptions; demand vs. quantity demanded; elasticity; marginal choice; costs and market structures | Re-audit pending. Inspect OpenStax definitions and diagrams before the campus examples. |
| Macroeconomics I | Stocks and flows; real vs. nominal; accounting identities vs. behavioral relations; monetary, fiscal and open-economy mechanisms | Re-audit pending. Trace exact OpenStax readings before policy applications. |
| Macroeconomics II | Baseline models, identifying assumptions, adjustment and policy transmission, limits of the models | Re-audit pending. Trace the CORE text and technical supplements before each policy memo or simulation. |
| Large-Scale Data Analytics | Data grain and partitions; execution vs. logical plans; storage, reproducibility and failure/retry semantics | Re-audit pending. Check the required foundations before each executable lab. |
| R for Finance and Python for Finance | Basic language types, evaluation and data operations before financial assumptions, metrics and practice | Check the existing reference paths as benchmarks; revise any uncovered gaps without replacing tested code or progress. |

For each completed section, record the first learner-facing explanation and
source passage, the first applied task, and the relevant assessment. Document
edits and displaced resources by session ID. For published courses, rehearse
the idempotent rollout with progress, instructor edits and a frozen attempt.
For new courses, verify the foundation order before the first public release.

## Introductory Python opening readings

The first required reading after each module introduction now explains the
programming concept, mechanism, and limits before its existing code or
finance example. These are edits to the eight existing readings, not new
progress requirements. The theory and reading prompt precede the original
worked material in both languages. No exercise contract, source code or
grading key changes.

| Module | Passage before practice | Application retained |
| --- | --- | --- |
| Setup | Severance, Ch. 2, Variables | Run and trace the opening-balance program |
| Numbers | Ch. 2, Values and types | Type and convert transaction fields |
| Control flow | Ch. 3, Boolean expressions | Test the threshold on a transaction |
| Functions | Ch. 4, Definitions and uses | Define and call reusable fee logic |
| Strings | Ch. 6, A string is a sequence | Normalize transaction labels |
| Lists | Ch. 8, A list is a sequence | Process ordered cash-flow entries |
| Files | Ch. 7, Persistence | Read and validate transaction records |
| Desktop UI | TkDocs, Blocking the event loop | Set up a window and separate callbacks from calculation |

The rollout identifies each module by its existing section introduction and
checks both stock bodies before writing. The populated rehearsal confirmed
idempotence and retention of an edited translation, progress, completion,
enrollment, and a frozen attempt. The wider lesson-by-lesson review remains
open.

## Introductory Python concept transitions

These existing readings now teach the general rule, its mechanism and limits
before the original code. Each reading names the exact passage and asks
what to look for. The newly assigned URLs are distinct from those in the
later ledger walkthroughs.

| Session suffix after python-finance- | Concept before the existing example | Passage |
| --- | --- | --- |
| setup-debug-first-program | Distinguish syntax, runtime and logic errors; read a traceback | Python tutorial, Exceptions |
| numbers-operators-and-units | Precedence, percent units, quotient and remainder | Severance, Ch. 2, Modulus operator |
| control-compound-nested-rules | Compound tests, short-circuiting and nested branches | Ch. 3, Logical operators |
| control-while-target | State, repeated condition and progress toward termination | Ch. 5, The while statement |
| control-loop-control | Distinguish skip, stop and normal completion | Python tutorial, else clauses on loops |
| functions-lambda-and-recursion | One-expression function vs. recurrence with a base case | Python tutorial, Lambda Expressions |
| lists-slicing-and-sorting | Selection by position vs. ranking; new list vs. mutation | Ch. 8, List slices |
| files-csv-schema | Parse rows, then check columns, conversion and business rules | Python CSV reference, reader |
| tkinter-callback-and-validation | Conversion, valid ranges, and targeted exception handling | Python tutorial, Handling Exceptions |

The ordered database path already pairs the later applications with readings
on string extraction, function contracts and CSV file modes. This pass keeps
those lessons and all grading rules. The existing timed banks exercise whole
unit allocation, loop termination and skips, list order, CSV parsing, invalid
values and deferred callbacks. Retest banks with their existing code traces;
do not infer coverage of every concept from a green rotation test.

## Machine Learning module openings

The existing `machine-learning-<topic>-concept` readings now introduce the
definition, mechanism, and limits before the original example. Each has one
[ISLP](https://www.statlearning.com/resources-python) passage with a reading
prompt. No worksheet, code submission, or assessment was replaced.

| Topic | Assigned passage | Existing application and assessment evidence |
| --- | --- | --- |
| `learning-paradigms` | Section 2.1.4, supervised and unsupervised learning | Build time-bounded labels; the section review distinguishes data available now from later outcomes |
| `linear-line` | Chapter 3 opening, linear regression | Compare predictions and residuals in Python; the review interprets errors and out-of-sample comparisons |
| `logistic-log-odds` | Section 4.3.1, odds and log-odds | Compute probabilities and decision labels in Python; the review uses cost-sensitive thresholds |
| `neighbors-example-based` | Section 2.2.3, k-nearest neighbors | Trace ranked neighbors and ties; the review checks scaling and the vote rule |
| `bayes-bayes-rule` | Section 4.4.4, Naive Bayes | Recompute scores when a signal changes; the review separates evidence, priors and missing values |
| `svm-margin` | Section 9.1.3, maximal margin classifier and Figure 9.2 | Trace score, geometric distance, and hinge loss; the review interprets a margin violation |
| `trees-split` | Section 8.1.1, regression trees | Compare candidate splits in Python; the review distinguishes training gain from evidence of generalization |
| `ensembles-bagging` | Section 8.2.2, random forests | Compare one prediction with an ensemble vote; the review checks which rows qualify for out-of-bag evaluation |

The populated rehearsal confirmed eight updates, a no-op on a second run,
and preservation of an instructor edit, all exercises and question banks,
a reading completion and a frozen midterm. The later [conditional independence
lesson](uel/ml-inherited-bayes.ts) still explains the assumption before the
invoice example; its details and existing reading are unchanged.

## Data Mining concept and reading audit

Read the saved learner sequence in all nine modules, including inherited
lessons. Rechecked Witten et al., fourth edition, against the Drive PDF. The
changed lessons now explain the rule, what it is useful for, and where it
fails before the worked inputs in both languages. The other existing concept
lessons already start with theory and retain their current content.

| Session stem after `data-mining-` | Passage before the case | Existing application and assessment evidence |
| --- | --- | --- |
| `workflow-decision` / `workflow-grain` | Witten §§1.4 and 2.2 | Choose the task and count one order once; section bank contrasts a count of lines with a count of orders |
| `preparation-missing-outliers` | Witten §2.4, missing and inaccurate values | Retain true zeros and use the earlier median; section bank asks which records may determine the fill value |
| `visualization-scatter` | NIST §1.3.3.26.12, conditioning plots | Compare grouped and pooled directions on matching axes; section bank asks what a pooled chart can support. Retain Weka §2.2.8 for controls after the case |
| `features-pca` | Witten §8.3, principal components, moved from the end | Compare workload projections and staffing distinctions; section bank separates retained variance from prediction quality |
| `similarity-distance` / `similarity-partition` | Definition before the K-means video; Witten §4.8 on iterative distance-based clustering before the spreadsheet case | Update group centers and assign a new area; section bank asks how scaling or initialization changes groups |
| `generalization-errors` / `generalization-split` | Witten §§5.1 and 5.12; Weka §§2.1.4–2.1.5 remain in the workshop | Compare J48 with ZeroR on a frozen later period; bank tests the separation of training, tuning and future evaluation |
| `evaluation-threshold` | Google threshold and confusion-matrix reading; retain Witten §5.8 for error costs in the workshop | Pick a rule under a staffing limit; bank tests counts and denominators under changed thresholds |
| `web-coverage` | UK Government Data Quality Framework, Completeness | Report coverage and outcome bounds separately; section bank distinguishes observed conversion from the full-cohort rate |
| `text-uel-mining-text-reading` / `text-weights` | Definitions before the smoothed activity; Manning et al. §6.2.2 moved before the unsmoothed case | Score a new ticket without changing vocabulary; section bank distinguishes term count, document count and training-only IDF |

Rechecked the 16 distinct assigned local downloads. The web export workshop's
W3C link now points to the working group's accessible copy at the same
provenance section. The optional local exploration uses Jupyter Notebook
through Anaconda Navigator; no required activity or exam needs Python.
Weka reproduced the published J48 and ZeroR results on the supplied ARFF
files. The 21 checks include both languages, all eleven banks' scope,
scoring and rotation, and a populated rollout preserving instructor text,
completed reading, and a frozen timed draw. The test does not verify
protected pages on the production site.
