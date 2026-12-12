import { b, courseFiles } from "./contract";
import { loadSqlite } from "./sql-coding";

type Exercise = {
  key: string;
  title: string;
  titleVi: string;
  content: string;
  contentVi: string;
  initialCode: string;
};

type Example = readonly [input: string, output: string];
export type AnalyticsNotebook = {
  exercise: Exercise;
  sample: Example;
  explanation: ReturnType<typeof b>;
  walkthrough?: ReturnType<typeof b>;
  placeholderIndent?: string;
  sql?: { placeholder: string; starterOutput: string };
  program: string;
};

export function analyticsNotebookProgram(
  plan: AnalyticsNotebook,
  solved: boolean,
) {
  const { exercise, program, placeholderIndent = "", sql } = plan;
  if (!sql)
    return (
      exercise.initialCode +
      "\n\n" +
      (solved ? program : `${placeholderIndent}raise NotImplementedError`)
    );

  const base = exercise.initialCode.replace(
    loadSqlite,
    "import sys\nimport sqlite3",
  );
  if (base === exercise.initialCode || !base.includes(sql.placeholder))
    throw new Error(`Unexpected SQLite starter for ${exercise.key}`);
  return solved ? base.replace(sql.placeholder, program) : base;
}

export type AnalyticsNotebookGroup = {
  moduleKey: string;
  filePrefix: string;
  multilineInput?: boolean;
  plans: readonly AnalyticsNotebook[];
};

export const jsonExample = (input: unknown, output: string): Example => [
  JSON.stringify(input, null, 2),
  output,
];

export const analyticsNotebookPath = (
  group: AnalyticsNotebookGroup,
  key: string,
  lang: 0 | 1,
  solution = false,
) =>
  `${courseFiles}/${group.filePrefix}-${key.slice("code-".length)}${solution ? "-solution" : ""}-${lang ? "vi" : "en"}.ipynb`;

export function analyticsNotebookSupport(
  groups: readonly AnalyticsNotebookGroup[],
  moduleId: string,
  id: string,
  starter: string | null,
  body: string,
  lang: 0 | 1,
) {
  const group = groups.find(
    ({ moduleKey }) => moduleId === `large-scale-data-analytics-${moduleKey}`,
  );
  if (!group) return body;
  const plan = group.plans.find(
    ({ exercise }) => id === `${moduleId}-${exercise.key}`,
  );
  if (
    !plan ||
    body !== (lang ? plan.exercise.contentVi : plan.exercise.content) ||
    starter !== plan.exercise.initialCode
  )
    return body;
  const path = analyticsNotebookPath(group, plan.exercise.key, lang);
  const solution = analyticsNotebookPath(group, plan.exercise.key, lang, true);
  return [
    body,
    lang
      ? `[Tải notebook thực hành](${path}) để mở trong Jupyter Notebook. Tệp có dữ liệu mẫu, kết quả cần in và phần mã khởi đầu của bài. Sau khi chạy đúng mẫu, gõ phần xử lý vào chỗ tương ứng trên Learn, không đưa mã cấp dữ liệu thử vào trình chấm.`
      : `[Download the practice notebook](${path}) and open it in Jupyter Notebook. It includes sample data, expected output and the exercise starter. After passing the sample, type your processing logic into the matching part of the Learn editor without the notebook's test harness.`,
    "::reading-answer",
    plan.explanation[lang],
    lang
      ? `[Tải notebook lời giải](${solution})`
      : `[Download the solution notebook](${solution})`,
    "::end-reading-answer",
  ].join("\n\n");
}
