import { foundations } from "./foundations";
import { visualization } from "./visualization";
import { modeling } from "./modeling";
import { validation } from "./validation";
import { applications } from "./applications";
import { renderTable, workedTables } from "./examples";
import { workedFigureKey } from "./figures";
import { practiceSetup } from "./practice";
import { t, type Pair, type Section, type Topic } from "./types";

export const sections = [
  ...foundations,
  visualization,
  ...modeling,
  ...validation,
  ...applications,
];
export const courseId = "data-mining";
export const prefix = courseId + "-";
type Lang = 0 | 1;
type Part = { heading: string; body: string };

export type Session = {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  titleVi: string | null;
  type: string;
  assessmentKind: string | null;
  content: string | null;
  contentVi: string | null;
};

const names = {
  instructions: t("Try it yourself", "Tự luyện tập"),
  reading: t("Readings and sources", "Tài liệu đọc và nguồn"),
  applications: t("Worked examples and checks", "Ví dụ và bài kiểm tra nhanh"),
  proof: t("Read the result", "Đọc và giải thích kết quả"),
  method: t("Method and evidence", "Phương pháp và bằng chứng"),
  task: t("Your task", "Nhiệm vụ của bạn"),
  before: t("Before graded review", "Trước khi làm bài ôn tập tính điểm"),
};

function split(body: string): Part[] {
  const parts: Part[] = [];
  let heading = "";
  let lines: string[] = [];
  let fence: string | undefined;
  let answer = false;
  const flush = () => {
    if (heading || lines.some((line) => line.trim()))
      parts.push({ heading, body: lines.join("\n").trim() });
    lines = [];
  };
  for (const line of body.split(/\r?\n/)) {
    const mark = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (
        mark &&
        mark[1]![0] === fence[0] &&
        mark[1]!.length >= fence.length &&
        !mark[2]!.trim()
      )
        fence = undefined;
    } else if (mark) fence = mark[1];
    else if (line === "::reading-answer") answer = true;
    else if (line === "::end-reading-answer") answer = false;
    else if (!answer) {
      const next = /^#{2,3} (.+)$/.exec(line);
      if (next) {
        flush();
        heading = next[1]!;
        continue;
      }
    }
    lines.push(line);
  }
  flush();
  return parts;
}

const heading = (title: string, level = 2) => "#".repeat(level) + " " + title;
const exact = (pair: Pair, value: string, lang: Lang) => value === pair[lang];
const matches = (pairs: readonly Pair[], value: string, lang: Lang) =>
  pairs.some((pair) => exact(pair, value, lang));
const join = (...items: readonly (string | undefined | false)[]) =>
  items
    .filter((s): s is string => typeof s === "string" && !!s.trim())
    .join("\n\n");

const bridge = (use: string, check: string) => use + " " + check;

function link(row: Session, lang: Lang, title?: string) {
  return (
    "[" +
    (title ?? (lang ? row.titleVi : row.title)) +
    "](/courses/" +
    courseId +
    "/sessions/" +
    row.id +
    ")"
  );
}

const sources = [
  t("Assigned reading and data", "Tài liệu đọc và dữ liệu"),
  t("Read in the textbook", "Đọc trong giáo trình"),
  t("Read before the case", "Đọc trước khi xem tình huống"),
  t("Related reading", "Đọc thêm (tiếng Anh)"),
  t("Further reading", "Đọc thêm (tiếng Anh)"),
  t("Sources and further reading", "Nguồn số liệu và tài liệu đọc thêm"),
];
const practiceHeadings = [
  names.instructions,
  t("Practice and discussion", "Tự luyện và thảo luận"),
  t("Try it before opening the solution", "Tự làm trước khi xem lời giải"),
];
const exampleHeadings = [
  t("Worked comparison", "Ví dụ đối chiếu"),
  t("Worked example", "Ví dụ có lời giải"),
  t("The decision", "Tình huống cần xử lý"),
  t("How to analyze it", "Cách phân tích"),
  t("Limits on the conclusion", "Điều kiện để kết luận"),
];
const oldTheoryHeadings = [
  t("Concept", "Khái niệm"),
  t("Apply the method", "Cách áp dụng"),
  t("Limits", "Giới hạn"),
  t("Concept and method", "Khái niệm và cách làm"),
  t("Definition and scope", "Định nghĩa và phạm vi"),
  t("How it works", "Cơ chế và cách áp dụng"),
  t("Advantages and limits", "Ưu điểm và giới hạn"),
];
const legacyDetails: Record<string, readonly Pair[]> = {
  grain: [t("How it works", "Cơ chế và cách áp dụng")],
  distribution: [],
  scatter: [],
  "time-plots": [],
  encoding: [],
  pca: [],
  scale: [],
  matrix: [],
  holdout: [],
  "text-evaluation": [],
};
const isDirective = (body: string) =>
  /^::(?:reading-figure|study-lab|model-clinic-lab|mining-viz) /m.test(body);
