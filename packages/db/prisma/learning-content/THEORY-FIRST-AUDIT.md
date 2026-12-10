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
| Introduction to Python in Finance | Types and conversion, expression evaluation, control flow, functions, collections, file/CSV structure and exceptions | Re-audit pending. Use Severance to separate the programming rule from the finance context. |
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

## Initial source findings

- Introductory Python's first program currently leads with the balance task;
  the assignment evaluation rule follows the code in both languages.
  Move the language rule ahead of the example and check the current
  provisioning precedence before changing published text. See
  [English lesson](python-finance-lessons/foundations.ts) and
  [Vietnamese lesson](python-finance-lessons/vi-lesson-edits.ts).
- Keep strong existing sequences. For example, the
  [conditional independence lesson](uel/ml-inherited-bayes.ts) already
  explains the assumption and its scope before the invoice example.
  Its presence does not establish that the earlier Naive Bayes introduction
  teaches the prior, likelihood and posterior at the right point.
