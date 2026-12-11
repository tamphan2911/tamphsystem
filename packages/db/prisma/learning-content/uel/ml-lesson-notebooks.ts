import {
  companionLink,
  companionPath,
  mlCompanion,
} from "../coding-companions";
import { mlCoreNotebookCode } from "./ml-core-notebook-code";
import { mlInheritedSections, mlInheritedUpdates } from "./ml-inherited";
import type { MlInheritedCase } from "./ml-inherited-learning";
import {
  mlTeaching,
  mlTeachingUpdates,
  type MlTeachingKey,
} from "./ml-teaching";
import type { Text } from "./types";

type Run = {
  code: string;
  expected: string;
};
type Plan = {
  key: string;
  title: Text;
  concept: Text;
  workedNote: Text;
  task: Text;
  answer: Text;
  source?: string;
  setup: string;
  worked: Run;
  starter: string;
  solution: Run;
};

const practiceSteps: Record<string, string> = {
  "learning-paradigms": "assert result[1] == 0 and result[-1] is None",
  "learning-generalization": "assert result[1][1] < result[1][0]",
  "linear-arima-context": `assert result[0] == compare_forecasts([15, 13, 11, 9, 6, 0], 3)[0]
assert result[1][1] < result[1][0]`,
  "linear-capm-example": "assert result[1] is None",
  "logistic-log-odds": `from math import isclose

probabilities = [row[-1] for row in result]
changes = [round(100 * (b - a), 2) for a, b in zip(probabilities, probabilities[1:])]
odds = [exp(-2 + 0.5 * x) for x in (0, 2, 4)]
assert isclose(odds[1] / odds[0], odds[2] / odds[1])
print(changes)`,
  "logistic-fit-logistic": `assert result[-1] > result[0]
assert max((1000 * x if label == 0 else -1000 * x, x)
           for x, label in [(-1, 0), (0, 1), (1, 0), (2, 1)])[1] == 1`,
  "neighbors-example-based": `training = [('D',9,0),('C',6,1),('B',3,1),('A',2,0)]
assert [neighbors_report(training, q, 3, 3) for q in (6, 13)] == result`,
  "neighbors-vote":
    "assert result[0][1][1] is None and result[1][0][1] != result[1][1][1]",
  "neighbors-tuning": "assert result[1:] == (3, 3, False)",
  "bayes-independence": "assert result[1][0] is None",
  "bayes-variants": "assert result[1][0] != 0.5 and result[1][1] == 0.5",
  "svm-soft-margin":
    "assert all(first[1] < second[1] for first, second in result)",
  "svm-kernel":
    "assert all(left < 0 == center < right for left, center, right in result)",
  "svm-svm-evaluation": "assert result[0][1] < result[0][0]",
  "trees-split": `best = min(result, key=lambda row: row[-1])[0]
balances = [1, 2, 3, 4, 6]
assert min(sum(x <= best for x in balances), sum(x > best for x in balances)) >= 2`,
  "trees-pruning": "assert result == (['middle', 'small'], 'small')",
  "ensembles-bagging": "assert result[0][2] == result[1][2]",
  "ensembles-feature-sampling": `assert result == ["balance", None, "region"]
assert select_features([{"balance":12,"delay":0,"region":0}], [["delay","balance"]]) == ["balance"]`,
};

// Stage the same local fixture that the lesson assigns, rather than silently substituting inline data.
const channelSolution = `from collections import defaultdict
import csv

channels = defaultdict(list)
with open("channel-reviews.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        value = row["outcome"]
        channels[row["channel"]].append(int(value) if value != "" else None)
print([summarize(channels[channel]) for channel in sorted(channels)])`;

function inheritedPlan(key: string, lesson: MlInheritedCase): Plan {
  const csv =
    /\]\((\/course-materials\/practice\/machine-learning\/[^)]+\.csv)\)/.exec(
      lesson.task[0],
    )?.[1];
  const file = csv?.split("/").at(-1);
  const setup = lesson.code;
  const starter = file
    ? `import csv\n\nfilename = "${file}"\n# TODO`
    : `# ${lesson.alternate}\n# TODO`;
  const solution =
    key === "learning-sources" ? channelSolution : lesson.practiceCode;
  return {
    key: key + "-lesson",
    title: lesson.title,
    concept: lesson.concept,
    workedNote: lesson.scenario,
    task: lesson.task,
    answer: lesson.answer,
    source: csv,
    setup,
    worked: { code: `print(${lesson.sample})`, expected: lesson.sampleOutput },
    starter,
    solution: {
      code:
        solution ??
        `result = ${lesson.alternate}\nprint(result)\n${practiceSteps[key] ?? ""}`.trimEnd(),
      expected:
        lesson.expected +
        (key === "logistic-log-odds" ? "\n[14.97, 23.11]" : ""),
    },
  };
}

