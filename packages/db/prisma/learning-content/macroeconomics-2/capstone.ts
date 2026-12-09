import { policyMemoSessionId } from "../../../../../apps/web/sites/learn/lib/projectRules";
import { macroTwoPractice } from "./model";

const data = macroTwoPractice + "/policy-memo-data.csv";

export const macroTwoCapstone = {
  id: policyMemoSessionId,
  title: "Policy memo: respond to a slowdown with higher inflation",
  titleVi:
    "Bản ghi nhớ chính sách: ứng phó khi tăng trưởng chậm và lạm phát cao",
  type: "PROJECT" as const,
  estimatedMinutes: 100,
  content: `## Your assignment

You are briefing a policy committee in a fictional economy at the end of Q3. Output has partially recovered, fuel shipments are close to normal, and lenders remain cautious. The committee must decide what to do next quarter. Write a 700–1,000 word memo in English or Vietnamese and prepare a separate PDF appendix with the chart and calculations. Use the [four-quarter dataset](${data}). It contains synthetic evidence, not actual country data.

## Build the evidence

1. For Q1–Q3, calculate the output gap as a percentage of potential, quarter-on-quarter CPI inflation (not annualized), and the primary and overall budget balances. Plot inflation and the output gap against the quarter, using axes or panels that keep their units clear. Use the same budget units for all four entries.
2. Compare new orders and fuel shipments. Use π = e + 0.5x + s on the quarterly basis given in the dataset and compute the implied residual s in Q2 and Q3. Compare a predominantly demand-driven slowdown with a combination of weaker demand and a temporary input shock. The residual is not direct evidence of imported inflation. Include at least one observation that would make you reject your preferred diagnosis.
3. Explain how smaller reserve balances and equity might constrain different bank decisions. Q3 bank reserves and bank equity are balance-sheet stocks; credit growth is a rate. Do not infer solvency or the causal direction between lending and orders from these indicators alone. Say whether you'd request evidence on eligible collateral, credit losses, or new loan applications and why.
4. Compare a temporary household transfer with a direct government purchase on the same initial budget cost. Your Q3 baseline must distinguish existing benefits from a new decision. State who receives the transfer and whether the spending would occur before the downturn fades. Separately compare two Q4 debt scenarios from Q3 debt of 60% of GDP: effective nominal interest 5% in both, nominal GDP growth of 2% or 7%, primary surplus of 1% of Q4 GDP and no other debt flows.

## Recommend and test a policy

Choose a next-quarter action and a reason to change course. Consider one alternative you reject. Stress-test your conclusion by either raising expected inflation in Q3 by 0.5 point or revising potential output in Q3 to 198. Show which calculation changes and whether it changes the policy decision. If you recommend action in the credit market, state whether it addresses liquidity, capital, or neither. Include a concise limitation paragraph.

## How it will be assessed

- 2 points: correct and reproducible calculations, units and chart.
- 2 points: two competing explanations and diagnostic evidence.
- 2 points: bank balance-sheet reasoning and fiscal accounting.
- 2 points: a justified recommendation and a rejected alternative.
- 2 points: a sensitivity check, a decision trigger, and limitations.

Submit both PDFs through the project form. Credit depends on reasoning and traceable figures, not a predetermined policy preference.`,
  contentVi: `## Nhiệm vụ

Bạn chuẩn bị tài liệu cho hội đồng chính sách của một nền kinh tế giả định vào cuối quý 3. Sản lượng phục hồi một phần, nguồn nhiên liệu gần trở lại bình thường, còn bên cho vay vẫn thận trọng. Hội đồng cần quyết định nên làm gì trong quý tới. Viết bản ghi nhớ 700–1.000 từ bằng tiếng Việt hoặc tiếng Anh, kèm một tệp PDF riêng có đồ thị và cách tính. Dùng [bộ dữ liệu bốn quý](${data}); đây là số liệu giả định, không phải dữ liệu của một quốc gia thật.

## Lập bảng bằng chứng

1. Tính cho quý 1–3: chênh lệch sản lượng theo phần trăm tiềm năng, lạm phát CPI so với quý liền trước (không quy đổi theo năm), cán cân sơ cấp và cán cân tổng thể. Vẽ lạm phát và chênh lệch sản lượng theo quý; dùng trục hoặc khung riêng để thấy rõ đơn vị. Dùng cùng đơn vị ngân sách cho cả bốn dòng thu chi.
2. Đối chiếu đơn hàng mới và lượng nhiên liệu vận chuyển. Dùng π = e + 0,5x + s theo cách đo theo quý của tệp, rồi tính phần dư s ở quý 2 và 3. So một đợt suy yếu chủ yếu do cầu với trường hợp cầu yếu đi đồng thời với cú sốc đầu vào tạm thời. Phần dư không phải bằng chứng trực tiếp về lạm phát nhập khẩu. Nêu ít nhất một quan sát có thể khiến bạn bác bỏ cách giải thích mình nghiêng về.
3. Giải thích dự trữ và vốn chủ thấp hơn có thể ràng buộc các quyết định khác nhau của ngân hàng thế nào. Dự trữ và vốn chủ là số dư; tăng trưởng tín dụng là một tỷ lệ. Chỉ dựa vào các chỉ số này chưa thể suy ra khả năng trả nợ của ngân hàng hoặc tín dụng và đơn hàng tác động theo chiều nào. Nêu vì sao cần xin thêm dữ liệu về tài sản đủ điều kiện thế chấp, lỗ tín dụng hay hồ sơ vay mới.
4. So trợ cấp tạm thời cho hộ với chính phủ trực tiếp mua hàng hóa, dịch vụ ở cùng chi phí ngân sách ban đầu. Phân biệt trợ cấp theo quy định hiện hành trong quý 3 với biện pháp mới. Nêu đối tượng nhận và chi tiêu có kịp diễn ra trước lúc suy thoái qua đi không. Xét riêng hai kịch bản nợ quý 4, bắt đầu từ 60% GDP: lãi suất danh nghĩa thực trả đều 5%, GDP danh nghĩa tăng 2% hoặc 7%, thặng dư sơ cấp bằng 1% GDP quý 4 và không có dòng khác làm đổi nợ.

## Đề xuất và thử độ nhạy

Chọn hành động cho quý tới, nêu bằng chứng sẽ khiến bạn đổi hướng và một phương án bạn không chọn. Thử tăng kỳ vọng lạm phát quý 3 thêm 0,5 điểm phần trăm hoặc sửa sản lượng tiềm năng quý 3 xuống 198. Chỉ rõ phép tính nào đổi và việc đó có làm đổi quyết định không. Nếu đề xuất can thiệp tín dụng, nói rõ biện pháp giải quyết thanh khoản, vốn chủ, hay không trực tiếp giải quyết vấn đề nào trong hai. Viết ngắn một đoạn về giới hạn.

## Tiêu chí chấm

- 2 điểm: tính đúng, đối chiếu được số liệu, ghi rõ đơn vị và có đồ thị.
- 2 điểm: hai cách giải thích cạnh tranh và bằng chứng để phân biệt.
- 2 điểm: lập luận từ bảng cân đối ngân hàng và hạch toán tài khóa.
- 2 điểm: đề xuất có lý do và cân nhắc phương án bị loại.
- 2 điểm: kiểm tra độ nhạy, điều kiện đổi quyết định và giới hạn.

Nộp cả hai tệp PDF qua biểu mẫu của bài dự án. Chấm theo lập luận và khả năng đối chiếu số liệu, không chấm theo việc chọn sẵn một chính sách.`,
};
