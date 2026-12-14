import { node, type ReadingFigure } from "../lesson-figures/model";
import { p, type Text } from "./sources";

const target = (slug: string) => ({ id: `taxation-in-vietnam-vat-${slug}` });
const step = (en: string, vi: string, bodyEn: string, bodyVi: string) =>
  node(p(en, vi), p(bodyEn, bodyVi));
const row = (label: Text, ...cells: Text[]) => ({ label, cells });

export const vatLabFigures = {
  "vat-lab-rates": {
    kind: "matrix",
    inline: true,
    target: target("vat-rate-classification-clinic"),
    title: p(
      "Compare treatments before entering a sales line",
      "So sánh cách xử lý trước khi ghi dòng bán ra",
    ),
    corner: p("Treatment", "Cách xử lý"),
    columns: [
      p("Where it fits", "Khi nào áp dụng?"),
      p("Output and input", "Thuế đầu ra và đầu vào"),
    ],
    rows: [
      row(
        p("Non-taxable", "Không chịu thuế"),
        p(
          "Article 5, e.g. qualifying teaching",
          "Điều 5, ví dụ dạy học đủ điều kiện",
        ),
        p(
          "No output; dedicated input generally not deductible",
          "Không phát sinh đầu ra; đầu vào dùng riêng thường không được khấu trừ",
        ),
      ),
      row(
        p("0%", "0%"),
        p(
          "Eligible export with evidence",
          "Xuất khẩu đáp ứng điều kiện và đủ hồ sơ",
        ),
        p(
          "Zero output, eligible inputs still deductible",
          "Thuế đầu ra bằng 0, đầu vào đủ điều kiện vẫn được khấu trừ",
        ),
      ),
      row(
        p("5%", "5%"),
        p(
          "Statutory list, e.g. qualifying fertilizer",
          "Danh mục luật định, ví dụ phân bón đủ điều kiện",
        ),
        p(
          "Compute at 5%; not subject to 8% relief",
          "Tính theo 5%; không xét giảm theo chính sách 8%",
        ),
      ),
      row(
        p("8%", "8%"),
        p(
          "Ordinarily 10%; valid date and not excluded",
          "Vốn chịu 10%; trong thời hạn và không bị loại",
        ),
        p(
          "8% under the deduction method during the relief window",
          "8% theo phương pháp khấu trừ trong thời gian giảm",
        ),
      ),
      row(
        p("10%", "10%"),
        p(
          "Standard rate, e.g. listed steel in December 2026",
          "Mức thông thường, ví dụ thép thuộc danh mục loại trừ tháng 12/2026",
        ),
        p(
          "10% where there is no applicable reduction",
          "10% nếu không thuộc diện giảm",
        ),
      ),
    ],
    caption: p(
      "Exceptional cases with no declaration, such as the covered fuel treatment, are checked separately.",
      "Những trường hợp riêng không phải kê khai, như xăng dầu thuộc diện áp dụng, được kiểm tra riêng.",
    ),
  },
  "vat-lab-invoice": {
    kind: "branches",
    inline: true,
    target: target("vat-e-invoice-timeline"),
    title: p(
      "What changed after issue?",
      "Sau khi lập hóa đơn, điều gì thay đổi?",
    ),
    source: step(
      "Compare the original with the sale",
      "Đối chiếu hóa đơn gốc với giao dịch",
      "Ask what was true at issue and what happened later.",
      "Xem thông tin tại ngày lập và sự kiện phát sinh sau đó.",
    ),
    branches: [
      step(
        "Name or address only",
        "Chỉ sai tên hoặc địa chỉ",
        "If tax ID and other details are correct, notify buyer and authority; no reissue.",
        "Nếu mã số thuế và nội dung khác đúng, thông báo bên mua và cơ quan thuế; không lập lại.",
      ),
      step(
        "Wrong rate at issue",
        "Sai thuế suất khi lập",
        "Document and correct. Supplement the original period if the seller already filed with tax understated.",
        "Lập hồ sơ và sửa sai. Nếu bên bán đã kê khai thiếu, khai bổ sung kỳ gốc.",
      ),
      step(
        "Later return of goods",
        "Trả hàng sau bán",
        "Adjust the correct invoice. Seller reports on issue, buyer on receipt, under Art. 10(6)(d).",
        "Điều chỉnh hóa đơn ban đầu đúng. Bên bán theo kỳ lập, bên mua theo kỳ nhận, theo điểm d khoản 6 Điều 10.",
      ),
    ],
    caption: p(
      "Arrows represent alternative document actions after checking the facts, not successive steps.",
      "Các nhánh là những cách xử lý tương ứng với từng tình huống, không phải các bước nối tiếp.",
    ),
  },
  "vat-lab-input": {
    kind: "flow",
    inline: true,
    target: target("vat-input-deduction-ledger"),
    title: p(
      "Build an eligible input register",
      "Lập bảng đầu vào đủ điều kiện khấu trừ",
    ),
    steps: [
      step(
        "Match the records",
        "Đối chiếu hồ sơ",
        "Match VAT evidence to delivery and buyer; reconcile payment and aggregate same-day purchases.",
        "Đối chiếu chứng từ thuế với hàng nhận và bên mua, kiểm tra thanh toán và cộng lượt mua cùng ngày.",
      ),
      step(
        "Trace its use",
        "Xác định mục đích sử dụng",
        "Distinguish taxable use including exports, non-taxable use, and common inputs.",
        "Tách đầu vào chịu thuế kể cả xuất khẩu, đầu vào không chịu thuế và phần dùng chung.",
      ),
      step(
        "Allocate and follow up",
        "Phân bổ và theo dõi",
        "Allocate only permitted shared VAT. Recheck deferred items at maturity and after payment.",
        "Chỉ phân bổ phần dùng chung đủ điều kiện. Kiểm tra khoản trả chậm khi đến hạn và sau khi thanh toán.",
      ),
    ],
    caption: p(
      "The credit is supported by both its evidence and its purpose.",
      "Muốn khấu trừ cần đủ chứng từ và xác định đúng mục đích sử dụng.",
    ),
  },
  "vat-lab-export": {
    kind: "flow",
    inline: true,
    target: target("vat-export-refund-ledger"),
    title: p(
      "The export refund test, in calculation order",
      "Trình tự tính thuế được hoàn khi xuất khẩu",
    ),
    steps: [
      step(
        "Trace and allocate",
        "Hạch toán riêng và phân bổ",
        "Add direct eligible export input and the export share of common eligible input.",
        "Cộng đầu vào hợp lệ dùng riêng cho xuất khẩu với phần xuất khẩu được phân bổ.",
      ),
      step(
        "Offset net domestic VAT due",
        "Bù trừ thuế nội địa còn phải nộp",
        "Subtract net domestic VAT, not gross output VAT.",
        "Trừ số thuế nội địa còn phải nộp, không trừ toàn bộ thuế đầu ra nội địa.",
      ),
      step(
        "Threshold, then cap",
        "Xét ngưỡng, rồi xét trần",
        "If at least VND 300m remains, cap at 10% of eligible export revenue. Carry an eligible remainder.",
        "Còn từ 300 triệu thì giới hạn ở 10% doanh thu xuất đủ điều kiện. Kết chuyển phần còn được khấu trừ.",
      ),
    ],
    caption: p(
      "A claim may be capped below VND 300m after the eligible balance passes the threshold.",
      "Số đề nghị hoàn có thể dưới 300 triệu do áp trần, dù số đủ điều kiện sau bù trừ đã đạt ngưỡng.",
    ),
  },
  "vat-lab-routes": {
    kind: "matrix",
    inline: true,
    target: target("vat-investment-and-five-percent-refunds"),
    title: p(
      "Choose the applicable refund route",
      "Xác định đúng diện hoàn thuế",
    ),
    corner: p("Route", "Diện hoàn"),
    columns: [
      p("Qualifying balance", "Số dư xét hoàn"),
      p("Additional check", "Điều kiện cần xét thêm"),
    ],
    rows: [
      row(
        p("Export · Art. 29", "Xuất khẩu · Điều 29"),
        p(
          "Export inputs net of domestic VAT payable",
          "Thuế đầu vào xuất khẩu sau bù trừ thuế nội địa phải nộp",
        ),
        p(
          "From VND 300m; export turnover cap",
          "Từ 300 triệu; áp trần theo doanh thu xuất khẩu",
        ),
      ),
      row(
        p("Investment · Art. 30", "Đầu tư · Điều 30"),
        p(
          "Qualifying project input net of current operating VAT payable",
          "Đầu vào dự án đủ điều kiện sau bù trừ với thuế phải nộp từ hoạt động hiện có",
        ),
        p(
          "From VND 300m; capital, project and filing date",
          "Từ 300 triệu; xét vốn, điều kiện dự án và thời điểm nộp",
        ),
      ),
      row(
        p("5% production/service · Art. 31", "Sản xuất/dịch vụ 5% · Điều 31"),
        p(
          "Qualifying activity's uncredited input VAT",
          "Đầu vào chưa khấu trừ hết của hoạt động đủ điều kiện",
        ),
        p(
          "From VND 300m; check activity and accumulation period",
          "Từ 300 triệu; xét loại hoạt động và thời gian tích lũy",
        ),
      ),
    ],
    caption: p(
      "The rows are independent legal routes; a balance does not qualify twice.",
      "Mỗi dòng là một diện hoàn riêng; không dùng cùng số thuế để đề nghị hoàn hai lần.",
    ),
  },
  "vat-lab-close": {
    kind: "flow",
    inline: true,
    target: target("vat-return-reconciliation"),
    title: p(
      "From sales and purchases to the closing credit",
      "Từ bảng kê bán ra, mua vào đến số dư cuối kỳ",
    ),
    steps: [
      step(
        "Lock the output",
        "Chốt thuế đầu ra",
        "Classify each line, resolve invoice errors and use corrected totals.",
        "Phân loại từng dòng, xử lý hóa đơn sai và dùng tổng đã sửa.",
      ),
      step(
        "Lock the input",
        "Chốt thuế đầu vào",
        "Remove disallowed VAT, then split the shared input with the right denominators.",
        "Loại thuế không được khấu trừ rồi phân bổ đầu vào dùng chung theo đúng mẫu số.",
      ),
      step(
        "Reconcile and classify",
        "Đối chiếu và xử lý số dư",
        "Check total credit less output, then assess whether the balance is claimable or carried forward.",
        "Đối chiếu tổng khấu trừ trừ thuế đầu ra, rồi xét được đề nghị hoàn hay phải kết chuyển.",
      ),
    ],
    caption: p(
      "A balanced worksheet checks the arithmetic; evidence and eligibility still need their own checks.",
      "Bảng cân chứng minh phép tính khớp, không thay thế bước kiểm tra chứng từ và điều kiện pháp lý.",
    ),
  },
} satisfies Record<string, ReadingFigure>;
