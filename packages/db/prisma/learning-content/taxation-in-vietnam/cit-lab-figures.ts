import { node, type ReadingFigure } from "../lesson-figures/model";
import { p, type Text } from "./sources";

const target = (slug: string) => ({ id: `taxation-in-vietnam-cit-${slug}` });
const step = (en: string, vi: string, bodyEn: string, bodyVi: string) =>
  node(p(en, vi), p(bodyEn, bodyVi));
const row = (label: Text, ...cells: Text[]) => ({ label, cells });

export const citLabFigures = {
  "cit-lab-bridge": {
    kind: "flow",
    inline: true,
    target: target("cit-income-reconciliation"),
    title: p(
      "Build the tax base from book profit",
      "Chuyển từ lợi nhuận kế toán sang thu nhập tính thuế",
    ),
    steps: [
      step(
        "Start with profit before tax",
        "Lấy lợi nhuận trước thuế",
        "Identify amounts already in the ledger; check the cutoff.",
        "Đánh dấu các khoản đã ghi sổ và kiểm tra đúng kỳ.",
      ),
      step(
        "Adjust the income and cost lines",
        "Điều chỉnh thu nhập và chi phí",
        "Add disallowed expenses and omitted taxable income; remove exempt income already included.",
        "Cộng chi phí không được trừ và thu nhập chịu thuế còn thiếu; loại thu nhập miễn đã ghi.",
      ),
      step(
        "Check the loss register",
        "Kiểm tra bảng chuyển lỗ",
        "Deduct only eligible unused losses before applying a rate.",
        "Chỉ trừ phần lỗ chưa dùng và đủ điều kiện trước khi nhân thuế suất.",
      ),
    ],
    caption: p(
      "An ordinary interest receipt already in profit needs no second addition.",
      "Lãi tiền gửi thông thường đã nằm trong lợi nhuận thì không cộng lần nữa.",
    ),
  },
  "cit-lab-expenses": {
    kind: "flow",
    inline: true,
    target: target("cit-expenses-evidence-and-limits"),
    title: p(
      "Test each expense against its evidence",
      "Kiểm tra từng khoản chi theo hồ sơ",
    ),
    steps: [
      step(
        "Purpose and recognition",
        "Mục đích và kỳ ghi nhận",
        "Prove business use or a statutory allowed category, then check whether to expense or capitalize.",
        "Chứng minh mục đích kinh doanh hoặc diện luật cho phép, rồi kiểm tra ghi chi phí hay vốn hóa.",
      ),
      step(
        "Documents and payment",
        "Chứng từ và thanh toán",
        "Match the invoice, delivery and payment. For ordinary purchases, test the VND 5m threshold including same-day aggregation.",
        "Đối chiếu hóa đơn, bàn giao và thanh toán. Với giao dịch thông thường, xét ngưỡng 5 triệu, kể cả khi cộng lượt mua cùng ngày.",
      ),
      step(
        "Limits and follow-up",
        "Giới hạn và theo dõi",
        "Apply exclusions or caps. Revisit allowed unpaid purchases when actual payment is made.",
        "Áp giới hạn và trường hợp không được trừ; kiểm tra lại khoản chưa trả khi thực tế thanh toán.",
      ),
    ],
    caption: p(
      "A tax add-back does not erase a real cost from the accounting ledger.",
      "Cộng lại trên bảng tính thuế không xóa khoản chi thực tế khỏi sổ kế toán.",
    ),
  },
  "cit-lab-rates": {
    kind: "matrix",
    inline: true,
    target: target("cit-rates-and-revenue-tests"),
    title: p(
      "Which revenue answers which question?",
      "Mỗi phép xét dùng doanh thu nào?",
    ),
    corner: p("Rule", "Quy định"),
    columns: [
      p("Revenue used, ordinarily", "Doanh thu thường dùng để xét"),
      p("Effect", "Kết quả"),
    ],
    rows: [
      row(
        p("15% / 17% rate", "Thuế suất 15% / 17%"),
        p(
          "Previous period: up to VND 3bn / above 3bn through 50bn",
          "Kỳ trước: đến 3 tỷ / trên 3 tỷ đến hết 50 tỷ",
        ),
        p(
          "Applies to eligible taxable income; otherwise ordinary 20% or other applicable rule",
          "Áp cho thu nhập đủ điều kiện; nếu không thì xét mức 20% hoặc quy định tương ứng",
        ),
      ),
      row(
        p("Low-revenue exemption", "Miễn do doanh thu thấp"),
        p(
          "Generally previous period; up to VND 1bn",
          "Thường xét kỳ trước; đến 1 tỷ",
        ),
        p(
          "Exemption when the separate conditions are met",
          "Miễn nếu đáp ứng điều kiện riêng",
        ),
      ),
      row(
        p("Temporary 30% reduction", "Giảm 30% có thời hạn"),
        p(
          "Actual 2026 or 2027 revenue, respectively; up to VND 10bn",
          "Doanh thu thực tế năm 2026 hoặc 2027 tương ứng; đến 10 tỷ",
        ),
        p(
          "Reduce tax left after other incentives",
          "Giảm trên số thuế còn lại sau ưu đãi khác",
        ),
      ),
      row(
        p("2027 method choice", "Lựa chọn phương pháp từ 2027"),
        p(
          "Up to VND 10bn under the statutory revenue test",
          "Đến 10 tỷ theo căn cứ doanh thu của luật",
        ),
        p(
          "Method, not another income tax rate",
          "Chọn cách tính; không phải một mức thuế suất khác",
        ),
      ),
    ],
    caption: p(
      "The VND 10bn figures answer different questions and can use different years.",
      "Cùng ngưỡng 10 tỷ nhưng xét hai việc khác nhau và có thể dùng doanh thu của hai năm khác nhau.",
    ),
  },
  "cit-lab-incentives": {
    kind: "matrix",
    inline: true,
    target: target("cit-investment-incentive-timeline"),
    title: p(
      "Track the two incentive clocks separately",
      "Theo dõi riêng hai thời hạn ưu đãi",
    ),
    corner: p("Clock", "Thời hạn"),
    columns: [
      p("Trigger in this example", "Mốc bắt đầu của ví dụ"),
      p("Period illustrated", "Giai đoạn minh họa"),
    ],
    rows: [
      row(
        p("10% preferential rate", "Thuế suất ưu đãi 10%"),
        p("First project revenue in 2026", "Doanh thu dự án đầu tiên năm 2026"),
        p("2026–2040", "2026–2040"),
      ),
      row(
        p("Four-year exemption", "Miễn bốn năm"),
        p(
          "First income subject to tax in 2028, within the first three revenue years",
          "Lần đầu có thu nhập chịu thuế năm 2028, trong ba năm đầu có doanh thu",
        ),
        p("2028–2031", "2028–2031"),
      ),
      row(
        p("50% reduction of project tax", "Giảm 50% số thuế của dự án"),
        p(
          "Starts after the exemption ends",
          "Bắt đầu sau khi hết thời gian miễn",
        ),
        p("2032–2040", "2032–2040"),
      ),
    ],
    caption: p(
      "If the first three revenue years have no taxable earnings, the ordinary holiday clock starts in year four.",
      "Nếu ba năm đầu kể từ năm có doanh thu đều chưa có thu nhập chịu thuế, thời hạn miễn thông thường bắt đầu từ năm thứ tư.",
    ),
  },
  "cit-lab-losses": {
    kind: "matrix",
    inline: true,
    target: target("cit-loss-vintage-ledger"),
    title: p(
      "Each loss year has its own last usable year",
      "Mỗi khoản lỗ có năm cuối được chuyển riêng",
    ),
    corner: p("Loss year", "Năm phát sinh lỗ"),
    columns: [
      p("Five-year window", "Khung năm năm"),
      p("2026 control", "Kiểm tra năm 2026"),
    ],
    rows: [
      row(
        p("2020", "2020"),
        p("2021–2025", "2021–2025"),
        p("Already expired", "Đã hết hạn"),
      ),
      row(
        p("2021", "2021"),
        p("2022–2026", "2022–2026"),
        p(
          "Last use; any remainder expires",
          "Năm cuối được chuyển; phần chưa dùng sẽ hết hạn",
        ),
      ),
      row(
        p("2024", "2024"),
        p("2025–2029", "2025–2029"),
        p(
          "Use against eligible income; carry any eligible remainder",
          "Trừ vào thu nhập đủ điều kiện; theo dõi tiếp phần còn lại",
        ),
      ),
    ],
    caption: p(
      "A year with no eligible profits consumes a year of the window. A restricted loss needs its own activity register.",
      "Năm không có lãi phù hợp vẫn tính vào thời hạn. Lỗ bị hạn chế theo hoạt động cần bảng riêng.",
    ),
  },
  "cit-lab-close": {
    kind: "flow",
    inline: true,
    target: target("cit-finalization-case"),
    title: p(
      "Connect the return to the payment schedule",
      "Nối bảng tính thuế với bảng đối chiếu số đã nộp",
    ),
    steps: [
      step(
        "Reconcile the base",
        "Đối chiếu thu nhập tính thuế",
        "Book profit plus adjustments, less eligible losses. Separate exempt or specially rated items.",
        "Điều chỉnh lợi nhuận kế toán rồi trừ lỗ đủ điều kiện. Tách khoản miễn hoặc áp mức riêng.",
      ),
      step(
        "Calculate liability",
        "Tính nghĩa vụ thuế",
        "Apply the rate, any qualifying project incentive and then temporary relief on the remaining tax.",
        "Áp thuế suất, ưu đãi dự án đủ điều kiện, rồi tính giảm tạm thời trên số thuế còn lại.",
      ),
      step(
        "Settle and verify",
        "Chốt số còn nộp và kiểm tra",
        "Subtract prepaid amounts for the year. Check payment dates separately.",
        "Trừ số đã tạm nộp đúng năm. Kiểm tra ngày nộp riêng.",
      ),
    ],
    caption: p(
      "Keep the bridge, incentive timeline, loss register and payment evidence available for review.",
      "Lưu bảng điều chỉnh, lịch ưu đãi, bảng chuyển lỗ và chứng từ nộp tiền để đối chiếu.",
    ),
  },
} satisfies Record<string, ReadingFigure>;
