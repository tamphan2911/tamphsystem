import { refractor } from "refractor/core";
import python from "refractor/python";
import r from "refractor/r";
import sql from "refractor/sql";

refractor.register(python);
refractor.register(r);
refractor.register(sql);

export type HighlightedCode = ReturnType<typeof refractor.highlight>;
export type LearnCodeLanguage = "python" | "py" | "r" | "sql";

export function highlightLearnCode(
  source: string,
  language: LearnCodeLanguage,
) {
  return source.length > 50_000 ? null : refractor.highlight(source, language);
}
