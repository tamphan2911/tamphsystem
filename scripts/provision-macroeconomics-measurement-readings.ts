import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import {
  macroMeasurementReading,
  type MacroMeasurementKey,
} from "../packages/db/prisma/learning-content/macroeconomics/measurement-readings";
import {
  macroDetailedMeasurement,
  macroOverviewDepth,
} from "../packages/db/prisma/learning-content/textbook-path/macro-measurement-depth";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";

const courseId = "macroeconomics-1";

// Match the exact bilingual bodies of earlier releases, not a title or passage.
const stock = {
  "overview-potential": [
    "Potential output and the business cycle",
    "Sản lượng tiềm năng và chu kỳ kinh tế",
    "b921aa36fa7de04d3a7e8943914603786e3c92fba15b7b5282322f76bccaa729",
    "32794c3a9d266ba426cfa27e6b9a1aa910e3a510d4c875a73978b0244943d72c",
    "483fc6b273ff45172394b18804b4a36f8f475b0680446e69296815f9483bf839",
    "722485734b0a337bc3d2213169f43380f8b1257fe1f3baa85c9f7003842ce14f",
    "b8a599d7e8f3f64b26958b2d17aa676f62c1dc3bf96f0210dc7bbf3b9f2ee3cc",
  ],
  "overview-aggregate-curves": [
    "Why AD and SRAS cross",
    "Vì sao AD và SRAS giao nhau",
    "23806fb5c076f0fc9dce3bbcd65d0a4bafb6d715271f841dfc85cded82c93560",
    "4be28d21b4e8e362717de0b36b705ac52e623df4f9ccf71ace9b220b237e0d1e",
    "31facbca60da2ccc6ba0472dd35c75f10db999259bfd15b5aa8ea346bf335ed7",
  ],
  "measurement-gdp": [
    "Count production without counting it twice",
    "Tính sản xuất mà không đếm trùng",
    "225892f594fec8e8f51e1530ab94e907712de1e9dff0daab2865440acf5afca7",
    "2d06cc14e5860d6090c37d7c5172228a7c94f1ac523ad109fcfbd11718c209cc",
  ],
  "measurement-accounts": [
    "Expenditure, income, and national ownership",
    "Chi tiêu, thu nhập và quyền sở hữu quốc gia",
    "3eec7d4d150f79f117ad0e9f44b4c82acbfbf98b378db8b676b6b4dca6cee195",
    "78f72d6cc7c8f0ce566611fd24eb37ba9424413d02e1992b81ee7fba4dfef136",
    "48b9669eb20fafb7c21371312db21c7263145c6a4fcde97ea2b7c9b9b8c3a409",
    "1130fe55d7bed66233a17b241268d1f7d84d0c1ab6031700a56c822bab60da75",
  ],
  "measurement-jobs": [
    "Labor force, participation, and Okun’s law",
    "Lực lượng lao động, tham gia và định luật Okun",
    "8f36267366dd7fad68296010981cf892b2112a16eaa5290f4ddc269fa50ff101",
    "aa74d9ec1a5590a03161cefe131f9e58aca78caeae9a26c0da06c8c641c4095e",
    "8c6c6f5160241c5ae8aaf80a0c405dc5e7bad5e11ab2ad0480296d7fed1155d6",
  ],
  "measurement-prices": [
    "Real GDP, deflators, and CPI",
    "GDP thực, chỉ số giảm phát và CPI",
    "496cf434fa04850a5b26491e07111ba9d1de62d2e03c7358955321ae90e67ab5",
    "196c306e1712baac935b0abf29fd8b3a98a1160e80051018e9edd273813e61a8",
    "21077a37a9f42dff20647328adb084e31840f33ab14dfd8ddacaa5572d149251",
    "2f9d99479c646bebed42b60cfd4a7249327fcab82a5128cc6a5eb344bfc10b73",
  ],
} satisfies Record<MacroMeasurementKey, readonly [string, string, ...string[]]>;

const revisions = [
  ...(Object.keys(stock) as MacroMeasurementKey[]).map((key) => {
    const [title, titleVi, ...hashes] = stock[key];
    return {
      id: `${courseId}-${key}`,
      type: "LESSON_TEXT" as const,
      previousTitle: { title, titleVi },
      hashes,
      next: macroMeasurementReading(key),
    };
  }),
  ...(
    [
      [
        macroOverviewDepth,
        "f8ed469d0df9708dab08431465b3f2666691fb7e74bac73e68212b9331c1276c",
      ],
      [
        macroDetailedMeasurement,
        "fdf2a749e7fba30a79dcac72afd43cd2e3b3cbffc4726c554e346ae8439d02cd",
      ],
    ] as const
  ).map(([section, hash]) => {
    const { key, content, contentVi } = lessonRows(section).review;
    return {
      id: `${section.moduleId}-${key}`,
      type: "LESSON_EXPLORATION" as const,
      previousTitle: null,
      hashes: [hash] as readonly string[],
      next: { content, contentVi },
    };
  }),
];

export async function provisionMacroeconomicsMeasurementReadings(
  tx: Prisma.TransactionClient,
) {
  const saved = await tx.session.findMany({
    where: { id: { in: revisions.map(({ id }) => id) }, module: { courseId } },
    select: {
      id: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
    },
  });
  const rows = new Map(saved.map((row) => [row.id, row]));
  const updated: string[] = [];
  const retained: string[] = [];
  for (const { id, type, previousTitle, hashes, next } of revisions) {
    const row = rows.get(id);
    if (
      !row ||
      (row.content === next.content && row.contentVi === next.contentVi)
    )
      continue;
    const hash = createHash("sha256")
      .update(JSON.stringify([row.content, row.contentVi]))
      .digest("hex");
    if (!hashes.includes(hash)) {
      retained.push(id);
      continue;
    }
    const canRename =
      previousTitle &&
      row.title === previousTitle.title &&
      row.titleVi === previousTitle.titleVi;
    const result = await tx.session.updateMany({
      where: { ...row, type, assessmentKind: null, module: { courseId } },
      data: {
        content: next.content,
        contentVi: next.contentVi,
        ...(canRename && next),
      },
    });
    if (result.count) updated.push(id);
  }
  if (updated.length)
    console.info("Macroeconomics I readings:", updated.join(", "));
  if (retained.length)
    console.info("Macroeconomics I kept existing text:", retained.join(", "));
  return updated;
}
