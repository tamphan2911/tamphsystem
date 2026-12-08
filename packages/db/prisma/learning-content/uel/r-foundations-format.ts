import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { independentPractice } from "../reading-structure";
import { bilingual } from "../economics-sessions";

export function rExample(code: string, output?: string) {
  const script = `\`\`\`r\n${code}\n\`\`\``;
  return output === undefined
    ? script
    : `${script}\n\n\`\`\`console\n${output}\n\`\`\``;
}

export function foundationReading(
  minutes: number,
  body: Bilingual,
  task: Bilingual,
  transfer: Bilingual,
  solution: Bilingual,
  check: {
    prompt: Bilingual;
    options: readonly Bilingual[];
    correct: number;
    explanation: Bilingual;
  },
  further?: Bilingual,
) {
  const practice = bilingual((lang) =>
    [
      task[lang].trim(),
      lang ? "### Bài vận dụng" : "### Transfer exercise",
      transfer[lang].trim(),
    ].join("\n\n"),
  );
  const [content, contentVi] = bilingual((lang) =>
    [
      body[lang].trim(),
      independentPractice([practice, solution], lang),
      further?.[lang],
    ]
      .filter(Boolean)
      .join("\n\n"),
  );
  return {
    content,
    contentVi,
    estimatedMinutes: minutes,
    completionCheck: {
      prompt: check.prompt[0],
      promptVi: check.prompt[1],
      options: check.options.map(([en]) => en),
      optionsVi: check.options.map(([, vi]) => vi),
      correct: check.correct,
      explanation: check.explanation[0],
      explanationVi: check.explanation[1],
    },
  };
}
