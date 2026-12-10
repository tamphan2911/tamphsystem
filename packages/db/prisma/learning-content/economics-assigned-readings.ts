import { supplementalReading } from "./reading-enrichment";
import { readingLink } from "./reading-guides";
import { auditedMacroBody } from "./macroeconomics/resource-plan";
import {
  microReadingFocus,
  microResources,
  legacyMicroReadingFocus,
  legacyMicroResources,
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
const microCaseHeadings = [
  /^## (?:Worked example|Walk through the case|The spillover)$/m,
  /^## (?:Ví dụ có lời giải|Tình huống có lời giải|Chi phí ảnh hưởng đến bên thứ ba)$/m,
] as const;

export function economicsReadingForSession(
  family: "micro" | "macro",
  section: string,
  key: string,
  lang: 0 | 1,
) {
  if (family === "macro")
    return supplementalReading(family, section, key, undefined, lang);
  return microAssignment(section, key, lang, "stored");
}

function microAssignment(
  section: string,
  key: string,
  lang: 0 | 1,
  placement: "stored" | "learner",
) {
  const stored = placement === "stored";
  const file = (stored ? legacyMicroResources : microResources)[
    `${section}-${key}`
  ];
  const focus = file && stored ? legacyMicroReadingFocus[file] : undefined;
  return file
    ? `${lang ? "Đọc thêm" : "Further reading"}: ${readingLink(file, lang)} ${(focus ?? microReadingFocus[file])[lang]}`
    : "";
}

function auditedMicroReading(
  body: string,
  section: string,
  key: string,
  lang: 0 | 1,
  placement: "stored" | "learner",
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
        ...(legacyMicroReadingFocus[file]
          ? [lead + ": " + link + " " + legacyMicroReadingFocus[file][lang]]
          : []),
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
  const assignment = microAssignment(section, key, lang, placement);
  if (!assignment) return retained;
  if (placement === "stored")
    return [retained, assignment].filter(Boolean).join("\n\n");
  const beforeCase = microCaseHeadings[lang].exec(retained);
  return beforeCase
    ? [
        retained.slice(0, beforeCase.index).trimEnd(),
        assignment,
        retained.slice(beforeCase.index),
      ]
        .filter(Boolean)
        .join("\n\n")
    : [retained, assignment].filter(Boolean).join("\n\n");
}

export function withAuditedEconomicsReading(
  courseId: string,
  moduleId: string,
  sessionId: string,
  body: string | null,
  lang: 0 | 1,
  microPlacement: "stored" | "learner" = "learner",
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
  if (family === "micro")
    return auditedMicroReading(body, section, key, lang, microPlacement);
  return key === "source-guide"
    ? body
    : auditedMacroBody(body, section, key, lang, "learner");
}
