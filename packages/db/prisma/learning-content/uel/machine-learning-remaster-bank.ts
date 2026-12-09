import { createHash } from "node:crypto";
import {
  hasRotationCapacity,
  slotKey,
  validRules,
  type BankQuestion,
  type Rule,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import {
  mlCasework,
  mlFence,
  mlFunction,
  type ModelCaseKey,
} from "./machine-learning-remaster";
import type { ModelCase } from "./machine-learning-remaster-types";

const originalLines: Record<ModelCaseKey, readonly string[]> = {
  learning: Array(4).fill("return [train, held_out]"),
  linear: Array(4).fill(
    "return [round(y_mean + slope*(x - x_mean), 4) for x in test]",
  ),
  logistic: Array(4).fill("result.append([round(p, 4), int(p >= threshold)])"),
  neighbors: [
    ...Array(3).fill("chosen = sorted(rows, key=distance)[:k]"),
    "out.append(int(2*sum(label for _, _, label in chosen) > k))",
  ],
  bayes: [
    "weight = len(group)/len(rows)",
    "weight *= (match+1)/(len(group)+2)",
    "weight *= (match+1)/(len(group)+2)",
    "return [int(score(1, q) > score(0, q)) for q in queries]",
  ],
  svm: [
    "predicted = 1 if score >= 0 else -1",
    ...Array(3).fill("violations += y*score < 1"),
  ],
  trees: [
    "left = [y for x, y in rows if x <= t]\n    right = [y for x, y in rows if x > t]",
    "value = (len(left)*impurity(left)+len(right)*impurity(right))/len(rows)",
    "if value < loss - 1e-12:\n        best, loss = t, value",
    "return best",
  ],
  ensembles: [
    "if index not in seen:\n            votes[index].append(prediction)",
    ...Array(3).fill(
      "return [int(2*sum(v) > len(v)) if v else None for v in votes]",
    ),
  ],
};

export function modelMistake(key: ModelCaseKey, index: number) {
  const plan: ModelCase = mlCasework[key];
  const line = originalLines[key][index]!;
  if (!plan.solution.includes(line))
    throw new Error(`Unknown code line: ${key}/${index}`);
  return plan.solution.replace(line, plan.mistakes[index]![0]);
}

const rotation = ["A", "B", "C"] as const;
const showFunction = (body: string) => mlFence(mlFunction(body));

const newInputs: Record<ModelCaseKey, readonly unknown[]> = {
  learning: [
    [
      11,
      [
        ["K", 10, 11],
        ["M", 2, 3],
        ["N", 12, 14],
      ],
    ],
    [
      4,
      [
        ["G", 4, 4],
        ["F", 3, 3],
      ],
    ],
    [
      8,
      [
        ["J", 2, 8],
        ["A", 9, 10],
        ["T", 6, 7],
      ],
    ],
    [
      12,
      [
        ["D", 10, 10],
        ["B", 11, 11],
        ["E", 13, 14],
      ],
    ],
    [
      1,
      [
        ["C", 1, 9],
        ["X", 1, 11],
      ],
    ],
  ],
  linear: [
    [
      [
        [1, 2],
        [4, 5],
        [6, 7],
      ],
      [1, 7],
    ],
    [
      [
        [2, 6],
        [2, 10],
      ],
      [2, 5],
    ],
    [
      [
        [1, 9],
        [2, 6],
        [4, 0],
      ],
      [2],
    ],
    [
      [
        [0, 5],
        [3, 5],
        [5, 5],
      ],
      [1, 3],
    ],
    [
      [
        [1, 2],
        [3, 2],
        [4, 5],
      ],
      [],
    ],
  ],
  logistic: [
    [0, -1, 0.5, [0, 1, 2]],
    [1, 2, 0.6, [-1, 0, 1]],
    [-2, 1, 0.75, [-3, 0, 4]],
    [0, 0, 0.5, [7]],
    [-10, 2, 0.45, [2, 5]],
  ],
  neighbors: [
    [
      1,
      [5, 1],
      [
        [2, 0, 1],
        [0, 1, 0],
      ],
      [[0, 0]],
    ],
    [
      2,
      [1, 3],
      [
        [0, 0, 1],
        [2, 0, 0],
        [1, 1, 1],
      ],
      [[1, 0]],
    ],
    [
      1,
      [3, 2],
      [
        [0, 0, 0],
        [1, 0, 1],
      ],
      [[1, 0]],
    ],
    [
      3,
      [1, 1],
      [
        [0, 0, 1],
        [1, 0, 0],
        [2, 0, 0],
      ],
      [[0, 0]],
    ],
    [
      2,
      [3, 5],
      [
        [0, 0, 0],
        [0, 0, 1],
      ],
      [
        [0, 0],
        [3, 5],
      ],
    ],
  ],
  bayes: [
    [
      [
        [0, 1, 0],
        [1, 0, 1],
      ],
      [[1, 1]],
    ],
    [
      [
        [0, 1, 1],
        [0, 1, 1],
        [0, 1, 0],
      ],
      [[0, 1]],
    ],
    [
      [
        [0, 0, 0],
        [0, 1, 0],
        [0, 1, 1],
      ],
      [[1, 0]],
    ],
    [
      [
        [1, 0, 0],
        [1, 1, 0],
        [1, 1, 1],
      ],
      [
        [1, 0],
        [1, 1],
      ],
    ],
    [
      [
        [1, 1, 0],
        [0, 0, 1],
        [1, 0, 1],
      ],
      [
        [0, 0],
        [0, 1],
      ],
    ],
  ],
  svm: [
    [
      [2],
      0,
      [
        [[0], 1],
        [[1], -1],
      ],
    ],
    [
      [1, 2],
      -1,
      [
        [[0, 1], 1],
        [[1, 0], -1],
      ],
    ],
    [
      [0],
      -1,
      [
        [[4], -1],
        [[2], 1],
      ],
    ],
    [
      [1],
      0,
      [
        [[0.25], 1],
        [[1], 1],
      ],
    ],
    [
      [0.5],
      0.5,
      [
        [[-1], -1],
        [[1], 1],
      ],
    ],
  ],
  trees: [
    [
      [
        [0, 0],
        [1, 0],
        [2, 1],
      ],
      [1, 0],
    ],
    [
      [
        [0, 1],
        [0, 0],
        [1, 1],
        [2, 0],
      ],
      [0, 1, 2],
    ],
    [
      [
        [1, 1],
        [2, 0],
        [3, 0],
      ],
      [0, 3],
    ],
    [
      [
        [1, 1],
        [2, 0],
        [3, 1],
      ],
      [2, 1],
    ],
    [
      [
        [1, 0],
        [2, 1],
        [4, 0],
        [6, 0],
      ],
      [1, 2, 4],
    ],
  ],
  ensembles: [
    [
      2,
      [
        [[0], [1, 1]],
        [[1], [0, 1]],
      ],
    ],
    [
      1,
      [
        [[0, 0], [1]],
        [[0], [0]],
      ],
    ],
    [
      2,
      [
        [[], [0, 0]],
        [[], [1, 0]],
        [[], [1, 1]],
      ],
    ],
    [
      2,
      [
        [[1], [1, 1]],
        [[1], [0, 1]],
      ],
    ],
    [
      3,
      [
        [[0], [1, 0, 1]],
        [[2], [1, 1, 0]],
      ],
    ],
  ],
};

export function machineLearningBank(
  sessionId: string,
  original: readonly Rule[],
) {
  const prefix = "machine-learning-";
  const blueprint = original.map((rule) => ({
    ...rule,
    kind: "SINGLE_CHOICE" as const,
  }));
  const questions: BankQuestion[] = [];
  const generated = new Set<string>();
  for (const rule of blueprint) {
    const poolKey = rule.poolKey;
    const key = poolKey?.startsWith(prefix) ? poolKey.slice(prefix.length) : "";
    if (!Object.hasOwn(mlCasework, key))
      throw new Error(`Unknown Machine Learning pool: ${poolKey}`);
    const section = key as ModelCaseKey;
    const plan: ModelCase = mlCasework[section];
    const slot = slotKey(rule);
    if (generated.has(slot)) continue;
    generated.add(slot);
    const hard = rule.difficulty === "HARD";
    const easy = rule.difficulty === "EASY";

    for (const [bug, [, why]] of plan.mistakes.entries()) {
      const other = (bug + 1) % plan.mistakes.length;
      const third = (bug + 2) % plan.mistakes.length;
      const inputs = [
        ...plan.examples.map(([input]) => input),
        ...newInputs[section],
      ];
      for (const [sampleIndex, input] of inputs.entries()) {
        const correct = (bug + sampleIndex + (hard ? 1 : 0)) % 3;
        const ordered = [
          modelMistake(section, easy ? bug : other),
          modelMistake(section, third),
        ];
        ordered.splice(
          correct,
          0,
          easy ? plan.solution : modelMistake(section, bug),
        );
        const make = (lang: 0 | 1) => {
          const instruction = hard
            ? lang
              ? "Lỗi nào trong hàm có thể làm kết quả sai khi thay dữ liệu?"
              : "Which defect in this function can cause incorrect results on valid but different data?"
            : easy
              ? lang
                ? "Chọn hàm tuân theo yêu cầu cho cả dữ liệu mẫu và các trường hợp biên."
                : "Choose the function that follows the specification for the example and the boundary cases."
              : lang
                ? `Người đọc mã nhận xét: “${why[1]}” Họ đang nói về hàm nào?`
                : `A reviewer notes: “${why[0]}” Which function has that problem?`;
          return [
            plan.task[lang],
            lang
              ? "Ví dụ về cấu trúc dữ liệu đầu vào:"
              : "Example of the input structure:",
            mlFence(`# ${JSON.stringify(input)}`),
            instruction,
            hard
              ? showFunction(modelMistake(section, bug))
              : ordered
                  .map(
                    (body, index) =>
                      `${rotation[index]}.\n\n${showFunction(body)}`,
                  )
                  .join("\n\n"),
          ].join("\n\n");
        };
        const options = (lang: 0 | 1) => {
          if (!hard) return [...rotation];
          const labels = [
            plan.mistakes[other]![1][lang],
            plan.mistakes[third]![1][lang],
          ];
          labels.splice(correct, 0, why[lang]);
          return labels;
        };
        const id = createHash("sha256")
          .update(
            JSON.stringify([
              "ml-remaster-v1",
              sessionId,
              slot,
              bug,
              sampleIndex,
            ]),
          )
          .digest("hex")
          .slice(0, 32);
        questions.push({
          id,
          kind: rule.kind,
          difficulty: rule.difficulty,
          poolKey,
          prompt: make(0),
          promptVi: make(1),
          definition: { correct: [correct], options: options(0) },
          definitionVi: { correct: [correct], options: options(1) },
        });
      }
    }
  }
  if (!validRules(blueprint) || !hasRotationCapacity(blueprint, questions))
    throw new Error(
      `Insufficient rotated Machine Learning questions in ${sessionId}`,
    );
  return { questions, blueprint };
}
