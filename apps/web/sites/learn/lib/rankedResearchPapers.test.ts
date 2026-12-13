import assert from "node:assert/strict";
import { test } from "node:test";
import { isPublicLearnPath } from "./publicRoutes";
import { getResearchTopic } from "./researchGallery";
import { fieldIds, type LocalText } from "./researchGallery/fields";
import {
  isVietnamPaper,
  rankedPapers,
  rankedPapersHref,
  studySettings,
} from "./researchGallery/rankedPapers";

const normalized = (value: string) =>
  value.normalize("NFKC").toLowerCase().replace(/\p{P}/gu, "").trim();

function assertBilingual(text: LocalText) {
  assert.equal(text.length, 2);
  assert(text[0]?.trim() && text[1]?.trim());
  assert.notEqual(text[0], text[1]);
}

test("each field has 30 ranked articles, with no repeated DOI, title or direction", () => {
  assert.deepEqual(Object.keys(rankedPapers), fieldIds);
  const dois = new Set<string>();
  const titles = new Set<string>();
  const directions = [new Set<string>(), new Set<string>()];
  const journals = new Map<string, [string, string]>();
  for (const field of fieldIds) {
    assert(isPublicLearnPath(rankedPapersHref(field)));
    assert.equal(getResearchTopic(field, "papers"), undefined);
    const list = rankedPapers[field].flatMap(({ label, papers }) => {
      assertBilingual(label);
      assert(papers.length > 0);
      return papers;
    });
    assert.equal(list.length, 30, field);
    assert(list.some(isVietnamPaper), field);
    for (const paper of list) {
      assert.match(paper.doi, /^10\.\d{4,9}\/\S+$/);
      assert.match(paper.issn, /^\d{4}-\d{3}[\dX]$/);
      assert.match(paper.rank, /^A\*?$/);
      assert(Object.hasOwn(studySettings, paper.setting));
      assert(paper.authors.length && paper.authors.every((name) => name.trim()));
      assert(Number.isInteger(paper.year) && paper.year >= 1900);
      if (paper.onlineYear) assert(paper.onlineYear < paper.year);
      const journal = journals.get(paper.issn);
      if (journal) assert.deepEqual(journal, [paper.journal, paper.rank]);
      journals.set(paper.issn, [paper.journal, paper.rank]);
      assert(!dois.has(paper.doi.toLowerCase()), paper.doi);
      dois.add(paper.doi.toLowerCase());
      assert(!titles.has(normalized(paper.title)), paper.title);
      titles.add(normalized(paper.title));
      assertBilingual(paper.direction);
      assertBilingual(paper.vietnamPrompt);
      if (field === "finance-banking" || field === "fintech") {
        assert(paper.evidence, paper.doi);
        assertBilingual(paper.evidence);
      }
      paper.direction.forEach((direction, i) => {
        const key = normalized(direction);
        assert(!directions[i]!.has(key), direction);
        directions[i]!.add(key);
      });
    }
  }
  assert.equal(dois.size, 120);
});
