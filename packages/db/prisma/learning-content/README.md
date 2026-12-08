# Designing Learning Hub courses

Treat an instructor's syllabus as the outline and source of objectives, not as a session template. Keep its required topics and sequence. Build a full course around them, including objectives, worked examples, and opportunities to practice. Do not fix a reading, lab, or exercise count per module.

## Course levels

- **Basic:** Assume no background beyond the stated prerequisites. Explain one idea at a time, show intermediate values, then introduce a variation and a boundary case. Mix guided and independent practice throughout.
- **Intermediate:** State prerequisites. Explain why a method works, compare alternatives with examples, and practice combining concepts in small workflows with realistic inputs.
- **Advanced:** Analyze assumptions, limitations, and tradeoffs. Cite primary sources where they support technical or empirical claims. Use application-oriented case studies, realistic constraints, and exercises that require justification or validation.

- Give difficult or new concepts more space. Start with a small rule the learner can predict and trace, then introduce its variations and interactions one at a time.
- Use diagrams, datasets, short credited videos, or other materials where they clarify the subject. Use captions or text alternatives and never depend on an external video to explain a required topic.
- Place an interactive figure where observing a change clarifies the idea. Do not repeat the same chart in a reading and its companion activity unless the second appearance poses a genuinely different learning task.
- Assign exact chapters or sections, not bookstore or textbook landing pages. Download from the publisher or an authorized archive, verify the redistribution license for the specific version, and publish only the assigned pages as a small downloadable PDF with attribution and its source. Keep searchable text and legible figures. Use a publisher or legitimate open repository link when hosting is not permitted. For articles, prefer an authorized full-text PDF and cite the DOI. Link directly to open web pages and vetted videos; mark media and readings that are not in the learner's language.
- In new session citations, use `Source` for the source link label in both English and Vietnamese. Keep the license attribution `CC BY 4.0` as plain text in the session, not as a separate link.
- Where a book permits excerpts, split the assigned recipe or section at its actual boundaries and retain the original searchable text, code, and figures. Put attribution, edition, a direct source link, license, and a description of any cropping in the PDF itself. See the [R Graphics Cookbook excerpt builder](../../../../scripts/prepare-r-visualization-excerpts.py) for one licensed example. Link to exact authorized sections for other editions or books; local possession does not grant publication rights.
- End with a task that combines several modules. Distinguish runnable browser labs from tooling that requires a local environment.
- Expanding a published course should preserve existing session URLs, exercise attempts, and completion records. Use a versioned, idempotent rollout and validate it on a database containing progress before publishing.
- For the expanded catalog, plan at least 150 substantive sessions per full course. Mix short instruction with practice, then use the section review and exams to assess multiple objectives together.
- Set an estimated duration when a media or project session needs more than the default. The quiz time limit comes from the exercise configuration.

## Section sequence and recurring case

- Start each section with a distinct **Section introduction** (`LESSON_INTRODUCTION`). Its first content block is a **Topics covered** list in the order students will encounter the topics. Follow it with the recurring case, what students will do, and observable learning outcomes. Mention prerequisites, files, or tools when needed. Completion is a simple acknowledgment.
- Choose one case or dataset that can support the section's objectives, particularly in coding and data-analysis courses. Introduce the setting, inputs, units, and the question the learner will investigate. Reuse recognizable records, variables, and conventions across readings, worked examples, case comparisons, and practice. Restate any earlier result the current task uses, along with the data, definitions, assumptions, and steps needed to reproduce it.
- Progress from one small, reproducible task to a meaningful change, a transfer problem, and a synthesis task when the section calls for one. Keep comparable inputs fixed when testing one change. Explain why new data or constraints matter to the case. Give non-reading sessions enough context, steps, and interpretation to stand on their own.
- Test each session in both languages as a direct entry point. Assume the learner skipped or forgot earlier sessions. Repeat every prerequisite that the task actually uses: the relevant case or data rows (or a complete local attachment), variable definitions and units, formulas and intermediate results, and any setup or runnable code. Add this material at the point of use, including in optional explorations, reviews, and wrap-up tasks. An earlier lesson link is optional context, never the only source of required information.

Use the [R foundations introduction](uel/r-section-introductions.ts), [reading and check plan](uel/r-foundations-section.ts), and [workshops](uel/r-foundations-workshops.ts) as a reference for the sequence. Choose a case that fits each new subject.

## Explore further in coding courses

- Use an **Explore further** session (`LESSON_EXPLORATION`) when an adjacent tool, file format, calculation, or visualization is worth seeing but does not fit the recurring case. Place it just after the related core practice. Keep essential skills and assessment prerequisites in the required sequence.
- Start with the question the technique answers and one small illustration, such as an annotated code example with console output, a table, or a chart. An unrelated miniature dataset is fine. Keep the scope shorter than a core reading or lab.
- Give a runnable snippet or editable starter, one specific change to try, and an observable result to compare against. Link to targeted primary documentation and distinguish browser-ready examples from local files, package installation, or other setup.
- Write and verify both language versions. Exploration is optional, ungraded, and excluded from course completion and exam placement. An acknowledgment can record that the student read it. See the [R foundations explorations](uel/r-foundations-explorations.ts) for examples.

