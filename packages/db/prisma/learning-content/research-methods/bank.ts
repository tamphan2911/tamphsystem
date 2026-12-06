import type {
  BankQuestion,
  Definition,
  Rule,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { conceptual } from "../assessment-banks";
import { bilingual } from "../economics-sessions";
import { judgments, type Judgment } from "./judgments";
import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";

export type ResearchKey = keyof typeof judgments;
export const researchPracticeBlueprint: Rule[] = [
  { kind: "SINGLE_CHOICE", difficulty: "EASY", count: 1, points: 1 },
  { kind: "MULTIPLE_CHOICE", difficulty: "MEDIUM", count: 1, points: 2 },
  { kind: "MULTIPLE_CHOICE", difficulty: "HARD", count: 1, points: 3 },
  { kind: "MATCHING", difficulty: "HARD", count: 1, points: 4 },
];

function combinations<T>(rows: readonly T[], size: number): T[][] {
  if (!size) return [[]];
  return rows.flatMap((row, i) =>
    combinations(rows.slice(i + 1), size - 1).map((rest) => [row, ...rest]),
  );
}

export function researchQuestionBank(
  key: ResearchKey,
  bank: "practice" | "assessment",
): BankQuestion[] {
  const cards = [...judgments[key]];
  const roots = `research-${key}-${bank}`;
  const questions: BankQuestion[] = [];
  const add = (
    kind: BankQuestion["kind"],
    difficulty: BankQuestion["difficulty"],
    prompt: Bilingual,
    definition: (lang: 0 | 1) => Definition,
  ) =>
    questions.push({
      id: `${roots}-${questions.length + 1}`,
      kind,
      difficulty,
      prompt: prompt[0],
      promptVi: prompt[1],
      definition: definition(0),
      definitionVi: definition(1),
    });
  function select(
    kind: "SINGLE_CHOICE" | "MULTIPLE_CHOICE",
    difficulty: BankQuestion["difficulty"],
    prompt: Bilingual,
    values: readonly (readonly [Bilingual, boolean])[],
  ) {
    const offset = questions.length % values.length;
    const options = [...values.slice(offset), ...values.slice(0, offset)];
    add(kind, difficulty, prompt, (lang) => ({
      options: options.map(([value]) => value[lang]),
      correct: options.flatMap(([, isCorrect], i) => (isCorrect ? [i] : [])),
    }));
  }
  function cases(items: readonly Judgment[], lang: 0 | 1) {
    return items
      .map((item, i) => `${String.fromCharCode(65 + i)}. ${item[1][lang]}`)
      .join("\n\n");
  }
  for (const [pos, [term, scenario, response, trap]] of cards.entries()) {
    const assess = bank === "assessment";
    select(
      "SINGLE_CHOICE",
      "EASY",
      bilingual(
        (lang) =>
          `${scenario[lang]}\n\n${
            assess
              ? lang
                ? "Hành động nào xử lý tốt nhất vấn đề?"
                : "Which response directly addresses this problem?"
              : lang
                ? "Khái niệm nào phù hợp nhất khi phân tích tình huống?"
                : "Which concept best describes the work needed?"
          }`,
      ),
      assess
        ? [
            [response, true],
            [trap, false],
            [cards[(pos + 3) % cards.length]![3], false],
          ]
        : [
            [term, true],
            [cards[(pos + 2) % cards.length]![0], false],
            [cards[(pos + 3) % cards.length]![0], false],
          ],
    );
  }
  for (const [a, b] of combinations(cards, 2) as [Judgment, Judgment][]) {
    const field = bank === "assessment" ? 2 : 0;
    select(
      "SINGLE_CHOICE",
      "EASY",
      bilingual(
        (lang) =>
          `${cases([a, b], lang)}\n\n${lang ? "Phương án nào ghép đúng cả hai tình huống?" : "Which option pairs both cases correctly?"}`,
      ),
      [
        [
          bilingual((lang) => `A: ${a[field][lang]}; B: ${b[field][lang]}`),
          true,
        ],
        [
          bilingual((lang) => `A: ${b[field][lang]}; B: ${a[field][lang]}`),
          false,
        ],
        [
          bilingual((lang) => `A: ${a[field][lang]}; B: ${a[field][lang]}`),
          false,
        ],
      ],
    );
  }
  for (const [position, trio] of combinations(cards, 3).entries()) {
    const incorrect = (position + Number(bank === "assessment")) % trio.length;
    select(
      "MULTIPLE_CHOICE",
      "MEDIUM",
      bilingual(
        (lang) =>
          `${cases(trio, lang)}\n\n${lang ? "Chọn hai đề xuất đúng." : "Select the two sound recommendations."}`,
      ),
      trio.map((item, i) => [
        bilingual(
          (lang) =>
            `${String.fromCharCode(65 + i)}: ${item[i === incorrect ? 3 : 2][lang]}`,
        ),
        i !== incorrect,
      ]),
    );
    select(
      "MULTIPLE_CHOICE",
      "HARD",
      bilingual(
        (lang) =>
          `${cases(trio, lang)}\n\n${
            bank === "assessment"
              ? lang
                ? "Chọn ba đề xuất sai cần trả lại để sửa, mỗi hồ sơ một đề xuất."
                : "Identify the three recommendations to send back for revision, one for each file."
              : lang
                ? "Bạn rà soát ba hồ sơ độc lập. Chọn một hành động có căn cứ cho mỗi hồ sơ; cần đủ cả ba."
                : "Audit three independent files. Choose one defensible action for each file; select all three."
          }`,
      ),
      trio.flatMap((item, i) =>
        ([2, 3] as const).map((field) => [
          bilingual(
            (lang) => `${String.fromCharCode(65 + i)}: ${item[field][lang]}`,
          ),
          field === (bank === "assessment" ? 3 : 2),
        ]),
      ),
    );
  }
  for (const items of [...combinations(cards, 4), ...combinations(cards, 3)]) {
    const assess = bank === "assessment";
    add(
      "MATCHING",
      "HARD",
      bilingual((lang) =>
        [
          assess
            ? lang
              ? "Đọc các sai sót bên dưới. Ghép mỗi sai sót với hành động sửa phù hợp."
              : "Read the mistakes below. Match each to the appropriate repair."
            : lang
              ? "Đọc phiếu rà soát. Ghép từng chữ cái với hành động phù hợp cho tình huống đó."
              : "Read the audit files. Match each label with the appropriate action for that file.",
          assess
            ? items
                .map(
                  (item, i) =>
                    `${String.fromCharCode(65 + i)}. ${item[3][lang]}`,
                )
                .join("\n\n")
            : cases(items, lang),
        ].join("\n\n"),
      ),
      (lang) => ({
        pairs: items.map((item, i) => ({
          left: String.fromCharCode(65 + i),
          right: item[2][lang],
        })),
      }),
    );
  }
  return [
    ...questions,
    ...conceptual(
      cards.map(([term, , response]) => ({ term, meaning: response })),
    ).map((question) => ({
      ...question,
      id: `${roots}-${question.id}`,
    })),
  ];
}