const unique = (texts: string[]) => [...new Set(texts.filter(Boolean))];
const resources = (parts: Part[]) => unique(parts.map(({ body }) => body));
const paragraphs = (s: string) =>
  s.split(/\n{2,}/).filter((part) => part.trim());

function conceptBody(
  parts: Part[],
  topic: Topic,
  sibling: Session | undefined,
  lang: Lang,
) {
  const theory: string[] = [];
  const application: string[] = [];
  const reading: Part[] = [];
  const checks: Part[] = [];
  let state: "expanded" | "legacy" | "clinic" = "legacy";
  const wasExpanded = parts[0]?.heading.startsWith(
    lang ? "Từ lý thuyết đến phân tích:" : "Theory in practice:",
  );
  let inCase = false;
  let droppedDuplicateIntro = false;
  let cases = 0;
  for (const [i, part] of parts.entries()) {
    const { heading: h, body } = part;
    if (!body) {
      if (h.startsWith(lang ? "Phân tích mô hình:" : "Model clinic:")) {
        state = "clinic";
        inCase = false;
      }
      if (
        matches(
          [t("Additional examples and notes", "Ví dụ và ghi chú bổ sung")],
          h,
          lang,
        )
      ) {
        state = "legacy";
        inCase = false;
        droppedDuplicateIntro = true;
      }
      continue;
    }
    if (i === 0 && wasExpanded) state = "expanded";
    if (matches(sources, h, lang)) {
      reading.push(part);
      continue;
    }
    if (matches(practiceHeadings, h, lang)) {
      checks.push(part);
      continue;
    }
    if (droppedDuplicateIntro) {
      droppedDuplicateIntro = false;
      if (!isDirective(body) && !body.includes("](")) continue;
    }
    const real =
      /^(?:Real case|Applied case|Tình huống thực|Tình huống ứng dụng):/.test(
        h,
      );
    const beginsCase = real || matches(exampleHeadings.slice(0, 3), h, lang);
    if (beginsCase) {
      inCase = true;
      cases += 1;
    }
    if (inCase) {
      application.push(
        join(
          real
            ? heading(h, 3)
            : beginsCase && cases > 1
              ? heading(
                  lang
                    ? "Đối chiếu với một tình huống khác"
                    : "Compare a second situation",
                  3,
                )
              : undefined,
          body,
        ),
      );
    } else if (isDirective(body)) {
      const layout = body.split(/\n{2,}/);
      const index = layout.findIndex(isDirective);
      if (index >= 0) {
        if (state !== "expanded" || !legacyDetails[topic.key])
          theory.push(...layout.slice(0, index));
        application.push(...layout.slice(index));
      }
    } else if (state === "legacy" && legacyDetails[topic.key]) {
      if (matches(legacyDetails[topic.key]!, h, lang)) theory.push(body);
    } else if (
      state === "expanded" ||
      state === "clinic" ||
      (i > 0 && (!matches(oldTheoryHeadings, h, lang) || parts.length > 8))
    ) {
      theory.push(body);
    }
  }
  const renderedChecks = checks.map((part, index) =>
    join(
      heading(lang ? "Tự kiểm tra " + (index + 1) : "Check " + (index + 1), 3),
      part.body,
    ),
  );
  return join(
    heading(topic.title[lang]),
    topic.explanation[lang],
    ...unique(theory),
    bridge(topic.use[lang], topic.check[lang]),
    topic.key === "wrappers"
      ? "::reading-figure mining-revision-feature-search"
      : undefined,
    topic.key === "weights"
      ? "::reading-figure mining-revision-weight-boundary"
      : undefined,
    application.length || checks.length
      ? heading(names.applications[lang])
      : undefined,
    ...unique(application),
    ...renderedChecks,
    sibling &&
      (lang
        ? "Sang " +
          link(sibling, lang, "ví dụ tính từng bước") +
          " để đối chiếu cách làm trên bộ số liệu khác."
        : "Continue with the " +
          link(sibling, lang, "step-by-step worked example") +
          " to check the method on different inputs."),
    reading.length ? heading(names.reading[lang]) : undefined,
    ...resources(reading),
  );
}

