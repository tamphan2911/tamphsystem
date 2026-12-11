import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { readCompletionCheck } from "../apps/web/sites/learn/lib/completionRules";
import { calculationClinic } from "../packages/db/prisma/learning-content/economics-sessions";
import {
  macroCalculations,
  type MacroChapterKey,
} from "../packages/db/prisma/learning-content/macroeconomics/calculations";
import stock from "../packages/db/prisma/learning-content/macroeconomics/stock-lesson-fingerprints.json";
import { workedSteps } from "../packages/db/prisma/learning-content/worked-solutions";
import { synthesisReading } from "../packages/db/prisma/learning-content/macroeconomics/synthesis-reading";

const courseId = "macroeconomics-1";
const releasedVariants: Record<string, readonly string[]> = {
  "overview-guided-calculation-a": [
    "d5103fc5eb292ec1bbcef5377413c575f06a5ef6305b4b8fef62c29c72d7cab9",
    "097fde5d0388a4d66922473bbfaafab66e96db9862228f5f352b577a428c703e",
  ],
  "overview-guided-calculation-b": [
    "cbb261d699e746e72d2866476980b3a794ebbbe93d865aee42db28fbbd6bebc3",
    "a356f649b0c0ed50c9393b09f570462b8e34d489223df32ae6096f71fc911ceb",
  ],
  "measurement-guided-calculation-a": [
    "758863fa246bd121da8c6a3039db6bb637ffd3da36c4405641ceef025083a448",
    "3a971043062d3784b5ae66241a27340138852aab769a1c5f443444104c2632a7",
  ],
  "measurement-guided-calculation-b": [
    "e513a392a507933d71dabd7089d3241967fff067df6048d11cee5d7743ea861e",
    "3402a8a1a09bb1434307ca41fbd6e229966309fbe09ff9a3fd833a438dec6430",
  ],
  "expenditure-guided-calculation-a": [
    "4650f808c76ee2689098fb021052e5efafeedd37f992900e18ed208e80bcdf8a",
    "63d2408a83cb907d380fb17443faf666856df83b4036c8119c98f0616d0d27a8",
  ],
  "money-guided-calculation-a": [
    "d08ea24cbdcdf9fba8e48cba5432bc9e9cc23b045eedd40d4e1d98fe1435d473",
    "df0d534191e2d4231ab0a2fee8dac3f739035bf0b807a83e08f790798b2346e0",
  ],
  "inflation-guided-calculation-a": [
    "ff84d60340b48bae576a31f448197d5d2c34a89bf4dc05d0f69986e3beabf76c",
    "b5655cae59727cb620ec07a45785cdcfddf5231e907f658b5635d8e5c60b2ace",
  ],
};

const clinics = new Map<
  string,
  {
    row: ReturnType<typeof calculationClinic>;
    answer: readonly string[];
  }
>(
  (Object.keys(macroCalculations) as MacroChapterKey[]).flatMap((unit, index) =>
    (["a", "b"] as const).map((variant, n) => {
      const key = `guided-calculation-${variant}`;
      const seed = (n ? 11 : 2) + index;
      const model = macroCalculations[unit][n]!;
      const row = calculationClinic(model, key, seed);
      const practice = model.caseAt(seed + 7);
      return [
        `${courseId}-${unit}-${key}`,
        {
          row,
          answer: ([0, 1] as const).map((lang) =>
            workedSteps(model, practice, lang, "worked"),
          ),
        },
      ] as const;
    }),
  ),
);

export async function provisionMacroClinicSolutions(
  tx: Prisma.TransactionClient,
) {
  const saved = await tx.session.findMany({
    where: {
      id: { in: [...clinics.keys()] },
      module: { courseId },
      type: "LESSON_WORKSHOP",
      assessmentKind: null,
    },
    select: { id: true, content: true, contentVi: true, completionCheck: true },
  });
  const updated: string[] = [];
  for (const row of saved) {
    const clinic = clinics.get(row.id)!;
    const check = readCompletionCheck(row.completionCheck);
    const knownCheck = clinic.row.completionCheck!;
    if (
      !check ||
      !row.content ||
      !row.contentVi ||
      check.prompt !== knownCheck.prompt ||
      check.options[check.correct] !== knownCheck.options[knownCheck.correct]
    )
      continue;
    const hash = createHash("sha256")
      .update(JSON.stringify([row.content, row.contentVi]))
      .digest("hex");
    if (
      hash !== (stock as Record<string, string>)[row.id] &&
      !releasedVariants[row.id.slice(courseId.length + 1)]?.includes(hash)
    )
      continue;
    const withSolution = (body: string, lang: 0 | 1) =>
      [
        body,
        "::reading-answer",
        clinic.answer[lang],
        "::end-reading-answer",
      ].join("\n\n");
    const { count } = await tx.session.updateMany({
      where: {
        id: row.id,
        content: row.content,
        contentVi: row.contentVi,
        module: { courseId },
        type: "LESSON_WORKSHOP",
        assessmentKind: null,
      },
      data: {
        content: withSolution(row.content, 0),
        contentVi: withSolution(row.contentVi, 1),
      },
    });
    if (count) updated.push(row.id);
  }
  const synthesisId = `${courseId}-open-regional-policy-synthesis-v1`;
  const synthesis = await tx.session.findUnique({
    where: { id: synthesisId },
    select: { content: true, contentVi: true },
  });
  if (
    synthesis &&
    createHash("sha256")
      .update(JSON.stringify([synthesis.content, synthesis.contentVi]))
      .digest("hex") ===
      "9a1b655a15ca97849048e0a076e92f243590f6873b1f2e03905149e712189366"
  ) {
    const { count } = await tx.session.updateMany({
      where: {
        id: synthesisId,
        ...synthesis,
        module: { courseId },
        type: "LESSON_WORKSHOP",
        assessmentKind: null,
      },
      data: { content: synthesisReading[0], contentVi: synthesisReading[1] },
    });
    if (count) updated.push(synthesisId);
  }
  if (updated.length)
    console.info(
      `Macroeconomics I clinic solutions: ${updated.length} updated.`,
    );
  return updated;
}
