import { node, type ReadingFigure } from "../lesson-figures/model";
import { p } from "./sources";

const target = (slug: string) => ({ id: `taxation-in-vietnam-excise-${slug}` });
export const exciseLabFigures = {
  "sct-lab-scope-gates": {
    kind: "flow",
    inline: true,
    target: target("sct-scope-rate-clinic"),
    title: p(
      "Decide scope before applying a rate",
      "Xác định phạm vi trước khi áp thuế suất",
    ),
    steps: [
      node(
        p("Match the statutory category", "Đối chiếu nhóm luật định"),
        p(
          "Use technical specifications or the nature of the service, not its marketing name.",
          "Dựa vào thông số kỹ thuật hoặc bản chất dịch vụ, không chỉ dựa vào tên thương mại.",
        ),
      ),
      node(
        p("Test the transaction", "Xét giao dịch thực tế"),
        p(
          "Check any non-taxable case, the liable party and the tax point.",
          "Xét trường hợp không chịu thuế, người nộp và thời điểm xác định thuế.",
        ),
      ),
      node(
        p("Read the dated rate", "Tra mức có hiệu lực"),
        p(
          "Match the schedule and any temporary override to that tax point.",
          "Đối chiếu biểu và mức thay thế tạm thời với đúng thời điểm.",
        ),
      ),
    ],
    caption: p(
      "A product subject to a temporary 0% rate is different from a product outside the law's scope.",
      "Mặt hàng tạm áp thuế suất 0% khác với mặt hàng không thuộc phạm vi chịu thuế.",
    ),
  },
  "sct-lab-domestic-price": {
    kind: "flow",
    inline: true,
    target: target("sct-domestic-price-clinic"),
    title: p(
      "Work back from the domestic selling price",
      "Tính ngược từ giá bán trong nước",
    ),
    steps: [
      node(
        p("Use the relevant selling price", "Chọn giá bán làm căn cứ"),
        p(
          "Check the sales channel. Do not subtract a fixed-price agency commission.",
          "Kiểm tra kênh bán. Không trừ hoa hồng của đại lý bán đúng giá.",
        ),
      ),
      node(
        p("Remove components in order", "Loại đúng thành phần theo thứ tự"),
        p(
          "Remove VAT first. Remove included environmental tax, or the fixed tobacco component where applicable.",
          "Loại GTGT trước. Trừ thuế BVMT đã gồm trong giá, hoặc phần thuế tuyệt đối của thuốc lá nếu áp dụng.",
        ),
      ),
      node(
        p("Recover the base and tax", "Tìm giá tính thuế và số thuế"),
        p(
          "Divide by 1 + percentage rate; multiply by that rate and add the fixed duty if applicable.",
          "Chia cho 1 + thuế suất tỷ lệ; nhân lại với thuế suất rồi cộng phần tuyệt đối nếu có.",
        ),
      ),
    ],
    caption: p(
      "Only remove a component already included in the price. A customs value at import follows a different calculation.",
      "Chỉ loại thành phần đã nằm trong giá. Trị giá tại khâu nhập là căn cứ theo cách tính khác.",
    ),
  },
  "sct-lab-import-sequence": {
    kind: "flow",
    inline: true,
    target: target("sct-import-and-resale"),
    title: p(
      "Build the border taxes, then open a separate resale ledger",
      "Tính thuế tại cửa khẩu, rồi lập bảng riêng cho khâu bán",
    ),
    steps: [
      node(
        p("Customs assessment", "Tính thuế nhập khẩu"),
        p(
          "Start from customs value and import duties actually due, including additional import duty if applicable.",
          "Lấy trị giá hải quan và các khoản thuế nhập khẩu phải nộp, kể cả thuế bổ sung nếu có.",
        ),
      ),
      node(
        p("SCT, then import VAT", "TTĐB trước, GTGT nhập khẩu sau"),
        p(
          "Calculate SCT on its border base; then include it in the separate import VAT base.",
          "Tính TTĐB trên căn cứ khâu nhập; sau đó đưa số TTĐB vào căn cứ GTGT khâu nhập.",
        ),
      ),
      node(
        p("Domestic resale", "Bán lại trong nước"),
        p(
          "Calculate gross SCT from the sales price. Limit the deduction to paid import SCT on the units sold and their gross resale SCT.",
          "Tính TTĐB đầu ra từ giá bán. Khấu trừ tối đa số nhỏ hơn giữa TTĐB khâu nhập của hàng đã bán và TTĐB đầu ra tương ứng.",
        ),
      ),
    ],
    caption: p(
      "Do not treat duty, SCT and VAT as one credit. Each has its own records and relief rules.",
      "Không gộp thuế nhập khẩu, TTĐB và GTGT thành một khoản khấu trừ. Mỗi sắc thuế theo hồ sơ và quy định riêng.",
    ),
  },
  "sct-lab-deduction-boundaries": {
    kind: "matrix",
    inline: true,
    target: target("sct-production-inputs"),
    title: p(
      "Two deduction routes require different matching",
      "Hai cách khấu trừ có căn cứ đối chiếu khác nhau",
    ),
    corner: p("Route", "Trường hợp"),
    columns: [
      p("Identify the quantity", "Xác định số lượng"),
      p("Check evidence and limit", "Chứng từ và giới hạn"),
    ],
    rows: [
      {
        label: p(
          "Importer resells the same goods",
          "Bên nhập bán lại chính hàng nhập",
        ),
        cells: [
          p("Imported units actually sold", "Số hàng nhập thực tế đã bán"),
          p(
            "Proof of import SCT payment; no more than resale SCT on the corresponding goods",
            "Chứng từ nộp TTĐB khâu nhập; không vượt TTĐB khâu bán của phần hàng tương ứng",
          ),
        ],
      },
      {
        label: p(
          "Manufacturer sells taxable output",
          "Nhà sản xuất bán thành phẩm chịu thuế",
        ),
        cells: [
          p(
            "Taxed inputs used in taxable output actually sold",
            "Nguyên liệu chịu thuế đã dùng cho thành phẩm chịu thuế thực tế bán",
          ),
          p(
            "Input evidence and permitted technical consumption; trace by lot",
            "Chứng từ đầu vào, định mức kinh tế kỹ thuật và hồ sơ theo lô",
          ),
        ],
      },
    ],
    caption: p(
      "A purchase, movement into production or dispatch to an agent alone does not prove the claimed quantity was sold.",
      "Chỉ mua, xuất nguyên liệu vào sản xuất hay giao đại lý chưa chứng minh số lượng đề nghị khấu trừ đã bán.",
    ),
  },
  "sct-lab-refund-allocation": {
    kind: "branches",
    inline: true,
    target: target("sct-refunds-clinic"),
    title: p(
      "Three destinations for one lot of taxed materials",
      "Ba cách sử dụng của cùng lô nguyên liệu đã nộp thuế",
    ),
    source: node(
      p(
        "1,000 input units with SCT paid",
        "1.000 đơn vị nguyên liệu đã nộp TTĐB",
      ),
      p(
        "Keep one quantity and tax ledger.",
        "Đối chiếu chung số lượng và tiền thuế theo lô.",
      ),
    ),
    branches: [
      node(
        p("400 → actual exports", "400 → hàng thực xuất"),
        p(
          "Test the imported-input refund.",
          "Xét hoàn TTĐB nguyên liệu nhập khẩu.",
        ),
      ),
      node(
        p(
          "300 → domestic taxable sales",
          "300 → hàng chịu thuế đã bán trong nước",
        ),
        p(
          "Test input deduction, not export refund.",
          "Xét khấu trừ nguyên liệu, không xét hoàn do xuất khẩu.",
        ),
      ),
      node(
        p("300 → inventory", "300 → tồn kho"),
        p(
          "No refund or deduction on these facts this period.",
          "Theo dữ kiện kỳ này chưa có căn cứ hoàn hoặc khấu trừ.",
        ),
      ),
    ],
    caption: p(
      "Apply only one route to each quantity. Keep finished goods and raw inputs separately identified in the ledger.",
      "Mỗi lượng nguyên liệu chỉ theo một diện xử lý. Tách riêng thành phẩm tồn và nguyên liệu tồn khi đối chiếu.",
    ),
  },
} satisfies Record<string, ReadingFigure>;
