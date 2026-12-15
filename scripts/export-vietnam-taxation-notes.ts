import { taxUnits } from "../packages/db/prisma/learning-content/taxation-in-vietnam/curriculum";
import { independentPractice } from "../packages/db/prisma/learning-content/reading-structure";
import { otherTaxCheck, otherTaxWorkshop, taxOpeningChecks } from "../packages/db/prisma/learning-content/taxation-in-vietnam/audit-practice";
import {
  opening,
  theoryLesson,
  workshop,
} from "../packages/db/prisma/learning-content/taxation-in-vietnam/lesson";
import {
  p,
  taxNote,
  taxReviewDate,
} from "../packages/db/prisma/learning-content/taxation-in-vietnam/sources";
import { taxExamFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/exam-figures";
import { taxDepthFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/depth-figures";
import { customsLabFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/customs-lab-figures";
import { exciseLabFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/excise-lab-figures";
import { vatLabFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/vat-lab-figures";
import { citLabFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/cit-lab-figures";
import { pitLabFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/pit-lab-figures";
import {
  exciseCitation,
  taxRoadmap,
  taxTopicSequence,
} from "../packages/db/prisma/learning-content/taxation-in-vietnam/expanded-curriculum";
import { otherTaxUnit } from "../packages/db/prisma/learning-content/taxation-in-vietnam/other-tax-depth";
import { table } from "../packages/db/prisma/learning-content/taxation-in-vietnam/lesson";
import type { ReadingFigure } from "../packages/db/prisma/learning-content/lesson-figures/model";

function printableFigure(figure: ReadingFigure, lang: 0 | 1) {
  const title = `### ${figure.title[lang]}`;
  const headings = lang ? ["Mốc", "Ý nghĩa"] : ["Stage", "Interpretation"];
  let body: string;
  switch (figure.kind) {
    case "matrix":
      body = table(
        [figure.corner[lang], ...figure.columns.map((col) => col[lang])],
        figure.rows.map(({ label, cells }) => [
          label[lang],
          ...cells.map((cell) => cell[lang]),
        ]),
      );
      break;
    case "flow":
    case "branches": {
      const nodes =
        figure.kind === "flow"
          ? figure.steps
          : [figure.source, ...figure.branches];
      body = table(
        headings,
        nodes.map(({ label, body }) => [label[lang], body[lang]]),
      );
      break;
    }
    case "plots": {
      const plot = figure.panels[0]!.plot;
      const frame = plot.frames[0]!;
      const format = (n: number) =>
        new Intl.NumberFormat(lang ? "vi-VN" : "en").format(n);
      body = table(
        plot.axes.map((axis) => axis[lang]),
        frame.rects
          ? frame.rects.map(([left, right, , top]) => [
              plot.xTicks?.find(
                ([x]) => Math.abs((left + right) / 2 - x) < 0.001,
              )?.[1][lang] ?? format((left + right) / 2),
              format(top),
            ])
          : frame.lines![0]!.points.map((pair) => pair.map(format)),
      );
      break;
    }
    default:
      throw new Error(`Unsupported tax handout figure: ${figure.kind}`);
  }
  return [title, body, figure.caption[lang]].join("\n\n");
}

const figures: Record<string, ReadingFigure> = {
  ...taxExamFigures,
  ...taxDepthFigures,
  ...customsLabFigures,
  ...exciseLabFigures,
  ...vatLabFigures,
  ...citLabFigures,
  ...pitLabFigures,
};
const notes = [...taxUnits, otherTaxUnit].flatMap((unit, i) =>
  [0, 1].map((index) => {
    const lang = index as 0 | 1;
    const openingCheck = taxOpeningChecks[unit.key as keyof typeof taxOpeningChecks];
    if (!openingCheck) throw new Error(`Missing opening check for ${unit.key}`);
    const answer = p("### Solution for review", "### Lời giải để đối chiếu")[
      lang
    ];
    const print = (body: string) => {
      const references = p("Rules to verify", "Văn bản cần đối chiếu");
      const workshopReferences = p(
        "References for this case",
        "Nguồn đối chiếu cho tình huống",
      );
      return (unit.key === "excise" ? exciseCitation(body) : body)
        .split(`\n\n## ${references[lang]}\n`)[0]!
        .split(`\n\n## ${workshopReferences[lang]}\n`)[0]!
        .replaceAll("::reading-answer", answer)
        .replaceAll("::end-reading-answer", "")
        .replace(/^::reading-figure ([a-z0-9-]+)$/gm, (line, key: string) => {
          const figure = figures[key];
          return figure ? printableFigure(figure, lang) : line;
        });
    };
    return {
      file: taxNote(unit.key, lang).split("/").at(-1),
      lang: lang ? "vi" : "en",
      number: i + 1,
      course: p("Taxation in Vietnam", "Thuế tại Việt Nam")[lang],
      note: p(
        "Learning Hub · Original course notes",
        "Learning Hub · Tài liệu do khóa học biên soạn",
      )[lang],
      reviewed: p(
        `Legal source check: ${taxReviewDate}`,
        "Đối chiếu văn bản: 14/12/2026",
      )[lang],
      title: unit.title[lang],
      parts: [
        {
          title: p("Section roadmap", "Mở đầu phần học")[lang],
          body: [
            opening(taxRoadmap(unit), lang, false, unit === otherTaxUnit || unit.key === "reconciliation", taxTopicSequence(unit)),
            print(independentPractice(openingCheck, lang, ["Check your starting point", "Tự kiểm tra trước khi học"])),
          ].join("\n\n"),
        },
        ...taxTopicSequence(unit).map((item) => ({
          title: item.title[lang],
          body: print(theoryLesson(unit, item, lang)),
        })),
        {
          title: p("Practice and solution", "Thực hành và lời giải")[lang],
          body: unit === otherTaxUnit
            ? print([workshop(unit, lang), otherTaxWorkshop(lang), independentPractice(otherTaxCheck, lang)].join("\n\n"))
            : print(workshop(unit, lang)),
        },
      ],
    };
  }),
);
process.stdout.write(JSON.stringify(notes));
