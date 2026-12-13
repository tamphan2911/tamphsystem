import { companionLink, companionRoot, type Text } from "../../coding-companions";
import { node, p, type ReadingFigure } from "../../lesson-figures/model";
import { appliedRSections } from ".";
import { runsFor } from "./model";

export const appliedRCompanions = appliedRSections.flatMap((section) =>
  Object.entries(section.lessons).map(([slug, lesson]) => {
    const recipe = section.recipes[lesson.recipe]!;
    const runs = runsFor(section, slug);
    const prefix = "financial-software-r-" + section.key + "-";
    const ids = [prefix + section.key + "-" + slug, prefix + slug];
    if (slug === "practice") ids.push(prefix + "uel-finance-r-" + section.key + "-practice");
    const plan = { course: "r-finance", stem: "rstudio-" + section.key + "-" + slug, base: "r" };
    return { section, slug, lesson, recipe, runs, ids, plan };
  }),
);

const figureKey = (stem: string) => "structure-" + stem;
const setupNotes: Text = [
  "Keep the CSV filename unchanged in your R working directory (getwd()). Run the starter once, then edit only the settings to match the independent case.",
  "Giữ nguyên tên tệp CSV trong thư mục làm việc của R (xem bằng getwd()). Chạy tệp khởi đầu một lần rồi chỉ sửa các dòng thiết lập cho đúng với tình huống tự luyện.",
];
const referenceNotes: Text = [
  "The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.",
  "Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.",
];

export const appliedRCodeFigures = Object.fromEntries(
  appliedRCompanions.map((item): [string, ReadingFigure] => [
    figureKey(item.plan.stem),
    {
      kind: "flow",
      title: p("From the CSV to your comparison", "Từ tệp CSV đến kết quả đối chiếu"),
      caption: p("Only the settings change between the two scripts. The analysis and input file stay the same.", "Giữa hai lần chạy, chỉ các dòng thiết lập thay đổi. Tệp dữ liệu và cách tính giữ nguyên."),
      steps: [
        node(p("Read the data", "Đọc dữ liệu"), p(item.section.file, item.section.file)),
        node(p("Set the case", "Đặt tham số"), p("Compare the settings in the starter and the task.", "Đối chiếu thiết lập trong tệp khởi đầu với đề bài.")),
        node(p("Run the analysis", "Chạy phần phân tích"), item.recipe.read),
      ],
      inline: true,
      target: { id: item.ids[0]! },
    },
  ]),
);

const lines = (text: string) => text.split("\n").map((line) => "# " + line).join("\n");

export function appliedRScript(item: (typeof appliedRCompanions)[number], lang: 0 | 1, solution: boolean) {
  return [
    lines(item.lesson.title[lang]),
    lines((solution ? referenceNotes : setupNotes)[lang]),
    lines(item.recipe.method[lang]),
    solution ? item.runs.transfer : item.runs.worked,
    ...(solution ? [lines(item.lesson.interpret[lang])] : []),
  ].join("\n\n");
}

export function withAppliedRCompanion(id: string, body: string, lang: 0 | 1) {
  const item = appliedRCompanions.find(({ ids }) => ids.includes(id));
  if (!item || !body.includes(item.runs.worked)) return;
  if (!item.lesson.change.split("\n").every((setting) => body.includes("- `" + setting + "`"))) return;
  const practice = "\n\n" + (lang ? "## Tự luyện tập" : "## Try it yourself");
  const worked = "\n\n" + (lang ? "## Ví dụ có lời giải" : "## Worked example");
  const marker = "\n\n::reading-answer\n\n";
  const practiceStart = body.indexOf(practice);
  if (!body.includes(worked) || practiceStart < 0 || body.includes(companionRoot + "/r-finance/" + item.plan.stem)) return;
  const answer = body.indexOf(marker, practiceStart);
  if (answer < 0) return;
  return body
    .slice(0, answer)
    .concat([
      "", "",
      setupNotes[lang],
      "",
      companionLink(item.plan, lang),
      "",
      "::reading-answer",
      "",
      companionLink(item.plan, lang, true),
    ].join("\n"), "\n\n", body.slice(answer + marker.length))
    .replace(worked, "\n\n::reading-figure " + figureKey(item.plan.stem) + worked);
}
