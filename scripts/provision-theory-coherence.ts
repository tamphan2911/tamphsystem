import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { buildMacroeconomics } from "../packages/db/prisma/learning-content/macroeconomics";
import { macroTwoLabor } from "../packages/db/prisma/learning-content/macroeconomics-2/labor";
import { macroTwoInflation } from "../packages/db/prisma/learning-content/macroeconomics-2/inflation";
import { buildMicroeconomics } from "../packages/db/prisma/learning-content/microeconomics";
import { buildResearchMethods } from "../packages/db/prisma/learning-content/research-methods";
import {
  buildUelCourse,
  completedUELCourses,
} from "../packages/db/prisma/learning-content/uel";
import { miningInheritedUpdates } from "../packages/db/prisma/learning-content/uel/data-mining-inherited";

function bodyFingerprint(content: string | null, contentVi: string | null) {
  return createHash("sha256")
    .update(JSON.stringify([content, contentVi]))
    .digest("hex");
}

const macroOverview = buildMacroeconomics().find(
  ({ key }) => key === "overview",
)!.sequence;
const researchDesign = buildResearchMethods().find(
  ({ key }) => key === "design",
)!.sessions;
const basic = completedUELCourses.find(
  ({ id }) => id === "basic-data-analysis",
)!;
const classification = buildUelCourse(basic.id, basic.materials).modules.find(
  ({ id }) => id === "basic-data-analysis-classification",
)!;
const microFoundations = buildMicroeconomics().find(
  ({ key }) => key === "foundations",
)!.lessons;

// Known bilingual bodies from release rehearsals. Unrecognized bodies, including
// instructor changes in only one language, are deliberately left untouched.
const revisions = [
  {
    courseId: "macroeconomics-1",
    id: "macroeconomics-1-overview-indicators",
    oldTitle: [
      "What does the economy produce?",
      "Nền kinh tế sản xuất được gì?",
    ],
    next: macroOverview.find(({ key }) => key === "indicators")!,
    stock: [
      "c80c7127ce898a3b0f33bab4b816ea6e58f804fb2c3886488d63116ffdb82267",
      "4efaafab2a649d7ce085cc50f30ad97c6e988d348428bb1b53649115b3b69086",
      "6288e2934a4b0f537c1a2bf033a0c2849a6c034eb8a8c166afc995f828febb6f",
      "71aa50602d89e8dfcf68ad65fe2ee0aedf056a9fd8da1827d8fe55863a01357e",
    ],
  },
  {
    courseId: "macroeconomics-1",
    id: "macroeconomics-1-overview-shocks",
    oldTitle: [
      "Recognize shocks and policy trade-offs",
      "Nhận diện cú sốc và đánh đổi chính sách",
    ],
    next: macroOverview.find(({ key }) => key === "shocks")!,
    stock: [
      "ed839cf7c090da7282be9631870f47ede8bc6c071b44d0f43884bf1a1cba3b7a",
      "caed6af00231a02d29d9a5324d2d52540c5ac74b446926ce0818dab36703d89b",
      "55eeb6dd6db24198b7d76634bc2f07e113bfd1e7e82a66cf72ee47a67f103e70",
      "248ece1d5e1adce7f3515912d249162f96d36eb474660d2ad88ae7f46c33b854",
    ],
  },
  {
    courseId: "macroeconomics-2",
    id: "macroeconomics-2-labor-wage-setting",
    next: macroTwoLabor.lessons.find(({ key }) => key === "wage-setting")!,
    stock: ["8fe3d83f948fc6f89f3703912a81b6301461e0c0d02d8917161e75ca5899c262"],
  },
  {
    courseId: "macroeconomics-2",
    id: "macroeconomics-2-inflation-phillips-decomposition",
    next: macroTwoInflation.lessons.find(
      ({ key }) => key === "phillips-decomposition",
    )!,
    stock: ["e2b906e14725becfb1fb15d5e16c0d80b4c1a665132a4e5d8c35fa524f42edaa"],
  },
  {
    courseId: "microeconomics",
    id: "microeconomics-foundations-scarcity",
    next: microFoundations.find(({ key }) => key === "scarcity")!,
    stock: [
      "81c1da832fdb833b8c1d642461fc9084544ed8602f406c0d5c604d4d3d3ad7db",
      "c6aa5a3ed0627c90e736c0d4ceb8524cdfbfad8bfe41283a485a39937dcce616",
    ],
  },
  {
    courseId: "research-methods-finance-banking",
    id: "research-methods-finance-banking-design-scope",
    next: researchDesign.find(({ key }) => key === "scope")!,
    stock: ["d7ba7494bdf4faa4a063ec0527da2296c1d42478df3d4ab195c9483bcef163f5"],
  },
  {
    courseId: "data-mining",
    id: "data-mining-similarity-neighborhood-concept",
    next: miningInheritedUpdates().find(
      ({ id }) => id === "data-mining-similarity-neighborhood-concept",
    )!,
    stock: ["b8d3d72227bc08d6a1da591303a284dfccabbc58e09562a1f1f1368496797bc5"],
  },
  {
    courseId: "basic-data-analysis",
    id: "basic-data-analysis-classification-classification-brief",
    next: classification.sessions.find(
      ({ key }) => key === "classification-brief",
    )!,
    stock: ["f79f1c2587734f5bee99de0a5b9e7063873cdf74a17163737ab8f2ebf34be172"],
  },
  {
    courseId: "basic-data-analysis",
    id: "basic-data-analysis-classification-learn-a-label-concept",
    next: classification.sessions.find(
      ({ key }) => key === "learn-a-label-concept",
    )!,
    stock: ["00f62f928292123a89569a7f254695a5882127d8773ef01ffff349e8e7de9f95"],
  },
];

export async function provisionTheoryCoherence(tx: Prisma.TransactionClient) {
  const saved = await tx.session.findMany({
    where: {
      type: "LESSON_TEXT",
      assessmentKind: null,
      id: { in: revisions.map(({ id }) => id) },
    },
    select: {
      id: true,
      content: true,
      contentVi: true,
      title: true,
      titleVi: true,
    },
  });
  const rows = new Map(saved.map((row) => [row.id, row]));
  const updated: string[] = [];
  for (const { id, courseId, next, oldTitle, stock } of revisions) {
    const row = rows.get(id);
    if (!row || !stock.includes(bodyFingerprint(row.content, row.contentVi)))
      continue;
    const canRename =
      oldTitle && row.title === oldTitle[0] && row.titleVi === oldTitle[1];
    const { count } = await tx.session.updateMany({
      where: {
        ...row,
        type: "LESSON_TEXT",
        assessmentKind: null,
        module: { courseId },
      },
      data: {
        content: next.content,
        contentVi: next.contentVi,
        ...(canRename && { title: next.title, titleVi: next.titleVi }),
      },
    });
    if (count) updated.push(id);
  }
  if (updated.length) console.info("Theory coherence:", updated.join(", "));
  return updated;
}
