import {
  node,
  p,
  panel,
  value,
  type ReadingFigure,
} from "../lesson-figures/model";
import { sectionOpenings } from ".";
import { openingId } from "./model";

const comparisons = Object.fromEntries(
  Object.entries(sectionOpenings).flatMap(([course, openings]) =>
    Object.entries(openings).map(([key, lesson]): [string, ReadingFigure] => [
      `opening-${course}-${key}`,
      {
        kind: "matrix",
        inline: true,
        target: { id: openingId(course, key) },
        title: p("Key distinctions", "Những điểm cần phân biệt"),
        corner: p("Concept", "Khái niệm"),
        columns: [p("How to read it", "Cách hiểu")],
        rows: lesson.comparison.map(([label, detail]) => ({
          label,
          cells: [detail],
        })),
        caption: p(
          "Apply these distinctions to the worked example below.",
          "Dùng bảng để phân biệt các khái niệm trong ví dụ bên dưới.",
        ),
      },
    ]),
  ),
);

export const sectionOpeningFigures: Readonly<Record<string, ReadingFigure>> = {
  ...comparisons,
  "opening-principles-of-accounting-transactions": {
    kind: "flow",
    inline: true,
    target: { id: openingId("principles-of-accounting", "transactions") },
    title: p(
      "From source evidence to account balances",
      "Từ chứng từ đến số dư tài khoản",
    ),
    steps: [
      node(
        p("Source document", "Chứng từ"),
        p(
          "Identify the event, its date, and the amounts involved.",
          "Xác định nghiệp vụ, ngày và số tiền liên quan.",
        ),
      ),
      node(
        p("Journal entry", "Bút toán nhật ký"),
        p(
          "Name the affected accounts and record equal debits and credits.",
          "Nêu tài khoản bị ảnh hưởng và ghi tổng Nợ bằng tổng Có.",
        ),
      ),
      node(
        p("Ledger", "Sổ cái"),
        p(
          "Post each side to its account and compute balances.",
          "Chuyển từng bên vào tài khoản tương ứng và tính số dư.",
        ),
      ),
      node(
        p("Trial balance", "Bảng cân đối thử"),
        p(
          "Compare the totals, then investigate errors that equal totals cannot reveal.",
          "So hai tổng, rồi kiểm tra những lỗi mà hai bên bằng nhau không phát hiện được.",
        ),
      ),
    ],
    caption: p(
      "An omitted entry can leave the trial balance equal. The source document remains part of the evidence.",
      "Bút toán bị bỏ sót có thể không làm lệch bảng cân đối thử. Chứng từ vẫn là một phần bằng chứng.",
    ),
  },
  "opening-principles-of-accounting-closing": {
    kind: "flow",
    inline: true,
    target: { id: openingId("principles-of-accounting", "closing") },
    title: p(
      "The order at the end of the period",
      "Trình tự công việc cuối kỳ",
    ),
    steps: [
      node(
        p("Adjust", "Điều chỉnh"),
        p(
          "Recognize activity through the reporting date.",
          "Ghi nhận hoạt động đến ngày báo cáo.",
        ),
      ),
      node(
        p("Report", "Lập báo cáo"),
        p(
          "Use adjusted balances to report the completed period.",
          "Dùng số dư đã điều chỉnh để báo cáo kỳ vừa kết thúc.",
        ),
      ),
      node(
        p("Close", "Kết chuyển"),
        p(
          "Reset temporary accounts and carry forward permanent accounts.",
          "Đưa tài khoản tạm thời về 0 và chuyển số dư tài khoản thường xuyên sang kỳ sau.",
        ),
      ),
    ],
    caption: p(
      "Resetting balances follows reporting and does not itself move cash.",
      "Kết chuyển diễn ra sau khi lập báo cáo và không tự làm tiền thay đổi.",
    ),
  },
  "opening-corporate-finance-time-value": {
    kind: "plots",
    inline: true,
    target: { id: openingId("corporate-finance", "time-value") },
    title: p(
      "Compare two equivalent values on one timeline",
      "So hai giá trị tương đương trên cùng trục thời gian",
    ),
    panels: [
      panel(
        [
          p("Years from today", "Số năm kể từ hôm nay"),
          p("Amount at that date", "Số tiền tại ngày đó"),
        ],
        {
          lines: [
            {
              tone: 0,
              dashed: true,
              points: [
                [0, 100],
                [1, 110],
              ],
            },
          ],
          points: [
            { tone: 0, at: [0, 100] },
            { tone: 0, at: [1, 110] },
          ],
        },
        {
          xDomain: [0, 1.2],
          yDomain: [90, 120],
          xTicks: [
            [0, value("0")],
            [1, value("1")],
          ],
          yTicks: [
            [90, value("90")],
            [100, value("100")],
            [110, value("110")],
            [120, value("120")],
          ],
        },
        undefined,
        "timeline",
      ),
    ],
    caption: p(
      "At a 10% effective annual rate, 100 today and 110 in one year have equal value at the same valuation date. These are alternatives, not two payments to add.",
      "Với lãi suất hiệu dụng năm 10%, 100 hôm nay và 110 sau một năm có cùng giá trị nếu quy về cùng ngày. Đây là hai phương án thay thế, không phải hai khoản đem cộng.",
    ),
  },
};
