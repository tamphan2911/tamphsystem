import { bilingual, note } from "../economics-sessions";
import type { LocalText } from "../microeconomics/types";
import type { MacroChapterKey } from "./calculations";

const p = (en: string, vi: string): LocalText => [en, vi];

export const macroTextbook = {
  author: "David Shapiro, Daniel MacDonald, Steven A. Greenlaw",
  title: "Principles of Macroeconomics 3e",
  edition: p("Third edition, 2022", "Ấn bản thứ ba, 2022"),
  url: "https://www.loc.gov/resource/gdcebookspublic.2021387735/",
};

type Brief = {
  title: LocalText;
  topics: LocalText;
  inputs: LocalText;
  work: LocalText;
  vary: LocalText;
  answer: LocalText;
  check: LocalText;
  choices: readonly [LocalText, LocalText, LocalText];
};

export const policyBriefs = {
  overview: {
    title: p(
      "Diagnose the quarter before choosing a policy",
      "Đọc số liệu của quý trước khi chọn chính sách",
    ),
    topics: p(
      "Economic goals; potential output; demand and supply shifts; diagnostic evidence.",
      "Mục tiêu kinh tế; sản lượng tiềm năng; dịch chuyển tổng cầu, tổng cung; dữ liệu để kiểm tra nhận định.",
    ),
    inputs: p(
      "In a synthetic economy, real GDP falls from 500 to 490 trillion VND per quarter while the price index rises from 100 to 104. Sustainable output is initially estimated at 500 trillion. Port records show delivery delays and higher energy input costs; the records do not rule out changes in spending.",
      "Trong nền kinh tế giả định, GDP thực giảm từ 500 xuống 490 nghìn tỷ đồng mỗi quý, còn chỉ số giá tăng từ 100 lên 104. Sản lượng tiềm năng ban đầu ước tính là 500 nghìn tỷ. Hồ sơ cảng ghi nhận giao hàng chậm và đầu vào năng lượng đắt hơn, nhưng không cho biết chi tiêu có thay đổi hay không.",
    ),
    work: p(
      "Real GDP growth is (490 − 500)/500 = −2%. The initial output gap is also −2%, but it compares current GDP with estimated potential, not last quarter's GDP. Prices rise as output falls; in the single-shock AD–AS model that fits an adverse short-run supply shock. It is not a proof that demand was unchanged.",
      "GDP thực giảm (490 − 500)/500 = −2%. Khoảng cách sản lượng ban đầu cũng là −2%, nhưng ở đây so GDP thực của quý này với sản lượng tiềm năng, không so với quý trước. Giá tăng trong khi sản lượng giảm. Nếu chỉ xét một cú sốc trong mô hình AD–AS, dấu hiệu này phù hợp với tổng cung ngắn hạn giảm. Chưa thể kết luận tổng cầu không đổi.",
    ),
    vary: p(
      "Potential output is revised down to 485 without changing observed GDP. What changes?",
      "Ước tính sản lượng tiềm năng được sửa xuống 485, còn GDP thực giữ nguyên. Chỉ tiêu nào thay đổi?",
    ),
    answer: p(
      "The gap becomes (490 − 485)/485 ≈ +1.03%; growth remains −2%. Check hours and capacity utilization before treating the revised gap as certain.",
      "Khoảng cách sản lượng đổi thành (490 − 485)/485 ≈ +1,03%; tốc độ tăng vẫn là −2%. Trước khi tin chắc vào ước tính mới, đối chiếu số giờ làm và mức sử dụng công suất.",
    ),
    check: p(
      "In a separate quarter, real GDP and the price level both fall. If only one curve moved, which change fits?",
      "Trong một quý khác, GDP thực và mức giá cùng giảm. Nếu chỉ một đường dịch chuyển, thay đổi nào phù hợp?",
    ),
    choices: [
      p("Aggregate demand shifted left.", "Tổng cầu dịch sang trái."),
      p(
        "Short-run aggregate supply shifted left.",
        "Tổng cung ngắn hạn dịch sang trái.",
      ),
      p("Aggregate demand shifted right.", "Tổng cầu dịch sang phải."),
    ],
  },
  measurement: {
    title: p(
      "Separate price, production, and employment changes",
      "Tách biến động giá, sản lượng và việc làm",
    ),
    topics: p(
      "Nominal and real GDP; a fixed basket; unemployment and labor force participation.",
      "GDP danh nghĩa và GDP thực; giỏ hàng cố định; thất nghiệp và tỷ lệ tham gia lực lượng lao động.",
    ),
    inputs: p(
      "A classroom economy produces food boxes and delivery trips. In Year 0 it produces 100 boxes at 20 and 50 trips at 40; in Year 1 it produces 110 boxes at 22 and 55 trips at 44. Prices are thousand VND per unit. Separately, a labor survey counts 72 employed, 8 actively looking and available, and 20 outside the labor force.",
      "Nền kinh tế giả định chỉ có hai sản phẩm cuối cùng: hộp đồ ăn và dịch vụ giao hàng. Năm gốc có 100 hộp giá 20 và 50 chuyến giá 40; năm sau có 110 hộp giá 22 và 55 chuyến giá 44. Giá tính bằng nghìn đồng mỗi hộp hoặc chuyến. Một khảo sát riêng ghi 72 người có việc, 8 người đang tìm và sẵn sàng làm, 20 người ngoài lực lượng lao động.",
    ),
    work: p(
      "Year 0 nominal GDP is 100×20 + 50×40 = 4,000 thousand VND. Year 1 nominal GDP is 110×22 + 55×44 = 4,840; valuing Year 1 quantities at Year 0 prices gives real GDP of 4,400. Nominal GDP grows 21%, real GDP 10%, and the deflator is 4,840/4,400×100 = 110. The labor force is 80 and unemployment is 8/80 = 10%, not 8/100.",
      "GDP danh nghĩa năm gốc là 100×20 + 50×40 = 4.000 nghìn đồng. GDP danh nghĩa năm sau là 110×22 + 55×44 = 4.840; dùng giá năm gốc cho sản lượng năm sau được GDP thực 4.400. GDP danh nghĩa tăng 21%, GDP thực tăng 10%, còn chỉ số điều chỉnh GDP bằng 4.840/4.400×100 = 110. Lực lượng lao động có 80 người; tỷ lệ thất nghiệp là 8/80 = 10%, không phải 8/100.",
    ),
    vary: p(
      "Two of the eight job seekers stop searching, and nobody is hired. Recompute unemployment and participation.",
      "Hai trong tám người thất nghiệp ngừng tìm việc, không ai được tuyển. Tính lại tỷ lệ thất nghiệp và tỷ lệ tham gia.",
    ),
    answer: p(
      "Unemployment falls to 6/78 ≈ 7.69% and participation falls from 80% to 78%. The number employed is still 72, so the lower unemployment rate does not show job creation.",
      "Tỷ lệ thất nghiệp còn 6/78 ≈ 7,69% và tỷ lệ tham gia giảm từ 80% xuống 78%. Số có việc vẫn là 72; tỷ lệ thất nghiệp giảm không có nghĩa đã có thêm việc làm.",
    ),
    check: p(
      "Using the production figures above, how much does real GDP grow at Year 0 prices?",
      "Dùng giá năm gốc và số liệu sản lượng trên, GDP thực tăng bao nhiêu?",
    ),
    choices: [
      p("10%", "10%"),
      p("21%", "21%"),
      p("0%, because some prices went up", "0%, vì có mặt hàng tăng giá"),
    ],
  },
  expenditure: {
    title: p(
      "Use unsold stock to find the direction of adjustment",
      "Nhìn hàng tồn để biết doanh nghiệp sẽ điều chỉnh thế nào",
    ),
    topics: p(
      "Planned spending; inventories; equilibrium output; the spending multiplier and its assumptions.",
      "Chi tiêu dự kiến; tồn kho; sản lượng cân bằng; số nhân chi tiêu và các giả định.",
    ),
    inputs: p(
      "For a short-run closed economy with fixed prices and spare capacity, planned spending E = 120 + 0.60Y. E and real output Y are in trillion VND per quarter. Firms began the quarter producing Y = 330.",
      "Trong nền kinh tế đóng ngắn hạn, giá cố định và còn công suất nhàn rỗi, chi tiêu dự kiến E = 120 + 0,60Y. E và sản lượng thực Y đều tính bằng nghìn tỷ đồng mỗi quý. Đầu quý, doanh nghiệp sản xuất ở mức Y = 330.",
    ),
    work: p(
      "At Y = 330, E = 120 + 198 = 318. Inventories rise unexpectedly by 12, so firms have reason to cut output. Set Y = E: 0.40Y = 120, giving Y = 300. These are planned purchases; the accounting identity for actual spending includes the unexpected inventory change.",
      "Khi Y = 330, E = 120 + 198 = 318. Tồn kho tăng ngoài dự kiến 12 nghìn tỷ đồng, nên doanh nghiệp có lý do giảm sản lượng. Đặt Y = E: 0,40Y = 120, được Y = 300. E là chi tiêu dự kiến; trong hạch toán, chi tiêu thực tế còn tính cả tồn kho phát sinh ngoài dự kiến.",
    ),
    vary: p(
      "Independent spending increases by 12. Compare the new equilibrium with 300.",
      "Phần chi tiêu không phụ thuộc thu nhập tăng thêm 12. So sản lượng cân bằng mới với 300.",
    ),
    answer: p(
      "The multiplier is 1/(1 − 0.60) = 2.5. The equilibrium rises by 30 to 330. That is a conditional model result, not a forecast when prices, interest rates or imports respond.",
      "Số nhân là 1/(1 − 0,60) = 2,5. Sản lượng cân bằng tăng 30 lên 330. Đây là kết quả theo giả định của mô hình, không phải dự báo khi giá, lãi suất hay nhập khẩu cũng thay đổi.",
    ),
    check: p(
      "At Y = 280 and E = 120 + 0.60Y, what happens to inventories relative to plan?",
      "Nếu Y = 280 và E = 120 + 0,60Y, tồn kho thay đổi thế nào so với dự kiến?",
    ),
    choices: [
      p(
        "They fall unexpectedly by 8 trillion VND.",
        "Giảm ngoài dự kiến 8 nghìn tỷ đồng.",
      ),
      p(
        "They rise unexpectedly by 8 trillion VND.",
        "Tăng ngoài dự kiến 8 nghìn tỷ đồng.",
      ),
      p(
        "They do not change; planned spending is 280.",
        "Không đổi vì chi tiêu dự kiến là 280.",
      ),
    ],
  },
  fiscal: {
    title: p(
      "Size a fiscal measure without ignoring imports",
      "Tính quy mô tài khóa có xét phần chi cho nhập khẩu",
    ),
    topics: p(
      "Government purchases, taxes and transfers; leakages; automatic stabilizers; policy timing.",
      "Chi mua của chính phủ, thuế và chuyển giao; thuế, tiết kiệm và nhập khẩu; cơ chế tự ổn định; độ trễ chính sách.",
    ),
    inputs: p(
      "A fixed-price open-economy exercise uses E = A + [c(1 − t) − m]Y. The marginal propensity to consume c is 0.75, proportional tax rate t is 0.20, and marginal propensity to import m is 0.10. Current real output is 460, estimated potential is 500 (trillion VND per quarter).",
      "Trong bài về nền kinh tế mở với giá cố định, E = A + [c(1 − t) − m]Y. Xu hướng tiêu dùng cận biên c là 0,75, thuế suất theo thu nhập t là 0,20, xu hướng nhập khẩu cận biên m là 0,10. Sản lượng thực hiện tại là 460, tiềm năng ước tính 500 (nghìn tỷ đồng mỗi quý).",
    ),
    work: p(
      "The slope of planned spending is 0.75×0.80 − 0.10 = 0.50. The government-purchases multiplier in this static model is 1/(1 − 0.50) = 2. A 40 output gap therefore corresponds to 20 of extra purchases. That calculation does not say that a transfer of 20 has the same first-round effect.",
      "Độ dốc của chi tiêu dự kiến là 0,75×0,80 − 0,10 = 0,50. Trong mô hình tĩnh này, số nhân của chi mua chính phủ là 1/(1 − 0,50) = 2. Để tăng sản lượng 40, mô hình cần tăng chi mua 20. Trợ cấp tiền mặt 20 chưa chắc tạo ra cùng mức chi tiêu ở vòng đầu.",
    ),
    vary: p(
      "If m rises to 0.20 and the other parameters stay fixed, what size purchase would the same calculation imply?",
      "Nếu m tăng lên 0,20 và các tham số khác giữ nguyên, phép tính trên cho mức tăng chi mua bao nhiêu?",
    ),
    answer: p(
      "The new slope is 0.40, multiplier 1/0.60 ≈ 1.67, and purchases needed are 40×0.60 = 24. Confirm local capacity and implementation time before converting that scenario into a recommendation.",
      "Độ dốc còn 0,40, số nhân là 1/0,60 ≈ 1,67, nên chi mua cần tăng 40×0,60 = 24. Phải kiểm tra công suất trong nước và thời gian triển khai trước khi biến kết quả này thành đề xuất.",
    ),
    check: p(
      "Tax receipts fall automatically during the slowdown although the tax schedule did not change. What happened?",
      "Thu thuế giảm trong lúc kinh tế chậm lại, dù biểu thuế không đổi. Đây là trường hợp nào?",
    ),
    choices: [
      p(
        "An automatic stabilizer, not a new vote to cut tax rates.",
        "Cơ chế tự ổn định, không phải quyết định giảm thuế suất mới.",
      ),
      p(
        "Discretionary tax reform by definition.",
        "Chắc chắn là cải cách thuế có chủ đích.",
      ),
      p(
        "An increase in the proportional tax rate.",
        "Thuế suất theo thu nhập đã tăng.",
      ),
    ],
  },
  money: {
    title: p(
      "Follow a bank loan from approval to payment",
      "Theo dõi khoản vay từ lúc giải ngân đến lúc thanh toán",
    ),
    topics: p(
      "Deposits, reserves and bank equity; loan creation; interbank settlement; policy transmission.",
      "Tiền gửi, dự trữ và vốn chủ sở hữu; tạo tiền khi cho vay; thanh toán liên ngân hàng; truyền dẫn chính sách tiền tệ.",
    ),
    inputs: p(
      "Bank A initially has reserves 30 and outstanding loans 70; deposits are 85 and equity 15 (all in billion VND). It grants a new loan of 20 by crediting the borrower's account. The borrower then pays a supplier at Bank B using the full 20. Ignore fees and loan-loss provisions.",
      "Ban đầu, ngân hàng A có dự trữ 30, dư nợ cho vay 70, tiền gửi khách hàng 85 và vốn chủ sở hữu 15 (đều tính bằng tỷ đồng). Ngân hàng cho vay thêm 20 bằng cách ghi có tài khoản người vay. Người vay dùng cả 20 để trả nhà cung cấp có tài khoản ở ngân hàng B. Bỏ qua phí và dự phòng.",
    ),
    work: p(
      "At origination, A's loans rise to 90 and its deposits to 105; its reserves and equity are unchanged. When the borrower pays, A's deposit liability falls by 20 and A transfers 20 of reserves to B. B gains 20 of reserves and creates a matching supplier deposit. System deposits are still 20 higher after settlement.",
      "Khi giải ngân, dư nợ của A tăng lên 90 và tiền gửi khách hàng tăng lên 105; dự trữ và vốn chủ sở hữu chưa đổi. Khi người vay trả tiền, tiền gửi tại A giảm 20 và A chuyển 20 dự trữ cho B. B có thêm 20 dự trữ và ghi có 20 cho nhà cung cấp. Sau thanh toán, tiền gửi của toàn hệ thống vẫn tăng 20.",
    ),
    vary: p(
      "Suppose A has only 10 of usable reserves just before payment. Does the accounting entry automatically settle?",
      "Giả sử ngay trước khi thanh toán, A chỉ còn 10 dự trữ có thể sử dụng. Bút toán cho vay có tự bảo đảm thanh toán được không?",
    ),
    answer: p(
      "No. A needs another 10 of settlement liquidity or must obtain funding under the applicable payment arrangement. Credit risk, capital, liquidity and funding costs constrain lending; a textbook multiple is not a mechanical rule.",
      "Không. A còn thiếu 10 để thanh toán và phải tìm nguồn vốn theo cơ chế thanh toán áp dụng. Rủi ro tín dụng, vốn, thanh khoản và chi phí huy động đều giới hạn khả năng cho vay; số nhân trong bài tập không phải quy luật máy móc.",
    ),
    check: p(
      "After the 20 transfer in the original scenario, what are Bank A's reserves and the change in system deposits?",
      "Sau khi chuyển 20 theo tình huống ban đầu, dự trữ của A còn bao nhiêu và tiền gửi toàn hệ thống thay đổi thế nào?",
    ),
    choices: [
      p(
        "A reserves 10; system deposits rise 20 billion VND.",
        "A còn dự trữ 10; tiền gửi toàn hệ thống tăng 20 tỷ đồng.",
      ),
      p(
        "A reserves 30; system deposits do not change.",
        "A còn dự trữ 30; tiền gửi toàn hệ thống không đổi.",
      ),
      p(
        "A reserves 50; system deposits rise 40.",
        "A có dự trữ 50; tiền gửi toàn hệ thống tăng 40.",
      ),
    ],
  },
  islm: {
    title: p(
      "Solve the same fiscal change under two monetary rules",
      "So cùng một cú hích tài khóa dưới hai cách điều hành tiền tệ",
    ),
    topics: p(
      "Goods-market IS; fixed-real-balances LM; the joint equilibrium; holding the policy rate instead.",
      "Đường IS của thị trường hàng hóa; đường LM khi cung tiền thực cố định; cân bằng đồng thời; trường hợp giữ lãi suất điều hành.",
    ),
    inputs: p(
      "At fixed prices use IS: Y = 320 − 20i and LM: i = 0.05Y − 8. Y is real output in trillion VND per quarter and i is measured in percentage points (write 4 for 4%). The LM equation assumes a fixed supply of real balances. Government purchases shift IS to Y = 360 − 20i.",
      "Khi giá cố định, dùng IS: Y = 320 − 20i và LM: i = 0,05Y − 8. Y là sản lượng thực, tính bằng nghìn tỷ đồng mỗi quý; i đo theo điểm phần trăm (4 nghĩa là lãi suất 4%). Phương trình LM giả định cung tiền thực cố định. Chi mua chính phủ tăng làm IS chuyển thành Y = 360 − 20i.",
    ),
    work: p(
      "Initially Y = 320 − 20(0.05Y − 8) = 480 − Y, so Y = 240 and i = 4%. With the fiscal shift and the same LM, 2Y = 520 so Y = 260 and i = 5%. Output rises by 20, not by the horizontal IS shift of 40; the higher rate dampens interest-sensitive expenditure.",
      "Ban đầu Y = 320 − 20(0,05Y − 8) = 480 − Y, nên Y = 240 và i = 4%. Khi IS dịch mà LM giữ nguyên, 2Y = 520, được Y = 260 và i = 5%. Sản lượng tăng 20, không phải 40 như độ dịch ngang của IS. Lãi suất cao hơn kìm bớt những khoản chi nhạy với lãi suất.",
    ),
    vary: p(
      "Instead the central bank accommodates the demand for real balances to keep i = 4%. Recompute output and identify what no longer stays fixed.",
      "Giả sử ngân hàng trung ương đáp ứng cầu tiền thực để giữ i = 4%. Tính lại sản lượng và nêu điều gì không còn cố định.",
    ),
    answer: p(
      "At the new IS, Y = 360 − 20×4 = 280. Here the policy rate is fixed and real balances adjust; do not impose the old upward-sloping LM at the same time. Neither closure is a promise about actual future output.",
      "Theo đường IS mới, Y = 360 − 20×4 = 280. Ở đây giữ lãi suất điều hành và cho số dư tiền thực điều chỉnh; không đồng thời áp dụng đường LM dốc lên cũ. Cả hai cách đều không phải dự báo chắc chắn về sản lượng tương lai.",
    ),
    check: p(
      "If policy holds the rate at 4% after the shift to Y = 360 − 20i, what output does IS imply?",
      "Sau khi IS chuyển thành Y = 360 − 20i, nếu giữ lãi suất 4%, đường IS cho sản lượng bao nhiêu?",
    ),
    choices: [
      p("280 trillion VND per quarter.", "280 nghìn tỷ đồng mỗi quý."),
      p("260 trillion VND per quarter.", "260 nghìn tỷ đồng mỗi quý."),
      p("240 trillion VND per quarter.", "240 nghìn tỷ đồng mỗi quý."),
    ],
  },
  inflation: {
    title: p(
      "Explain inflation falling while prices keep rising",
      "Giải thích vì sao lạm phát giảm mà giá vẫn tăng",
    ),
    topics: p(
      "Inflation and the price level; real wages; unemployment; expected inflation and supply shocks.",
      "Lạm phát và mức giá; tiền lương thực; thất nghiệp; kỳ vọng lạm phát và cú sốc cung.",
    ),
    inputs: p(
      "The consumer price index is 100 in Year 0, 110 in Year 1 and 115.5 in Year 2. A worker earns 12 million VND a month in Year 1 and 12.36 million in Year 2. A separate model illustrates inflation as expected inflation minus 0.5 times the unemployment gap plus a supply-shock term, all in percentage points.",
      "Chỉ số giá tiêu dùng là 100 ở năm gốc, 110 ở năm 1 và 115,5 ở năm 2. Lương tháng của một người là 12 triệu đồng ở năm 1 và 12,36 triệu ở năm 2. Mô hình minh họa riêng tính lạm phát bằng lạm phát kỳ vọng trừ 0,5 lần chênh lệch thất nghiệp, rồi cộng phần do cú sốc cung. Các số hạng đo bằng điểm phần trăm.",
    ),
    work: p(
      "Inflation is 10% in Year 1 and (115.5 − 110)/110 = 5% in Year 2. It falls by 5 percentage points, but goods on average still cost more. The worker's nominal pay rises 3%; real pay changes by 1.03/1.05 − 1 ≈ −1.90%. Subtracting 5% from 3% gives the useful approximation −2%, not the exact answer.",
      "Lạm phát năm 1 là 10%; năm 2 là (115,5 − 110)/110 = 5%. Lạm phát giảm 5 điểm phần trăm, nhưng mặt bằng giá vẫn tăng. Lương danh nghĩa tăng 3%; lương thực thay đổi 1,03/1,05 − 1 ≈ −1,90%. Lấy 3% trừ 5% ra −2% là cách tính gần đúng, không phải kết quả chính xác.",
    ),
    vary: p(
      "Expected inflation is 4%, unemployment is 2 points above its reference rate, and a supply disruption adds 2 points. What inflation does this model imply?",
      "Kỳ vọng lạm phát là 4%, tỷ lệ thất nghiệp cao hơn mức tham chiếu 2 điểm và gián đoạn nguồn cung làm tăng thêm 2 điểm. Mô hình cho lạm phát bao nhiêu?",
    ),
    answer: p(
      "Inflation is 4 − 0.5×2 + 2 = 5%. With no supply disruption it would be 3%. One observation cannot identify the reference unemployment rate, expectations and the shock separately.",
      "Lạm phát là 4 − 0,5×2 + 2 = 5%. Nếu không có gián đoạn nguồn cung thì là 3%. Một quan sát không đủ để ước tính riêng tỷ lệ thất nghiệp tham chiếu, kỳ vọng và cú sốc.",
    ),
    check: p(
      "The price index next rises from 115.5 to 117.81. What happened?",
      "Sau đó chỉ số giá tăng từ 115,5 lên 117,81. Điều gì xảy ra?",
    ),
    choices: [
      p(
        "Inflation slowed to 2%, but the price level still rose.",
        "Lạm phát chậm còn 2%, nhưng mức giá vẫn tăng.",
      ),
      p(
        "Prices fell by 2%; the economy had deflation.",
        "Giá giảm 2%; nền kinh tế giảm phát.",
      ),
      p(
        "Inflation was 17.81% over the last year.",
        "Lạm phát năm cuối là 17,81%.",
      ),
    ],
  },
  open: {
    title: p(
      "Read the exchange-rate quote before interpreting a shock",
      "Đọc đúng cách yết tỷ giá trước khi phân tích tác động",
    ),
    topics: p(
      "Comparative advantage; currency quotes; the external balance; exchange-rate regimes and foreign-currency debt.",
      "Lợi thế so sánh; cách yết tỷ giá; cán cân đối ngoại; chế độ tỷ giá và nợ ngoại tệ.",
    ),
    inputs: p(
      "The exchange rate moves from 24,000 to 25,000 VND per USD. An importer owes USD 20,000 with no hedge; an exporter is due USD 30,000 with no foreign-currency costs in this simple comparison. A national-account scenario has saving 180 and investment 205 billion VND, with net foreign income and transfers assumed zero.",
      "Tỷ giá đổi từ 24.000 lên 25.000 đồng mỗi USD. Một doanh nghiệp nhập khẩu nợ 20.000 USD, không phòng ngừa tỷ giá. Một doanh nghiệp xuất khẩu sẽ thu 30.000 USD và trong ví dụ này không có chi phí bằng ngoại tệ. Ở bài hạch toán riêng, tiết kiệm quốc gia là 180 và đầu tư là 205 tỷ đồng; giả sử thu nhập ròng và chuyển giao ròng từ nước ngoài bằng 0.",
    ),
    work: p(
      "One USD now costs 1,000 VND more; VND depreciated against USD. The importer's bill rises from 480 to 500 million VND. The exporter receives an extra 30 million VND at the unchanged USD invoice. With the stated accounting assumptions, NX = S − I = −25 billion VND, a deficit; this identity does not identify what caused it.",
      "Mua một USD nay tốn thêm 1.000 đồng: VND mất giá so với USD. Khoản phải trả của nhà nhập khẩu tăng từ 480 lên 500 triệu đồng. Nhà xuất khẩu thu thêm 30 triệu đồng khi số USD trên hóa đơn chưa đổi. Theo giả định hạch toán trên, xuất khẩu ròng NX = S − I = −25 tỷ đồng, tức thâm hụt thương mại; đẳng thức không cho biết vì sao thâm hụt.",
    ),
    vary: p(
      "What if the exporter also owes USD 40,000 for imported inputs at the same settlement date?",
      "Nếu nhà xuất khẩu cũng phải trả 40.000 USD tiền đầu vào nhập khẩu đúng ngày nhận tiền, tác động thế nào?",
    ),
    answer: p(
      "Net currency exposure is USD −10,000, so depreciation now worsens the net amount by 10 million VND. An exporter label alone does not establish who gains. National export and import quantities can change on a different timetable.",
      "Dòng tiền ngoại tệ ròng là −10.000 USD, nên VND mất giá làm dòng tiền ròng giảm 10 triệu đồng. Chỉ biết doanh nghiệp có xuất khẩu chưa đủ để nói họ được lợi. Lượng hàng xuất, nhập của cả nước có thể phản ứng theo một nhịp khác.",
    ),
    check: p(
      "With saving 180 and investment 205 billion VND under the stated assumptions, what are net exports?",
      "Tiết kiệm 180 và đầu tư 205 tỷ đồng theo giả định trên. Xuất khẩu ròng là bao nhiêu?",
    ),
    choices: [
      p("−25 billion VND.", "−25 tỷ đồng."),
      p("+25 billion VND.", "+25 tỷ đồng."),
      p("385 billion VND.", "385 tỷ đồng."),
    ],
  },
} satisfies Record<MacroChapterKey, Brief>;

