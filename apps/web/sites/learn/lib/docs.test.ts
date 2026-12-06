import assert from "node:assert/strict";
import { test } from "node:test";
import { docSearchQuery, learnDocs, searchLearnDocs } from "./docs";
import { findLearnMenuItem, learnDocItems } from "./navigation";
import { isPublicLearnPath } from "./publicRoutes";

test("Docs menu items point to public articles and resolve from the legacy route", () => {
  for (const item of learnDocItems) {
    assert.equal(item.href, `/docs/${item.slug}`);
    assert.equal(findLearnMenuItem(item.slug)?.href, item.href);
    assert(isPublicLearnPath(item.href));
  }
  assert.equal(findLearnMenuItem("course-overview")?.href, undefined);
  for (const path of [
    "/",
    "/courses",
    "/courses/a-course",
    "/coming-soon/catalog",
    "/docs",
    "/docs/unknown",
  ]) {
    assert(isPublicLearnPath(path), path);
  }
  for (const path of [
    "/docs/unknown/more",
    "/docs/../manage",
    "/docs-admin",
    "/manage",
    "/courses/a-course/sessions/123",
  ]) {
    assert(!isPublicLearnPath(path), path);
  }
});

test("each article has bilingual text, unique anchors, and valid Docs links", () => {
  for (const doc of Object.values(learnDocs)) {
    assert.equal(
      new Set(doc.sections.map(({ id }) => id)).size,
      doc.sections.length,
    );
    for (const locale of ["en", "vi"] as const) {
      assert(doc.description[locale].trim());
      for (const section of doc.sections) {
        assert(section.title[locale].trim());
        assert(section.body[locale].trim());
        for (const match of section.body[locale].matchAll(
          /\]\(\/docs\/([^#)]+)(?:#([^)]+))?\)/g,
        )) {
          const target = learnDocItems.find(({ slug }) => slug === match[1]);
          assert(target, match[0]);
          if (match[2]) {
            assert(
              learnDocs[target.slug].sections.some(({ id }) => id === match[2]),
              match[0],
            );
          }
        }
      }
    }
  }
});

test("search finds article and section matches, including unaccented Vietnamese", () => {
  const en = searchLearnDocs("PYTHON", "en");
  assert(
    en.some(
      ({ item, sections }) =>
        item.slug === "course-guide" &&
        sections.some(({ id }) => id === "coding"),
    ),
  );
  const vi = searchLearnDocs("dat lai mat khau", "vi");
  assert(
    vi.some(
      ({ item, sections }) =>
        item.slug === "support" && sections.some(({ id }) => id === "email"),
    ),
  );
  assert.deepEqual(searchLearnDocs("zymblorf", "en"), []);
  assert.deepEqual(searchLearnDocs(".*", "en"), []);
  assert.equal(docSearchQuery(["  timer  ", "other"]), "timer");
  assert.equal(docSearchQuery("a".repeat(200)).length, 100);
});
