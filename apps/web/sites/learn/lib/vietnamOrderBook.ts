import {
  hgiFirstDay,
  hgiSession,
} from "@repo/db/prisma/learning-content/vietnam-securities-markets/trading-rule-comparison";

export type Market = "HOSE" | "HNX" | "UPCoM";
export type Slot = "09:05" | "10:00" | "12:00" | "14:35" | "14:50" | "14:57";
export type Side = "buy" | "sell";
export type OrderType = "LO" | "ATO" | "ATC" | "PLO";
export type Phase =
  | "continuous"
  | "opening"
  | "closing"
  | "plo-call"
  | "plo-continuous"
  | "closed";
export type Scenario = {
  market: Market;
  slot: Slot;
  hgi?: true;
  noRegularTrade?: boolean;
  queue?: "atc-ceiling";
};
export type Order = {
  id: number;
  side: Side;
  type: OrderType;
  limit?: number;
  quantity: number;
  remaining: number;
};
export type Fill = {
  buy: number;
  sell: number;
  price: number;
  quantity: number;
};
export type Ticket = {
  side: Side;
  type: OrderType;
  limit?: number;
  quantity: number;
};
type ErrorCode =
  | "unsupported"
  | "quantity"
  | "price"
  | "previous-trade"
  | "plo-scope"
  | "auction-tie";
export type Book = {
  orders: Order[];
  fills: Fill[];
  next: number;
  resolved: boolean;
  clearingPrice?: number;
  expired: Order[];
};

export const markets: readonly Market[] = ["HOSE", "HNX", "UPCoM"];
export const slots: readonly Slot[] = [
  "09:05",
  "10:00",
  "12:00",
  "14:35",
  "14:50",
  "14:57",
];
export const orderTypes: readonly OrderType[] = ["LO", "ATO", "ATC", "PLO"];
export const defaultScenario: Scenario = { market: "HOSE", slot: "10:00" };
export const hgiScenario: Scenario = {
  market: "UPCoM",
  slot: "14:50",
  hgi: true,
};
export const hgiTicket: Ticket = {
  side: "buy",
  type: "LO",
  quantity: 400,
  limit: hgiSession.buyLimit,
};

export function phase({ market, slot }: Scenario): Phase {
  if (slot === "12:00") return "closed";
  if (slot === "09:05" && market === "HOSE") return "opening";
  if (slot === "14:35" && market !== "UPCoM") return "closing";
  if (slot === "14:50" || slot === "14:57") {
    if (market === "HOSE") return "closed";
    if (market === "HNX")
      return slot === "14:50" ? "plo-call" : "plo-continuous";
  }
  return "continuous";
}

export function availableTypes(session: Phase): OrderType[] {
  switch (session) {
    case "continuous":
      return ["LO"];
    case "opening":
      return ["LO", "ATO"];
    case "closing":
      return ["LO", "ATC"];
    case "plo-call":
    case "plo-continuous":
      return ["PLO"];
    case "closed":
      return [];
  }
}

export function needsUncross(session: Phase) {
  return (
    session === "opening" || session === "closing" || session === "plo-call"
  );
}

export function tickAt(market: Market, price: number) {
  return market !== "HOSE" || price >= 50_000 ? 100 : price >= 10_000 ? 50 : 10;
}

export function quote(scenario: Scenario) {
  if (scenario.hgi)
    return {
      reference: hgiSession.reference,
      ceiling: hgiFirstDay.ceiling,
      floor: hgiFirstDay.floor,
      last: undefined,
    };
  const reference = 25_000;
  const band = { HOSE: 7, HNX: 10, UPCoM: 15 }[scenario.market];
  return {
    reference,
    floor: (reference * (100 - band)) / 100,
    ceiling: (reference * (100 + band)) / 100,
    last:
      scenario.noRegularTrade || phase(scenario) === "opening"
        ? undefined
        : reference,
  };
}

