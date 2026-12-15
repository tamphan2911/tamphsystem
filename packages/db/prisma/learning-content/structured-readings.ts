import type { Bilingual } from "../../../../apps/web/sites/learn/lib/economicsModels";
import { readingBlocks } from "../../../../apps/web/sites/learn/lib/readingBlocks";
import { example, type PracticeUnit } from "./applied-practice";
import { dataSciencePractice } from "./data-science-practice-units";
import { financePractice } from "./finance-practice-units";
import { structuredReadingFigures } from "./lesson-figures/structured-reading-figures";
import {
  pythonPractice,
  pythonChapterPractice,
} from "./reading-practice/python";
import { researchPractice } from "./reading-practice/research";
import { microPractice } from "./reading-practice/micro";
import { macroPractice } from "./reading-practice/macro";
import { practice, type PracticeBank } from "./reading-practice/model";
import {
  independentPractice,
  readingBody,
  readingHeadings,
  readingLimitsHeading,
  readingSection,
  type Locale,
  type ReadingPractice,
} from "./reading-structure";
import { readingVariationLabels } from "./reading-variation-labels";
import { readingSamples } from "./reading-samples";
import { studyLabCatalog } from "./studios";
import {
  studioReading,
  studioVariationHeading,
  type Studio,
} from "./studios/model";
import { completedUELCourses } from "./uel";
import { conceptReading, orientationReading } from "./uel/lessons";
import { outlineFor } from "./uel/outlines";

export const scienceCourseTitle = "Python for Data Science Masterclass";
const financeId = "introduction-to-python-in-finance";
const financeChapters = financePractice.map(({ key }) => key);
const sampleIds = new Set(readingSamples.map(({ id }) => id));
const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

export type ReadingRow = {
  id: string;
  content: string | null;
  contentVi: string | null;
  title: string;
  module: { id: string; order: number; course: { id: string; title: string } };
};

export function readingKey(lesson: ReadingRow) {
  if (sampleIds.has(lesson.id)) return null;
  const { course, order } = lesson.module;
  const studioPrefix = lesson.module.id + "-study-studios-v1-";
  // The section ID was generated in each database, but the studio suffix is stable.
  if (lesson.id.startsWith(studioPrefix)) {
    const suffix = lesson.id.slice(lesson.module.id.length + 1);
    if (course.id === financeId) return "python-finance-" + suffix;
    if (course.title === scienceCourseTitle)
      return "python-data-science-" + suffix;
  }
  if (!uuid.test(lesson.id)) return lesson.id;
  if (course.id === financeId && financeChapters[order - 1])
    return `python-finance-chapter-${financeChapters[order - 1]}`;
  if (
    course.title === scienceCourseTitle &&
    lesson.title === "Welcome to the Course"
  )
    return "python-data-science-welcome";
  return null;
}

const join = (...sections: (string | undefined)[]) =>
  sections.filter(Boolean).join("\n\n");
const newFigures = new Map(
  Object.entries(structuredReadingFigures).map(([key, { target }]) => [
    target.id,
    `::reading-figure ${key}`,
  ]),
);

// Locate only top-level lesson headings, not examples printed inside code.
function proseLines(markdown: string) {
  let fence: string | undefined;
  return markdown.split("\n").map((line) => {
    const delimiter = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (delimiter && delimiter[1]!.startsWith(fence) && !delimiter[2]!.trim())
        fence = undefined;
      return "";
    }
    if (delimiter) {
      fence = delimiter[1];
      return "";
    }
    return line;
  });
}

function cutTail(markdown: string, pattern: RegExp): [string, string] {
  const index = proseLines(markdown).findIndex((line) => pattern.test(line));
  if (index < 0) return [markdown.trim(), ""];
  const lines = markdown.split("\n");
  return [
    lines.slice(0, index).join("\n").trim(),
    lines.slice(index).join("\n").trim(),
  ];
}

