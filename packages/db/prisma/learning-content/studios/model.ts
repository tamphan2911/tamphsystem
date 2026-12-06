import { bilingual, note } from "../economics-sessions";
import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import {
  reviewedStudioVisuals,
  type StudioVisual,
  type VisualPlan,
} from "./visuals";

type Inputs = readonly [number, number, number];
type Scenario = readonly [Bilingual, Inputs];
type Row = [Bilingual, number];
export type Studio = {
  id: string;
  title: Bilingual;
  definition: Bilingual;
  variables: readonly [Bilingual, Bilingual, Bilingual];
  result: Bilingual;
  rule: Bilingual;
  examples: readonly [Scenario, Scenario, Scenario];
  interpretation: Bilingual;
  calculate: (a: number, b: number, c: number) => number;
  python?: string;
  notebook?: string;
  transfer?: Bilingual;
  visual?: VisualPlan;
};

export type StudioLabData = {
  metric: Bilingual;
  rule: Bilingual;
  visual?: StudioVisual;
  scenarios: { label: Bilingual; inputs: Row[]; value: number }[];
};

export const studioNumber = (value: number, lang: 0 | 1) =>
  new Intl.NumberFormat(lang ? "vi-VN" : "en", {
    maximumFractionDigits: 4,
    useGrouping: false,
  }).format(value);

function result({ calculate }: Studio, inputs: Inputs) {
  return Number(calculate(...inputs).toFixed(4));
}

export function labData(studio: Studio): StudioLabData {
  const visual = studio.visual ?? reviewedStudioVisuals.get(studio.id);
  return {
    metric: studio.result,
    rule: studio.rule,
    visual: visual?.(studio),
    scenarios: studio.examples.map(([label, inputs]) => ({
      label,
      inputs: studio.variables.map((variable, i) => [variable, inputs[i]!]),
      value: result(studio, inputs),
    })),
  };
}

export function studioActivityTitle(
  studio: Studio,
  lang: 0 | 1,
  legacy = false,
) {
  const prefix = legacy
    ? lang
      ? "Biểu đồ tương tác"
      : "Interactive chart"
    : studio.visual || reviewedStudioVisuals.has(studio.id)
      ? lang
        ? "Khám phá mô hình"
        : "Explore the model"
      : lang
        ? "Đối chiếu tình huống"
        : "Compare the cases";
  return `${prefix}: ${studio.title[lang]}`;
}

export function studioActivityPrompt(
  studio: Studio,
  lang: 0 | 1,
  legacy = false,
) {
  const [[baseline], [alternate]] = studio.examples;
  if (legacy) {
    return lang
      ? `So sánh **${baseline[lang]}** và **${alternate[lang]}**. Nhìn dữ kiện của hai trường hợp, dự đoán kết quả nào lớn hơn rồi kiểm tra trên biểu đồ. Hãy chỉ ra biến nào đổi và giải thích vì sao kết quả đổi (hoặc không đổi).`
      : `Compare **${baseline[lang]}** and **${alternate[lang]}**. Inspect the inputs, predict which result will be larger, then check the chart. Identify what changed and explain why the result moved (or stayed fixed).`;
  }
  return lang
    ? `So sánh **${baseline[lang]}** và **${alternate[lang]}**. Trước khi xem kết quả, hãy chỉ ra đầu vào thay đổi và dự đoán tác động. Dùng phép tính và số liệu bên dưới để giải thích kết quả.`
    : `Compare **${baseline[lang]}** and **${alternate[lang]}**. Before checking the result, identify the changed input and predict its effect. Use the rule and the values below to explain the result.`;
}

type Example = StudioLabData["scenarios"][number];
const dataLine = (example: Example, lang: 0 | 1) =>
  example.inputs
    .map(([name, value]) => `${name[lang]}: **${studioNumber(value, lang)}**`)
    .join(" · ");

type Coding = Omit<ReturnType<typeof note>, "type"> & {
  type: "EXERCISE_CODING";
  codingLanguage?: "python";
  initialCode?: string;
  completionTests?: { input: string; expectedOutput: string }[];
};
type Session = ReturnType<typeof note> | Coding;

export const pair = (english: string, vietnamese: string): Bilingual => [
  english,
  vietnamese,
];

export function topic(
  id: string,
  title: Bilingual,
  definition: Bilingual,
  labelsEn: readonly [string, string, string, string],
  labelsVi: readonly [string, string, string, string],
  rule: Bilingual,
  examples: Studio["examples"],
  interpretation: Bilingual,
  calculate: Studio["calculate"],
  python?: string,
  notebook?: string,
): Studio {
  return {
    id,
    title,
    definition,
    variables: [
      pair(labelsEn[0], labelsVi[0]),
      pair(labelsEn[1], labelsVi[1]),
      pair(labelsEn[2], labelsVi[2]),
    ],
    result: pair(labelsEn[3], labelsVi[3]),
    rule,
    examples,
    interpretation,
    calculate,
    python,
    notebook,
  };
}