function corePlan(key: MlTeachingKey): Plan {
  const unit = mlTeaching[key];
  const code = mlCoreNotebookCode[key];
  const task = (lang: 0 | 1) =>
    [
      unit.worksheet.setup[lang],
      ...unit.worksheet.tasks.map(
        (instruction, i) => `${i + 1}. ${instruction[lang]}`,
      ),
    ].join("\n\n");
  return {
    key: key + "-core",
    title: unit.title,
    concept: unit.problem,
    workedNote: unit.steps[0]!,
    task: [task(0), task(1)],
    answer: [
      unit.worksheet.checks.map((check) => check[0]).join("\n\n"),
      unit.worksheet.checks.map((check) => check[1]).join("\n\n"),
    ],
    setup: code.functions,
    worked: { code: code.worked, expected: code.workedOutput },
    starter: code.inputs + "\n# TODO",
    solution: {
      code: code.inputs + "\n\n" + code.practice,
      expected: code.expected,
    },
  };
}

export const mlLessonNotebooks = [
  ...Object.entries(mlInheritedSections).flatMap(([section, lessons]) =>
    Object.entries(lessons).map(([topic, lesson]) =>
      inheritedPlan(section + "-" + topic, lesson),
    ),
  ),
  ...(Object.keys(mlTeaching) as MlTeachingKey[]).map(corePlan),
];

export const mlLessonCompanion = ({ key }: Plan) => mlCompanion(key);
export function mlNotebookTask(plan: Plan, lang: 0 | 1) {
  const body = plan.task[lang].replaceAll(
    "](/course-materials/",
    "](https://learn.tamph.com/course-materials/",
  );
  return plan.source
    ? [
        body,
        lang
          ? `Đặt tệp \`${plan.source.split("/").at(-1)}\` cùng thư mục với notebook. Không cần tải tệp để chạy phần ví dụ ở trên.`
          : `Keep \`${plan.source.split("/").at(-1)}\` in the notebook folder. You do not need it for the worked example above.`,
      ].join("\n\n")
    : body;
}

export function mlNotebookLessonUpdates() {
  const inherited = Object.keys(mlInheritedSections).flatMap((key) =>
    mlInheritedUpdates(key as keyof typeof mlInheritedSections),
  );
  const base = [...inherited, ...mlTeachingUpdates()];
  const byId = new Map(base.map((row) => [row.id, row]));
  return mlLessonNotebooks.flatMap((plan) => {
    const core = plan.key.endsWith("-core");
    const key = plan.key.slice(0, core ? -"-core".length : -"-lesson".length);
    const stem = core
      ? `${key}-${mlTeaching[key as MlTeachingKey].concept}`
      : key;
    return (["worked", "practice"] as const).map((role) => {
      const row = byId.get("machine-learning-" + stem + "-" + role)!;
      const comp = mlLessonCompanion(plan);
      const render = (lang: 0 | 1) => {
        const body = lang ? row.contentVi : row.content;
        const link = companionLink(comp, lang);
        const starter = [
          [
            link,
            lang
              ? "Mở bằng Jupyter Notebook. Chạy phần ví dụ trước, rồi viết mã ở ô luyện tập."
              : "Open it in Jupyter Notebook. Run the worked example, then write code in the practice cell.",
          ].join(" "),
          ...(role === "practice" && plan.source
            ? [
                lang
                  ? "Đặt tệp CSV của bài cùng thư mục với notebook. Ví dụ mẫu ở ô đầu chạy được mà không cần tệp."
                  : "Place the assigned CSV in the notebook folder. The worked example runs without it.",
              ]
            : []),
        ].join("\n\n");
        if (role === "worked") {
          const exampleLink = `[${lang ? "Tải notebook của ví dụ" : "Download the worked example notebook"}](${companionPath(comp, lang)})`;
          const instructions = lang
            ? "Chạy hai ô mã đầu trong Jupyter Notebook để đối chiếu với ví dụ này. Ô cuối dành cho bài thực hành riêng của cùng chủ đề."
            : "Run the first two code cells in Jupyter Notebook to reproduce this example. The last cell is for the separate practice lesson on this topic.";
          const block = "\n\n" + exampleLink + " " + instructions;
          const beforePractice = core
            ? body.indexOf(
                lang ? "\n\n## Tự luyện tập" : "\n\n## Try it yourself",
              )
            : -1;
          return beforePractice < 0
            ? body + block
            : body.slice(0, beforePractice) +
                block +
                body.slice(beforePractice);
        }
        const document = core
          ? /\[([^\n]+)\]\(\/course-materials\/further-reading\/machine-learning-[^\n]+\.pdf\)/.exec(
              body,
            )?.[0]
          : undefined;
        const solution = [companionLink(comp, lang, true), document]
          .filter(Boolean)
          .join("\n\n");
        return (document ? body.replace(document + "\n\n", "") : body)
          .replace(
            "\n\n::reading-answer",
            "\n\n" + starter + "\n\n::reading-answer",
          )
          .replace(
            "\n\n::end-reading-answer",
            "\n\n" + solution + "\n\n::end-reading-answer",
          );
      };
      return {
        id: row.id,
        stock: row,
        content: render(0),
        contentVi: render(1),
      };
    });
  });
}
