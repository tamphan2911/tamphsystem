import {
  QUESTION_ROTATION,
  slotCounts,
  slotKey,
  type BankQuestion,
  type Rule,
} from "../../../../apps/web/sites/learn/lib/exerciseRules";
import { py, output, type Lesson } from "./python-finance-lessons/shared";

export type Bilingual = readonly [en: string, vi: string];
export type Inputs = readonly [number, number, number];
export type Stage = {
  code: string;
  solve: (...input: Inputs) => number;
  explain: Bilingual;
};
export type PracticeUnit = {
  key: string;
  title: Bilingual;
  context: Bilingual;
  stages: readonly [Stage, Stage, Stage];
  vars: readonly [string, string, string];
  cases: (index: number) => Inputs;
  boundary: Inputs;
  labGoal: Bilingual;
  review: Bilingual;
  extra?: Bilingual;
};

export const focusedBlueprint: Rule[] = [
  { kind: "SINGLE_CHOICE", difficulty: "EASY", count: 1, points: 1 },
  { kind: "MULTIPLE_CHOICE", difficulty: "MEDIUM", count: 1, points: 2 },
  { kind: "SHORT_ANSWER", difficulty: "HARD", count: 1, points: 3 },
  { kind: "MATCHING", difficulty: "HARD", count: 1, points: 4 },
];

export const moduleBlueprint: Rule[] = [
  focusedBlueprint[0]!,
  { kind: "SINGLE_CHOICE", difficulty: "MEDIUM", count: 1, points: 1 },
  focusedBlueprint[1]!,
  { ...focusedBlueprint[2]!, points: 3 },
  { ...focusedBlueprint[3]!, points: 3 },
];

export function example(unit: PracticeUnit, step: 0 | 1 | 2, input: Inputs) {
  const stage = unit.stages[step];
  return {
    code:
      unit.vars.map((name, index) => `${name} = ${input[index]}`).join("\n") +
      "\n" +
      stage.code,
    answer: String(stage.solve(...input)),
  };
}

export function practiceLessons(unit: PracticeUnit): Lesson[] {
  const make = (
    key: string,
    title: Bilingual,
    content: Bilingual,
    estimatedMinutes: number,
  ): Lesson => ({
    key,
    title: title[0],
    titleVi: title[1],
    content: content[0],
    contentVi: content[1],
    type: "LESSON_TEXT",
    estimatedMinutes,
  });
  const combined = (render: (lang: 0 | 1) => string): Bilingual => [
    render(0),
    render(1),
  ];
  const walkthrough = (step: 0 | 1 | 2, row: Inputs, lang: 0 | 1) => {
    const solved = example(unit, step, row);
    return `${unit.stages[step].explain[lang]}\n${py(solved.code)}\n${lang ? "Kết quả:" : "Output:"}\n${output(solved.answer)}`;
  };
  const regular = unit.cases(1);
  const boundary = unit.boundary;
  const goal = unit.labGoal;
  const checked = example(unit, 1, unit.cases(2));
  const expected = Number(checked.answer);
  const first = make(
    "guided-trace",
    [
      `Worked examples: ${unit.title[0]}`,
      `Ví dụ có lời giải: ${unit.title[1]}`,
    ],
    combined((lang) =>
      [
        unit.context[lang],
        lang ? "## Bước 1: Một phép tính" : "## Step 1: One calculation",
        walkthrough(0, regular, lang),
        lang ? "## Bước 2: Thêm một điều kiện" : "## Step 2: Add one more rule",
        walkthrough(1, regular, lang),
        lang ? "## Tự làm trước khi xem kết quả" : "## Try it before checking",
        lang
          ? `Giữ nguyên đoạn mã ở bước 2, đặt lần lượt ${unit.vars.join(", ")} thành ${boundary.join(", ")}. Dự đoán kết quả rồi chạy mã để so sánh. Kết quả kiểm tra: ${example(unit, 1, boundary).answer}.`
          : `Keep the step 2 program and set ${unit.vars.join(", ")} to ${boundary.join(", ")}. Predict the result, then run it to compare. Check value: ${example(unit, 1, boundary).answer}.`,
      ].join("\n\n"),
    ),
    9,
  );
  const second = make(
    "boundary-review",
    [`Boundary cases: ${unit.title[0]}`, `Trường hợp biên: ${unit.title[1]}`],
    combined((lang) =>
      [
        goal[lang],
        lang ? "## Ví dụ tổng hợp" : "## Putting the rules together",
        walkthrough(2, unit.cases(3), lang),
        lang ? "## Thử trường hợp biên" : "## Test the boundary",
        walkthrough(2, boundary, lang),
        lang ? "## Kiểm tra lỗi thường gặp" : "## Check a common mistake",
        unit.review[lang],
        unit.extra?.[lang] ?? "",
      ]
        .filter(Boolean)
        .join("\n\n"),
    ),
    10,
  );
  const samples = [regular, boundary, unit.cases(9)];
  const coding = {
    ...make(
      "applied-lab",
      [
        `Coding practice: ${unit.title[0]}`,
        `Thực hành lập trình: ${unit.title[1]}`,
      ],
      combined((lang) =>
        [
          goal[lang],
          lang
            ? `Dòng đầu vào có ba số nguyên, theo thứ tự ${unit.vars.join(", ")}. Chỉ in kết quả dưới dạng một số nguyên, không kèm nhãn. Phần đọc đầu vào đã có sẵn.`
            : `Read three integers on one line in this order: ${unit.vars.join(", ")}. Print just the result as an integer, with no label. The starter code reads the three values for you.`,
          lang ? "## Ví dụ kiểm thử" : "## Sample cases",
          samples
            .slice(0, 2)
            .map(
              (row) =>
                `- \`${row.join(" ")}\` → \`${example(unit, 2, row).answer}\``,
            )
            .join("\n"),
          lang
            ? "Chạy thử với trường hợp thường và trường hợp biên. Sau đó chọn **Kiểm thử bài làm** để chạy cả ba ca kiểm thử."
            : "Run your own check with the regular and boundary inputs. Then use **Check solution**, which runs three cases.",
        ].join("\n\n"),
      ),
      15,
    ),
    type: "EXERCISE_CODING" as const,
    codingLanguage: "python",
    initialCode: `${unit.vars.join(", ")} = map(int, input().split())\n\n# Compute and print the result.\n`,
    completionTests: samples.map((row) => ({
      input: row.join(" "),
      expectedOutput: example(unit, 2, row).answer,
    })),
  };
  first.completionCheck = {
    prompt: `What does this variation print?\n\n${checked.code}`,
    promptVi: `Biến thể sau in giá trị nào?\n\n${checked.code}`,
    options: [String(expected - 1), checked.answer, String(expected + 1)],
    optionsVi: [String(expected - 1), checked.answer, String(expected + 1)],
    correct: 1,
  };
  const edge = example(unit, 2, unit.cases(4));
  second.completionCheck = {
    prompt: `Trace the combined rules. What does this program print?\n\n${edge.code}`,
    promptVi: `Theo dõi các quy tắc kết hợp. Chương trình sau in gì?\n\n${edge.code}`,
    options: [
      String(Number(edge.answer) + 1),
      String(Number(edge.answer) - 2),
      edge.answer,
    ],
    optionsVi: [
      String(Number(edge.answer) + 1),
      String(Number(edge.answer) - 2),
      edge.answer,
    ],
    correct: 2,
  };
  return [first, second, coding];
}