function openingBody(
  parts: Part[],
  section: Section,
  rows: Session[],
  lang: Lang,
) {
  const core = rows.filter(
    (row) =>
      (row.id.includes("-textbook-") && !row.id.endsWith("-practice-v1")) ||
      row.id.endsWith("-concept"),
  );
  const practices = rows.filter(
    (row) =>
      row.id.endsWith("-code") || row.id.endsWith("-chapter-practice-v1"),
  );
  const assigned = parts.filter(
    ({ body }) =>
      /\.pdf\)|\*\*(?:Textbook sequence|Trình tự|Mạch giáo trình|Theo giáo trình)/i.test(
        body,
      ) && !isDirective(body),
  );
  const illustrated = parts.filter(({ body }) => isDirective(body));
  return join(
    heading(section.question[lang]),
    section.opening[lang],
    section.sequence[lang],
    ...resources(illustrated),
    heading(lang ? "Các bài cần học theo thứ tự" : "Read in this order"),
    core.map((row) => "- " + link(row, lang)).join("\n"),
    heading(lang ? "Từ bài đọc sang thực hành" : "From reading to practice"),
    section.workshop[lang],
    practices.map((row) => "- " + link(row, lang)).join("\n"),
    section.review[lang],
    heading(names.reading[lang]),
    ...resources(assigned),
    ...(section.key === "workflow"
      ? [
          lang
            ? "Cần biết đọc bảng và thống kê mô tả cơ bản. Bài thực hành dùng bảng tính và [Weka Explorer](https://ml.cms.waikato.ac.nz/weka/downloading.html); không yêu cầu lập trình."
            : "You should be able to read a table and use basic descriptive statistics. The workshops use a spreadsheet and [Weka Explorer](https://ml.cms.waikato.ac.nz/weka/downloading.html); programming is not required.",
        ]
      : []),
  );
}

const stockLead = [
  t(
    "Read the model before the worked example",
    "Đọc cơ chế trước khi xem ví dụ",
  ),
  t("Set up the comparison", "Chuẩn bị phép so sánh"),
  t(
    "Explain the result before opening the trace",
    "Tự giải thích trước khi xem lời giải từng bước",
  ),
  t(
    "Predict what the changed input will do",
    "Dự đoán đầu vào thay đổi sẽ làm gì",
  ),
];