export function macroIntroduction(key: MacroChapterKey) {
  const row = policyBriefs[key];
  const body = bilingual((lang) =>
    [
      "## " + p("Topics covered", "Nội dung chính")[lang],
      row.topics[lang],
      "## " + p("The case", "Tình huống của chương")[lang],
      row.inputs[lang],
      "## " +
        p("What you will be able to do", "Học xong, bạn có thể làm gì?")[lang],
      row.title[lang] +
        ". " +
        p(
          "Show the steps and explain when the result would change.",
          "Trình bày cách làm và giải thích điều kiện nào làm kết quả thay đổi.",
        )[lang],
    ].join("\n\n"),
  );
  return {
    title: "Section map: " + row.title[0],
    titleVi: "Mở đầu: " + row.title[1],
    content: body[0],
    contentVi: body[1],
    type: "LESSON_INTRODUCTION" as const,
    estimatedMinutes: 6,
  };
}

export function macroBrief(key: MacroChapterKey) {
  const row = policyBriefs[key];
  return note(
    "quarterly-policy-case-v1",
    row.title,
    bilingual((lang) =>
      [
        "## " + p("What we know", "Dữ kiện")[lang],
        row.inputs[lang],
        "## " + p("Work through the evidence", "Phân tích từng bước")[lang],
        row.work[lang],
        "## " + p("Change one assumption", "Thay đổi một giả định")[lang],
        row.vary[lang],
        "::reading-answer",
        row.answer[lang],
        "::end-reading-answer",
      ].join("\n\n"),
    ),
    bilingual((lang) => row.inputs[lang] + "\n\n" + row.check[lang]),
    row.choices,
    { workshop: true, minutes: 18 },
  );
}

