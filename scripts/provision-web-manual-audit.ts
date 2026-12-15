import type { Prisma } from "@prisma/client";
import { webAuditReadings } from "../packages/db/prisma/learning-content/web-design-and-security/audit-readings";
import { webCourseId as id } from "../packages/db/prisma/learning-content/web-design-and-security/model";
import { webOpeningId } from "../packages/db/prisma/learning-content/web-design-and-security/opening-depth";
import { applyQualityAddition } from "./provision-learn-quality-pass";

type Lang = 0 | 1;
type Unit = keyof typeof webAuditReadings;
const practice: Record<Unit, readonly [string, string, string]> = {
  internet: ["internet-chapter-practice", "Follow a request", "Theo dõi một yêu cầu"],
  design: ["design-chapter-practice", "Plan and verify a release", "Lập kế hoạch và kiểm tra bản phát hành"],
  html: ["html-chapter-practice", "Check HTML structure and behavior", "Kiểm tra cấu trúc và hành vi HTML"],
  css: ["css-chapter-practice", "Read and test the layout", "Đọc và kiểm tra bố cục"],
  javascript: ["javascript-chapter-practice", "Trace a function before using it in a form", "Theo dõi hàm trước khi nối với biểu mẫu"],
  "dom-async": ["dom-async-practice", "Distinguish load, empty, and failed states", "Phân biệt tải được, rỗng và lỗi"],
  "json-migration": ["json-migration-practice", "Reason about a catalog migration", "Phân tích chuyển phiên bản danh mục"],
  defense: ["defense-chapter-practice", "Read defensive evidence", "Đọc bằng chứng kiểm soát phòng vệ"],
};
const units = Object.keys(practice) as Unit[];
const readingFocus: Record<Unit, readonly [string, string]> = {
  internet: ["Track the name used by a client separately from the address obtained and the path requested. The local exercise keeps the origin explicit.", "Theo dõi riêng tên mà máy khách dùng, địa chỉ phân giải được và đường dẫn được yêu cầu. Trong bài cục bộ, ghi rõ nguồn gốc của yêu cầu."],
  design: ["Compare publishing options, but perform the assessment rehearsal in the local directory. Owning a domain and verifying the built files are separate decisions.", "So các cách công bố, nhưng diễn tập kiểm tra trong thư mục cục bộ. Có tên miền và kiểm tra đúng bộ tệp đã dựng là hai việc khác nhau."],
  html: ["Use headings and landmarks to express document structure. In practice, confirm the fallback works by keyboard before adding optional behavior.", "Dùng tiêu đề và vùng ngữ nghĩa để thể hiện cấu trúc tài liệu. Trong bài, kiểm tra có thể dùng bàn phím với nội dung nền trước khi thêm hành vi tùy chọn."],
  css: ["Identify what must wrap or resize. Use the course's narrow and wide checks without assuming your screen width represents every learner.", "Xác định phần phải xuống dòng hoặc đổi kích thước. Thử các chiều rộng hẹp và rộng trong bài, không coi kích thước màn hình của mình đại diện cho mọi người."],
  javascript: ["Distinguish the names in a function declaration from values supplied in a call. Trace the closing-hour boundary without the browser, then connect the same tested function to the form.", "Phân biệt tên trong khai báo hàm với giá trị đưa vào khi gọi. Kiểm tra mốc đóng cửa trước bằng hàm độc lập, rồi nối đúng hàm đã kiểm vào biểu mẫu."],
  "dom-async": ["Check the response status before treating a downloaded body as valid data. A present but empty collection is not the same as a missing file.", "Kiểm tra mã phản hồi trước khi coi nội dung tải về là dữ liệu hợp lệ. Tập dữ liệu có mặt nhưng rỗng khác với tệp không tồn tại."],
  "json-migration": ["Valid syntax does not establish agreement about IDs, hours, or fields. Compare the parsed data against the course's explicit catalog contract.", "Đúng cú pháp chưa bảo đảm đúng quy ước về mã, giờ hay các trường. Đối chiếu dữ liệu sau khi đọc với hợp đồng dữ liệu của danh mục trong bài."],
  defense: ["Treat browser policy as a defensive control, not approval to publish. The graded work stays on synthetic, local evidence and checks roles and recovered content independently.", "Xem chính sách trình duyệt là biện pháp phòng vệ, không phải quyền phát hành. Bài tính điểm chỉ dùng bằng chứng giả lập trên máy, kiểm tra độc lập vai trò và nội dung đã phục hồi."],
};

const preparation = (scope: readonly Unit[], lang: Lang) => [
  lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting",
  ...scope.map((unit) => `- [${practice[unit][lang ? 2 : 1]}](/courses/${id}/sessions/${id}-${unit}-${practice[unit][0]})`),
].join("\n\n");

export function webManualAuditAdditions() {
  const pair = (f: (lang: Lang) => string) => ({ after: [f(0), f(1)] as const });
  return new Map([
    ...units.map((unit) => [webOpeningId(unit), pair((lang) => [
      lang ? "## Tải phần tham khảo để đối chiếu khi thực hành" : "## Download the companion reference for practice",
      `[${webAuditReadings[unit].label[lang]} (${lang ? "PDF tiếng Anh" : "English PDF"})](${webAuditReadings[unit].href})`, readingFocus[unit][lang],
    ].join("\n\n"))] as const),
    ...units.map((unit) => [`${id}-${unit}-review`, pair((lang) => preparation([unit], lang))] as const),
    [`${id}-midterm`, pair((lang) => preparation(units.slice(0, 5), lang))] as const,
    [`${id}-final`, pair((lang) => preparation(units, lang))] as const,
  ] as const);
}

export async function provisionWebManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = webManualAuditAdditions();
  const scope = { module: { course: { id, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...additions.keys()] } }, select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== additions.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = additions.get(row.id)!;
    const content = applyQualityAddition(row.content!, addition, 0);
    const contentVi = applyQualityAddition(row.contentVi!, addition, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Web Design lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
