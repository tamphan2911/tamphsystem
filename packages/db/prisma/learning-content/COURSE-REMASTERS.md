# Learning Hub course remasters

Work in order. Before publishing each course, check syllabus coverage, exact textbook locations, both languages, examples, code or noncoding practice, all timed banks, and preservation of enrolled work. Keep original course and session URLs. Do not publish a syllabus stub.

**Current priority:** complete the open [teaching-quality audit](uel/COURSE-QUALITY-AUDIT.md)
before launching new courses. Follow the [textbook-led expansion backlog](COURSE-EXPANSION.md)
after remediation. The new Econometrics I replaces the standalone Econometrics
backlog item; Econometrics II is a distinct course. The 17 expansion courses
do not require external syllabi.

| Order | Course                            | State                                                                |
| ----- | --------------------------------- | -------------------------------------------------------------------- |
| 1     | Introduction to Python in Finance | First remaster: 8 sections, 24 new sessions, 26 default timed banks  |
| 2     | Machine Learning                  | Remastered: 8 model cases and submissions, 10 timed banks, synthesis |
| 3     | Data Mining                       | Remastered: nine no-code workshops, eleven timed banks, synthesis    |
| 4     | Microeconomics                    | Remastered: 10 applied section cases, 28 timed banks, focused PDFs |
| 5     | Macroeconomics I                  | Remastered: eight policy cases, 26 timed banks, synthesis           |
| 6     | Macroeconomics II                 | New course                                                           |
| 7     | Large-Scale Data Analytics        | Syllabus map only                                                    |
| 8     | Crowdfunding and Crowd Markets    | Syllabus map only                                                    |
| 9     | Business Analysis                 | Syllabus map only                                                    |
| 10    | FinTech Entrepreneurship          | Syllabus map only                                                    |
| 11    | Web Design and Security           | Syllabus map only; defensive teaching                                |
| 12    | Econometrics I                    | Existing Econometrics outline; merge into the textbook-led sequence  |
| 13    | Business Information Systems      | Syllabus map only                                                    |

## Introduction to Python in Finance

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

Main text: David Shapiro, Daniel MacDonald, and Steven A. Greenlaw, [Principles of Microeconomics 3e](https://www.loc.gov/resource/gdcebookspublic.2021387736/) (OpenStax, 2022). Checked the original ECO1001 outline in Drive. The published course retains all nine syllabus chapters, including household choice, both production horizons, monopoly and oligopoly, and the markets for labor, capital, and land. The earlier Library of Congress edition is the CC BY 4.0 source for the existing excerpts; the current publisher web edition is linked, not copied.

The campus lunch cases give inputs, intermediate calculations, a change to the assumptions, and a fresh check in both languages. The synthesis gives the supply and demand equations, compares policies at the same buyer price, and converts hundreds of meals to actual meals to compute a weekly public outlay. The related external-cost lesson separates resource cost from transfers. Revised stock wording uses consistent Vietnamese terms and does not replace instructor edits. Exact text-to-PDF placements follow the concepts at §§2.2, 3.1, 5.1, 7.2, 7.3, 8.2, 9.2, 10.2, 12.1, 14.1 and Appendix B. General introductions and timed assessments carry no assigned excerpts; compatible legacy duplicates are removed on display.

Audit: inspected every excerpt and exercised 20 draws per bank, including all short practice banks, section reviews, midterm and final. Verified the points, exam positions, difficulty mix and timing, and tested the main calculations independently. On local PostgreSQL, all 159 prior session IDs, a frozen attempt, completion dates, a customized question and edited lesson text were preserved. The stock upgrade has 179 sessions and is idempotent.

## Macroeconomics I

Main text: David Shapiro, Daniel MacDonald, and Steven A. Greenlaw, [Principles of Macroeconomics 3e](https://www.loc.gov/resource/gdcebookspublic.2021387735/) (OpenStax, 2022). The supplied syllabus was checked in Drive. The 13 readings are Foundation §§11.2–11.4; measurement §§6.1–6.2, 8.1 and 9.1–9.2; expenditure Appendix B; fiscal §17.5 within its excerpt; money §§14.1–14.4 and 15.3–15.4; inflation §12.3; and open economy §§10.4, 16.1–16.2 and 20.1. Each PDF is assigned once, to the lesson with a task it supports. The duplicate price-index excerpt no longer appears in the inflation overview. MIT's fixed-real-balances graph and later policy-rate lecture are placed on different sessions; an original banking case links to the Bank of England's guide to deposit creation.

Each section starts with a new introduction and works through a synthetic case, with clear units and treatment of assumptions in both languages. The final synthesis distinguishes a spending shock from a supply constraint, uses the fixed-price fiscal calculation only as a benchmark, and checks currency exposure. Revised assessment choices include model setup, calculation, interpretation, and the limits of causal claims; existing short practice assessments as well as formal exams were updated.

Audit: checked the worked figures, the original excerpt contents and exact placements, and 520 database draws across the 26 stock banks. The stock rollout has 171 sessions and preserves the previous 154 session IDs, assessment placement, timing, and points. Running it again is a no-op. A second rehearsal preserved an in-progress attempt, two dated completions, edited teaching text, and a custom question bank.
