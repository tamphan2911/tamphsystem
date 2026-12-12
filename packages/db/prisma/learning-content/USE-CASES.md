# Authoring Learning Hub use cases

Use Cases opens the **Research Idea Gallery**. Organize topic pages by field (Finance & Banking, FinTech, Business, Economics) and use subfields as labels; keep old interactive practice URLs working. The typed catalog lives in `apps/web/sites/learn/lib/researchGallery`. Add topic pages to the owning field module; each uses `/use-cases/<field>/<topic>`. Group topics by their research question, not by software.

## Research gallery

- Focus the question on Vietnam. Prefer peer-reviewed Vietnam evidence; use respected international journals as benchmarks when local evidence is limited. Verify the article title, authors, year, journal, DOI and actual finding against the journal or a trusted bibliographic record. Say what the paper studied and what can transfer. Do not assign a Q label without its ranking system, year and subject category.
- Supply the research idea, question, objective, proposed or observed scope, sources and access conditions, method, ordered steps, result or planned output, conclusion criteria, limits and references in both languages. State what the learner can obtain now, and what requires collection, approval or a data license. Publisher code or replication packages should link to the original deposit.
- Use `proposal` until the LMS has actually computed and verified a result. A cited paper's result is published evidence, not a new local result. Use `worked` for reproduced results with scope, deterministic steps and a result table, plus a script or an explicit spreadsheet check. A worked baseline is not a completed thesis.
- For an open public source, link the publisher's exact data release or file. Distribute snapshots only after checking their terms. Keep data provenance, units, valid denominators and the retrieval or publication date visible. See the data acceptance checks below before releasing fuller replications.

## Ranked reading lists

The reading lists at `/use-cases/<field>/papers` are separate from worked cases.
Keep 30 papers per field in `apps/web/sites/learn/lib/researchGallery/rankedPapersData.ts`.

- Admit published journal articles only. Verify each DOI and match the journal by print or electronic ISSN to the official [2025 ABDC Journal Quality List](https://abdc.edu.au/abdc-journal-quality-list/). Require A or A*; these are ABDC ratings, not Scopus or JCR quartiles. Record the ranking edition explicitly and recheck every journal before switching editions.
- Audit overlap across fields as well as within them. Keep one anchor per research question. If two papers share a setting or dataset, retain both only when the question, mechanism or main outcome materially differs. Exclude duplicate DOIs, working-paper versions, editorials and corrections.
- Prioritize studies on Vietnam, followed by studies whose samples include Vietnam. Label international and theoretical benchmarks separately. Write an original direction and a feasible Vietnam application in both English and Vietnamese; don't present the proposed application as a finding. Keep the publisher citation and DOI in their original form. For an online-first article with a later issue year, show both.

## Fully worked case structure

1. **Decision and context.** Explain the problem, who uses the result, the objective, and the contribution relative to a simple benchmark. Mark whether this is an original teaching analysis, a reconstruction of a public decision, or a replication of a named study. Do not invent a real organization, claim or intervention.
2. **Data and scope.** Name the publisher, exact release or retrieval date, license, units, observation grain, geography, date range and row counts. Distinguish publication dates, observation dates, revisions and missing data. Link to the original release and the exact distributable Excel snapshot used in the worked solution.
3. **Method and full solution.** Define the sample and exclusion rules, explain why the method is suitable, show intermediate values and the computed result, interpret it in context, and cite supporting methods or a study if applicable. Use a figure only where it clarifies a comparison or mechanism; add interaction only for a meaningful question. Report all appropriate negative or inconclusive results.
4. **Critical discussion.** Explain a real strength and weakness, how each affects interpretation, and what the design cannot identify. Propose a feasible improvement that specifies the data, coverage, and method. Separate association from causation and in-sample fit from out-of-sample evidence.
5. **Replication and extension.** Tell students explicitly what file and worksheet to use, how to validate keys and units, the exact filters and estimation or calculation steps, and how to check their result. Give working reference code or clear Excel steps and a benchmark. Separate what the provided workbook supports from work that needs additional data.

## Data acceptance

- Prefer Vietnam and suitable regional benchmarks. Use several years of daily observations for a daily market study. For Vietnam listed-company work, cover both HOSE and HNX where possible, or clearly scope to the full HOSE universe; document inactive listings, delistings, changes of ticker, corporate actions, reporting currency, and point-in-time availability. Use other markets if the comparison is more relevant or the data are not licensed to redistribute.
- For macroeconomic work, use a relevant multi-country panel with 5–10 years at minimum, and preferably more where comparable. State each indicator's available window, not just the maximum date in the workbook. Use the most recent verified vintage appropriate to the case. Keep country aggregates out of country-level comparisons and never treat missing observations as zero.
- Document the download, extraction, and transformations. Validate keys, outliers, source values, coverage, and time ordering. Use a deterministic build; the web page's worked results must be generated from the same snapshot offered to the learner. Refuse empty, restricted or unsupported extracts. Check the dataset-specific redistribution terms before hosting it. A vendor login or export permission does not imply redistribution permission. Request a cleared export or use an open alternative; do not copy account credentials or licensed data into the repo.
- Put observations in typed, filterable Excel sheets with stable field names, a dictionary of units/definitions and provenance, and blank cells for unavailable values. Use publication-date/version labels and resource links that stay valid. Share reusable files between cases using the same data; avoid bundling extra files or rows from unrelated instruments.
- For forecasting and predictive tasks, decide cutoffs before training and use rolling or held-out chronological evaluation. Fit transformations and choose settings without seeing test-period targets. Compare to a plausible simple benchmark. For policy and empirical designs, name the assumptions, robustness checks, and remaining identification problems.
- Keep English and Vietnamese versions aligned, including step order, conclusions, data, file names, and code. Check accessibility and light/dark themes. Verify every link and download, recalculate sample results from the Excel data independently, and test each level with at least one representative case on desktop and mobile.

## Preparing public sources

Run `python scripts/prepare-use-case-sources.py <new-staging-directory> --as-of YYYY-MM-DD` with pandas, lxml, and openpyxl. The preparer caches source files in that working directory; use a new one for each refresh. It creates `sources.json` for workbook export and solution calculations, with observations, field definitions and coverage. Keep the upstream source files out of Git. This step does not publish the datasets or cases.

Current sources are World Development Indicators (Southeast Asian economies and regional benchmarks), Federal Reserve H.10 daily exchange rates, and the World Bank Pink Sheet monthly commodity prices, including the Vietnamese and Thai rice benchmarks. Preserve blank source values and quote conventions. WDI has separate indicator coverage; H.10 has non-reporting days; and Vietnamese rice observations in the Pink Sheet are not available for every month. Validate the matched sample for any join or period comparison before computing results.
