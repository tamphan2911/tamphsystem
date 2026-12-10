import assert from "node:assert/strict";
import { test } from "node:test";
import {
  drawQuestions,
  hasRotationCapacity,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  projectRubricFor,
  projectSlotsFor,
  requiresProjectInstructor,
} from "../apps/web/sites/learn/lib/projectRules";
import {
  bisCapstone,
  bisCapstoneId,
  bisCutoverFixture,
} from "../packages/db/prisma/learning-content/business-information-systems/capstone";
import { accountingReview } from "../packages/db/prisma/learning-content/business-information-systems/accounting-review";
import {
  accountingRows,
  postingFixture,
} from "../packages/db/prisma/learning-content/business-information-systems/accounting-workshop";
import { enterpriseReview } from "../packages/db/prisma/learning-content/business-information-systems/enterprise-review";
import { enterpriseRows } from "../packages/db/prisma/learning-content/business-information-systems/enterprise-workshop";
import { fulfillmentReview } from "../packages/db/prisma/learning-content/business-information-systems/fulfillment-review";
import { integrationReview } from "../packages/db/prisma/learning-content/business-information-systems/integration-review";
import {
  integrationFixture,
  integrationRows,
} from "../packages/db/prisma/learning-content/business-information-systems/integration-workshop";
import {
  fulfillmentFixture,
  fulfillmentRows,
} from "../packages/db/prisma/learning-content/business-information-systems/fulfillment-workshop";
import { organizationReview } from "../packages/db/prisma/learning-content/business-information-systems/organization-review";
import { payablesReview } from "../packages/db/prisma/learning-content/business-information-systems/payables-review";
import {
  payableFixture,
  payablesRows,
} from "../packages/db/prisma/learning-content/business-information-systems/payables-workshop";
import { procurementReview } from "../packages/db/prisma/learning-content/business-information-systems/procurement-review";
import { salesReview } from "../packages/db/prisma/learning-content/business-information-systems/sales-review";
import {
  salesFixture,
  salesRows,
} from "../packages/db/prisma/learning-content/business-information-systems/sales-workshop";
import {
  procurementFixture,
  procurementRows,
} from "../packages/db/prisma/learning-content/business-information-systems/procurement-workshop";
import {
  deliveries,
  orders,
  organizationFixture,
  organizationRows,
  type Delivery,
} from "../packages/db/prisma/learning-content/business-information-systems/organization-workshop";

test("the opening sequence teaches three theories before any applied exercise", () => {
  const rows = organizationRows();
  assert.deepEqual(
    rows.map(({ type }) => type),
    [
      "LESSON_INTRODUCTION",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
    ],
  );
  assert.equal(new Set(rows.map(({ key }) => key)).size, rows.length);
  for (const field of ["content", "contentVi"] as const) {
    for (const row of rows.slice(1, 4))
      assert.ok(
        row[field].includes(
          "bcs.wiley.com/he-bcs/Books?action=chapter&chapterId=",
        ),
      );
    const answers = (index: number) =>
      readingBlocks(rows[index]![field]).filter(
        ({ kind }) => kind === "answer",
      );
    assert.equal(answers(4).length, 1);
    assert.equal(answers(5).length, 3);
  }
});

