import { note } from "../economics-sessions";
import { independentPractice } from "../reading-structure";
import { decisionTopic, moduleBuilder, p } from "./module-kit";
import type { Text } from "./types";

export { p, decisionTopic as topic };
export const dataModule = moduleBuilder("basic-data");

export function worksheet(
  key: string,
  title: Text,
  task: Text,
  solution: Text,
  question: Text,
  correct: Text,
  alternatives: readonly [Text, Text],
) {
  return note(
    key,
    title,
    p(
      independentPractice([task, solution], 0),
      independentPractice([task, solution], 1),
    ),
    question,
    [alternatives[0], correct, alternatives[1]],
    { workshop: true, minutes: 18, correct: 1 },
  );
}

export function source(section: string, focus: Text) {
  return [
    "OpenStax, Introductory Statistics 2e",
    "https://openstax.org/books/introductory-statistics-2e/pages/" + section,
    focus,
  ] as const;
}
