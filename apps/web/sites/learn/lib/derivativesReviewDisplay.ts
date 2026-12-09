import type { PublicQuestion } from "./exerciseRules";

export const derivativesReviewSession =
  "financial-software-r-r-derivatives-section-review-v1";

const frames = {
  en: {
    start: "Long call profit at expiry. Synthetic data.",
    labels: ["Spot at expiry", "Strike", "Premium"],
    order: "Input order: Spot at expiry / strike / premium",
    units:
      "All amounts are per underlying unit. Ignore financing and other fees.",
    use: "Use",
    symbols:
      "where the variables are, respectively, the profit at expiry, the spot price at expiry, the strike, and the premium paid.",
  },
  vi: {
    start: "Lợi nhuận quyền mua bên mua lúc đáo hạn. Dữ liệu mô phỏng.",
    labels: ["Giá lúc đáo hạn", "Giá thực hiện", "Phí quyền"],
    order: "Thứ tự đầu vào: Giá tài sản khi đáo hạn / giá thực hiện / phí quyền chọn",
    units:
      "Các số tiền tính trên mỗi đơn vị tài sản cơ sở, chưa tính chi phí tài trợ và các phí khác.",
    use: "Dùng",
    symbols:
      "trong đó các biến lần lượt là lợi nhuận khi đáo hạn, giá tài sản khi đáo hạn, giá thực hiện và phí đã trả.",
  },
} as const;

const formula = String.raw`$$\pi_T=\max(S_T-K,\,0)-p$$`;
const amount = /^[+-]?\d+(?:[.,]\d+)?$/;

function tuple(option: string, labels: readonly string[]) {
  const fields = option.split(";").map((field) => field.trim());
  if (fields.length !== labels.length) return null;
  const values = fields.map((field, i) =>
    field.startsWith(`${labels[i]} = `)
      ? field.slice(labels[i]!.length + 3).trim()
      : "",
  );
  return values.every((value) => amount.test(value))
    ? values.join(" / ")
    : null;
}

// Presentation only: the stored prompt, question IDs, options and scoring rules
// remain frozen, including for an attempt that has already started.
export function derivativesReviewDisplay(
  question: PublicQuestion,
): PublicQuestion {
  if (question.prompt.includes("$$")) return question;
  const copy = Object.values(frames).find(({ start }) =>
    question.prompt.startsWith(start),
  );
  if (!copy) return question;

  let options = question.options;
  switch (question.kind) {
    case "MULTIPLE_CHOICE": {
      const tuples = options.map((option) => tuple(option, copy.labels));
      if (
        !tuples.length ||
        tuples.some((option) => option === null) ||
        new Set(tuples).size !== new Set(options).size
      )
        return question;
      options = tuples as string[];
      break;
    }
    case "MATCHING":
      if (
        !question.left.length ||
        question.left.some((option) => !tuple(option, copy.labels))
      )
        return question;
      break;
    case "SHORT_ANSWER":
      if (
        !/(?:Initial inputs|Số liệu ban đầu):/.test(question.prompt) ||
        !/(?:Revised inputs|Sau thay đổi):/.test(question.prompt)
      )
        return question;
      break;
    default:
      return question;
  }
  return {
    ...question,
    prompt: [
      question.prompt,
      `**${copy.order}.** ${copy.units}`,
      `${copy.use} ${formula}, ${copy.symbols}`,
    ].join("\n\n"),
    options,
  };
}
