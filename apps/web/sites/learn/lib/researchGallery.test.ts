import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { learnCaseItems, learnResearchFieldItems } from "./navigation";
import { isPublicLearnPath, isPublicResearchGalleryFile } from "./publicRoutes";
import {
  getResearchTopic,
  researchFieldHref,
  researchTopicHref,
  researchTopics,
  searchResearchTopics,
} from "./researchGallery";
import { fieldIds } from "./researchGallery/fields";

test("the public gallery has bilingual studies and a worked example in each field", () => {
  assert.deepEqual(
    learnResearchFieldItems.map((item) => item.slug),
    fieldIds,
  );
  assert.equal(
    researchTopics.length,
    new Set(researchTopics.map(researchTopicHref)).size,
  );
  const oldSlugs = new Set<string>(learnCaseItems.map(({ slug }) => slug));
  for (const field of fieldIds) {
    assert(!oldSlugs.has(field));
    assert(isPublicLearnPath(researchFieldHref(field)));
    assert(
      searchResearchTopics(field, "").some(
        (topic) => topic.output.status === "worked",
      ),
    );
  }
  for (const topic of researchTopics) {
    assert(isPublicLearnPath(researchTopicHref(topic)));
    assert.equal(getResearchTopic(topic.field, topic.slug), topic);
    assert.match(topic.slug, /^[a-z0-9-]+$/);
    for (const pair of [
      topic.title,
      topic.idea,
      topic.question,
      topic.objective,
      topic.scope,
      topic.model,
      topic.conclusion,
      topic.limit,
      ...topic.steps,
    ]) {
      assert(
        pair[0].trim() && pair[1].trim() && pair[0] !== pair[1],
        topic.slug,
      );
    }
    for (const source of topic.sources)
      assert.equal(new URL(source.href).protocol, "https:");
    for (const paper of topic.papers) {
      assert.match(paper.doi, /^10\.\d{4,9}\/[a-z0-9.()\/-]+$/i);
      assert(
        paper.title && paper.authors && paper.journal && paper.takeaway[1],
      );
    }
    if (topic.output.status === "worked") {
      assert(topic.output.result[1] && topic.output.table.rows.length);
      for (const row of topic.output.table.rows)
        assert.equal(row.length, topic.output.table.columns.length);
    } else {
      assert(topic.output.deliverable[0] && topic.output.deliverable[1]);
      assert(!("result" in topic.output), topic.slug);
    }
    for (const resource of topic.replication ?? []) {
      if (resource.href.startsWith("/")) {
        assert.match(
          resource.href,
          /^\/course-materials\/research-gallery\/[a-z0-9.-]+$/,
        );
        assert(isPublicResearchGalleryFile(resource.href));
        assert(
          existsSync(resolve("apps/web/public", `.${resource.href}`)) ||
            existsSync(resolve("public", `.${resource.href}`)),
        );
      } else assert.equal(new URL(resource.href).protocol, "https:");
    }
  }
  assert.equal(
    getResearchTopic("fintech", "export-access-and-formal-jobs"),
    undefined,
  );
  assert(!isPublicLearnPath("/use-cases/other/test"));
  assert(!isPublicLearnPath("/use-cases/fintech/test/edit"));
  assert(
    !isPublicResearchGalleryFile(
      "/course-materials/research-gallery/private.csv",
    ),
  );
});

test("search supports field filtering, paper names and Vietnamese without diacritics", () => {
  const results = searchResearchTopics("fintech", "  thanh   toan so  ");
  assert(results.some((topic) => topic.slug === "digital-payment-gaps"));
  assert(results.every((topic) => topic.field === "fintech"));
  assert(
    searchResearchTopics(undefined, "McCaig Pavcnik").some(
      (topic) => topic.slug === "export-access-and-formal-jobs",
    ),
  );
  assert.deepEqual(searchResearchTopics("business", "no match xcbzz"), []);
});

test("worked survey profile comparisons reproduce the printed point differences", () => {
  const finance = getResearchTopic(
    "finance-banking",
    "bank-financing-by-firm-size",
  )!.output;
  const business = getResearchTopic(
    "business",
    "export-channels-by-firm-size",
  )!.output;
  assert(finance.status === "worked" && business.status === "worked");
  const small = finance.table.rows[1]!;
  const large = finance.table.rows[3]!;
  assert.equal(
    (Number(large[1]![0]) - Number(small[1]![0])).toFixed(1),
    "27.0",
  );
  assert.equal(
    (Number(large[2]![0]) - Number(small[2]![0])).toFixed(1),
    "19.5",
  );
  for (const [, direct, both, difference] of business.table.rows) {
    assert.equal(
      (Number(both![0]) - Number(direct![0])).toFixed(1),
      difference![0],
    );
  }
});