test("late delivery clears backlog without revising the on-time measure", () => {
  const { asOf, changedDelivery } = organizationFixture;
  function compute(shipments: readonly Delivery[]) {
    assert.equal(new Set(shipments.map(({ id }) => id)).size, shipments.length);
    return orders.map((order) => {
      const sumBy = (date: string) =>
        shipments
          .filter((ship) => ship.orderId === order.id && ship.date <= date)
          .reduce((sum, ship) => sum + ship.boxes, 0);
      const delivered = sumBy(asOf);
      const due = order.due <= asOf;
      const onTime = due && sumBy(order.due) === order.boxes;
      return {
        id: order.id,
        due,
        onTime,
        outstanding: order.boxes - delivered,
        overdueOpen: due && delivered < order.boxes,
      };
    });
  }
  const before = compute(deliveries);
  const after = compute([...deliveries, changedDelivery]);
  for (const result of [before, after]) {
    assert.deepEqual(
      result.filter(({ due }) => due).map(({ id }) => id),
      ["O-101", "O-102", "O-103"],
    );
    assert.deepEqual(
      result.filter(({ onTime }) => onTime).map(({ id }) => id),
      ["O-101"],
    );
  }
  assert.deepEqual(
    before.map(({ outstanding }) => outstanding),
    [0, 0, 4, 3],
  );
  assert.deepEqual(
    after.map(({ outstanding }) => outstanding),
    [0, 0, 0, 3],
  );
  assert.equal(before.filter(({ overdueOpen }) => overdueOpen).length, 1);
  assert.equal(after.filter(({ overdueOpen }) => overdueOpen).length, 0);
  assert.equal(before.filter(({ outstanding }) => outstanding === 0).length, 2);
  assert.equal(deliveries.length, 4);
});

test("the enterprise path separates integration, records, identity and permissions before applying controls", () => {
  const rows = enterpriseRows();
  assert.deepEqual(
    rows.map(({ type }) => type),
    [
      "LESSON_INTRODUCTION",
      ...Array(4).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
    ],
  );
  for (const lang of ["content", "contentVi"] as const) {
    const lab = rows[5]![lang];
    assert.equal(
      readingBlocks(lab).filter(({ kind }) => kind === "answer").length,
      1,
    );
    assert.equal(
      readingBlocks(rows[6]![lang]).filter(({ kind }) => kind === "answer")
        .length,
      4,
    );
    assert.match(lab, /\(.*A, 081, TAX-A\).+S-410.+\(.*B, 081, TAX-B\).+S-420/);
    assert.match(lab, /R-31.*PO-16/);
    assert.match(lab, /I-22.*PO-16/);
    assert.match(lab, /TAX-B/);
  }
});

test("month-end reconciliation separates payables, accrual expense, and cash in both scenarios", () => {
  const f = postingFixture;
  const before = f.payments;
  const after = before.map((payment) =>
    payment.id === "PAY-10" ? { ...payment, day: f.delayedDay } : payment,
  );
  const open = (payments: typeof after) =>
    f.invoices.map(
      (invoice) =>
        invoice.amount -
        payments
          .filter(
            (payment) => payment.for === invoice.id && payment.day <= f.cutoff,
          )
          .reduce((total, payment) => total + payment.amount, 0),
    );
  const cash = (payments: typeof after) =>
    payments
      .filter(({ day }) => day <= f.cutoff)
      .reduce((total, { amount }) => total + amount, 0);
  const expense = f.invoices
    .filter((invoice) => invoice.day <= f.cutoff && invoice.debit === "repairs")
    .reduce((total, invoice) => total + invoice.amount, f.depreciation);
  const assetNet = f.invoices
    .filter(
      (invoice) => invoice.day <= f.cutoff && invoice.debit === "equipment",
    )
    .reduce((total, invoice) => total + invoice.amount, -f.depreciation);
  assert.deepEqual(open([...before]), [3500, 8000]);
  assert.deepEqual(open(after), [3500, 12000]);
  assert.equal(
    f.generalLedgerReported -
      open([...before]).reduce((total, value) => total + value, 0),
    500,
  );
  assert.equal(cash([...before]), 6500);
  assert.equal(cash(after), 2500);
  assert.equal(expense, 6500);
  assert.equal(assetNet, 11500);
  const rows = accountingRows();
  assert.deepEqual(
    rows.map(({ type }) => type),
    [
      "LESSON_INTRODUCTION",
      ...Array(4).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
    ],
  );
  for (const field of ["content", "contentVi"] as const) {
    const lab = rows[5]![field];
    assert.match(lab, /\*\*15[,.]500\*\*/);
    assert.match(lab, /\*\*11[,.]500\*\*/);
    assert.equal(
      readingBlocks(lab).filter(({ kind }) => kind === "answer").length,
      1,
    );
    assert.equal(
      readingBlocks(rows[6]![field]).filter(({ kind }) => kind === "answer")
        .length,
      4,
    );
  }
});

