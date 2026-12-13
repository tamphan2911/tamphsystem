import assert from "node:assert/strict";
import { test } from "node:test";
import {
  availableTypes,
  createBook,
  defaultScenario,
  finishPlo,
  hgiScenario,
  hgiTicket,
  phase,
  runAuction,
  submitOrder,
  type Book,
  type Fill,
  type Scenario,
  type Ticket,
} from "./vietnamOrderBook";
import { orderBookPractice } from "./vietnamOrderBookPractice";

function place(scenario: Scenario, book: Book, ticket: Ticket) {
  const result = submitOrder(scenario, book, ticket);
  if ("error" in result) assert.fail(result.error);
  return result;
}

function match(scenario: Scenario, book: Book) {
  const result = runAuction(scenario, book);
  if ("error" in result) assert.fail(result.error);
  return result.book;
}

const tape = (fills: Fill[]) =>
  fills.map(({ sell, price, quantity }) => [sell, price, quantity]);
test("venue and time select the correct matching mode", () => {
  const cases: [Scenario, string][] = [
    [{ market: "HOSE", slot: "09:05" }, "LO ATO"],
    [{ market: "HNX", slot: "09:05" }, "LO"],
    [{ market: "UPCoM", slot: "09:05" }, "LO"],
    [{ market: "HOSE", slot: "12:00" }, ""],
    [{ market: "HNX", slot: "12:00" }, ""],
    [{ market: "UPCoM", slot: "12:00" }, ""],
    [{ market: "HOSE", slot: "14:35" }, "LO ATC"],
    [{ market: "HNX", slot: "14:35" }, "LO ATC"],
    [{ market: "UPCoM", slot: "14:35" }, "LO"],
    [{ market: "HOSE", slot: "14:50" }, ""],
    [{ market: "HNX", slot: "14:50" }, "PLO"],
    [{ market: "HNX", slot: "14:57" }, "PLO"],
    [{ market: "UPCoM", slot: "14:57" }, "LO"],
  ];
  for (const [scenario, allowed] of cases)
    assert.equal(availableTypes(phase(scenario)).join(" "), allowed);
});

test("LO executes at resting prices in price-time order and keeps the partial remainder", () => {
  const original = createBook(hgiScenario);
  const { book, id } = place(hgiScenario, original, hgiTicket);
  assert.deepEqual(tape(book.fills), [
    [2, 63_700, 100],
    [3, 63_700, 200],
  ]);
  assert.equal(book.orders.find((o) => o.id === id)?.remaining, 100);
  assert.equal(book.orders.find((o) => o.id === 1)?.remaining, 100);
  assert.equal(
    book.fills.reduce((sum, fill) => sum + fill.price * fill.quantity, 0),
    19_110_000,
  );
  assert.equal(original.orders[1]?.remaining, 100);
  const sale = place(hgiScenario, book, {
    type: "LO",
    side: "sell",
    limit: 63_700,
    quantity: 100,
  });
  assert.deepEqual(sale.book.fills.at(-1), {
    buy: id,
    sell: sale.id,
    price: 63_800,
    quantity: 100,
  });
});

test("LO handles multiple price levels and rejects wrong lots, ticks, prices and phases", () => {
  const book = createBook(defaultScenario);
  const { book: filled } = place(defaultScenario, book, {
    type: "LO",
    side: "buy",
    limit: 25_100,
    quantity: 400,
  });
  assert.deepEqual(tape(filled.fills), [
    [2, 24_900, 100],
    [3, 24_900, 200],
    [1, 25_100, 100],
  ]);
  for (const [ticket, error] of [
    [{ type: "ATO" }, "unsupported"],
    [{ quantity: 150 }, "quantity"],
    [{ limit: 25_110 }, "price"],
    [{ limit: 27_000 }, "price"],
  ] as const)
    assert.deepEqual(
      submitOrder(defaultScenario, book, {
        ...hgiTicket,
        limit: 25_000,
        ...ticket,
      }),
      { error },
    );
});

