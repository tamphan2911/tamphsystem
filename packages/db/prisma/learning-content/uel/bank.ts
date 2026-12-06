import { createHash } from "node:crypto";
import type { LearnAssessmentKind } from "@prisma/client";
import {
  hasRotationCapacity,
  isProgressive,
  slotCounts,
  slotKey,
  validRules,
  type BankQuestion,
  type Definition,
  type Rule,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { bilingual } from "../economics-sessions";
import { studioNumber } from "../studios/model";
import type { ModuleMaterial, Text } from "./types";

type Pool = { id: string; material: ModuleMaterial };
type Inputs = ReturnType<ModuleMaterial["samples"]>;
const degrees = ["EASY", "MEDIUM", "HARD"] as const;
const rule = (
  poolKey: string,
  kind: Rule["kind"],
  difficulty: Rule["difficulty"],
  count: number,
  points: number,
): Rule => ({ poolKey, kind, difficulty, count, points });
const render = (amount: number) =>
  bilingual((lang) => studioNumber(amount, lang));
const normalized = (value: number) => Number(value.toFixed(4));

function poolQuestions(
  { material, id }: Pool,
  sessionId: string,
  offset: number,
  rules: Rule[],
) {
  const { studio, topics, samples } = material;
  const needed = slotCounts(rules, (item) => item.count * 10);
  const rows: BankQuestion[] = [];
  function add(
    kind: Rule["kind"],
    difficulty: Rule["difficulty"],
    prompt: Text,
    defs: [Definition, Definition],
  ) {
    const slot = slotKey({ kind, difficulty, poolKey: id });
    if (
      !needed[slot] ||
      rows.filter((r) => slotKey(r) === slot).length >= needed[slot]
    )
      return;
    rows.push({
      id: createHash("sha256")
        .update(
          JSON.stringify([sessionId, id, kind, difficulty, prompt[0], defs[0]]),
        )
        .digest("hex")
        .slice(0, 32),
      kind,
      difficulty,
      poolKey: id,
      prompt: prompt[0],
      promptVi: prompt[1],
      definition: defs[0],
      definitionVi: defs[1],
    });
  }
  function select(
    kind: "SINGLE_CHOICE" | "MULTIPLE_CHOICE",
    difficulty: Rule["difficulty"],
    prompt: Text,
    options: Text[],
    correct: number[],
  ) {
    add(
      kind,
      difficulty,
      prompt,
      [0, 1].map((lang) => ({
        options: options.map((t) => t[lang as 0 | 1]),
        correct,
      })) as [Definition, Definition],
    );
  }
  const value = (inputs: Inputs) => normalized(studio.calculate(...inputs));
  const line = (input: Inputs, lang: 0 | 1) =>
    studio.variables
      .map((name, i) => `${name[lang]} = ${studioNumber(input[i]!, lang)}`)
      .join("; ");
  const detail = (input: Inputs) => bilingual((lang) => line(input, lang));
  const frame = (lang: 0 | 1) =>
    `${studio.title[lang]}. ${lang ? "Dữ liệu mô phỏng." : "Synthetic data."}`;
  for (let i = 0; i < 24; i++) {
    const topic = topics[(i + offset) % topics.length]!;
    const neighbor = topics[(i + offset + 1) % topics.length]!;
    const third = topics[(i + offset + 2) % topics.length]!;
    const angle = Math.floor(i / topics.length) % 6;
    const [stem, correctOption, wrong] = (
      [
        [
          bilingual((lang) =>
            lang
              ? `Hành động phù hợp là gì? ${topic.transfer[1]}`
              : `Which action fits the case? ${topic.transfer[0]}`,
          ),
          topic.decision,
          [topic.distractor, neighbor.decision],
        ],
        [
          bilingual((lang) =>
            lang
              ? `Mô tả đúng về “${topic.title[1]}” là gì?`
              : `Which statement defines “${topic.title[0]}”?`,
          ),
          topic.definition,
          [neighbor.definition, third.definition],
        ],
        [
          bilingual((lang) =>
            lang
              ? `Bằng chứng nào có ích nhất để kiểm tra “${topic.title[1]}”?`
              : `Which evidence best checks “${topic.title[0]}”?`,
          ),
          topic.evidence,
          [neighbor.evidence, third.evidence],
        ],
        [
          bilingual((lang) =>
            lang
              ? `Phát biểu nào giải thích cơ chế của “${topic.title[1]}”?`
              : `Which statement explains the mechanism of “${topic.title[0]}”?`,
          ),
          topic.mechanism,
          [neighbor.mechanism, third.mechanism],
        ],
        [
          bilingual((lang) =>
            lang
              ? `Chọn một hạn chế quan trọng của “${topic.title[1]}”.`
              : `Select an important limitation of “${topic.title[0]}”.`,
          ),
          topic.boundary,
          [neighbor.boundary, third.boundary],
        ],
        [
          bilingual((lang) =>
            lang
              ? `Kết luận nào có căn cứ? ${topic.transfer[1]}`
              : `Which conclusion is supported? ${topic.transfer[0]}`,
          ),
          topic.resolution,
          [topic.distractor, neighbor.resolution],
        ],
      ] as const
    )[angle]!;
    const options = [...wrong];
    const correct = (i + offset) % 3;
    options.splice(correct, 0, correctOption);
    select("SINGLE_CHOICE", "EASY", stem, options, [correct]);
  }
  for (let i = 0; i < 800; i++) {
    if (Object.values(needed).reduce((sum, n) => sum + n, 0) === rows.length)
      break;
    const seed = offset + i * 7;
    const a = samples(seed),
      b = samples(seed + 5),
      c = samples(seed + 11),
      d = samples(seed + 17);
    const v = [a, b, c, d].map(value);
    if (v.some((n) => !Number.isFinite(n)) || new Set(v).size !== v.length)
      continue;
    // Each row's label includes all inputs, rather than ambiguous "scenario 1" labels.
    const pairs = [a, b, c].map((input, j) => ({
      left: detail(input),
      right: render(v[j]!),
    }));
    const pairDef = [0, 1].map((lang) => ({
      pairs: pairs.map(({ left, right }) => ({
        left: left[lang as 0 | 1],
        right: right[lang as 0 | 1],
      })),
    })) as [Definition, Definition];
    add(
      "MATCHING",
      "MEDIUM",
      bilingual(
        (lang) =>
          `${frame(lang)} ${lang ? "Ghép mỗi bộ đầu vào với kết quả" : "Match each set of inputs to its result"}: ${studio.result[lang]}. ${lang ? "Làm tròn tối đa 4 chữ số thập phân." : "Round to at most 4 decimal places."}`,
      ),
      pairDef,
    );
    const ascending = [0, 1, 2, 3].sort((x, y) => v[x]! - v[y]!);
    select(
      "MULTIPLE_CHOICE",
      "MEDIUM",
      bilingual(
        (lang) =>
          `${frame(lang)} ${lang ? "Chọn hai trường hợp có kết quả lớn nhất đối với" : "Select the two cases with the largest value of"} ${studio.result[lang]}.`,
      ),
      [a, b, c, d].map(detail),
      ascending.slice(-2).sort((x, y) => x - y),
    );
    const difference = normalized(
      studio.calculate(...d) - studio.calculate(...a),
    );
    const delta = render(difference);
    add(
      "SHORT_ANSWER",
      "HARD",
      bilingual((lang) =>
        [
          `${frame(lang)} ${lang ? "Số liệu ban đầu" : "Initial inputs"}: ${line(a, lang)}.`,
          `${lang ? "Sau thay đổi" : "Revised inputs"}: ${line(d, lang)}.`,
          lang
            ? `Tính mức thay đổi có dấu của ${studio.result[1]} (kết quả sau trừ trước). Chỉ nhập số và làm tròn tối đa 4 chữ số thập phân.`
            : `Calculate the signed change in ${studio.result[0]} (revised minus initial). Enter a number only, rounded to at most 4 decimal places.`,
        ].join("\n\n"),
      ),
      [{ accepted: [delta[0], delta[1]] }, { accepted: [delta[1], delta[0]] }],
    );
  }
  if (
    rows.length !== new Set(rows.map((row) => row.id)).size ||
    !hasRotationCapacity(rules, rows)
  )
    throw new Error(`Insufficient distinct scenarios in ${sessionId}: ${id}`);
  return rows;
}

export function buildBank(
  sessionId: string,
  modules: Pool[],
  kind: LearnAssessmentKind,
) {
  const one = modules[0]!.id;
  const blueprint =
    kind === "SECTION_REVIEW"
      ? [
          rule(one, "SINGLE_CHOICE", "EASY", 2, 1),
          rule(one, "MATCHING", "MEDIUM", 2, 2),
          rule(one, "MULTIPLE_CHOICE", "MEDIUM", 2, 2),
          rule(one, "SHORT_ANSWER", "HARD", 2, 3),
        ]
      : [
          ...modules.map(({ id }) => rule(id, "SINGLE_CHOICE", "EASY", 1, 1)),
          ...modules.map(({ id }, i) =>
            rule(id, i % 2 ? "MULTIPLE_CHOICE" : "MATCHING", "MEDIUM", 1, 2),
          ),
          ...modules.map(({ id }) => rule(id, "SHORT_ANSWER", "HARD", 1, 3)),
        ];
  blueprint.sort(
    (a, b) => degrees.indexOf(a.difficulty) - degrees.indexOf(b.difficulty),
  );
  if (!validRules(blueprint) || !isProgressive(blueprint))
    throw new Error(`Invalid blueprint for ${sessionId}`);
  const offset = kind === "SECTION_REVIEW" ? 0 : kind === "MIDTERM" ? 173 : 373;
  return {
    blueprint,
    seconds:
      (kind === "SECTION_REVIEW" ? 30 : Math.max(45, modules.length * 7)) * 60,
    questions: modules.flatMap((module) =>
      poolQuestions(
        module,
        sessionId,
        offset,
        blueprint.filter((r) => r.poolKey === module.id),
      ),
    ),
  };
}
