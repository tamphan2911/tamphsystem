import type { Prisma } from "@prisma/client";
import {
  financeGuides,
  scienceGuides,
  microGuides,
  macroGuides,
  researchGuides,
  readingLink,
} from "../packages/db/prisma/learning-content/reading-guides";
import {
  readingFigures,
  supplementalReading,
  vocabulary,
} from "../packages/db/prisma/learning-content/reading-enrichment";
import { studiocurricula } from "../packages/db/prisma/learning-content/studios";
import { macroOverviewBody } from "../packages/db/prisma/learning-content/macroeconomics/overview-readings";
import { researchScopeBody } from "../packages/db/prisma/learning-content/research-methods/design-scope";
import { scarcityBody } from "../packages/db/prisma/learning-content/microeconomics/scarcity-reading";

const plans = [
  {
    family: "finance",
    id: "introduction-to-python-in-finance",
    guides: financeGuides,
  },
  {
    family: "science",
    title: "Python for Data Science Masterclass",
    guides: scienceGuides,
  },
  { family: "micro", id: "microeconomics", guides: microGuides },
  { family: "macro", id: "macroeconomics-1", guides: macroGuides },
  {
    family: "research",
    id: "research-methods-finance-banking",
    guides: researchGuides,
  },
] as const;
const marker = "reading-enrichment-v1";
const proseTypes = [
  "LESSON_TEXT",
  "LESSON_WORKSHOP",
  "LESSON_INTERACTIVE",
  "LESSON_DOCUMENT",
  "EXERCISE_CODING",
] as const;
const originalMacro =
  /^(?:Đọc thêm|Further reading): \[OpenStax, Principles of Macroeconomics 3e\]\(https:\/\/openstax\.org\/details\/books\/principles-macroeconomics-3e\)\.$/m;
const originalMicro =
  /^(?:Đọc thêm|Further reading): \[OpenStax,[^\n]+\]\(https:\/\/openstax\.org\/books\/principles-microeconomics-3e\/pages\/[^)]+\)\.$/m;
const oldMicroPreface =
  /^- \[OpenStax, Principles of Microeconomics 3e\]\(https:\/\/openstax\.org\/books\/principles-microeconomics-3e\/pages\/preface\):[^\n]+$/m;
const hasLab = /^::(?:economics-lab |study-lab |research-mix)/m;
const openDocs: Readonly<Record<string, readonly [string, string, string]>> = {
  "python-finance-control-boolean-tests": [
    "Python tutorial: control flow",
    "Hướng dẫn Python: luồng điều khiển",
    "https://docs.python.org/3/tutorial/controlflow.html",
  ],
  "python-data-science-numpy-guided-trace": [
    "NumPy: the absolute basics",
    "NumPy: các kiến thức nền tảng",
    "https://numpy.org/doc/stable/user/absolute_beginners.html",
  ],
  "python-data-science-pandas-guided-trace": [
    "pandas: group by, split–apply–combine",
    "pandas: tách nhóm, áp dụng, gộp",
    "https://pandas.pydata.org/docs/user_guide/groupby.html",
  ],
};

