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
import {
  macroOutcomesDepth,
  macroPolicyDepth,
} from "../packages/db/prisma/learning-content/textbook-path/macro-policy-depth";
import {
  spendingFiscalReading,
  type SpendingFiscalKey,
} from "../packages/db/prisma/learning-content/macroeconomics/spending-fiscal-readings";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import { moneyIslmReading } from "../packages/db/prisma/learning-content/macroeconomics/money-islm-readings";
import { moneyIslmStock } from "./macro-money-islm-stock";
import { inflationOpenReading } from "../packages/db/prisma/learning-content/macroeconomics/inflation-open-readings";
import { inflationOpenStock } from "./macro-inflation-open-stock";
import { openingWorkshop } from "../packages/db/prisma/learning-content/macroeconomics/opening-workshops";
import { openingWorkshopStock } from "./macro-opening-workshop-stock";

const courseId = "macroeconomics-1";
type Stock = readonly [string, string, ...string[]];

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
} satisfies Record<MacroMeasurementKey, Stock>;

const spendingFiscalStock = {
  "expenditure-consumption": [
    "Consumption, saving, and disposable income",
    "Tiêu dùng, tiết kiệm và thu nhập khả dụng",
    "34f06302b2b3b63d0a5a1d7741c2bbdacffe1d3c3186bf2a03a58cea6a8aca5b",
    "76d0954dad81a46c953ab1b7253c676f71c829adf1c7605b8ad2fadf02ed5b91",
    "e255323d30279e8f2071c3af398c3792f7d83a695d8f5cf6c73bedbce128622a",
  ],
  "expenditure-inventories": [
    "Inventories tell firms whether to expand",
    "Tồn kho báo hiệu có nên tăng sản xuất",
    "2127381d92d599fbabc9e9c224f00180b2bae36a2eb8f2d5e5503f3dd2c6c76f",
    "5a4a913c7cb24ddafaed2e08fe777ed494201e9b42e140c853344c2feae6afa7",
  ],
  "expenditure-multiplier": [
    "Why spending can have a multiplier",
    "Vì sao chi tiêu có thể có tác động số nhân",
    "2c8d5321a1214d1e7d9972d4f26b96297f9f8bc5eb534fd60bb47644adb19931",
    "2c2cae0056dab9f46a7148bd10cc0ef5c17ac0be0b8a0d5061fa6f4a26e630a3",
    "3112c5f247642f2bdd73f189b6e3423b9055cef6ee045a8036eaba678d0d6887",
    "8541f54aa01f2839ff000b97b786913a4fcb62f539f3cd444a0bf1305e641bf8",
    "358a99f45f557abc4e55dd69db766686eb8b23b2f7da79a50781c9b3f68cbfd0",
  ],
  "expenditure-thrift": [
    "When individual thrift lowers income",
    "Khi tiết kiệm cá nhân làm giảm thu nhập",
    "27c30420b40f9cd0909731ada0dc2733ad2c11c86ba01915e61eb8dd31d10e2e",
    "5a5340e24ee069adbf3d9f4c7cf0a727a9bd90d06895c0d478b5d6cb8cf72f99",
    "1c838c1095bcf1e5cfbbc369d7e69b1da772a40122036029e41124c82840467d",
    "87eefd6e5158e9381808e2fdb7e9fd24b06e1c8a3c1c3d35ea410b0368a62d44",
    "3d49972974a83e711d23ba9a3be2f62703cdc36f85d3162cf87bf16373307637",
  ],
  "fiscal-instruments": [
    "Purchases, taxes, and transfers",
    "Chi mua, thuế và chuyển giao",
    "bbb04df721bb0b1fd4362340e7c6d85a8e0ee3682ca759f42557b2340684a96e",
    "318e2a361ad23e31133b112b54b6efbe7288ecd270ce7e8da35faa16997352f5",
    "f05c2fadee4eac2fac5c706e430fa44b385a314e2c1a6da0cd66e8f53e11e024",
  ],
  "fiscal-stabilizers": [
    "Automatic stabilizers and budget balances",
    "Ổn định tự động và số dư ngân sách",
    "1fada89c441ec0cdadb7e51f165b4a9010b44f98ea66b4d0ce74ec73551f3755",
    "1c257bb112b03063f4d611ed514e779603aaa3210643093f0f8cb8f63e64eb8f",
  ],
  "fiscal-leakages": [
    "Open-economy leakages and the spending multiplier",
    "Rò rỉ và số nhân chi tiêu trong nền kinh tế mở",
    "ee5c87ec36ad9a15ebaa78b8a98ba4a503e1d05e7e1539c97569b7be467fb96f",
    "063579b5c1dbd12780833245f49493a04bbb31e115d2aec8a9dae3caf86d4970",
    "aabea6ac961492c2a6f54b8d91cc0a49e0cd318ea6bcdcbbc198b931558a5159",
    "5506a67e46b7f461ce1b1ce98013d00b72577f793cf4f7496bb62e7f9efd0251",
    "aa998d38249e860f37690b7475beaa854f92e3264e985c63d9570c438f3d9ae3",
  ],
  "fiscal-target": [
    "Close a gap, then audit assumptions",
    "Thu hẹp chênh lệch và kiểm tra giả định",
    "dd42b89a1f0180b0469812d6cb705abf76ed585524fbdd67f3e6909a528419c6",
    "c07d9d02ba39e45ad086676937b14b81104e0b73ae38f34cb104a549f74e2d36",
    "876e460a264e0b2712508a5855e667cfb2bc57a7cbec97893819f01ed5ea5576",
    "7875cee4203be7b215cc4b0fc5f8b286b48351f130624d0281ed2f3f667fc1e7",
    "0d0089a8b52b7830134b15931e6143abb67b318b726ead42caeb455cb16843e1",
  ],
} satisfies Record<SpendingFiscalKey, Stock>;

