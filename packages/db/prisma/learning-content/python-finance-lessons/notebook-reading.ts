import { companionLink, introCompanion } from "../coding-companions";
import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";
import { output, py } from "./shared";

type Pair = ReturnType<typeof p>;

export type NotebookExample = {
  description: Pair;
  code: string;
  result: string;
};
export type NotebookReading = {
  title: Pair;
  foundation: Pair;
  source: string;
  sourceTask: Pair;
  worked: NotebookExample;
  illustration?: Pair;
  prompt: Pair;
  starterCode?: string;
  answer: NotebookExample;
};

export const readingNotebook = (key: string) =>
  introCompanion("reading-" + key);

export function notebookReadingBody(
  topic: NotebookReading,
  key: string,
  lang: 0 | 1,
) {
  const {
    foundation,
    source,
    sourceTask,
    worked,
    illustration,
    prompt,
    answer,
  } = topic;
  const sourceName = source.includes("py4e.com")
    ? "Python for Everybody"
    : source.includes("tkdocs.com")
      ? "TkDocs"
      : "Python 3.12";
  const render = (e: NotebookExample, locale: 0 | 1) =>
    [e.description[locale], py(e.code).trim(), output(e.result).trim()].join(
      "\n\n",
    );
  const notebook = readingNotebook(key);
  return [
    lang ? "## Khái niệm và quy tắc" : "## Concepts and rules",
    foundation[lang],
    `[${sourceName}](${source}): ${sourceTask[lang]}`,
    lang ? "## Ví dụ có lời giải" : "## Worked example",
    render(worked, lang),
    illustration?.[lang],
    independentPractice(
      [
        p(
          prompt[0] + "\n\n" + companionLink(notebook, 0),
          prompt[1] + "\n\n" + companionLink(notebook, 1),
        ),
        p(
          render(answer, 0) + "\n\n" + companionLink(notebook, 0, true),
          render(answer, 1) + "\n\n" + companionLink(notebook, 1, true),
        ),
      ],
      lang,
    ),
  ]
    .filter(Boolean)
    .join("\n\n");
}
