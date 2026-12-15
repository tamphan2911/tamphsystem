import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { accountingAuditUnits, accountingExcerpt } from "../packages/db/prisma/learning-content/principles-of-accounting/audit-readings";
import { accountingFinalScope, accountingMidtermScope } from "../packages/db/prisma/learning-content/principles-of-accounting/exams";
import { accountingId as id } from "../packages/db/prisma/learning-content/principles-of-accounting/textbook";
import { accountingAuditAdditions } from "./provision-accounting-manual-audit";
import {
  buildAccountingAdjustments, buildAccountingCapital, buildAccountingCashFlow,
  buildAccountingCashReceivables, buildAccountingClosing, buildAccountingFoundations,
  buildAccountingInventory, buildAccountingTransactions,
} from "./provision-principles-of-accounting";

test("every accounting correction targets a real lesson; excerpts and exam preparation cover the right units", () => {
  const modules = [
    buildAccountingFoundations(), buildAccountingTransactions(), buildAccountingAdjustments(),
    buildAccountingClosing(), buildAccountingInventory(), buildAccountingCashReceivables(),
    buildAccountingCapital(), buildAccountingCashFlow(),
  ];
  const sessions = modules.flatMap(({ sessions }) =>
    sessions!.create as { id: string; type: string }[],
  );
  const additions = accountingAuditAdditions();
  assert.equal(additions.size, 44);
  assert.equal([...additions.keys()].filter((key) => key.includes("-textbook-")).length, 26);
  for (const [target, pair] of additions) {
    if (target.endsWith("midterm") || target.endsWith("final")) continue;
    const session = sessions.find(({ id }) => id === target);
    assert.ok(session, target);
    if (session.type === "LESSON_TEXT") {
      for (const body of pair)
        assert.equal(readingBlocks(body).filter(({ kind }) => kind === "answer").length, 1, target);
    }
  }
  const sidebar = courseReadingsWithNotes(id, accountingFinalScope);
  const group = sidebar.groups.find(({ id }) => id === "accounting-textbook-excerpts");
  assert.equal(group?.items.length, accountingAuditUnits.length);
  for (const unit of accountingAuditUnits) {
    const { pdf, source } = accountingExcerpt(unit);
    const opening = additions.get(`${id}-${unit}-introduction`)!;
    assert.ok(existsSync("apps/web/public" + pdf));
    assert.ok(opening.every((text) => text.includes(pdf) && text.includes(source)));
  }
  for (const [kind, scope] of [["midterm", accountingMidtermScope], ["final", accountingFinalScope]] as const) {
    for (const body of additions.get(`${id}-${kind}`)!) {
      assert.deepEqual(
        [...body.matchAll(/\/sessions\/([^\)]+)-textbook-chapter-practice-v1/g)].map((m) => m[1]),
        scope,
      );
      assert.ok(readingBlocks(body).every(({ kind }) => kind === "text"));
    }
  }
});
