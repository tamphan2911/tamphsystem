import type { Calculation, Case } from "./microeconomics/calculations";
import type { LocalText } from "./microeconomics/types";

export type SolutionStyle = "worked" | "legacy";

const units = {
  goods: ["units", "đơn vị hàng hóa"],
  output: ["units of output", "đơn vị sản lượng"],
  money: ["monetary units", "đơn vị tiền"],
  price: ["monetary units per unit", "đơn vị tiền trên mỗi đơn vị hàng"],
  thousand: ["thousand VND", "nghìn đồng"],
  billion: ["billion VND", "tỷ đồng"],
  percent: ["%", "%"],
  labor: ["labor units", "đơn vị lao động"],
  hours: ["hours", "giờ"],
  baskets: ["baskets of vegetables", "giỏ rau"],
} satisfies Record<string, LocalText>;

const resultUnits: Record<string, readonly [LocalText, LocalText, LocalText]> =
  {
    opportunity: [units.thousand, units.thousand, units.thousand],
    frontier: [
      units.baskets,
      units.baskets,
      [
        "baskets of vegetables per additional bag of rice",
        "giỏ rau trên mỗi bao gạo tăng thêm",
      ],
    ],
    "market-tax": [units.goods, units.price, units.money],
    elasticity: [units.money, units.money, ["", ""]],
    "price-controls": [units.price, units.goods, units.goods],
    "budget-choice": [
      ["units of X", "đơn vị hàng X"],
      ["units of Y", "đơn vị hàng Y"],
      ["utility units", "đơn vị thỏa dụng"],
    ],
    "corner-choice": [units.goods, units.goods, units.goods],
    productivity: [
      units.output,
      ["units of output per worker", "đơn vị sản lượng trên mỗi lao động"],
      units.money,
    ],
    "input-mix": [["", ""], units.labor, units.money],
    "cost-table": [units.money, units.output, units.money],
    "firm-choice": [
      [
        "monetary units per unit of output",
        "đơn vị tiền trên mỗi đơn vị sản lượng",
      ],
      units.output,
      units.money,
    ],
    "business-objectives": [units.output, units.output, units.money],
    "monopoly-policy": [units.goods, units.money, units.money],
    "segment-pricing": [units.goods, units.price, units.money],
    duopoly: [units.goods, units.price, units.money],
    "labor-adjustment": [
      units.hours,
      units.hours,
      ["monetary units per hour", "đơn vị tiền mỗi giờ"],
    ],
    "capital-land": [
      ["monetary units per unit of land", "đơn vị tiền trên mỗi đơn vị đất"],
      [
        "monetary units per unit of land per year",
        "đơn vị tiền trên mỗi đơn vị đất mỗi năm",
      ],
      units.money,
    ],
    "output-gap": [units.billion, units.percent, units.billion],
    "ad-as-equilibrium": [
      units.output,
      ["index points", "điểm chỉ số"],
      units.output,
    ],
    "national-accounts": [units.billion, units.billion, units.billion],
    "prices-and-jobs": [units.percent, units.money, units.percent],
    cross: [units.money, units.output, units.output],
    thrift: [units.output, units.output, units.money],
    "fiscal-gap": [units.billion, units.billion, units.billion],
    "open-budget": [units.money, units.money, units.money],
    "bank-balance": [units.money, units.money, units.money],
    "money-demand": [
      units.percent,
      ["units of real balances", "đơn vị số dư thực"],
      units.percent,
    ],
    "solve-islm": [units.percent, units.output, units.output],
    "policy-mix": [units.percent, units.output, units.output],
    "phillips-gap": [
      ["percentage points", "điểm phần trăm"],
      units.percent,
      units.percent,
    ],
    "labor-flows": [["people", "người"], units.percent, units.percent],
    "exchange-rate": [units.thousand, units.thousand, units.thousand],
    "external-balance": [units.money, units.money, units.money],
  };

const number = (value: number, lang: 0 | 1) =>
  new Intl.NumberFormat(lang ? "vi-VN" : "en", {
    maximumFractionDigits: 2,
    useGrouping: false,
  }).format(value);

export function workedSteps(
  model: Calculation,
  example: Case,
  lang: 0 | 1,
  style: SolutionStyle,
  legacyReview = false,
  legacyNumber = number,
) {
  return example.steps
    .map((step, i) => {
      if (style === "legacy") {
        const value = legacyNumber(step.answer, lang);
        return legacyReview
          ? `${i + 1}. ${step.work[lang]} **${value}.**`
          : `${i + 1}. **${step.ask[lang]}** ${step.work[lang]} **${lang ? "Kết quả" : "Result"}: ${value}.**`;
      }
      const value = number(step.answer, lang);
      const unit = resultUnits[model.key]?.[i]?.[lang];
      const result = unit ? `${value}${unit === "%" ? "" : " "}${unit}` : value;
      const work =
        step.explanation?.[lang] ??
        step.work[lang].replace(
          lang ? /^Tính theo / : /^Use /,
          lang ? "**Phép tính:** " : "**Calculation:** ",
        );
      return [
        `### ${i + 1}. ${step.ask[lang]}`,
        work,
        `**${lang ? "Kết quả" : "Result"}: ${result}.**`,
      ].join("\n\n");
    })
    .join(style === "legacy" && legacyReview ? "\n" : "\n\n");
}
