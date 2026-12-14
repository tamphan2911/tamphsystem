import { taxUnits } from "../packages/db/prisma/learning-content/taxation-in-vietnam/curriculum";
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

const notes = taxUnits.flatMap((unit, i) =>
  [0, 1].map((index) => {
    const lang = index as 0 | 1;
    const answer = p("### Solution for review", "### Lời giải để đối chiếu")[
      lang
    ];
    const print = (body: string) => {
      const references = p("Rules to verify", "Văn bản cần đối chiếu");
      const workshopReferences = p(
        "References for this case",
        "Nguồn đối chiếu cho tình huống",
      );
      return body
        .split(`\n\n## ${references[lang]}\n`)[0]!
        .split(`\n\n## ${workshopReferences[lang]}\n`)[0]!
        .replaceAll("::reading-answer", answer)
        .replaceAll("::end-reading-answer", "");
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
          body: opening(unit, lang, false),
        },
        ...unit.topics.map((item) => ({
          title: item.title[lang],
          body: print(theoryLesson(unit, item, lang)),
        })),
        {
          title: p("Practice and solution", "Thực hành và lời giải")[lang],
          body: print(workshop(unit, lang)),
        },
      ],
    };
  }),
);
process.stdout.write(JSON.stringify(notes));