test("receipt reconciliation keeps original arrivals and deducts only posted reversals on the same line", () => {
  const { ordered, received, reversal } = procurementFixture;
  assert.ok(
    received.some(
      ({ id, line, accepted }) =>
        id === reversal.reverses &&
        line === reversal.line &&
        reversal.qty <= accepted,
    ),
  );
  const summarize = (deduct: boolean) =>
    ordered.map(({ line, qty }) => {
      const presented = received
        .filter((x) => x.line === line)
        .reduce((total, row) => total + row.qty, 0);
      const accepted = received
        .filter((x) => x.line === line)
        .reduce((total, row) => total + row.accepted, 0);
      const net =
        accepted - (deduct && reversal.line === line ? reversal.qty : 0);
      return { presented, accepted, net, open: qty - net };
    });
  assert.deepEqual(summarize(false), [
    { presented: 17, accepted: 14, net: 14, open: 6 },
    { presented: 6, accepted: 4, net: 4, open: 2 },
  ]);
  assert.deepEqual(summarize(true), [
    { presented: 17, accepted: 14, net: 12, open: 8 },
    { presented: 6, accepted: 4, net: 4, open: 2 },
  ]);
  const rows = procurementRows();
  assert.deepEqual(
    rows.map(({ type }) => type),
    [
      "LESSON_INTRODUCTION",
      ...Array(4).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
    ],
  );
  for (const field of ["content", "contentVi"] as const) {
    const lab = rows[5]![field];
    assert.match(lab, /RV-07.+GR-62/);
    assert.match(lab, /\*\*12[^,]+, 8[^,]+, 12[^*]+\*\*/);
    assert.equal(
      readingBlocks(lab).filter(({ kind }) => kind === "answer").length,
      1,
    );
    assert.equal(
      readingBlocks(rows[6]![field]).filter(({ kind }) => kind === "answer")
        .length,
      4,
    );
  }
});

test("invoice checks use remaining accepted quantity, approved price, and posted identity", () => {
  const f = payableFixture;
  const remaining = f.accepted - f.posted.quantity;
  const classify = ({
    reference,
    quantity,
    price,
  }: (typeof f.claims)[number]) => {
    if (reference === f.posted.reference) return "duplicate";
    if (quantity > remaining) return "quantity";
    if (price !== f.price) return "price";
    return "match";
  };
  assert.equal(remaining, 5);
  assert.deepEqual(f.claims.map(classify), ["quantity", "price", "duplicate"]);
  assert.equal(remaining - f.corrected.quantity, 0);
  const priorOpen = f.posted.quantity * f.price - f.posted.applied;
  const correction = f.corrected.quantity * f.corrected.price;
  assert.equal(priorOpen, 1250);
  assert.equal(priorOpen + correction, 2500);
  assert.deepEqual([priorOpen - f.transfer.amount, correction], [550, 1250]);
  assert.equal(priorOpen + correction - f.transfer.amount, 1800);
  for (const field of ["content", "contentVi"] as const) {
    const rows = payablesRows();
    const lab = rows.find(({ type }) => type === "LESSON_WORKSHOP")![field];
    assert.match(lab, /\*\*2[,.]500\*\*/);
    assert.match(lab, /\*\*1[,.]800\*\*/);
    assert.equal(
      readingBlocks(lab).filter(({ kind }) => kind === "answer").length,
      1,
    );
    assert.equal(
      readingBlocks(rows.at(-1)![field]).filter(({ kind }) => kind === "answer")
        .length,
      3,
    );
  }
});

