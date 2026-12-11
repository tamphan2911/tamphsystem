import assert from "node:assert/strict";
import { test } from "node:test";
import {
  isLessonPracticeFigure,
  isLessonPracticeFile,
} from "./lessonDownloads";

test("SQL lesson downloads recognize only localized practice files in the SQL course", () => {
  const base = "/course-materials/practice/sql/";
  assert(isLessonPracticeFile(base + "filter-posted-starter-en.sql"));
  assert(isLessonPracticeFile(base + "filter-posted-solution-vi.sql"));
  assert(isLessonPracticeFile(base + "settlement-plans-en.sql"));
  assert(isLessonPracticeFile(base + "settlement-plans-vi.sql"));
  assert(!isLessonPracticeFile(base + "schema.sql"));
  assert(!isLessonPracticeFile(base + "other-plans-en.sql"));
  assert(!isLessonPracticeFile(base + "settlement-plans.sql"));
  assert(!isLessonPracticeFile(base + "filter-posted-starter-ja.sql"));
  assert(!isLessonPracticeFile(base + "nested/filter-posted-starter-en.sql"));
  assert(
    !isLessonPracticeFile(
      "/course-materials/practice/other/filter-posted-starter-en.sql",
    ),
  );
});

test("the R finance chart paths are public assets, separate from download links", () => {
  const directory = "/course-materials/practice/r-finance/";
  for (const name of ["series-forecast-errors.png", "viz-paths.png"]) {
    assert(isLessonPracticeFigure(directory + name));
    assert(!isLessonPracticeFile(directory + name));
  }
  assert(isLessonPracticeFile(directory + "riverbank-series-balances.csv"));
  assert(!isLessonPracticeFigure(directory + "riverbank-series-balances.csv"));
  for (const path of [
    directory + "other.png",
    directory + "series-report.svg",
    directory + "series/forecast-errors.png",
    directory + "series-forecast-errors.png/anything",
    "/courses/financial-software-r/sessions/viz-paths.png",
    "/course-materials/practice/python-finance/viz-paths.png",
  ]) {
    assert(!isLessonPracticeFigure(path), path);
  }
});

test("course notebook and script links download only from the practice path", () => {
  const directory = "/course-materials/practice/large-scale-data-analytics/";
  assert(isLessonPracticeFile(directory + "dispatch-exploration.ipynb"));
  assert(isLessonPracticeFile(directory + "dispatch-audit.py"));
  assert(!isLessonPracticeFile(directory + "dispatch-audit.py/extra"));
  assert(!isLessonPracticeFile("/other/dispatch-audit.py"));
});

test("savings project starter, test, and reference downloads use their exact paths", () => {
  const directory = "/course-materials/python-finance/savings-capstone/";
  for (const file of [
    "savings_core.py",
    "savings_app.py",
    "test_savings.py",
    "acceptance_cases.csv",
    "reference/savings_core.py",
    "reference/savings_app.py",
  ])
    assert(isLessonPracticeFile(directory + file));
  for (const file of [
    "reference/test_savings.py",
    "other.py",
    "reference/nested/savings_app.py",
    "savings_app.py.txt",
  ])
    assert(!isLessonPracticeFile(directory + file));
});

test("desktop setup illustrations are served without allowing other files in the directory", () => {
  const directory = "/course-materials/desktop-setup/";
  assert(isLessonPracticeFigure(directory + "jupyter-editor.webp"));
  assert(!isLessonPracticeFile(directory + "jupyter-editor.webp"));
  for (const path of [
    "rstudio-layout.png",
    "setup.pdf",
    "a/b.webp",
    "a.webp/b",
  ])
    assert(!isLessonPracticeFigure(directory + path), path);
});

test("web workshop source downloads are scoped text files, not active HTML", () => {
  const dir = "/course-materials/practice/web-design-and-security/";
  assert(isLessonPracticeFile(dir + "local-index.html.txt"));
  assert(isLessonPracticeFile(dir + "local-site.css.txt"));
  assert(isLessonPracticeFile(dir + "semantic-route.svg.txt"));
  assert(isLessonPracticeFile(dir + "directory-hours.mjs.txt"));
  assert(!isLessonPracticeFile(dir + "directory-hours.mjs"));
  assert(isLessonPracticeFile(dir + "directory-notices.xml.txt"));
  assert(isLessonPracticeFile(dir + "directory-notices-empty.xml.txt"));
  assert(!isLessonPracticeFile(dir + "directory-notices.xml"));
  assert(!isLessonPracticeFile(dir + "unrelated.xml.txt"));
  assert(!isLessonPracticeFile(dir + "semantic-route.svg"));
  assert(!isLessonPracticeFile(dir + "another.svg.txt"));
  assert(!isLessonPracticeFile(dir + "local-index.html"));
  assert(!isLessonPracticeFile(dir + "nested/local-site.css.txt"));
  assert(
    !isLessonPracticeFile(
      "/course-materials/practice/other/local-index.html.txt",
    ),
  );
});
