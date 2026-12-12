import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { bisCourseId as courseId } from "../packages/db/prisma/learning-content/business-information-systems/model";
import {
  bisWorkshopCsv,
  bisWorkshopDownloads,
  bisWorkshopHref,
} from "../packages/db/prisma/learning-content/business-information-systems/workshop-downloads";
import {
  bisWorkshopAttachment,
  provisionBusinessInformationWorkshopDownloads,
} from "./provision-business-information-workshop-downloads";
import { buildBusinessInformationSystemsModules } from "./provision-business-information-systems";

const data = Object.entries(bisWorkshopDownloads);
const workshopIds = new Map(
  data.map(([key, x]) => [`${courseId}-${key}`, x.name]),
);
test("each workshop exports its own source records without moving or exposing the answer", () => {
  assert.equal(data.length, 8);
  const sessions = buildBusinessInformationSystemsModules().flatMap(
    (m) => m.sessions.create,
  );
  for (const [id, name] of workshopIds) {
    const lesson = sessions.find((row) => row.id === id)!;
    const file = data.find(([, x]) => x.name === name)![1];
    const href = bisWorkshopHref(name);
    const actual = readFileSync("apps/web/public" + href, "utf8").replaceAll(
      "\r\n",
      "\n",
    );
    assert.equal(actual, bisWorkshopCsv(file));
    assert.ok(
      file.rows.every((row) => row.length === file.header.length),
      name,
    );
    assert.equal(lesson.type, "LESSON_WORKSHOP");
    for (const lang of [0, 1] as const) {
      const body = (lang ? lesson.contentVi : lesson.content)!;
      const updated = bisWorkshopAttachment(body, name, lang);
      const [visible, closed] = updated.split("::reading-answer");
      assert.ok(visible?.includes(href));
      assert.equal(closed, body.split("::reading-answer")[1]);
      for (const [, other] of data.filter(([, value]) => value.name !== name)) {
        assert.ok(!updated.includes(bisWorkshopHref(other.name)));
      }
    }
  }
  const [, orders] = data.find(([, x]) => x.name === "order-handoffs")!;
  const due = orders.rows.filter((r) => r[1] === "order" && Number(r[5]) <= 12);
  for (const scenario of [false, true]) {
    const onTime = due.filter(
      (o) =>
        orders.rows
          .filter(
            (r) =>
              r[1] === "delivery" &&
              r[3] === o[2] &&
              Number(r[4]) <= Number(o[5]) &&
              (scenario || r[0] === "base"),
          )
          .reduce((a, r) => a + Number(r[6]), 0) >= Number(o[6]),
    );
    assert.equal(due.length, 3);
    assert.deepEqual(
      onTime.map((r) => r[2]),
      ["O-101"],
    );
  }
  const [, supplier] = data.find(
    ([, x]) => x.name === "supplier-master-and-documents",
  )!;
  assert.deepEqual(
    supplier.rows.filter((row) => row[2] === "081").map((row) => row[4]),
    ["TAX-A", "TAX-B"],
  );
  const [, settlement] = data.find(
    ([, x]) => x.name === "delivery-billing-and-cash",
  )!;
  const bill = settlement.rows.find((r) => r[0] === "invoice")!;
  const paid = settlement.rows.find((r) => r[0] === "payment")!;
  const credit = settlement.rows.find((r) => r[0] === "credit")!;
  assert.equal(
    Number(bill[4]) * Number(bill[5]) -
      Number(paid[7]) -
      Number(credit[4]) * Number(credit[5]),
    300,
  );
});

const url = process.env.BIS_WORKSHOP_DOWNLOAD_TEST_DATABASE_URL;
test(
  "updates eight existing workshops without rewriting edited material, grades or learner state",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("BIS worksheet rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const sessions = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const questions = () =>
              tx.learnBankQuestion.findMany({
                where: { bank: { session: { module: { courseId } } } },
                orderBy: { id: "asc" },
              });
            const stock = await sessions();
            const [custom, saved] = stock.filter((x) => workshopIds.has(x.id));
            assert.ok(custom && saved);
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: custom.contentVi + "\n\nGhi chú giảng viên." },
            });
            const learner = await tx.user.create({
              data: {
                email: `${randomUUID()}@example.test`,
                passwordHash: "unused",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: learner.id, progressPercentage: 41 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: learner.id,
                sessionId: saved.id,
                method: "READING_TIME",
              },
            });
            const final = stock.find((x) => x.assessmentKind === "FINAL")!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.learnExercise!.id,
                userId: learner.id,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: [{ prompt: "Frozen" }],
                answers: {},
              },
            });
            const banks = await questions();
            const before = await sessions();
            assert.equal(
              await provisionBusinessInformationWorkshopDownloads(tx),
              7,
            );
            assert.equal(
              await provisionBusinessInformationWorkshopDownloads(tx),
              0,
            );
            assert.deepEqual(
              await sessions(),
              before.map((row) => {
                const name = workshopIds.get(row.id);
                if (!name || row.id === custom.id) return row;
                return {
                  ...row,
                  content: bisWorkshopAttachment(row.content!, name, 0),
                  contentVi: bisWorkshopAttachment(row.contentVi!, name, 1),
                };
              }),
            );
            assert.deepEqual(await questions(), banks);
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: custom.contentVi },
            });
            assert.equal(
              await provisionBusinessInformationWorkshopDownloads(tx),
              1,
            );
            await validateCourseAssessments(tx, courseId);
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