## Bilingual authoring

- Write idiomatic English and Vietnamese for the learner. Edit Vietnamese as an independent teaching text: use established academic terms where they help, explain unfamiliar terms in plain Vietnamese at first use, and use natural phrases in titles, prompts, instructions, and feedback. Give session titles a specific action or subject so they are useful in the course outline.
- Keep facts, units, inputs, outcomes, and the level of explanation equivalent. Review tables, captions, answer disclosures, and exercise prompts in both languages. Preserve option and matching-pair order, grading keys, and equivalent accepted answers and rubric terms.
- Keep runnable source, identifiers, and exact console output intact in both locales. Use the normal Vietnamese decimal convention in prose, and the decimal notation that the language requires inside code.

## Completion checks and timed assessments

- Give a quick check a self-contained prompt, clear inputs and units, and an explicit action or result to submit. Use a fresh variation of the taught case. A successful check saves progress, shows positive feedback and a short explanation where useful, and leaves navigation to the learner. The learner can move on using **Next session**.
- For a coding-based course, a session-level quick check asks the learner to write or adapt runnable code and submit its output through the code editor. Apply this to readings, worked examples, guided practice, and case comparisons whenever they have a quick check. State what the program should print, in what order, and with what units or rounding. Verify the starter and test expectations in the intended runtime. Interactive controls can illustrate a result; the completion check should still ask students to reproduce the relevant work in code.
- Keep quick checks separate from bank-backed timed assessments. In the timed response form, assess concepts, interpretation, and results produced with R or Python. For numerical items, say when to run code and what result to enter. Reserve executable submissions for activities with a runner. Put any supplied script in a fenced `python` or `r` block with unchanged indentation in both languages.
- Align timed assessment items with the section outcomes. Use an easy-to-hard blueprint that assesses several objectives at the application and challenge levels. In matching questions, name the quantities and units and make each match unambiguous.
- Keep a separate bank for each timed assessment. For each topic pool, question type, and difficulty, include at least ten distinct questions per draw position (two positions require twenty). Vary the decisions and evidence as well as values. The draw excludes question IDs from the preceding nine attempts for that assessment.

## UEL syllabus batch

The [syllabus maps](uel/outlines.ts) preserve the order and scope of the twelve supplied outlines. A map is not a published course. Add a course to [the release registry](uel/index.ts) only once every section has original bilingual teaching, worked and independent cases, verified learning activities, and enough distinct questions for the timed section review and exams. An activity does not have to contain a chart.

Data Mining, Business Analytics, Large-Scale Data Analytics, Financial Software I (R), Financial Software II (Python), and Machine Learning are intermediate. Business Analytics follows the requirements and business analysis syllabus, rather than duplicating the data analytics courses. Keep SAP, Weka and Spark exercises explicit about the environment required. Use local synthetic inputs for web exercises and teach prevention, verification, and recovery in the web security section.

## Choose a visual for the learning task

Start with what the student should notice or decide. Use a worked calculation, table, code trace, or process checklist when exact values or steps answer the question better. A single scalar, unrelated mini-scenarios, or a change in one displayed number is not by itself a reason to add a chart or slider.

**Static is the default for illustration.** In academic readings, use a well-placed figure for a relationship, mechanism, classification, sequence, or worked result that is easier to understand visually. Pair it with a caption that explains what to notice and what cannot be concluded. Add interaction only when changing an input or a scenario serves a distinct learning task. Use `::reading-figure <key>` on its own line for built-in bilingual static figures. Keep the figure data and caption next to its reading assignment in [lesson-figures](lesson-figures/index.ts); the same data should explain the reading in both languages.

- Use a **line** for actual ordered time points or a mathematical response to a numeric input with other inputs fixed. Do not connect unrelated categories or invent a time series from two endpoint prices.
- Use a **dot plot or histogram** for a distribution, a **range with a marked estimate** for uncertainty, and a **paired dot or grouped bar** for a meaningful comparison. Label histogram bin widths and use density when area represents the share.
- Use a **waterfall** to show signed contributions to a total, a **timeline** for dependencies and overlapping tasks, and a **coordinate diagram** for geometric relationships. Only use a shape that preserves the underlying quantities.
- Add an interaction when students can make a prediction, change a meaningful input, compare matched cases, or check a boundary they could not see as clearly in a static view. State what stays fixed.
- Keep scales comparable between scenarios, start magnitude bars at zero, and label measures, units, assumptions, and synthetic examples. Show exact data or a text alternative. Do not rely on color alone. Check keyboard input, small screens, and both themes and languages.
- Studio scenarios use an exact comparison by default. Opt into a chart with an explicit `Studio.visual` plan when the lesson calls for one, and test its marks against the worked calculation. The reviewed legacy chart plans are in [studios/visuals.ts](studios/visuals.ts).

