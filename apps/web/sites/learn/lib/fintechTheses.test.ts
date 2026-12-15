import assert from "node:assert/strict";
import test from "node:test";
import { isPublicLearnPath } from "./publicRoutes";
import { filterTheses, financeThesisCount, financeThesisGroups, getThesis, paperHref, regions, thesisCount, thesisGroups, thesisRoot, topicHref } from "./researchGallery/theses";

const topics = thesisGroups.flatMap(({ topics }) => topics);

test("the public FinTech gallery has 100 distinct bilingual, documented thesis briefs", () => {
  assert.equal(thesisGroups.length, 10);
  assert.equal(thesisCount, 100);
  assert.deepEqual(topics.map(({ id }) => id), Array.from({ length: 100 }, (_, i) => i + 1));
  assert.equal(new Set(topics.map(({ slug }) => slug)).size, 100);
  assert.equal(new Set(topics.map(({ title }) => title[0])).size, 100);
  assert.equal(new Set(topics.map(({ product }) => product[0])).size, 100);
  for (const topic of topics) {
    assert.equal(getThesis(topic.slug), topic);
    assert(isPublicLearnPath(topicHref(topic)));
    assert(regions[topic.region]);
    for (const field of [topic.title, topic.question, topic.sample, topic.design, topic.product]) {
      assert(field.every((text) => text.trim().length > 20), topic.slug);
      assert.notEqual(field[0], field[1], topic.slug);
    }
    assert(topic.method.length > 15);
    assert(topic.sources.length > 0);
    for (const source of topic.sources) {
      assert.equal(new URL(source.href).protocol, "https:");
      assert(!/kaggle|simulat/i.test(source.href));
    }
    assert.equal(new URL(paperHref(topic.paper)).protocol, "https:");
    assert(!/arxiv|ssrn/i.test(paperHref(topic.paper)));
  }
  assert(isPublicLearnPath(thesisRoot));
  assert(isPublicLearnPath("/use-cases/fintech/papers"));
  assert(isPublicLearnPath("/use-cases/fintech/examples"));
  assert(!isPublicLearnPath(`${thesisRoot}/specific-topic/manage`));
  assert(!isPublicLearnPath("/use-cases/business/theses/sample"));
});

test("topic, market, method and source filters compose and support unaccented Vietnamese", () => {
  const filtered = (q: string, group?: string, vn?: boolean) => filterTheses(q, group, vn).flatMap(({ topics }) => topics);
  assert.equal(filtered("").length, 100);
  assert.equal(filtered("", "credit").length, 8);
  assert.equal(filtered("", undefined, true).length, 30);
  assert.deepEqual(filtered("chuyen tien ve viet nam", "payments", true).map(({ id }) => id), [10]);
  assert.deepEqual(filtered("tat-qa", "reporting").map(({ id }) => id), [16, 22]);
  assert.deepEqual(filtered("Freddie Mac", "credit").map(({ id }) => id), [2, 3]);
  assert.deepEqual(filtered("arbitrary-nonexistent-topic"), []);
});

test("the new finance collection and unsupervised filter preserve original topics", () => {
  assert.equal(financeThesisCount, 50);
  assert.deepEqual(financeThesisGroups.map(({ slug, topics }) => [slug, topics.length]), [["listed-firms", 20], ["market-series", 15], ["country-finance", 15]]);
  assert.equal(new Set(financeThesisGroups.flatMap(({ topics }) => topics.map(({ paper }) => paper[2]))).size, 50);
  const filter = (q = "", group?: string, vietnamOnly = false, financeOnly = true) =>
    filterTheses(q, group, vietnamOnly, { financeOnly, unsupervisedOnly: true }).flatMap(({ topics }) => topics);
  const unsupervised = filter();
  assert.equal(unsupervised.length, 29);
  assert(unsupervised.every(({ approach, id }) => approach === "unsupervised" && id > 50));
  assert.equal(filter("", undefined, true).length, 9);
  assert.deepEqual(filter("hồi quy ve trung binh", "market-series").map(({ id }) => id), [85]);
  assert(filter("", "payments", false, false).some(({ id }) => id === 11));
});
