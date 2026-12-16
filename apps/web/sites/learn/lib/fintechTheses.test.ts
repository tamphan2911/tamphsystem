import assert from "node:assert/strict";
import test from "node:test";
import { isPublicLearnPath } from "./publicRoutes";
import { fieldIds } from "./researchGallery/fields";
import { countTheses, filterTheses, getThesis, paperHref, regions, relocatedThesis, thesisCatalogs, thesisRootFor, topicHref } from "./researchGallery/theses";
import { fintechExpansion, majorExpansion } from "./researchGallery/theses/expansion";
import { accessLabels, topicAccess } from "./researchGallery/theses/model";
import { noveltyLevels, reviewedNovelty } from "./researchGallery/theses/novelty";
import { primaryStudies } from "./researchGallery/theses/primary-studies";
import { studyFrame } from "./researchGallery/theses/fintech-scope";

const entries = fieldIds.flatMap((field) => thesisCatalogs[field].flatMap(({ topics }) => topics.map((topic) => ({ field, topic }))));
const newFintech = fintechExpansion.flatMap(({ topics }) => topics);

test("new research briefs are unique, bilingual, and identify data, evaluation, web app and published evidence", () => {
  for (const unique of [({ id }) => id, ({ slug }) => slug, ({ title }) => title[0], ({ product }) => product[0]] satisfies ((topic: typeof entries[number]["topic"]) => number | string | undefined)[]) {
    assert.equal(new Set(entries.map(({ topic }) => unique(topic))).size, entries.length);
  }
  assert.equal(entries.length, 254);
  for (const { field, topic } of entries) {
    assert.equal(getThesis(topic.slug, field)?.topic, topic);
    assert(isPublicLearnPath(topicHref(topic, field)));
    assert(regions[topic.region]);
    for (const field of [topic.title, topic.question, topic.sample, topic.design, topic.product]) {
      assert(field.every((content) => content.trim().length > 20), topic.slug);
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
    if (field === "fintech") {
      const frame = studyFrame(topic.id);
      assert(frame && frame.design.every(s => s.length > 100), topic.slug);
    }
    if (primaryStudies[topic.id]) {
      assert.deepEqual(topic.paper, primaryStudies[topic.id]!.paper);
      assert(topic.evidence?.every(s => s.length > 150) || topic.id === 7);
    }
    if (topic.id > 100) {
      assert.match((topic.backgroundPaper ?? topic.paper)[1], /ABDC 2025 A\*?$/);
      assert(topic.evidence?.every((s) => s.length > 25), topic.slug);
    }
  }
});

test("100 new FinTech proposals cover all seven eligible groups and prioritize Vietnam", () => {
  assert.equal(countTheses("fintech"), 179);
  assert.equal(newFintech.length, 100);
  assert.deepEqual(newFintech.map(({ id }) => id), Array.from({ length: 100 }, (_, i) => 101 + i));
  assert(newFintech.filter(({ region }) => region.startsWith("VN")).length >= 90);
  assert(new Set(newFintech.map(({ paper }) => paper[2])).size >= 35);
  assert(new Set(newFintech.map(({ method }) => method)).size >= 75);
  assert.deepEqual(fintechExpansion.map(({ slug, topics }) => [slug, topics.length]), [
    ["credit", 14], ["reporting", 12], ["markets", 14], ["digital-assets", 8],
    ["listed-firms", 20], ["market-series", 16], ["country-finance", 16],
  ]);
  assert(!thesisCatalogs.fintech.some(({ slug }) => ["payments", "business-apps", "vietnam-business"].includes(slug)));
  for (const groups of Object.values(majorExpansion)) assert.equal(groups.flatMap(({ topics }) => topics).length, 8);
});

test("moved links can redirect, public routes stay narrow, and all four majors expose thesis and case catalogs", () => {
  for (const [slug, destination] of [["online-retail-repeat-revenue", "business"], ["upi-capacity-forecast", "business"], ["vietnam-cpi-budget-forecast", "economics"]] as const) {
    assert.equal(getThesis(slug), undefined);
    assert.equal(relocatedThesis(slug), destination);
    assert(getThesis(slug, destination));
  }
  assert.equal(relocatedThesis("vn-port-throughput-season"), undefined);
  for (const field of fieldIds) {
    assert(isPublicLearnPath(thesisRootFor(field)));
    assert(isPublicLearnPath(`/use-cases/${field}/papers`));
    assert(isPublicLearnPath(`/use-cases/${field}/examples`));
    assert(!isPublicLearnPath(`${thesisRootFor(field)}/sample/manage`));
  }
  assert(!isPublicLearnPath("/use-cases/unlisted/theses/sample"));
});

test("data access tags match required sources and compose with keyword and group search", () => {
  const found = filterTheses("fintech", "brent", "market-series", "account").flatMap(({ topics }) => topics);
  assert.deepEqual(found.map(({ slug }) => slug), ["vn-fx-oil-lead-lag"]);
  const topic = getThesis("vietnam-loan-renewal-commercial")!.topic;
  assert.equal(topicAccess(topic), "restricted");
  assert.deepEqual(filterTheses("fintech", "gia han tin dung", "credit", "restricted").flatMap(({ topics }) => topics.map(({ id }) => id)), [113]);
  assert.equal(filterTheses("fintech", "arbitrary-nonexistent-topic").length, 0);
  for (const field of fieldIds) {
    const sorted = filterTheses(field, "");
    assert.equal(sorted.flatMap(({ topics }) => topics).length, countTheses(field));
    for (const group of sorted) {
      const firstNonLocal = group.topics.findIndex(({ region }) => !region.startsWith("VN"));
      if (firstNonLocal >= 0) assert(group.topics.slice(firstNonLocal).every(({ region }) => !region.startsWith("VN")));
    }
  }
  assert.equal(topicAccess(getThesis("vn-fx-global-dollar-beta")!.topic), "account");
  assert.equal(topicAccess(getThesis("vn-country-credit-output-decoupling")!.topic), "download");
  assert.equal(topicAccess(getThesis("vietnam-bank-nim-repricing")!.topic), "assemble");
  assert(accessLabels.restricted[1].includes("quyền"));
});

test("every topic has a bilingual novelty review, separate from data access", () => {
  const totals = { benchmark: 0, extension: 0, potential: 0 };
  for (const { topic } of entries) {
    const { level, rationale } = topic.novelty;
    assert(Object.hasOwn(noveltyLevels, level), topic.slug);
    assert(rationale.every((text) => text.trim().length > 30), topic.slug);
    assert.notEqual(rationale[0], rationale[1], topic.slug);
    totals[level]++;
  }
  assert.deepEqual(totals, { benchmark: 81, extension: 142, potential: 31 });
  assert.throws(() => reviewedNovelty(225), /Missing thesis novelty review/);
  assert.equal(getThesis("vietnam-bank-overhead-frontier")!.topic.novelty.level, "benchmark");
  assert.equal(getThesis("vn-foreign-volume-liquidity-asymmetry")!.topic.novelty.level, "extension");
  assert.equal(getThesis("vn-country-qoq-government-debt-revision")!.topic.novelty.level, "potential");
  assert.deepEqual(filterTheses("fintech", "gia han tin dung", "credit", "restricted", "potential").flatMap(({ topics }) => topics.map(({ id }) => id)), [113]);
  assert.equal(filterTheses("fintech", "", "credit", "restricted", "benchmark").length, 0);
  assert(filterTheses("fintech", "mo rong nghien cuu", "credit").flatMap(({ topics }) => topics).every(({ novelty }) => novelty.level === "extension"));
});
