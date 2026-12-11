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
  issuerFilingWorkshop,
  issuerNormalizationWorkshop,
} from "./issuer-workshops";
import { securityIssuerId, securityIssuerReadings as source } from "./textbook";

const title = p(
  "Issuer, industry and financial statement analysis",
  "Phân tích doanh nghiệp phát hành, ngành và báo cáo tài chính",
);
type Text = ReturnType<typeof p>;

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
  moduleId: securityIssuerId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Pinto, Equity Asset Valuation, fourth edition, Chapter 2 on introductory industry and company analysis, with selected topics from Chapter 6. This unit covers current and past performance; use Chapter 3–5 concepts in the next unit to turn evidence into forecasts. The CFA Institute and OpenStax readings are accessible without the paid book.",
    "Pinto, Equity Asset Valuation, ấn bản thứ 4, chương 2 về phân tích ngành và doanh nghiệp, đọc thêm một số chủ đề ở chương 6. Phần này phân tích kết quả hiện tại và quá khứ; chương 3–5 được dùng ở phần sau để chuyển căn cứ phân tích thành giả định dự báo. Có thể đọc các phần CFA Institute và OpenStax mà không cần mua giáo trình.",
  ),
  map: p(
    "Define the market before comparing firms. Explain how an issuer earns money, then use filed statements and notes to measure performance. Learn to align definitions and periods, and record adjustments without losing the original figures. The final two workshops use a historical Costco filing and a separate fictional VND business.",
    "Xác định phạm vi thị trường trước khi so doanh nghiệp. Tìm hiểu doanh nghiệp kiếm tiền bằng cách nào, rồi dùng báo cáo và thuyết minh đã công bố để đo kết quả. Thống nhất kỳ và cách tính; ghi riêng phần điều chỉnh để không mất số gốc. Hai buổi thực hành cuối dùng hồ sơ lịch sử của Costco và một doanh nghiệp giả định có số liệu bằng đồng Việt Nam.",
  ),
  concepts: [
    reading(
      "industry-scope",
      p(
        "Industry boundaries, market share and cycles",
        "Phạm vi ngành, thị phần và chu kỳ",
      ),
      source.industry,
      p(
        "Look for the distinction between identifying an industry and measuring its size and growth. Compare what a classification and an economic competitor set each tell you.",
        "Phân biệt bước xác định phạm vi ngành với bước đo quy mô và tăng trưởng. So sánh thông tin thu được từ mã phân ngành với thông tin từ nhóm doanh nghiệp thực sự cạnh tranh.",
      ),
      [
        [
          p(
            "Define what makes businesses comparable",
            "Xác định vì sao các doanh nghiệp có thể so sánh",
          ),
          p(
            "An industry groups businesses with related activities. Start with a classification, then state which products, customers, locations and channels belong in the comparison. A distributor that sells to workshops may compete for a different buyer than a direct-to-consumer outlet even if both sell the same parts. A diversified company can span several markets. Use segment data where possible; total company revenue can give the wrong numerator for one segment.",
            "Ngành tập hợp các doanh nghiệp có hoạt động liên quan. Có thể bắt đầu từ mã phân ngành, rồi xác định sản phẩm, khách hàng, địa bàn và kênh bán dùng để so sánh. Hai công ty bán cùng loại linh kiện nhưng một bên bán cho xưởng, bên kia bán thẳng cho người tiêu dùng thì chưa chắc tranh cùng khách hàng. Một doanh nghiệp đa ngành có thể phục vụ nhiều thị trường. Nếu có số liệu theo bộ phận, hãy dùng doanh thu của đúng bộ phận thay vì lấy toàn bộ doanh thu doanh nghiệp.",
          ),
        ],
        [
          p(
            "Market share uses the same boundary above and below",
            "Tử số và mẫu số của thị phần phải cùng phạm vi",
          ),
          p(
            "Revenue share equals the firm's relevant sales divided by total sales in the defined market. Unit share uses volumes throughout and can differ if prices or product mix differ. Keep currency, period and geography aligned. A firm's sales can grow while its share falls if the market grows faster. If the full market total is unavailable, describe the estimate as share of the observed sample rather than treating unobserved rivals as zero.",
            "Thị phần theo doanh thu bằng doanh thu của doanh nghiệp trong thị trường đã xác định chia tổng doanh thu thị trường đó. Nếu tính theo sản lượng, dùng số lượng ở cả hai vế. Kết quả có thể khác thị phần theo doanh thu vì giá hoặc cơ cấu sản phẩm khác nhau. Thống nhất đồng tiền, kỳ và địa bàn. Doanh thu có thể tăng trong lúc thị phần giảm nếu thị trường tăng nhanh hơn. Không biết tổng thị trường thì ghi rõ đây là tỷ trọng trong mẫu quan sát, không coi doanh số của đối thủ chưa có dữ liệu bằng 0.",
          ),
        ],
        [
          p(
            "Separate the business cycle from maturity",
            "Phân biệt chu kỳ kinh tế với giai đoạn phát triển của ngành",
          ),
          p(
            "Cyclicality describes sensitivity to changes in aggregate activity or an industry-specific cycle. Maturity describes the industry's development stage, such as expansion or slow adoption after saturation. A mature industry can still be cyclical; a growing industry can face temporary contractions. Use several comparable periods before extrapolating, and distinguish a sector-wide move from a shift in one issuer's market share.",
            "Tính chu kỳ cho biết hoạt động nhạy đến đâu với biến động của nền kinh tế hoặc của riêng ngành. Giai đoạn phát triển mô tả ngành đang mở rộng hay tăng chậm vì thị trường đã gần bão hòa. Ngành trưởng thành vẫn có thể nhạy với chu kỳ, còn ngành đang tăng trưởng vẫn có thể co lại tạm thời. Xem nhiều kỳ có thể so sánh trước khi kéo dài xu hướng và phân biệt biến động chung của ngành với thay đổi thị phần của một doanh nghiệp.",
          ),
        ],
      ],
    ),
    reading(
      "competitive-forces",
      p(
        "Competitive forces and the economics of a business model",
        "Sức ép cạnh tranh và cách mô hình kinh doanh tạo lợi nhuận",
      ),
      source.industry,
      p(
        "Use the five-forces overview to identify who can capture part of the industry's profit. Choose one effect you could check against operating data.",
        "Dùng phần về năm áp lực cạnh tranh để xác định bên nào có thể giành một phần lợi nhuận của ngành. Chọn một tác động có thể kiểm tra bằng số liệu hoạt động.",
      ),
      [
        [
          p("Identify five sources of pressure", "Nhận diện năm nguồn sức ép"),
          p(
            "Rivalry among incumbents can intensify price competition. New entrants can add capacity if barriers such as scale or distribution access are weak. Substitutes offer a different way to satisfy the same need, so they can cap prices even when they are outside the industry code. Concentrated suppliers can raise input costs or restrict terms. Buyers can negotiate better terms when their orders are large or switching is easy. Industry growth does not negate these forces.",
            "Cạnh tranh giữa các doanh nghiệp hiện có có thể đẩy giá bán xuống. Đối thủ mới có thể làm nguồn cung tăng nếu rào cản về quy mô hoặc tiếp cận kênh phân phối thấp. Sản phẩm thay thế đáp ứng cùng nhu cầu bằng cách khác, nên vẫn gây sức ép lên giá dù thuộc mã ngành khác. Một số ít nhà cung cấp lớn có thể tăng giá đầu vào hoặc siết điều khoản. Người mua có đơn hàng lớn hoặc dễ đổi nhà cung cấp thường có vị thế mặc cả tốt hơn. Ngành tăng nhanh không có nghĩa là các sức ép này biến mất.",
          ),
        ],
        [
          p(
            "Translate an argument into a testable implication",
            "Chuyển nhận định thành điều có thể kiểm tra",
          ),
          p(
            "Pricing power means the firm can raise realized prices without losing enough volume, mix or retention to erase the economic benefit. High margins alone do not demonstrate it: low costs, favorable purchasing terms or a temporary price spike can also explain margins. An analyst should specify evidence, such as recurring price changes compared with unit volume, customer renewal and unit costs. Test a contrary explanation instead of giving the firm a qualitative score with no link to its economics.",
            "Có sức mạnh định giá nghĩa là doanh nghiệp có thể tăng giá thực thu mà lượng bán, cơ cấu bán hàng hay tỷ lệ giữ chân khách không giảm đến mức xóa hết lợi ích. Biên cao tự nó chưa chứng minh được điều này: chi phí thấp, điều kiện mua hàng tốt hoặc giá tăng nhất thời cũng có thể giải thích. Hãy nêu bằng chứng cần kiểm tra, như những lần thay đổi giá so với lượng bán, tỷ lệ gia hạn và chi phí mỗi đơn vị. Thử một cách giải thích ngược lại thay vì chấm điểm định tính mà không nối với kết quả kinh doanh.",
          ),
        ],
      ],
    ),
    reading(
      "business-drivers",
      p("Revenue and cost drivers", "Các yếu tố chi phối doanh thu và chi phí"),
      source.business,
      p(
        "Compare a market-based revenue explanation with one built from customers or units. Identify which inputs describe a level and which describe a rate of change.",
        "So cách giải thích doanh thu từ quy mô thị trường với cách đi từ khách hàng hoặc sản lượng. Xác định đại lượng nào là mức tuyệt đối và đại lượng nào là tốc độ thay đổi.",
      ),
      [
        [
          p(
            "Start with what is sold and how it is paid for",
            "Bắt đầu từ thứ doanh nghiệp bán và cách khách trả tiền",
          ),
          p(
            "A business model describes what the firm supplies, whom it serves, how it charges and which resources it uses to fulfill the sale. Separate revenue streams with different drivers. Merchandise sales can change with store count, transactions and average spend. A subscription model depends on the number of paying accounts, their retention and realized fees. When customers pay in advance, cash receipt and recognized revenue need not be in the same period. A growing stream can still make a small contribution to consolidated growth if its starting weight is low.",
            "Mô hình kinh doanh cho biết doanh nghiệp bán gì, bán cho ai, thu tiền theo cách nào và cần nguồn lực gì để thực hiện giao dịch. Tách các nguồn thu chịu tác động bởi yếu tố khác nhau. Doanh thu hàng hóa có thể đổi theo số cửa hàng, số lượt mua và mức chi trung bình. Doanh thu thuê bao phụ thuộc số khách trả phí, tỷ lệ giữ chân và mức phí thực thu. Khi khách trả trước, kỳ nhận tiền có thể khác kỳ ghi doanh thu. Một nguồn thu tăng nhanh vẫn có thể đóng góp ít vào tăng trưởng toàn công ty nếu tỷ trọng ban đầu nhỏ.",
          ),
        ],
        [
          p(
            "Top down and bottom up are cross-checks",
            "Dùng hai cách nhìn để đối chiếu doanh thu",
          ),
          p(
            "A top-down estimate starts with the relevant market and the firm's position in it, such as addressable sales multiplied by achievable market share. A bottom-up estimate starts with operating units, such as locations multiplied by sales per location. Check that both describe the same business and period. Differences can reveal inappropriate boundaries, double counting, capacity constraints or a price and volume mix that is not justified. On the cost side, some expenses move with volume while others are fixed within a range; margins need not rise or fall one for one with revenue.",
            "Cách từ trên xuống bắt đầu từ thị trường liên quan, chẳng hạn lấy doanh thu thị trường có thể phục vụ nhân thị phần có thể đạt. Cách từ dưới lên đi từ quy mô hoạt động, chẳng hạn nhân số cửa hàng với doanh thu bình quân mỗi cửa hàng. Hai cách phải nói về cùng hoạt động và kỳ. Chênh lệch có thể do chọn sai phạm vi, tính trùng, bị giới hạn công suất hoặc giả định cơ cấu giá và lượng chưa có căn cứ. Về chi phí, có khoản thay đổi theo lượng bán và có khoản cố định trong một khoảng công suất; biên lợi nhuận không nhất thiết biến động cùng tỷ lệ với doanh thu.",
          ),
        ],
      ],
    ),
    {
      ...reading(
        "financial-evidence",
        p(
          "Statements, notes and evidence quality",
          "Báo cáo, thuyết minh và độ tin cậy của nguồn",
        ),
        source.financials,
        p(
          "Read the reconciliation from net income to operating cash. Identify how a noncash expense and a balance-sheet movement differ from a cash investment.",
          "Đọc phần đối chiếu lợi nhuận sau thuế với dòng tiền kinh doanh. Phân biệt chi phí không dùng tiền, biến động số dư trên bảng cân đối và khoản đầu tư thực chi.",
        ),
        [
          [
            p(
              "Use each statement for the question it answers",
              "Dùng đúng báo cáo cho câu hỏi cần trả lời",
            ),
            p(
              "The income statement measures recognized revenue and expenses over a period. The balance sheet is a snapshot of assets, obligations and accounting equity. The cash-flow statement groups movements during the period into operating, investing and financing categories under the issuer's reporting rules. Positive operating income does not imply that operating cash is sufficient to fund investment or repay debt. Use the notes to understand recognition policies, commitments, segments and one-time events; do not infer those details from a total alone.",
              "Báo cáo kết quả kinh doanh đo doanh thu và chi phí được ghi nhận trong kỳ. Bảng cân đối kế toán phản ánh tài sản, nợ phải trả và vốn chủ sở hữu tại một thời điểm. Báo cáo lưu chuyển tiền tệ chia dòng tiền trong kỳ thành kinh doanh, đầu tư và tài trợ theo quy tắc báo cáo áp dụng. Lợi nhuận hoạt động dương không có nghĩa dòng tiền kinh doanh đủ để đầu tư hoặc trả nợ. Dùng thuyết minh để hiểu chính sách ghi nhận, cam kết, bộ phận kinh doanh và khoản phát sinh riêng; một dòng tổng không cho biết các chi tiết đó.",
            ),
          ],
          [
            p(
              "Mark the type of evidence",
              "Ghi rõ dữ kiện lấy từ loại nguồn nào",
            ),
            p(
              "Audited numbers and notes have a different role from a press release, management discussion or an analyst estimate. A management explanation is evidence of what management reported, not automatically independent evidence of cause. Record period, denomination and consolidation scope. When fees are collected for a future service, the unearned portion may be a liability until the service is provided; a rise in fees received does not directly equal a rise in recognized operating profit.",
              "Số liệu và thuyết minh đã kiểm toán có vai trò khác thông cáo, phần giải trình của ban điều hành hay ước tính của nhà phân tích. Giải trình xác nhận doanh nghiệp đã nêu cách lý giải nào, không tự chứng minh đó là nguyên nhân. Ghi kỳ, đơn vị tiền và phạm vi hợp nhất. Nếu thu phí trước cho dịch vụ sẽ cung cấp sau, phần chưa thực hiện có thể là nợ phải trả cho đến khi cung cấp dịch vụ. Phí thu bằng tiền tăng không đồng nghĩa lợi nhuận hoạt động ghi nhận tăng đúng bằng số đó.",
            ),
          ],
        ],
      ),
      companion: {
        passage: source.notes,
        focus: p(
          "Find the membership fee policy in Note 1. Explain why the amount received for a membership and the amount recognized in a given period can differ.",
          "Tìm chính sách ghi nhận phí thành viên trong thuyết minh 1. Giải thích vì sao số tiền thu và số ghi vào doanh thu trong một kỳ có thể khác nhau.",
        ),
      },
    },
    reading(
      "ratios",
      p(
        "Comparable growth, margins and common-size statements",
        "So tăng trưởng, biên lợi nhuận và cơ cấu báo cáo theo tỷ lệ",
      ),
      source.ratios,
      p(
        "Use vertical and horizontal analysis to decide whether a question asks for composition, growth or a change in percentage points.",
        "Đọc phần phân tích dọc và ngang. Xác định câu hỏi đang hỏi cơ cấu, tốc độ tăng trưởng hay chênh lệch điểm phần trăm.",
      ),
      [
        [
          p(
            "Ratios require denominators with a meaning",
            "Chọn mẫu số có ý nghĩa",
          ),
          p(
            "Common-size income statements divide each line by revenue to show composition. For example, operating margin is operating income divided by total revenue if that numerator reflects all revenue streams. Horizontal analysis compares the same measure across periods: growth equals (current − prior) ÷ prior when the prior amount is positive. A margin moving from 8% to 10% rises 2 percentage points or 25% relative to the old margin. Report the change in points if the goal is to compare the revenue share rather than the relative growth of a ratio.",
            "Báo cáo kết quả theo tỷ lệ lấy từng khoản chia doanh thu để thấy cơ cấu. Chẳng hạn, nếu lợi nhuận hoạt động bao gồm kết quả của mọi nguồn thu, biên lợi nhuận hoạt động lấy chỉ tiêu đó chia tổng doanh thu. Phân tích theo thời gian so cùng một chỉ tiêu qua các kỳ: tốc độ tăng bằng (kỳ này − kỳ trước) ÷ kỳ trước khi kỳ trước dương. Biên từ 8% lên 10% tăng 2 điểm phần trăm, hoặc tăng 25% so với mức biên cũ. Nếu muốn so phần lợi nhuận trong doanh thu, ghi số điểm phần trăm thay vì tốc độ tăng của bản thân tỷ lệ.",
          ),
        ],
        [
          p(
            "Alignment comes before interpretation",
            "Thống nhất phạm vi trước khi diễn giải",
          ),
          p(
            "Check fiscal length, currency, acquisitions, geography and line definitions before comparing. Dividing sales by weeks adjusts only for fiscal length; it does not match outlets, equalize seasonality, or correct foreign exchange. A comparable-sales metric instead includes only business meeting the issuer's stated criteria and still has limitations. For a zero or negative historical denominator, do not present a percentage growth figure as though it were ordinary positive-base growth; show levels and the absolute change.",
            "Trước khi so, kiểm tra số tuần trong kỳ, đồng tiền, hoạt động mua bán sáp nhập, địa bàn và cách định nghĩa khoản mục. Chia doanh thu cho số tuần chỉ điều chỉnh độ dài kỳ, không giữ nguyên nhóm cửa hàng, không loại mùa vụ và không điều chỉnh tỷ giá. Chỉ tiêu doanh thu trên cơ sở so sánh chỉ lấy phần hoạt động thỏa điều kiện doanh nghiệp quy định, nên cũng có giới hạn. Nếu mẫu số kỳ trước bằng 0 hoặc âm, không trình bày tốc độ phần trăm như khi xuất phát từ mức dương; hãy ghi số từng kỳ và chênh lệch tuyệt đối.",
          ),
        ],
      ],
    ),
    reading(
      "normalize-earnings",
      p(
        "Normalize earnings without discarding inconvenient costs",
        "Điều chỉnh lợi nhuận mà không tùy tiện loại chi phí",
      ),
      source.methods,
      p(
        "Use the limitations of ratios and cross-company comparisons as a check. Separate reported values from the adjustments you, not the textbook, choose to justify.",
        "Đọc phần giới hạn của tỷ số và so sánh giữa doanh nghiệp. Tách số đã công bố khỏi khoản điều chỉnh do người phân tích lựa chọn và phải giải thích.",
      ),
      [
        [
          p(
            "Normalizing is a documented comparison, not a new reported result",
            "Điều chỉnh để so sánh, không phải lập lại số báo cáo",
          ),
          p(
            "A normalized result is an analyst estimate intended to place periods or peers on a comparable basis. Start with the published figure, list each adjustment and its sign, state why it belongs, then show the resulting estimate. Remove gains and costs consistently rather than retaining good surprises and removing bad ones. Match the numerator, denominator and tax basis. An operating-income bridge uses pre-tax operating amounts; if you are adjusting net income, examine the relevant tax effect separately instead of copying the same amounts across.",
            "Kết quả sau điều chỉnh là số nhà phân tích ước tính để đặt các kỳ hoặc doanh nghiệp lên cùng cơ sở so sánh. Bắt đầu từ số công bố, liệt kê từng khoản và dấu cộng trừ, giải thích lý do rồi mới nêu ước tính. Xử lý khoản lãi và chi phí nhất quán, không giữ tin tốt mà loại hết tin xấu. Thống nhất tử số, mẫu số và cơ sở thuế. Bảng điều chỉnh lợi nhuận hoạt động dùng các khoản hoạt động trước thuế; nếu điều chỉnh lợi nhuận sau thuế thì phải xét riêng phần thuế liên quan, không bê nguyên số sang.",
          ),
        ],
        [
          p(
            "A label does not establish that costs will disappear",
            "Tên gọi không chứng minh chi phí sẽ biến mất",
          ),
          p(
            "Review prior filings and the business model before declaring a cost exceptional. Restructuring, depreciation or stock compensation can recur or reflect resources used even when an adjusted metric excludes them. If evidence is mixed, show a baseline that retains the item and another with the proposed adjustment. Keep actual cash payments and future expected payments in their proper schedules. A bridge makes disagreements visible; it does not eliminate uncertainty.",
            "Xem các hồ sơ trước và cách doanh nghiệp vận hành trước khi kết luận một chi phí là bất thường. Tái cơ cấu, khấu hao hoặc trả công bằng cổ phiếu vẫn có thể lặp lại hay phản ánh nguồn lực đã dùng, dù chỉ tiêu điều chỉnh loại các khoản ấy. Nếu bằng chứng chưa rõ, trình bày một phương án giữ khoản mục và một phương án có điều chỉnh. Để tiền đã trả và tiền dự kiến trả ở đúng bảng, đúng kỳ. Bảng đối chiếu giúp người đọc thấy các giả định khác nhau, không làm sự bất định biến mất.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Can an issuer gain revenue and lose market share in the same period?",
        "Doanh thu doanh nghiệp có thể tăng mà thị phần giảm trong cùng kỳ không?",
      ),
      p(
        "Yes. If relevant market sales grow faster than the issuer's sales, its fraction of that total falls. Verify both describe the same market and period.",
        "Có. Nếu doanh thu toàn thị trường liên quan tăng nhanh hơn doanh thu doanh nghiệp thì tỷ trọng của doanh nghiệp giảm. Kiểm tra hai số cùng thị trường và kỳ.",
      ),
    ],
    [
      p(
        "Why could a substitute matter even if it appears in a different industry classification?",
        "Vì sao sản phẩm thay thế vẫn đáng xét dù thuộc mã ngành khác?",
      ),
      p(
        "It meets a similar customer need. An attractive substitute can limit the price incumbent firms can charge even though a classification lists it separately.",
        "Nó đáp ứng nhu cầu gần giống của khách hàng. Nếu lựa chọn thay thế đủ hấp dẫn, doanh nghiệp hiện tại khó tăng giá dù sản phẩm đó được xếp ngành khác.",
      ),
    ],
    [
      p(
        "What would you check if a market-share estimate implied more locations than the firm can open?",
        "Nếu doanh thu suy từ thị phần đòi hỏi mở nhiều cửa hàng hơn khả năng, cần kiểm tra gì?",
      ),
      p(
        "Compare the implied locations and productivity with available sites and plausible sales per location. Revise the obtainable share, capacity or sales mix rather than leaving incompatible assumptions.",
        "So số cửa hàng và năng suất mà dự báo đòi hỏi với địa điểm sẵn có và doanh thu hợp lý trên mỗi cửa hàng. Điều chỉnh thị phần có thể đạt, công suất hoặc cơ cấu bán cho nhất quán.",
      ),
    ],
    [
      p(
        "Why can a fee paid in advance raise cash but not revenue by the same amount?",
        "Vì sao khách trả phí trước làm tiền tăng nhưng doanh thu không tăng đúng bằng số đó?",
      ),
      p(
        "The entity still owes the future service. Under the stated policy, only the earned part is recognized as revenue; the rest is deferred.",
        "Doanh nghiệp còn nghĩa vụ cung cấp dịch vụ. Theo chính sách ghi nhận đã nêu, chỉ phần đã thực hiện mới vào doanh thu; phần còn lại chưa được ghi nhận.",
      ),
    ],
    [
      p(
        "A margin rises from 6% to 9%. How should you describe the increase?",
        "Biên lợi nhuận từ 6% lên 9%. Diễn đạt mức tăng thế nào?",
      ),
      p(
        "The margin rises by three percentage points. Relative to the old margin the increase is 50%, a different statement about the ratio itself.",
        "Biên tăng ba điểm phần trăm. Nếu so tương đối với biên cũ thì tăng 50%; đó là tốc độ tăng của chính tỷ lệ này, không phải chênh lệch điểm phần trăm.",
      ),
    ],
    [
      p(
        "Does dividing annual sales by weeks give same-store sales?",
        "Chia doanh thu năm cho số tuần có ra doanh thu trên cùng nhóm cửa hàng không?",
      ),
      p(
        "No. It controls only the average for period length. You still need a comparable set of stores and matching retail weeks, under a stated definition.",
        "Không. Cách chia chỉ tính bình quân theo độ dài kỳ. Muốn so cùng nhóm cửa hàng còn cần chọn đúng nhóm cửa hàng đủ điều kiện và các tuần tương ứng theo định nghĩa đã nêu.",
      ),
    ],
    [
      p(
        "Why question a restructuring charge called one-time in several annual reports?",
        "Vì sao phải xem lại khoản tái cơ cấu được gọi là một lần trong nhiều báo cáo năm?",
      ),
      p(
        "The pattern suggests the business may routinely incur similar costs. Inspect the underlying events, and show the impact of retaining the cost rather than assuming the label settles it.",
        "Việc lặp lại cho thấy doanh nghiệp có thể thường xuyên chịu chi phí tương tự. Xem từng sự kiện và trình bày kết quả nếu giữ chi phí, không chỉ dựa vào cách gọi.",
      ),
    ],
  ],
  reviewLinks: [source.practice],
  practiceSource: p(
    "In the open companion, try review question 1 on using past performance. State one condition that would make extrapolating especially misleading and connect it to a measure in the filing workshop.",
    "Trong giáo trình mở, thử câu ôn tập số 1 về việc dùng kết quả quá khứ. Nêu một điều kiện khiến kéo dài xu hướng dễ sai, rồi liên hệ với một chỉ tiêu trong bài đọc hồ sơ.",
  ),
};

const { texts, review } = lessonRows(section);
const introduction = (lang: Locale) =>
  [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Define a market and connect a competitive force to a measurable business driver.\n- Use dates, amounts and notes from an issuer filing to compare periods.\n- Explain a reported margin and prepare a separate, defensible normalization bridge.",
        "- Xác định phạm vi thị trường và gắn một sức ép cạnh tranh với yếu tố kinh doanh có thể đo.\n- Dùng ngày, số liệu và thuyết minh trong hồ sơ để so các kỳ.\n- Giải thích biên lợi nhuận công bố và lập bảng điều chỉnh riêng có căn cứ.",
      )[lang],
      lang,
    ),
  ].join("\n\n");

export const securitiesIssuer = {
  id: securityIssuerId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      content: introduction(0),
      contentVi: introduction(1),
      estimatedMinutes: 8,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...lesson }) => ({
      ...lesson,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "filing-workshop",
      title: "Workshop: Compare two fiscal years in Costco's 2024 filing",
      titleVi:
        "Thực hành: So hai năm tài chính trong hồ sơ năm 2024 của Costco",
      content: issuerFilingWorkshop(0),
      contentVi: issuerFilingWorkshop(1),
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "earnings-workshop",
      title: "Workshop: Bridge reported and normalized earnings",
      titleVi:
        "Thực hành: Đối chiếu lợi nhuận báo cáo với lợi nhuận sau điều chỉnh",
      content: issuerNormalizationWorkshop(0),
      contentVi: issuerNormalizationWorkshop(1),
      estimatedMinutes: 25,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