export function studioSessions(studio: Studio): Session[] {
  const [baseline, alternate, transfer] = labData(studio).scenarios as [
    Example,
    Example,
    Example,
  ];
  const check = (example: Example, slot: number) => {
    const correct = slot % 3;
    const answer = example.value;
    const offset = Math.max(
      10 ** -4,
      Number((Math.abs(answer) * 0.083).toFixed(4)),
    );
    const options = [answer + offset, answer - offset];
    options.splice(correct, 0, answer);
    return {
      correct,
      options: options.map((n) => bilingual((lang) => studioNumber(n, lang))),
      prompt: bilingual(
        (lang) =>
          `${example.label[lang]}: ${dataLine(example, lang).replaceAll("**", "")}. ${lang ? "Tính" : "Calculate"}: ${studio.result[lang]}?`,
      ),
    };
  };
  const first = check(baseline, studio.id.length);
  const last = check(transfer, studio.id.length + 1);
  const sessions: Session[] = [
    note(
      `${studio.id}-reading`,
      studio.title,
      bilingual((lang) =>
        [
          studio.definition[lang],
          `## ${lang ? "Cách tính và đơn vị" : "Method and units"}\n\n${studio.rule[lang]}`,
          `## ${baseline.label[lang]}\n\n${dataLine(baseline, lang)}\n\n**${studio.result[lang]}: ${studioNumber(baseline.value, lang)}.** ${studio.interpretation[lang]}`,
          studio.notebook
            ? `## ${lang ? "Ví dụ trong notebook" : "Notebook example"}\n\n\`\`\`python\n${studio.notebook}\n\`\`\``
            : "",
        ]
          .filter(Boolean)
          .join("\n\n"),
      ),
      first.prompt,
      first.options,
      { minutes: 11, correct: first.correct },
    ),
    {
      ...note(
        `${studio.id}-lab`,
        bilingual((lang) => studioActivityTitle(studio, lang)),
        bilingual((lang) =>
          [
            studioActivityPrompt(studio, lang),
            lang
              ? "*Dữ liệu giả định để luyện tập.*"
              : "*Synthetic data for practice.*",
            `::study-lab ${studio.id}`,
            studio.interpretation[lang],
          ].join("\n\n"),
        ),
        bilingual((lang) =>
          lang
            ? `Kết quả trong “${alternate.label[1]}” so với “${baseline.label[1]}” như thế nào?`
            : `How does “${alternate.label[0]}” compare with “${baseline.label[0]}”?`,
        ),
        [
          ["Lower", "Thấp hơn"],
          ["Unchanged", "Không đổi"],
          ["Higher", "Cao hơn"],
        ],
        {
          minutes: 9,
          correct: Math.sign(alternate.value - baseline.value) + 1,
        },
      ),
      type: "LESSON_INTERACTIVE",
    },
    note(
      `${studio.id}-practice`,
      bilingual(
        (lang) =>
          `${lang ? "Thực hành" : "Guided practice"}: ${studio.title[lang]}`,
      ),
      bilingual((lang) =>
        [
          `## ${transfer.label[lang]}\n\n${dataLine(transfer, lang)}`,
          lang
            ? "Áp dụng quy tắc cho dữ kiện mới. Viết phép tính và đơn vị trước khi trả lời. Sau đó viết một câu về giới hạn của kết luận."
            : "Apply the rule to the new case. Write the calculation and units before answering, then write one sentence about what the result cannot tell you.",
          `**${lang ? "Gợi ý" : "Hint"}:** ${studio.rule[lang]}`,
          studio.transfer?.[lang] ?? "",
        ]
          .filter(Boolean)
          .join("\n\n"),
      ),
      last.prompt,
      last.options,
      { workshop: true, minutes: 14, correct: last.correct },
    ),
  ];
  if (!studio.python) return sessions;
  const sample = studio.examples.map(([, values]) => ({
    input: values.join(" "),
    expectedOutput: String(result(studio, values)),
  }));
  const traced = check(alternate, studio.id.length + 2);
  sessions.splice(
    1,
    0,
    note(
      `${studio.id}-trace`,
      bilingual(
        (lang) =>
          `${lang ? "Đọc mã từng bước" : "Trace the solution"}: ${studio.title[lang]}`,
      ),
      bilingual((lang) =>
        [
          `**${alternate.label[lang]}:** ${dataLine(alternate, lang)}`,
          `\`\`\`python\na, b, c = ${studio.examples[1][1].join(", ")}\n${studio.python}\nprint(format(round(answer, 4), ".12g"))\n\`\`\``,
          studio.rule[lang],
          lang
            ? `Mỗi đầu vào có vai trò gì? Chạy đoạn mã với dữ kiện trên, rồi đổi riêng giá trị cuối cùng thành ${studio.examples[2][1][2]}. Giải thích kết quả trước khi thử tiếp.`
            : `What is the role of each input? Run the example, then change only the last value to ${studio.examples[2][1][2]}. Explain the result before moving on.`,
        ].join("\n\n"),
      ),
      traced.prompt,
      traced.options,
      { minutes: 10, correct: traced.correct },
    ),
  );
  const codingContent = bilingual((lang) =>
    [
      studio.rule[lang],
      `**${lang ? "Thứ tự đầu vào" : "Input order"}:** ${studio.variables.map((text) => text[lang]).join(" → ")}.`,
      lang
        ? "Nhập ba số nguyên trên một dòng. Gán kết quả cho biến `answer`; chỉ in số, làm tròn đến bốn chữ số thập phân. Giữ phần đọc đầu vào và dòng `print`."
        : "Read three integers on a single line. Assign the result to `answer` and print only the number, rounded to four decimal places. Keep the input and print lines.",
      `**${lang ? "Ví dụ" : "Sample"}:** \`${sample[0]!.input}\` → \`${sample[0]!.expectedOutput}\`.`,
    ].join("\n\n"),
  );
  return [
    ...sessions,
    {
      key: `${studio.id}-code`,
      type: "EXERCISE_CODING",
      title: `Coding practice: ${studio.title[0]}`,
      titleVi: `Thực hành lập trình: ${studio.title[1]}`,
      content: codingContent[0],
      contentVi: codingContent[1],
      estimatedMinutes: 18,
      codingLanguage: "python",
      initialCode:
        'a, b, c = map(int, input().split())\n\n# Calculate answer here.\n\nprint(format(round(answer, 4), ".12g"))\n',
      completionTests: sample,
    },
  ];
}
