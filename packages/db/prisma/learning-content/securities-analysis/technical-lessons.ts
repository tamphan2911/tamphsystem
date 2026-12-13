import { p } from "../textbook-path/model";
import { securityComparativesId } from "./textbook";
import { vietnamLesson } from "./vietnam-foundations";
import { vietnamSecuritiesSources as src } from "./vietnam-data";

type Text = ReturnType<typeof p>;
const lab = (key: string) =>
  p("::securities-market-lab " + key, "::securities-market-lab " + key);
const source = p(
  "[Technical indicators reference](" +
    src.technical +
    ") · [FPT historical trading data](" +
    src.prices +
    ")",
  "[Tài liệu tra cứu chỉ báo (tiếng Anh)](" +
    src.technical +
    ") · [Lịch sử giao dịch FPT](" +
    src.prices +
    ")",
);
function technical(
  key: string,
  title: Text,
  theory: Text[],
  chart: string,
  task: Text,
  reference: Text,
  check: Text,
  choices: readonly [Text, Text, Text],
  rationale: Text,
) {
  const hidden = (lang: 0 | 1) =>
    "::reading-answer\n\n" + reference[lang] + "\n\n::end-reading-answer";
  return vietnamLesson(
    securityComparativesId,
    key,
    "review",
    title,
    25,
    [...theory, lab(chart), task, p(hidden(0), hidden(1)), source],
    check,
    choices,
    rationale,
  );
}

