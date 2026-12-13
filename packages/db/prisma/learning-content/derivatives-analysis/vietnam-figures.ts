import {
  node,
  p,
  panel,
  value,
  type ReadingFigure,
} from "../lesson-figures/model";
import {
  derivativeBinomialId,
  derivativeBsmId,
  derivativeControlsId,
  derivativeForwardId,
  derivativeHedgingId,
  derivativeMechanicsId,
  derivativeOptionsId,
  derivativeSwapsId,
} from "./textbook";

const target = (moduleId: string, key: string) => ({
  target: { id: moduleId + "-" + key },
  inline: true as const,
});

export const derivativesVietnamFigures = {
  "vn-derivative-rights": {
    ...target(derivativeMechanicsId, "vietnam-contract-specification"),
    kind: "matrix",
    title: p(
      "What does the holder actually own?",
      "Người nắm giữ có quyền gì?",
    ),
    caption: p(
      "These are contract categories, not successive steps.",
      "Bảng phân biệt các loại hợp đồng, không mô tả các bước nối tiếp.",
    ),
    corner: p("Position", "Vị thế"),
    columns: [
      p("Claim", "Quyền hoặc nghĩa vụ"),
      p("What determines cash?", "Căn cứ tính tiền"),
    ],
    rows: [
      {
        label: p("Common share", "Cổ phiếu phổ thông"),
        cells: [
          p(
            "Equity ownership with applicable shareholder rights",
            "Quyền sở hữu vốn và quyền cổ đông theo quy định",
          ),
          p(
            "Declared distributions and resale proceeds",
            "Khoản phân phối được công bố và tiền bán lại",
          ),
        ],
      },
      {
        label: p("Long VN30 futures", "Mua hợp đồng tương lai VN30"),
        cells: [
          p(
            "Cash-settled obligation; no ownership of constituents",
            "Nghĩa vụ thanh toán bằng tiền; không sở hữu cổ phiếu trong rổ",
          ),
          p(
            "Applicable settlement-price changes × multiplier × contracts",
            "Thay đổi giá thanh toán × hệ số nhân × số hợp đồng",
          ),
        ],
      },
      {
        label: p("Long call", "Mua quyền chọn mua"),
        cells: [
          p(
            "Exercise right under the option’s terms",
            "Quyền thực hiện theo điều khoản hợp đồng",
          ),
          p(
            "Contract payoff less premium and relevant costs for profit",
            "Khoản nhận theo hợp đồng trừ phí quyền và chi phí để ra lãi lỗ",
          ),
        ],
      },
    ],
  },
  "vn-derivative-margin": {
    ...target(derivativeHedgingId, "vietnam-index-hedge"),
    kind: "plots",
    title: p(
      "A gain on stocks may not fund an early futures loss",
      "Lãi cổ phiếu có thể chưa tài trợ được lỗ phái sinh",
    ),
    caption: p(
      "Illustrative four-contract short, with a multiplier of 100,000 VND. After a 15-point rise, VND 6 million of variation exceeds free cash by VND 1 million.",
      "Ví dụ bán bốn hợp đồng, hệ số nhân 100.000 đồng. Khi giá tăng 15 điểm, lỗ biến động 6 triệu đồng vượt tiền tự do 1 triệu đồng.",
    ),
    panels: [
      panel(
        [
          p("Futures price increase (points)", "Mức tăng giá tương lai (điểm)"),
          p("Cash needed (million VND)", "Tiền cần (triệu đồng)"),
        ],
        {
          lines: [
            {
              points: [
                [0, 0],
                [15, 6],
                [20, 8],
              ],
              tone: 0,
            },
            {
              points: [
                [0, 5],
                [20, 5],
              ],
              tone: 1,
              dashed: true,
            },
          ],
          points: [{ at: [15, 6], tone: 0 }],
        },
        {
          xDomain: [0, 20],
          yDomain: [0, 8],
          legend: [
            p("Variation payment", "Khoản phải nộp"),
            p("Free cash", "Tiền tự do"),
          ],
        },
      ),
    ],
  },
  "vn-derivative-carry": {
    ...target(derivativeForwardId, "vnd-forward-replication"),
    kind: "flow",
    title: p("Replicate delivery of one USD", "Tái tạo việc nhận một USD"),
    caption: p(
      "This is one sequence of actual financing steps under the frictionless model.",
      "Đây là chuỗi thao tác tài trợ trong mô hình không có ma sát.",
    ),
    steps: [
      node(
        p("Today: borrow VND", "Hôm nay: vay VND"),
        p(
          "Borrow enough to buy the USD present value.",
          "Vay đủ VND để mua số USD theo giá trị hiện tại.",
        ),
      ),
      node(
        p("Today: buy and invest USD", "Hôm nay: mua và gửi USD"),
        p(
          "Convert at spot and invest at the USD rate.",
          "Đổi theo tỷ giá giao ngay rồi gửi theo lãi suất USD.",
        ),
      ),
      node(
        p("Maturity: receive USD, repay VND", "Đáo hạn: nhận USD, trả VND"),
        p(
          "Repay the funding to obtain the same dated USD delivery as the long forward.",
          "Trả khoản vay để nhận USD đúng ngày như vị thế mua kỳ hạn.",
        ),
      ),
    ],
  },
  "vn-derivative-payoff": {
    ...target(derivativeOptionsId, "premium-and-payoff-chart"),
    kind: "plots",
    title: p(
      "European call: payoff versus profit",
      "Quyền chọn mua châu Âu: khoản nhận và lãi lỗ",
    ),
    caption: p(
      "Illustrative strike 100, premium 6. The payoff bends at 100, while profit reaches zero at 106. Financing and fees are ignored.",
      "Giá thực hiện minh họa 100, phí quyền 6. Đường khoản nhận gãy tại 100, còn lãi lỗ bằng 0 tại 106. Bỏ qua tài trợ và phí giao dịch.",
    ),
    panels: [
      panel(
        [
          p("Underlying price at expiry", "Giá tài sản cơ sở khi đáo hạn"),
          p("Amount per unit", "Số tiền mỗi đơn vị"),
        ],
        {
          lines: [
            {
              points: [
                [85, 0],
                [100, 0],
                [120, 20],
              ],
              tone: 0,
            },
            {
              points: [
                [85, -6],
                [100, -6],
                [106, 0],
                [120, 14],
              ],
              tone: 1,
            },
          ],
          points: [{ at: [106, 0], tone: 1 }],
        },
        {
          xDomain: [85, 120],
          yDomain: [-7, 21],
          legend: [p("Payoff", "Khoản nhận"), p("Profit", "Lãi lỗ")],
        },
      ),
    ],
  },
  "vn-derivative-tree": {
    ...target(derivativeBinomialId, "replication-nodes"),
    kind: "branches",
    title: p(
      "Check a replicating portfolio in both states",
      "Kiểm tra danh mục tái tạo ở cả hai trạng thái",
    ),
    caption: p(
      "Strike 100 and a zero interest rate. Both branches are possible future states, not consecutive prices.",
      "Giá thực hiện 100, lãi suất 0. Hai nhánh là hai trạng thái tương lai có thể xảy ra, không phải hai giá nối tiếp.",
    ),
    source: node(
      value("S = 100"),
      p("Hold 0.5 share and borrow 40.", "Mua 0,5 cổ phiếu và vay 40."),
    ),
    branches: [
      node(
        p("Up: S = 120", "Tăng: S = 120"),
        p(
          "Call pays 20; replication returns 0.5 × 120 − 40 = 20.",
          "Quyền mua nhận 20; danh mục tái tạo cho 0,5 × 120 − 40 = 20.",
        ),
      ),
      node(
        p("Down: S = 80", "Giảm: S = 80"),
        p(
          "Call pays 0; replication returns 0.5 × 80 − 40 = 0.",
          "Quyền mua nhận 0; danh mục tái tạo cho 0,5 × 80 − 40 = 0.",
        ),
      ),
    ],
  },
  "vn-derivative-greeks": {
    ...target(derivativeBsmId, "greek-sensitivity-reading"),
    kind: "plots",
    title: p(
      "Delta alone versus the delta–gamma approximation",
      "Chỉ dùng delta và xấp xỉ delta–gamma",
    ),
    caption: p(
      "Both curves approximate a change from the same node. Neither curve is a full model reprice.",
      "Hai đường cùng xấp xỉ mức thay đổi từ một điểm ban đầu. Không đường nào thay cho định giá lại đầy đủ.",
    ),
    panels: [
      panel(
        [
          p("Spot price change", "Thay đổi giá cơ sở"),
          p("Estimated option change", "Thay đổi giá quyền ước tính"),
        ],
        {
          lines: [
            {
              points: [
                [-8, -4.4],
                [8, 4.4],
              ],
              tone: 0,
              dashed: true,
            },
            {
              points: Array.from({ length: 33 }, (_, i) => {
                const x = (i - 16) / 2;
                return [x, 0.55 * x + 0.0125 * x * x] as const;
              }),
              tone: 1,
            },
          ],
        },
        {
          xDomain: [-8, 8],
          yDomain: [-5, 6],
          legend: [p("Delta", "Delta"), p("Delta + gamma", "Delta + gamma")],
        },
      ),
    ],
  },
  "vn-derivative-swap": {
    ...target(derivativeSwapsId, "read-vnd-interest-swap-legs"),
    kind: "matrix",
    title: p(
      "Cash paid under one VND swap period",
      "Dòng tiền trong một kỳ hoán đổi lãi suất VND",
    ),
    caption: p(
      "Illustrative VND 10 billion notional and 0.25 accrual factor. The two legs are parallel payments on the same date.",
      "Giá trị danh nghĩa giả định 10 tỷ đồng, tỷ phần năm 0,25. Hai nhánh là hai khoản trả song song cùng ngày.",
    ),
    corner: p("Leg", "Nhánh"),
    columns: [
      p("Rate", "Lãi suất"),
      p(
        "From the pay-fixed party’s perspective",
        "Theo góc nhìn bên trả cố định",
      ),
    ],
    rows: [
      {
        label: p("Fixed", "Cố định"),
        cells: [value("5%"), p("−125 million VND", "−125 triệu đồng")],
      },
      {
        label: p("Floating", "Thả nổi"),
        cells: [value("6%"), p("+150 million VND", "+150 triệu đồng")],
      },
      {
        label: p("Net", "Ròng"),
        cells: [
          p("One payment date", "Một ngày trả"),
          p("+25 million VND", "+25 triệu đồng"),
        ],
        tone: "result",
      },
    ],
  },
  "vn-derivative-collateral": {
    ...target(derivativeControlsId, "stress-collateral-deadlines"),
    kind: "flow",
    title: p(
      "Put each cash event at its deadline",
      "Xếp dòng tiền đúng mốc thời gian",
    ),
    caption: p(
      "The late receipt cannot be assigned to the earlier deadline.",
      "Không ghi khoản đến muộn vào mốc phải trả trước đó.",
    ),
    steps: [
      node(
        value("09:00"),
        p("Free cash: VND 8 million.", "Tiền tự do: 8 triệu đồng."),
      ),
      node(
        value("10:00"),
        p(
          "VND 12 million due. Gap without a line: VND 4 million.",
          "Phải nộp 12 triệu đồng. Thiếu 4 triệu nếu chưa có hạn mức.",
        ),
      ),
      node(
        value("14:00"),
        p(
          "VND 6 million arrives, four hours after the call.",
          "Nhận 6 triệu đồng sau hạn nộp bốn giờ.",
        ),
      ),
    ],
  },
} satisfies Record<string, ReadingFigure>;
