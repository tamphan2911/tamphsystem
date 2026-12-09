import { supplementalReading } from "./reading-enrichment";
import { readingLink } from "./reading-guides";
import { auditedMacroBody } from "./macroeconomics/resource-plan";
import {
  microReadingFocus,
  microResources,
  type MicroFile,
} from "./microeconomics/resource-plan";
import { firms } from "./microeconomics/firms";
import { households } from "./microeconomics/households";
import { structures } from "./microeconomics/structures";

const microReferences = new Map(
  [...households, ...firms, ...structures].map(({ key, reference }) => [
    key,
    reference,
  ]),
);
const microLinks = Object.keys(microReadingFocus) as MicroFile[];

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
  return key === "source-guide"
    ? body
    : auditedMacroBody(body, section, key, lang);
}
