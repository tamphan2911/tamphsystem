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
| Introduction to Python in Finance | Types and conversion, expression evaluation, control flow, functions, collections, file/CSV structure and exceptions | All eight opening readings reconciled and rehearsed. Review the remaining lesson-level transitions and exam coverage before closing the audit. |
| Machine Learning | Target, features and data splits; estimator vs. prediction; regression, probability, neighbors, margins and trees; assumptions and failure modes | Re-audit pending. Verify that objective, mechanism and baseline precede library use and scenarios. |
| Data Mining | Unit of analysis and data quality; mining tasks; distance and feature scaling; validation, text and web data | Re-audit pending. Compare the Witten text to the required no-code Weka and spreadsheet path. |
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

## Other source findings

The [conditional independence lesson](uel/ml-inherited-bayes.ts) already
explains the assumption and its scope before the invoice example. Retain that
ordering and check whether prior, likelihood and posterior are defined in
the earlier Naive Bayes introduction.
