# Tracked Learn batch: release checks

Reviewed December 12, 2026. The 13 courses in the tracked Learn batch are
all published. This is a release and learner-path audit, not a claim that
all lessons have completed editorial review. The seven additional catalog
courses still planned in [Course Expansion](../COURSE-EXPANSION.md) are not
covered by this report.

| Course                            | Sections | Sessions | Explained inline checks | Timed section/midterm/final | Review source                                                                                |
| --------------------------------- | -------: | -------: | ----------------------: | --------------------------- | -------------------------------------------------------------------------------------------- |
| Introduction to Python            |        8 |      188 |                      67 | 8/1/1                       | [Syllabus and notebooks](COURSE-QUALITY-AUDIT.md#introduction-to-python-syllabus-coverage)   |
| Machine Learning                  |        8 |      182 |                      81 | 8/1/1                       | [Theory and tested applications](COURSE-QUALITY-AUDIT.md#machine-learning-syllabus-coverage) |
| Data Mining                       |        9 |      204 |                      48 | 9/1/1                       | [No-code path and materials](COURSE-QUALITY-AUDIT.md#data-mining-syllabus-coverage)          |
| Microeconomics                    |       10 |      212 |                     141 | 10/1/1                      | [Theory-first sequence](../THEORY-FIRST-AUDIT.md)                                            |
| Macroeconomics I                  |        8 |      206 |                     137 | 8/1/1                       | [Reading and practice audit](COURSE-QUALITY-AUDIT.md)                                        |
| Macroeconomics II                 |        8 |       86 |                      32 | 8/1/1                       | [CORE Econ sequence](../THEORY-FIRST-AUDIT.md#macroeconomics-ii-core-econ-sequence)          |
| Large-Scale Data Analytics        |        6 |      160 |                      98 | 6/1/1                       | [Syllabus, files and code](../large-scale-data-analytics/RELEASE-AUDIT.md)                   |
| Crowd funding                     |        5 |      173 |                     145 | 5/1/1                       | [Textbook and syllabus audit](../crowdfunding/SYLLABUS-AUDIT.md)                             |
| Business Analysis                 |        8 |      193 |                     150 | 8/1/1                       | [Textbook, syllabus and release](../business-analysis/README.md)                             |
| FinTech Entrepreneurship          |        8 |      177 |                     150 | 8/1/1                       | [Textbook and syllabus crosswalk](../fintech-entrepreneurship/README.md)                     |
| Web Design and Defensive Security |        8 |      101 |                      73 | 8/1/1                       | [Course and defensive scope](../web-design-and-security/README.md)                           |
| Econometrics I                    |        9 |       82 |                       0 | 9/1/1                       | [Textbook path and R labs](../econometrics/README.md)                                        |
| Business Information Systems      |        8 |       63 |                       0 | 8/1/1                       | [Textbook path and workshop CSVs](../business-information-systems/README.md)                 |

Econometrics I and Business Information Systems use ungraded end-of-section
practice with its own disclosed answers, not inline choices. The zero counts
above do not mean those sections lack ungraded practice. The timed column
counts required assessments only, not additional timed exercises.

## Verified

- The full Learn setup ran on a populated local PostgreSQL copy. All 2,027
  sessions were present, and each of the 1,122 existing inline questions had
  feedback in both languages. All 13 structures passed the assessment validator
  for section review placement, scope, and rotating exam capacity.
- Every question slot that the active timed assessments draw has bilingual
  content. None of the 49 timed assessments in the five coding courses draws
  a short-answer item. Retired pools were kept for existing history. The
  local regression check is `scripts/learn-batch-bank-audit.test.ts`.
- In a local signed-in rehearsal, sampled checks in six courses displayed
  feedback after both right and wrong responses. Questions and choices stayed
  visible after reload. Both languages passed on desktop or mobile. The optional
  Data Mining and Econometrics I answer links remained hidden until expanded;
  the Business Information Systems case download was visible before the answer.
- Production public pages returned 200 in both languages for all 13 courses.
  Each final exam redirected a guest to sign-in. The four Data Mining
  notebooks, eight Business Information Systems CSVs, and 18 Econometrics I
  solution scripts added in this pass matched the tested files served live.
- The populated local catalog has no unresolved session or local download
  targets in Markdown or resource fields for the tracked 13 courses. This is a
  path check, not a substitute for checking the relevance of a reading.
  Production returned a successful response for 1,133 distinct lesson asset
  and figure URLs across those courses plus R and Python for Finance.
- Machine Learning's explanations of neighbor voting, SVM probabilities and
  leaf audits now point to their matching Jupyter examples and practice. All
  128 existing lesson notebooks executed, and practice solutions stay collapsed.
  Eight more worked model readings now run in Jupyter before the graded
  submission. Each has a fresh dataset and an answer notebook in both languages.
- In Macroeconomics I, the GDP/price/labor comparison now distinguishes a
  change in the number employed from a change in the unemployment rate.
  The indicators, saving, fiscal instruments and IS–LM readings each use
  a new independent exercise with a collapsed solution in both languages.
  The GDP growth overview and calculation reading now teach different skills
  under their original session IDs.
- Eight Microeconomics lessons use new or separated practice, from the
  production frontier and demand shifts to shutdown and external costs.
  Existing graph, textbook and interactive activities were retained.
- Two FinTech Entrepreneurship workshops point to the final Basel Committee
  guidance on exit plans (December 2025, Principle 9), replacing the earlier
  consultation without changing the synthetic exercise.
- Course-specific database rehearsals kept instructor changes, prior completions,
  enrollment progress, and frozen attempts. They did not use production accounts
  or production student data. Each course's source map records the textbook or
  authorized companion and its relationship to the syllabus, when supplied.

## Still open

- The breadth check does not establish that every explanation sounds natural
  in Vietnamese, or that each source supports the exact task. Read the
  inherited thin lessons on their merits. In Data Mining, 27 concept readings
  have been expanded, including weighted distance, linkage, regression
  diagnostics, web provenance and corpus design. The selection-versus-projection
  reading was kept as written: it already distinguishes the two methods and
  ties both to training-only fitting and the relevant textbook section.
  The 150-word signal is only a triage tool, not a lesson-length target.
- The authenticated production learner path has not been tested using an
  enrolled production account. Local browser sessions, public production paths,
  and downloadable files are separate checks.
