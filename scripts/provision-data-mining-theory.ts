import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import type { Locale } from "../packages/db/prisma/learning-content/reading-structure";
import {
  miningDistanceBridge,
  miningTextBridge,
  miningTheory,
  withMiningTheory,
} from "../packages/db/prisma/learning-content/uel/data-mining-theory";

const prefix = "data-mining-";
type Topic = keyof typeof miningTheory;

// Expected bilingual content after the previous teaching and link revisions.
const stock: Record<Topic, string> = {
  "workflow-decision":
    "32918d3ba2ae0df50bdb422613e1006acb4a96d7cbd90502220e69ddcedb15be",
  "workflow-grain":
    "014cafd270683f1cbcd7b4b1c493442f0bf54057f7c83b4e57dadc30af95c30b",
  "preparation-missing-outliers":
    "c793c9b354a3ee09c37248b5c74d508301bcad77fbb71d44c7770da21bded557",
  "visualization-scatter":
    "048938f66f98b317eab091e563a664cb636b3850716bc208aae48742f16bc130",
  "features-pca":
    "9b71331a02ad6355cc40e7807f398c8de9c8ca3fb87f54bb97fea987b41ff678",
  "similarity-partition":
    "4c4a4439395a6bfd806440a9718bf1432fcf5dc28f9d363112f76fb1660df3fd",
  "generalization-errors":
    "a4a686477a9749ec6f84880f447f6f7c7051781e4d95392d4c973154ede81663",
  "generalization-split":
    "0d1f355235f9ed8d149660e0b8e4570a6d768682488a6868a0bebc4bca892c87",
  "evaluation-threshold":
    "c2db2244002e08e2f900beea2e0f5d2ce818c79555918cb70b421135d1f52646",
  "web-coverage":
    "efa681d73e768b035c26de61b911a7ef15733a80af9d7881b9ebc88b2f2806ca",
  "text-weights":
    "79110d3b0236f86ef1fa01b1417e724911b2bfd9beec00e34cb8aca024409f29",
};

type Plan = {
  stock: string;
  type: "LESSON_TEXT" | "LESSON_EXPLORATION" | "LESSON_WORKSHOP";
  revise: (body: string, lang: Locale) => string;
};

const plans = new Map<string, Plan>(
  (Object.keys(miningTheory) as Topic[]).map((topic) => [
    `${prefix}${topic}-concept`,
    {
      stock: stock[topic],
      type: "LESSON_TEXT",
      revise: (body, lang) => withMiningTheory(miningTheory[topic], body, lang),
    },
  ]),
);

plans.set(`${prefix}similarity-distance-concept`, {
  stock: "fca64c46c11802ce7719998c4d0664f730e6d0e3f036d7721a2c0160cdde4612",
  type: "LESSON_TEXT",
  revise: (body, lang) => body + "\n\n" + miningDistanceBridge[lang],
});
plans.set(`${prefix}text-uel-mining-text-reading`, {
  stock: "a36db01e876c6a9c1835d4712b33b2c410ba8dfab39281a348cc4a47ee3a905a",
  type: "LESSON_TEXT",
  revise: (body, lang) => miningTextBridge[lang] + "\n\n" + body,
});
plans.set(`${prefix}text-text-notebook`, {
  stock: "8bdb9da3a14c21891d49a1f06ae6806a56aff4882d3dcb03339250d837280ff0",
  type: "LESSON_EXPLORATION",
  revise: (body, lang) => {
    const task = lang ? "\n\n## Yêu cầu" : "\n\n## Task";
    const opening = lang
      ? "## Môi trường chạy trên máy\n\nĐây là bài mở rộng tùy chọn. Phần bắt buộc không cần Python. Trong Anaconda Navigator, mở Jupyter Notebook từ môi trường đã cài scikit-learn và chọn kernel của môi trường đó. Tạo notebook Python, dán mã vào một ô rồi chạy. Cuối cùng, khởi động lại kernel và chạy lại mọi ô để kiểm tra. Dữ liệu mô phỏng đã nằm trong mã; không cần tải thêm."
      : "## Run in a local environment\n\nThis exploration is optional. The required course does not use Python. In Anaconda Navigator, launch Jupyter Notebook from an environment with scikit-learn installed and choose that environment's kernel. Create a Python notebook, paste the example into a code cell, then run it. Restart the kernel and run all cells to check your result. The synthetic data is included in the code; there is nothing else to download.";
    return opening + body.slice(body.indexOf(task));
  },
});
plans.set(`${prefix}web-uel-mining-web-code`, {
  stock: "6f58f69427c8c0777dad5f43bf13cba58e520097ea12bb883ca4cd4d1586f076",
  type: "LESSON_WORKSHOP",
  revise: (body) =>
    body.replace(
      "W3C Data on the Web Best Practices, §8.4. [Source](https://www.w3.org/TR/dwbp/#provenance)",
      "W3C Data on the Web Best Practices, Data Provenance. [Source](https://w3c.github.io/dwbp/bp.html#provenance)",
    ),
});

export async function provisionDataMiningTheory(tx: Prisma.TransactionClient) {
  const scope = { module: { courseId: "data-mining" } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...plans.keys()] } },
    select: { id: true, type: true, content: true, contentVi: true },
  });
  let revised = 0;
  for (const row of rows) {
    const plan = plans.get(row.id);
    if (!plan || plan.type !== row.type || !row.content || !row.contentVi)
      continue;
    const fingerprint = createHash("sha256")
      .update(JSON.stringify([row.content, row.contentVi]))
      .digest("hex");
    if (fingerprint !== plan.stock) continue;
    const changed = await tx.session.updateMany({
      where: { ...scope, ...row },
      data: {
        content: plan.revise(row.content, 0),
        contentVi: plan.revise(row.contentVi, 1),
      },
    });
    revised += changed.count;
  }
  if (revised)
    console.info(`Data Mining foundations: ${revised} stock lessons expanded.`);
  return revised;
}
