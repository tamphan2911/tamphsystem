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
import { foundationsTopicsVi } from "./r-foundations-bank-vi";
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
  localizedFoundations: boolean,
) {
  const { studio, topics, samples } = material;
  const topicsForBank = localizedFoundations
    ? topics.map((topic) => {
        const vi =
          foundationsTopicsVi[topic.key as keyof typeof foundationsTopicsVi];
        if (!vi) return topic;
        const localized = { ...topic };
        for (const field of Object.keys(vi) as (keyof typeof vi)[])
          localized[field] = [topic[field][0], vi[field]];
        return localized;
      })
    : topics;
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
    (lang && localizedFoundations
      ? [
          "Số dư đầu kỳ (nghìn đồng)",
          "Lãi suất một kỳ (%)",
          "Phí cuối kỳ (nghìn đồng)",
        ]
      : studio.variables.map((name) => name[lang])
    )
      .map((name, i) => `${name} = ${studioNumber(input[i]!, lang)}`)
      .join("; ");
  const detail = (input: Inputs) => bilingual((lang) => line(input, lang));
  const frame = (lang: 0 | 1) =>
    lang && localizedFoundations
      ? "Riverbank tính lãi một lần, sau đó trừ phí cuối kỳ."
      : `${studio.title[lang]}. ${lang ? "Dữ liệu mô phỏng." : "Synthetic data."}`;
  for (let i = 0; i < 24; i++) {
    const topic = topicsForBank[(i + offset) % topicsForBank.length]!;
    const neighbor = topicsForBank[(i + offset + 1) % topicsForBank.length]!;
    const third = topicsForBank[(i + offset + 2) % topicsForBank.length]!;
    const angle = Math.floor(i / topicsForBank.length) % 6;
    const [stem, correctOption, wrong] = (
      [
        [
          bilingual((lang) =>
            lang
              ? localizedFoundations
                ? `${topic.transfer[1]} Bạn nên xử lý thế nào?`
                : `Hành động phù hợp là gì? ${topic.transfer[1]}`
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
              ? localizedFoundations
                ? `${topic.transfer[1]} Cách xử lý và kiểm tra nào phù hợp?`
                : `Kết luận nào có căn cứ? ${topic.transfer[1]}`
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
      bilingual((lang) =>
        lang && localizedFoundations
          ? `${frame(lang)} Dùng R tính số dư cuối kỳ, rồi ghép mỗi bộ số liệu với kết quả tương ứng (nghìn đồng). Làm tròn đến tối đa 4 chữ số thập phân.`
          : `${frame(lang)} ${lang ? "Ghép mỗi bộ đầu vào với kết quả" : "Match each set of inputs to its result"}: ${studio.result[lang]}. ${lang ? "Làm tròn tối đa 4 chữ số thập phân." : "Round to at most 4 decimal places."}`,
      ),
      pairDef,
    );
    const ascending = [0, 1, 2, 3].sort((x, y) => v[x]! - v[y]!);
    select(
      "MULTIPLE_CHOICE",
      "MEDIUM",
      bilingual((lang) =>
        lang && localizedFoundations
          ? `${frame(lang)} Dùng R tính số dư cuối kỳ cho từng trường hợp. Chọn hai trường hợp có số dư cuối kỳ cao nhất.`
          : `${frame(lang)} ${lang ? "Chọn hai trường hợp có kết quả lớn nhất đối với" : "Select the two cases with the largest value of"} ${studio.result[lang]}.`,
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
            ? localizedFoundations
              ? "Dùng R tính số dư cuối kỳ trước và sau khi đổi số liệu. Lấy số dư sau trừ số dư trước, tính bằng nghìn đồng. Chỉ nhập số, kể cả dấu âm nếu số dư giảm, và làm tròn đến tối đa 4 chữ số thập phân."
              : `Tính mức thay đổi có dấu của ${studio.result[1]} (kết quả sau trừ trước). Chỉ nhập số và làm tròn tối đa 4 chữ số thập phân.`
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
  { localizeFoundations = true } = {},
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
        localizeFoundations &&
          sessionId === "financial-software-r-r-basics-section-review-v1",
      ),
    ),
  };
}
