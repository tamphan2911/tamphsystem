# Data Visualization (Intermediate)

Primary text: Claus O. Wilke, [Fundamentals of Data Visualization](https://clauswilke.com/dataviz/), O'Reilly, 2019. The first edition was verified in the synced `UEL/Ebook/Print` copy by its title and copyright pages. The assignments link to the author's accessible web edition. The PDF and its graphics are not redistributed. Learn examples and review questions are original; public data used in examples are credited.

The six theory openings now include matching excerpts from Yi Chen and Long Huang's [Graphics and Data Visualisation](https://doi.org/10.1007/978-981-97-8788-3_8), CC BY 4.0. Read these excerpts for chart principles; use the course notebooks for Python. Every theory lesson has bilingual worked interpretation and a separate, ungraded check. The two exams and six reviews link to relevant ungraded practice. The capstone retains its starter and separate calibration workshop; the solved graded notebook is not published.

## Learning sequence

| Book chapters | Unit | Evidence of learning |
| --- | --- | --- |
| 2–4, 6, 19 | Encodings, scales, and honest comparisons | Diagnose cropped magnitude bars, verify common scales, and reproduce a labeled position comparison from the same rates and counts. |
| 6, 10–11 | Comparing amounts, proportions and parts of a whole | Compare ranked bars, aligned dots, and a 100% stack; explain how channel weights affect combined rates. |
| 7–9 | Visualizing distributions | Compare unequal-bin density histograms, cumulative threshold rates and box plots with recorded observations. |
| 12, 16 | Relationships and uncertainty | Compare pooled and grouped scatterplots, distinguish association from explanation, and label intervals with their targets and assumptions. |
| 13–14, 21 | Time series and small multiples | Preserve missing periods and genuine zeros, reproduce complete trailing windows, and distinguish absolute change from common-base growth. |
| 18–20, 22–23, 28–29 | Readability and a chart audit capstone | Rebuild potentially misleading charts using a new audit dataset, supply exact values and accessible alternatives, and explain what the corrected figures do not establish. |

The [course](https://learn.tamph.com/courses/data-visualization) uses Jupyter Notebook with the Python kernel and Matplotlib for local chart work. Starter and solution notebooks have matching English and Vietnamese versions with local-language labels and explanations. Every data file supports the task where it is linked. Lessons and attempts require enrollment.

## Python Plot Gallery

Part II contains 24 optional chart recipes and four chart indexes: amounts and scales; distributions; composition, relationships and uncertainty; and time-series reporting. Each starts with Wilke's chart-selection principles, then uses a gallery-style preview, complete runnable code, a modification to try, and a collapsed explanation and solution. The [Python Graph Gallery](https://python-graph-gallery.com/) is an additional reference, not the source of the code or figures. Example data are embedded. The Viet Nam urbanization snapshot credits [World Bank WDI](https://data.worldbank.org/indicator/SP.URB.TOTL.IN.ZS?locations=VN); the candlestick data are explicitly simulated. The gallery does not count toward grades or course completion.

Regenerate notebooks with `node --import tsx scripts/generate-dataviz-python-gallery.ts` and preview images with `python scripts/render-dataviz-gallery.py`. The Python check requires nbformat, NumPy, Matplotlib 3.10+, pandas, Seaborn 0.13.2+, SciPy and Pillow. It executes each localized solution and verifies that the starter draws its examples but does not pass the final check until edited.

The four bilingual gallery indexes now explain how to choose a chart for a stated question, before opening a specific recipe. Each includes a comparison matrix, a preview from an existing recipe, a link to its localized starter, a pinpoint Wilke passage and a short chart-choice practice with a hidden solution. The 24 recipe notebooks, core graded work and completion rules are unchanged.

## Opening unit audit

The opening unit teaches variable types, marks and visual channels before linear and log scales, chart baselines, and accessible color. The fictional service dataset has one row per branch for the same week. The two native chart panels preserve rates of 88%, 92%, and 90%; they differ only in the visible baseline. The accessible table includes both counts, and each chart offers its exact values. The notebooks inspect both versions, repair bar and dot axes, then test B at 89% on a copy without altering the CSV. The unchanged starter fails the chart assertions, and the completed notebook and edited starter both pass.

The timed review supports ten distinct bilingual forms. A local PostgreSQL test verified draft-only provisioning and preservation of an instructor edit. The signed-in preview at 360px and 1440px checked both localized charts and value lists, the collapsed solution, the three download links per locale, and opening a real review without exposing its grading key. The local test did not publish the production course.

## Comparison unit audit

The branch-by-channel dataset reconciles to every first-unit branch count and rate. Separate ranked panels reproduce the different volume and outcome rankings. The site stack shows textures and exact shares; the notebooks compute full denominators, visualize the within-channel comparison, and test an additional open cohort without changing source data. Both solved notebooks and edited starters ran in both locales. The ten-form review tests interpretation, denominator choice, chart repair, and aggregation; the append test preserves earlier lessons, enrollments and completions.

## Distribution unit audit

The third unit uses a separate pilot week and an original 31-row wait log. Ten desk and 18 online waits are recorded; three rows have blank times. Common histogram bins and density scales preserve area for unequal widths. The exact 20-minute shares are 9/10 and 8/18; the added 60-minute scenario changes the online share to 8/19 and checks inclusion in the last bin. Local Jupyter checks run both notebook languages, reject the unedited calculations, verify the figures and include every observed dot. The timed review draws ten distinct bilingual forms. The append test confirms that the previous units, edited teaching text and student progress are preserved.

## Relationships and uncertainty audit

The original 12-branch CSV shows an upward pooled slope and two downward subgroup slopes on shared axes. The tutorial distinguishes observational associations from staffing effects, raw spread from mean precision, and pointwise confidence bands from prediction intervals. For the six neighborhood branches, students reproduce the mean of 7.00 minutes and the 95% t interval of 5.52–8.48; adding a seventh branch on a copy makes the slope nearly flat and widens the interval to 5.44–10.27. The unit includes four ungraded theory checks with answers, plus the timed bilingual bank. Tests run both localized solutions and separately reject each uncorrected notebook calculation. The database test verifies that this unit appends without overwriting earlier teaching or learner records.

## Time series audit

The original monthly service file has 17 records for an 18-slot calendar. It records the desk's March zero and omits online April. The site draws both channels on the same calendar and common scales, and shows raw observations alongside the trailing three-month mean. A base-100 view reveals that the desk's relative growth is higher despite the smaller absolute gain. Both localized notebooks preserve gaps, verify the restoration of three rolling means on a copy, and check that the September index is unchanged. The timed review tests calendar alignment, window choice, comparisons and code repair.

## Readability and Assessment Audit

The sixth unit builds a shared-scale stack from exactly 15 original waits and checks both color and grayscale. The graded capstone follows the final and uses a different quarter dataset, a bilingual notebook scaffold, a report and evidence appendix, and an instructor rubric. No graded solution is hosted. The midterm covers the first four units (12 items, 32 minutes); the cumulative final covers all six (18 items, 48 minutes).

The signed-in release rehearsal on local PostgreSQL visited all 45 sessions in both languages, verified 24 distinct assigned reading URLs/anchors and 33 linked files, and submitted all eight timed assessments without exposing answer keys in the learner response. The course gate checks all module and session IDs in order, checks assessment readiness again and publishes atomically. It leaves existing progress and instructor edits untouched and creates a default enrollment code only if no active, usable code exists.

Regenerate with `node --import tsx scripts/generate-dataviz-<unit>.ts` using `encodings`, `comparisons`, `distributions`, `relationships`, `time-series`, or `readability` for the unit. Run `node --import tsx --test scripts/provision-data-visualization.test.ts 'scripts/provision-dataviz-*.test.ts'` with Python, NumPy, Matplotlib 3.10+, SciPy and nbformat available. Set `DATAVIZ_DATABASE_URL` to a migrated, disposable PostgreSQL database on `127.0.0.1` for the draft tests.
