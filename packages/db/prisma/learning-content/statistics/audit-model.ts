import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";

type Pair = ReturnType<typeof p>;
export type StatisticsAuditCase = readonly [Pair, Pair, Pair, Pair?];

export function c(en: string, vi: string, taskEn: string, taskVi: string, answerEn: string, answerVi: string, visual?: Pair): StatisticsAuditCase {
  return [p(en, vi), p(taskEn, taskVi), p(answerEn, answerVi), visual];
}

export function renderStatisticsCheck([caseText, task, answer, visual]: StatisticsAuditCase, lang: 0 | 1) {
  return [
    lang ? "## Ví dụ và cách kiểm tra kết quả" : "## Worked example and interpretation",
    caseText[lang], visual?.[lang], independentPractice([task, answer], lang),
  ].filter(Boolean).join("\n\n");
}
