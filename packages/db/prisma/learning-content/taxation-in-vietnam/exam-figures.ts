import { node, panel, type ReadingFigure } from "../lesson-figures/model";
import { p } from "./sources";

const customs = {
  id: "taxation-in-vietnam-customs-classification-value-origin",
};
const border = { id: "taxation-in-vietnam-customs-import-vat" };
const table = p(
  "The horizontal position denotes the sequence of the shipment, not distance or time to scale.",
  "Thứ tự từ trái sang phải là trình tự vận chuyển, không biểu thị khoảng cách hay thời gian theo tỷ lệ.",
);
export const taxExamFigures = {
  "tax-incoterms-risk": {
    kind: "matrix",
    target: customs,
    inline: true,
    title: p(
      "Where delivery occurs and where seller-paid carriage ends",
      "Điểm giao hàng và điểm kết thúc chặng vận tải do bên bán trả",
    ),
    corner: p("Example (seller → buyer)", "Ví dụ (bên bán → bên mua)"),
    columns: [
      p("Origin handover / loading", "Giao cho hãng vận tải / xếp lên tàu"),
      p("Named destination", "Nơi đến chỉ định"),
    ],
    rows: [
      {
        label: p("FCA, named origin terminal", "FCA, bến đi chỉ định"),
        cells: [
          p("Risk passes at delivery", "Chuyển rủi ro khi giao"),
          p("Buyer arranges main carriage", "Bên mua thu xếp vận tải chính"),
        ],
      },
      {
        label: p("CIP or CIF", "CIP hoặc CIF"),
        cells: [
          p(
            "Risk passes at carrier handover (CIP) or on board (CIF)",
            "Chuyển rủi ro khi giao cho người chuyên chở (CIP) hoặc khi lên tàu (CIF)",
          ),
          p(
            "Seller pays contracted carriage and insurance to the named destination",
            "Bên bán trả cước và bảo hiểm theo hợp đồng đến nơi đến",
          ),
        ],
      },
      {
        label: p("DAP, named warehouse", "DAP, kho đến chỉ định"),
        cells: [
          p(
            "Seller still bears transit risk",
            "Bên bán vẫn chịu rủi ro vận chuyển",
          ),
          p(
            "Risk passes ready for unloading",
            "Chuyển rủi ro khi hàng sẵn sàng để dỡ",
          ),
        ],
      },
    ],
    caption: table,
  },
  "tax-border-bases": {
    kind: "flow",
    target: border,
    inline: true,
    title: p(
      "How the tax base grows at import",
      "Giá tính thuế tăng qua từng bước tại khâu nhập",
    ),
    steps: [
      node(
        p("Customs value", "Trị giá hải quan"),
        p("USD 8,000 × 25,000 = 200 million", "8.000 USD × 25.000 = 200 triệu"),
      ),
      node(
        p("Import duty", "Thuế nhập khẩu"),
        p("200 × 5% = 10 million", "200 × 5% = 10 triệu"),
      ),
      node(
        p("Excise, when applicable", "TTĐB, nếu chịu thuế"),
        p("(200 + 10) × 35% = 73.50 million", "(200 + 10) × 35% = 73,50 triệu"),
      ),
      node(
        p("Import VAT", "GTGT khâu nhập"),
        p(
          "(200 + 10 + 73.50) × 10% = 28.35 million",
          "(200 + 10 + 73,50) × 10% = 28,35 triệu",
        ),
      ),
    ],
    caption: p(
      "For the illustrative wine shipment. The 5% import tariff is supplied for practice; no other additions are assumed.",
      "Áp dụng cho lô rượu minh họa. Thuế suất nhập khẩu 5% do bài cho sẵn; không có khoản cộng khác.",
    ),
  },
  "tax-property-events": {
    kind: "branches",
    target: { id: "taxation-in-vietnam-foundations-source-audit" },
    inline: true,
    title: p(
      "One property, different taxable events",
      "Một bất động sản, nhiều sự kiện phát sinh nghĩa vụ",
    ),
    source: node(
      p(
        "Commercial house-and-land lifecycle",
        "Các giai đoạn sử dụng, giao dịch nhà đất",
      ),
      p(
        "Check the event and the taxpayer before choosing a rule.",
        "Xác định sự kiện và người nộp trước khi chọn quy định.",
      ),
    ),
    branches: [
      node(
        p("Registration", "Đăng ký"),
        p(
          "Registration fee; check exemptions.",
          "Lệ phí trước bạ; kiểm tra trường hợp miễn.",
        ),
      ),
      node(
        p("Holding land", "Sử dụng đất"),
        p(
          "Potential annual non-agricultural land tax; not a tax on the full house value.",
          "Có thể phát sinh thuế sử dụng đất phi nông nghiệp hằng năm, không tính trên toàn bộ giá trị nhà.",
        ),
      ),
      node(
        p("Letting", "Cho thuê"),
        p(
          "Rental income regime; the rent is not a land valuation.",
          "Theo chế độ thu nhập cho thuê; tiền thuê không phải giá đất tính thuế.",
        ),
      ),
      node(
        p("Transfer", "Chuyển nhượng"),
        p(
          "Potential seller's PIT or CIT, depending on owner and exemptions.",
          "Có thể phát sinh TNCN hoặc TNDN của bên chuyển nhượng, tùy chủ thể và diện miễn.",
        ),
      ),
    ],
    caption: p(
      "These instruments are not interchangeable and do not all arise in every case.",
      "Các khoản này không thay thế nhau và không phải trường hợp nào cũng phát sinh đủ.",
    ),
  },
  "tax-pit-progressivity": {
    kind: "plots",
    target: { id: "taxation-in-vietnam-pit-bands-and-withholding" },
    inline: true,
    title: p(
      "Annual employment tax rises faster beyond each bracket",
      "Thuế tiền lương năm tăng nhanh hơn khi vượt từng ngưỡng",
    ),
    panels: [
      panel(
        [
          p(
            "Annual taxable wages (million VND)",
            "Thu nhập tính thuế năm (triệu đồng)",
          ),
          p("Calculated PIT (million VND)", "Thuế TNCN tính được (triệu đồng)"),
        ],
        {
          lines: [
            {
              tone: 0,
              points: [
                [0, 0],
                [120, 6],
                [360, 30],
                [720, 102],
                [1200, 246],
                [1500, 351],
              ],
            },
          ],
        },
        { xDomain: [0, 1500], yDomain: [0, 360] },
      ),
    ],
    caption: p(
      "The line is continuous; only the slope changes. At 1,200 million, cumulative tax is 246 million. The next 300 million is taxed at 35%, adding 105 million.",
      "Đường thuế liền mạch, chỉ đổi độ dốc. Tại 1.200 triệu đồng, thuế lũy kế là 246 triệu. Phần tăng thêm 300 triệu chịu 35%, làm thuế tăng 105 triệu.",
    ),
  },
  "tax-reconcile-quantities": {
    kind: "branches",
    target: { id: "taxation-in-vietnam-reconciliation-practice" },
    inline: true,
    title: p(
      "Follow litres before allocating the tax",
      "Theo dõi số lít trước khi phân bổ thuế",
    ),
    source: node(
      p("1,000 L imported", "Nhập 1.000 lít"),
      p(
        "Track the lot: 800 L used and 200 L left as raw material.",
        "Theo dõi theo lô: dùng 800 lít, còn 200 lít nguyên liệu.",
      ),
    ),
    branches: [
      node(
        p("480 L exported", "Xuất khẩu 480 lít"),
        p(
          "Trace separately to actual export and potential refunds.",
          "Đối chiếu lượng thực xuất và từng điều kiện hoàn.",
        ),
      ),
      node(
        p("280 L sold by agent", "Đại lý bán 280 lít"),
        p(
          "Domestic revenue, output VAT and potential SCT deduction.",
          "Doanh thu nội địa, GTGT đầu ra và TTĐB đầu vào có thể được trừ.",
        ),
      ),
      node(
        p("40 L at agent", "Đại lý còn 40 lít"),
        p(
          "Unsold finished inventory, not domestic sales.",
          "Thành phẩm chưa bán, không ghi doanh thu nội địa.",
        ),
      ),
      node(
        p("200 L unused", "200 lít chưa dùng"),
        p(
          "Raw materials remain; do not absorb them into sold costs.",
          "Nguyên liệu còn lại, không đưa vào giá vốn hàng đã bán.",
        ),
      ),
    ],
    caption: p(
      "The case assumes one litre of imported input per litre of finished product. The four branches add to the imported lot.",
      "Bài giả định 1 lít nguyên liệu nhập tạo ra 1 lít thành phẩm. Cộng bốn nhóm ra đúng số lượng nhập.",
    ),
  },
} satisfies Record<string, ReadingFigure>;

export function taxFigure(key: keyof typeof taxExamFigures) {
  const mark = `::reading-figure ${key}`;
  return p(mark, mark);
}
