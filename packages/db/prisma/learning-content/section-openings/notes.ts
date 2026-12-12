import { p, type Opening } from "./model";

export const core =
  "https://books.core-econ.org/the-economy/macroeconomics/0-3-contents.html";

export function note(
  title: Opening["title"],
  objective: Opening["objective"],
  first: Opening["theory"][number],
  second: Opening["theory"][number],
  comparison: Opening["comparison"],
  example: Opening["example"],
  practice: Opening["practice"],
  next: Opening["next"],
  extras: Pick<Opening, "lab" | "reference" | "readings" | "readingFocus"> = {},
): Opening {
  return {
    title,
    objective,
    theory: [first, second],
    comparison,
    example,
    practice,
    next,
    ...extras,
  };
}

export function source(name: string, url: string) {
  return { reference: { name, url } };
}

export const term = p;

export function conceptOpening(
  title: Opening["title"],
  objective: Opening["objective"],
  concepts: readonly (readonly [
    term: Opening["title"],
    theory: Opening["title"],
    comparison: Opening["title"],
  ])[],
  example: Opening["example"],
  practice: Opening["practice"],
  next: Opening["next"],
  extras: Pick<Opening, "reference" | "readings" | "readingFocus">,
): Opening {
  return {
    title,
    objective,
    theory: concepts.map(([name, theory]) => [name, theory]),
    comparison: concepts.map(([name, , comparison]) => [name, comparison]),
    example,
    practice,
    next,
    ...extras,
  };
}