export const macroSynthesis = note(
  "regional-policy-synthesis-v1",
  p(
    "Write a stabilization brief for two possible shocks",
    "Viết bản đề xuất ổn định kinh tế cho hai kịch bản",
  ),
  [
    "## Read the evidence\n\nIn a synthetic economy, real GDP is 480 trillion VND this quarter and estimated potential is 500. The CPI rises from 120 to 123 over the quarter. Fuel shipments were delayed, but firms also report fewer new orders. A survey finds 92 employed and 8 unemployed in the labor force. No policy decision or causal finding has been made.\n\n## Compare two explanations\n\nCalculate the output gap, quarterly inflation and unemployment. Then draw either (A) a supply contraction or (B) a fall in demand together with a supply contraction. For each, state how extra public purchases might affect output and prices, and list a piece of evidence that could distinguish A from B. In a separate fixed-price experiment E = 240 + 0.5Y, with opening equilibrium 480, so use the multiplier only as a benchmark. An importer also has an unhedged USD 10,000 bill; the exchange-rate quote moves from 24,000 to 25,000 VND per USD. Explain the additional local-currency cost before suggesting that currency depreciation helps every firm.\n\n## Check the brief\n\nThe gap is −4%, quarterly inflation is +2.5% (not annualized), and unemployment is 8%. At fixed prices an extra 10 trillion VND of public purchases closes the 20-trillion gap in the benchmark. With a supply constraint, extra spending can put more pressure on prices instead; fewer orders alone do not identify the contribution of demand. Check delivery capacity and broad spending. The import bill is 10 million VND higher at the new quote. Separate the derived figures, conditional predictions and the actual recommendation.",
    "## Đọc dữ kiện\n\nTrong nền kinh tế giả định, GDP thực quý này là 480 nghìn tỷ đồng, sản lượng tiềm năng ước tính 500 nghìn tỷ. CPI tăng từ 120 lên 123 trong quý. Nhiên liệu giao chậm nhưng doanh nghiệp cũng báo số đơn hàng mới giảm. Khảo sát lực lượng lao động ghi 92 người có việc và 8 người thất nghiệp. Chưa có quyết định chính sách hay kết luận về nguyên nhân.\n\n## So hai cách giải thích\n\nTính khoảng cách sản lượng, lạm phát theo quý và tỷ lệ thất nghiệp. Sau đó vẽ (A) tổng cung giảm hoặc (B) tổng cầu giảm cùng lúc với tổng cung giảm. Trong mỗi trường hợp, nêu tăng chi mua công có thể ảnh hưởng sản lượng và giá ra sao, rồi chỉ ra dữ liệu giúp phân biệt A với B. Trong phép tính riêng với giá cố định, E = 240 + 0,5Y và sản lượng cân bằng ban đầu là 480; chỉ dùng số nhân làm mốc so sánh. Một doanh nghiệp nhập khẩu còn phải trả 10.000 USD, không phòng ngừa tỷ giá; tỷ giá tăng từ 24.000 lên 25.000 đồng/USD. Tính phần tiền VND trả thêm trước khi nói VND mất giá có lợi cho mọi doanh nghiệp.\n\n## Đối chiếu đề xuất\n\nKhoảng cách sản lượng là −4%, lạm phát trong quý là +2,5% (chưa quy ra năm), tỷ lệ thất nghiệp là 8%. Theo mốc giá cố định, tăng chi mua công 10 nghìn tỷ đồng bù khoảng thiếu hụt 20 nghìn tỷ. Nếu nguồn cung bị nghẽn, tăng chi có thể gây thêm sức ép lên giá. Đơn hàng giảm chưa cho biết cầu đóng góp bao nhiêu vào diễn biến. Cần kiểm tra khả năng giao hàng và số liệu chi tiêu rộng hơn. Hóa đơn nhập khẩu tăng 10 triệu đồng. Tách số liệu tính được, kết quả có điều kiện và đề xuất chính sách.",
  ],
  p(
    "In the fixed-price exercise E = 240 + 0.5Y, the gap is 20 trillion VND. Does the resulting purchase estimate predict the same output gain under a supply bottleneck?",
    "Trong bài giá cố định E = 240 + 0,5Y, sản lượng thiếu 20 nghìn tỷ. Mức chi mua tính được có bảo đảm sản lượng cũng tăng từng ấy khi nguồn cung bị nghẽn không?",
  ),
  [
    p(
      "No. The estimate holds prices and supply conditions fixed; under a bottleneck, some of the effect can show up in prices.",
      "Không. Phép tính giữ giá và điều kiện cung cố định; nếu nguồn cung bị nghẽn, một phần tác động có thể thể hiện qua giá.",
    ),
    p(
      "Yes. Government purchases raise real GDP by the same amount in every model.",
      "Có. Chi mua chính phủ làm GDP thực tăng cùng một mức trong mọi mô hình.",
    ),
    p(
      "Yes. An exchange-rate change rules out a supply bottleneck.",
      "Có. Tỷ giá thay đổi loại trừ khả năng nghẽn nguồn cung.",
    ),
  ],
  { workshop: true, minutes: 30 },
);
