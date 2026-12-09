type Text = readonly [en: string, vi: string];
type Answers = readonly [
  correct: string,
  distractor: string,
  distractor: string,
];

export type EvidenceCase = {
  context: Text;
  code: string;
  ask: Text;
  choices: Answers;
  verification: { kind: "trace" } | { kind: "witness"; reference: string };
};
type Factory = (n: number) => EvidenceCase;
export type SectionEvidence = readonly [
  Factory,
  Factory,
  Factory,
  Factory,
  Factory,
  Factory,
];

export function trace(
  en: string,
  vi: string,
  code: string,
  choices: Answers,
): EvidenceCase {
  return {
    context: [en, vi],
    code,
    choices,
    ask: ["What does this Python program print?", "Chương trình Python in gì?"],
    verification: { kind: "trace" },
  };
}

export function witness(
  en: string,
  vi: string,
  code: string,
  choices: Answers,
  reference: string,
): EvidenceCase {
  return {
    context: [en, vi],
    code,
    choices,
    ask: [
      "Which argument to `solve(data)` makes this implementation disagree with the stated rule?",
      "Đối số nào truyền vào `solve(data)` làm hàm này cho kết quả khác quy tắc đã nêu?",
    ],
    verification: { kind: "witness", reference },
  };
}
