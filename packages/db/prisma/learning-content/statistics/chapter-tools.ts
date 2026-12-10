import { independentPractice, readingSection } from "../reading-structure";
import { p, type Concept } from "../textbook-path/model";
import { bookPassage } from "./model";

type Text = ReturnType<typeof p>;

export function concept(
  key: string,
  title: Text,
  page: number,
  section: string,
  focus: Text,
  ...theory: Concept["theory"]
): Concept {
  return {
    key,
    title,
    passage: bookPassage(page, section),
    focus,
    theory,
    after: "introduction",
  };
}

export function workshopContent(
  evidence: Text,
  task: Text,
  solution: Text,
): Text {
  const render = (lang: 0 | 1) =>
    [
      readingSection(
        p("Inputs and assumptions", "Dữ liệu và giả định"),
        evidence[lang],
        lang,
      ),
      independentPractice([task, solution], lang),
    ].join("\n\n");
  return p(render(0), render(1));
}
