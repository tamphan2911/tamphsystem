import {
  webOpeningBody,
  webOpeningDepth,
  webOpeningPdf,
  type WebOpeningKey,
} from "../packages/db/prisma/learning-content/web-design-and-security/opening-depth";

const records = (Object.keys(webOpeningDepth) as WebOpeningKey[]).flatMap(
  (key, index) =>
    ([0, 1] as const).map((lang) => ({
      file: webOpeningPdf(key, lang).split("/").at(-1),
      lang: lang ? "vi" : "en",
      number: index + 1,
      course: lang
        ? "Thiết kế Web và bảo vệ hệ thống"
        : "Web Design and Defensive Security",
      note: lang
        ? "Learning Hub · Tài liệu do khóa học biên soạn"
        : "Learning Hub · Original course notes",
      reviewed: webOpeningDepth[key].chapter[lang],
      title: webOpeningDepth[key].title[lang],
      parts: [
        {
          title: lang
            ? "Kiến thức và kiểm tra cục bộ"
            : "Concepts and local verification",
          body: webOpeningBody(key, lang, false)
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
