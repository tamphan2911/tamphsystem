import { readingLink, type ReadingFile } from "../reading-guides";
import type { LocalText } from "../microeconomics/types";
import { macroWorkshopCaseHeading } from "./workshop-foundations";

const mit = "https://ocw.mit.edu/courses/";
const oldLecture =
  mit +
  "14-02-principles-of-macroeconomics-spring-2023/resources/1402-sp23-lecture-5-v2_mp4/";
const fixedBalances =
  mit +
  "15-012-applied-macro-and-international-economics-spring-2011/34a6d1f233ff0174f9796a0c17f08390_MIT15_012S11_lec03.pdf#page=11";
const boe =
  "https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy";
const placements: Readonly<
  Partial<Record<string, readonly [ReadingFile, LocalText]>>
> = {
  "overview-aggregate-curves": [
    "macro-ad-as",
    [
      "Use §§11.2–11.4 to trace what moves on each axis after a supply or demand shift.",
      "Dùng §§11.2–11.4 để xem mức giá và sản lượng thay đổi thế nào khi tổng cầu hoặc tổng cung dịch chuyển.",
    ],
  ],
  "measurement-gdp": [
    "macro-output",
    [
      "Compare the expenditure calculation with the conversion from nominal to real GDP.",
      "Đối chiếu cách tính GDP theo chi tiêu với cách chuyển từ GDP danh nghĩa sang GDP thực.",
    ],
  ],
  "measurement-prices": [
    "macro-prices",
    [
      "Find the fixed-basket example; calculate inflation using two consecutive indices.",
      "Tìm ví dụ giỏ hàng cố định, rồi tính lạm phát từ chỉ số giá hai kỳ liền nhau.",
    ],
  ],
  "measurement-jobs": [
    "macro-jobs",
    [
      "Read the labor-force definition and check the denominator before interpreting the unemployment rate.",
      "Đọc định nghĩa lực lượng lao động và kiểm tra mẫu số trước khi diễn giải tỷ lệ thất nghiệp.",
    ],
  ],
  "expenditure-inventories": [
    "macro-expenditure",
    [
      "In Appendix B, find the point where planned spending equals output and trace inventory changes on either side.",
      "Trong Phụ lục B, tìm điểm chi tiêu dự kiến bằng sản lượng rồi xem tồn kho đổi thế nào ở mỗi phía.",
    ],
  ],
  "fiscal-stabilizers": [
    "macro-fiscal",
    [
      "Read §17.5 to distinguish automatic changes in receipts and transfers from new policy decisions.",
      "Đọc §17.5 để phân biệt thu thuế và trợ cấp tự thay đổi theo chu kỳ với quyết định chính sách mới.",
    ],
  ],
  "money-definitions": [
    "macro-money",
    [
      "Compare money's functions with the different categories used to measure it.",
      "Phân biệt các chức năng của tiền với các nhóm tài sản dùng để đo lượng tiền.",
    ],
  ],
  "money-banks": [
    "macro-banks",
    [
      "Follow the asset and liability entries; the separate policy case explains why the reserve multiplier is not mechanical.",
      "Theo dõi các bút toán tài sản và nợ phải trả. Bài tình huống riêng giải thích vì sao dự trữ không tự động nhân thành khoản vay.",
    ],
  ],
  "money-transmission": [
    "macro-monetary",
    [
      "Follow the sequence from a policy instrument to borrowing costs and then to spending.",
      "Theo dõi từng bước từ công cụ điều hành đến chi phí vay và sau đó đến chi tiêu.",
    ],
  ],
  "inflation-expectations": [
    "macro-phillips",
    [
      "Read the short-run Phillips curve comparison, then identify what changes when expectations or supply conditions shift.",
      "Đọc phần so sánh trên đường Phillips ngắn hạn, rồi xác định điều gì thay đổi khi kỳ vọng hoặc điều kiện cung đổi.",
    ],
  ],
  "open-exchange-rates": [
    "macro-rates",
    [
      "Check the currency units on either side of the exchange-rate quote before converting an invoice.",
      "Kiểm tra đơn vị tiền tệ ở hai phía của cách yết tỷ giá trước khi quy đổi hóa đơn.",
    ],
  ],
  "open-trade": [
    "macro-trade",
    [
      "Compare opportunity costs, not total output, to identify comparative advantage.",
      "So sánh chi phí cơ hội, không so tổng sản lượng, để xác định lợi thế so sánh.",
    ],
  ],
  "open-balance-of-payments": [
    "macro-saving",
    [
      "Read §10.4 for the link between national saving, investment and external financing.",
      "Đọc §10.4 về mối liên hệ giữa tiết kiệm quốc gia, đầu tư và nguồn vốn từ nước ngoài.",
    ],
  ],
};

