import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";

export type Lesson = readonly [
  key: string,
  title: Bilingual,
  explanation: Bilingual,
  example: Bilingual,
  check: Bilingual,
  choices: readonly [Bilingual, Bilingual, Bilingual],
];
export type Section = {
  key: string;
  title: Bilingual;
  lessons: Lesson[];
};
