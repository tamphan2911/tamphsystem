import {
  bigDataOpeningBody,
  bigDataOpenings,
  bigDataOpeningPdf,
  type BigDataOpeningKey,
} from "../packages/db/prisma/learning-content/large-scale-data-analytics/opening-depth";

const records = (Object.keys(bigDataOpenings) as BigDataOpeningKey[]).flatMap(
  (key, index) =>
    ([0, 1] as const).map((lang) => ({
      file: bigDataOpeningPdf(key, lang).split("/").at(-1),
      lang: lang ? "vi" : "en",
      number: index + 1,
      course: "Big Data",
      note: lang
        ? "Learning Hub · Tài liệu do khóa học biên soạn"
        : "Learning Hub · Original course notes",
      reviewed: bigDataOpenings[key].chapter[lang],
      title: bigDataOpenings[key].title[lang],
      parts: [
        {
          title: lang
            ? "Khái niệm, đối chiếu và tự luyện"
            : "Concepts, evidence and practice",
          body: bigDataOpeningBody(key, lang, false)
            .replaceAll(
              "::reading-answer",
              lang ? "### Lời giải để đối chiếu" : "### Solution for review",
            )
            .replaceAll("::end-reading-answer", ""),
        },
      ],
    })),
);
process.stdout.write(JSON.stringify(records));
