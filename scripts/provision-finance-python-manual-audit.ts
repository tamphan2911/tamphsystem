import type { Prisma } from "@prisma/client";
import { companionLink, financeCompanion } from "../packages/db/prisma/learning-content/coding-companions";
import { financePythonModules } from "../packages/db/prisma/learning-content/uel/finance-python";
import { financeAuditLabs } from "../packages/db/prisma/learning-content/uel/python-finance-audit-labs";
import { pythonFinanceCourseId as c, pythonFinanceExcerpts, pythonFinanceReadings } from "../packages/db/prisma/learning-content/uel/python-finance-readings";
import { applyQualityAddition } from "./provision-learn-quality-pass";

type Lang = 0 | 1;
type Render = (body: string, lang: Lang) => string;
const order = financePythonModules.map((module) => module.key);
const studyLink = (unit: string, suffix: string) => `/courses/${c}/sessions/${c}-${unit}-${suffix}`;
const heading = (lang: Lang) => lang ? "## Thực hành không tính điểm trước khi làm bài" : "## Ungraded practice before starting";
const goal = (lang: Lang) => lang ? "Viết và chạy mã trước khi mở phần đối chiếu. Kiểm tra đơn vị, dữ liệu thiếu và một đầu vào sát ngưỡng thích hợp." : "Write and run the code before opening the reference. Check units, missing values and a relevant boundary input.";
const add = (body: string, extra: string, lang: Lang) => applyQualityAddition(body, { after: [extra, extra] }, lang);
const assess = (scope: readonly string[], lang: Lang) => [
  heading(lang), goal(lang),
  scope.map((unit) => `- [${sectionReadings[unit]![lang]}](${studyLink(unit, unit + "-decision-memo")})`).join("\n"),
].join("\n\n");
const sectionReadings: Record<string, readonly [string, string]> = {
  python: ["Clean kernel and ledger", "Kernel sạch và sổ giao dịch"],
  collections: ["Dates, keys and source grain", "Ngày, khóa và cấp dữ liệu nguồn"],
  numpy: ["Axes, weights and separate stress data", "Trục, trọng số và mảng kiểm tra riêng"],
  pandas: ["Join checks, missing values and totals", "Kiểm tra ghép bảng, giá trị thiếu và tổng"],
  plots: ["Comparable financial charts", "Biểu đồ tài chính có thể so sánh"],
  series: ["Chronological validation and valuation", "Kiểm tra theo thời gian và định giá"],
  panels: ["Factor and panel alignment", "Căn chỉnh nhân tố và dữ liệu bảng"],
  volatility: ["Variance and simulation", "Phương sai và mô phỏng"],
  "python-ml": ["Walk-forward prediction", "Dự báo cuốn chiếu"],
};

const memoLabs: Record<string, string> = {
  python: "python-clean-ledger", collections: "collections-source-contract", numpy: "numpy-array-lab",
  pandas: "pandas-table-lab", plots: "plots-visual-lab", series: "series-valuation-lab",
  panels: "panels-panel-estimators", volatility: "volatility-gbm-lab", "python-ml": "python-ml-rolling-regression",
};

const readingIds: Record<string, string> = {
  python: "decimal", collections: "dictionaries", numpy: "broadcasting", pandas: "merge-keys",
  plots: "line-plot", series: "resampling", panels: "group-transform",
  volatility: "standard-deviation", "python-ml": "time-series-split",
};
const readingUse: Record<string, readonly [string, string]> = {
  python: ["Use the course guide for kernel diagnostics. The Decimal excerpt is for money calculations, not interpreter configuration.", "Dùng hướng dẫn của khóa để kiểm tra kernel. Đoạn trích Decimal chỉ dùng khi tính tiền, không dùng để cài môi trường."],
  collections: ["Use dictionaries to model keyed records before reading flat or nested sources.", "Dùng từ điển để mô tả dữ liệu có khóa trước khi đọc bảng phẳng hoặc dữ liệu lồng."],
  numpy: ["Compare the operand shapes before applying weights; read the chart and array examples in the lesson before changing an axis.", "So hình dạng các toán hạng trước khi áp trọng số; xem ví dụ về mảng trong bài trước khi đổi trục."],
  pandas: ["Inspect key uniqueness before merging and reconcile totals after the join.", "Kiểm tra khóa có duy nhất không trước khi ghép, rồi đối chiếu tổng sau khi ghép."],
  plots: ["Use the reference for the line-chart layer, then explain currency and calendar alignment in the lesson.", "Dùng đoạn trích để xem cách vẽ đường, rồi giải thích việc căn đồng tiền và lịch trong bài."],
  series: ["Use the resampling excerpt for grouping by calendar periods, not for estimating ARIMA or discounting cash flows.", "Đọc đoạn đổi tần suất khi gom theo kỳ lịch, không dùng để ước lượng ARIMA hay chiết khấu dòng tiền."],
  panels: ["Use the excerpt for within-group transformations; read the course treatment before interpreting a fixed-effects slope.", "Dùng đoạn trích cho phép biến đổi nội nhóm; đọc bài trước khi diễn giải hệ số tác động cố định."],
  volatility: ["Read standard deviation before interpreting a volatility forecast. The excerpt does not specify a GARCH or GBM model.", "Đọc độ lệch chuẩn trước khi diễn giải dự báo biến động. Đoạn trích không mô tả mô hình GARCH hay GBM."],
  "python-ml": ["Compare fold dates and keep preprocessing inside the training fold.", "So mốc ngày giữa các lượt chia; chỉ khớp bước tiền xử lý trong phần huấn luyện của mỗi lượt."],
};