function rotate<T>(values: T[], offset: number) {
  const index = offset % values.length;
  return values.slice(index).concat(values.slice(0, index));
}

export type PracticeQuestion = Omit<BankQuestion, "id"> & { key: string };

type EditablePracticeQuestion = Pick<
  BankQuestion,
  "kind" | "prompt" | "promptVi" | "definition" | "definitionVi"
>;

function outputQuestion(code: string) {
  return {
    prompt: `Trace the program below. What integer does it print? Give the result, not a script.\n${py(code)}`,
    promptVi: `Theo dõi đoạn mã bên dưới. Chương trình in ra số nguyên nào? Hãy ghi kết quả, không viết mã.\n${py(code)}`,
  };
}

function matchingQuestion(
  unit: PracticeUnit,
  code: string,
  pairs: NonNullable<BankQuestion["definition"]["pairs"]>,
) {
  const definition = {
    pairs: pairs.map(({ left, right }) => ({
      left: left
        .split(", ")
        .map((value, index) => `${unit.vars[index]} = ${value}`)
        .join("; "),
      right,
    })),
  };
  return {
    prompt: `Match each case to the value printed by the program below. Start with the inputs shown in that row; do not carry values over from another case. Use each result only once.\n${py(code)}`,
    promptVi: `Ghép từng trường hợp với giá trị mà chương trình bên dưới in ra. Dùng bộ đầu vào của dòng đó và không giữ lại giá trị từ trường hợp khác. Mỗi kết quả chỉ dùng một lần.\n${py(code)}`,
    definition,
    definitionVi: definition,
  };
}