export function auditedMacroAssignment(
  section: string,
  key: string,
  lang: 0 | 1,
) {
  const placement = placements[section + "-" + key];
  const lead = lang ? "Đọc thêm (tiếng Anh)" : "Further reading";
  if (placement) {
    const [file, focus] = placement;
    return lead + ": " + readingLink(file, lang) + " " + focus[lang];
  }
  if (section === "islm" && key === "joint") {
    return (
      lead +
      ": MIT OpenCourseWare, 15.012, Lecture 3, slide 11. [Source](" +
      fixedBalances +
      "). " +
      (lang
        ? "Đối chiếu giao điểm của IS với LM dốc lên khi cung tiền thực cố định."
        : "Compare the joint equilibrium with an upward-sloping LM under fixed real balances.")
    );
  }
  if (section === "islm" && key === "quarterly-policy-case-v1") {
    return (
      lead +
      ": MIT OpenCourseWare, 14.02, Lecture 5, around 37:15. [Source](" +
      oldLecture +
      "). " +
      (lang
        ? "Đối chiếu trường hợp ngân hàng trung ương giữ lãi suất với trường hợp giữ cung tiền thực trong bài."
        : "Compare the policy-rate case with the fixed-real-balances case in this workshop.")
    );
  }
  if (section === "money" && key === "quarterly-policy-case-v1") {
    return (
      lead +
      ": Bank of England, Money creation in the modern economy, pp. 14–17. [Source](" +
      boe +
      "). " +
      (lang
        ? "Đối chiếu việc tạo tiền gửi khi cho vay với các giới hạn về thanh khoản và nguồn vốn."
        : "Compare deposit creation at lending with the funding and liquidity constraints on the bank.")
    );
  }
  return "";
}

const stocks = new Set(
  Object.values(placements).flatMap((value) => (value ? [value[0]] : [])),
);

export function auditedMacroBody(
  body: string,
  section: string,
  key: string,
  lang: 0 | 1,
  placement: "stored" | "learner" = "stored",
) {
  const lead = lang ? "Đọc thêm" : "Further reading";
  const watch = lang
    ? "Xem hoặc đọc bản chép lời"
    : "Watch or read the transcript";
  const broad =
    lead +
    ": [OpenStax, Principles of Macroeconomics 3e](https://openstax.org/details/books/principles-macroeconomics-3e).";
  const legacy = new Set(
    [...stocks].map((file) => lead + ": " + readingLink(file, lang)),
  );
  const original = auditedMacroAssignment(section, key, lang);
  const id = section + "-" + key;
  const from = firstUseReadings.get(id);
  const assignment =
    placement === "stored"
      ? original
      : from
        ? auditedMacroAssignment(from[0], from[1], lang)
        : displacedReadings.has(id)
          ? ""
          : original;
  const retained = body
    .split(/\r?\n[\t ]*\r?\n/)
    .filter((line) => {
      const trimmed = line.trim();
      return !(
        trimmed === broad ||
        trimmed === original ||
        trimmed === assignment ||
        legacy.has(trimmed) ||
        (section === "islm" &&
          trimmed.startsWith(watch + ": [MIT OpenCourseWare,") &&
          trimmed.endsWith("(" + oldLecture + ")."))
      );
    })
    .join("\n\n")
    .trim();
  if (placement === "learner" && assignment) {
    const firstCase = macroWorkshopCaseHeading[lang].exec(retained);
    if (firstCase)
      return [
        retained.slice(0, firstCase.index).trimEnd(),
        assignment,
        retained.slice(firstCase.index),
      ]
        .filter(Boolean)
        .join("\n\n");
  }
  return [retained, assignment].filter(Boolean).join("\n\n");
}

// Keep the original stored placements for the earlier fingerprinted rollout.
const firstUseReadings: ReadonlyMap<
  string,
  readonly [section: string, key: string]
> = new Map([
  ["overview-diagnose-quarter", ["overview", "aggregate-curves"]],
  ["measurement-basket-audit", ["measurement", "prices"]],
  ["expenditure-inventory-forecast", ["expenditure", "inventories"]],
  ["fiscal-budget-brief", ["fiscal", "stabilizers"]],
  ["money-bank-ledger", ["money", "banks"]],
  ["islm-policy-coordination", ["islm", "joint"]],
  ["inflation-guided-calculation-a", ["inflation", "expectations"]],
  ["open-contract-exposure", ["open", "exchange-rates"]],
]);
const displacedReadings = new Set(
  [...firstUseReadings.values()].map(([section, key]) => section + "-" + key),
);