export async function provisionReadingEnrichment(tx: Prisma.TransactionClient) {
  for (const plan of plans) {
    const course = await tx.course.findFirst({
      where:
        "id" in plan
          ? { id: plan.id }
          : { title: plan.title, isPublished: true },
      select: {
        id: true,
        modules: {
          select: {
            id: true,
            sessions: {
              where: { type: { in: [...proseTypes] } },
              select: {
                id: true,
                title: true,
                titleVi: true,
                content: true,
                contentVi: true,
              },
            },
          },
        },
      },
    });
    if (!course) continue;
    const key = `${marker}:${course.id}`;
    if (await tx.learnProvisioning.findUnique({ where: { key } })) continue;
    const studios = new Map(
      studiocurricula[plan.family].flatMap((section) =>
        section.map((studio) => [studio.id, studio] as const),
      ),
    );
    for (const guide of plan.guides) {
      const anchor = course.modules.find((row) =>
        row.sessions.some(
          (session) =>
            session.id === guide.anchor ||
            session.id === `${row.id}-${guide.anchor}`,
        ),
      );
      if (!anchor) continue;
      const section = anchor.id.slice(course.id.length + 1);
      const introId = anchor.sessions.find(
        ({ id }) =>
          id === guide.anchor || id === `${anchor.id}-${guide.anchor}`,
      )!.id;
      for (const session of anchor.sessions) {
        if (!session.content || !session.contentVi) continue;
        const suffix = session.id.startsWith(anchor.id + "-")
          ? session.id.slice(anchor.id.length + 1)
          : session.id;
        const currentBody =
          plan.family === "macro" &&
          section === "overview" &&
          (suffix === "indicators" || suffix === "shocks")
            ? (lang: 0 | 1) => macroOverviewBody(suffix, lang)
            : plan.family === "research" &&
                section === "design" &&
                suffix === "scope"
              ? researchScopeBody
              : plan.family === "micro" &&
                  section === "foundations" &&
                  suffix === "scarcity"
                ? scarcityBody
                : undefined;
        if (
          currentBody &&
          session.content === currentBody(0) &&
          session.contentVi === currentBody(1)
        )
          continue;
        const studioMatch =
          /^study-studios-v1-(.+)-(reading|practice|code)$/.exec(suffix);
        const studio = studioMatch ? studios.get(studioMatch[1]!) : undefined;
        const originalFigure =
          readingFigures[`${plan.family}-${section}-${suffix}`];
        const first = session.id === introId;
        const background = first
          ? guide.background
          : studioMatch && studioMatch[2] !== "reading"
            ? studio?.definition
            : undefined;

        const enrich = (language: 0 | 1, body: string, title: string) => {
          let content = body.trim();
          let reference = "";
          const original =
            plan.family === "macro"
              ? originalMacro
              : plan.family === "micro"
                ? originalMicro
                : null;
          if (original?.test(content)) {
            reference = supplementalReading(
              plan.family,
              section,
              suffix,
              guide.reading,
              language,
            );
            if (reference) content = content.replace(original, "").trim();
          } else if (first && guide.reading) {
            reference = supplementalReading(
              plan.family,
              section,
              suffix,
              guide.reading,
              language,
            );
          }
          if (plan.family === "micro" && suffix === "source-guide") {
            content = content.replace(
              oldMicroPreface,
              "- " + readingLink("micro-choices", language),
            );
          }
          if (
            plan.family === "research" &&
            (suffix === "screening" || suffix === "literature")
          ) {
            reference = `\n${language ? "Đọc thêm" : "Further reading"}: ${readingLink("research-prisma-2020", language)}\n\n${
              language
                ? "Xem cách báo cáo luồng tìm kiếm, khử trùng và lý do loại trong tổng quan hệ thống. Dùng làm mẫu minh bạch, không coi checklist là thang đo chất lượng hay yêu cầu cho mọi tổng quan tường thuật."
                : "Look at how a systematic review reports its search, deduplication, and exclusions. Use it as a model for transparency, not as a quality score or a requirement for every narrative review."
            }`;
          }
          if (
            plan.family === "research" &&
            (suffix === "sampling" || suffix === "scope")
          ) {
            reference = `${language ? "Đọc thêm" : "Further reading"}: ${readingLink("research-financial-inclusion-vietnam", language)}\n\n${
              language
                ? "Ở phần phương pháp và dữ liệu, hãy xác định đơn vị quan sát, các năm khảo sát và cách tác giả xây chỉ số tài chính toàn diện. Phân biệt kết quả quan sát với điều có thể kết luận về tác động nhân quả."
                : "In the methods and data sections, identify the unit of observation, survey years, and how the authors constructed their financial inclusion index. Separate observed relationships from claims about causal effects."
            }`;
          }
          const open = openDocs[session.id];
          if (open)
            reference = `${language ? "Đọc thêm (trang tiếng Anh, truy cập mở)" : "Further reading (open web page)"}: [${open[language]}](${open[2]}).`;
          const terms = vocabulary(
            title,
            `${background?.[language] ?? ""}\n${content}`,
            language,
            plan.family,
          );
          const figure =
            !hasLab.test(content) && originalFigure
              ? [
                  originalFigure[1][language],
                  `::economics-lab ${originalFigure[0]}`,
                ]
              : [];
          return [
            background &&
              `## ${language ? "Khái niệm và bối cảnh" : "Concept and context"}\n\n${background[language]}`,
            terms,
            content,
            figure.length
              ? [
                  `## ${language ? "Khám phá trên biểu đồ" : "Explore the figure"}`,
                  ...figure,
                ].join("\n\n")
              : "",
            reference.trim(),
          ]
            .filter(Boolean)
            .join("\n\n");
        };
        const content = enrich(0, session.content, session.title);
        const contentVi = enrich(
          1,
          session.contentVi,
          session.titleVi ?? session.title,
        );
        if (
          content !== session.content.trim() ||
          contentVi !== session.contentVi.trim()
        )
          await tx.session.updateMany({
            where: {
              id: session.id,
              content: session.content,
              contentVi: session.contentVi,
            },
            data: { content, contentVi },
          });
      }
    }
    await tx.learnProvisioning.create({ data: { key } });
  }
}