// Recognize the former generated prompts without replacing instructor-authored ones.
export function reviseAppliedQuestion(
  unit: PracticeUnit,
  row: EditablePracticeQuestion,
) {
  if (row.kind === "SHORT_ANSWER") {
    const intro = `${unit.labGoal[0]}\n\nTrace the complete calculation. Enter only the printed integer.\n\n`;
    const code = row.prompt.slice(intro.length);
    if (
      row.prompt.startsWith(intro) &&
      code.endsWith(`\n${unit.stages[2].code}`) &&
      row.promptVi ===
        `${unit.labGoal[1]}\n\nTheo dõi toàn bộ phép tính. Chỉ nhập số nguyên được in ra.\n\n${code}`
    )
      return {
        ...outputQuestion(code),
        definition: row.definition,
        definitionVi: row.definitionVi,
      };
  }
  if (row.kind !== "MATCHING") return null;
  const pairs = row.definition.pairs;
  if (
    !pairs?.length ||
    !pairs.every(({ left }) => /^-?\d+(?:, -?\d+){2}$/.test(left))
  )
    return null;
  if (
    row.definitionVi?.pairs?.length !== pairs.length ||
    !pairs.every(({ left, right }, i) => {
      const translation = row.definitionVi?.pairs?.[i];
      return translation?.left === left && translation.right === right;
    })
  )
    return null;

  const names = `(${unit.vars.join(", ")})`;
  for (const { code } of unit.stages) {
    if (
      (row.prompt ===
        `Match each input tuple ${names} with its output. Reset the variables for each case.\n\n${code}` &&
        row.promptVi ===
          `Ghép mỗi bộ đầu vào ${names} với kết quả. Đặt lại các biến ở mỗi trường hợp.\n\n${code}`) ||
      (row.prompt === `Match input tuples to outputs: ${names}\n\n${code}` &&
        row.promptVi === `Ghép bộ đầu vào với kết quả: ${names}\n\n${code}`)
    )
      return matchingQuestion(unit, code, pairs);
  }
  return null;
}

export function practiceBank(
  unit: PracticeUnit,
  scope: "focus" | "review",
  extraOffset = 0,
): PracticeQuestion[] {
  const offset = (scope === "focus" ? 20 : 120) + extraOffset;
  return Array.from({ length: 12 }, (_, variant) => {
    const i = offset + variant;
    const a = example(unit, 0, unit.cases(i));
    const b = example(unit, 1, unit.cases(i + 15));
    const c = example(unit, 1, unit.cases(i + 30));
    const d = example(unit, 2, unit.cases(i + 45));
    const choice = (
      key: string,
      difficulty: "EASY" | "MEDIUM",
      solved: typeof a,
    ): PracticeQuestion => {
      const expected = Number(solved.answer);
      const options = rotate(
        [
          expected,
          expected + 1,
          expected - 1,
          expected + (1 + Math.abs(expected % 7)) * 10,
        ].map(String),
        i,
      );
      const definition = { options, correct: [options.indexOf(solved.answer)] };
      return {
        key: `${key}-${variant}`,
        kind: "SINGLE_CHOICE",
        difficulty,
        prompt: `What does this program print?\n${py(solved.code)}`,
        promptVi: `Chương trình sau in giá trị nào?\n${py(solved.code)}`,
        definition,
        definitionVi: definition,
      };
    };
    const options = rotate(
      [
        `A: ${b.answer}`,
        `B: ${c.answer}`,
        `A: ${Number(b.answer) + 1}`,
        `B: ${Number(c.answer) - 1}`,
      ],
      i + 1,
    );
    const predictions = {
      options,
      correct: [
        options.indexOf(`A: ${b.answer}`),
        options.indexOf(`B: ${c.answer}`),
      ],
    };
    const pairs: { left: string; right: string }[] = [];
    const used = new Set<string>();
    for (let j = 0; j < 70 && pairs.length < 3; j++) {
      const row = unit.cases(i + 65 + j * 7);
      const { answer } = example(unit, 2, row);
      if (used.has(answer)) continue;
      used.add(answer);
      pairs.push({ left: row.join(", "), right: answer });
    }
    if (pairs.length !== 3)
      throw new Error(`Not enough distinct outputs for ${unit.key} matching.`);
    const finalCode = unit.stages[2].code;
    return [
      choice("warmup", "EASY", a),
      ...(scope === "review"
        ? [choice("trace", "MEDIUM", example(unit, 1, unit.cases(i + 110)))]
        : []),
      {
        key: `compare-${variant}`,
        kind: "MULTIPLE_CHOICE",
        difficulty: "MEDIUM",
        prompt: `Trace both programs. Select the correct result for A and for B.\n\nA:\n${py(b.code)}\nB:\n${py(c.code)}`,
        promptVi: `Theo dõi cả hai chương trình. Chọn kết quả đúng cho A và cho B.\n\nA:\n${py(b.code)}\nB:\n${py(c.code)}`,
        definition: predictions,
        definitionVi: predictions,
      },
      {
        key: `apply-${variant}`,
        kind: "SHORT_ANSWER",
        difficulty: "HARD",
        ...outputQuestion(d.code),
        definition: { accepted: [d.answer] },
        definitionVi: { accepted: [d.answer] },
      },
      {
        key: `boundary-${variant}`,
        kind: "MATCHING",
        difficulty: "HARD",
        ...matchingQuestion(unit, finalCode, pairs),
      },
    ] satisfies PracticeQuestion[];
  }).flat();
}

