import {
  independentPractice,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";
import type { Text } from "../uel/types";

type Exercise = { example?: Text; practice: ReadingPractice };

export const macroShortReadingPractice: Readonly<Record<string, Exercise>> = {
  "overview-indicators": {
    example: [
      "In one quarter, 95 of 100 people in the labor force are employed. In the next quarter, 98 of 105 are employed. Employment rises by three, but unemployment also rises, from five to seven. The unemployment rate moves from 5% to about 6.67%. Real GDP could rise as employment rises; adding this production fact does not tell us why more people entered the labor force.",
      "Trong quý đầu, 95 trong số 100 người thuộc lực lượng lao động có việc. Quý sau, 98 trong số 105 người có việc. Số người có việc tăng 3, nhưng số người thất nghiệp cũng tăng từ 5 lên 7. Tỷ lệ thất nghiệp tăng từ 5% lên khoảng 6,67%. GDP thực có thể tăng cùng với số người có việc. Chỉ riêng việc sản lượng tăng không cho biết vì sao có thêm người tham gia lực lượng lao động.",
    ],
    practice: [
      [
        "For a different economy, real GDP rises from 200 to 206 in constant-price units. Its price index rises from 120 to 126. Employment moves from 90 of 100 in the labor force to 91 of 100. Report real GDP growth, inflation and the change in the unemployment rate. Does any of that establish what caused the others to change?",
        "Ở một nền kinh tế khác, GDP thực tăng từ 200 lên 206 theo giá so sánh. Chỉ số giá tăng từ 120 lên 126. Số người có việc tăng từ 90 lên 91, còn lực lượng lao động vẫn là 100. Hãy tính tốc độ tăng GDP thực, tỷ lệ lạm phát và mức thay đổi của tỷ lệ thất nghiệp. Có thể dùng các số này để kết luận chỉ tiêu nào làm chỉ tiêu khác thay đổi không?",
      ],
      [
        "Real GDP grows 3%: (206 − 200)/200. Inflation is 5%: (126 − 120)/120. The unemployment rate falls from 10% to 9%, a drop of one percentage point. These calculations describe three changes over the same period. They do not establish a causal direction.",
        "GDP thực tăng 3%: (206 − 200)/200. Lạm phát là 5%: (126 − 120)/120. Tỷ lệ thất nghiệp giảm từ 10% xuống 9%, tức giảm 1 điểm phần trăm. Ba phép tính mô tả ba thay đổi trong cùng kỳ, không chỉ ra thay đổi nào gây ra thay đổi nào.",
      ],
    ],
  },
  "expenditure-thrift": {
    example: [
      "With C = 30 + 0.75Y and planned investment I = 20, the equilibrium equation is Y = 50 + 0.75Y, so Y = 200 and C = 180. Suppose households cut baseline consumption from 30 to 20. At the old income they would save 30 rather than 20. But then planned spending is below output. At the new equilibrium, Y = 160 and C = 140; saving is again 20.",
      "Cho hàm tiêu dùng C = 30 + 0,75Y và đầu tư dự kiến I = 20. Phương trình cân bằng là Y = 50 + 0,75Y, nên Y = 200 và C = 180. Giả sử các hộ giảm tiêu dùng cơ sở từ 30 xuống 20. Nếu giữ thu nhập cũ, họ sẽ tiết kiệm 30 thay vì 20. Nhưng lúc đó chi tiêu dự kiến thấp hơn sản lượng. Tại điểm cân bằng mới, Y = 160 và C = 140; tiết kiệm lại bằng 20.",
    ],
    practice: [
      [
        "Return to the initial equilibrium. Households again cut baseline consumption by 10, but now firms increase planned investment from 20 to 30. What happens to equilibrium income and saving? Which assumption from the first comparison has changed?",
        "Quay lại điểm cân bằng ban đầu. Các hộ vẫn giảm tiêu dùng cơ sở 10 đơn vị, nhưng lần này doanh nghiệp tăng đầu tư dự kiến từ 20 lên 30. Thu nhập và tiết kiệm cân bằng thay đổi ra sao? Giả định nào ở ví dụ trước đã thay đổi?",
      ],
      [
        "Now Y = 20 + 0.75Y + 30, so Y stays 200. Consumption is 170 and saving rises to 30. Investment is no longer fixed at 20; its increase exactly offsets the drop in baseline consumption at the original income.",
        "Lúc này Y = 20 + 0,75Y + 30, nên Y vẫn bằng 200. Tiêu dùng bằng 170 và tiết kiệm tăng lên 30. Đầu tư không còn cố định ở 20; phần tăng vừa đủ bù cho mức giảm tiêu dùng cơ sở tại thu nhập ban đầu.",
      ],
    ],
  },
  "fiscal-instruments": {
    practice: [
      [
        "Use the fixed-price model from the reading and measure all amounts in billions of VND. Compare a domestic purchase of 25 with a transfer of 25. Recipients spend 60% of extra disposable income initially, and all that initial spending is on domestic goods. State the first-round increase in planned domestic expenditure for each instrument. Why is neither answer a full estimate of the change in real output?",
        "Dùng mô hình giá cố định trong bài; mọi khoản tính bằng tỷ đồng. So sánh khoản chi mua hàng trong nước trị giá 25 với khoản chuyển giao 25. Ở vòng đầu, người nhận chi 60% thu nhập khả dụng tăng thêm và toàn bộ khoản chi đó dùng mua hàng trong nước. Với mỗi công cụ, chi tiêu dự kiến vào hàng trong nước tăng bao nhiêu ở vòng đầu? Vì sao cả hai số chưa phải mức thay đổi cuối cùng của sản lượng thực?",
      ],
      [
        "The purchase adds 25 directly. The transfer adds 0.60 × 25 = 15 through recipients' first-round purchases; it does not count as 25 of government purchases plus 15 of consumption. Subsequent rounds depend on how the extra income is spent. Outside the fixed-price model, capacity and prices also matter.",
        "Khoản chi mua làm chi tiêu tăng trực tiếp 25. Chuyển giao chỉ làm tiêu dùng vòng đầu tăng 0,60 × 25 = 15; không được cộng thêm 25 như thể chính phủ vừa mua hàng. Các vòng sau còn tùy người có thêm thu nhập sẽ chi bao nhiêu. Ngoài mô hình giá cố định, năng lực sản xuất và giá cả cũng ảnh hưởng đến kết quả.",
      ],
    ],
  },
  "islm-crowding": {
    practice: [
      [
        "Return to the original equilibrium and consider a smaller fiscal change, so the new IS is Y = 340 − 20i. Compare equilibrium output when LM remains i = 0.05Y − 8 and when the rate stays fixed at 4%. Sketch the new IS against the upward-sloping LM and the horizontal fixed-rate line. On the vertical axis, enter i in percentage points: write 4 for 4%.",
        "Quay lại cân bằng ban đầu và xét một biện pháp tài khóa nhỏ hơn, làm đường IS mới thành Y = 340 − 20i. So sản lượng cân bằng khi LM vẫn là i = 0,05Y − 8 và khi lãi suất giữ ở 4%. Vẽ đường IS mới với đường LM dốc lên và đường lãi suất cố định nằm ngang. Trên trục dọc dùng đơn vị điểm phần trăm: ghi 4 cho mức 4%.",
      ],
      [
        "With the upward-sloping LM, substitute into IS to get Y = 340 − Y + 160. Thus Y = 250 and i = 4.5%. At a fixed 4%, Y = 260. On the same IS curve, the higher-rate intersection lies above and left of the fixed-rate intersection. The output increase is 10 instead of 20 under fixed real balances; the gap compares the two rules, not two historical periods.",
        "Với LM dốc lên, thế vào IS được Y = 340 − Y + 160. Suy ra Y = 250 và i = 4,5%. Nếu giữ 4% thì Y = 260. Trên cùng đường IS, giao điểm có lãi suất cao hơn nằm phía trên và bên trái giao điểm ứng với lãi suất cố định. Khi giữ cung tiền thực, sản lượng tăng 10 thay vì 20; chênh lệch này so hai quy tắc, không phải hai thời kỳ trong thực tế.",
      ],
    ],
  },
};

export function addMacroReadingPractice(
  body: string,
  exercise: Exercise,
  lang: 0 | 1,
) {
  const example = exercise.example
    ? readingSection(
        ["Compare using numbers", "Đối chiếu bằng số liệu"],
        exercise.example[lang],
        lang,
      )
    : null;
  return [body, example, independentPractice(exercise.practice, lang)]
    .filter(Boolean)
    .join("\n\n");
}