export function createBook(scenario: Scenario): Book {
  const session = phase(scenario);
  const { last, ceiling } = quote(scenario);
  const limits = (side: Side, limit: number, quantity: number): Ticket => ({
    side,
    limit,
    quantity,
    type: "LO",
  });
  let tickets: Ticket[] = [];
  if (session === "plo-call" || session === "plo-continuous") {
    if (last !== undefined)
      tickets = [{ type: "PLO", side: "sell", quantity: 200 }];
  } else if (session === "closing" && scenario.queue === "atc-ceiling") {
    tickets = [limits("buy", ceiling, 100), limits("sell", ceiling, 300)];
  } else if (session === "opening" || session === "closing") {
    tickets = [
      limits("sell", 24_900, 100),
      limits("sell", 25_000, 200),
      limits("sell", 25_200, 100),
      limits("buy", 25_000, 100),
    ];
  } else if (scenario.hgi) {
    tickets = [
      limits("sell", 63_900, 100),
      limits("sell", 63_700, 100),
      limits("sell", 63_700, 200),
      limits("buy", 63_600, 100),
    ];
  } else if (session === "continuous") {
    tickets = [
      limits("sell", 25_100, 100),
      limits("sell", 24_900, 100),
      limits("sell", 24_900, 200),
      limits("buy", 24_800, 200),
      limits("buy", 24_700, 100),
    ];
  }
  const orders = tickets.map((ticket, index) => ({
    ...ticket,
    id: index + 1,
    remaining: ticket.quantity,
  }));
  return {
    orders,
    fills: [],
    next: orders.length + 1,
    resolved: false,
    expired: [],
  };
}

export function orderQueue(
  orders: readonly Order[],
  side: Side,
  price: (o: Order) => number = (o) => o.limit ?? 0,
) {
  return orders
    .filter((o) => o.side === side && o.remaining > 0)
    .sort(
      (a, b) =>
        (side === "buy" ? price(b) - price(a) : price(a) - price(b)) ||
        a.id - b.id,
    );
}

function trade(buy: Order, sell: Order, price: number): Fill {
  const quantity = Math.min(buy.remaining, sell.remaining);
  buy.remaining -= quantity;
  sell.remaining -= quantity;
  return { buy: buy.id, sell: sell.id, price, quantity };
}

export function submitOrder(
  scenario: Scenario,
  book: Book,
  ticket: Ticket,
): { book: Book; id: number } | { error: ErrorCode } {
  const session = phase(scenario);
  if (book.resolved || !availableTypes(session).includes(ticket.type))
    return { error: "unsupported" };
  if (
    !Number.isSafeInteger(ticket.quantity) ||
    ticket.quantity < 100 ||
    ticket.quantity > 500_000 ||
    ticket.quantity % 100
  )
    return { error: "quantity" };
  const { ceiling, floor, last } = quote(scenario);
  if (ticket.type === "LO") {
    const price = ticket.limit;
    if (
      price === undefined ||
      !Number.isSafeInteger(price) ||
      price < floor ||
      price > ceiling ||
      price % tickAt(scenario.market, price)
    )
      return { error: "price" };
  }
  if (ticket.type === "PLO" && last === undefined)
    return { error: "previous-trade" };
  // This lab shows the fixed-price batch with one order per side. It does not
  // guess how the exchange distributes a batch across several orders.
  if (
    session === "plo-call" &&
    book.orders.some((o) => o.side === ticket.side && o.remaining > 0)
  )
    return { error: "plo-scope" };

  const orders = book.orders.map((o) => ({ ...o }));
  const incoming: Order = {
    ...ticket,
    id: book.next,
    remaining: ticket.quantity,
  };
  const fills = [...book.fills];
  if (!needsUncross(session)) {
    const opposite = ticket.side === "buy" ? "sell" : "buy";
    for (const maker of orderQueue(orders, opposite)) {
      const price = session === "plo-continuous" ? last! : maker.limit!;
      if (
        !incoming.remaining ||
        (session === "continuous" &&
          (ticket.side === "buy"
            ? price > ticket.limit!
            : price < ticket.limit!))
      )
        break;
      fills.push(
        ticket.side === "buy"
          ? trade(incoming, maker, price)
          : trade(maker, incoming, price),
      );
    }
  }
  orders.push(incoming);
  return {
    book: { ...book, orders, fills, next: book.next + 1 },
    id: incoming.id,
  };
}

function sum(orders: readonly Order[]) {
  return orders.reduce((total, order) => total + order.remaining, 0);
}

