import { readExerciseChart, type ExerciseChart } from "./exerciseChart";

export type CodeLanguage = "python" | "r";

export type PromptPart =
  | { kind: "text"; text: string }
  | { kind: "chart"; chart: ExerciseChart }
  | { kind: "code"; text: string; language: CodeLanguage };

const fence =
  /^ {0,3}```(python|py|r|learn-chart)[ \t]*\n([\s\S]*?)^ {0,3}```[ \t]*(?=\n|$)/gim;
const python =
  /^(?:[ \t]*(?:print\(|(?:from|import)[ \t]+\w|(?:def|class|if|elif|for|while)\b[^\n]*:[ \t]*$))/m;
const r = /^[ \t]*(?:[\w.]+[ \t]*<-|library\()/m;
const codeLine =
  /^(?:[ \t]+\S|#|[\w., \t]+(?:[+*/%-]?=(?!=)|<-)|[\w.]+\(|(?:from|import|def|class|if|elif|else|for|while|try|except|with)\b|[)}\]])/;

function legacyParts(source: string): PromptPart[] {
  const paragraphs = source
    .replace(/(^[A-Z]:)[ \t]*\n(?=\S)/gm, "$1\n\n")
    .split(/(\n[ \t]*\n)/);
  const parts: PromptPart[] = [];
  let prose = "";
  let candidate = "";
  let separator = "";

  function flushCode() {
    const language = r.test(candidate)
      ? "r"
      : python.test(candidate)
        ? "python"
        : null;
    if (language) {
      if (prose.trim()) parts.push({ kind: "text", text: prose.trim() });
      parts.push({ kind: "code", language, text: candidate });
      prose = "";
    } else {
      prose += candidate;
    }
    candidate = "";
  }

  for (const paragraph of paragraphs) {
    if (!paragraph.trim()) {
      separator += paragraph;
    } else if (
      paragraph.split("\n").every((line) => !line.trim() || codeLine.test(line))
    ) {
      if (!candidate) prose += separator;
      candidate += (candidate ? separator : "") + paragraph;
      separator = "";
    } else {
      flushCode();
      prose += separator + paragraph;
      separator = "";
    }
  }
  flushCode();
  if (prose.trim()) parts.push({ kind: "text", text: prose.trim() });
  return parts;
}

export function splitExercisePrompt(prompt: string): PromptPart[] {
  const source = prompt.replace(/\r\n?/g, "\n");
  const parts: PromptPart[] = [];
  let offset = 0;
  for (const match of source.matchAll(fence)) {
    parts.push(...legacyParts(source.slice(offset, match.index)));
    const language = match[1]!.toLowerCase();
    if (language === "learn-chart") {
      const chart = readExerciseChart(match[2]!);
      if (chart) parts.push({ kind: "chart", chart });
    } else {
      parts.push({
        kind: "code",
        language: language === "r" ? "r" : "python",
        text: match[2]!,
      });
    }
    offset = match.index + match[0].length;
  }
  return parts.concat(legacyParts(source.slice(offset)));
}
