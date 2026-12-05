# Designing Learning Hub courses

Treat an instructor's syllabus as the outline and source of objectives, not as a session template. Keep its required topics and sequence. Build a full course around them, including objectives, worked examples, and opportunities to practice. Do not fix a reading, lab, or exercise count per module.

- Give difficult or new concepts more space. Start with a small rule the learner can predict and trace, then introduce its variations and interactions one at a time.
- Pair examples with a task that changes an input or adds a constraint. Mix short self-checks, guided practice, independent labs, and end-of-module exercises. Include expected results and boundary cases.
- Use diagrams, datasets, short credited videos, or other materials where they clarify the subject. Use captions or text alternatives and never depend on an external video to explain a required topic.
- Align assessments with what students actually do in the lessons. Include code tracing, error diagnosis, and applied decisions along with vocabulary. Give timed retakes an equivalent blueprint and enough questions per slot.
- End with a task that combines several modules. Distinguish runnable browser labs from tooling that requires a local environment.
- Expanding a published course should preserve existing session URLs, exercise attempts, and completion records. Use a versioned, idempotent rollout and validate it on a database containing progress before publishing.
