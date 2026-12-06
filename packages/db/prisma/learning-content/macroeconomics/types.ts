import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import type { MacroChapterKey } from "./calculations";

export type Theory = readonly [
  key: string,
  title: Bilingual,
  explanation: Bilingual,
  example: Bilingual,
  check: Bilingual,
  correct: Bilingual,
  wrong1: Bilingual,
  wrong2: Bilingual,
];

export type MacroChapter = {
  key: MacroChapterKey;
  title: Bilingual;
  chapters: Theory[];
};