function readingRevisions<K extends string>(
  rows: Record<K, Stock>,
  build: (key: K) => {
    title: string;
    titleVi: string;
    content: string;
    contentVi: string;
  },
  type: "LESSON_TEXT" | "LESSON_WORKSHOP" = "LESSON_TEXT",
) {
  return (Object.keys(rows) as K[]).map((key) => {
    const [title, titleVi, ...hashes] = rows[key];
    return {
      id: `${courseId}-${key}`,
      type,
      previousTitle: { title, titleVi },
      hashes,
      next: build(key),
    };
  });
}

const {
  key: gdpPreviewKey,
  title,
  titleVi,
  content,
  contentVi,
} = lessonRows(macroOverviewDepth).texts.find(
  ({ key }) => key === "textbook-measuring-output-with-common-prices-v1",
)!;

const revisions = [
  ...readingRevisions(stock, macroMeasurementReading),
  ...readingRevisions(spendingFiscalStock, spendingFiscalReading),
  ...readingRevisions(moneyIslmStock, moneyIslmReading),
  ...readingRevisions(inflationOpenStock, inflationOpenReading),
  ...readingRevisions(openingWorkshopStock, openingWorkshop, "LESSON_WORKSHOP"),
  {
    id: `${macroOverviewDepth.moduleId}-${gdpPreviewKey}`,
    type: "LESSON_TEXT" as const,
    previousTitle: {
      title: "Nominal GDP, real GDP, and the GDP deflator",
      titleVi: "GDP danh nghĩa, GDP thực và chỉ số giảm phát GDP",
    },
    hashes: [
      "69972c1402ad7131bcd40a9db2965de429856fe10918ee82accef98a8a019e9d",
    ],
    next: { title, titleVi, content, contentVi },
  },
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
      [
        macroPolicyDepth[0]!,
        "469bd8306aa41c0c923efe4b21c48ba07a9cdb711fc0f759609374d7a017fbe2",
      ],
      [
        macroPolicyDepth[1]!,
        "eb021c862f5537d4f58bcdc59cbcf0a45beea116bbad2046c2cafe4181ba052f",
      ],
      [
        macroPolicyDepth[2]!,
        "c65906ebb9bcff005be1770934110b76ae724e9aa4e3ea709641c2ba697faab0",
      ],
      [
        macroPolicyDepth[3]!,
        "a090c80b6873453bdd93b16dc0389b8cdc453172a5c0cb735f449c545ef2f759",
      ],
      [
        macroOutcomesDepth[0]!,
        "3bc0bd187cb763384597a5b3d27b937ef7ccba63d42baa23ed94e688740b7c13",
      ],
      [
        macroOutcomesDepth[1]!,
        "38fe3ce164243614335a03aeea6f924d80613d9344b3539a753aea997f9d69ea",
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

export async function provisionMacroeconomicsTheoryReadings(
  tx: Prisma.TransactionClient,
  units = [
    "overview",
    "measurement",
    "expenditure",
    "fiscal",
    "money",
    "islm",
    "inflation",
    "open",
  ],
  includeWorkshops = true,
) {
  const targets = revisions.filter(
    ({ id, type }) =>
      (includeWorkshops || type !== "LESSON_WORKSHOP") &&
      units.some((unit) => id.startsWith(`${courseId}-${unit}-`)),
  );
  const saved = await tx.session.findMany({
    where: { id: { in: targets.map(({ id }) => id) }, module: { courseId } },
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
  for (const { id, type, previousTitle, hashes, next } of targets) {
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
