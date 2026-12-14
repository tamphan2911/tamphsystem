import { node, type ReadingFigure } from "../lesson-figures/model";
import { p } from "./sources";

const target = (name: string) => ({
  id: `taxation-in-vietnam-customs-${name}`,
});
export const customsLabFigures = {
  "customs-lab-risk-and-cost": {
    kind: "matrix",
    inline: true,
    target: target("incoterms-contract-clinic"),
    title: p(
      "Risk transfer and seller-paid carriage are separate",
      "Chuyển rủi ro và trả cước là hai việc khác nhau",
    ),
    corner: p("Contract term", "Điều kiện"),
    columns: [
      p("Origin handover", "Giao tại điểm đi"),
      p("Loading on board", "Xếp lên tàu"),
      p("Destination", "Đến nơi"),
    ],
    rows: [
      {
        label: p("CIP · multimodal", "CIP · đa phương thức"),
        cells: [
          p(
            "Risk passes to buyer at agreed carrier handover",
            "Chuyển rủi ro tại điểm giao cho người chuyên chở",
          ),
          p(
            "Seller-paid carriage continues",
            "Bên bán vẫn trả cước theo hợp đồng",
          ),
          p(
            "Seller-paid carriage and insurance extend here",
            "Cước và bảo hiểm do bên bán thu xếp đến đây",
          ),
        ],
      },
      {
        label: p("CIF · maritime", "CIF · đường thủy"),
        cells: [
          p(
            "Seller normally still bears risk",
            "Bên bán thường còn chịu rủi ro",
          ),
          p(
            "Risk passes to buyer on board",
            "Chuyển rủi ro khi hàng đã lên tàu",
          ),
          p(
            "Seller-paid carriage and insurance extend to named port",
            "Cước và bảo hiểm do bên bán thu xếp đến cảng chỉ định",
          ),
        ],
      },
      {
        label: p("DAP versus DPU", "DAP và DPU"),
        cells: [
          p("Seller retains risk", "Bên bán còn chịu rủi ro"),
          p("Seller retains risk", "Bên bán còn chịu rủi ro"),
          p(
            "DAP: ready for unloading; DPU: after unloading",
            "DAP: sẵn sàng dỡ; DPU: đã dỡ hàng",
          ),
        ],
      },
    ],
    caption: p(
      "Read across each row as a shipment timeline. Neither the handover nor the paid-to point substitutes for the customs valuation boundary.",
      "Đọc từng hàng theo trình tự vận chuyển. Không lấy điểm giao hay điểm trả cước thay cho ranh giới tính trị giá hải quan.",
    ),
  },
  "customs-lab-value-sequence": {
    kind: "flow",
    inline: true,
    target: target("customs-valuation-clinic"),
    title: p(
      "Import valuation: adjustment comes after method selection",
      "Trị giá nhập khẩu: chọn phương pháp trước khi điều chỉnh",
    ),
    steps: [
      node(
        p("Test transaction value", "Xét trị giá giao dịch"),
        p(
          "Establish the sale for export and test restrictions, price conditions, proceeds and any relationship.",
          "Xác định giao dịch bán để nhập khẩu; kiểm tra hạn chế, điều kiện giá, khoản thu sau bán lại và quan hệ giữa các bên.",
        ),
      ),
      node(
        p("Document adjustments", "Chứng minh khoản điều chỉnh"),
        p(
          "Toggle each cost only once: already included, add, deduct if eligible, or leave outside.",
          "Mỗi khoản chỉ xử lý một lần: đã gồm, cộng, trừ nếu đủ điều kiện, hoặc để ngoài.",
        ),
      ),
      node(
        p("Translate and reconcile", "Quy đổi và đối chiếu"),
        p(
          "Apply the declaration's customs rate and only then compute duty and separate import taxes.",
          "Dùng tỷ giá hải quan của tờ khai rồi tính thuế nhập khẩu và các sắc thuế riêng.",
        ),
      ),
    ],
    caption: p(
      "If the transaction-value method fails, stop this path and evaluate the next statutory method. Do not keep adjusting an inadmissible invoice.",
      "Nếu không đủ điều kiện dùng trị giá giao dịch, dừng cách này và xét phương pháp tiếp theo theo luật. Không tiếp tục điều chỉnh một giá hóa đơn không được chấp nhận.",
    ),
  },
  "customs-lab-origin-gates": {
    kind: "flow",
    inline: true,
    target: target("origin-preference-clinic"),
    title: p(
      "Three gates before claiming a preferential FTA rate",
      "Ba bước kiểm tra trước khi áp thuế suất ưu đãi đặc biệt",
    ),
    steps: [
      node(
        p("Goods + schedule", "Mặt hàng và biểu thuế"),
        p(
          "Confirm classification, agreement, tariff year and partner column.",
          "Chốt mã hàng, hiệp định, cột năm và đối tác.",
        ),
      ),
      node(
        p("Origin + movement", "Xuất xứ và tuyến vận chuyển"),
        p(
          "Apply the product rule; verify qualifying inputs and transit records.",
          "Áp quy tắc mặt hàng; kiểm tra nguyên liệu và chứng từ quá cảnh.",
        ),
      ),
      node(
        p("Valid claim", "Yêu cầu ưu đãi hợp lệ"),
        p(
          "Verify the form, matching shipment data, validity and filing date.",
          "Kiểm tra loại chứng từ, dữ liệu lô hàng, hiệu lực và thời điểm nộp.",
        ),
      ),
    ],
    caption: p(
      "A port, a supplier address or a percentage alone does not clear all three gates.",
      "Địa chỉ nhà cung cấp, cảng gửi hay một tỷ lệ riêng lẻ không đủ để qua cả ba bước.",
    ),
  },
  "customs-lab-exempt-ledger": {
    kind: "branches",
    inline: true,
    target: target("exempt-import-and-diversion"),
    title: p(
      "Account for the entire exempt lot by its actual use",
      "Theo dõi đủ cả lô miễn thuế theo mục đích sử dụng thực tế",
    ),
    source: node(
      p(
        "1,000 kg entered for export production",
        "1.000 kg nhập để sản xuất xuất khẩu",
      ),
      p("Track one lot in kilograms.", "Theo dõi một lô theo đơn vị kg."),
    ),
    branches: [
      node(
        p("720 kg", "720 kg"),
        p(
          "Used for products actually exported.",
          "Đã dùng cho sản phẩm thực xuất.",
        ),
      ),
      node(
        p("100 kg", "100 kg"),
        p(
          "Diverted for local use; assess under the new declaration.",
          "Chuyển tiêu thụ trong nước; tính theo tờ khai mới.",
        ),
      ),
      node(
        p("180 kg", "180 kg"),
        p(
          "Still in inventory; not evidence of actual export.",
          "Còn tồn kho; chưa phải hàng thực xuất.",
        ),
      ),
    ],
    caption: p(
      "These are parallel dispositions of the same lot, not three successive stages for all 1,000 kg.",
      "Ba nhánh là ba phần khác nhau của cùng lô hàng, không phải ba bước liên tiếp của toàn bộ 1.000 kg.",
    ),
  },
  "customs-lab-recovery-routes": {
    kind: "matrix",
    inline: true,
    target: target("duty-recovery-clinic"),
    title: p(
      "Choose the route based on what changed after payment",
      "Chọn căn cứ xử lý theo sự kiện xảy ra sau khi nộp",
    ),
    corner: p("Event", "Sự kiện"),
    columns: [p("Route", "Căn cứ xử lý"), p("Key evidence", "Chứng từ chính")],
    rows: [
      {
        label: p("Same goods go back out", "Chính hàng đã nhập được tái xuất"),
        cells: [
          p("Art. 19(1)(c) and (2)", "Điểm c khoản 1 và khoản 2 Điều 19"),
          p(
            "Match original and re-export records; check unused, unworked goods and exporter authority.",
            "Khớp hồ sơ nhập và tái xuất; xác minh chưa sử dụng, gia công, chế biến, và tư cách bên tái xuất.",
          ),
        ],
      },
      {
        label: p(
          "Inputs become exported products",
          "Nguyên liệu dùng làm sản phẩm thực xuất",
        ),
        cells: [
          p(
            "Art. 19(1)(d); Decree 134 Art. 36",
            "Điểm d khoản 1 Điều 19; Điều 36 Nghị định 134",
          ),
          p(
            "Trace input quantities and original duty to actual exports.",
            "Truy lượng nguyên liệu và thuế đã nộp đến sản phẩm thực xuất.",
          ),
        ],
      },
      {
        label: p(
          "Valid origin proof accepted later",
          "Chứng từ xuất xứ được chấp nhận sau",
        ),
        cells: [
          p("Overpaid-duty handling", "Xử lý thuế nộp thừa"),
          p(
            "Check filing, revised duty and prior payment.",
            "Kiểm tra việc nộp bổ sung, thuế xác định lại và số đã nộp.",
          ),
        ],
      },
    ],
    caption: p(
      "Use separate records for import VAT; a duty decision does not settle VAT by itself.",
      "Theo dõi riêng GTGT khâu nhập khẩu; kết quả xử lý thuế nhập khẩu không tự quyết định thuế GTGT.",
    ),
  },
} satisfies Record<string, ReadingFigure>;
