import type { Prisma } from "@prisma/client";
import { memoPractice } from "../packages/db/prisma/learning-content/macroeconomics-2/policy-memo-practice";
import { macroTwoId as courseId } from "../packages/db/prisma/learning-content/macroeconomics-2/model";

const moduleId = courseId + "-growth";
const marker = courseId + "-policy-memo-practice-v1";
const oldUrl =
  "https://www.imf.org/-/media/files/publications/tnm/2021/english/tnmea2021005.pdf#page=9";
const newUrl =
  "https://economy-finance.ec.europa.eu/system/files/2022-05/dp171_en_vol1.pdf#page=191";
const source = (label: string, url: string) => `[${label}](${url})`;
const assignedReading = source(
  "European Commission, Fiscal Sustainability Report 2021, §A3.1",
  newUrl,
);

const replacements = [
  {
    id: courseId + "-fiscal-debt-ratio-reconciliation",
    priorEn:
      source("IMF Technical Notes 2021/005, §III.A–B", oldUrl) +
      ". Compare equations (1) and (2). Identify the exchange-rate terms that drop out in an entirely domestic-currency example.",
    priorVi:
      source("IMF Technical Notes 2021/005, §III.A–B", oldUrl) +
      ". So phương trình (1) và (2). Chỉ ra những hạng tử tỷ giá không còn khi toàn bộ nợ được ghi bằng nội tệ.",
    nextEn:
      assignedReading +
      ". Read equation (1) on printed p. 189. Set the foreign-currency share to zero and identify what still moves the ratio for domestic-currency debt.",
    nextVi:
      assignedReading +
      ". Đọc phương trình (1) ở trang in 189. Cho tỷ trọng nợ ngoại tệ bằng 0 rồi chỉ ra những yếu tố vẫn làm tỷ lệ nợ nội tệ thay đổi.",
  },
  {
    id: courseId + "-fiscal-textbook-primary-balance-and-debt-stock-v1",
    priorEn:
      source("IMF, Public Debt and Fiscal Adjustment Paths, §III.A–D", oldUrl) +
      ". Read sections III.A–D for the accounting framework. The lesson below first takes the simpler case of debt denominated in domestic currency.",
    priorVi:
      source("IMF, Public Debt and Fiscal Adjustment Paths, §III.A–D", oldUrl) +
      " (tiếng Anh). Đọc phần III.A–D để nắm khung hạch toán. Bài này bắt đầu từ trường hợp đơn giản hơn: nợ tính bằng nội tệ.",
    nextEn:
      assignedReading +
      ". Read printed p. 189. Find the primary balance and the stock-flow adjustment in the debt-ratio equation. The lesson below begins with debt denominated only in domestic currency.",
    nextVi:
      assignedReading +
      " (tiếng Anh). Đọc trang in 189. Tìm cán cân sơ cấp và khoản điều chỉnh tồn lượng–luồng trong phương trình tỷ lệ nợ. Bài này bắt đầu từ trường hợp toàn bộ nợ tính bằng nội tệ.",
  },
];

export function macroTwoMemoReadingRevision(row: {
  id: string;
  content: string | null;
  contentVi: string | null;
}) {
  const edit = replacements.find(({ id }) => id === row.id);
  return edit
    ? {
        content: row.content?.replace(edit.priorEn, edit.nextEn) ?? null,
        contentVi: row.contentVi?.replace(edit.priorVi, edit.nextVi) ?? null,
      }
    : { content: row.content, contentVi: row.contentVi };
}

export async function provisionMacroTwoMemoPractice(
  tx: Prisma.TransactionClient,
) {
  let references = 0;
  for (const { id } of replacements) {
    const where = { id, module: { courseId } };
    const prior = await tx.session.findFirst({
      where,
      select: { content: true, contentVi: true },
    });
    if (!prior) continue;
    const { content, contentVi } = macroTwoMemoReadingRevision({
      id,
      ...prior,
    });
    if (content === prior.content && contentVi === prior.contentVi) continue;
    const { count } = await tx.session.updateMany({
      where: { ...where, ...prior },
      data: { content, contentVi },
    });
    references += count;
  }
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
    return { added: false, references };

  const module = await tx.module.findFirst({
    where: { id: moduleId, courseId },
    select: {
      sessions: {
        select: { id: true, assessmentKind: true, type: true, order: true },
        orderBy: [{ order: "asc" }, { id: "asc" }],
      },
    },
  });
  const [review, final, memo] = module?.sessions.slice(-3) ?? [];
  if (
    review?.assessmentKind !== "SECTION_REVIEW" ||
    final?.id !== courseId + "-final" ||
    final.assessmentKind !== "FINAL" ||
    memo?.id !== courseId + "-policy-memo" ||
    memo.type !== "PROJECT" ||
    !(review.order < final.order && final.order < memo.order) ||
    module?.sessions.some(
      ({ id, order }, i, sessions) =>
        id === memoPractice.id ||
        (i === sessions.length - 4 && order >= review.order),
    )
  )
    return { added: false, references };

  // Only the final review, exam and project move; their relative order is unchanged.
  for (const { id, order } of [memo, final, review]) {
    await tx.session.update({
      where: { id, moduleId, order },
      data: { order: order + 1 },
    });
  }
  await tx.session.create({
    data: { ...memoPractice, moduleId, order: review.order },
  });
  await tx.learnProvisioning.create({ data: { key: marker } });
  return { added: true, references };
}
