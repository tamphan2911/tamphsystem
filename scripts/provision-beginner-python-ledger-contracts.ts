import { Prisma } from "@prisma/client";
import { isDeepStrictEqual } from "node:util";
import { currentLedgerCase } from "../packages/db/prisma/learning-content/python-finance-lessons/ledger-contract-audit";
import { ledgerWorkedReadings } from "../packages/db/prisma/learning-content/python-finance-lessons/ledger-worked-audit";
import { notebookReadingBody } from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-reading";
import {
  beginnerPythonCourseId,
  beginnerPythonLedger,
} from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { ledgerCases } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster-cases";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const prefix = "python-finance-";
const priorReading: Readonly<Record<string, string>> = {
  "setup-ledger-worked-v1":
    "aa6198844181621d1a2cd781d1735db4e555d1c0ffbab785137bde31a8b69c4e",
  "numbers-ledger-worked-v1":
    "b75c102176ed403a8eb2c7ff6c99848c85fcbe32aeb45b6e043db4b1ec6652f0",
  "control-ledger-worked-v1":
    "a54f0cc01d96567a4db7a71899a8e779ee0bb9bd1f1fb6d097c1529ab3926c9c",
  "functions-ledger-worked-v1":
    "67ccb3018ee3333a4e58518d24d1b73410c1a5e10ac7fabee837af6bdaf98997",
  "strings-ledger-worked-v1":
    "812ec58deb8fed79f3084ff49dcd712663d683f5ca2efb1f3770cdce8e11c743",
  "lists-ledger-worked-v1":
    "cbafb2e3e716272dc8c0adae63eeac9c56069890e726cc9aa341bd5de224b7e7",
  "files-ledger-worked-v1":
    "0ed573bee5c853e7345ca23ab30bacf4d2a073bd09e21dc46df756a3093738ea",
  "files-guided-trace":
    "49c1d412630078bfe4e20cf91da15e4f25cec14c0fba7a7fcf701224ab4aaf1b",
};

const revisedUnits = ["strings", "files"] as const;
type RevisedUnit = (typeof revisedUnits)[number];
const gradedTests = (key: RevisedUnit) =>
  currentLedgerCase(key).cases.map(([input, expected]) => ({
    input: JSON.stringify(input),
    expectedOutput: JSON.stringify(expected),
  }));

function submitCopy(key: RevisedUnit, lang: 0 | 1) {
  const plan = currentLedgerCase(key);
  const [sample, expected] = plan.cases[0]!;
  return [
    plan.contract[lang],
    lang
      ? "Viết phần thân hàm solve(data). Trình chạy đọc một dòng JSON và chuyển thành giá trị Python trước khi gọi hàm. Giữ nguyên phần đọc và in kết quả."
      : "Implement the body of solve(data). Learn reads one JSON line and converts it to a Python value before calling your function. Keep the input and output lines unchanged.",
    lang ? "## Dữ liệu mẫu để chạy thử" : "## Sample program input",
    "\x60\x60\x60json\n" + JSON.stringify(sample) + "\n\x60\x60\x60",
    lang ? "## Kết quả cần in" : "## Expected output",
    "\x60\x60\x60text\n" + JSON.stringify(expected) + "\n\x60\x60\x60",
    lang
      ? "Dán cả dòng JSON vào ô Dữ liệu đầu vào. Dấu ngoặc kép ở hai đầu thuộc dữ liệu JSON. Sau khi chạy mẫu, chọn **Kiểm thử bài làm** để chạy đủ năm ca."
      : "Paste the full JSON line into Program input. The outer double quotes are part of the JSON input. After running the sample, use **Check solution** to run all five cases.",
  ].join("\n\n");
}

export async function provisionBeginnerPythonLedgerContracts(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    module: { courseId: beginnerPythonCourseId },
    resourceUrl: null,
  } as const;
  const introKeys = revisedUnits.map((key) => key + "-ledger-intro-v1");
  const submitKeys = revisedUnits.map((key) => key + "-ledger-submit-v1");
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      id: {
        in: [...Object.keys(priorReading), ...introKeys, ...submitKeys].map(
          (key) => prefix + key,
        ),
      },
    },
    select: {
      id: true,
      title: true,
      titleVi: true,
      type: true,
      content: true,
      contentVi: true,
      estimatedMinutes: true,
      completionCheck: true,
      completionTests: true,
      initialCode: true,
      expectedOutput: true,
      codingLanguage: true,
    },
  });
  const changed = { readings: 0, introductions: 0, submissions: 0 };
  for (const row of rows) {
    const key = row.id.slice(prefix.length);
    const { completionCheck, completionTests, ...before } = row;
    const where: Prisma.SessionWhereInput = {
      ...scope,
      ...before,
      completionCheck: {
        equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
      },
    };
    const reading = ledgerWorkedReadings[key];
    if (reading) {
      if (
        row.type !== "LESSON_TEXT" ||
        lessonContentFingerprint(row) !== priorReading[key]
      )
        continue;
      const [title, titleVi] = reading.title;
      const result = await tx.session.updateMany({
        where,
        data: {
          title,
          titleVi,
          content: notebookReadingBody(reading, key, 0),
          contentVi: notebookReadingBody(reading, key, 1),
        },
      });
      changed.readings += result.count;
      continue;
    }
    const unit = revisedUnits.find((name) => key.startsWith(name + "-"));
    if (!unit) continue;
    const [intro, , submit] = beginnerPythonLedger(unit);
    const introduction = key.endsWith("-intro-v1");
    const original = introduction ? intro! : submit!;
    if (
      row.type !== original.type ||
      row.content !== original.content ||
      row.contentVi !== original.contentVi ||
      row.title !== original.title ||
      row.titleVi !== original.titleVi ||
      row.expectedOutput !== null ||
      completionCheck !== null
    )
      continue;
    if (introduction) {
      const contract = currentLedgerCase(unit).contract;
      const result = await tx.session.updateMany({
        where,
        data: {
          content: row.content.replace(
            ledgerCases[unit].contract[0],
            contract[0],
          ),
          contentVi: row.contentVi.replace(
            ledgerCases[unit].contract[1],
            contract[1],
          ),
        },
      });
      changed.introductions += result.count;
    } else {
      if (
        row.codingLanguage !== original.codingLanguage ||
        row.initialCode !== original.initialCode ||
        !isDeepStrictEqual(completionTests, original.completionTests)
      )
        continue;
      const result = await tx.session.updateMany({
        where: {
          ...where,
          completionTests: {
            equals: original.completionTests as Prisma.InputJsonValue,
          },
        },
        data: {
          content: submitCopy(unit, 0),
          contentVi: submitCopy(unit, 1),
          completionTests: gradedTests(unit),
        },
      });
      changed.submissions += result.count;
    }
  }
  return changed;
}
