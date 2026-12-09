# Learning Hub handoff

The live site is [Learning Hub](https://learn.tamph.com). The repository's `main` branch contains the site, generated course content, and publishing scripts. Nothing in an individual chat or browser profile is required to find the authoring rules.

## Read before working

- [Course and session authoring rules](../../../../packages/db/prisma/learning-content/README.md): levels, bilingual readings, visuals, code and downloads, checks, assessments, and market-data refresh.
- [Use Cases authoring rules](../../../../packages/db/prisma/learning-content/USE-CASES.md): topic design, case levels, realistic data coverage, redistribution, downloadable Excel, and replication.
- [UEL catalog registry](../../../../packages/db/prisma/learning-content/uel/index.ts) and [outline maps](../../../../packages/db/prisma/learning-content/uel/outlines.ts): what is ready to publish versus syllabus mapping only. Syllabi and licensed personal data files are not shipped with the repo.

## Site and release

- Guests land on the public homepage and can browse, search, and preview courses. Enrolling requires a verified account and the course's enrollment code. Learning Hub and Research share the user database; sign-in, verification, and password reset use Learning Hub's own styling and emails.
- Keep both English and Vietnamese and light and dark modes intact. First visits use English and light; account preferences take precedence on sign-in. Keep menus, hover and focus states, forms, course views, and the admin console consistent. The sticky menu stays readable over background content.
- **Before pushing:** start with `git pull --ff-only origin main`, preserve other work, and verify the intended changes. Use `npm ci` for a new checkout, a development database via `DATABASE_URL`, and a separate local auth secret. Run `npm run dev --workspace web` and open `http://learn.localhost:3000`. Do not put API keys, SMTP credentials, learner records, or unlicensed sources in Git.
- Run `npm run check-types --workspace web` and `npx tsx --test apps/web/sites/learn/lib/*.test.ts packages/db/prisma/learning-content/uel/*.test.ts`. Install R locally for the R execution checks. Rehearse content rollouts on a test database that has existing enrollments and attempts. Never point local content tests at the live database.
- Push completed, tested changes to `main` and check the [Railway configuration](../../../../railway.toml) and deployment status. The predeploy runs [Learning Hub provisioning](../../../../scripts/setup-learning-hub.ts); content migrations must be idempotent and preserve saved instructor edits, course and session IDs, grading keys, completion, and frozen attempts. Verify public pages and downloads live, and use a test account or an explicitly authorized attempt for signed-in checks.

## Grading

- Automatic grading uses the server's existing `OPENAI_API_KEY`. Set `OPENAI_LEARN_MODEL` to choose a different Responses API model with structured output and PDF input. Otherwise it uses `OPENAI_CAM_MODEL` when configured, or `gpt-4.1-mini`.
- In Manage > Grading queue, **Check OpenAI connection** runs synthetic written-answer grades and checks the numeric partial-credit limit using the same configuration. It sends no learner data.
- Supported AI-graded projects, essays, and short answers that need interpretation are eligible 30 minutes after submission. The Macroeconomics II policy memo is instructor-graded and uses separate memo and calculation PDFs. Objective answers and exact short-answer matches still use deterministic grading. Grades from before rollout are not changed or resent.
- New AI exercise feedback is written in the language of the submitted answer, independent of the site language. Project feedback remains bilingual, and previously stored bilingual feedback still displays.
- For an unambiguous single-number short-answer key, a wrong number alone earns zero. If work is shown but the stated result is wrong, the exercise can award at most half of the question's points. Ambiguous or multi-part answers still use the grading rubric.
- The Node server polls PostgreSQL for due jobs. A database lease handles concurrent workers and interrupted deployments. Provider errors and unreadable work never publish a zero: they either retry or wait for an instructor. The queue supports retries, manual grading, and overrides.
- Project PDFs are sent inline with generic filenames. CSV and RIS are sent as text, without application account details. Learners should omit personal and confidential material from the submitted work. The provider request sets `store: false`.
