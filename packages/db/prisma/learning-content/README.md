# Designing Learning Hub courses

Treat an instructor's syllabus as the outline and source of objectives, not as a session template. Keep its required topics and sequence. Build a full course around them, including objectives, worked examples, and opportunities to practice. Do not fix a reading, lab, or exercise count per module.

## Course levels

- **Basic:** Assume no background beyond the stated prerequisites. Explain one idea at a time, show intermediate values, then introduce a variation and a boundary case. Mix guided and independent practice throughout.
- **Intermediate:** State prerequisites. Explain why a method works, compare alternatives with examples, and practice combining concepts in small workflows with realistic inputs.
- **Advanced:** Analyze assumptions, limitations, and tradeoffs. Cite primary sources where they support technical or empirical claims. Use application-oriented case studies, realistic constraints, and exercises that require justification or validation.

- Give difficult or new concepts more space. Start with a small rule the learner can predict and trace, then introduce its variations and interactions one at a time.
- Start concept readings with a definition, practical context, assumptions and characteristics. Expand acronyms at first use in each session, in both languages; define variables, units and scope. Build from a small worked example to a boundary case and then independent practice, without assuming the example teaches a definition on its own.
- Pair examples with a task that changes an input or adds a constraint. Mix short self-checks, guided practice, independent labs, and end-of-module exercises. Include expected results and boundary cases.
- In a worked solution, make each question a short heading. State the reason for the method, show the calculation with named quantities and any necessary intermediate values, then give the final answer once on a labeled line with its unit and sign or interpretation when relevant. Use the same structure in answer reviews and in both languages. Do not repeat a bare number immediately after stating the result in prose. For coding examples, keep explanations, source code, and expected output distinct.
- Use diagrams, datasets, short credited videos, or other materials where they clarify the subject. Use captions or text alternatives and never depend on an external video to explain a required topic.
- Place an interactive figure where observing a change clarifies the idea. Do not repeat the same chart in a reading and its companion activity unless the second appearance poses a genuinely different learning task.
- Assign exact chapters or sections, not bookstore or textbook landing pages. Download from the publisher or an authorized archive, verify the redistribution license for the specific version, and publish only the assigned pages as a small downloadable PDF with attribution and its source. Keep searchable text and legible figures. Use a publisher or legitimate open repository link when hosting is not permitted. For articles, prefer an authorized full-text PDF and cite the DOI. Link directly to open web pages and vetted videos; mark media and readings that are not in the learner's language.
- In new session citations, use `Source` for the source link label in both English and Vietnamese. Keep the license attribution `CC BY 4.0` as plain text in the session, not as a separate link.
- Align assessments with the session and section objectives. Begin with approachable questions, move through application, and finish with a challenge that combines concepts or tests boundary cases. Use an ordered easy-to-hard blueprint.
- Keep a distinct bank for each exercise session, filed under its section and course. For each question type and difficulty, include at least ten distinct questions for every position using that pool (two positions require twenty). Vary the cases and decisions, not only the wording. The draw excludes all questions used in the preceding nine attempts.
- In coding courses, short answers and essays ask for predicted results, concepts, or reasoning in words. Ask students to write and run scripts only in dedicated coding practice. Put provided scripts in fenced `python` or `r` blocks in both question languages; keep the code and its indentation intact. In matching questions, state what is being matched, name each input and its units where applicable, and make every match unambiguous.
- End with a task that combines several modules. Distinguish runnable browser labs from tooling that requires a local environment.
- Expanding a published course should preserve existing session URLs, exercise attempts, and completion records. Use a versioned, idempotent rollout and validate it on a database containing progress before publishing.
- For the expanded catalog, plan at least 150 substantive sessions per full course. Mix short instruction with practice, then use the section review and exams to assess multiple objectives together. Keep short self-checks distinct from the bank-backed timed assessments.
- Prepare Vietnamese and English titles, body text, and assessment prompts. Keep the same option and pair order across languages, and add equivalent accepted answers and rubric terms. Do not translate runnable code or expected console output.
- Set an estimated duration when a media or project session needs more than the default. The quiz time limit comes from the exercise configuration.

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

1. Start with a concrete question or decision. Explain the definition, what it is not, and when it applies before asking a student to calculate or run anything. Spell out each acronym on first use in each language.
2. Explain the mechanism or procedure in the order a learner uses it. State what is held fixed and label the units. Introduce the minimum vocabulary needed to read the worked example.
3. Work one example from inputs through intermediate steps to a result and its meaning. For code, show a complete runnable fenced example, explain the state or branches, and separate the exact output. For research or theory, show the evidence that supports the conclusion and what it cannot establish.
4. Change one input, assumption, or boundary and explain the consequence. Name the section for its specific purpose, such as “Fee rates and net proceeds,” “When the withdrawal leaves exactly zero,” or “Limits and exceptions”; use an equally specific title in Vietnamese. Avoid “What changes?” Retain the reference case so students can compare, and identify any inputs that change together. Add a static diagram, table, or figure beside the relevant example only if it makes an important relationship clearer. Use interactivity when students can predict and test a meaningful change; link to an existing companion lab instead of repeating its slider.
5. Give an independent, ungraded problem and a concise reasoned solution, distinct from the completion question or a timed-bank question. Use [the reading helpers](reading-structure.ts) or put the solution between standalone `::reading-answer` and `::end-reading-answer` lines. Show one clear result with its units and interpretation. Leave references and further reading after the practice.

In the bilingual preview, check that both answers start collapsed, figures and captions fit on mobile in either theme, and copied code is unchanged. Estimate study time for reading plus practice. The catalog migration uses a paired-language fingerprint to avoid overwriting local edits; use the same protection for future revisions of published content.

Review depth as well as headings. A worked example must explain how the inputs lead to the result and why the result matters; a transfer solution must reason with its new inputs rather than repeat a definition or the procedure. When an instructor has changed a published reading, add the missing teaching passages around the saved content. Keep its wording, code, figures, references, and checks rather than rerunning the original lesson generator over it.

For paired calculation and code-trace readings, teach the same verified reference result from two perspectives. In the calculation reading, explain the financial quantities and intermediate arithmetic. In the trace, map the code inputs to those quantities, predict the intermediate values or branch, and check the units of the printed result. Give each reading a distinct transfer question. Use module overviews for a separate case that connects the steps in the workflow.

Use the separate [Use Cases authoring guide](USE-CASES.md) for topic pages, data release criteria, worked studies and replication instructions.

## Runnable reading examples

- Run each complete Python or R example in a clean, documented environment. Keep the same named language fence and exact runnable source in both locales. Use fixed inputs and seeds when appropriate; do not invent model diagnostics, timing, or library error text.
- Register the observed result in [code-outcomes.json](code-outcomes.json), keyed by SHA-256 of the lowercase fence language, a newline, and the source with LF endings and trailing whitespace removed. Use the same `codeOutcomeKey` helper as the reading renderer. Record the runtime, sample standard input (when needed), and a short interpretation in English and Vietnamese. Explain the calculation, chosen branch, or interpretation rather than restating the printed number.
- Keep console whitespace, tables, and multiline output intact. Use `none` when a script defines or assigns values without printing; explain what it does. For graphical output, state what appears and where, and attach compressed local figures if they help. For a deliberate error, keep the real traceback (with a neutral filename), explain the cause and the smallest fix, and distinguish it from a warning. Never present an accidental failure as a teaching example.
- Do not include outcomes for graded starter code or hidden checks. Verify the finished lesson in both languages without changing the copied source.
