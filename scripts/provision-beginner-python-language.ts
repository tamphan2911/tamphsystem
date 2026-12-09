import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import oldTranslations from "../packages/db/prisma/learning-content/python-finance.vi.json";
import { csvSchemaLesson } from "../packages/db/prisma/learning-content/python-finance-lessons/csv-schema";
import { reviseLedgerReading } from "../packages/db/prisma/learning-content/python-finance-lessons/ledger-reading-notes";
import { viInheritedLesson } from "../packages/db/prisma/learning-content/python-finance-lessons/vi-lesson-edits";
import {
  viOverview,
  viOverviews,
} from "../packages/db/prisma/learning-content/python-finance-lessons/vi-overviews";
import {
  beginnerPythonCourseId,
  beginnerPythonLedger,
  beginnerPythonModules,
} from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";

const marker = "beginner-python-clear-vietnamese-v1";
const prefix = "python-finance-";

// These hashes are from the stock database after the earlier wording and reading passes.
const overviewBaselines = {
  "45458336ac4651733adee0749622318b87056124268ee69ad334b6dff9e2ba85": "setup",
  c42d16aa2d4d5b960404fadb953d84248cf3ce613d69fd58c72171d19420c386: "numbers",
  "9188bc7fbb9fd28e1f3f7e9fc674ebbd6c6ffe9458e1ee5fc3cea348512acf26": "control",
  fd7868b0ea3db7cd9838d77ef8f94f8ba57acdefdc6ff8e4f36758495ac60465: "functions",
  d8bb414340e78e11757f7eec2cdf9735bf096fd71bf4e8e7868d39f580534582: "strings",
  "73917fddf6c89be76f077ca768652ca4de6aec7d15de16fc71726a8b538368e5": "lists",
  "92cdf43e97f0a12d62b3c2c302a206bd2fd87b4d8aaa2e81a955d87c3a608f4a": "files",
  c3f67548397af78a937eeeb726b249bf94387db02bf14e40d150269ee7a8b54f: "tkinter",
} satisfies Record<string, keyof typeof viOverviews>;

const lessonBaselines: Readonly<Record<string, string>> = {
  "setup-first-program":
    "8401dcf7dcc333e33f0581107c6686c071ff8de5da3890524a00f684b9eaa883",
  "numbers-type-choices":
    "4f4120ec29847571daf05c784c30c650c4be00389d94bc7142f994cf1fbe4110",
  "numbers-operators-and-units":
    "07b652d0d29fff1a1e2932100f3055c7ad0bd391c323663f236aeda9a65e477f",
  "numbers-keyboard-and-output":
    "8855c71c7806e3e50f379160d6e4b8d5beac2b761079d9f89c43918d91562a23",
  "numbers-classify-errors":
    "b03d8c565f1579d20b1df40e6ec803d10114b788bfc79061c043745db17d08ab",
  "control-boolean-tests":
    "31d25c86878ecb401af35af398516b75ceee11b677819cc799fb5f63a6772844",
  "control-if-else":
    "844c19c59f025f9f17d83699228be52a7030e536f6a70a78efbbe9e68da540c4",
  "functions-define-and-call":
    "682f9224fc249694bdc672b381d99117ff6087d2a7411401b1c25c8413e77700",
  "functions-trace-function":
    "1f18bc36f456e112e97236937b347479f81661a49575615b59a97a2a943cf324",
  "functions-scope-defaults":
    "a15c9e567edcd4e4d1684da98012369399029fce8969a2503f22afb226e47238",
  "strings-normalize-and-inspect":
    "4781e9572b1efea0fdfcc4b075d2a450b5cf36b06621a9417bc4a166e27ed6f7",
  "lists-slicing-and-sorting":
    "d23468a5ed340e3ce513858fc0ad3138017191cdb3de9ed40a35e16c156e4aed",
  "files-files-and-formats":
    "7c36244f253edc601954552b83c16a65c8d700c6981854a0272975c55caeb3bb",
  "files-csv-schema":
    "2a2be98281f5d8d92734cd16dcc05c48e81eeffa7d90fa00e2229092c2adf90a",
  "files-sample-ledger":
    "48d386728908015286a9709fa53514940540c383dbe3e431925afb631e35fb9e",
  "tkinter-layout-controls":
    "820793e0eb7520ad3bc6cf30b36c3f2628c8e00a5faff934ef86f82bfdb98f99",
  "tkinter-callback-and-validation":
    "3de9dc8f41dec690311854ed0eb7c3bdd41a87648c76c316f8f1358253e63bdb",
};

