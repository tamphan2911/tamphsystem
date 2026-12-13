import assert from "node:assert/strict";
import { test } from "node:test";
import { learnCaseItems, learnResearchFieldItems } from "./navigation";
import { isPublicLearnPath } from "./publicRoutes";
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
    for (const resource of topic.replication ?? [])
      assert.equal(new URL(resource.href).protocol, "https:");
  }
  assert.equal(
    getResearchTopic("fintech", "export-access-and-formal-jobs"),
    undefined,
  );
  assert(!isPublicLearnPath("/use-cases/other/test"));
  assert(!isPublicLearnPath("/use-cases/fintech/test/edit"));
  assert(!isPublicLearnPath("/course-materials/research-gallery/private.csv"));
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

test("worked examples reproduce the printed growth and survey comparisons", () => {
  const finance = getResearchTopic(
    "finance-banking",
    "bank-financing-by-firm-size",
  )!.output;
  const business = getResearchTopic(
    "business",
    "export-channels-by-firm-size",
  )!.output;
  const fintech = getResearchTopic("fintech", "digital-payment-gaps")!.output;
  assert(finance.status === "worked" && business.status === "worked" && fintech.status === "worked");
  for (const [, funding, credit, diff] of finance.table.rows)
    assert.equal((Number(credit![0]) - Number(funding![0])).toFixed(2), diff![0]);
  for (const [, count, value, average] of fintech.table.rows)
    assert.equal(((100 * (100 + Number(value![0]))) / (100 + Number(count![0])) - 100).toFixed(1), average![0]);
  for (const [, direct, both, difference] of business.table.rows) {
    assert.equal(
      (Number(both![0]) - Number(direct![0])).toFixed(1),
      difference![0],
    );
  }
});

test("the banking and FinTech case pages do not cite the replaced survey studies", () => {
  for (const topic of researchTopics.filter(({ field }) => field === "finance-banking" || field === "fintech")) {
    for (const source of topic.sources) {
      assert(!/findex|enterprisesurveys|survey/i.test(source.title + source.href), topic.slug);
    }
    for (const paper of topic.papers) {
      assert(!/^(10\.1111\/jofi\.70062|10\.1257\/aer\.104\.1\.183|10\.1016\/j\.(frl\.2022\.102729|bir\.2023\.10\.009)|10\.1002\/ijfe\.70173|10\.1111\/j\.1540-6261\.2005\.00727\.x)$/i.test(paper.doi), topic.slug);
    }
  }
});
