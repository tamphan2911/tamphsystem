export type Text = readonly [string, string];
type Companion = { course: string; stem: string; base: string };

export const companionRoot = "/course-materials/practice";
export const introCompanion = (key: string): Companion => ({
  course: "introduction-to-python-in-finance",
  stem: `ledger-${key}`,
  base: "ipynb",
});
export const financeCompanion = (section: string, key: string): Companion => ({
  course: "financial-software-python",
  stem: `${section}-${key}`,
  base: "ipynb",
});
export const mlCompanion = (key: string): Companion => ({
  course: "machine-learning",
  stem: `credit-${key}`,
  base: "ipynb",
});
export const rCompanion = (key: string): Companion => ({
  course: "r-finance",
  stem: `submission-${key}`,
  base: "r",
});

export function companionPath(plan: Companion, lang: 0 | 1, solution = false) {
  return `${companionRoot}/${plan.course}/${plan.stem}${solution ? "-solution" : ""}-${lang ? "vi" : "en"}.${plan.base}`;
}

export function companionLink(plan: Companion, lang: 0 | 1, solution = false) {
  const label =
    plan.base === "r"
      ? solution
        ? ["Download the R solution", "Tải tệp R kèm lời giải"]
        : ["Download the R starter", "Tải tệp R để thực hành"]
      : solution
        ? ["Download the solution notebook", "Tải notebook lời giải"]
        : ["Download the practice notebook", "Tải notebook thực hành"];
  return `[${label[lang]}](${companionPath(plan, lang, solution)})`;
}

export function addCodingCompanion(
  body: string,
  plan: Companion,
  lang: 0 | 1,
  explanation: Text,
) {
  return [
    body,
    plan.base === "r"
      ? lang
        ? `${companionLink(plan, lang)} để làm thử trong RStudio. Viết hàm trong tệp, chạy ví dụ mẫu rồi chuyển phần thân hàm vào trình chấm trên Learn.`
        : `${companionLink(plan, lang)} to work in RStudio. Implement the function, run the sample, then transfer the function body into the Learn editor.`
      : lang
        ? `${companionLink(plan, lang)} để mở trong Jupyter Notebook. Chạy các ô theo thứ tự. Khi hàm cho đúng kết quả mẫu, chuyển phần thân hàm vào trình chấm trên Learn.`
        : `${companionLink(plan, lang)} and open it in Jupyter Notebook. Run the cells in order. Once the function produces the expected sample result, transfer the function body into the Learn editor.`,
    "::reading-answer",
    explanation[lang],
    companionLink(plan, lang, true),
    "::end-reading-answer",
  ].join("\n\n");
}