function activityBody(
  parts: Part[],
  row: Session,
  section: Section,
  topic: Topic | undefined,
  related: Session | undefined,
  lang: Lang,
) {
  const id = row.id.slice(prefix.length);
  const worked = id.endsWith("-worked");
  const practice = id.endsWith("-practice") && !!topic;
  if (worked && topic) {
    const lead =
      parts[0] && matches(stockLead, parts[0].heading, lang)
        ? parts[0].body
        : "";
    const body = lead ? parts.slice(1) : parts;
    const title = t("Set up the worked example", "Thiết lập ví dụ có lời giải");
    const table = workedTables[section.key + "-" + topic.key];
    const figure = workedFigureKey.get(row.id);
    return join(
      heading(title[lang]),
      bridge(topic.explanation[lang], topic.use[lang]),
      // The first two original paragraphs are boilerplate; longer walkthroughs then introduce their actual case and download.
      ...paragraphs(lead).slice(2),
      ...body.map(({ heading: h, body: text }) =>
        join(h ? heading(h) : undefined, text),
      ),
      figure ? "::reading-figure " + figure : undefined,
      table ? renderTable(table, lang) : undefined,
      topic.check[lang],
    );
  }
  if (practice && topic) {
    const start = parts.map((part) =>
      matches(stockLead, part.heading, lang) &&
      !part.body.includes("::reading-answer") &&
      !isDirective(part.body)
        ? { heading: "", body: paragraphs(part.body).slice(2).join("\n\n") }
        : part,
    );
    return join(
      heading(names.method[lang]),
      practiceSetup[section.key + "-" + topic.key]?.[lang],
      topic.use[lang] +
        (related
          ? (lang
              ? " Nếu cần xem lại từng bước, mở "
              : " To revisit the steps, see the ") +
            link(related, lang, lang ? "ví dụ có lời giải" : "worked example") +
            "."
          : ""),
      ...start.map(({ heading: h, body }) =>
        join(
          h
            ? heading(matches(practiceHeadings, h, lang) ? names.task[lang] : h)
            : undefined,
          body,
        ),
      ),
    );
  }
  const chapterPractice = id.endsWith("-chapter-practice-v1");
  const kind = id.split("-").at(-1);
  const studio = id.includes("-uel-mining-");
  const guidance = chapterPractice
    ? section.review
    : studio
      ? ((
          {
            reading: t(
              "Work through the reference case before changing an input. The definitions and units tell you what the number means; the second case shows what changes when that one quantity moves.",
              "Làm tình huống chuẩn trước khi đổi đầu vào. Định nghĩa và đơn vị cho biết con số có nghĩa gì; tình huống thứ hai cho thấy điều gì xảy ra khi đại lượng đó thay đổi.",
            ),
            trace: t(
              "Audit the calculation rather than copying its last number. Follow the inputs through the formula, then use the second scenario to check the effect of changing one quantity. The code trace, if shown, is optional; the calculation can be checked in a spreadsheet.",
              "Kiểm tra từng bước thay vì chép con số cuối. Theo đầu vào qua công thức, rồi dùng tình huống thứ hai để kiểm tra tác động khi chỉ đổi một đại lượng. Nếu có mã minh họa, không bắt buộc chạy; có thể kiểm tra bằng bảng tính.",
            ),
            lab: t(
              "Make a prediction from the inputs before using the interactive model. Record what changed and what stayed fixed; then compare your prediction with the displayed output. Use the unchanged fields to explain why the result moved or stayed the same.",
              "Dự đoán từ đầu vào trước khi dùng mô hình tương tác. Ghi đại lượng nào đổi và đại lượng nào giữ nguyên, rồi so dự đoán với kết quả hiển thị. Dựa vào các trường không đổi để giải thích vì sao kết quả đổi hoặc không đổi.",
            ),
            practice: section.review,
            code: section.workshop,
          } as Record<string, Pair>
        )[kind ?? ""] ?? section.workshop)
      : id.endsWith("-decision-memo") || id.endsWith("-return-review-rule")
        ? section.workshop
        : (topic?.use ?? section.opening);
  const title = chapterPractice
    ? names.before
    : id.includes("-watch-")
      ? t("What the recording demonstrates", "Video minh họa điều gì")
      : id.endsWith("-decision-memo") || id.endsWith("-return-review-rule")
        ? t("Frame the recommendation", "Xác định cơ sở cho đề xuất")
        : studio && kind === "code"
          ? t(
              "Prepare for the spreadsheet or Weka workshop",
              "Chuẩn bị thực hành trên bảng tính hoặc Weka",
            )
          : names.method;
  const drop = (part: Part, i: number) =>
    i === 0 &&
    parts.length > 1 &&
    !isDirective(part.body) &&
    !part.body.includes("](") &&
    (chapterPractice ||
      matches(stockLead, part.heading, lang) ||
      (studio && ["code", "practice"].includes(kind ?? "")));
  return join(
    heading(title[lang]),
    guidance[lang],
    ...parts
      .filter((part, i) => !drop(part, i))
      .map(({ heading: h, body }, index) =>
        join(
          h
            ? heading(
                h,
                /^\d+\./.test(h) || (index === 0 && !chapterPractice) ? 3 : 2,
              )
            : undefined,
          body,
        ),
      ),
  );
}