const stockTitleVi = new Map<string, string>(
  beginnerPythonModules.flatMap((module, index) =>
    Object.entries(oldTranslations.modules[index]!).map(
      ([key, old]) => [`${module}-${key}`, old.title] as const,
    ),
  ),
);
const sha = (body: string) => createHash("sha256").update(body).digest("hex");
const newWorkedLessons = new Map(
  beginnerPythonModules.map((key) => [`${key}-ledger-worked-v1`, key]),
);

export async function provisionBeginnerPythonLanguage(
  tx: Prisma.TransactionClient,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  const rows = await tx.session.findMany({
    where: {
      module: { courseId: beginnerPythonCourseId },
      type: { in: ["LESSON_TEXT", "LESSON_DOCUMENT"] },
    },
    select: {
      id: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
      module: { select: { title: true } },
    },
  });
  if (!rows.length) return;
  const changed = { overview: 0, lesson: 0, reading: 0 };
  for (const { module, ...row } of rows) {
    if (!row.content || !row.contentVi) continue;
    const key = row.id.startsWith(prefix) ? row.id.slice(prefix.length) : "";
    const worked = newWorkedLessons.get(key);
    const hash = sha(row.contentVi);
    const overview = overviewBaselines[hash as keyof typeof overviewBaselines];
    let data: Prisma.SessionUpdateManyMutationInput | undefined;
    let group: keyof typeof changed;
    if (worked) {
      const [, current] = beginnerPythonLedger(worked);
      const content = reviseLedgerReading(worked, row.content, 0);
      const contentVi = reviseLedgerReading(worked, row.contentVi, 1);
      if (
        content === row.content ||
        contentVi === row.contentVi ||
        content !== current?.content ||
        contentVi !== current.contentVi
      )
        continue;
      data = { content, contentVi };
      group = "reading";
    } else if (!key && overview && row.title === module.title) {
      const code = /^```python\n([\s\S]*?)\n^```$/m.exec(row.contentVi)?.[1];
      if (!code) continue;
      data = { contentVi: viOverview(viOverviews[overview], code) };
      group = "overview";
    } else if (lessonBaselines[key] === hash) {
      if (key === "files-csv-schema") {
        if (
          sha(row.content) !==
          "3acad5b7986365719e7b3a4e2db08f88f92e149d3f9d6fdbe699853275bc0769"
        )
          continue;
        data = { content: csvSchemaLesson(0), contentVi: csvSchemaLesson(1) };
        if (row.titleVi === stockTitleVi.get(key))
          data.titleVi = "Kiểm tra tiêu đề và từng bản ghi CSV";
      } else {
        const revised = viInheritedLesson(key, row.contentVi);
        if (!revised) continue;
        data = { contentVi: revised.contentVi };
        if (row.titleVi === stockTitleVi.get(key))
          data.titleVi = revised.titleVi;
      }
      group = "lesson";
    } else continue;
    const result = await tx.session.updateMany({ where: row, data });
    changed[group] += result.count;
  }
  await tx.learnProvisioning.create({ data: { key: marker } });
  console.info(
    `Intro Python language audit: ${changed.overview} overviews, ${changed.lesson} inherited lessons, ${changed.reading} readings revised.`,
  );
  return changed;
}