test("a credit approval changes release, not date-specific physical availability", () => {
  const { order, stock, credit } = salesFixture;
  const availableFirst =
    stock.onHand - stock.priorCommitments - stock.unavailable;
  const balance = order.quantity - availableFirst;
  const exposure = credit.existing + order.quantity * order.price;
  assert.equal(availableFirst, 9);
  assert.ok(
    balance <= stock.laterReceipt && stock.laterDay > order.requestedDay,
  );
  assert.equal(exposure, 10400);
  assert.ok(exposure > credit.limit);
  const cleared = exposure - credit.confirmedReduction;
  assert.equal(cleared, 9750);
  assert.ok(cleared <= credit.limit);
  const rows = salesRows();
  for (const field of ["content", "contentVi"] as const) {
    const lab = rows.find(({ type }) => type === "LESSON_WORKSHOP")![field];
    assert.match(lab, /Q-401.+PO-B52.+SO-906/);
    assert.match(lab, /\*\*10[,.]400/);
    assert.match(lab, /\*\*9[,.]750\*\*/);
    assert.equal(
      readingBlocks(lab).filter(({ kind }) => kind === "answer").length,
      1,
    );
    assert.equal(
      readingBlocks(rows.at(-1)![field]).filter(({ kind }) => kind === "answer")
        .length,
      3,
    );
  }
});

test("delivery-to-cash balances distinguish issue, billing, applied cash, quarantine, and credit dates", () => {
  const f = fulfillmentFixture;
  assert.ok(
    f.issues.some(
      ({ id, quantity }) =>
        id === f.billed.delivery && quantity === f.billed.quantity,
    ),
  );
  assert.equal(f.returned.from, f.billed.delivery);
  assert.equal(f.credit.against, f.billed.id);
  const at = (day: number, applied: boolean) => {
    const issued = f.issues
      .filter((record) => record.day <= day)
      .reduce((total, row) => total + row.quantity, 0);
    const billed = f.billed.day <= day ? f.billed.quantity : 0;
    const cash = f.receipt.day <= day ? f.receipt.amount : 0;
    const quarantined = f.returned.day <= day ? f.returned.quantity : 0;
    const credit = f.credit.day <= day ? f.credit.quantity * f.price : 0;
    return {
      toShip: f.ordered - issued,
      toBill: issued - billed,
      cost: issued * f.unitCost,
      cash,
      quarantined,
      open: billed * f.price - credit - (applied ? cash : 0),
    };
  };
  const baseline = {
    toShip: 0,
    toBill: 3,
    cost: 1440,
    cash: 1100,
    quarantined: 0,
    open: 700,
  };
  assert.deepEqual(at(f.initialCutoff, true), baseline);
  assert.deepEqual(at(f.returned.day, true), { ...baseline, quarantined: 2 });
  assert.deepEqual(at(f.credit.day, true), {
    ...baseline,
    quarantined: 2,
    open: 300,
  });
  assert.deepEqual(at(f.credit.day, false), {
    ...baseline,
    quarantined: 2,
    open: 1400,
  });
  for (const field of ["content", "contentVi"] as const) {
    const rows = fulfillmentRows();
    const lab = rows.find(({ type }) => type === "LESSON_WORKSHOP")![field];
    assert.match(lab, /\*\*1[,.]440/);
    for (const amount of ["300", "1[,.]400"])
      assert.match(lab, new RegExp(`\\*\\*${amount}\\*\\*`));
    assert.equal(
      readingBlocks(lab).filter(({ kind }) => kind === "answer").length,
      1,
    );
    assert.equal(
      readingBlocks(rows.at(-1)![field]).filter(({ kind }) => kind === "answer")
        .length,
      3,
    );
  }
});

