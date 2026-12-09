import { Prisma } from "@prisma/client";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";
import { learnMathRemark } from "../apps/web/sites/learn/lib/learnMath";
import {
  formatResultChoice,
  isSeparatedResultChoice,
  localizeResultPrompt,
} from "../apps/web/sites/learn/lib/resultChoices";
import { formatRMathText } from "../packages/db/prisma/learning-content/uel/r-math";
import {
  refineDerivativeEquations,
  replaceDerivativeReferences,
} from "../packages/db/prisma/learning-content/uel/r-derivative-references";
import { rPrerequisite } from "../packages/db/prisma/learning-content/uel/r-prerequisites";

const courseId = "financial-software-r";
const markdown = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use([learnMathRemark]);
const likelyMath = /[×÷+−=≈≤≥αβσμφθωΣΔₜ′²√]|\b(?:S_T|d1 and d2|RSI|EMA_t)\b/;

export function formatRMarkdown(source: string) {
  if (!likelyMath.test(source)) return source;
  const edits: { start: number; end: number; text: string }[] = [];
  visit(markdown.parse(source), "text", (node, _, parent) => {
    if (parent?.type === "link" || parent?.type === "linkReference") return;
    const start = node.position?.start.offset;
    const end = node.position?.end.offset;
    if (start === undefined || end === undefined) return;
    const original = source.slice(start, end);
    const text = formatRMathText(original);
    if (text !== original) edits.push({ start, end, text });
  });
  return edits
    .reverse()
    .reduce(
      (body, { start, end, text }) =>
        body.slice(0, start) + text + body.slice(end),
      source,
    );
}

function record(value: Prisma.JsonValue | null): Prisma.JsonObject | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value
    : null;
}
const strings = (value: Prisma.JsonValue | undefined): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

function options(values: string[], prompt: string) {
  const next = values.map((text) => {
    const choice = formatResultChoice(text, prompt);
    return choice !== text || isSeparatedResultChoice(choice)
      ? choice
      : formatRMarkdown(choice);
  });
  // Do not make two distinct answer choices indistinguishable.
  return new Set(next).size < new Set(values).size ? values : next;
}

export function formatRCheck(value: Prisma.JsonValue | null) {
  const old = record(value);
  if (!old) return value;
  const check = { ...old };
  for (const [prompt, choices, explanation] of [
    ["prompt", "options", "explanation"],
    ["promptVi", "optionsVi", "explanationVi"],
  ] as const) {
    const raw = check[prompt];
    if (typeof raw === "string") {
      check[prompt] = formatRMarkdown(
        prompt === "promptVi" ? localizeResultPrompt(raw) : raw,
      );
      const list = check[choices];
      if (strings(list)) check[choices] = options(list, raw);
    }
    const response = check[explanation];
    if (typeof response === "string")
      check[explanation] = formatRMarkdown(response);
  }
  return check;
}

export function formatRBankDefinition(
  value: Prisma.JsonValue | null,
  prompt: string,
) {
  const old = record(value);
  if (!old) return value;
  const next = { ...old };
  if (strings(old.options)) next.options = options(old.options, prompt);
  if (Array.isArray(old.pairs)) {
    next.pairs = old.pairs.map((entry) => {
      const pair = record(entry);
      if (
        !pair ||
        typeof pair.left !== "string" ||
        typeof pair.right !== "string"
      )
        return entry;
      return {
        ...pair,
        left: formatRMarkdown(pair.left),
        // Matching still uses native select elements for answers.
        right: formatResultChoice(pair.right, prompt),
      };
    });
  }
  return next;
}

export function formatRSessionBody(
  content: string | null,
  moduleId: string,
  sessionId: string,
  lang: 0 | 1,
  preface: boolean,
) {
  if (!content) return content;
  const body = formatRMarkdown(
    moduleId === "financial-software-r-r-derivatives"
      ? refineDerivativeEquations(replaceDerivativeReferences(content))
      : content,
  );
  if (
    !preface ||
    /^#{1,3}\s+(?:Before you start|Kiến thức cần nắm trước)\s*$/im.test(body)
  )
    return body;
  const primer = rPrerequisite(moduleId, sessionId, lang);
  return primer ? primer + "\n\n" + body : body;
}

const equal = (a: unknown, b: unknown) =>
  JSON.stringify(a) === JSON.stringify(b);
const stored = (value: Prisma.JsonValue | null) =>
  value === null ? Prisma.DbNull : (value as Prisma.InputJsonValue);
const matches = (value: Prisma.JsonValue | null) =>
  value === null ? Prisma.AnyNull : (value as Prisma.InputJsonValue);

export async function provisionRTeachingFormat(tx: Prisma.TransactionClient) {
  const sessions = await tx.session.findMany({
    where: { module: { courseId } },
    select: {
      id: true,
      moduleId: true,
      type: true,
      content: true,
      contentVi: true,
      completionCheck: true,
    },
  });
  let lessons = 0,
    checks = 0,
    bank = 0;
  for (const row of sessions) {
    const preface = !["EXERCISE_QUIZ", "EXERCISE_ESSAY", "PROJECT"].includes(
      row.type,
    );
    const content = formatRSessionBody(
      row.content,
      row.moduleId,
      row.id,
      0,
      preface,
    );
    const contentVi = formatRSessionBody(
      row.contentVi,
      row.moduleId,
      row.id,
      1,
      preface,
    );
    const check = formatRCheck(row.completionCheck);
    const replaceCheck = !equal(check, row.completionCheck);
    const replaceBody = content !== row.content || contentVi !== row.contentVi;
    if (!replaceCheck && !replaceBody) continue;
    const saved = await tx.session.updateMany({
      where: {
        id: row.id,
        content: row.content,
        contentVi: row.contentVi,
        ...(replaceCheck && {
          completionCheck: { equals: matches(row.completionCheck) },
        }),
      },
      data: {
        content,
        contentVi,
        ...(replaceCheck && { completionCheck: stored(check) }),
      },
    });
    lessons += replaceBody ? saved.count : 0;
    checks += replaceCheck ? saved.count : 0;
  }
  const questions = await tx.learnBankQuestion.findMany({
    where: { bank: { session: { module: { courseId } } } },
  });
  for (const row of questions) {
    const prompt = formatRMarkdown(row.prompt);
    const promptVi = row.promptVi
      ? formatRMarkdown(row.promptVi)
      : row.promptVi;
    const definition = formatRBankDefinition(row.definition, row.prompt);
    const definitionVi = row.promptVi
      ? formatRBankDefinition(row.definitionVi, row.promptVi)
      : row.definitionVi;
    if (
      prompt === row.prompt &&
      promptVi === row.promptVi &&
      equal(definition, row.definition) &&
      equal(definitionVi, row.definitionVi)
    )
      continue;
    const saved = await tx.learnBankQuestion.updateMany({
      where: {
        id: row.id,
        prompt: row.prompt,
        promptVi: row.promptVi,
        definition: { equals: matches(row.definition) },
        definitionVi: { equals: matches(row.definitionVi) },
      },
      data: {
        prompt,
        promptVi,
        ...(!equal(definition, row.definition) && {
          definition:
            definition === null
              ? Prisma.JsonNull
              : (definition as Prisma.InputJsonValue),
        }),
        ...(!equal(definitionVi, row.definitionVi) && {
          definitionVi: stored(definitionVi),
        }),
      },
    });
    bank += saved.count;
  }
  if (sessions.length)
    console.info(
      `R teaching format: ${lessons} session bodies, ${checks} self-checks, ${bank} bank questions.`,
    );
  return { lessons, checks, bank };
}