function textbookBody(
  parts: Part[],
  section: Section,
  row: Session,
  rows: Session[],
  lang: Lang,
) {
  const first = rows.find((candidate) =>
    candidate.id.endsWith("-" + section.topics[0]!.key + "-concept"),
  );
  if (row.id.includes("-visualization-")) {
    const chartChoice: Topic = {
      key: "chart-choice",
      title: section.question,
      explanation: section.opening,
      use: section.sequence,
      check: section.review,
    };
    return conceptBody(parts, chartChoice, undefined, lang);
  }
  return join(
    heading(section.question[lang]),
    section.opening[lang],
    ...parts
      .filter(
        (part, index) =>
          part.body &&
          !matches(sources, part.heading, lang) &&
          (index !== 0 || isDirective(part.body) || part.body.includes("](")),
      )
      .map((part, i) =>
        join(
          i && part.heading ? heading(part.heading, 3) : undefined,
          part.body,
        ),
      ),
    first &&
      (lang ? "Sau bài này, đọc " : "Next, apply these distinctions in ") +
        link(first, lang) +
        ".",
    ...parts
      .filter((part) => matches(sources, part.heading, lang))
      .map((part) => join(heading(names.reading[lang]), part.body)),
  );
}

function assessmentBody(row: Session, section: Section, lang: Lang) {
  const midterm = row.assessmentKind === "MIDTERM";
  const final = row.assessmentKind === "FINAL";
  const coverage = midterm
    ? sections.slice(0, 6)
    : final
      ? sections
      : [section];
  return join(
    heading(
      lang ? "Kiến thức cần vận dụng" : "What the assessment asks you to do",
    ),
    midterm
      ? t(
          "The midterm connects the first six sections. Read a scenario as a chain: define the task, prepare comparable records, inspect them visually, then decide what features, similarity rules and validation design are defensible.",
          "Bài giữa kỳ kết nối sáu phần đầu. Đọc tình huống theo trình tự: xác định bài toán, chuẩn bị các bản ghi có thể so sánh, kiểm tra trực quan, rồi chọn đặc trưng, cách đo tương đồng và thiết kế xác thực có cơ sở.",
        )[lang]
      : final
        ? t(
            "The final covers the whole course. In addition to choosing a method, be ready to explain what the evaluation can establish and what missing coverage, shifted data or language-specific errors prevent you from claiming.",
            "Bài cuối kỳ bao quát toàn khóa. Ngoài chọn phương pháp, cần giải thích phép đánh giá cho biết điều gì và việc thiếu dữ liệu, đổi phân bố hoặc lỗi theo ngôn ngữ giới hạn kết luận ra sao.",
          )[lang]
        : t(
            "Check that you can explain your reasoning under a changed scenario, not just recall the example numbers. Work through the untimed chapter practice first, then use the graded review to check the same ideas with different inputs.",
            "Hãy chắc rằng bạn giải thích được cách suy luận khi tình huống thay đổi, không chỉ nhớ con số trong ví dụ. Làm bài tự luyện không giới hạn giờ trước, rồi dùng bài ôn tập tính điểm để kiểm tra cùng kiến thức với dữ kiện khác.",
          )[lang],
    coverage
      .map((item) => "- **" + item.question[lang] + ":** " + item.review[lang])
      .join("\n"),
  );
}

export function revisedMiningBody(
  row: Session,
  all: readonly Session[],
  lang: Lang,
) {
  const section = sections.find((item) => prefix + item.key === row.moduleId);
  if (!section) throw new Error("Unknown Data Mining section: " + row.moduleId);
  const source = (lang ? row.contentVi : row.content)?.trim();
  if (!source)
    throw new Error("Missing bilingual Data Mining source: " + row.id);
  const rows = all.filter((candidate) => candidate.moduleId === row.moduleId);
  const suffix = row.id.slice(row.moduleId.length + 1);
  const topic = section.topics.find((item) =>
    [
      item.key + "-concept",
      item.key + "-worked",
      item.key + "-practice",
    ].includes(suffix),
  );
  const parts = split(source);
  let body: string;
  if (row.assessmentKind) body = assessmentBody(row, section, lang);
  else if (row.type === "LESSON_INTRODUCTION")
    body = openingBody(parts, section, rows, lang);
  else if (suffix.endsWith("-concept") && topic)
    body = conceptBody(
      parts,
      topic,
      rows.find(
        (candidate) =>
          candidate.id === row.moduleId + "-" + topic.key + "-worked",
      ),
      lang,
    );
  else if (suffix.startsWith("textbook-") && !suffix.endsWith("-practice-v1"))
    body = textbookBody(parts, section, row, rows, lang);
  else
    body = activityBody(
      parts,
      row,
      section,
      topic,
      rows.find(
        (candidate) =>
          candidate.id === row.moduleId + "-" + topic?.key + "-worked",
      ),
      lang,
    );
  return body;
}
