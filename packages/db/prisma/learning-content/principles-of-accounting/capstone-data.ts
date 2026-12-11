import { accountingId } from "./textbook";

export const accountingCapstoneId = `${accountingId}-capstone`;
export const accountingClosePacket = {
  opening: {
    cash: 42,
    receivables: 24,
    inventory: 30,
    equipment: 80,
    accumulatedDepreciation: 12,
    tradePayables: 20,
    debt: 44,
    capital: 100,
  },
  ledger: {
    sales: 86,
    collected: 65,
    purchased: 47,
    suppliersPaid: 41,
    issuedCost: 43,
    wagesPaid: 16,
    machinePurchase: 25,
    principalRepaid: 12,
    loanReceived: 20,
    drawings: 4,
  },
  bank: {
    balance: 32,
    depositInTransit: 9,
    paymentInTransit: 6,
    transfer: 7,
    fee: 1,
  },
  adjustment: { wages: 3, depreciation: 2, currentPrincipal: 14 },
} as const;
