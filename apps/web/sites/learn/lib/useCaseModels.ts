export const sampleOrders = [
  { id: "LH-101", category: "subscription", amount: 1200 },
  { id: "LH-102", category: "service", amount: 1500 },
  { id: "LH-103", category: "subscription", amount: 800 },
  { id: "LH-104", category: "service", amount: 1100 },
  { id: "LH-101", category: "subscription", amount: 1200 },
  { id: "LH-105", category: "subscription", amount: 600 },
  { id: "LH-106", category: "service", amount: 700 },
] as const;

export function auditSales(excludeDuplicates: boolean) {
  const seen = new Set<string>();
  const amounts = { subscription: 0, service: 0 };
  const rows = sampleOrders.map((order) => {
    const duplicate = seen.has(order.id);
    seen.add(order.id);
    const excluded = duplicate && excludeDuplicates;
    if (!excluded) amounts[order.category] += order.amount;
    return { ...order, duplicate, excluded };
  });
  return {
    rows,
    amounts,
    total: amounts.subscription + amounts.service,
    count: rows.filter(({ excluded }) => !excluded).length,
  };
}

export const paymentReserve = 200;
export const paymentBalance = 600;
export const paymentExamples = [250, 400, 401, -20] as const;

export function paymentDecision(amount: number, balance = paymentBalance) {
  if (amount <= 0) return "invalid";
  if (balance - amount < paymentReserve) return "below";
  return "allow";
}

export const paymentCode = [
  "def payment_decision(balance, amount):",
  "    if amount <= 0:",
  '        return "invalid"',
  `    elif balance - amount < ${paymentReserve}:`,
  '        return "below"',
  "    else:",
  '        return "allow"',
  "",
  `for amount in [${paymentExamples.join(", ")}]:`,
  `    print(amount, payment_decision(${paymentBalance}, amount))`,
  "",
].join("\n");

export function reserveValue(
  initial: number,
  contribution: number,
  years: number,
  annualPercent: number,
) {
  let balance = initial;
  for (let year = 0; year < years; year++) {
    balance = balance * (1 + annualPercent / 100) + contribution;
  }
  return balance;
}

export function marketTax(tax: number, supplySlope: number) {
  const quantityBefore = 80 / (1 + supplySlope);
  const quantity = (80 - tax) / (1 + supplySlope);
  const priceBefore = 100 - quantityBefore;
  const buyerPrice = 100 - quantity;
  const sellerPrice = 20 + supplySlope * quantity;
  return {
    quantity,
    quantityBefore,
    priceBefore,
    buyerPrice,
    sellerPrice,
    buyerBurden: buyerPrice - priceBefore,
    sellerBurden: priceBefore - sellerPrice,
  };
}

const transactions = [
  [0.95, true],
  [0.88, true],
  [0.82, false],
  [0.73, true],
  [0.66, false],
  [0.6, false],
  [0.52, true],
  [0.44, false],
  [0.36, true],
  [0.3, false],
  [0.23, false],
  [0.12, false],
] as const;

export function classifyAlerts(threshold: number) {
  let truePositive = 0;
  let falsePositive = 0;
  let falseNegative = 0;
  let trueNegative = 0;
  for (const [score, issue] of transactions) {
    if (score >= threshold) {
      if (issue) truePositive++;
      else falsePositive++;
    } else if (issue) falseNegative++;
    else trueNegative++;
  }
  return {
    truePositive,
    falsePositive,
    falseNegative,
    trueNegative,
    reviewed: truePositive + falsePositive,
  };
}
