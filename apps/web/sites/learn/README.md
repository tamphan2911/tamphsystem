# Learning Hub grading

- Automatic grading uses the server's existing `OPENAI_API_KEY`. Set `OPENAI_LEARN_MODEL` to choose a different Responses API model with structured output and PDF input. Otherwise it uses `OPENAI_CAM_MODEL` when configured, or `gpt-4.1-mini`.
- In Manage > Grading queue, **Check OpenAI connection** runs synthetic written-answer grades and checks the numeric partial-credit limit using the same configuration. It sends no learner data.
- New projects, essays, and short answers that need interpretation are eligible 30 minutes after submission. Objective answers and exact short-answer matches still use deterministic grading. Grades from before rollout are not changed or resent.
- New AI exercise feedback is written in the language of the submitted answer, independent of the site language. Project feedback remains bilingual, and previously stored bilingual feedback still displays.
- For an unambiguous single-number short-answer key, a wrong number alone earns zero. If work is shown but the stated result is wrong, the exercise can award at most half of the question's points. Ambiguous or multi-part answers still use the grading rubric.
- The Node server polls PostgreSQL for due jobs. A database lease handles concurrent workers and interrupted deployments. Provider errors and unreadable work never publish a zero: they either retry or wait for an instructor. The queue supports retries, manual grading, and overrides.
- Project PDFs are sent inline with generic filenames. CSV and RIS are sent as text, without application account details. Learners should omit personal and confidential material from the submitted work. The provider request sets `store: false`.