test("ATO and ATC do not execute when placed and expire unfinished shares at a single price", () => {
  const cases = [
    [{ market: "HOSE", slot: "09:05" }, "ATO"],
    [{ market: "HOSE", slot: "14:35" }, "ATC"],
    [{ market: "HNX", slot: "14:35" }, "ATC"],
  ] as const;
  for (const [scenario, type] of cases) {
    const submitted = place(scenario, createBook(scenario), {
      side: "buy",
      type,
      quantity: 500,
    });
    assert.equal(submitted.book.fills.length, 0);
    const book = match(scenario, submitted.book);
    assert.equal(book.clearingPrice, 25_200);
    assert.equal(book.fills.length, 3);
    assert.ok(book.fills.every((f) => f.price === 25_200));
    assert.deepEqual(
      book.expired.find((o) => o.id === submitted.id)?.remaining,
      100,
    );
    assert.equal(
      book.orders.some((o) => o.id === 4),
      type === "ATO",
    );
  }
});

test("an earlier ceiling-price LO can outrank ATO; an ATO-only imbalance prices one tick above reference", () => {
  const scenario = { market: "HOSE", slot: "09:05" } as const;
  const blank: Book = {
    orders: [],
    fills: [],
    next: 1,
    resolved: false,
    expired: [],
  };
  const resting = place(scenario, blank, {
    side: "buy",
    type: "LO",
    quantity: 100,
    limit: 26_750,
  });
  const ato = place(scenario, resting.book, {
    side: "buy",
    type: "ATO",
    quantity: 200,
  });
  const sale = place(scenario, ato.book, {
    side: "sell",
    type: "LO",
    quantity: 100,
    limit: 26_750,
  });
  assert.equal(match(scenario, sale.book).fills[0]?.buy, resting.id);
  const bid = place(scenario, blank, {
    side: "buy",
    type: "ATO",
    quantity: 200,
  });
  const ask = place(scenario, bid.book, {
    side: "sell",
    type: "ATO",
    quantity: 100,
  });
  assert.equal(match(scenario, ask.book).clearingPrice, 25_050);
});

test("HNX PLO uses a fixed marked price, waits until batch, and rejects missing intraday price", () => {
  const scenario = { market: "HNX", slot: "14:50" } as const;
  const ticket = { side: "buy", type: "PLO", quantity: 400 } as const;
  const book = createBook(scenario);
  const order = place(scenario, book, ticket);
  assert.equal(order.book.fills.length, 0);
  assert.deepEqual(submitOrder(scenario, order.book, ticket), {
    error: "plo-scope",
  });
  const batch = match(scenario, order.book);
  assert.deepEqual(tape(batch.fills), [[1, 25_000, 200]]);
  assert.equal(batch.orders.find((o) => o.id === order.id)?.remaining, 200);
  const late: Scenario = { ...scenario, slot: "14:57" };
  const sale = place(
    late,
    { ...batch, resolved: false },
    { side: "sell", type: "PLO", quantity: 100 },
  );
  assert.equal(sale.book.fills.at(-1)?.price, 25_000);
  assert.equal(sale.book.orders.find((o) => o.id === order.id)?.remaining, 100);
  assert.deepEqual(
    submitOrder({ ...scenario, noRegularTrade: true }, book, ticket),
    { error: "previous-trade" },
  );
});

test("the three practice answers reproduce price, fill, and remainder in the lab", () => {
  for (const exercise of orderBookPractice) {
    const { scenario, ticket, answer } = exercise;
    const { book, id } = place(scenario, createBook(scenario), ticket);
    const result = match(scenario, book);
    const fills = result.fills.filter((fill) => fill.buy === id);
    assert.ok(
      fills.length && fills.every(({ price }) => price === answer.price),
      exercise.type,
    );
    assert.equal(
      fills.reduce((sum, fill) => sum + fill.quantity, 0),
      answer.filled,
      exercise.type,
    );
    const pending = ticket.quantity - answer.filled;
    if (answer.remainder === "expire-auction") {
      assert.equal(
        result.expired.find((o) => o.id === id)?.remaining,
        pending,
        exercise.type,
      );
      if (exercise.type === "ATC") assert.equal(result.fills[0]?.buy, 1);
      continue;
    }
    assert.equal(result.orders.find((o) => o.id === id)?.remaining, pending);
    const later = { ...scenario, slot: "14:57" } as const;
    const counter = place(
      later,
      { ...result, resolved: false },
      { side: "sell", type: "PLO", quantity: 100 },
    );
    const ended = finishPlo(later, counter.book);
    assert.equal(ended.expired.find((o) => o.id === id)?.remaining, 100);
    assert.equal(
      ended.fills.reduce((sum, f) => sum + f.quantity, 0),
      300,
    );
    assert.deepEqual(submitOrder(later, ended, ticket), {
      error: "unsupported",
    });
    assert.equal(finishPlo(later, ended), ended);
  }
});
