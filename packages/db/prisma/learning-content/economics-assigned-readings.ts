import { supplementalReading } from "./reading-enrichment";
import { readingLink, type ReadingFile } from "./reading-guides";
import {
  microReadingFocus,
  microResources,
  type MicroFile,
} from "./microeconomics/resource-plan";
import { firms } from "./microeconomics/firms";
import { households } from "./microeconomics/households";
import { structures } from "./microeconomics/structures";
import materials from "./reading-materials.json";

const microReferences = new Map(
  [...households, ...firms, ...structures].map(({ key, reference }) => [
    key,
    reference,
  ]),
);
const microLinks = Object.keys(microReadingFocus) as MicroFile[];
const stockedReadings = (lang: 0 | 1, family: "micro" | "macro") =>
  Object.keys(materials.files)
    .filter((file) => file.startsWith(`${family}-`))
    .map((file) => readingLink(file as ReadingFile, lang));

export function economicsReadingForSession(
  family: "micro" | "macro",
  section: string,
  key: string,
  lang: 0 | 1,
) {
  if (family === "macro")
    return supplementalReading(family, section, key, undefined, lang);
  const file = microResources[`${section}-${key}`];
  return file
    ? `${lang ? "Đọc thêm" : "Further reading"}: ${readingLink(file, lang)} ${microReadingFocus[file][lang]}`
    : "";
}

function auditedMicroReading(
  body: string,
  section: string,
  key: string,
  lang: 0 | 1,
) {
  const lead = lang ? "Đọc thêm" : "Further reading";
  const knownLinks = new Set(
    microLinks.flatMap((file) => {
      const link = readingLink(file, lang);
      return [
        link,
        "- " + link,
        lead + ": " + link,
        lead + ": " + link + " " + microReadingFocus[file][lang],
      ];
    }),
  );
  const chapter = microReferences.get(section);
  const chapterLink = chapter && `${lead}: [${chapter[0]}](${chapter[1]}).`;
  const retained = body
    .split(/\r?\n/)
    .filter((line) => {
      const trimmed = line.trim();
      return trimmed !== chapterLink && !knownLinks.has(trimmed);
    })
    .join("\n")
    .trim();
  const assignment = economicsReadingForSession("micro", section, key, lang);
  return [retained, assignment].filter(Boolean).join("\n\n");
}

export function withAuditedEconomicsReading(
  courseId: string,
  moduleId: string,
  sessionId: string,
  body: string | null,
  lang: 0 | 1,
) {
  const family =
    courseId === "microeconomics"
      ? "micro"
      : courseId === "macroeconomics-1"
        ? "macro"
        : undefined;
  if (
    !family ||
    !body ||
    !moduleId.startsWith(`${courseId}-`) ||
    !sessionId.startsWith(`${moduleId}-`)
  )
    return body;
  const section = moduleId.slice(courseId.length + 1);
  const key = sessionId.slice(moduleId.length + 1);
  if (family === "micro") return auditedMicroReading(body, section, key, lang);
  if (key === "source-guide") return body;

  const lead = lang ? "Đọc thêm" : "Further reading";
  const watch = lang
    ? "Xem hoặc đọc bản chép lời"
    : "Watch or read the transcript";
  const oldMacroLink = `${lead}: [OpenStax, Principles of Macroeconomics 3e](https://openstax.org/details/books/principles-macroeconomics-3e).`;
  const oldStockLinks = new Set(
    stockedReadings(lang, family).map((link) => `${lead}: ${link}`),
  );
  const assignment = economicsReadingForSession(family, section, key, lang);
  const paragraphs = body.split(/(\r?\n[\t ]*\r?\n)/);
  const retained = paragraphs.filter((line, i) => {
    if (i % 2 || !line.trim()) return true;
    line = line.trim();
    if (line === oldMacroLink) return false;
    return !(
      oldStockLinks.has(line) ||
      (section === "islm" &&
        line.startsWith(`${watch}: [MIT OpenCourseWare,`) &&
        line.endsWith("/1402-sp23-lecture-5-v2_mp4/)."))
    );
  });
  if (retained.length === paragraphs.length) return body;
  return [retained.join("").trim(), assignment].filter(Boolean).join("\n\n");
}
