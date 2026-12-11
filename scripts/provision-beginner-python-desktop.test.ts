import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import {
  desktopReadingBody,
  desktopReadings,
  layoutDemo,
  type DesktopTopic,
} from "../packages/db/prisma/learning-content/python-finance-lessons/desktop-audit";
import { readingNotebook } from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-reading";
import { beginnerPythonCourseId as courseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import {
  savingsCapstoneId,
  savingsCapstoneReferenceDir,
} from "../packages/db/prisma/learning-content/python-finance-lessons/savings-capstone";
import { provisionBeginnerPythonDesktop } from "./provision-beginner-python-desktop";

const topics = Object.keys(desktopReadings) as DesktopTopic[];
const publicFile = (asset: string) => resolve("apps/web/public" + asset);
function run(code: string, args: string[] = []) {
  const result = spawnSync(
    process.env.PYTHON_BIN ?? "python",
    ["-B", "-c", code, ...args],
    {
      encoding: "utf8",
      timeout: 10000,
    },
  );
  assert.equal(result.status, 0, result.error?.message ?? result.stderr);
  return result.stdout.trimEnd().replaceAll("\r\n", "\n");
}

test("the 16 localized notebooks work without Tkinter and put solutions after the task", () => {
  for (const key of topics) {
    const topic = desktopReadings[key];
    for (const locale of [0, 1] as const) {
      const lesson = desktopReadingBody(key, locale);
      const starter = companionPath(readingNotebook(key), locale);
      const solution = companionPath(readingNotebook(key), locale, true);
      const positions = [
        topic.foundation[locale],
        topic.source,
        topic.worked.code,
        topic.prompt[locale],
        starter,
        "::reading-answer",
        topic.answer.code,
        solution,
        "::end-reading-answer",
      ].map((x) => lesson.indexOf(x));
      assert(
        positions.every((x, i) => x >= 0 && (!i || x > positions[i - 1]!)),
        key,
      );
      assert.equal(
        lesson.includes(layoutDemo),
        key === "tkinter-layout-controls",
      );
      for (const path of [starter, solution]) {
        const { cells } = JSON.parse(
          readFileSync(publicFile(path), "utf8"),
        ) as {
          cells: { cell_type: string; source: string }[];
        };
        assert(cells[0]?.source.includes(topic.title[locale]));
        const code = cells
          .filter((cell) => cell.cell_type === "code")
          .map((cell) => cell.source);
        assert.deepEqual(code, [
          topic.worked.code,
          path === starter ? topic.starterCode : topic.answer.code,
        ]);
        assert.doesNotMatch(code.join("\n"), /(?:import|from) tkinter/);
        assert.equal(
          run(code.join("\n\n")),
          path === starter
            ? topic.worked.result
            : topic.worked.result + "\n" + topic.answer.result,
          path,
        );
      }
    }
  }
});

test(
  "real Tk buttons read current entries, replace errors, and keep status inside the window",
  { skip: process.env.LEARN_TK_UI_TEST !== "1" },
  () => {
    const code = `
import runpy
import sys
import tkinter as tk

from savings_app import build_window

root = tk.Tk()
root.withdraw()
try:
    fields, button, status = build_window(root)
    root.update_idletasks()
    assert status.get().startswith("Enter the three values")
    assert [field.grid_info()["row"] for field in fields] == [0, 1, 2]
    for field, value in zip(fields, ("1000", "NaN", "2")):
        field.insert(0, value)
    button.invoke()
    assert status.get().startswith("Error: Annual rate")
    fields[1].delete(0, "end")
    fields[1].insert(0, "5")
    button.invoke()
    assert status.get() == "Ending balance: 1102.50"
    fields[2].delete(0, "end")
    fields[2].insert(0, "0")
    button.invoke()
    assert status.get() == "Ending balance: 1000.00"
    frame = button.master
    status_label = next(widget for widget in frame.winfo_children() if widget.grid_info()["row"] == 4)
    root.deiconify()
    root.geometry("500x260+30+30")
    root.update()
    width = fields[0].winfo_width()
    root.geometry("640x260+30+30")
    root.update()
    assert fields[0].winfo_width() > width
    assert status_label.winfo_y() > button.winfo_y()
    assert status_label.winfo_x() + status_label.winfo_width() <= frame.winfo_width()
finally:
    root.destroy()

layout = runpy.run_path(sys.argv[1])
root = tk.Tk()
root.withdraw()
try:
    demo_fields, demo_button, demo_status = layout["build_window"](root)
    demo_fields[0].insert(0, "250")
    demo_fields[1].insert(0, "0")
    demo_button.invoke()
    assert demo_status.get() == "Principal: 250 | Rate: 0%"
finally:
    root.destroy()
print("Tk layout and capstone callbacks verified")
`;
    const bootstrap = "import sys\nsys.path.insert(0, sys.argv.pop(1))\n";
    assert.equal(
      run(bootstrap + code, [
        publicFile(savingsCapstoneReferenceDir),
        publicFile(layoutDemo),
      ]),
      "Tk layout and capstone callbacks verified",
    );
  },
);

const url = process.env.LEARN_INTRO_DESKTOP_AUDIT_DATABASE_URL;
test(
  "stock upgrades preserve saved attempts and individualized capstones",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback desktop audit");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const scope = { module: { courseId } };
            const sessions = () =>
              tx.session.findMany({
                where: scope,
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const before = await sessions();
            assert.equal(before.length, 188);
            const ids = [
              ...topics.map((key) => "python-finance-" + key),
              savingsCapstoneId,
            ];
            const capstone = before.find(
              (row) => row.id === savingsCapstoneId,
            )!;
            const custom = await tx.session.update({
              where: { id: capstone.id },
              data: {
                contentVi: capstone.contentVi + "\n\nYêu cầu riêng của lớp.",
              },
              include: { learnExercise: true },
            });
            const user = await tx.user.create({
              data: {
                email: "python-desktop-audit@example.invalid",
                passwordHash: "fixture",
              },
            });
            const sessionId = "python-finance-tkinter-desktop-and-events";
            assert(before.find((row) => row.id === sessionId)?.completionCheck);
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId,
                sessionId,
                completedAt: new Date("2026-05-02Z"),
                method: "READING_CHECK",
              },
            });
            const exam = before.find(
              (row) => row.assessmentKind === "FINAL",
            )?.learnExercise;
            assert(exam);
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: exam.id,
                deadlineAt: new Date("2027-05-02Z"),
                questions: [{ id: "saved", prompt: "Saved final item" }],
              },
            });
            assert.equal(await provisionBeginnerPythonDesktop(tx), 4);
            assert.equal(await provisionBeginnerPythonDesktop(tx), 0);
            assert.deepEqual(
              await tx.session.findUnique({
                where: { id: capstone.id },
                include: { learnExercise: true },
              }),
              custom,
            );
            await tx.session.update({
              where: { id: capstone.id },
              data: { contentVi: capstone.contentVi },
            });
            assert.equal(await provisionBeginnerPythonDesktop(tx), 1);
            assert.equal(await provisionBeginnerPythonDesktop(tx), 0);
            const after = await sessions();
            assert.equal(after.length, 188);
            for (const [i, prior] of before.entries()) {
              const row = after[i]!;
              if (!ids.includes(prior.id)) assert.deepEqual(row, prior);
              else {
                const { title, titleVi, content, contentVi, ...other } = row;
                assert.match(contentVi!, /::reading-answer/);
                assert.deepEqual(
                  {
                    ...other,
                    title: prior.title,
                    titleVi: prior.titleVi,
                    content: prior.content,
                    contentVi: prior.contentVi,
                  },
                  prior,
                );
              }
            }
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