const references = /^(?:## )?(?:Đọc thêm|Further reading)(?:\b|\s)/i;
const workedHeading =
  /^## (?:Worked example|Ví dụ từng bước|Ví dụ áp dụng|Ví dụ có lời giải)$/;
const variationHeading =
  /^## (?:Try a variation|Tự áp dụng|Explore the figure|Khám phá trên biểu đồ)$/;
const answerHeading = /^## (?:Check your reasoning|Đối chiếu lời giải)$/;
const conceptHeading = /^## (?:Concept and context|Khái niệm và bối cảnh)$/;
const duplicateLabs: Readonly<Record<string, string>> = {
  "microeconomics-markets-equilibrium": "microeconomics-markets-lab-market",
  "microeconomics-consumer-budget": "microeconomics-consumer-lab-budget",
  "microeconomics-competition-profit-output":
    "microeconomics-competition-lab-firm-cost",
  "microeconomics-monopoly-optimal-price":
    "microeconomics-monopoly-lab-monopoly",
  "microeconomics-factors-labor-equilibrium":
    "microeconomics-factors-lab-factor-market",
  "macroeconomics-1-overview-aggregate-curves":
    "macroeconomics-1-overview-lab-ad-as",
  "macroeconomics-1-overview-shocks":
    "macroeconomics-1-overview-lab-supply-shock",
  "macroeconomics-1-measurement-prices":
    "macroeconomics-1-measurement-lab-deflator",
  "macroeconomics-1-fiscal-instruments":
    "macroeconomics-1-fiscal-lab-fiscal-cross",
  "macroeconomics-1-islm-lm": "macroeconomics-1-money-lab-money-market",
  "macroeconomics-1-islm-joint": "macroeconomics-1-islm-lab-is-lm",
  "macroeconomics-1-inflation-expectations":
    "macroeconomics-1-inflation-lab-phillips",
  "macroeconomics-1-open-exchange-rates": "macroeconomics-1-open-lab-forex",
};

function separateCompanionLab(
  body: string,
  key: string,
  courseId: string,
  lang: Locale,
) {
  const lab = duplicateLabs[key];
  if (!lab) return [body, ""] as const;
  const slug = lab.split("-lab-")[1]!;
  const source = new RegExp(
    `^## (?:Explore the figure|Khám phá trên biểu đồ)\\n\\n[^\\n]+\\n\\n::economics-lab ${slug}$`,
    "m",
  );
  const trimmed = body.replace(source, "");
  if (trimmed === body) return [body, ""] as const;
  return [
    trimmed,
    `[${lang ? "Thử thay đổi dữ kiện trong bài thực hành tương tác" : "Change the inputs in the interactive lab"}](/courses/${courseId}/sessions/${lab})`,
  ] as const;
}

function asideAssets(body: string) {
  const lines = body.split("\n");
  const glossStart = proseLines(body).findIndex((line) =>
    /^## (?:Key terms|Thuật ngữ chính)$/.test(line),
  );
  const list = (glossStart >= 0 ? lines.slice(glossStart + 2) : []).filter(
    (_, i, rows) => rows.slice(0, i + 1).every((line) => line.startsWith("- ")),
  );
  const glossary = list.length ? join(lines[glossStart], list.join("\n")) : "";
  const media = readingBlocks(body)
    .filter(({ kind }) => kind === "directive")
    .map(({ content }) => content);
  return { glossary, media };
}

function annotateLegacy(
  body: string,
  lang: Locale,
  {
    drill,
    figure,
    context,
    followUp,
  }: {
    drill?: ReadingPractice;
    figure?: string;
    context?: string;
    followUp?: string;
  },
) {
  const [main, sources] = cutTail(body, references);
  const [visible, oldSolution] = cutTail(main, answerHeading);
  const [lesson, extension] = cutTail(visible, variationHeading);
  const [opening, worked] = cutTail(lesson, workedHeading);
  const overview = proseLines(opening).some((line) => conceptHeading.test(line))
    ? opening
    : join(
        `## ${readingHeadings.concept[lang]}`,
        context,
        opening.replace(/^# (.+)$/, "### $1"),
      );
  return join(
    overview,
    worked,
    figure,
    extension,
    oldSolution
      ? join(
          "::reading-answer",
          oldSolution.split("\n").slice(1).join("\n").trim(),
          "::end-reading-answer",
        )
      : undefined,
    drill && independentPractice(drill, lang),
    followUp,
    sources,
  );
}

const traceUnits = new Map<string, PracticeUnit>(
  (
    [
      ["python-finance", financePractice],
      ["python-data-science", dataSciencePractice],
    ] as const
  ).flatMap(([prefix, units]) =>
    units.map((unit) => [`${prefix}-${unit.key}`, unit] as const),
  ),
);

function appliedTracePractice(
  unit: PracticeUnit,
  step: 1 | 2,
): ReadingPractice {
  const inputs = unit.cases(step === 1 ? 51 : 53);
  const solved = example(unit, step, inputs);
  const assignments = unit.vars
    .map((name, i) => `\`${name} = ${inputs[i]}\``)
    .join(", ");
  return practice(
    `Use ${assignments} with the ${step === 1 ? "step 2" : "combined"} program. Trace its output before running it.`,
    `Dùng ${assignments} với chương trình ${step === 1 ? "ở bước 2" : "tổng hợp"}. Lần theo kết quả in trước khi chạy.`,
    join(
      unit.stages[step].explain[0],
      `**Expected output:** \`${solved.answer}\`.`,
    ),
    join(
      unit.stages[step].explain[1],
      `**Kết quả in dự kiến:** \`${solved.answer}\`.`,
    ),
  );
}

const studios = new Map(studyLabCatalog.map((studio) => [studio.id, studio]));
const uel = new Map<
  string,
  (lang: Locale, further: string, visual?: string) => string
>(
  completedUELCourses.flatMap(({ id, materials }) => {
    const outline = outlineFor(id);
    return materials.flatMap((material, index) => {
      const prefix = `${id}-${material.key}-`;
      return [
        [
          `${prefix}${material.key}-brief`,
          (lang: Locale, further: string) =>
            orientationReading(outline, material, index, lang, further),
        ] as const,
        ...material.topics.map(
          (topic) =>
            [
              `${prefix}${topic.key}-concept`,
              (lang: Locale, further: string, visual?: string) =>
                conceptReading(topic, lang, further, visual),
            ] as const,
        ),
      ];
    });
  }),
);

const rStudio = new Map<string, Studio>(
  completedUELCourses.flatMap(({ id, materials }) =>
    materials
      .filter(({ r }) => r)
      .map(
        ({ key, studio }) => [`${id}-${key}-${key}-r-trace`, studio] as const,
      ),
  ),
);
const studioKey =
  /(?:-study-studios-v1-|-)(ds-[a-z0-9-]+|macro-[a-z0-9-]+|micro-[a-z0-9-]+|research-[a-z0-9-]+|ledger-[a-z0-9-]+|uel-[a-z0-9-]+)-(reading|trace)$/;

const legacyBanks: readonly [string, PracticeBank][] = [
  ["macroeconomics-1-", macroPractice],
  ["python-finance-chapter-", pythonChapterPractice],
  ["python-finance-", pythonPractice],
];
const pythonContext: Record<string, Bilingual> = {
  "python-finance-setup-debug-first-program": [
    "A traceback is a record of the path a program took before an exception stopped it. Start by distinguishing an exception from a calculation that runs but produces the wrong value.",
    "Traceback là vết các bước chương trình đã đi qua trước khi ngoại lệ làm nó dừng. Trước tiên phân biệt ngoại lệ với phép tính vẫn chạy nhưng cho kết quả sai.",
  ],
  "python-finance-files-write-and-read": [
    "Opening a file asks Python to connect a name on disk to a stream of data. The mode determines whether the stream reads old data, replaces it, or adds to it. Decide which behavior is safe before opening the file.",
    "Mở tệp là kết nối một tên trên đĩa với luồng dữ liệu trong Python. Chế độ quyết định đọc dữ liệu cũ, thay dữ liệu hay nối thêm. Hãy chọn cách an toàn trước khi mở tệp.",
  ],
  "python-finance-lists-slicing-and-sorting": [
    "A slice selects positions from an ordered sequence. A sort changes the order according to a key. Finance reports often need a ranked view of values without losing the order they occurred.",
    "Lát cắt chọn các vị trí trong một chuỗi có thứ tự. Sắp xếp đổi thứ tự theo khóa. Báo cáo tài chính thường cần xếp hạng giá trị nhưng vẫn giữ trình tự phát sinh.",
  ],
};

function studioFor(key: string) {
  const id = key.includes("-study-studios-v1-")
    ? key.split("-study-studios-v1-")[1]?.replace(/-(?:reading|trace)$/, "")
    : studioKey.exec(key)?.[1];
  return (id ? studios.get(id) : undefined) ?? rStudio.get(key);
}

export function lessonVariationHeading(lesson: ReadingRow): Bilingual {
  const label = readingVariationLabels[lesson.id];
  if (label) return label;
  const key = readingKey(lesson);
  if (key === "python-data-science-welcome")
    return readingVariationLabels.welcome!;
  const studio = key ? studioFor(key) : undefined;
  if (studio) return studioVariationHeading(studio);
  return key && uel.has(key) ? readingLimitsHeading : readingHeadings.variation;
}

function lessonDrill(lesson: ReadingRow, key: string) {
  if (key.startsWith("microeconomics-"))
    return (microPractice as PracticeBank)[
      key.slice(lesson.module.id.length + 1)
    ];
  if (key.startsWith("research-methods-finance-banking-"))
    return (researchPractice as PracticeBank)[
      key.slice(lesson.module.id.length + 1)
    ];
  for (const [prefix, bank] of legacyBanks)
    if (key.startsWith(prefix) && bank[key.slice(prefix.length)])
      return bank[key.slice(prefix.length)];
  const trace = /^(.*)-(guided-trace|boundary-review)$/.exec(key);
  const unit = trace && traceUnits.get(trace[1]!);
  return unit && trace
    ? appliedTracePractice(unit, trace[2] === "guided-trace" ? 1 : 2)
    : undefined;
}

function rewriteStudio(
  body: string,
  key: string,
  studio: Studio,
  lang: Locale,
) {
  const [lesson, sources] = cutTail(body, references);
  const { glossary, media } = asideAssets(lesson);
  const fence = /^(```(?:python|r)\n[\s\S]*?^\s*```)$/m.exec(lesson)?.[1];
  return studioReading(studio, lang, {
    trace: key.endsWith("-trace") && !key.endsWith("-r-trace"),
    code: fence,
    visual: join(...media),
    further: join(glossary, sources),
  });
}

const welcomePractice = practice(
  "A new batch has known customer IDs 4, 8, 4, 9 and one unidentified order. Report the total orders and known distinct customers.",
  "Lô mới có mã khách 4, 8, 4, 9 và một đơn chưa rõ khách. Báo tổng số đơn và số khách đã biết khác nhau.",
  "There are **5 orders** and **3 known distinct customers** (4, 8 and 9). The unidentified order is not evidence of a fourth distinct customer.",
  "Có **5 đơn** và **3 khách đã biết khác nhau** (4, 8, 9). Đơn thiếu mã chưa chứng minh có khách thứ tư.",
);

export const originalScienceWelcome: Bilingual = [
  readingBody(
    {
      concept:
        "Python lets an analyst turn manual data checks into repeatable decisions. In this course a dataset is a collection of observations; begin by deciding what one observation represents and how missing values are recorded.",
      method:
        "Check the observation unit before computing anything. An order table is not a customer table, and an unknown amount is not an observed zero. Record the inputs, your rule, and one hand-calculated expected result.",
      worked:
        "A shop records three order rows for customer IDs 21, 21, and 35. There are three orders, but only two distinct customers. Counting rows is appropriate for order volume, not for customer reach.",
      variation:
        "If one customer identifier is missing, the order can still count toward order volume. It cannot reliably establish a distinct customer until the ID is recovered.",
      variationHeading: readingVariationLabels.welcome,
      practice: welcomePractice,
    },
    0,
  ),
  readingBody(
    {
      concept:
        "Python giúp chuyển các bước kiểm tra dữ liệu thủ công thành quyết định tái lập. Tập dữ liệu là tập các quan sát; trước tiên xác định một quan sát đại diện cho gì và dữ liệu thiếu được ghi ra sao.",
      method:
        "Xác định đơn vị quan sát trước khi tính. Bảng đơn hàng không phải bảng khách hàng; số tiền chưa biết không phải số 0 đã quan sát. Ghi đầu vào, quy tắc và một kết quả dự kiến tính tay.",
      worked:
        "Cửa hàng ghi ba đơn hàng của các mã khách 21, 21 và 35. Có ba đơn nhưng chỉ hai khách khác nhau. Đếm dòng phù hợp đo lượng đơn, không phải số khách tiếp cận.",
      variation:
        "Nếu thiếu một mã khách, đơn đó vẫn tính vào tổng số đơn. Chưa thể xác nhận thêm khách riêng nếu chưa khôi phục mã.",
      variationHeading: readingVariationLabels.welcome,
      practice: welcomePractice,
    },
    1,
  ),
];

export function structuredReading(
  lesson: ReadingRow,
  key: string,
): Bilingual | null {
  if (!lesson.content?.trim() || !lesson.contentVi?.trim()) return null;
  const editor = uel.get(key);
  const studio = studioFor(key);
  const drill = lessonDrill(lesson, key);
  const clinic =
    key.startsWith("microeconomics-") &&
    key.endsWith("-workshop") &&
    proseLines(lesson.content).some((line) => answerHeading.test(line));
  if (!editor && !studio && !drill && !clinic) {
    if (key === "python-data-science-welcome") return originalScienceWelcome;
    return null;
  }
  const figure = newFigures.get(key);
  const render = (body: string, lang: Locale) => {
    const unit = traceUnits.get(
      key.replace("-chapter-", "-").replace(/-boundary-review$/, ""),
    );
    if (editor) {
      const [original, sources] = cutTail(body, references);
      const { media } = asideAssets(original);
      return editor(lang, sources, join(...media, figure));
    }
    if (studio) return rewriteStudio(body, key, studio, lang);
    const illustrated =
      key === "microeconomics-monopoly-optimal-price"
        ? body.replace(
            /^!\[[^\n]+\]\(\/api\/learn\/microeconomics\/figures\/monopoly\?lang=(?:en|vi)\)\n\n\[[^\n]+\]\(\/api\/learn\/microeconomics\/figures\/monopoly\?lang=(?:en|vi)\)$/m,
            "",
          )
        : body;
    const [text, followUp] = separateCompanionLab(
      illustrated,
      key,
      lesson.module.course.id,
      lang,
    );
    return annotateLegacy(text, lang, {
      drill,
      figure,
      context: pythonContext[key]?.[lang] ?? unit?.context[lang],
      followUp,
    });
  };
  return [render(lesson.content, 0), render(lesson.contentVi, 1)];
}
