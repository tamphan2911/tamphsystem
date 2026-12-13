# Lesson task and material audit

Use the [release checklist](README.md#task-materials-and-solutions). Review the learner-facing lesson in both languages, not just its resource manifest. A PDF title or a runnable program does not prove it answers the task. Verify the learner can start from a fresh workspace, reproduce the exact example, attempt the requested variation, and check their own work.

## First pass

| Course | Revised in this pass | Still to review |
| --- | --- | --- |
| Python for Finance | Rewrote the kernel diagnosis example and replaced its trade-calculation PDF with a runnable bilingual notebook. Moved the unrelated monthly-flow and model-validation guides to the course sidebar; kept broadcasting with the actual array lab. Added language-matched downloads to 18 coding workshops and 12 local labs. | Legacy investigation, worked-example, lab, and decision-memo sessions without matching task artifacts; remaining reading-to-task pairs and quick-check explanations. |
| Introduction to Python | Added bilingual starter and solution notebooks to the eight ledger submissions. | Inherited exercises, desktop checks, and hands-on examples outside the ledger submission sequence. |
| Machine Learning | Added bilingual starter and solution notebooks to the eight credit-model coding submissions. | Inherited model examples, labs and memos, the deployment synthesis, and explanation gaps. |
| R for Finance | Added bilingual RStudio scripts for the eleven section coding submissions. | Remaining hands-on readings and examples; verify how every manual excerpt is used in the activity. |
| Big Data | Split the scan-coverage notebook into English and Vietnamese versions; retained the same data and collapsed lesson solution. | Remaining Spark/SQL projects and exercises, their local files and closed solutions, and quick-check explanations. |
| Eight other published courses | Checked the stock catalog for structural signs of missing solutions and explanations. The shared quick-check and solution UI applies here too. | Review each task on its own merits. A worked case can already contain an adequate answer; add or move it into the collapsed section when the task asks students to produce their own result. Noncoding work does not need a notebook. |

The stock database scan found explanation gaps in Python for Finance, Introduction to Python, Machine Learning, Big Data, and the eight other published courses. A correct option is shown after submission even when a separate rationale is missing. Do not substitute a restatement of the option for the reasoning during the editorial pass. The first pass does not certify these courses as fully audited.

## Coding-course review queue

Process one course at a time. Inventory not just editor submissions but also worked readings that require changes, local workshops, and programming capstones. Exclude read-only demonstrations, noncoding memos, and timed code-reading questions. Check both locale links and the answer disclosure, execute from a clean working directory, and compare the results with the exact task or public grading examples. Do not treat a file extension or an answer marker as evidence of correct content.

| Order | Published course | Current review |
| --- | --- | --- |
| 1 | Introduction to Python | Local stock inventory: 188 sessions, 42 editor submissions and nine workshops. Executed notebooks linked to all 51 tasks in both languages. Added eight code-structure diagrams and localized the first-workspace exercise and the Tkinter capstone. Both capstone references pass the public tests; the unchanged starter still leaves the graded work to the student. The desktop window still needs a manual review. |
| 2 | Python for Finance | Added localized starter/reference notebooks for nine inherited console submissions and their matching guided practice, using the same three inputs as the Learn grader. Reworked the 12 standalone local labs with code-flow diagrams, separate runnable setups and collapsed references. Still review inherited decision memos and worked lessons for independent coding tasks; discussion-only activities do not need notebooks. |
| 3 | R for Finance | Seven applied sections now have localized RStudio starters and collapsed reference scripts. Verified lesson links in 120 sessions (including all 71 workshops within these sections) and ran the code against its recorded outputs in base R. The four earlier sections (foundations, data structures, charts, time series) still need a separate task audit. |
| 4 | Python for Data Science Masterclass | The public outline shows the legacy first program, four main labs and 27 studio coding exercises. Added localized starters and collapsed references to all 32 editor tasks and 27 matching guided exercises. The workshop examples and optional NumPy/pandas extensions still need a separate review. |
| 5 | Machine Learning | Checked the existing 112 localized notebook links and ran all ten scientific Python labs, including the synthesis. Added code-flow diagrams before the eight graded tasks and final synthesis. Further editorial review: distinguish inherited worked demonstrations from independent tasks. |
| 6 | Data Visualization | Added bilingual chart-audit capstone references and a code-flow diagram; verified both starters and solutions against the project CSV. The reference regenerates three figures and checks the added-open-request scenario without changing the input. Recheck the six earlier workshops and charts individually. |
| 7 | Big Data | Existing course ID `large-scale-data-analytics`; the inventory has 46 editor submissions with localized companions. Review the separate dispatch audit capstone and non-editor tasks. |
| 8 | Econometrics I | Review all nine R workshops and the branch-study capstone. |
| 9 | Econometrics II | Review all ten R workshops and the policy replication capstone. |
| 10 | SQL | Check starter dialect and version across embedded SQLite and local PostgreSQL, including the reconciliation capstone. |
| 11 | Web Design and Defensive Security | Review local workshop source files and directory capstone. Keep exercises defensive and local. |
