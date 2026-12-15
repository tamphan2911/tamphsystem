import type { Prisma } from "@prisma/client";
import { tkinterAuditPdf } from "../packages/db/prisma/learning-content/python-finance-lessons/intro-audit-reading";
import { applyQualityAddition } from "./provision-learn-quality-pass";

const courseId = "introduction-to-python-in-finance";
const route = (id: string) => `/courses/${courseId}/sessions/${id}`;

const sections = [
  ["9c78f304-9f69-4caf-bb5b-ebb79750c905", "signed-balances", "Signed amounts and balances", "Khoản có dấu và số dư"],
  ["c62a7c55-15cd-4fb1-b97a-808ff962a268", "integer-money", "Integer money values", "Giá trị tiền dạng số nguyên"],
  ["644844d2-a054-45f2-bf87-a4a727472e29", "overdraft-boundary", "Conditions at a boundary", "Điều kiện tại giá trị ngưỡng"],
  ["5df34094-4dc4-4355-9498-3ea71d3ff160", "interest-function", "Parameters and returned values", "Tham số và giá trị trả về"],
  ["ee109d25-eb99-4c79-969d-f30310fc9e8f", "reference-format", "Normalize labels without losing zeros", "Chuẩn hóa nhãn mà không mất số 0"],
  ["454710b4-20bb-48e8-8771-fe203be6d891", "minimum-cash", "Lists and running cash balances", "Danh sách và số dư sau từng giao dịch"],
  ["436cc885-7aab-4a72-a8ec-d82dfb3d880f", "csv-reconcile", "Reconcile a CSV import", "Đối chiếu dữ liệu nhập từ CSV"],
  ["99cc724f-e07f-4b99-8eba-2f989758c767", "gui-validation", "Validate a desktop input", "Kiểm tra dữ liệu nhập trên giao diện"],
] as const;
type Lang = 0 | 1;
const pair = (render: (lang: Lang) => string) => [render(0), render(1)] as const;
type Addition = Parameters<typeof applyQualityAddition>[1];

function prep(scope: typeof sections[number][], lang: Lang) {
  return [
    lang ? "## Thực hành không tính điểm trước khi làm bài" : "## Ungraded practice before starting",
    lang
      ? "Mở notebook thực hành, chạy các ô theo thứ tự rồi thử thêm một đầu vào sát ngưỡng. Tự giải trước khi mở phần đối chiếu."
      : "Open the practice notebook and run the cells in order. Try one input near a boundary before checking the reference solution.",
    scope.map(([module, slug, en, vi]) => `- [${lang ? vi : en}](${route(module + "-study-studios-v1-ledger-" + slug + "-practice")})`).join("\n"),
  ].join("\n\n");
}

export function introPythonManualAuditAdditions() {
  return new Map<string, Addition>([
    ...sections.map((unit) => [unit[0] + "-section-review-v1", { after: pair((lang) => prep([unit], lang)) }] as const),
    [courseId + "-midterm-v1", { after: pair((lang) => prep(sections.slice(0, 5), lang)) }],
    [courseId + "-final-v1", { after: pair((lang) => prep([...sections], lang)) }],
    ["python-finance-tkinter-ledger-intro-v1", {
      after: pair((lang) => [
        lang ? "## Tải tài liệu tham khảo trước khi thử giao diện" : "## Download the reference before testing the interface",
        `[${lang ? "Ví dụ Tkinter đầu tiên (PDF tiếng Anh)" : "A first Tkinter interface (English PDF)"}](${tkinterAuditPdf})`,
        lang
          ? "Tìm dòng tạo cửa sổ, dòng gắn hành động cho nút và dòng bắt đầu vòng lặp sự kiện. Ví dụ trong tài liệu gắn hành động thoát; bài của khóa gắn hàm tính riêng. Thử hàm trong Jupyter, còn cửa sổ chạy trong môi trường Python có giao diện."
          : "Locate the window, the button's commanded action, and the start of the event loop. The reference button exits; the course button calls a separate calculation. Test the function in Jupyter, and run the actual window in a desktop Python environment.",
      ].join("\n\n")),
    }],
  ]);
}

export async function provisionIntroPythonManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${courseId}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + courseId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const changes = introPythonManualAuditAdditions();
  const scope = { module: { course: { id: courseId, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...changes.keys()] } }, select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== changes.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = changes.get(row.id)!;
    const content = applyQualityAddition(row.content!, addition, 0);
    const contentVi = applyQualityAddition(row.contentVi!, addition, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Introduction to Python lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
