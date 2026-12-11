import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type Passage,
  type TextbookSection,
} from "../textbook-path/model";
import {
  peerValuationWorkshop,
  residualIncomeWorkshop,
} from "./comparative-workshops";
import {
  securityComparativesId,
  securityComparativeReadings as source,
} from "./textbook";

type Text = ReturnType<typeof p>;
const title = p(
  "Multiples, residual income and private-company valuation",
  "Hệ số định giá, thu nhập thặng dư và định giá công ty tư nhân",
);
function reading(
  key: string,
  title: Text,
  passage: Passage,
  focus: Text,
  theory: Concept["theory"],
): Concept {
  return {
    key,
    title,
    passage,
    focus,
    theory,
    after: "introduction",
    passageHeading: p("Assigned reading", "Phần đọc kèm theo"),
  };
}
const section: TextbookSection = {
  moduleId: securityComparativesId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Pinto, Equity Asset Valuation, fourth edition, Chapters 9–11. Move from price and enterprise multiples to book equity and excess earnings, then adapt the analysis to a private company's evidence and ownership rights. The assigned CFA Institute summaries and OpenStax are public supporting readings.",
    "Pinto, Equity Asset Valuation, ấn bản thứ 4, chương 9–11. Học hệ số giá và giá trị doanh nghiệp trước, rồi xét vốn sổ sách và phần lợi nhuận vượt chi phí vốn. Cuối cùng điều chỉnh cách phân tích theo dữ liệu và quyền sở hữu của công ty tư nhân. Các phần đọc kèm từ CFA Institute và OpenStax đều mở.",
  ),
  map: p(
    "First align a multiple with the claim and evidence available. Then calculate a residual-income estimate with an explicit book-equity bridge. Compare what each method relies on and what changes when the interest is privately held.",
    "Trước hết chọn hệ số đúng loại quyền lợi và căn cứ đã có. Sau đó tính giá trị theo thu nhập thặng dư với bảng đối chiếu vốn sổ sách rõ ràng. So hai phương pháp dựa vào những gì và cần thay đổi gì nếu phần vốn không giao dịch công khai.",
  ),
  concepts: [
    reading(
      "equity-multiples",
      p(
        "Price multiples and denominator choice",
        "Hệ số giá và cách chọn mẫu số",
      ),
      source.ratios,
      p(
        "Compare P/E, P/B and P/S. For each, ask whether the denominator really measures the economics you want to compare.",
        "So P/E, P/B và P/S. Với mỗi hệ số, hỏi mẫu số có phản ánh đặc điểm kinh doanh cần so không.",
      ),
      [
        [
          p(
            "Keep the price and denominator on one claim",
            "Tử số và mẫu số phải cùng quyền lợi",
          ),
          p(
            "A price multiple relates share price to a per-share measure on the same basis. P/E uses earnings per common share; P/B uses common book equity per share. P/S uses sales per share; sales are before financing, so P/S can be misleading when debt differs materially. Use share counts adjusted consistently for splits and, where relevant, dilution. A lower ratio is not evidence of lower value by itself: growth, risk and profitability also determine what investors will pay.",
            "Hệ số giá chia giá cổ phiếu cho một chỉ tiêu tính trên mỗi cổ phần cùng cơ sở. P/E dùng lợi nhuận của cổ đông phổ thông trên mỗi cổ phần; P/B dùng vốn phổ thông trên sổ tính cho mỗi cổ phần. P/S dùng doanh thu mỗi cổ phần; doanh thu chưa phản ánh tài trợ nên dễ so sai khi mức nợ chênh lệch lớn. Dùng số cổ phần đã điều chỉnh nhất quán cho chia tách và pha loãng nếu có. Hệ số thấp chưa nói lên cổ phiếu rẻ vì tăng trưởng, rủi ro và khả năng sinh lời cũng ảnh hưởng giá.",
          ),
        ],
        [
          p(
            "Separate known earnings from forecasts",
            "Tách lợi nhuận đã biết khỏi dự báo",
          ),
          p(
            "Trailing P/E uses earnings for a completed period from data available at the valuation date. Forward P/E uses forecast earnings over a stated horizon, often the next twelve months. Comparing one firm's trailing ratio with another's forward ratio can confuse growth with valuation. Earnings at or below zero make ordinary P/E unsuitable for ranking; use another metric and explain its limits. P/B also needs care when book equity is negative or when key operating assets are not recognized on the balance sheet.",
            "P/E quá khứ lấy lợi nhuận đã công bố cho một kỳ đã kết thúc tại ngày định giá. P/E dự phóng lấy lợi nhuận dự báo cho khoảng thời gian nêu rõ, thường là 12 tháng tới. So P/E quá khứ của một bên với P/E dự phóng của bên kia dễ nhầm tăng trưởng với định giá. Nếu lợi nhuận bằng 0 hoặc âm, không dùng P/E theo cách thông thường để xếp hạng; chọn chỉ tiêu khác và nói rõ giới hạn. P/B cũng cần thận trọng khi vốn sổ sách âm hoặc tài sản quan trọng không được ghi trên bảng cân đối.",
          ),
        ],
      ],
    ),
    reading(
      "enterprise-multiples",
      p(
        "Enterprise value and operating multiples",
        "Giá trị doanh nghiệp và hệ số hoạt động",
      ),
      source.multiples,
      p(
        "Read why EV can be paired with EBITDA and how leverage affects the comparison. Explain one reason the multiple still needs a cash-flow cross-check.",
        "Đọc vì sao có thể ghép EV với EBITDA và đòn bẩy ảnh hưởng thế nào. Nêu một lý do vẫn cần đối chiếu hệ số với dòng tiền.",
      ),
      [
        [
          p(
            "Measure the same perimeter above and below",
            "Tử và mẫu phải bao phủ cùng hoạt động",
          ),
          p(
            "An operating EV convention starts with market common equity and adds the market value of debt, preferred shares and other included claims, then deducts excess cash and excluded nonoperating assets. EV can be compared with EBITDA or EBIT from those same operations, before financing payments. If consolidated EBITDA includes partly owned subsidiaries, account for outside owners' claims. Lease classification can affect both EV and EBITDA; align treatment before comparing.",
            "Theo một quy ước, EV hoạt động lấy vốn hóa phổ thông cộng giá trị nợ, vốn ưu đãi và các quyền liên quan, rồi trừ tiền dư và tài sản ngoài hoạt động đã loại. Có thể so EV với EBITDA hay EBIT của chính phần hoạt động đó, trước chi trả tài trợ. Nếu EBITDA hợp nhất gồm cả công ty con không sở hữu toàn bộ, xét quyền của bên góp vốn ngoài tập đoàn. Cách xử lý thuê tài sản có thể đổi cả EV và EBITDA; cần thống nhất trước khi so.",
          ),
        ],
        [
          p(
            "EBITDA does not measure distributable cash",
            "EBITDA không đo số tiền có thể phân phối",
          ),
          p(
            "EBITDA does not deduct cash investment, increases in operating working capital, or taxes. Two peers with equal EBITDA can require very different replacement spending. Normalize nonrecurring events consistently, avoid inventing an add-back for a recurring cost, and use the cash-flow valuation unit to test whether the estimated operating value makes economic sense. After applying an EV multiple, show the bridge back to common equity rather than comparing operating value directly with a share price.",
            "EBITDA chưa trừ tiền chi đầu tư, vốn lưu động hoạt động tăng thêm hay thuế. Hai bên có EBITDA bằng nhau có thể phải chi thay tài sản rất khác nhau. Điều chỉnh khoản không lặp lại nhất quán, không tự cộng lại chi phí thường xuyên. Dùng kiến thức dòng tiền để xem mức giá trị hoạt động có căn cứ kinh tế không. Sau khi áp hệ số EV, quy về vốn phổ thông thay vì so giá trị hoạt động trực tiếp với giá một cổ phiếu.",
          ),
        ],
      ],
    ),
    reading(
      "peer-selection",
      p(
        "Peer selection, benchmarks and valuation ranges",
        "Chọn doanh nghiệp so sánh, mốc tham chiếu và khoảng giá trị",
      ),
      source.multiples,
      p(
        "Compare the peer approach with justified multiples based on fundamentals. Find why the median cannot correct a poorly defined comparable set.",
        "So cách dùng doanh nghiệp tương đồng với cách lập hệ số từ yếu tố cơ bản. Tìm vì sao trung vị không sửa được một nhóm so sánh chọn sai.",
      ),
      [
        [
          p(
            "Record inclusion before knowing which result you prefer",
            "Ghi tiêu chí chọn trước khi biết kết quả nào thuận ý",
          ),
          p(
            "Choose comparable exposures, unit economics, cash conversion, capital intensity, risk and growth. Keep dates and metric definitions consistent. A median is less affected by extreme individual ratios than a mean; it is not a correction for common bias across the group. Show the spread, examine outliers and document each exclusion. If a rich multiple is tied to higher sustainable returns or more dependable growth, applying it to every peer hides an economic difference.",
            "Chọn bên tương đồng về thị trường, hiệu quả kinh doanh trên mỗi đơn vị, khả năng chuyển thành tiền, nhu cầu vốn, rủi ro và tăng trưởng. Dùng cùng ngày và định nghĩa. Trung vị ít bị một vài mức quá cao hoặc thấp kéo lệch hơn trung bình, nhưng không sửa được sai lệch chung của cả nhóm. Trình bày khoảng hệ số, xem trường hợp bất thường và ghi lý do loại. Nếu hệ số cao đi cùng suất sinh lời bền vững hoặc tăng trưởng chắc hơn, áp cho mọi bên sẽ che lấp khác biệt kinh tế.",
          ),
        ],
        [
          p(
            "Use fundamentals to challenge the benchmark",
            "Dùng các yếu tố cơ bản để kiểm tra mốc so sánh",
          ),
          p(
            "Under a constant-growth dividend model, justified forward P/E equals expected payout ratio divided by required equity return minus growth. This is a conditional result when the denominator is positive and assumptions agree, not a second market observation. Do not raise payout and growth independently if the growth forecast depends on retained earnings. A difference between two methods is a cue to investigate assumptions, not a reason to average blindly.",
            "Trong mô hình cổ tức tăng đều, P/E dự phóng theo yếu tố cơ bản bằng tỷ lệ chi trả dự kiến chia cho chênh lệch giữa tỷ suất yêu cầu và tăng trưởng. Kết quả chỉ dùng khi chênh lệch dương và các giả định nhất quán, không phải một quan sát thị trường khác. Không tự tăng cả tỷ lệ chia và tăng trưởng nếu tăng trưởng dựa vào lợi nhuận giữ lại. Hai phương pháp cho số khác nhau thì cần xem lại giả định, không lấy trung bình một cách máy móc.",
          ),
        ],
      ],
    ),
    reading(
      "residual-income",
      p(
        "Residual income and the equity charge",
        "Thu nhập thặng dư và chi phí vốn cổ phần",
      ),
      source.residual,
      p(
        "Find the relationship between residual income, the required equity return and beginning common equity. Distinguish positive earnings from positive residual income.",
        "Tìm quan hệ giữa thu nhập thặng dư, tỷ suất yêu cầu và vốn phổ thông đầu kỳ. Phân biệt có lãi với có thu nhập thặng dư dương.",
      ),
      [
        [
          p(
            "An accounting profit can fail to cover required equity return",
            "Có lợi nhuận kế toán vẫn có thể không đủ bù chi phí vốn",
          ),
          p(
            "Residual income is common earnings for the period less the required return times beginning common book equity. When opening book equity is positive, it also equals (return on beginning equity − required return) times that beginning balance. The equity charge is not an expense deducted in reported net income; it is an opportunity cost. Positive earnings below that charge can be negative residual income.",
            "Thu nhập thặng dư bằng lợi nhuận thuộc cổ đông phổ thông trong kỳ trừ tỷ suất yêu cầu nhân vốn phổ thông đầu kỳ theo sổ. Khi vốn đầu kỳ dương, có thể lấy (ROE tính trên vốn đầu kỳ − tỷ suất yêu cầu) nhân số vốn đầu kỳ. Chi phí vốn ở đây không phải chi phí đã trừ trên báo cáo kết quả; đó là chi phí cơ hội. Có lãi nhưng dưới mức đó thì thu nhập thặng dư vẫn âm.",
          ),
        ],
        [
          p(
            "Book equity is a starting point, not a minimum value",
            "Vốn sổ sách là điểm xuất phát, không phải giá trị tối thiểu",
          ),
          p(
            "Under consistent accounting and forecast assumptions, common value equals current common book equity plus the present value of future residual income. Negative future residual income can lower value below book. Discount at the required common equity rate. The approach can be useful when dividends are uninformative, but needs meaningful book balances and credible earnings; it is not independent of accounting quality.",
            "Với giả định kế toán và dự báo nhất quán, giá trị vốn phổ thông bằng vốn sổ sách hiện tại cộng hiện giá thu nhập thặng dư tương lai. Nếu thu nhập thặng dư về sau âm, giá trị có thể thấp hơn sổ sách. Dùng tỷ suất yêu cầu của cổ đông phổ thông để chiết khấu. Phương pháp hữu ích khi cổ tức ít thông tin, nhưng vẫn cần số vốn có ý nghĩa và dự báo lợi nhuận đáng tin; chất lượng kế toán ảnh hưởng trực tiếp.",
          ),
        ],
      ],
    ),
    reading(
      "clean-surplus",
      p(
        "Book-value reconciliation and persistence",
        "Đối chiếu vốn sổ sách và độ bền của thu nhập thặng dư",
      ),
      source.residual,
      p(
        "Read the summary on continuing residual income and accounting adjustments. Trace the book change and identify anything that did not pass through the modeled earnings.",
        "Đọc phần về thu nhập thặng dư sau kỳ dự báo và điều chỉnh kế toán. Theo dõi biến động vốn và tìm khoản không đi qua lợi nhuận dùng trong mô hình.",
      ),
      [
        [
          p(
            "Account for movements outside earnings and dividends",
            "Xử lý biến động ngoài lợi nhuận và cổ tức",
          ),
          p(
            "With no transactions with owners except dividends and no other equity adjustments, closing common book equity equals opening book equity plus common earnings minus dividends. This is the simple clean-surplus bridge. Other comprehensive income, prior-period adjustments, share issues and repurchases can change book equity outside that simplified relationship. Identify the items and reconcile earnings, distributions and book balances consistently; changing one side without the other can bias the valuation.",
            "Nếu ngoài cổ tức không có giao dịch với chủ sở hữu và không có điều chỉnh vốn khác, vốn phổ thông cuối kỳ bằng vốn đầu kỳ cộng lợi nhuận thuộc cổ đông phổ thông trừ cổ tức. Đây là dạng giản lược của quan hệ thặng dư sạch. Thu nhập toàn diện khác, điều chỉnh kỳ trước, phát hành và mua lại có thể làm vốn thay đổi ngoài quan hệ này. Xác định từng khoản rồi thống nhất lợi nhuận, phân phối và số vốn; chỉ sửa một vế sẽ dễ làm định giá sai.",
          ),
        ],
        [
          p(
            "Future competition can erode excess returns",
            "Cạnh tranh về sau có thể làm lợi nhuận vượt mức giảm dần",
          ),
          p(
            "If return on beginning equity falls to the required rate after the explicit forecast, continuing residual income is zero. If some excess persists, forecast the fade or another defensible path and include its discounted value. A high early ROE need not persist, especially if driven by a one-off gain or by a book value made unusually small by prior accounting. Show the sensitivity of the estimate rather than hiding a permanent-excess-return assumption.",
            "Nếu ROE đầu kỳ trở về đúng tỷ suất yêu cầu sau thời gian dự báo chi tiết, thu nhập thặng dư về sau bằng 0. Nếu vẫn còn phần vượt mức, dự báo mức giảm dần hoặc đường đi khác có căn cứ rồi chiết khấu. ROE cao ban đầu chưa chắc kéo dài, nhất là khi có lãi một lần hoặc vốn sổ sách nhỏ bất thường do kế toán trước đó. Cho thấy ước tính nhạy đến đâu, không ngầm giả định sinh lời vượt mức vĩnh viễn.",
          ),
        ],
      ],
    ),
    reading(
      "private-company",
      p(
        "Private-company information, control and marketability",
        "Thông tin, quyền kiểm soát và khả năng bán vốn ở công ty tư nhân",
      ),
      source.private,
      p(
        "Distinguish independent grounds for a control adjustment and a marketability adjustment. Check which financial information needs to be normalized.",
        "Phân biệt căn cứ điều chỉnh cho quyền kiểm soát với căn cứ điều chỉnh cho khả năng bán lại. Kiểm tra số liệu nào cần đưa về mặt bằng so sánh.",
      ),
      [
        [
          p(
            "Value the stake and rights that are actually being exchanged",
            "Định giá đúng phần vốn và quyền được chuyển nhượng",
          ),
          p(
            "Private firms may have less public information, owner-managed costs, related-party terms or concentrated customers. Normalize only with evidence, such as market pay for the role performed, not by deleting every owner expense. Specify the share class, effective influence over payouts or sale, and actual transfer restrictions. A control interest is not automatically worth the same per share as a noncontrolling stake. Marketability is the ease of selling, not voting power.",
            "Công ty tư nhân có thể công bố ít, có chi phí gắn với chủ trực tiếp điều hành, điều khoản với bên liên quan hoặc doanh thu tập trung ở vài khách. Chỉ điều chỉnh khi có căn cứ, chẳng hạn mức lương thị trường cho công việc đã làm, không xóa mọi khoản chi của chủ. Xác định loại cổ phần, quyền thực tế đối với chia tiền hay bán công ty và hạn chế chuyển nhượng. Phần vốn có quyền kiểm soát không mặc định có cùng giá trên mỗi cổ phần với phần vốn không kiểm soát. Khả năng bán lại khác quyền biểu quyết.",
          ),
        ],
        [
          p(
            "Check what the baseline already reflects",
            "Kiểm tra mức giá nền đã phản ánh yếu tố nào",
          ),
          p(
            "A public-share comparable, a control transaction and an asset sale can start at different levels of value. Support any adjustment with evidence about the actual rights and expected time and cost of exit. There is no universal haircut. Do not apply a separate discount for the same restriction already built into cash flows or the discount rate, or subtract lack of control from a baseline already representing comparable noncontrolling rights. If evidence is weak, show an illustrative range and describe what would narrow it.",
            "Giá cổ phần giao dịch công khai, giá thương vụ mua quyền kiểm soát và giá bán tài sản có thể là các mức nền khác nhau. Điều chỉnh phải có căn cứ về quyền thực tế, thời gian và chi phí dự kiến để bán. Không có tỷ lệ giảm chuẩn dùng cho mọi trường hợp. Không trừ thêm vì cùng một hạn chế đã nằm trong dòng tiền hoặc tỷ suất; cũng không trừ vì thiếu quyền kiểm soát nếu mức nền đã phản ánh phần vốn không kiểm soát tương đương. Nếu còn thiếu dữ liệu, trình bày khoảng minh họa và nói rõ cần gì để thu hẹp khoảng.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Why might a lower P/E reflect worse economics rather than a bargain?",
        "Vì sao P/E thấp có thể phản ánh triển vọng kém chứ không phải giá hời?",
      ),
      p(
        "Lower growth, lower profitability or higher risk can justify the lower multiple. Compare consistently dated, normalized earnings first.",
        "Tăng trưởng chậm, sinh lời thấp hay rủi ro cao có thể giải thích hệ số thấp. Trước tiên so lợi nhuận đã điều chỉnh và cùng cơ sở thời gian.",
      ),
    ],
    [
      p(
        "Why pair enterprise value rather than share price with EBITDA?",
        "Vì sao ghép giá trị doanh nghiệp với EBITDA thay vì giá cổ phiếu?",
      ),
      p(
        "Both measures concern operating value before allocating payments to debt and common equity. Share price describes only one ownership claim.",
        "Cả hai mô tả phần hoạt động trước khi phân bổ cho nợ và vốn phổ thông. Giá cổ phiếu chỉ thuộc một loại quyền sở hữu.",
      ),
    ],
    [
      p(
        "Does a median make peers with different cash needs comparable?",
        "Lấy trung vị có làm các bên có nhu cầu tiền khác nhau trở nên tương đồng không?",
      ),
      p(
        "No. The median limits outlier influence; it cannot correct a systematically different cash or risk profile.",
        "Không. Trung vị giảm ảnh hưởng của hệ số quá khác biệt nhưng không sửa được khác biệt hệ thống về dòng tiền hay rủi ro.",
      ),
    ],
    [
      p(
        "With earnings of 12 and an equity charge of 15, what does the sign of residual income mean?",
        "Lợi nhuận 12 và chi phí vốn 15. Dấu của thu nhập thặng dư nói gì?",
      ),
      p(
        "Residual income is −3. The firm earned an accounting profit but did not cover the equity opportunity cost.",
        "Thu nhập thặng dư là −3. Doanh nghiệp có lãi kế toán nhưng chưa bù chi phí cơ hội của vốn cổ phần.",
      ),
    ],
    [
      p(
        "If closing book values do not reconcile to income less dividends, what should you check?",
        "Nếu vốn cuối kỳ không khớp với lợi nhuận trừ cổ tức, cần kiểm tra gì?",
      ),
      p(
        "Look for other comprehensive income, shareholder transactions and other direct book-equity movements, then reconcile the forecast basis.",
        "Tìm thu nhập toàn diện khác, giao dịch với cổ đông và biến động vốn trực tiếp rồi thống nhất lại cơ sở dự báo.",
      ),
    ],
    [
      p(
        "A private stake has one vote per share but its transfer needs consent. Which feature is at issue?",
        "Mỗi cổ phần tư nhân có một phiếu nhưng bán cần chấp thuận. Đặc điểm nào cần xét?",
      ),
      p(
        "The consent requirement affects marketability. Voting rights separately affect influence over the firm.",
        "Yêu cầu chấp thuận ảnh hưởng khả năng bán lại. Quyền biểu quyết là yếu tố riêng ảnh hưởng quyền quyết định trong công ty.",
      ),
    ],
    [
      p(
        "Should a second marketability discount be applied after the forecast already models the same resale delay?",
        "Có nên giảm giá lần nữa vì chậm bán nếu dự báo đã tính đúng độ trễ đó?",
      ),
      p(
        "Not for the same effect. Check the baseline and model additional restrictions only if they have not already been reflected.",
        "Không tính lại cùng tác động. Kiểm tra mức nền và chỉ đưa thêm hạn chế nếu trước đó chưa phản ánh.",
      ),
    ],
    [
      p(
        "A private stake has a present value of 120 million VND if sold now. A documented restriction delays sale by one year; assume the same 120 cash receipt, no distributions, and a 12% required return. A separate 10% haircut is proposed solely for that delay. Compare the values and assess the haircut.",
        "Một phần vốn tư nhân trị giá 120 triệu nếu bán ngay. Có điều khoản buộc chờ thêm một năm; giả định vẫn thu 120 triệu, không có phân phối và tỷ suất yêu cầu 12%. Có đề xuất giảm thêm 10% chỉ vì cùng thời gian chờ. So giá trị và đánh giá đề xuất này.",
      ),
      p(
        "With only the delay, value is 120 ÷ 1.12 = 107.14 million VND. An additional 10% haircut would reduce it to 96.43, counting the same delay twice. Neither result establishes a universal discount for private stakes.",
        "Nếu chỉ đổi thời điểm, giá trị là 120 ÷ 1,12 = 107,14 triệu đồng. Giảm thêm 10% còn 96,43 triệu, tức tính thời gian chờ hai lần. Không kết quả nào là tỷ lệ giảm chuẩn cho vốn tư nhân.",
      ),
    ],
  ],
  reviewLinks: [source.practice],
  practiceSource: p(
    "Try OpenStax Chapter 11 review questions 1 and 2 on comparative P/E and the limits of P/B. Add a case where changing the denominator period would invalidate the comparison.",
    "Thử câu ôn tập 1 và 2 chương 11 OpenStax về so sánh P/E và giới hạn của P/B. Nêu thêm một trường hợp đổi kỳ mẫu số làm phép so không còn phù hợp.",
  ),
};

const { texts, review } = lessonRows(section);
const intro = (lang: Locale) =>
  [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Choose and normalize comparable multiples before using a peer median.\n- Reconcile book equity and residual earnings to a value for common shareholders.\n- Explain when private stake rights or marketability require a separate, evidence-based adjustment.",
        "- Chọn và điều chỉnh hệ số trên cùng cơ sở trước khi lấy trung vị.\n- Đối chiếu vốn sổ sách với thu nhập thặng dư để tính giá trị cổ đông phổ thông.\n- Giải thích khi nào quyền hay khả năng bán lại của phần vốn tư nhân cần điều chỉnh riêng có căn cứ.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
export const securitiesComparatives = {
  id: securityComparativesId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      content: intro(0),
      contentVi: intro(1),
      estimatedMinutes: 8,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "peer-workshop",
      title: "Workshop: Normalize EBITDA and test a peer estimate",
      titleVi: "Thực hành: Điều chỉnh EBITDA và kiểm tra định giá so sánh",
      content: peerValuationWorkshop(0),
      contentVi: peerValuationWorkshop(1),
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "residual-workshop",
      title: "Workshop: Reconcile residual income and equity value",
      titleVi: "Thực hành: Đối chiếu thu nhập thặng dư và giá trị vốn cổ phần",
      content: residualIncomeWorkshop(0),
      contentVi: residualIncomeWorkshop(1),
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
