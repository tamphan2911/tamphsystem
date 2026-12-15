# Learn catalog quality audit

Review date: 15 December 2026 (Vietnam). Baseline: the current **Taxation in Vietnam** lessons and workshops. Use their sequence of concepts, conditions, worked steps, meaningful visuals, related practice and separate solutions. Use the corresponding subject's textbook and teaching needs; not every lesson needs a calculation or chart.

## Scope and method

- Reconciled the 29 published course links with the 28-course local seeded snapshot. It contains 3,702 session rows, including 2,210 written lessons, introductions or explorations. Assessments, coding runners and media are not scored as short prose. The live-only **Python for Data Science Masterclass** (`bc783908-9b23-4c03-af46-46f6af2c7d4a`) has a public outline but is not in this fixture; its protected lessons are not included in the counts.
- Run `node --import tsx scripts/audit-learn-lesson-quality.ts` against a local seeded database. Add `--course=<id> --sessions` to locate individual lessons. The script counts short prose, structure, visible figures/tables, inline PDFs and solution disclosures separately, and verifies local course-material paths in the reading body and sidebar. It includes the same inline transformations used by Learn, but not every figure or panel injected separately by the UI. A visual count is a clue, not a requirement or a sign-off.
- Use output as a queue for reading and corrections, not as a quality grade. For each candidate, inspect both languages, exact chapter/page and access, theory and prerequisite order, value of the visual, correctness of worked steps, and whether practice can be completed without opening the solution. Count publisher PDFs, local textbook excerpts, original notes, and articles separately. Check external access and license for the specific edition before copying or assigning a passage. Do not add a link just to make a session look supported.
- The baseline yielded 46 English and 21 Vietnamese short-prose flags. After the follow-up fixes, there are five English flags and none in Vietnamese, with no missing local course-material paths among those scanned. The five flags are intentionally compact Securities Markets roadmaps (foundations, exchanges, scale, issuance and products). Each gives a study sequence and assigned reading; substantial explanations and practice are in the lessons and workshops that follow. Neither a missing flag nor the absence of broken local links establishes course quality.

## Changes verified

| Area | Fix |
| --- | --- |
| Research Methods in Finance and Banking | Main textbook: Bhattacherjee, 2nd edition. Five attributed, searchable excerpts cover the research process, design, measurement, sampling and descriptive statistics. The book and all five downloads are in the sidebar and linked from the relevant lessons; four revised lessons include original practice and solutions. Applied units use their own primary references where the book does not cover the software, journal indexing or finance context. |
| Securities Markets in Vietnam | Seven section study sequences and five theory expansions: issuance versus resale, capitalization, spread and depth, index contributions, and post-trade steps. Each theory expansion gives comparable values and a checkable worked case with a hidden solution. Reuses the dated OECD figures and official source links; the order-book and assessments stay intact. |
| SQL | The first section opening and three theory lessons use one fixture with runnable queries and row traces for projection, null-aware filtering and deterministic ordering. The final trace includes an independent rewrite and solution; the reference is the publisher's Chapter 3 sample, not a locally copied book. |
| Introduction to Python | Expanded eight section-opening readings in English and Vietnamese. Added links to the existing `Python for Everybody` chapter excerpts in the seven relevant openings. The Tkinter opening uses the course's existing help, not an unrelated excerpt. |
| Data Visualization | Expanded the evidence-and-handoff reading with a matched denominator example, a captioned chart, and a missing-data practice problem. Wilke's exact author chapter remains the reference. No third-party print edition is rehosted. |
| Finding downloads | Expose existing original PDFs for 14 courses in their course-detail sidebars. Expose the eight Statistics textbook excerpts in their own group. Files stay in their assigned lessons; originals are not relabeled as textbook excerpts. |
| Python for Data Science Masterclass | The public outline had no reading library. Its course page now has VanderPlas's author-hosted textbook and exact readings for IPython, NumPy, pandas, charts and validation. The protected lessons have not been individually reviewed. |

## Securities Markets follow-up

All 35 teaching sessions have now been reviewed across the two releases: seven section openings, 21 theory lessons, and seven workshops. The follow-up adds case-based explanation, comparison tables and independent checks to the 16 remaining theory lessons, plus a second problem with a separate solution in each workshop. Seven OECD extracts are available from the relevant section openings and the course sidebar; pinpoint official documents supplement them where needed. The trading simulator and original worked orders remain in place. The nine assessment slots, their banks and their timing are unchanged.

The regulations reading now uses the official 2026 consolidation and explains how to handle the announced March 2027 amendment. Historical exchange-transition and ACB12501 examples retain the dates on their notices.

## Course follow-ups

