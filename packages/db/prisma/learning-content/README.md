# Designing Learning Hub courses

Treat an instructor's syllabus as the outline and source of objectives, not as a session template. Keep its required topics and sequence. Build a full course around them, including objectives, worked examples, and opportunities to practice. Do not fix a reading, lab, or exercise count per module.

## Course levels

- **Basic:** Assume no background beyond the stated prerequisites. Explain one idea at a time, show intermediate values, then introduce a variation and a boundary case. Mix guided and independent practice throughout.
- **Intermediate:** State prerequisites. Explain why a method works, compare alternatives with examples, and practice combining concepts in small workflows with realistic inputs.
- **Advanced:** Analyze assumptions, limitations, and tradeoffs. Cite primary sources where they support technical or empirical claims. Use application-oriented case studies, realistic constraints, and exercises that require justification or validation.

- Give difficult or new concepts more space. Start with a small rule the learner can predict and trace, then introduce its variations and interactions one at a time.
- Pair examples with a task that changes an input or adds a constraint. Mix short self-checks, guided practice, independent labs, and end-of-module exercises. Include expected results and boundary cases.
- Use diagrams, datasets, short credited videos, or other materials where they clarify the subject. Use captions or text alternatives and never depend on an external video to explain a required topic.
- Align assessments with the session and section objectives. Begin with approachable questions, move through application, and finish with a challenge that combines concepts or tests boundary cases. Use an ordered easy-to-hard blueprint.
- Keep a distinct bank for each exercise session, filed under its section and course. For each question type and difficulty, include at least ten distinct questions for every position using that pool (two positions require twenty). Vary the cases and decisions, not only the wording. The draw excludes all questions used in the preceding nine attempts.
- End with a task that combines several modules. Distinguish runnable browser labs from tooling that requires a local environment.
- Expanding a published course should preserve existing session URLs, exercise attempts, and completion records. Use a versioned, idempotent rollout and validate it on a database containing progress before publishing.
- For the expanded catalog, plan at least 150 substantive sessions per full course. Mix short instruction with practice, then use the section review and exams to assess multiple objectives together. Keep short self-checks distinct from the bank-backed timed assessments.
- Prepare Vietnamese and English titles, body text, and assessment prompts. Keep the same option and pair order across languages, and add equivalent accepted answers and rubric terms. Do not translate runnable code or expected console output.
- Set an estimated duration when a media or project session needs more than the default. The quiz time limit comes from the exercise configuration.