test("the stock transfer conserves total quantity and late supply does not cover the earlier need", () => {
  const f = integrationFixture;
  const free = (site: typeof f.north | typeof f.south) =>
    site.physical - site.blocked - site.reserved;
  const demand = f.production.kits * f.production.filtersPerKit;
  const gap = (transferDay: number) =>
    demand -
    free(f.north) -
    (transferDay <= f.due ? f.transfer.quantity : 0) -
    (f.purchase.usable <= f.due ? f.purchase.quantity : 0);
  assert.equal(demand, 14);
  assert.equal(free(f.south), f.transfer.quantity);
  assert.equal(gap(f.transfer.usable), 0);
  assert.equal(gap(f.transfer.delayed), 4);
  assert.deepEqual(
    [
      f.north.physical + f.transfer.quantity,
      f.south.physical - f.transfer.quantity,
    ],
    [22, 6],
  );
  assert.equal(f.north.physical + f.south.physical, 28);
  assert.equal(f.purchase.quantity * f.purchase.price, 1140);
  const rows = integrationRows();
  for (const field of ["content", "contentVi"] as const) {
    const lab = rows.find(({ type }) => type === "LESSON_WORKSHOP")![field];
    assert.match(lab, /GR-93.+PO-880\/10/);
    assert.match(lab, /1[,.]140/);
    assert.match(lab, /\*\*28\*\*/);
    assert.equal(
      readingBlocks(lab).filter(({ kind }) => kind === "answer").length,
      1,
    );
    assert.equal(
      readingBlocks(rows.at(-1)![field]).filter(({ kind }) => kind === "answer")
        .length,
      4,
    );
  }
});

test("the capstone independently identifies one proven inventory discrepancy and a separate cash-allocation variation", () => {
  const f = bisCutoverFixture;
  const north = f.north + f.transfer + f.received - f.issued;
  const south = f.south - f.transfer;
  assert.deepEqual([north, south, north + south], [27, 6, 33]);
  assert.deepEqual(
    [f.purchase - f.received, f.sold - f.issued, f.issued - f.billed],
    [4, 6, 1],
  );
  assert.equal(
    f.received * f.vendorPrice - f.vendorPaid,
    f.candidate.payableOpen,
  );
  assert.equal(
    f.billed * f.salesPrice - f.customerPaid,
    f.candidate.receivableOpen,
  );
  assert.equal(f.billed * f.salesPrice, 2340);
  assert.equal(f.issued * f.unitCost, 1750);
  assert.equal(f.received * f.vendorPrice, 1440);
  assert.deepEqual(
    [f.candidate.north - north, f.candidate.south - south],
    [8, 0],
  );
  for (const field of ["content", "contentVi"] as const) {
    assert.match(bisCapstone[field], /GR-990/);
    assert.match(bisCapstone[field], /A-551/);
    assert.match(bisCapstone[field], /(?:North stock|Bắc) 35/);
    assert.doesNotMatch(bisCapstone[field], /::reading-answer/);
  }
  assert.ok(requiresProjectInstructor(bisCapstoneId));
  assert.deepEqual(
    projectSlotsFor(bisCapstoneId).map(({ extension }) => extension),
    ["pdf", "pdf"],
  );
  assert.equal(projectRubricFor(bisCapstoneId).length, 5);
});

for (const [name, review] of [
  ["Organization", organizationReview],
  ["Enterprise", enterpriseReview],
  ["Accounting", accountingReview],
  ["Procurement", procurementReview],
  ["Payables", payablesReview],
  ["Sales", salesReview],
  ["Fulfillment", fulfillmentReview],
  ["Integration", integrationReview],
] as const) {
  test(`${name} timed review contains ten disjoint bilingual forms`, () => {
    const { blueprint, questions } = review();
    assert.ok(hasRotationCapacity(blueprint, questions));
    const used = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const form = drawQuestions(blueprint, questions, used, (items) => items);
      assert.equal(form.length, 10);
      for (const question of form) {
        assert.ok(question.vi?.prompt);
        assert.ok(!used.has(question.id));
        used.add(question.id);
      }
    }
    assert.equal(used.size, 100);
    for (const question of questions) {
      for (const definition of [question.definition, question.definitionVi!]) {
        if (definition.pairs) {
          assert.equal(
            new Set(definition.pairs.map(({ left }) => left)).size,
            3,
          );
          assert.equal(
            new Set(definition.pairs.map(({ right }) => right)).size,
            3,
          );
        } else assert.equal(new Set(definition.options).size, 4);
      }
    }
  });
}
