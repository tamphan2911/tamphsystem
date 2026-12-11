import {
  macroMatchingQuestions,
  type MacroReasoningAssessment,
  type ReasoningPair,
} from "./spending-fiscal-bank";

export const inflationOpenEvidence = {
  "macroeconomics-1-inflation": [
    [
      [
        "The monthly price index jumps from 100 to 104, then remains at 104 one month later.",
        "Chỉ số giá tháng tăng từ 100 lên 104, rồi tháng sau giữ ở mức 104.",
      ],
      [
        "Inflation in the second month is zero despite a price level above the original baseline.",
        "Lạm phát tháng thứ hai bằng không dù mức giá vẫn cao hơn mốc ban đầu.",
      ],
    ],
    [
      [
        "Food prices rise sharply. At first, wages and all nonfood prices are unchanged.",
        "Giá thực phẩm tăng mạnh. Ban đầu, lương và mọi giá ngoài thực phẩm đều không đổi.",
      ],
      [
        "The direct effect on the basket depends on the food weight; this evidence alone does not show economy-wide pass-through.",
        "Tác động trực tiếp lên chỉ số phụ thuộc vào tỷ trọng thực phẩm trong giỏ. Dữ kiện này chưa cho thấy giá tăng lan ra toàn nền kinh tế.",
      ],
    ],
    [
      [
        "A fixed nominal loan is repaid as promised, but the price level is higher than the lender expected.",
        "Khoản vay danh nghĩa cố định được trả đúng như cam kết, nhưng mức giá cao hơn người cho vay dự kiến.",
      ],
      [
        "The lender receives less purchasing power than expected even though the nominal payment is unchanged.",
        "Người cho vay nhận được sức mua thấp hơn dự kiến dù số tiền nhận không đổi.",
      ],
    ],
    [
      [
        "Hiring falls across unrelated industries as households and firms cut spending, with no evidence of a new skill mismatch.",
        "Tuyển dụng giảm ở nhiều ngành không liên quan khi hộ và doanh nghiệp cắt chi. Chưa có dấu hiệu chênh lệch kỹ năng mới.",
      ],
      [
        "The evidence supports a cyclical explanation for the rise in unemployment.",
        "Dữ kiện ủng hộ cách giải thích rằng thất nghiệp tăng theo chu kỳ.",
      ],
    ],
    [
      [
        "Vacancies stay plentiful in another region, but the same unemployed workers are unable to relocate for several years.",
        "Nhiều chỗ làm vẫn cần tuyển ở vùng khác, nhưng nhóm người thất nghiệp đó không thể chuyển nơi ở trong nhiều năm.",
      ],
      [
        "The persistent location mismatch supports a structural explanation.",
        "Việc làm và người tìm việc không khớp về địa điểm trong thời gian dài, phù hợp với nguyên nhân cơ cấu.",
      ],
    ],
    [
      [
        "An employee spends a short period actively applying between voluntary job changes in the same occupation.",
        "Một người chủ động nghỉ việc và tìm việc trong cùng nghề trong thời gian ngắn trước khi sang chỗ làm mới.",
      ],
      [
        "Normal search and matching can explain some unemployment even outside a downturn.",
        "Thời gian tìm việc và tìm vị trí phù hợp có thể tạo ra thất nghiệp ngay cả khi không suy thoái.",
      ],
    ],
    [
      [
        "With expectations and costs fixed in the short-run model, measured unemployment falls below its benchmark.",
        "Trong mô hình ngắn hạn, giữ kỳ vọng và chi phí không đổi. Tỷ lệ thất nghiệp giảm xuống dưới mức tham chiếu.",
      ],
      [
        "This is movement along the given Phillips curve toward higher modeled inflation.",
        "Điểm di chuyển dọc đường Phillips đang xét về phía lạm phát dự đoán cao hơn.",
      ],
    ],
    [
      [
        "The Phillips model predicts higher inflation at the same unemployment rate after an increase in expected inflation.",
        "Mô hình Phillips dự đoán lạm phát cao hơn tại cùng tỷ lệ thất nghiệp sau khi kỳ vọng lạm phát tăng.",
      ],
      [
        "The short-run curve shifted; that does not establish a permanent inflation–unemployment trade-off.",
        "Đường ngắn hạn dịch chuyển; điều đó không chứng minh có sự đánh đổi lâu dài giữa lạm phát và thất nghiệp.",
      ],
    ],
  ],
  "macroeconomics-1-open": [
    [
      [
        "One economy produces fewer units of either good per hour but gives up less of the other good to make one more unit of cloth.",
        "Một nền kinh tế sản xuất được ít hơn ở cả hai mặt hàng trong mỗi giờ, nhưng phải từ bỏ ít sản phẩm kia hơn để dệt thêm một đơn vị vải.",
      ],
      [
        "It has comparative advantage in cloth even without an absolute advantage.",
        "Nền kinh tế này có lợi thế so sánh về vải dù không có lợi thế tuyệt đối.",
      ],
    ],
    [
      [
        "Imports exceed exports, but net primary and secondary income together are larger than that trade shortfall.",
        "Nhập khẩu lớn hơn xuất khẩu, nhưng tổng thu nhập sơ cấp và thứ cấp ròng lớn hơn phần hụt thương mại này.",
      ],
      [
        "A trade deficit can coexist with a current-account surplus.",
        "Thâm hụt thương mại có thể đi cùng thặng dư vãng lai.",
      ],
    ],
    [
      [
        "The VND-per-USD quote rises while the USD amount due on an invoice stays fixed.",
        "Tỷ giá tính bằng VND mỗi USD tăng, còn số USD phải trả theo hóa đơn giữ nguyên.",
      ],
      [
        "The VND depreciates and the payer needs more VND for the same foreign-currency invoice.",
        "VND mất giá và bên trả cần nhiều VND hơn cho cùng hóa đơn ngoại tệ.",
      ],
    ],
    [
      [
        "The currency depreciates, import bills rise in domestic currency, and volumes in existing contracts are unchanged.",
        "Nội tệ mất giá, hóa đơn nhập khẩu quy ra nội tệ tăng, còn lượng hàng theo hợp đồng cũ không đổi.",
      ],
      [
        "There is no immediate guarantee of an improved trade balance because prices can adjust before quantities.",
        "Không thể khẳng định cán cân thương mại cải thiện ngay vì giá có thể đổi trước khi lượng hàng thay đổi.",
      ],
    ],
    [
      [
        "A resident employee receives wages from a nonresident employer. No cross-border asset is purchased in that wage transaction.",
        "Người lao động cư trú nhận lương từ bên sử dụng lao động không cư trú. Bản thân giao dịch trả lương không phải mua tài sản xuyên biên giới.",
      ],
      [
        "The wages enter primary income in the current account, not portfolio investment.",
        "Tiền lương thuộc thu nhập sơ cấp trong tài khoản vãng lai, không phải đầu tư danh mục.",
      ],
    ],
    [
      [
        "A current-account deficit is financed entirely by new nonresident purchases of domestic bonds, with no other transactions.",
        "Thâm hụt vãng lai được tài trợ hoàn toàn bằng việc người không cư trú mua trái phiếu trong nước; không có giao dịch nào khác.",
      ],
      [
        "The official financial balance is negative, the classroom net inflow is positive, and reserve loss is not needed.",
        "Số dư tài chính chính thức âm, vốn vào ròng theo quy ước lớp học dương, và không cần giảm dự trữ.",
      ],
    ],
    [
      [
        "The central bank sells foreign currency and takes in domestic currency to maintain its announced rate; no offsetting operation follows.",
        "Ngân hàng trung ương bán ngoại tệ và thu nội tệ về để giữ mức tỷ giá đã công bố, sau đó không có nghiệp vụ bù.",
      ],
      [
        "Foreign reserve assets fall and domestic liquidity is withdrawn.",
        "Tài sản dự trữ ngoại hối giảm và thanh khoản nội tệ bị rút bớt.",
      ],
    ],
    [
      [
        "A dollar borrower earns domestic currency, while another has dollar receipts matching the loan payments in amount and timing.",
        "Một bên vay USD nhưng thu nội tệ. Bên còn lại có nguồn thu USD khớp với số tiền và thời điểm trả nợ.",
      ],
      [
        "The domestic-currency earner is more directly exposed to a rise in the domestic-currency price of dollars.",
        "Bên thu nội tệ chịu tác động trực tiếp hơn khi cần nhiều nội tệ hơn để mua một USD.",
      ],
    ],
  ],
} as const satisfies Record<string, readonly ReasoningPair[]>;

export type InflationOpenPool = keyof typeof inflationOpenEvidence;
export function inflationOpenQuestions(
  sessionId: string,
  pool: InflationOpenPool,
  scope: MacroReasoningAssessment,
) {
  return macroMatchingQuestions(
    sessionId,
    pool,
    scope,
    "inflation-open-v1",
    inflationOpenEvidence[pool],
    [
      "Match each independent observation to what it supports. Distinguish the measured change from its possible explanation.",
      "Ghép từng quan sát độc lập với kết luận phù hợp. Phân biệt thay đổi đo được với nguyên nhân có thể giải thích thay đổi đó.",
    ],
  );
}
