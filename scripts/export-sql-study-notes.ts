import {
  sqlSectionWorkshops,
  sqlWorkshopBody,
  sqlWorkshopPdf,
  type SqlSectionWorkshop,
} from "../packages/db/prisma/learning-content/sql/section-workshops";

const records = (
  Object.keys(sqlSectionWorkshops) as SqlSectionWorkshop[]
).flatMap((key, index) => [
  ...([0, 1] as const).map((lang) => {
    const item = sqlSectionWorkshops[key];
    return {
      file: sqlWorkshopPdf(key, lang).split("/").at(-1),
      lang: lang ? "vi" : "en",
      number: index + 1,
      course: "SQL",
      note: lang
        ? "Learning Hub · Tài liệu do khóa học biên soạn"
        : "Learning Hub · Original course notes",
      reviewed: lang
        ? "Practical SQL, ấn bản thứ hai · Bài tập do khóa học biên soạn"
        : "Practical SQL, 2nd edition · Original practice",
      title: item.title[lang],
      parts: [
        {
          title: lang
            ? "Ví dụ có thể chạy và bài tự luyện"
            : "Worked query and independent practice",
          body: sqlWorkshopBody(item, lang)
            .replaceAll(
              "::reading-answer",
              lang ? "### Lời giải để đối chiếu" : "### Solution for review",
            )
            .replaceAll("::end-reading-answer", ""),
        },
      ],
    };
  }),
]);
process.stdout.write(JSON.stringify(records));