export function financePythonManualAuditUpdates() {
  const updates = new Map<string, Render>();
  const set = (suffix: string, render: Render) => updates.set(c + "-" + suffix, render);
  for (const material of financePythonModules) {
    const { key: unit } = material;
    const excerpt = pythonFinanceExcerpts.find(({ id }) => id === readingIds[unit])!;
    const guide = pythonFinanceReadings.find(({ moduleId }) => moduleId === c + "-" + unit)!;
    set(unit + "-" + unit + "-brief", (body, lang) => {
      const title = lang ? "## Tài liệu đúng chủ đề để tải" : "## Download the section's relevant reading";
      if (body.includes(title)) return body;
      return add(body, [
      title,
      ...(body.includes(guide.href) ? [] : [`[${guide.label[lang]} (${lang ? "tài liệu do khóa học biên soạn" : "original course guide"})](${guide.href})`]),
      `[${excerpt.label[lang]} (${lang ? "trích tài liệu kỹ thuật, PDF tiếng Anh" : "technical reference excerpt, English PDF"})](${excerpt.href})`,
      readingUse[unit]![lang],
      ].join("\n\n"), lang);
    });
    for (const topic of material.topics) {
      const aid = financeAuditLabs.find(([chapter, slug]) => chapter === unit && slug === topic.key);
      const href = studyLink(unit, topic.key + "-practice");
      for (const track of ["concept", "worked"]) {
        if (unit === "python" && topic.key === "environment" && track === "worked") continue;
        set(unit + "-" + topic.key + "-" + track, (body, lang) => add(body, lang
          ? `[Chạy notebook thực hành và đối chiếu lời giải](${href}). Dùng đúng dữ liệu ở trang thực hành; ví dụ trên dùng để đọc phương pháp trước.`
          : `[Run the matching practice notebook and check its solution](${href}). Use the practice page's inputs; the example above introduces the method.`, lang));
      }
      if (!aid) continue;
      const plan = financeCompanion(unit, topic.key + "-audit");
      set(unit + "-" + topic.key + "-practice", (body, lang) => {
        const marker = lang ? "## Hướng giải quyết\n\n" : "## Reasoned response\n\n";
        if (body.includes(companionLink(plan, lang)) || !body.includes(marker)) return body;
        const [question, ...answer] = body.split(marker);
        return [
          question!.trimEnd(),
          aid[2][lang],
          companionLink(plan, lang),
          "::reading-answer", answer.join(marker).trim(), companionLink(plan, lang, true), "::end-reading-answer",
        ].join("\n\n");
      });
    }
    set(unit + "-" + unit + "-decision-memo", (body, lang) => add(body, [
      lang ? "## Thực hành và đối chiếu" : "## Reproduce the relevant evidence",
      lang
        ? `[Mở bài thực hành kèm notebook và lời giải](${studyLink(unit, memoLabs[unit]!)}). Dùng kết quả chạy để lập luận. Tách điều quan sát được khỏi điều chưa thể kết luận.`
        : `[Open the workshop with its notebook and solution](${studyLink(unit, memoLabs[unit]!)}). Use the run to support your memo, distinguishing observed results from what the evidence cannot establish.`,
    ].join("\n\n"), lang));
    set(unit + "-section-review-v1", (body, lang) => add(body, assess([unit], lang), lang));
  }
  set("midterm-v1", (body, lang) => add(body, assess(order.slice(0, 6), lang), lang));
  set("final-v1", (body, lang) => add(body, assess(order, lang), lang));
  return updates;
}

export async function provisionFinancePythonManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${c}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + c}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const updates = financePythonManualAuditUpdates();
  const scope = { module: { course: { id: c, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...updates.keys()] } }, select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== updates.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const edit = updates.get(row.id)!;
    const content = edit(row.content!, 0);
    const contentVi = edit(row.contentVi!, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Python for Finance lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