- SQL follow-up: added 16 original EN/VI notes scoped to the eight units, filled the seven remaining openings with runnable examples and independently solvable checks, and verified they do not duplicate or expose graded answers. The publisher's Chapter 3 PDF remains a direct download; paid chapters are not copied.
- Machine Learning follow-up: eight orientations now explain what the model does and how the unit builds on it. Each links a pinpoint ISLP reading and its existing localized PDF worksheet, traces one small synthetic example in a table, and includes runnable starter and solution notebooks in both languages. ISLP is author-distributed; the course links to the relevant passages rather than republishing copied textbook pages. The existing teaching workshops, tests and exams are unchanged.
- Data Visualization follow-up: all four gallery introductions now teach chart selection using comparison tables, existing chart previews with relevant Jupyter starters, exact Wilke readings and a question with a separate solution. The 24 existing recipes and graded path are unchanged.
- Web Design and Defensive Security follow-up: all eight openings now include a local worked trace, relevant theory, a supported independent practice and its collapsed answer. There are 16 original notes in the openings and sidebar, mapped to the book or defensive supplement. No lesson uses an external target or adds offensive work.
- Big Data follow-up: all six openings now give concept-first roadmaps, realistic evidence tables, worked example variations and independent checks. Twelve original PDFs are linked from the opening lessons and sidebar.
- Python for Finance follow-up: the Python opening now distinguishes interpreter, environment and kernel, then sets the units and fee convention before working through one trade. Its independent fee calculation has matching starter and solution notebooks in both languages. The reading points to the author's IPython chapter and identifies the existing course PDF as an original guide.
- Data Mining follow-up: reviewed the later chart, evaluation, web and text examples, and verified that the nine openings already link their localized notes. Rewrote the EN/VI TF–IDF theory and practice so the weighted ticket matrix, existing spreadsheet example and independent task use the same unsmoothed convention throughout; the smoothed result is shown separately. Corrected the unequal-bin histogram caption from the chart geometry. All eleven timed assessments stay intact. Witten et al., 4e, remains the curriculum source; its unlicensed chapters are not copied into the course library.
- FinTech Entrepreneurship follow-up: verified that the eight introductions have matching original study-note downloads and inspected their textbook assignments. Added the externally hosted English sample of `Running Lean` to the Canvas opening and course sidebar. The opening now compares early adoption, reconciliation accuracy and economic viability with a simulated pilot table and an independent EN/VI problem. The scope of that example is evidence and operations, not regulatory advice.
- Business Information Systems follow-up: inventoried the eight openings and their original bilingual notes. Expanded the fulfillment opening with the Wiley Chapter 5 student guide, SAP's open Sell from Stock example, a document-to-quantity-and-ledger trace and a separate EN/VI practice case. The example distinguishes partial shipment, billing failure and an unpaid invoice. The publisher's companion is labeled as a chapter guide, not a textbook excerpt.

## Still to review

- Continue the qualitative review of Business Information Systems, Data Mining and FinTech Entrepreneurship beyond the topics listed above, then through the remaining courses. Some courses already have original PDFs or complete online textbook sections but do not have licensed local extracts of the main book.
- Review the live-only Masterclass in an authorized preview/export before making claims about completeness, reading quality, or existing instructor material. Check online references, prose continuity, translations and exercises separately from the structural scan.

This report tracks the correction releases. It does not sign off the 29 courses against the full rubric.

## Session-by-session review ledger

Count all session types. Read theory and instructions in both languages, inspect what the figures actually show, and reproduce material worked results. Graded slots are checked for scope, runnable questions and correct answer presentation; do not publish their solutions or replace their banks merely to match an ungraded lesson template. For a graded project, supply a different worked rehearsal, not a solution to the assignment.

| Course | Session coverage | Status |
| --- | --- | --- |
| Business Information Systems | 8 openings; 28 concept lessons; 8 workshops; 8 ungraded chapter practices; 8 timed section reviews; midterm, final, and capstone (63 session records). | Reviewed. Added a worked case and independent solution to each concept, study sequences in all eight openings, three licensed companion excerpts, eight evidence tables, and an ungraded cutover rehearsal. The original 16 study PDFs and eight workshop CSVs remain; no change to the 1,507 bank questions, timers, graded capstone, or saved IDs. |
| Securities Markets in Vietnam | 35 teaching sessions reviewed in the prior releases; seven timed reviews, midterm and final checked in this pass (44 session records). | Reviewed. The nine assessments link only to relevant ungraded workshops with existing solutions. Verified all nine routes in both languages and checked 10 valid forms for each; the 1,438 stored bank questions, timers, and scope were unchanged. |
| Python for Data Science Masterclass | Public reading library reviewed; protected content unavailable in the seeded database. | Awaiting authorized content. |

The entries above record actual manual work, not an inference from word counts. All other courses are pending full sign-off, including courses that already received targeted fixes.