function auctionPrice(scenario: Scenario, orders: readonly Order[]) {
  const { reference, last, floor, ceiling } = quote(scenario);
  const anchor = last ?? reference;
  const lo = orders.filter((o) => o.type === "LO");
  const amounts = (side: Side) => sum(orders.filter((o) => o.side === side));
  const addTick = (price: number) =>
    Math.min(ceiling, price + tickAt(scenario.market, price));
  const subTick = (price: number) =>
    Math.max(floor, price - tickAt(scenario.market, price - 1));
  const onlyAuctionPrice =
    !lo.length && amounts("buy") && amounts("sell")
      ? amounts("buy") > amounts("sell")
        ? addTick(anchor)
        : amounts("buy") < amounts("sell")
          ? subTick(anchor)
          : anchor
      : anchor;
  const prices = (side: Side) =>
    lo.filter((o) => o.side === side).map((o) => o.limit!);
  const bid = prices("buy");
  const ask = prices("sell");
  const derivedBuy = lo.length
    ? Math.max(
        anchor,
        ask.length ? Math.max(...ask) : anchor,
        bid.length ? addTick(Math.max(...bid)) : anchor,
      )
    : onlyAuctionPrice;
  const derivedSell = lo.length
    ? Math.min(
        anchor,
        bid.length ? Math.min(...bid) : anchor,
        ask.length ? subTick(Math.min(...ask)) : anchor,
      )
    : onlyAuctionPrice;
  const effective = (o: Order) =>
    o.limit ?? (o.side === "buy" ? derivedBuy : derivedSell);
  const buys = orderQueue(orders, "buy", effective);
  const sells = orderQueue(orders, "sell", effective);
  const quotedTicks = [];
  for (let price = floor; price <= ceiling; price = addTick(price)) {
    quotedTicks.push(price);
    if (price === ceiling) break;
  }
  const options = (lo.length ? quotedTicks : [onlyAuctionPrice])
    .map((price) => {
      const demand = sum(buys.filter((o) => effective(o) >= price));
      const supply = sum(sells.filter((o) => effective(o) <= price));
      const volume = Math.min(demand, supply);
      const betterBuys = sum(buys.filter((o) => effective(o) > price));
      const betterSells = sum(sells.filter((o) => effective(o) < price));
      return {
        price,
        volume,
        betterFills: volume >= betterBuys && volume >= betterSells,
        allOrdersOnOneSide: volume === sum(buys) || volume === sum(sells),
      };
    })
    .filter((candidate) => candidate.volume > 0 && candidate.betterFills);
  const largest = Math.max(0, ...options.map((entry) => entry.volume));
  const tied = options.filter((entry) => entry.volume === largest);
  const oneSide = tied.filter((entry) => entry.allOrdersOnOneSide);
  const candidates = oneSide.length ? oneSide : tied;
  const nearest = Math.min(
    ...candidates.map((entry) => Math.abs(entry.price - anchor)),
  );
  const finalists = candidates.filter(
    (entry) => Math.abs(entry.price - anchor) === nearest,
  );
  return {
    effective,
    price: finalists[0]?.price,
    ambiguous: finalists.length > 1,
  };
}

export function runAuction(
  scenario: Scenario,
  book: Book,
): { book: Book } | { error: ErrorCode } {
  const session = phase(scenario);
  if (!needsUncross(session) || book.resolved) return { error: "unsupported" };
  const orders = book.orders.map((o) => ({ ...o }));
  const { last } = quote(scenario);
  const auction =
    session === "plo-call"
      ? { effective: () => last!, price: last, ambiguous: false }
      : auctionPrice(scenario, orders);
  if (auction.ambiguous) return { error: "auction-tie" };
  const buys = orderQueue(orders, "buy", auction.effective);
  const sells = orderQueue(orders, "sell", auction.effective);
  const fills = [...book.fills];
  let b = 0,
    s = 0;
  if (auction.price !== undefined) {
    while (
      buys[b] &&
      sells[s] &&
      auction.effective(buys[b]!) >= auction.price &&
      auction.effective(sells[s]!) <= auction.price
    ) {
      const buy = buys[b]!,
        sell = sells[s]!;
      fills.push(trade(buy, sell, auction.price));
      if (!buy.remaining) b++;
      if (!sell.remaining) s++;
    }
  }
  const expired = orders.filter(
    (o) =>
      o.remaining > 0 &&
      (session === "opening" ? o.type === "ATO" : session === "closing"),
  );
  return {
    book: {
      ...book,
      orders: orders.filter((o) => !expired.includes(o)),
      expired,
      fills,
      resolved: true,
      clearingPrice:
        fills.length > book.fills.length ? auction.price : undefined,
    },
  };
}

export function finishPlo(scenario: Scenario, book: Book) {
  if (phase(scenario) !== "plo-continuous" || book.resolved) return book;
  return {
    ...book,
    resolved: true,
    orders: book.orders.filter((o) => !o.remaining),
    expired: [...book.expired, ...book.orders.filter((o) => o.remaining > 0)],
  };
}
