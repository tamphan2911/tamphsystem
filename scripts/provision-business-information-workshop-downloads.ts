import type { Prisma } from "@prisma/client";
import { bisCourseId as courseId } from "../packages/db/prisma/learning-content/business-information-systems/model";
import {
  bisWorkshopDownloads,
  bisWorkshopHref,
} from "../packages/db/prisma/learning-content/business-information-systems/workshop-downloads";
import { buildBusinessInformationSystemsModules } from "./provision-business-information-systems";

const attachmentText = [
  "Download the case records (CSV)",
  "Tải dữ liệu tình huống (CSV)",
] as const;
const note = [
  "The file repeats the case records above; keep the assumptions and scenarios from this page. Blank fields do not mean zero. If your spreadsheet auto-converts identifiers, import the ID columns as text.",
  "Tệp ghi lại dữ liệu của tình huống trên. Hãy dùng các giả định và tình huống riêng nêu trong bài. Ô trống không có nghĩa là 0. Nếu bảng tính tự đổi kiểu mã, hãy nhập các cột mã ở dạng văn bản để giữ cả số 0 ở đầu.",
] as const;

export function bisWorkshopAttachment(body: string, name: string, lang: 0 | 1) {
  const heading = lang
    ? "\n\n## Tự luyện tập\n\n"
    : "\n\n## Try it yourself\n\n";
  const index = body.indexOf(heading);
  if (index === -1) throw Error(`Missing BIS practice heading for ${name}`);
  return (
    body.slice(0, index) +
    `\n\n[${attachmentText[lang]}](${bisWorkshopHref(name)}). ${note[lang]}` +
    body.slice(index)
  );
}

export async function provisionBusinessInformationWorkshopDownloads(
  tx: Prisma.TransactionClient,
) {
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: `${courseId}-release-v1` },
    }))
  )
    return 0;
  const attachments = new Map(
    Object.entries(bisWorkshopDownloads).map(([key, data]) => [
      `${courseId}-${key}`,
      data.name,
    ]),
  );
  const sessions = buildBusinessInformationSystemsModules().flatMap(
    (m) => m.sessions.create,
  );
  let updated = 0;
  for (const lesson of sessions) {
    const name = lesson.id ? attachments.get(lesson.id) : undefined;
    if (
      !name ||
      !lesson.id ||
      !lesson.content ||
      !lesson.contentVi ||
      lesson.type !== "LESSON_WORKSHOP"
    )
      continue;
    const { id, content, contentVi } = lesson;
    const { count } = await tx.session.updateMany({
      where: {
        id,
        content,
        contentVi,
        type: "LESSON_WORKSHOP",
        assessmentKind: null,
        resourceUrl: null,
        module: { course: { id: courseId, isPublished: true } },
      },
      data: {
        content: bisWorkshopAttachment(content, name, 0),
        contentVi: bisWorkshopAttachment(contentVi, name, 1),
      },
    });
    updated += count;
  }
  return updated;
}
