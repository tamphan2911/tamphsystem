import {
  hasRotationCapacity,
  type BankQuestion,
  type Rule,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import {
  dataMiningWorkshops,
  type MiningSection,
} from "./data-mining-workshops";
import { naturalMiningVietnamese } from "./data-mining-readings";
import type { Text, Topic } from "./types";

const labels = [0, 1] as const;
const p = (en: string, vi: string): Text => [en, vi];
type Pool = { id: string; material: { key: string; topics: readonly Topic[] } };

export function dataMiningBank(
  sessionId: string,
  previous: Rule[],
  pools: readonly Pool[],
) {
  const blueprint = previous.map((row) => ({
    ...row,
    kind: row.difficulty === "HARD" ? ("SINGLE_CHOICE" as const) : row.kind,
  }));
  const questions: BankQuestion[] = [];
  for (const rule of blueprint) {
    const pool = pools.find(({ id }) => id === rule.poolKey);
    if (!pool) throw new Error("Missing Data Mining question pool");
    const topics = pool.material.topics.map((topic) => {
      const revised = { ...topic };
      for (const key of [
        "title",
        "definition",
        "mechanism",
        "example",
        "boundary",
        "decision",
        "distractor",
        "transfer",
        "resolution",
        "evidence",
      ] as const) {
        revised[key] = [topic[key][0], naturalMiningVietnamese(topic[key][1])];
      }
      return revised;
    });
    const workshop = dataMiningWorkshops[pool.material.key as MiningSection];
    const langQuestion = (
      choices: Text[],
      correct: number[],
      variant: number,
    ) =>
      labels.map((lang) => {
        const offset = variant % choices.length;
        return {
          options: [...choices.slice(offset), ...choices.slice(0, offset)].map(
            (choice) => choice[lang],
          ),
          correct: correct
            .map((index) => (index + choices.length - offset) % choices.length)
            .sort((a, b) => a - b),
        };
      });
    for (let i = 0; i < 24; i++) {
      const t = topics[i % 4]!;
      const second = topics[(i + 1 + (Math.floor(i / 4) % 3)) % 4]!;
      const third = topics.find((item) => item !== t && item !== second)!;
      const variant = Math.floor(i / 4);
      let prompt: string[];
      let defs:
        | ReturnType<typeof langQuestion>
        | { pairs: { left: string; right: string }[] }[];
      if (rule.kind === "MATCHING") {
        const group = topics.filter((_, index) => index !== i % 4);
        prompt = labels.map((lang) =>
          lang
            ? "Ghép mỗi tình huống với cách xử lý hoặc kiểm tra phù hợp nhất."
            : "Match each case to the most relevant action or check.",
        );
        defs = labels.map((lang) => ({
          pairs: group.map((item, j) => ({
            left: (variant & (1 << j) ? item.transfer : item.example)[lang],
            right: (variant & (1 << j) ? item.decision : item.evidence)[lang],
          })),
        }));
      } else if (rule.kind === "MULTIPLE_CHOICE") {
        const variants = [
          [
            t.transfer,
            p(
              "Choose a response and a way to check it.",
              "Chọn cách xử lý và một cách để kiểm tra kết quả.",
            ),
            t.decision,
            t.evidence,
          ],
          [
            t.example,
            p(
              "Choose a next step and its most relevant limitation.",
              "Chọn bước tiếp theo và giới hạn cần lưu ý nhất.",
            ),
            t.decision,
            t.boundary,
          ],
          [
            t.transfer,
            p(
              "Choose the explanation of the method and the evidence to request.",
              "Chọn lời giải thích về phương pháp và bằng chứng cần yêu cầu.",
            ),
            t.mechanism,
            t.evidence,
          ],
          [
            t.example,
            p(
              "Choose one way to verify the result and one reason not to generalize it yet.",
              "Chọn một cách kiểm tra kết quả và một lý do chưa nên áp dụng rộng.",
            ),
            t.evidence,
            t.boundary,
          ],
          [
            t.definition,
            p(
              "Choose two statements that describe this method and a limitation.",
              "Chọn hai nhận định mô tả cách làm và giới hạn của phương pháp.",
            ),
            t.mechanism,
            t.boundary,
          ],
          [
            t.transfer,
            p(
              "Choose the approach and the condition that must be checked before applying it elsewhere.",
              "Chọn cách xử lý và điều kiện cần xem xét trước khi áp dụng ở nơi khác.",
            ),
            t.decision,
            t.boundary,
          ],
        ] as const;
        const [caseText, question, rightA, rightB] = variants[variant]!;
        prompt = labels.map((lang) => caseText[lang] + "\n\n" + question[lang]);
        defs = langQuestion(
          [t.distractor, rightA, second.distractor, rightB],
          [1, 3],
          i + variant,
        );
      } else if (rule.difficulty === "HARD") {
        const modes = [
          {
            source: t.example,
            ask: p(
              "Which change or condition would limit the claim?",
              "Điều kiện nào khiến kết luận không còn vững?",
            ),
            correct: t.boundary,
            wrong: second.boundary,
          },
          {
            source: t.transfer,
            ask: p(
              "Which evidence would let someone independently check the proposal?",
              "Cần bằng chứng nào để người khác kiểm tra được đề xuất?",
            ),
            correct: t.evidence,
            wrong: second.evidence,
          },
          {
            source: t.transfer,
            ask: p(
              "Which complete response addresses both the decision and its limitation?",
              "Phương án nào vừa xử lý tình huống vừa xét đúng giới hạn?",
            ),
            correct: t.resolution,
            wrong: second.resolution,
          },
          {
            source: t.example,
            ask: p(
              "Which response is appropriate before trying this method on the next period?",
              "Nên làm gì trước khi áp dụng cách này cho kỳ sau?",
            ),
            correct: t.decision,
            wrong: second.decision,
          },
          {
            source: t.transfer,
            ask: p(
              "Which description explains why the method is structured this way?",
              "Mô tả nào giải thích đúng vì sao phương pháp được thực hiện như vậy?",
            ),
            correct: t.mechanism,
            wrong: second.mechanism,
          },
          {
            source: t.example,
            ask: p(
              "Which record would make the result auditable?",
              "Cần ghi lại thông tin nào để có thể đối chiếu kết quả?",
            ),
            correct: t.evidence,
            wrong: second.evidence,
          },
        ][Math.floor(i / 4)]!;
        prompt = labels.map(
          (lang) => modes.source[lang] + "\n\n" + modes.ask[lang],
        );
        defs = langQuestion(
          [modes.wrong, t.distractor, modes.correct],
          [2],
          i + variant,
        );
      } else {
        const mode = Math.floor(i / 4);
        const cases = [
          t.transfer,
          t.example,
          t.definition,
          t.boundary,
          t.mechanism,
          t.evidence,
        ];
        const ask =
          mode < 2
            ? p("What should the analyst do?", "Người phân tích nên làm gì?")
            : p(
                "Which topic best describes the following issue?",
                "Nội dung sau thuộc về chủ đề nào?",
              );
        prompt = labels.map((lang) => cases[mode]![lang] + "\n\n" + ask[lang]);
        defs =
          mode < 2
            ? langQuestion(
                [t.decision, t.distractor, second.distractor],
                [0],
                i + variant,
              )
            : langQuestion(
                [t.title, second.title, third.title],
                [0],
                i + variant,
              );
      }
      questions.push({
        id: [
          sessionId,
          "mining-v2",
          pool.id,
          rule.difficulty,
          rule.kind,
          i,
        ].join("-"),
        poolKey: pool.id,
        difficulty: rule.difficulty,
        kind: rule.kind,
        prompt: prompt[0]!,
        promptVi: prompt[1]!,
        definition: defs[0]!,
        definitionVi: defs[1]!,
      });
    }
    if (rule.difficulty === "HARD") {
      questions.push({
        id: [sessionId, "mining-v2", pool.id, "workshop"].join("-"),
        poolKey: pool.id,
        difficulty: rule.difficulty,
        kind: rule.kind,
        prompt: workshop.scenario[0] + "\n\n" + workshop.check[0],
        promptVi: workshop.scenario[1] + "\n\n" + workshop.check[1],
        definition: {
          options: workshop.options.map(([en]) => en),
          correct: [0],
        },
        definitionVi: {
          options: workshop.options.map(([, vi]) => vi),
          correct: [0],
        },
      });
    }
  }
  if (!hasRotationCapacity(blueprint, questions))
    throw new Error("Data Mining rotation is incomplete");
  return { blueprint, questions };
}
