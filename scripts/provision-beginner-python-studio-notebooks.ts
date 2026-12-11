import { Prisma } from "@prisma/client";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import {
  studioTraceNotebooks,
  studioWorkshopNotebooks,
  type StudioTopic,
} from "../packages/db/prisma/learning-content/python-finance-lessons/studio-practice-notebooks";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const originalTrace: Record<StudioTopic, string> = {
  "ledger-csv-reconcile":
    "1f3bcea0643084c0b14d1e1a490991450dd997867d5a77fd6a03c34208d06aa3",
  "ledger-minimum-cash":
    "2aa4a559d6aedc1a370dab35b41cd566cbbd7e5ec06be5c726d83e1ac8be4fe7",
  "ledger-interest-function":
    "99e7d3bb2d192c9a0f3a16e97c6a5c5b41997a85cdf48a68807ac7e6ee1bbd7d",
  "ledger-overdraft-boundary":
    "91df892b39f4686ad29d67f8a91d2842771161f68a71d62f5bac8c24ce19e66d",
  "ledger-gui-validation":
    "8118acd3a3180677a8581b3bf5893982dee24ed5c1d60dfc41af0a31c76710ba",
  "ledger-signed-balances":
    "089b02d0e4d7f94964b1cdb0ab2e3e1bc811dcef11158d9d68147133f85c85dc",
  "ledger-integer-money":
    "001b37f8a7e58e63f7c76692ee08d030d52808ff5734fffe7703a5e52826e252",
  "ledger-quote-label":
    "d3f61280983ea18b39d9bb2a30559ba55f176daec30df2750e5c4d79a53b81ae",
  "ledger-reference-format":
    "e92557e7251e78532574ffd0e04f7f0e01285feaaa729f1564e0a082c679071a",
};

export async function provisionBeginnerPythonStudioNotebooks(
  tx: Prisma.TransactionClient,
) {
  const scope = { module: { courseId: beginnerPythonCourseId } } as const;
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      id: { contains: "-study-studios-v1-ledger-" },
      type: { in: ["LESSON_TEXT", "LESSON_INTERACTIVE", "LESSON_WORKSHOP"] },
    },
    select: {
      id: true,
      moduleId: true,
      type: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
      resourceUrl: true,
      estimatedMinutes: true,
      completionCheck: true,
    },
  });
  const labs = new Map(studioWorkshopNotebooks.map((plan) => [plan.id, plan]));
  const traces = new Map(studioTraceNotebooks.map((plan) => [plan.id, plan]));
  const changed = { labs: 0, workshops: 0, traces: 0 };
  for (const row of rows) {
    const prefix = row.moduleId + "-study-studios-v1-";
    if (!row.id.startsWith(prefix) || row.resourceUrl) continue;
    const match = /^(ledger-[a-z-]+)-(lab|practice|trace)$/.exec(
      row.id.slice(prefix.length),
    );
    if (!match) continue;
    const topic = match[1] as StudioTopic;
    const plan = labs.get(topic);
    if (!plan) continue;
    const role = match[2]!;
    const { completionCheck, ...baseline } = row;
    let render: (lang: 0 | 1) => string;
    let count: keyof typeof changed;
    if (role === "trace") {
      if (
        row.type !== "LESSON_TEXT" ||
        lessonContentFingerprint(row) !== originalTrace[topic]
      )
        continue;
      render = traces.get(topic)!.render;
      count = "traces";
    } else {
      const practice = role === "practice";
      const source = practice ? plan.original.practice : plan.original.lab;
      if (
        row.type !== (practice ? "LESSON_WORKSHOP" : "LESSON_INTERACTIVE") ||
        row.content !== source.content ||
        row.contentVi !== source.contentVi
      )
        continue;
      render = practice ? plan.renderPractice : plan.renderLab;
      count = practice ? "workshops" : "labs";
    }
    const updated = await tx.session.updateMany({
      where: {
        ...scope,
        ...baseline,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: { content: render(0), contentVi: render(1) },
    });
    changed[count] += updated.count;
  }
  return changed;
}
