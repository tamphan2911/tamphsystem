import type { Prisma } from "@prisma/client";
import {
  buildEconometricsModules,
  econometricsId,
} from "./provision-econometrics";

export const econometricsLabFiles = {
  "review-panel-keys-lab": "panel-keys",
  "ols-simple-regression-r-lab": "simple-ols",
  "multiple-multiple-regression-r-lab": "multiple-ols",
  "inference-joint-f-r-lab": "joint-f",
  "forms-functional-forms-r-lab": "functional-forms",
  "diagnostics-regression-diagnostics-r-lab": "regression-diagnostics",
  "time-monthly-lags-r-lab": "monthly-lags",
  "panel-panel-effects-r-lab": "panel-effects",
  "binary-binary-probability-r-lab": "binary-probability",
} as const;
const folder = "/course-materials/practice/econometrics/";
const end = "\n\n::end-reading-answer";

export function econometricsSolutionBody(
  body: string,
  lab: string,
  lang: 0 | 1,
) {
  const localeSuffix = lang ? "-vi" : "";
  const starter = lab + localeSuffix + ".r";
  const answer = folder + lab + "-solution" + localeSuffix + ".r";
  const link = lang
    ? `[Tải tệp R lời giải](${answer}). Chỉ mở để đối chiếu sau khi tự làm hoặc khi cần trợ giúp. Đặt tệp lời giải cùng thư mục với tệp thực hành ${starter}. Trong RStudio, chọn **Session → Set Working Directory → To Source File Location**, rồi chạy toàn bộ tệp lời giải.`
    : `[Download the R solution](${answer}). Open it after trying the task or when you need help. Put it in the same folder as the starter ${starter}. In RStudio, choose **Session → Set Working Directory → To Source File Location**, then run the full solution file.`;
  const opening = body.lastIndexOf("\n\n::reading-answer");
  const boundary = body.lastIndexOf(end);
  if (!body.includes(folder + starter) || opening < 0 || boundary < opening)
    throw Error(`Missing practice file or collapsed answer for ${lab}`);
  return body.slice(0, boundary) + "\n\n" + link + body.slice(boundary);
}

export async function provisionEconometricsLabSolutions(
  tx: Prisma.TransactionClient,
) {
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: "econometrics-release-v1" },
    }))
  )
    return 0;
  const targets = new Map<string, string>(
    Object.entries(econometricsLabFiles).map(([suffix, lab]) => [
      `${econometricsId}-${suffix}`,
      lab,
    ]),
  );
  const sessions = buildEconometricsModules().flatMap((m) => m.sessions.create);
  let updated = 0;
  for (const { id, type, content, contentVi } of sessions) {
    const lab = id ? targets.get(id) : undefined;
    if (!lab || !id || type !== "LESSON_WORKSHOP" || !content || !contentVi)
      continue;
    const { count } = await tx.session.updateMany({
      where: {
        id,
        content,
        contentVi,
        type,
        assessmentKind: null,
        module: { course: { id: econometricsId, isPublished: true } },
      },
      data: {
        content: econometricsSolutionBody(content, lab, 0),
        contentVi: econometricsSolutionBody(contentVi, lab, 1),
      },
    });
    updated += count;
  }
  return updated;
}
