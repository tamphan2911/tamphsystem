export type Bank = {
  reserves: number;
  loans: number;
  securities: number;
  deposits: number;
  funding: number;
};
export type BankingEvent =
  | {
      kind: "originate" | "central-bank-loan" | "writedown" | "repay";
      bank: "A" | "B";
      amount: number;
    }
  | { kind: "transfer"; bank: "A" | "B"; amount: number };

export const totalAssets = (bank: Bank) =>
  bank.reserves + bank.loans + bank.securities;
export const equity = (bank: Bank) =>
  totalAssets(bank) - bank.deposits - bank.funding;
export const openingBanks: Record<"A" | "B", Bank> = {
  A: { reserves: 20, loans: 70, securities: 10, deposits: 88, funding: 0 },
  B: { reserves: 30, loans: 50, securities: 20, deposits: 90, funding: 0 },
};

export function applyBankingEvent(
  previous: Record<"A" | "B", Bank>,
  { kind, bank, amount }: BankingEvent,
) {
  const next = { A: { ...previous.A }, B: { ...previous.B } };
  const own = next[bank];
  const other = next[bank === "A" ? "B" : "A"];
  switch (kind) {
    case "originate":
      own.loans += amount;
      own.deposits += amount;
      break;
    case "transfer":
      own.deposits -= amount;
      own.reserves -= amount;
      other.deposits += amount;
      other.reserves += amount;
      break;
    case "central-bank-loan":
      own.reserves += amount;
      own.funding += amount;
      break;
    case "writedown":
      own.loans -= amount;
      break;
    case "repay":
      own.loans -= amount;
      own.deposits -= amount;
      break;
  }
  if (Object.values(next).some((b) => Object.values(b).some((n) => n < 0)))
    throw new Error("Event requires more funds or a larger asset balance");
  return next;
}