// Keep instructor-authored blueprints. Extend only their underfilled type/difficulty pools.
export function supplementalQuestions(
  unit: PracticeUnit,
  rules: Rule[],
  bank: readonly Pick<BankQuestion, "kind" | "difficulty">[],
): PracticeQuestion[] {
  const existing = slotCounts(bank, () => 1);
  const result: PracticeQuestion[] = [];
  for (const [key, total] of Object.entries(
    slotCounts(rules, (rule) => rule.count * QUESTION_ROTATION),
  )) {
    const rule = rules.find((rule) => slotKey(rule) === key)!;
    const { kind, difficulty } = rule;
    const stage = difficulty === "EASY" ? 0 : difficulty === "MEDIUM" ? 1 : 2;
    const needed = total - (existing[key] ?? 0);
    for (let i = 0; i < needed; i++) {
      const index = 250 + i * 3;
      const { code, answer } = example(unit, stage, unit.cases(index));
      const wrong = String(Number(answer) + 1);
      const make = (
        prompt: string,
        promptVi: string,
        definition: BankQuestion["definition"],
        definitionVi = definition,
      ) => ({
        key: `supplement-${kind}-${difficulty}-${i}`,
        kind,
        difficulty,
        prompt,
        promptVi,
        definition,
        definitionVi,
      });
      const note = `\n${py(code)}`;
      switch (kind) {
        case "SINGLE_CHOICE": {
          const options = rotate(
            [answer, wrong, String(Number(answer) - 1)],
            i,
          );
          result.push(
            make(
              `What does the program print?${note}`,
              `Chương trình in gì?${note}`,
              { options, correct: [options.indexOf(answer)] },
            ),
          );
          break;
        }
        case "TRUE_FALSE": {
          const value = i % 2 === 0 ? answer : wrong;
          result.push(
            make(
              `True or false: the program prints ${value}.${note}`,
              `Đúng hay sai: chương trình in ${value}.${note}`,
              { options: ["True", "False"], correct: [i % 2] },
              { options: ["Đúng", "Sai"], correct: [i % 2] },
            ),
          );
          break;
        }
        case "SHORT_ANSWER":
          result.push(
            make(outputQuestion(code).prompt, outputQuestion(code).promptVi, {
              accepted: [answer],
            }),
          );
          break;
        case "MULTIPLE_CHOICE": {
          const other = example(unit, stage, unit.cases(index + 1));
          const options = rotate(
            [
              `A: ${answer}`,
              `B: ${other.answer}`,
              `A: ${wrong}`,
              `B: ${Number(other.answer) - 1}`,
            ],
            i,
          );
          const programs = `\n\nA:${note}\nB:\n${py(other.code)}`;
          result.push(
            make(
              `Select the correct output for each program.${programs}`,
              `Chọn kết quả đúng cho từng chương trình.${programs}`,
              {
                options,
                correct: [
                  options.indexOf(`A: ${answer}`),
                  options.indexOf(`B: ${other.answer}`),
                ],
              },
            ),
          );
          break;
        }
        case "MATCHING": {
          const seen = new Set<string>();
          const pairs = [];
          for (let j = 0; j < 120 && pairs.length < 3; j++) {
            const input = unit.cases(index + j);
            const actual = example(unit, stage, input).answer;
            if (!seen.has(actual)) {
              seen.add(actual);
              pairs.push({ left: input.join(", "), right: actual });
            }
          }
          if (pairs.length < 2)
            throw new Error(
              `Cannot write a matching exercise for ${unit.key} ${difficulty}.`,
            );
          const question = matchingQuestion(
            unit,
            unit.stages[stage].code,
            pairs,
          );
          result.push(
            make(question.prompt, question.promptVi, question.definition),
          );
          break;
        }
        case "ESSAY": {
          const variable = unit.vars[i % unit.vars.length]!;
          const value = unit.cases(index)[i % unit.vars.length]!;
          const altered: Inputs = unit.cases(index + 17);
          const again = example(unit, stage, altered);
          const compare = `\n\nA:${note}\nB:\n${py(again.code)}`;
          const rubric = [[variable], [answer], [again.answer]];
          result.push(
            make(
              `Explain in words how ${variable} is used in the calculation. Case A sets it to ${value}. Label the two outputs and explain why the results change or stay constant. No script is needed.${compare}`,
              `Giải thích bằng lời vai trò của ${variable} trong phép tính. Trường hợp A đặt biến này thành ${value}. Ghi rõ hai kết quả và giải thích vì sao chúng thay đổi hay giữ nguyên. Không cần viết mã.${compare}`,
              { rubric },
            ),
          );
          break;
        }
      }
    }
  }
  return result;
}
