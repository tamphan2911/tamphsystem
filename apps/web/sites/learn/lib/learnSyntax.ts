import { refractor } from "refractor/core";
import python from "refractor/python";
import r from "refractor/r";

refractor.register(python);
refractor.register(r);

export type HighlightedCode = ReturnType<typeof refractor.highlight>;

export function highlightLearnCode(
  source: string,
  language: "python" | "py" | "r",
) {
  return source.length > 50_000 ? null : refractor.highlight(source, language);
}
