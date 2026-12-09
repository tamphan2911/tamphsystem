import type { Text } from "./types";

export type EvidenceCase = {
  context: Text;
  ask: Text;
  code?: string;
  answers: readonly [correct: Text, distractor: Text, distractor: Text];
};

export type EvidenceFactory = (variant: number) => EvidenceCase;
export type EvidenceTopics = Record<
  string,
  readonly [
    EvidenceFactory,
    EvidenceFactory,
    EvidenceFactory,
    EvidenceFactory,
    EvidenceFactory,
    EvidenceFactory,
  ]
>;

export const shared = (value: string | number): Text => [
  String(value),
  String(value),
];
export const exactly = (note?: Text) =>
  [
    "What does this code print?" + (note ? " " + note[0] : ""),
    "Đoạn mã in gì?" + (note ? " " + note[1] : ""),
  ] as const;