Reference: [Office for National Statistics, Choosing a chart type](https://service-manual.ons.gov.uk/data-visualisation/chart-types/choosing-a-chart-type).

## Reading session structure

Use the three [reviewed reading examples](reading-samples.ts) as the standard for new readings. Keep titles, examples, variables, units, calculations, figures and final answers aligned in English and Vietnamese. Match the structure to the teaching task; use descriptive headings instead of repeating the same generic labels throughout a module.

1. Open with a concrete question or decision from the section case. Orient the learner before introducing a definition, its assumptions, or a formula. Develop each subsection enough to connect its ideas; a heading followed by a sentence or two is rarely enough for a new concept. Expand acronyms on first use and define new variables and units.
2. Explain the procedure in the order a learner will use it. State which inputs are fixed and why the method applies. In code explanations, say what key lines or functions receive, do, and return, and connect the output to the case.
3. Work one example from inputs to intermediate steps, result, and interpretation. Separate explanatory prose, numerical inputs, formulas and calculations, syntax-highlighted runnable code, and exact console output. Use a table for comparable inputs, a calculation block for intermediate values, and a labeled result with its units. For theory or research, show the evidence supporting the conclusion and what it cannot establish.
4. Group cautions, assumptions, and exceptions under **Notes** (**Ghi chú**). Use bullets when the items are independent. If an actual comparison is the teaching point, give it a specific heading such as “How the fee changes the closing balance.” Keep the reference case visible and identify what changes.
5. Give **Try it yourself** a complete prompt, data or starter code, ordered steps, and a concrete deliverable. Follow with a transfer exercise that changes a meaningful condition and identifies what to compare. Make **Check your reasoning** explain how to obtain and interpret the result, including likely mistakes where helpful. Keep solutions collapsed via [the reading helpers](reading-structure.ts) or standalone `::reading-answer` and `::end-reading-answer` lines. Use separate inputs for the completion check and keep references after the practice.

In the bilingual preview, check that answer disclosures start collapsed, figures and captions fit on mobile in either theme, and copied code is unchanged. Use the reading panel's available width and shared padding. Add an inset or a narrower column only when it improves readability. Estimate study time for reading plus practice. Use a versioned update with content fingerprints to preserve instructor edits to published material.

Review depth as well as headings. A worked example must explain how the inputs lead to the result and why the result matters; a transfer solution must reason with its new inputs rather than repeat a definition or the procedure. When an instructor has changed a published reading, add the missing teaching passages around the saved content. Keep its wording, code, figures, references, and checks rather than rerunning the original lesson generator over it.

For paired calculation and code-trace readings, teach the same verified reference result from two perspectives. In the calculation reading, explain the financial quantities and intermediate arithmetic. In the trace, map the code inputs to those quantities, predict the intermediate values or branch, and check the units of the printed result. Give each reading a distinct transfer question within the same section case.

Use the separate [Use Cases authoring guide](USE-CASES.md) for topic pages, data release criteria, worked studies and replication instructions.

## Runnable reading examples

- When a session reads, imports, or analyzes an external input file, attach the exact redistributable file in both language versions of that same session, including any required lookup, configuration, or secondary input. Offer the same file for offline practice when a browser exercise uses embedded input in place of a file. Put practice assets under `apps/web/public/course-materials/practice/<course>/` using lowercase, hyphenated names, link directly to each file as a download, and document its filename, schema, units, missing-value convention, and provenance. Use authored synthetic fixtures or licensed data when the original cannot be redistributed; do not require login to a third-party data source for a core example. The [R file examples](uel/r-practice-files.ts) show how to pair embedded and downloadable inputs.
- Explain which code runs in the browser and which runs locally. Include all inputs, package/setup commands when needed, working-directory or path instructions, a complete script for the downloaded files, and verified output. Re-run the local script with the downloaded files in a fresh working folder and test both language versions' links before publishing. Keep the example separate from any graded starter and avoid disclosing the graded solution.
- Run each complete Python or R example in a clean, documented environment. Keep the same named language fence and exact runnable source in both locales. Use fixed inputs and seeds when appropriate; do not invent model diagnostics, timing, or library error text.
- Register the observed result in [code-outcomes.json](code-outcomes.json), keyed by SHA-256 of the lowercase fence language, a newline, and the source with LF endings and trailing whitespace removed. Use the same `codeOutcomeKey` helper as the reading renderer. Record the runtime, sample standard input (when needed), and a short interpretation in English and Vietnamese. Explain the calculation, chosen branch, or interpretation rather than restating the printed number.
- Keep console whitespace, tables, and multiline output intact. Use `none` when a script defines or assigns values without printing; explain what it does. For graphical output, state what appears and where, and attach compressed local figures if they help. For a deliberate error, keep the real traceback (with a neutral filename), explain the cause and the smallest fix, and distinguish it from a warning. Never present an accidental failure as a teaching example.
- Do not include outcomes for graded starter code or hidden checks. Verify the finished lesson in both languages without changing the copied source.
