import {
  macroMatchingQuestions,
  type MacroReasoningAssessment,
  type ReasoningPair,
} from "./spending-fiscal-bank";

export const openingEvidence = {
  "macroeconomics-1-overview": [
    [
      [
        "A report revises estimated potential for a past quarter, but its actual GDP series is unchanged.",
        "Bản tin sửa GDP tiềm năng ước tính của một quý đã qua, còn chuỗi GDP thực tế không đổi.",
      ],
      [
        "Recompute the output gap; the revision does not show a change in measured growth.",
        "Tính lại khoảng cách sản lượng; bản điều chỉnh không cho thấy tăng trưởng đo được thay đổi.",
      ],
    ],
    [
      [
        "Actual GDP rose from one quarter to the next, but potential GDP grew faster from the same starting level.",
        "GDP thực tế quý sau cao hơn quý trước, nhưng GDP tiềm năng tăng nhanh hơn từ cùng mức xuất phát.",
      ],
      [
        "Actual growth is positive while the economy moves below the estimated sustainable level.",
        "Tăng trưởng thực tế dương, nhưng sản lượng xuống dưới mức ước tính có thể duy trì.",
      ],
    ],
    [
      [
        "Firms cut production and prices after a broad fall in new orders; input costs stay fixed in the short-run comparison.",
        "Doanh nghiệp giảm sản lượng và giá sau khi đơn hàng mới giảm trên diện rộng. Chi phí đầu vào giữ nguyên trong phép so sánh ngắn hạn.",
      ],
      [
        "A fall in aggregate demand at unchanged short-run supply fits the evidence.",
        "Tổng cầu giảm trong khi tổng cung ngắn hạn giữ nguyên là cách giải thích phù hợp.",
      ],
    ],
    [
      [
        "Prices rise as production drops after a surge in imported energy costs; other spending influences are fixed in the model.",
        "Giá tăng và sản lượng giảm sau khi chi phí năng lượng nhập khẩu tăng mạnh. Các yếu tố khác ảnh hưởng đến chi tiêu giữ nguyên trong mô hình.",
      ],
      [
        "A leftward short-run aggregate supply shift fits the evidence.",
        "Đường tổng cung ngắn hạn dịch trái là cách giải thích phù hợp.",
      ],
    ],
    [
      [
        "Over a comparison of equilibria, prices are higher and real output is unchanged. Analysts find evidence of stronger spending and more expensive inputs.",
        "Khi so hai điểm cân bằng, mức giá cao hơn nhưng sản lượng thực không đổi. Số liệu cho thấy chi tiêu mạnh hơn và đầu vào đắt hơn.",
      ],
      [
        "The shifts can reinforce on prices while offsetting on output; the two indices do not determine the sizes of the shocks.",
        "Hai dịch chuyển có thể cùng đẩy giá lên nhưng triệt tiêu tác động lên sản lượng. Chỉ từ hai chỉ số không thể suy ra độ lớn của các cú sốc.",
      ],
    ],
    [
      [
        "The graph compares two model price levels, but no dates or adjustment path are supplied.",
        "Đồ thị so sánh hai mức giá trong mô hình, nhưng không cho biết ngày đo hay quá trình điều chỉnh.",
      ],
      [
        "Use the graph to rank price levels, not to infer a change in a measured inflation rate.",
        "Dùng đồ thị để so mức giá, không để suy ra tỷ lệ lạm phát đo được thay đổi thế nào.",
      ],
    ],
    [
      [
        "A government report gives purchases during a fiscal year and outstanding debt at year-end.",
        "Báo cáo công bố số tiền chính phủ chi mua trong năm tài khóa và dư nợ tại thời điểm cuối năm.",
      ],
      [
        "Purchases are measured over an interval; debt is measured at a point in time.",
        "Chi mua được đo trong một khoảng thời gian; dư nợ được đo tại một thời điểm.",
      ],
    ],
    [
      [
        "The price level rises with demand, but technology and normal labor and capital use are unchanged.",
        "Mức giá tăng theo tổng cầu, nhưng công nghệ và mức sử dụng lao động, vốn bình thường không đổi.",
      ],
      [
        "The demand increase is not evidence that sustainable capacity has risen.",
        "Tổng cầu tăng không chứng minh năng lực sản xuất có thể duy trì đã tăng.",
      ],
    ],
  ],
  "macroeconomics-1-measurement": [
    [
      [
        "A new bakery buys flour from a domestic mill and uses all of it to produce bread sold to households this period.",
        "Một tiệm bánh mua bột từ cơ sở xay trong nước và dùng hết để làm bánh bán cho các hộ trong kỳ.",
      ],
      [
        "Count final bread or the sum of both firms' value added, not flour plus final bread.",
        "Tính giá trị bánh cuối cùng hoặc tổng giá trị gia tăng của hai doanh nghiệp, không cộng cả bột và toàn bộ giá bánh.",
      ],
    ],
    [
      [
        "A firm imports a machine with no domestic services included. The machine is correctly recorded both as investment and as an import.",
        "Doanh nghiệp nhập một máy không kèm dịch vụ trong nước. Giá trị máy đã được ghi đúng vào cả đầu tư lẫn nhập khẩu.",
      ],
      [
        "Both expenditure entries rise, but they cancel in domestic GDP.",
        "Cả hai khoản mục chi tiêu đều tăng, nhưng triệt tiêu nhau khi tính GDP trong nước.",
      ],
    ],
    [
      [
        "Residents receive more net primary income from abroad while domestic output and consumption of fixed capital stay unchanged.",
        "Đơn vị cư trú nhận thêm thu nhập sơ cấp ròng từ nước ngoài, còn sản lượng trong nước và hao mòn tài sản cố định không đổi.",
      ],
      [
        "GNI rises without a change in GDP or net domestic product.",
        "GNI tăng, còn GDP và sản phẩm trong nước ròng không đổi.",
      ],
    ],
    [
      [
        "Domestic output and cross-border primary income are unchanged, but more fixed capital is consumed during the year.",
        "Sản lượng trong nước và thu nhập sơ cấp với nước ngoài không đổi, nhưng hao mòn tài sản cố định trong năm tăng.",
      ],
      [
        "Net domestic product falls while the gross domestic measure is unchanged.",
        "Sản phẩm trong nước ròng giảm trong khi chỉ tiêu tổng sản phẩm trong nước không đổi.",
      ],
    ],
    [
      [
        "Some unemployed people stop looking and leave the labor force; no one is hired or dismissed.",
        "Một số người thất nghiệp ngừng tìm việc và rời lực lượng lao động; không có tuyển dụng hay sa thải.",
      ],
      [
        "Unemployment and participation can both fall while the number employed stays fixed.",
        "Cả tỷ lệ thất nghiệp lẫn tỷ lệ tham gia có thể giảm dù số người có việc không đổi.",
      ],
    ],
    [
      [
        "A basket's imported coffee becomes more expensive. Prices of all domestically produced final output remain unchanged.",
        "Cà phê nhập khẩu trong giỏ tiêu dùng tăng giá. Giá tất cả sản phẩm cuối cùng làm ra trong nước không đổi.",
      ],
      [
        "The imported product can raise CPI directly but cannot directly raise the GDP deflator.",
        "Cà phê nhập khẩu có thể trực tiếp làm CPI tăng, nhưng không trực tiếp làm chỉ số giảm phát GDP tăng.",
      ],
    ],
    [
      [
        "Two households face the same price changes. One spends more of its base budget on the item with the biggest price increase.",
        "Hai hộ gặp cùng mức tăng giá từng mặt hàng. Một hộ dành tỷ trọng chi tiêu kỳ gốc lớn hơn cho mặt hàng tăng giá mạnh nhất.",
      ],
      [
        "Their fixed-basket inflation rates can differ because the spending weights differ.",
        "Tỷ lệ tăng giá giỏ cố định của hai hộ có thể khác vì tỷ trọng chi tiêu không giống nhau.",
      ],
    ],
    [
      [
        "A price index rises from 120 to 126 with no change in its reference base.",
        "Chỉ số giá tăng từ 120 lên 126, không đổi kỳ gốc.",
      ],
      [
        "The index gains six points, but period inflation is 5% because the previous index is the denominator.",
        "Chỉ số tăng sáu điểm, nhưng lạm phát trong kỳ là 5% vì mẫu số là chỉ số kỳ trước.",
      ],
    ],
  ],
} as const satisfies Record<string, readonly ReasoningPair[]>;

export type OpeningPool = keyof typeof openingEvidence;
export function openingQuestions(
  sessionId: string,
  pool: OpeningPool,
  scope: MacroReasoningAssessment,
) {
  return macroMatchingQuestions(
    sessionId,
    pool,
    scope,
    "opening-reasoning-v1",
    openingEvidence[pool],
    [
      "Match each independent situation to the conclusion it supports. Check the comparison period, denominator, and scope.",
      "Ghép từng tình huống độc lập với kết luận phù hợp. Kiểm tra kỳ so sánh, mẫu số và phạm vi của chỉ tiêu.",
    ],
  );
}