export const securitiesTechnical = [
  technical(
    "technical-bars",
    p(
      "Read price, candles, volume and corporate actions",
      "Đọc giá, nến, khối lượng và sự kiện doanh nghiệp",
    ),
    [
      p(
        "## One candle represents one trading period\n\nOHLC means open, high, low and close. The candle body spans open to close; the shadows extend to the range extremes. A close-only line hides intraday extremes and whether the session closed above its open. Volume counts traded shares, not net buying: every matched trade has a buyer and seller. An opening gap compares this open with the previous close; a full gap additionally requires the two ranges not to overlap.",
        "## Một nến đại diện cho một kỳ giao dịch\n\nOHLC là giá mở cửa, cao nhất, thấp nhất và đóng cửa. Thân nến nối giá mở với giá đóng; bóng nến kéo tới hai đầu biên độ. Đường giá đóng cửa không cho thấy biên độ trong phiên hay phiên đó đóng cao hơn giá mở hay không. Khối lượng đếm số cổ phiếu khớp lệnh, không phải lượng mua ròng: mỗi giao dịch đều có bên mua và bên bán. Khoảng trống lúc mở cửa so giá mở hôm nay với giá đóng phiên trước; khoảng trống hoàn toàn còn đòi hỏi hai biên độ không chồng lên nhau.",
      ),
      p(
        "## Apply it to FPT (HOSE)\n\nOn 27 May 2025, open was 117.4, high 119.4, low 117.4 and close 119.0, in thousands of VND. The candle closes above its open, without a lower shadow. This alone says nothing about the next session. The chart uses unadjusted prices and matched volume (excluding negotiated trades). On 12 June the shares traded ex a VND 1,000 cash dividend; do not interpret that date's raw move as a trading signal in isolation. [HOSE notice](" +
          src.exDate +
          ").",
        "## Áp dụng cho FPT (HOSE)\n\nXem phiên 27/5/2025: mở 117,4; cao 119,4; thấp 117,4; đóng 119,0, đơn vị nghìn đồng. Nến đóng cao hơn mở và không có bóng dưới. Một nến không cho biết phiên sau sẽ ra sao. Đồ thị dùng giá chưa điều chỉnh và khối lượng khớp lệnh, không gồm giao dịch thỏa thuận. Ngày 12/6 là ngày giao dịch không hưởng cổ tức tiền mặt 1.000 đồng; không đọc biến động giá gốc ngày đó như tín hiệu độc lập. [Thông báo HOSE](" +
          src.exDate +
          ").",
      ),
    ],
    "candles",
    p(
      "Select 27 May. Find the body and upper shadow. Switch to the closing line and note what disappears.",
      "Chọn 27/5. Xác định thân và bóng trên của nến. Chuyển sang đường giá đóng cửa và ghi những thông tin không còn thấy.",
    ),
    p(
      "The body spans 117.4–119.0; the upper shadow is 0.4 thousand VND. The line retains only 119.0 for this date.",
      "Thân nến từ 117,4 đến 119,0; bóng trên dài 0,4 nghìn đồng. Đường giá chỉ giữ giá 119,0 ở ngày này.",
    ),
    p(
      "What does a long lower shadow establish?",
      "Bóng nến dưới dài cho biết điều gì?",
    ),
    [
      p(
        "The low was far below the lower end of the body",
        "Giá thấp nhất cách xa đầu dưới thân nến",
      ),
      p("Price must rise next session", "Giá chắc chắn tăng phiên sau"),
      p(
        "Net purchases exceeded net sales",
        "Lượng mua ròng lớn hơn lượng bán ròng",
      ),
    ],
    p(
      "It describes the range, not the next session.",
      "Đó là quan sát về biên độ, không phải dự báo phiên sau.",
    ),
  ),

  technical(
    "technical-trend",
    p(
      "Trend, trading ranges and breakout rules",
      "Xu hướng, vùng đi ngang và quy tắc phá vỡ",
    ),
    [
      p(
        "## Define a repeatable rule\n\nAn uptrend has successively higher swing highs and lows; a downtrend has lower ones; overlapping swings may indicate a range. A pivot defined with two bars on either side is confirmed two sessions later, not on the pivot date. Support and resistance are areas where price has reacted, not barriers. Define their width before testing; changing the tolerance after seeing the result invites hindsight bias. A price channel has two boundaries; neither is known with certainty.",
        "## Đặt quy tắc để người khác kiểm tra lại\n\nXu hướng tăng có các đỉnh và đáy sau cao dần; xu hướng giảm có đỉnh và đáy thấp dần. Nếu các nhịp dao động chồng lấn thì giá có thể đang đi ngang. Nếu định nghĩa một điểm xoay từ hai phiên mỗi bên, phải đợi thêm hai phiên mới xác nhận được. Hỗ trợ và kháng cự là vùng giá từng có phản ứng, không phải rào chắn. Chọn độ rộng của vùng trước khi kiểm tra để tránh vẽ lại theo kết quả đã thấy.",
      ),
      p(
        "A breakout rule might require a close above the highest high of the previous ten sessions and above-normal volume. Exclude the current high from the threshold. A return into the old range is one possible invalidation rule. Gaps, low liquidity and a delayed fill can materially change the realized result.",
        "Một quy tắc phá vỡ có thể yêu cầu giá đóng cửa vượt đỉnh cao nhất của 10 phiên trước với khối lượng cao hơn bình thường. Không đưa đỉnh của chính phiên đang xét vào ngưỡng. Giá trở lại vùng cũ có thể là điều kiện bác bỏ tín hiệu. Khoảng trống giá, thanh khoản thấp và khớp trễ có thể làm kết quả thực tế khác đáng kể.",
      ),
    ],
    "trend",
    p(
      "Compare April and May. On 9 April, FPT's low was 97.8 but the close was 105.3. Why can a rule using the low disagree with a close-only rule?",
      "So sánh tháng 4 và tháng 5. Ngày 9/4, FPT thấp nhất 97,8 nhưng đóng cửa 105,3. Vì sao quy tắc xét giá thấp trong phiên có thể cho kết quả khác quy tắc chỉ xét giá đóng?",
    ),
    p(
      "A breach below 100 recovered by the close. The intraday rule triggers; the closing rule does not.",
      "Giá xuyên mức 100 trong phiên rồi hồi lại khi đóng cửa. Quy tắc trong phiên báo phá vỡ, còn quy tắc theo giá đóng thì không.",
    ),
    p(
      "When is a pivot requiring two subsequent bars known?",
      "Điểm xoay cần hai nến sau được xác nhận khi nào?",
    ),
    [
      p(
        "After the second subsequent bar closes",
        "Sau khi nến thứ hai sau điểm xoay đóng cửa",
      ),
      p("At the pivot open", "Ngay khi mở cửa ở điểm xoay"),
      p("Before the pivot", "Trước khi xuất hiện điểm xoay"),
    ],
    p(
      "Earlier confirmation would use future information.",
      "Xác nhận sớm hơn đồng nghĩa dùng thông tin tương lai.",
    ),
  ),

  technical(
    "technical-patterns",
    p("Chart patterns and failed setups", "Mẫu hình giá và điều kiện xác nhận"),
    [
      p(
        "## A candidate is not a confirmed pattern\n\nA double top is two highs in a defined tolerance, separated by a trough; a close below that trough is one confirmation rule. A double bottom reverses the logic. A head-and-shoulders pattern adds a higher middle peak between two lower shoulders; the neckline joins the reaction lows. Triangles narrow the range, while a flag is a small consolidation after a directional move. Specify sequence, minimum separation, tolerance, confirmation and invalidation before labeling a chart.",
        "## Có dấu hiệu giống mẫu hình chưa phải đã xác nhận\n\nHai đỉnh gồm hai đỉnh gần nhau trong sai số cho trước và một đáy xen giữa; có thể yêu cầu giá đóng dưới đáy để xác nhận. Hai đáy dùng logic ngược lại. Vai–đầu–vai có đỉnh giữa cao hơn hai vai; đường cổ nối hai đáy phản ứng. Tam giác có biên độ hẹp dần, còn mẫu cờ là đoạn tích lũy ngắn sau một nhịp đi rõ hướng. Trước khi gắn nhãn, hãy quy định thứ tự, khoảng cách tối thiểu, sai số, cách xác nhận và điều kiện bác bỏ.",
      ),
      p(
        "A doji has open and close near each other; a hammer has a small body near the high and a long lower shadow. A hammer after a fall is not equivalent to the same shape in a range. Quantify the shape and treat future direction as a hypothesis. These pattern schematics are synthetic, separate from the historical FPT chart.",
        "Nến doji có giá mở và đóng gần nhau; nến búa có thân ngắn gần đỉnh và bóng dưới dài. Nến búa sau nhịp giảm không giống hình nến đó trong vùng đi ngang. Hãy lượng hóa hình dạng; hướng đi sau đó chỉ là giả thuyết. Sơ đồ mẫu hình dùng dữ liệu giả lập, tách riêng với đồ thị FPT thật.",
      ),
      p(
        "::reading-figure securities-pattern-comparison",
        "::reading-figure securities-pattern-comparison",
      ),
    ],
    "trend",
    p(
      "Compare 27 February and 6 March on the full chart. Define a peak as a high above the highs of the two sessions on each side. Require at most 2% difference relative to the first peak and an index gap of at least three sessions. Find the lowest intraday price between them, then the first close below it after the second peak becomes known.",
      "Trên đồ thị toàn kỳ, so hai phiên 27/2 và 6/3. Một đỉnh phải cao hơn giá cao nhất của hai phiên liền trước và hai phiên liền sau. Yêu cầu mức chênh không quá 2% so với đỉnh đầu và hai phiên tạo đỉnh cách nhau ít nhất ba phiên. Tìm giá thấp nhất trong khoảng giữa hai đỉnh, rồi tìm phiên đầu tiên đóng dưới mức đó sau khi đã xác nhận đỉnh thứ hai.",
    ),
    p(
      "The highs were 142.2 and 143.5 (0.91% apart), and the intervening low was 139.0. The 6 March pivot was known at the 10 March close. On 11 March FPT closed at 137.5, the first subsequent close below 139.0. This confirms only the stated chart rule, not a profitable trade or a forecast.",
      "Hai đỉnh là 142,2 và 143,5 (chênh 0,91%); đáy xen giữa là 139,0. Đến khi đóng cửa phiên 10/3 mới biết 6/3 là đỉnh theo quy tắc. Phiên 11/3 đóng ở 137,5, lần đầu đóng dưới 139,0 sau thời điểm đó. Kết quả chỉ xác nhận mẫu theo quy tắc đã đặt, không chứng minh giao dịch sinh lời hay dự đoán được giá.",
    ),
    p(
      "Are two comparable highs sufficient to confirm a double top?",
      "Chỉ có hai đỉnh gần bằng nhau đã đủ xác nhận hai đỉnh chưa?",
    ),
    [
      p(
        "No; apply the predeclared confirmation rule",
        "Chưa; phải áp dụng quy tắc xác nhận đã đặt trước",
      ),
      p("Yes, even without a trough", "Đủ, kể cả chưa có đáy xen giữa"),
      p("Yes, if both have high volume", "Đủ nếu cả hai có khối lượng cao"),
    ],
    p(
      "Shape and confirmation are separate observations.",
      "Hình dạng và điều kiện xác nhận là hai quan sát riêng.",
    ),
  ),

  technical(
    "technical-trend-indicators",
    p(
      "Moving averages, Bollinger Bands and ATR",
      "Đường trung bình, dải Bollinger và ATR",
    ),
    [
      p(
        "## Separate trend from volatility\n\nSMA(20) averages the latest 20 closes equally. EMA(20) weights recent values more, updating from the previous EMA with weight 2/21 on the newest price. Less lag does not mean less noise. Bollinger Bands in this course are SMA(20) ± two population standard deviations of those closes; they are not 95% forecast intervals. In a persistent trend, price can repeatedly touch a band.",
        "## Tách xu hướng khỏi mức biến động\n\nSMA(20) lấy trung bình đều của 20 giá đóng gần nhất. EMA(20) đặt trọng số cao hơn cho dữ liệu mới: mỗi kỳ cập nhật EMA trước với trọng số 2/21 cho giá mới. Phản ứng nhanh hơn không đồng nghĩa ít nhiễu. Dải Bollinger ở đây lấy SMA(20) ± hai độ lệch chuẩn tổng thể của 20 giá đóng; đó không phải khoảng dự báo 95%. Khi xu hướng kéo dài, giá có thể chạm dải nhiều lần.",
      ),
      p(
        "True range is the largest of high minus low, absolute high minus prior close, and absolute low minus prior close. ATR(14) smooths true range with Wilder's 1/14 weight after a 14-bar seed. It has price units, not percent: divide by close for a relative measure. A rise in ATR means larger ranges, not a direction.",
        "Biên độ thực là giá trị lớn nhất trong ba số: cao trừ thấp, trị tuyệt đối của cao trừ giá đóng trước, và trị tuyệt đối của thấp trừ giá đóng trước. ATR(14) làm mượt biên độ thực theo Wilder, dùng trọng số 1/14 sau khi khởi tạo bằng 14 phiên. ATR có đơn vị giá; muốn so tương đối thì chia cho giá đóng. ATR tăng nghĩa là biên độ rộng hơn, không nói giá tăng hay giảm.",
      ),
    ],
    "volatility",
    p(
      "Compare the average lines and the bands around the April selloff. Which line reacts faster, and does a wider band identify the direction of the following move?",
      "So hai đường trung bình và dải quanh nhịp giảm tháng 4. Đường nào phản ứng nhanh hơn? Dải mở rộng có cho biết giá sẽ đi theo hướng nào không?",
    ),
    p(
      "EMA gives more weight to recent closes. Bands and ATR measure dispersion or range, not the sign of the next return.",
      "EMA phản ứng mạnh hơn với giá đóng gần đây. Độ rộng dải và ATR đo độ phân tán hoặc biên độ, không dự báo dấu của tỷ suất phiên sau.",
    ),
    p(
      "ATR rises sharply. What follows from the definition?",
      "ATR tăng mạnh. Theo định nghĩa, có thể kết luận gì?",
    ),
    [
      p(
        "Recent true ranges became larger on average",
        "Biên độ thực gần đây bình quân lớn hơn",
      ),
      p("The stock must rise", "Cổ phiếu chắc chắn tăng"),
      p("The stock is fundamentally cheap", "Cổ phiếu đang rẻ về cơ bản"),
    ],
    p(
      "ATR deliberately discards the direction of price movement.",
      "ATR không giữ lại hướng biến động giá.",
    ),
  ),

  technical(
    "technical-momentum-and-testing",
    p(
      "RSI, MACD and evidence beyond the chart",
      "RSI, MACD và kiểm chứng tín hiệu ngoài đồ thị",
    ),
    [
      p(
        "## Measure momentum, then define a test\n\nRSI compares average gains with average losses: 100 − 100/(1 + RS). This chart uses Wilder smoothing over 14 changes. The 30/70 levels are conventions, not reversals. MACD here is EMA(12) minus EMA(26); its signal is a nine-period EMA of MACD, and its histogram is their difference. Stochastic %K instead locates the close in its recent high–low range, so it makes a different comparison. Divergence compares swings: define a matching rule rather than drawing two convenient points.",
        "## Đo động lượng rồi mới đặt phép kiểm tra\n\nRSI so mức tăng bình quân với mức giảm bình quân: 100 − 100/(1 + RS). Đồ thị làm mượt theo Wilder trên 14 thay đổi giá. Mốc 30/70 là quy ước, không xác nhận đảo chiều. MACD ở đây bằng EMA(12) trừ EMA(26); đường tín hiệu là EMA 9 kỳ của MACD, còn cột histogram là hiệu hai đường. Stochastic %K lại xem giá đóng nằm ở đâu trong biên cao–thấp gần đây. Khi tìm phân kỳ, hãy đặt quy tắc ghép các đỉnh hoặc đáy; không chọn hai điểm có lợi sau khi thấy kết quả.",
      ),
      p(
        "## Avoid building a backtest out of a picture\n\nChoose the population, adjusted-return convention and rule before examining the test period. If the signal uses today's close, assume the earliest ordinary evaluation fill is next session, with explicit slippage, fees and nonfills. Compare with buy-and-hold and report exposure, drawdown and turnover, not only final return. Separate training, validation and final chronological test. Keep discarded rules in your notes to expose data snooping. This 90-session example is for reading a chart, not evidence that a strategy works.",
        "## Đừng biến một bức hình thành kiểm định chiến lược\n\nChọn nhóm cổ phiếu, cách điều chỉnh tỷ suất và quy tắc trước khi xem giai đoạn kiểm tra. Nếu tín hiệu dùng giá đóng hôm nay, giả định thông thường là sớm nhất giao dịch ở phiên sau, có tính trượt giá, phí và trường hợp không khớp. So với mua và nắm giữ; báo cả thời gian nắm giữ, sụt giảm tối đa và mức giao dịch, không chỉ tỷ suất cuối kỳ. Tách mẫu xây dựng, mẫu chọn quy tắc và mẫu kiểm tra cuối theo thời gian. Ghi lại cả quy tắc đã loại để thấy đã thử bao nhiêu lần. 90 phiên ở đây dùng để học đọc đồ thị, không chứng minh chiến lược sinh lời.",
      ),
    ],
    "momentum",
    p(
      "Find one unusually low RSI reading, then compare its date with MACD. Write one testable hypothesis and specify the earliest execution date without using a future bar.",
      "Tìm một phiên RSI thấp rõ rệt rồi so ngày đó với MACD. Viết một giả thuyết kiểm tra được và xác định thời điểm giao dịch sớm nhất mà không nhìn nến tương lai.",
    ),
    p(
      "The indicators have different inputs and warm-up windows. They need not agree. A rule using the close of day t cannot assume a fill at that same close without a mechanism documented in advance.",
      "Hai chỉ báo dùng cách tính và số kỳ khởi tạo khác nhau nên không nhất thiết giống nhau. Quy tắc dùng giá đóng ngày t không được mặc định khớp ngay ở giá đó nếu chưa có cơ chế được ghi rõ từ trước.",
    ),
    p(
      "What protects the final test from looking ahead?",
      "Điều gì giúp phép kiểm tra cuối không dùng thông tin tương lai?",
    ),
    [
      p(
        "Freeze the rule earlier and model next-session execution",
        "Chốt quy tắc từ trước và giả định thực hiện ở phiên sau",
      ),
      p(
        "Tune the rule on every window including the final test",
        "Chỉnh quy tắc trên mọi giai đoạn, kể cả mẫu kiểm tra cuối",
      ),
      p("Drop cases that lose money", "Bỏ các trường hợp thua lỗ"),
    ],
    p(
      "A fair test uses only information available by the decision time.",
      "Phép kiểm tra công bằng chỉ dùng thông tin đã có ở thời điểm ra quyết định.",
    ),
  ),
];
