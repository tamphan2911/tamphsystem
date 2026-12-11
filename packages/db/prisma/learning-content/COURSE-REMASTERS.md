# Learning Hub course remasters

Work in order. Before publishing each course, check syllabus coverage, exact textbook locations, both languages, examples, code or noncoding practice, all timed banks, and preservation of enrolled work. Keep original course and session URLs. Do not publish a syllabus stub.

**Active batch:** close the five [teaching-quality audits](uel/COURSE-QUALITY-AUDIT.md),
then deliver Macroeconomics II, the remaining syllabus backlog, and all 17
[textbook-led expansion courses](COURSE-EXPANSION.md). The new Econometrics I
replaces the standalone Econometrics backlog item; Econometrics II is a distinct
course. The 17 expansion courses follow their primary texts without requiring
external syllabi. The table below tracks the earlier batch; the expansion plan
tracks the rest.

**Theory-first reconciliation is part of the active batch.** Reopen published
courses where cases or tools precede required foundations. Apply the
[authoring standard](README.md#theory-before-application) to inherited and
new content, and track the [course-by-course reconciliation](THEORY-FIRST-AUDIT.md).
A course being live does not mean this audit is complete.

| Order | Course                            | State                                                                |
| ----- | --------------------------------- | -------------------------------------------------------------------- |
| 1     | Introduction to Python            | First remaster: 8 sections, 24 new sessions, 26 default timed banks  |
| 2     | Machine Learning                  | Remastered: 8 model cases and submissions, 10 timed banks, synthesis |
| 3     | Data Mining                       | Remastered: nine no-code workshops, eleven timed banks, synthesis    |
| 4     | Microeconomics                    | Remastered: 10 applied section cases, 28 timed banks, focused PDFs   |
| 5     | Macroeconomics I                  | Remastered: eight policy cases, 26 timed banks, synthesis            |
| 6     | Macroeconomics II                 | Live: eight sections, 40 lessons, 10 timed banks and policy memo     |
| 7     | Large-Scale Data Analytics        | Live: 150 lessons, eight assessments, and a capstone                 |
| 8     | Crowdfunding and Crowd Markets    | 150 bilingual teaching sessions, seven timed banks and a capstone    |
| 9     | Business Analysis                 | [Release](business-analysis/README.md): 150 teaching/workshop sessions, eight introductions, eight reviews, midterm, final and capstone; local student-path rehearsal passed |
| 10    | FinTech Entrepreneurship          | [Live](https://learn.tamph.com/courses/fintech-entrepreneurship); see the [release notes](fintech-entrepreneurship/README.md) |
| 11    | Web Design and Security           | [Live](https://learn.tamph.com/courses/web-design-and-security); tested bilingual exercises, defensive instruction, and capstone |
| 12    | Econometrics I                    | [Live](https://learn.tamph.com/courses/econometrics); [nine textbook-led chapters](econometrics/README.md), 11 timed assessments and capstone |
| 13    | Business Information Systems      | [Live](https://learn.tamph.com/courses/business-information-systems): eight textbook-led sections, ten timed assessments and instructor capstone; see the [verification notes](business-information-systems/README.md) |

## Introduction to Python

The title changed without changing the original course ID. The setup lesson
starts with Jupyter Notebook in Anaconda Navigator and assigns an original
starter notebook. VS Code and PyCharm are alternatives, not prerequisites.
Browser exercises and the local Tkinter project keep their runtime requirements.

Main text: Charles R. Severance, [Python for Everybody](https://www.py4e.com/book), 2024 Python 3.12 revision. A Kenneth Lambert PDF was present in Drive, but Severance has an authorized edition that every learner can open. Exact passages cover writing a program, operations, loop patterns, function arguments, string methods, list traversal, and exceptions. The [CSV reference](https://docs.python.org/3.12/library/csv.html#csv.DictReader) is assigned only where the learner uses that class. No textbook chapters are hosted. The source links belong to worked sessions, not the introductions, submissions, or timed tests.

The new section sequence applies the material to a bank branch ledger: close a daily balance, convert trading fields, count limit breaches, reuse a savings function, normalize identifiers, preserve cash-flow order, reconcile CSV amounts, and validate inputs independently of Tkinter. The previous desktop capstone still runs locally and remains distinct from the browser calculation task.

Audit: compile and run every reference solution and its expected result; reject sample-only output and five common mistakes per section; verify that ten consecutive draws contain no repeated IDs; test upgrading a populated local database with a frozen attempt, a dated completion, edited prose, and a custom bank, then re-run the migration. The updated default banks test code selection, code review, and debugging. Existing timed attempts and saved questions stay intact.

## Machine Learning

Main text: Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani, and Jonathan Taylor, [An Introduction to Statistical Learning: with Applications in Python](https://www.statlearning.com/resources-python) (2023). The Drive syllabus and candidate textbooks were checked. The case readings point to precise pages in the teaching PDF; the Bernoulli example links to the relevant scikit-learn section. No publisher pages are copied, and the same reading is not assigned to introductions, submissions or exams.

The eight-section syllabus is still represented. The new synthetic credit-analysis case follows the model workflow from prediction-time labels and an OLS baseline through logistic thresholds, scaled nearest-neighbor votes, smoothed Bayes, SVM margins, weighted Gini and out-of-bag predictions. Each section has a five-input Python submission. The local synthesis uses a class-prior baseline, logistic regression and a random forest; it separates model choice, threshold choice, and test evaluation.

Audit: ran the eight reference implementations, checked four incorrect implementations per section, and ran the nine existing local notebooks plus the synthesis. Verified 20 draws per assessment, including section reviews, midterm and final. Rehearsed on a populated test database, retaining old URLs, a frozen attempt, completion dates, an edited coding exercise, and a customized bank. Running the rollout again did not change the result.

## Data Mining

Main text: Ian H. Witten, Eibe Frank, Mark A. Hall, and Christopher J. Pal, [Data Mining: Practical Machine Learning Tools and Techniques](https://www.sciencedirect.com/science/book/9780128042915), fourth edition (2017). Checked the UEL outline and the PDF in Drive. Assign §§1.4, 2.3, 4.8, 5.1, 5.8 and 8.3 where learners use those ideas. Link to precise sections of the authors' Weka appendix, the W3C provenance recommendation and Stanford's information retrieval book where they support individual tasks. Removed five old orientation assignments, including four Python references; assigned the relevant W3C section to the export workshop. Retained the K-means and confusion-matrix videos with their own focused lessons. No publisher pages or student records are hosted.

All nine sections go from a concrete online-order question to a spreadsheet or Weka workshop, followed by an independent check. The synthesis asks whether a returns model fits a two-order review limit. The nine old calculation slots keep their URLs and now lead to no-code workshops; the nine old Python traces and the notebook are optional. The four practice files are synthetic.

Audit: verified the Weka missing-value filter, feature ranking, J48 and ZeroR against the supplied files; checked every new workshop in both languages and 220 timed draws against a populated test database. Confirmed 13 purpose-specific bilingual reading placements, no Python in the required path, unchanged assessment timing and placement, and an idempotent rollout. Rehearsed retention of an existing attempt, two dated completions, edited content and a custom bank; optional activity is excluded from progress calculations.

## Microeconomics

Main text: David Shapiro, Daniel MacDonald, and Steven A. Greenlaw, [Principles of Microeconomics 3e](https://openstax.org/details/books/principles-microeconomics-3e) (OpenStax, 2022). Checked the original ECO1001 outline in Drive. The published course retains all nine syllabus chapters, including household choice, both production horizons, monopoly and oligopoly, and the markets for labor, capital, and land. The [Library of Congress copy](https://www.loc.gov/item/2021387736/) is the CC BY 4.0 source for the existing excerpts; the current publisher web edition is linked, not copied.

The campus lunch cases give inputs, intermediate calculations, a change to the assumptions, and a fresh check in both languages. The synthesis gives the supply and demand equations, compares policies at the same buyer price, and converts hundreds of meals to actual meals to compute a weekly public outlay. The related external-cost lesson separates resource cost from transfers. Revised stock wording uses consistent Vietnamese terms and does not replace instructor edits. Exact text-to-PDF placements follow the concepts at §§2.2, 3.1, 5.1, 7.2, 7.3, 8.2, 9.2, 10.2, 12.1, 14.1 and Appendix B. General introductions and timed assessments carry no assigned excerpts; compatible legacy duplicates are removed on display.

Audit: inspected every excerpt and exercised 20 draws per bank, including all short practice banks, section reviews, midterm and final. Verified the points, exam positions, difficulty mix and timing, and tested the main calculations independently. On local PostgreSQL, all 159 prior session IDs, a frozen attempt, completion dates, a customized question and edited lesson text were preserved. The stock upgrade has 179 sessions and is idempotent.

## Macroeconomics I

Main text: David Shapiro, Daniel MacDonald, and Steven A. Greenlaw, [Principles of Macroeconomics 3e](https://www.loc.gov/resource/gdcebookspublic.2021387735/) (OpenStax, 2022). The supplied syllabus was checked in Drive. The 13 readings are Foundation §§11.2–11.4; measurement §§6.1–6.2, 8.1 and 9.1–9.2; expenditure Appendix B; fiscal §17.5 within its excerpt; money §§14.1–14.4 and 15.3–15.4; inflation §12.3; and open economy §§10.4, 16.1–16.2 and 20.1. Each PDF is assigned once, to the lesson with a task it supports. The duplicate price-index excerpt no longer appears in the inflation overview. MIT's fixed-real-balances graph and later policy-rate lecture are placed on different sessions; an original banking case links to the Bank of England's guide to deposit creation.

Each section starts with textbook-mapped concepts before the synthetic cases, labs and clinics. All eight sections include original chapter practice with explained bilingual solutions before the timed review. The final synthesis distinguishes a spending shock from a supply constraint, treats the fixed-price fiscal calculation as a benchmark, and checks currency exposure. The [theory-first reconciliation](THEORY-FIRST-AUDIT.md#macroeconomics-i-opening-activities-and-course-synthesis) added reasoning questions to every section review, the midterm and the final, and added full solutions to the independent case in all 16 guided clinics.

Audit: checked the worked figures, the original excerpt contents and exact placements, and 520 database draws across the 26 stock banks. The stock rollout has 171 sessions and preserves the previous 154 session IDs, assessment placement, timing, and points. Running it again is a no-op. A second rehearsal preserved an in-progress attempt, two dated completions, edited teaching text, and a custom question bank.

## Macroeconomics II

Primary text: CORE Econ, [The Economy 2.0: Macroeconomics](https://books.core-econ.org/the-economy/macroeconomics/0-3-contents.html). The synced `UEL/Ebook` collection and accessible Drive search produced no suitable intermediate textbook copy. The CORE web edition is readable without a purchase; keep readings as links to the precise section. Use [MIT OCW 14.05 lecture notes](https://ocw.mit.edu/courses/14-05-intermediate-macroeconomics-fall-2025/resources/lecture-notes/) for growth accounting and formal model extensions, not as a second required textbook. The [Carlin and Soskice second edition](https://www.oup.com.au/books/higher-education/economics-finance/9780198838661) provides an instructor reference for the three-equation model, monetary implementation, and debt dynamics.

Proposed level: Intermediate. Prerequisites are Macroeconomics I, introductory microeconomics, and algebra. Spreadsheet-ready data are provided for investigation, but coding is not required. Sections follow the main text from the labor market through demand, inflation and policy, financial markets, the open economy, crises, and growth. Recall material from Macroeconomics I in short opening checks rather than reteaching entire sections.

Draft progress: wage and price setting and private demand have eight bilingual
lessons, two adjustable graphs, seven focused textbook links, two original
spreadsheet datasets, and two reviews with 168 question variants each. The
opening audit covers both languages, worked results, file downloads, completion
checks, answer privacy, scoring, and 23 rotating draws per bank. The inflation
section adds four lessons, a quarterly scenario dataset, and a review with
168 variants covering both the source of inflation and the cost of reducing it.
The fiscal section adds four lessons, a two-year debt reconciliation dataset,
and a review on automatic stabilizers, timing, and the interest-growth gap.
The banking section adds four lessons, a two-bank settlement worksheet, and
a review on deposits, reserves, leverage, credit losses, and capital.
The open-economy section adds four lessons, a reserve-defense worksheet,
and a review separating exact return parity from an illustrative FX market.
The crisis section adds four lessons, a collateral and funding worksheet,
and a review separating forced-sale losses, emergency funding, and equity.
The growth section adds four lessons, a ten-year spreadsheet comparison, and a
review separating input contributions, transitions, and conditional convergence.
The midterm follows six sections (75% of lessons) and the final covers all
eight. The capstone uses four quarters of original data and two PDF uploads
graded by an instructor. The release checks all required lessons, workbook
routes, and assessment placement and rotation. The local learner audit
covered all 43 routes in both languages, both exam modes, and the memo's
upload and download. The database rehearsal preserves existing instructor
edits, dates, and frozen attempts; a later instructor unpublish is respected.
Eight bilingual section introductions add the case, ordered topics and expected
outcomes without changing existing lesson order. The follow-up rollout also
preserves already earned completions.

| Section                                      | Main reading                                                                                                                                                                                  | Required applied work                                                                                                                           |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Wage setting, price setting, and employment  | [§1.8](https://books.core-econ.org/the-economy/macroeconomics/01-supply-side-macroeconomy-08-ws-ps-equilibrium.html), with Unit 2 on institutions                                             | Find an equilibrium from intersecting schedules; distinguish a change in productivity from a change in markups.                                 |
| Household consumption and private investment | [§3.9](https://books.core-econ.org/the-economy/macroeconomics/03-aggregate-demand-09-smooth-consumption.html), §§3.10–3.12                                                                    | Compare permanent and temporary income shocks under an explicit borrowing limit; connect the household result to aggregate spending.            |
| Inflation dynamics and monetary reaction     | §§4.5–4.9 and §§5.9–5.10                                                                                                                                                                      | Trace demand and cost shocks in a lagged model; test how different expectations change the speed and cost of returning inflation to target.     |
| Fiscal policy, debt, and timing              | [§5.6](https://books.core-econ.org/the-economy/macroeconomics/05-macroeconomic-policy-06-governments-and-fluctuations.html), §§5.7–5.8; Carlin and Soskice, chapter 7 as instructor reference | Reconcile a primary balance with a debt-to-GDP path and compare scenarios under different interest-growth gaps.                                 |
| Central banks, credit, and leverage          | [§6.6](https://books.core-econ.org/the-economy/macroeconomics/06-financial-sector-06-introducing-central-bank.html), §§6.7–6.10                                                               | Reconcile balance sheets after a policy operation and a lending shock; distinguish liquidity from capital.                                      |
| Open-economy policy                          | [§7.9](https://books.core-econ.org/the-economy/macroeconomics/07-macroeconomic-policy-global-economy-09-global-capital-mobility-interest-rates.html), §§7.2 and 7.8                           | Compare a float and a peg during the same external shock; state the quote, settlement dates, and capital-mobility assumptions.                  |
| Financial cycles and crisis response         | [§8.9](https://books.core-econ.org/the-economy/macroeconomics/08-financial-environmental-crises-09-vulnerabilities-of-banks.html), §§8.5–8.10                                                 | Trace a collateral haircut through two linked balance sheets and compare a liquidity backstop with recapitalization.                            |
| Growth, productivity, and convergence        | [§9.4](https://books.core-econ.org/the-economy/macroeconomics/09-uneven-development-04-capital-accumulation-growth-rate.html), §§9.3–9.8; MIT OCW Lectures 4–7                                | Decompose output growth, compare level and growth effects in a discrete Solow model, and explain conditional rather than automatic convergence. |

Final deliverable: a policy memo using an original quarterly dataset. Compare a demand slowdown with an external cost shock, reconcile household, banking, and fiscal evidence, and defend a policy path with a sensitivity check. Publish only after each section has bilingual concept lessons, a worked case, independent practice, relevant reading, and validated rotating assessments. The source map is not a published course.

## Large-Scale Data Analytics

The [course source map](large-scale-data-analytics/README.md) records the
verified Drive textbook, chapter coverage, and local and browser runtimes.
Six sections have lessons and timed reviews. Local labs cover population
reconciliation, typed ingestion, shuffle plans, task retries, joins, Spark SQL,
and a reproducible notebook. Browser exercises use separate inputs. The midterm
and final have independent banks; the capstone has dedicated synthetic inputs
and an instructor rubric. The [release audit](large-scale-data-analytics/RELEASE-AUDIT.md)
records the database rehearsal, local runtime checks and live checks.
