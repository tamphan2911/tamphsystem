import type { Prisma } from "@prisma/client";
import { independentPractice } from "../packages/db/prisma/learning-content/reading-structure";
import { researchAuditVideoChecks, researchAuditWorkshopChecks } from "../packages/db/prisma/learning-content/research-methods/audit-practice";
import { researchExcerptPdf, researchMethodsId as id } from "../packages/db/prisma/learning-content/research-methods/textbook";
import { applyQualityAddition } from "./provision-learn-quality-pass";

type Lang = 0 | 1;
type Pair = readonly [string, string];
const titles: Record<string, Pair> = {
  foundations: ["Frame a banking research claim", "Chuyển nhận định ngân hàng thành nghiên cứu"],
  design: ["Build a one-page proposal", "Lập đề cương một trang"],
  search: ["Reconcile an academic search", "Đối chiếu một lượt tìm tài liệu"],
  endnote: ["Turn an RIS export into a verified bibliography", "Lập danh mục đã kiểm từ tệp RIS"],
  measurement: ["Audit a data dictionary", "Rà soát từ điển dữ liệu"],
  methods: ["Code three interviews", "Mã hóa ba cuộc phỏng vấn"],
  analysis: ["Reproduce and interpret a small regression", "Tính lại và diễn giải một hồi quy nhỏ"],
  journals: ["Verify journal identity and rank claims", "Xác minh tạp chí và thông tin xếp hạng"],
  writing: ["Defend a separate research brief", "Bảo vệ một đề cương khác"],
};
const modules = Object.keys(titles);
const midterm = modules.slice(0, 7);
const local = (session: string) => `/courses/${id}/sessions/${id}-${session}`;

const nestedSyntax = [
  [
    "## Identify where records leave the screening process\n\nClassify each count as found, duplicate, screened, sought, assessed, excluded or included. Identify where a full-text exclusion needs a stated reason.\n\nA flow diagram reports selection; it does not itself demonstrate good eligibility rules.",
    "## Keep alternatives together in a search block\n\nParentheses make the intended OR block explicit before it is combined with another concept using AND. Check the database's documented rules for phrases and wildcards before reusing the syntax.\n\nQuery syntax controls retrieval. Eligibility and exclusion decisions are a separate step.",
  ],
  [
    "## Xác định bản ghi rời quy trình ở bước nào\n\nPhân loại từng số đếm: tìm thấy, trùng, đã sàng lọc, cần lấy toàn văn, đã đánh giá, bị loại hoặc được giữ. Xác định bước nào cần ghi lý do loại sau khi đọc toàn văn.\n\nSơ đồ mô tả quá trình chọn bài, không tự chứng minh tiêu chí chọn tốt.",
    "## Đặt các từ thay thế trong cùng một khối tìm kiếm\n\nDùng ngoặc để chỉ rõ khối các từ nối bằng OR trước khi ghép với khái niệm khác bằng AND. Tra quy định của cơ sở dữ liệu về cụm từ và ký tự đại diện trước khi tái sử dụng cú pháp.\n\nCú pháp quyết định lấy về những bản ghi nào. Chọn hay loại bài là một bước riêng.",
  ],
] as const;

function prep(scope: readonly string[], lang: Lang) {
  return [lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting", ...scope.map((module) =>
    `- [${titles[module]![lang]}](${local(`${module}-workshop`)})`,
  )].join("\n\n");
}

const assigned = (key: "experimental" | "ethics", lang: Lang) => {
  const path = researchExcerptPdf(key);
  if (key === "experimental") return lang
    ? `## Đọc thêm: thiết kế thực nghiệm\n\n[Tải Chương 10, tr. 83–92 (PDF tiếng Anh)](${path}). Vẽ riêng bước phân nhóm và bước đo kết quả. Dùng ví dụ trong bài để kiểm tra nhóm so sánh, nhiễu chung và việc giữ người tham gia theo nhóm phân công ban đầu.`
    : `## Assigned reading: experiments\n\n[Download Chapter 10, pp. 83–92 (English PDF)](${path}). Draw assignment separately from outcome measurement. Use the lesson to check comparison groups, shared exposures, and keeping participants in their original assigned groups.`;
  return lang
    ? `## Đọc thêm: đồng thuận và bảo mật\n\n[Tải Chương 16, tr. 137–140 (PDF tiếng Anh)](${path}). Phân biệt đồng thuận tham gia, quyền dùng dữ liệu và nghĩa vụ giữ bí mật. Không giả định một biểu mẫu cho phép lấy mọi trường dữ liệu.`
    : `## Assigned reading: consent and confidentiality\n\n[Download Chapter 16, pp. 137–140 (English PDF)](${path}). Distinguish consent to participate, permission to access records, and responsibility to keep them confidential. An approval form does not automatically authorize every field.`;
};

export function researchAuditAdditions() {
  const pair = (f: (lang: Lang) => string) => ({ after: [f(0), f(1)] as const });
  return new Map([
    ...Object.entries(researchAuditVideoChecks).map(([session, check]) => [`${id}-${session}`, pair((lang) => [
      session === "endnote-watch-TryrAvULs3Q" ? `[${lang ? "Tải tệp RIS thực hành" : "Download the sample RIS"}](/course-materials/research-methods/endnote-practice.ris)` : "",
      independentPractice(check, lang, ["Independent check, with or without the video", "Tự kiểm tra, có thể làm không cần video"]),
    ].filter(Boolean).join("\n\n"))] as const),
    ...Object.entries(researchAuditWorkshopChecks).map(([session, check]) => [`${id}-${session}`, pair((lang) => independentPractice(check, lang))] as const),
    [`${id}-foundations-project-prep-access-ethics`, pair((lang) => assigned("ethics", lang))] as const,
    [`${id}-methods-method-choice`, pair((lang) => assigned("experimental", lang))] as const,
    ...modules.flatMap((module) => [
      [`${id}-${module}-practice`, pair((lang) => prep([module], lang))] as const,
      [`${id}-${module}-section-review-v1`, pair((lang) => prep([module], lang))] as const,
    ]),
    [`${id}-midterm-v1`, pair((lang) => prep(midterm, lang))] as const,
    [`${id}-final-v1`, pair((lang) => prep(modules, lang))] as const,
    [`${id}-final-project-v1`, pair((lang) => prep(["design", "search", "endnote", "writing"], lang))] as const,
  ] as const);
}

export async function provisionResearchManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = researchAuditAdditions();
  const scope = { module: { course: { id, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...additions.keys()] } }, select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== additions.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = additions.get(row.id)!;
    const correct = (body: string, lang: Lang) => row.id.endsWith("-watch-rSajulSMY34") ? body.replace(...nestedSyntax[lang]) : body;
    const content = applyQualityAddition(correct(row.content!, 0), addition, 0);
    const contentVi = applyQualityAddition(correct(row.contentVi!, 1), addition, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Research Methods lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
