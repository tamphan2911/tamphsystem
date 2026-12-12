import { node, p, type ReadingFigure } from "../lesson-figures/model";
import { readingSection } from "../reading-structure";

type Text = ReturnType<typeof p>;
const strategy = (concept: Text, ...steps: readonly [Text, Text][]) => ({
  concept,
  steps,
});
export const macroCaseDepth = {
  overview: strategy(
    p(
      "Treat a policy diagnosis as a claim about a mechanism, not as another name for the data. Actual GDP growth compares two observed periods; the output gap compares current output with estimated sustainable output. Inflation compares price levels, not capacity. A cost shock can explain falling output and rising prices if demand is unchanged, but a diagnosis still needs evidence on demand. Report the indicators and their caveats before choosing a policy.",
      "Chẩn đoán chính sách là nhận định về cơ chế, không phải cách gọi khác của số liệu. Tăng trưởng GDP thực so hai kỳ quan sát; khoảng cách sản lượng so sản lượng hiện tại với năng lực bền vững ước tính. Lạm phát so mức giá, không đo công suất. Cú sốc chi phí có thể giải thích sản lượng giảm và giá tăng nếu tổng cầu giữ nguyên, nhưng vẫn cần bằng chứng phía cầu. Hãy báo từng chỉ tiêu và giới hạn trước khi chọn chính sách.",
    ),
    [
      p("Measure", "Đo lường"),
      p(
        "Set the denominators for growth and the gap separately.",
        "Chọn riêng mẫu số của tăng trưởng và khoảng cách.",
      ),
    ],
    [
      p("Diagnose", "Chẩn đoán"),
      p(
        "Compare the signs and look for costs, demand and timing.",
        "So chiều biến động rồi kiểm tra chi phí, cầu và thời điểm.",
      ),
    ],
    [
      p("Check sensitivity", "Kiểm tra độ nhạy"),
      p(
        "Revise the diagnosis only if the new capacity estimate or evidence warrants it.",
        "Chỉ đổi chẩn đoán khi ước lượng năng lực hoặc bằng chứng mới có cơ sở.",
      ),
    ],
  ),
  measurement: strategy(
    p(
      "To isolate production growth, value both output baskets at the same prices. Use that comparison for real GDP, then divide nominal by real GDP to read the implicit deflator. The labor survey is a separate measurement: classify people before choosing its denominators. Even if GDP and employment describe the same economy, hours and productivity can move independently, so do not infer one indicator from the other.",
      "Muốn tách tăng trưởng sản lượng, định giá hai giỏ sản phẩm theo cùng bộ giá. Dùng phép so đó cho GDP thực rồi lấy GDP danh nghĩa chia GDP thực để đọc chỉ số giảm phát. Khảo sát lao động là phép đo riêng: phân nhóm người trước khi chọn mẫu số. Ngay cả khi GDP và việc làm cùng mô tả một nền kinh tế, giờ làm và năng suất vẫn có thể biến động riêng, nên không suy chỉ tiêu này từ chỉ tiêu kia.",
    ),
    [
      p("Value quantities", "Định giá sản lượng"),
      p(
        "Use current prices for nominal GDP and one common price base for real GDP.",
        "Dùng giá hiện hành tính GDP danh nghĩa và một hệ giá chung tính GDP thực.",
      ),
    ],
    [
      p("Separate the survey", "Tách khảo sát lao động"),
      p(
        "Unemployment uses the labor force; participation uses the eligible population.",
        "Thất nghiệp chia lực lượng lao động; tham gia chia dân số đủ điều kiện.",
      ),
    ],
  ),
  expenditure: strategy(
    p(
      "The aggregate expenditure model is a model of planned purchases at fixed prices. Recorded spending equals measured production because inventory change is counted as investment. To diagnose a firm response, compare planned expenditure with production and identify the unintended part of inventory change. The model equilibrium is where plans match output, not the algebraic identity that always holds in the accounts.",
      "Mô hình tổng chi tiêu xét khoản mua dự kiến khi giá cố định. Chi tiêu ghi sổ bằng sản lượng đo được vì thay đổi kho được tính vào đầu tư. Muốn chẩn đoán doanh nghiệp sẽ làm gì, so chi dự kiến với sản xuất và chỉ rõ phần tồn kho ngoài kế hoạch. Cân bằng mô hình là nơi dự định mua bằng sản lượng, không phải đồng nhất thức luôn đúng trong sổ sách.",
    ),
    [
      p("Compare at actual output", "So tại sản lượng đang làm"),
      p(
        "Calculate planned spending at the given Y.",
        "Tính chi tiêu dự kiến tại Y đã cho.",
      ),
    ],
    [
      p("Read the inventory sign", "Đọc dấu tồn kho"),
      p(
        "Subtract planned spending from output.",
        "Lấy sản lượng trừ chi dự kiến.",
      ),
    ],
    [
      p("Solve the equilibrium", "Giải cân bằng"),
      p(
        "Set planned spending equal to output under the same assumptions.",
        "Cho chi dự kiến bằng sản lượng dưới cùng giả định.",
      ),
    ],
  ),
  fiscal: strategy(
    p(
      "A fiscal target in the fixed-price model is conditional on capacity and on the marginal spending returning to domestic producers. Derive the slope from the after-tax share of income that households consume and the part spent on imports. A domestic purchase enters spending directly; a transfer would first change disposable income. Compare a common output gap under two import assumptions before drawing any policy conclusion.",
      "Mục tiêu tài khóa trong mô hình giá cố định phụ thuộc công suất và phần chi tăng quay lại nhà sản xuất trong nước. Suy độ dốc từ phần thu nhập sau thuế được tiêu dùng và phần dùng mua hàng nhập. Chi mua trong nước đi thẳng vào chi tiêu; chuyển giao trước hết đổi thu nhập khả dụng. Hãy so cùng khoảng hụt sản lượng dưới hai giả định nhập khẩu trước khi kết luận chính sách.",
    ),
    [
      p("Measure the target gap", "Đo khoảng hụt mục tiêu"),
      p(
        "Compare current output with the chosen capacity estimate.",
        "So sản lượng hiện tại với ước lượng công suất dùng làm mốc.",
      ),
    ],
    [
      p("Derive the slope", "Suy độ dốc"),
      p(
        "Use c(1 − t) − m on the given income bases.",
        "Dùng c(1 − t) − m theo cơ sở thu nhập đã cho.",
      ),
    ],
    [
      p("Reverse the multiplier", "Đảo công thức số nhân"),
      p(
        "Find the autonomous impulse and state why it is conditional.",
        "Tính mức tăng chi tự định và nêu vì sao kết quả có điều kiện.",
      ),
    ],
  ),
  money: strategy(
    p(
      "A loan, a deposit and a reserve balance belong to different parties and accounts. Origination expands a bank's balance sheet when a loan creates a deposit. Settlement shifts reserves between banks and switches the holder of a deposit without erasing the loan. Sufficient accounting entries do not guarantee intraday liquidity: a bank needs the settlement balances or a way to obtain them.",
      "Khoản vay, tiền gửi và dự trữ thuộc các bên và tài khoản khác nhau. Giải ngân mở rộng bảng cân đối khi khoản cho vay tạo tiền gửi. Quyết toán chuyển dự trữ giữa ngân hàng và đổi người nắm tiền gửi, không xóa khoản vay. Bút toán đầy đủ chưa bảo đảm thanh khoản trong ngày: ngân hàng cần số dư quyết toán hoặc cách huy động được số dư đó.",
    ),
    [
      p("Originate", "Giải ngân"),
      p(
        "Record new loan and deposit at the same bank.",
        "Ghi khoản cho vay mới và tiền gửi ở cùng ngân hàng.",
      ),
    ],
    [
      p("Send and receive", "Chuyển và nhận"),
      p(
        "Track which deposit changes and where reserves move.",
        "Theo dõi tiền gửi của ai đổi và dự trữ chuyển đi đâu.",
      ),
    ],
    [
      p("Check settlement capacity", "Kiểm tra khả năng quyết toán"),
      p(
        "Compare reserves available with the payment amount.",
        "So dự trữ dùng được với số tiền phải chuyển.",
      ),
    ],
  ),
  islm: strategy(
    p(
      "IS describes goods-market equilibrium at each rate. An upward LM under fixed real balances describes the monetary equilibrium. A constant-rate closure instead allows balances to adjust as needed. Hold price and the starting point fixed to compare the purchase change across closures. The rate-sensitive spending offset is relative to the constant-rate outcome, not a claim that output falls in the fixed-balances case.",
      "IS mô tả cân bằng hàng hóa tại từng lãi suất. LM dốc lên khi giữ cung tiền thực mô tả cân bằng tiền tệ. Cách giữ lãi suất lại cho số dư thực điều chỉnh theo nhu cầu. Giữ giá và mốc ban đầu như nhau để so tăng chi mua dưới hai cách. Phần chi nhạy lãi bị bù so với trường hợp giữ lãi, không có nghĩa sản lượng giảm trong trường hợp giữ tiền thực.",
    ),
    [
      p("Solve the baseline", "Giải mốc ban đầu"),
      p(
        "Find one pair satisfying IS and LM.",
        "Tìm một cặp thỏa đồng thời IS và LM.",
      ),
    ],
    [
      p("Change only IS", "Chỉ dịch IS"),
      p(
        "Use the original LM in the fixed-balance comparison.",
        "Dùng LM cũ khi giữ cung tiền thực.",
      ),
    ],
    [
      p("Replace the monetary rule", "Thay quy tắc tiền tệ"),
      p(
        "Hold the starting rate instead and compare the results.",
        "Giữ lãi suất ban đầu rồi đối chiếu kết quả.",
      ),
    ],
  ),
  inflation: strategy(
    p(
      "A price index is a level. Its growth rate measures inflation and must use the previous index as the denominator. Real income growth compares the nominal income growth factor with the price growth factor. In the Phillips comparison, the output of the equation is again an inflation rate: expected inflation, the unemployment gap term and the supply shock all use percentage-point units.",
      "Chỉ số giá là một mức. Lạm phát là tốc độ tăng của chỉ số và lấy chỉ số trước làm mẫu số. Tăng trưởng thu nhập thực so hệ số tăng danh nghĩa với hệ số tăng giá. Trong phép so Phillips, nghiệm vẫn là tỷ lệ lạm phát: kỳ vọng, phần do khoảng cách thất nghiệp và cú sốc cung đều tính theo điểm phần trăm.",
    ),
    [
      p("Read prices", "Đọc giá"),
      p(
        "Compute each rate from comparable consecutive index values.",
        "Tính từng tỷ lệ từ hai mức chỉ số liên tiếp có thể so sánh.",
      ),
    ],
    [
      p("Read purchasing power", "Đọc sức mua"),
      p(
        "Divide the two growth factors, then subtract one.",
        "Chia hai hệ số tăng rồi trừ một.",
      ),
    ],
    [
      p("Read the model shock", "Đọc cú sốc trong mô hình"),
      p(
        "Keep unemployment in gap units and show each term.",
        "Dùng đúng đơn vị chênh lệch thất nghiệp và trình bày từng thành phần.",
      ),
    ],
  ),
  open: strategy(
    p(
      "Start by writing units on the quote: VND per USD. A higher number means one dollar buys more VND and the VND depreciates. To compare a firm's immediate exposure, net foreign receipts against payments at a matching date. That contract comparison is separate from the national saving–investment identity, which reconciles external flows under stated coverage but cannot identify why those flows arose.",
      "Bắt đầu bằng cách ghi đơn vị tỷ giá: đồng trên mỗi USD. Số cao hơn nghĩa là một USD đổi được nhiều đồng hơn, tức đồng Việt Nam mất giá. Muốn so rủi ro tức thời của doanh nghiệp, lấy thu ngoại tệ trừ chi ngoại tệ tại cùng ngày. Phép so hợp đồng này khác với đồng nhất thức tiết kiệm–đầu tư quốc gia, vốn đối chiếu luồng đối ngoại theo phạm vi đã nêu nhưng không xác định nguyên nhân.",
    ),
    [
      p("Read the quote", "Đọc tỷ giá"),
      p(
        "Record which currency is paid for one unit of the other.",
        "Ghi đồng tiền nào dùng để mua một đơn vị đồng còn lại.",
      ),
    ],
    [
      p("Calculate net exposure", "Tính trạng thái ròng"),
      p(
        "Match the dates and cash flows before converting.",
        "Khớp ngày và các luồng thu chi trước khi quy đổi.",
      ),
    ],
    [
      p(
        "Reconcile national flows separately",
        "Đối chiếu riêng luồng quốc gia",
      ),
      p(
        "List the assumptions under which saving minus investment equals net exports.",
        "Nêu giả định để tiết kiệm trừ đầu tư bằng xuất khẩu ròng.",
      ),
    ],
  ),
};

export const macroCaseFigures: Record<string, ReadingFigure> =
  Object.fromEntries(
    Object.entries(macroCaseDepth).map(([key, plan]) => [
      `macro-case-depth-${key}`,
      {
        kind: "flow",
        inline: true,
        target: { id: `macroeconomics-1-${key}-quarterly-policy-case-v1` },
        title: p("Reasoning sequence", "Trình tự lập luận"),
        steps: plan.steps.map(([label, text]) => node(label, text)),
        caption: p(
          "Use the sequence to work through the original case below.",
          "Dùng trình tự này để xử lý tình huống bên dưới.",
        ),
      },
    ]),
  );

export function extendMacroCase(
  key: keyof typeof macroCaseDepth,
  body: string,
  lang: 0 | 1,
) {
  return [
    readingSection(
      p("Theory for this case", "Lý thuyết dùng trong tình huống"),
      macroCaseDepth[key].concept[lang],
      lang,
    ),
    `::reading-figure macro-case-depth-${key}`,
    body,
  ].join("\n\n");
}
