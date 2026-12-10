import type {
  Bilingual,
  EconomicsModelKey,
} from "../../../../apps/web/sites/learn/lib/economicsModels";
import type { Calculation } from "./microeconomics/calculations";
import { workedSteps, type SolutionStyle } from "./worked-solutions";

type Check = {
  prompt: string;
  promptVi: string;
  options: string[];
  optionsVi: string[];
  correct: number;
  explanation?: string;
  explanationVi?: string;
};
export type EconomicsSession = {
  key: string;
  title: string;
  titleVi: string;
  content: string;
  contentVi: string;
  type:
    | "LESSON_TEXT"
    | "LESSON_VIDEO"
    | "LESSON_INTERACTIVE"
    | "LESSON_WORKSHOP";
  estimatedMinutes: number;
  completionCheck?: Check;
  videoUrl?: string;
};

export const bilingual = (fn: (language: 0 | 1) => string): Bilingual => [
  fn(0),
  fn(1),
];

export function note(
  key: string,
  title: Bilingual,
  content: Bilingual,
  check: Bilingual,
  options: readonly Bilingual[],
  settings: {
    lab?: EconomicsModelKey;
    workshop?: boolean;
    minutes?: number;
    correct?: number;
    explanation?: Bilingual;
  } = {},
): EconomicsSession {
  return {
    key,
    title: title[0],
    titleVi: title[1],
    content: content[0],
    contentVi: content[1],
    type: settings.lab
      ? "LESSON_INTERACTIVE"
      : settings.workshop
        ? "LESSON_WORKSHOP"
        : "LESSON_TEXT",
    estimatedMinutes: settings.minutes ?? (settings.lab ? 15 : 12),
    completionCheck: {
      prompt: check[0],
      promptVi: check[1],
      options: options.map((v) => v[0]),
      optionsVi: options.map((v) => v[1]),
      correct: settings.correct ?? 0,
      ...(settings.explanation && {
        explanation: settings.explanation[0],
        explanationVi: settings.explanation[1],
      }),
    },
  };
}

type Watch = {
  title: Bilingual;
  credit: string;
  id: string;
  minutes: number;
  focus: Bilingual;
  summary: Bilingual;
};

export function video(item: Watch): EconomicsSession {
  const url = `https://www.youtube.com/watch?v=${item.id}`;
  const content = bilingual((lang) =>
    [
      lang
        ? `**Video tiếng Anh · ${item.credit}.**`
        : `**English-language video · ${item.credit}.**`,
      `## ${lang ? "Câu hỏi khi xem" : "Watch for"}\n\n${item.focus[lang]}`,
      `## ${lang ? "Tóm tắt" : "Recap"}\n\n${item.summary[lang]}`,
      `[${lang ? "Mở video gốc trên YouTube" : "Open the original on YouTube"}](${url})`,
    ].join("\n\n"),
  );
  return {
    key: "watch-" + item.id,
    title: item.title[0],
    titleVi: item.title[1],
    content: content[0],
    contentVi: content[1],
    videoUrl: url,
    estimatedMinutes: item.minutes,
    type: "LESSON_VIDEO",
  };
}

const number = (value: number, lang: 0 | 1) =>
  new Intl.NumberFormat(lang ? "vi-VN" : "en", {
    maximumFractionDigits: 2,
    useGrouping: false,
  }).format(value);

export function calculationClinic(
  model: Calculation,
  key: string,
  seed: number,
  style: SolutionStyle = "worked",
) {
  const example = model.caseAt(seed);
  const independent = model.caseAt(seed + 7);
  const correct = independent.steps[2].answer;
  return note(
    key,
    model.title,
    bilingual((lang) =>
      [
        `## ${lang ? "Đọc dữ kiện và đặt bài toán" : "Read the data and set up the problem"}`,
        example.given[lang],
        workedSteps(model, example, lang, style),
        `## ${lang ? "Tự giải với dữ kiện mới" : "Solve a new case yourself"}`,
        independent.given[lang],
        ...independent.steps.map((item, i) => `${i + 1}. ${item.ask[lang]}`),
        lang
          ? "Giữ đơn vị trong từng dòng. Đối chiếu kết quả cuối với câu hỏi bên dưới; chỉ làm tròn khi đã tính xong."
          : "Keep the units on each line. Check your last result against the question below; round only at the end.",
      ].join("\n\n"),
    ),
    bilingual(
      (lang) => `${independent.given[lang]} ${independent.steps[2].ask[lang]}`,
    ),
    [correct + 1, correct, correct - 2, correct + 5].map((value) =>
      bilingual((lang) => number(value, lang)),
    ),
    { minutes: 17, correct: 1, workshop: true },
  );
}

export function lab(
  key: EconomicsModelKey,
  title: Bilingual,
  framing: Bilingual,
  experiment: Bilingual,
  question: Bilingual,
  options: readonly Bilingual[],
  correct = 0,
) {
  return note(
    `lab-${key}`,
    title,
    bilingual((lang) =>
      [
        framing[lang],
        `::economics-lab ${key}`,
        `## ${lang ? "Thử và giải thích" : "Experiment and explain"}`,
        experiment[lang],
      ].join("\n\n"),
    ),
    question,
    options,
    { lab: key, correct },
  );
}
