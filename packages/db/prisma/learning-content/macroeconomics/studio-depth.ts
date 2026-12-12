import type { Extension } from "./inherited-depth-extensions";
import { comparison, n, p, row } from "./textbook-reading-depth-model";

type Text = ReturnType<typeof p>;
export function studio(
  title: Text,
  theory: Text,
  contrast: Text,
  rows: readonly (readonly [Text, Text, Text])[],
  caption: Text,
  practice: Extension["practice"],
): Extension {
  return {
    title,
    theory,
    contrast,
    practice,
    figure: comparison(
      title,
      p("Comparison", "Phép so"),
      [
        p("Condition or input", "Điều kiện hay đầu vào"),
        p("Interpretation", "Cách hiểu"),
      ],
      rows.map(([label, input, result]) => row(label, input, result)),
      caption,
    ),
  };
}

export const macroStudioDepth = {
  "overview-study-studios-v1-macro-gap-reading": studio(
    p(
      "Two rates can use the same output and different benchmarks",
      "Hai tỷ lệ cùng dùng sản lượng hiện tại nhưng khác mốc",
    ),
    p(
      "Growth uses actual output in two periods, while the output gap uses actual and sustainable output in the same period. The former asks how fast production is changing; the latter asks how far it is from estimated capacity. Potential output can itself rise as capital or productivity improves, and estimated potential can be revised without any change in measured actual production.",
      "Tăng trưởng dùng sản lượng thực tế của hai kỳ, còn khoảng cách sản lượng so sản lượng thực tế với tiềm năng trong cùng kỳ. Chỉ tiêu đầu hỏi sản xuất đổi nhanh thế nào; chỉ tiêu sau hỏi sản lượng cách năng lực bền vững ước tính bao xa. Sản lượng tiềm năng có thể tăng khi vốn hay năng suất cải thiện và mức ước tính có thể được sửa mà không đổi sản lượng thực tế.",
    ),
    p(
      "In the lab, hold current GDP fixed and change estimated potential to see a change in the gap without a change in production.",
      "Trong bài tương tác, giữ GDP hiện tại rồi đổi tiềm năng ước tính để thấy khoảng cách đổi dù sản lượng không đổi.",
    ),
    [
      [
        p("Across dates", "Qua hai kỳ"),
        n("Actual 930 → 960"),
        p("Growth ≈ 3.23%", "Tăng trưởng ≈ 3,23%"),
      ],
      [
        p("At the latest date", "Tại kỳ hiện tại"),
        n("Actual 960; potential 1,000"),
        p("Gap = −4%", "Khoảng cách = −4%"),
      ],
    ],
    p(
      "Use the previous actual level for growth and same-period potential as the denominator for the gap.",
      "Lấy sản lượng thực kỳ trước làm mẫu số tăng trưởng; lấy tiềm năng cùng kỳ làm mẫu số khoảng cách.",
    ),
    [
      p(
        "Does +3% growth imply a positive output gap?",
        "Tăng trưởng +3% có nghĩa khoảng cách sản lượng dương không?",
      ),
      p(
        "No. Growth compares dates; the gap depends on current potential.",
        "Không. Tăng trưởng so hai kỳ; khoảng cách tùy mức tiềm năng hiện tại.",
      ),
    ],
  ),
  "overview-study-studios-v1-macro-stocks-reading": studio(
    p(
      "Connect a stock to transactions over the reporting period",
      "Nối số dư với giao dịch trong kỳ báo cáo",
    ),
    p(
      "A start-of-year and end-of-year balance use units of currency at two dates. Transactions accumulate over the year. Their net effect explains the change only if valuation and coverage are unchanged. The reported closing stock can include revaluation of items already held, so a change in a stock is not always a new cash flow.",
      "Số dư đầu và cuối năm đo bằng đơn vị tiền tại hai ngày. Các giao dịch cộng dồn trong năm. Tác động ròng của chúng chỉ giải thích hết biến động nếu giá trị và phạm vi đo không đổi. Số dư cuối kỳ có thể gồm định giá lại khoản đã có, nên số dư đổi không luôn là dòng tiền mới.",
    ),
    p(
      "In the exercise, label beginning balance, period addition and period subtraction before using the end-balance equation.",
      "Trong bài tập, ghi rõ số dư đầu kỳ, khoản cộng và khoản trừ trong kỳ trước khi dùng phương trình số cuối kỳ.",
    ),
    [
      [
        p("Closing minus opening", "Cuối kỳ trừ đầu kỳ"),
        n("54 − 50"),
        p("Stock change +4", "Số dư tăng 4"),
      ],
      [
        p("New net borrowing", "Vay ròng mới"),
        n("+6"),
        p("Period flow", "Luồng trong kỳ"),
      ],
      [
        p("Other adjustment", "Điều chỉnh khác"),
        n("−2"),
        p(
          "A valuation change can offset borrowing.",
          "Định giá có thể bù bớt phần vay mới.",
        ),
      ],
    ],
    p("The reconciliation gives +6 − 2 = +4.", "Đối chiếu cho +6 − 2 = +4."),
    [
      p(
        "If borrowing is zero, must a foreign-currency debt balance in domestic units stay fixed?",
        "Nếu không vay thêm, giá trị nội tệ của nợ ngoại tệ có chắc không đổi?",
      ),
      p(
        "No. Exchange-rate changes can revalue the debt.",
        "Không. Tỷ giá có thể làm giá trị quy đổi đổi.",
      ),
    ],
  ),
  "measurement-study-studios-v1-macro-deflate-reading": studio(
    p(
      "Convert a nominal amount using the matching price basis",
      "Quy đổi khoản danh nghĩa theo cơ sở giá phù hợp",
    ),
    p(
      "An index expresses a price level relative to a reference, not in monetary units. Divide the nominal amount by the ratio of the current index to its base. For nominal GDP, use the GDP price measure with the same coverage and reference. For household purchasing power, an appropriate consumer index can be the relevant comparator. Changes in index scale from base 100 to another base do not matter if both index values are converted consistently.",
      "Chỉ số biểu diễn mức giá so với mốc, không tính bằng đơn vị tiền. Lấy khoản danh nghĩa chia cho tỷ số giữa chỉ số hiện tại và chỉ số gốc. Với GDP danh nghĩa, dùng chỉ số giá GDP cùng phạm vi và cơ sở. Khi đo sức mua hộ, có thể cần chỉ số giá tiêu dùng phù hợp. Đổi mốc 100 sang thang khác không làm đổi kết quả nếu quy đổi nhất quán cả hai giá trị chỉ số.",
    ),
    p(
      "Use a ratio, not the index-point change. At an index below the base, the real value is greater than the nominal value in base purchasing units.",
      "Dùng tỷ số, không dùng phần tăng theo điểm chỉ số. Nếu chỉ số dưới mốc, giá trị thực quy theo sức mua gốc lớn hơn giá trị danh nghĩa.",
    ),
    [
      [p("Index above base", "Chỉ số trên mốc"), n("1,320 / 1.10"), n("1,200")],
      [
        p(
          "Same nominal, higher index",
          "Danh nghĩa giữ nguyên, chỉ số cao hơn",
        ),
        n("1,320 / 1.20"),
        n("1,100"),
      ],
    ],
    p(
      "Higher prices imply less real output when nominal GDP is held fixed.",
      "Giá cao hơn hàm ý sản lượng thực thấp hơn khi GDP danh nghĩa giữ nguyên.",
    ),
    [
      p(
        "Would dividing by 110 directly be correct when the index is based at 100?",
        "Chỉ số có mốc 100 thì chia trực tiếp cho 110 có đúng không?",
      ),
      p(
        "No. Divide by 110/100, not by 110.",
        "Không. Chia cho 110/100 chứ không chia cho 110.",
      ),
    ],
  ),
  "measurement-study-studios-v1-macro-participation-reading": studio(
    p(
      "Follow the person across labor-market categories",
      "Theo dõi người lao động chuyển giữa các nhóm",
    ),
    p(
      "Employment, unemployment and nonparticipation are mutually exclusive survey categories at one date. Moving an unemployed person into a job lowers the unemployment numerator but keeps the labor force the same. Moving that person out of the labor force lowers both the numerator and its denominator. These transitions can both push measured unemployment down, but their employment and participation effects differ.",
      "Có việc, thất nghiệp và ngoài lực lượng lao động là các nhóm không trùng nhau ở cùng thời điểm. Một người thất nghiệp tìm được việc làm tử số thất nghiệp giảm nhưng lực lượng lao động không đổi. Nếu người đó rời lực lượng, cả tử số và mẫu số cùng giảm. Hai chuyển đổi có thể cùng kéo tỷ lệ thất nghiệp xuống, nhưng ảnh hưởng lên việc làm và tham gia khác nhau.",
    ),
    p(
      "Check headcounts first, then calculate three rates using the appropriate denominators.",
      "Kiểm tra số người trước, rồi tính ba tỷ lệ theo mẫu số thích hợp.",
    ),
    [
      [
        p("Unemployed → employed", "Thất nghiệp → có việc"),
        p("E +1, U −1", "E +1, U −1"),
        p("Labor force unchanged", "Lực lượng giữ nguyên"),
      ],
      [
        p("Unemployed → outside", "Thất nghiệp → ra ngoài lực lượng"),
        p("E unchanged, U −1", "E không đổi, U −1"),
        p("Labor force falls by one", "Lực lượng giảm một"),
      ],
    ],
    p(
      "A falling headline rate is not enough to distinguish these paths.",
      "Tỷ lệ thất nghiệp giảm không đủ để phân biệt hai hướng này.",
    ),
    [
      p(
        "Which rate differs across the two transitions if the eligible population is fixed?",
        "Nếu dân số đủ điều kiện cố định, tỷ lệ nào khác giữa hai chuyển đổi?",
      ),
      p(
        "Participation falls only in the second case; the employment-to-population ratio rises only in the first.",
        "Tham gia chỉ giảm ở trường hợp thứ hai; có việc trên dân số chỉ tăng ở trường hợp thứ nhất.",
      ),
    ],
  ),
  "expenditure-study-studios-v1-macro-inventory-reading": studio(
    p(
      "Read the unexpected inventory change against plans",
      "Đọc thay đổi tồn kho ngoài kế hoạch so với dự định",
    ),
    p(
      "Planned purchases include specified planned inventory accumulation. If demand for current output differs from what firms anticipated, the realized inventory change can differ from that plan. Recorded output still equals recorded expenditure because the actual inventory investment appears in the accounts. The relevant economic signal is the surprise, not the accounting residual itself.",
      "Khoản mua dự kiến đã tính phần tích kho có kế hoạch. Nếu cầu đối với sản lượng hiện tại khác dự báo của doanh nghiệp, tồn kho thực tế có thể đổi khác kế hoạch. Sản lượng ghi nhận vẫn bằng chi tiêu ghi nhận vì đầu tư tồn kho thực được đưa vào tài khoản. Tín hiệu kinh tế quan trọng là phần bất ngờ, không phải sự cân bằng số học của kế toán.",
    ),
    p(
      "When the exercise gives total planned expenditure, do not add planned inventory a second time before comparing it with output.",
      "Khi đề cho tổng chi tiêu dự kiến, đừng cộng phần tồn kho có kế hoạch lần nữa trước khi so với sản lượng.",
    ),
    [
      [
        p("Below the 45-degree line", "Dưới đường 45 độ"),
        p("Plans below output", "Dự định chi dưới sản lượng"),
        p("Unintended accumulation", "Tích kho ngoài ý muốn"),
      ],
      [
        p("Above the 45-degree line", "Trên đường 45 độ"),
        p("Plans above output", "Dự định chi trên sản lượng"),
        p(
          "Unintended depletion if buyers can be served",
          "Kho giảm ngoài ý muốn nếu còn hàng bán",
        ),
      ],
    ],
    p(
      "Define the sign as output minus planned spending.",
      "Quy ước dấu bằng sản lượng trừ chi tiêu dự kiến.",
    ),
    [
      p(
        "What if output is 100 and planned expenditure is 105?",
        "Nếu sản lượng là 100 và chi dự kiến là 105 thì sao?",
      ),
      p(
        "The surprise is −5 as demand runs ahead of output. Firms may raise output under the model's assumptions.",
        "Phần ngoài kế hoạch là −5 vì cầu vượt sản lượng. Doanh nghiệp có thể tăng sản xuất theo giả định mô hình.",
      ),
    ],
  ),
  "expenditure-study-studios-v1-macro-leakage-reading": studio(
    p(
      "Follow the marginal spending round through tax and imports",
      "Theo dõi vòng chi tăng thêm qua thuế và nhập khẩu",
    ),
    p(
      "If t is the marginal tax rate on total income, each extra unit leaves 1 − t in household disposable income. Households spend c of that, and m of the additional total income is assumed to buy imports. For the given definition of m, the domestic expenditure slope is c(1 − t) − m. If the source uses an import share of disposable income instead, convert the base before substituting.",
      "Nếu t là thuế suất cận biên theo tổng thu nhập, mỗi đơn vị tăng thêm để lại 1 − t thu nhập khả dụng. Hộ chi tỷ lệ c của khoản này, và đề giả định m của thu nhập tổng tăng thêm dùng mua hàng nhập. Theo định nghĩa đó, độ dốc chi trong nước là c(1 − t) − m. Nếu nguồn khác dùng tỷ lệ nhập trên thu nhập khả dụng, cần đổi cơ sở trước khi thay số.",
    ),
    p(
      "The multiplier includes later rounds as well as the initial injection. Changing the slope does not directly change the initial purchase.",
      "Số nhân tính cả các vòng sau và khoản chi ban đầu. Độ dốc đổi không trực tiếp làm đổi khoản chi mua đầu.",
    ),
    [
      [
        p("More tax leakage", "Rò rỉ thuế lớn hơn"),
        p("Higher t", "t lớn hơn"),
        p(
          "Less disposable income per extra unit",
          "Thu nhập khả dụng tăng ít hơn",
        ),
      ],
      [
        p("More import leakage", "Rò rỉ nhập khẩu lớn hơn"),
        p("Higher m", "m lớn hơn"),
        p("Less domestic demand per round", "Cầu trong nước mỗi vòng ít hơn"),
      ],
    ],
    p(
      "Both lower the multiplier when the other assumptions hold.",
      "Cả hai làm số nhân giảm khi giữ những giả định khác.",
    ),
    [
      p(
        "If c(1 − t) = 0.7 and m = 0.2, what is the multiplier?",
        "Nếu c(1 − t) = 0,7 và m = 0,2, số nhân là bao nhiêu?",
      ),
      p(
        "The slope is 0.5, so 1/(1 − 0.5) = 2.",
        "Độ dốc bằng 0,5, nên 1/(1 − 0,5) = 2.",
      ),
    ],
  ),
  "fiscal-study-studios-v1-macro-primary-reading": studio(
    p(
      "Use a common sign when reading primary and overall balances",
      "Dùng cùng quy ước dấu cho cán cân sơ cấp và tổng thể",
    ),
    p(
      "Under the surplus-positive convention, subtract non-interest spending from revenue to find the primary balance. Then subtract interest to obtain the overall balance. The primary figure describes budget resources before servicing existing debt. It is not a cyclically adjusted balance; economic conditions can change tax receipts and transfers even without a new policy.",
      "Theo quy ước thặng dư dương, lấy thu trừ chi không gồm lãi để tính cán cân sơ cấp. Sau đó trừ chi lãi để ra cán cân tổng thể. Chỉ tiêu sơ cấp cho biết nguồn lực ngân sách trước khi trả lãi nợ cũ. Nó không phải cán cân điều chỉnh chu kỳ; kinh tế đổi có thể làm thu thuế và chuyển giao đổi dù không có chính sách mới.",
    ),
    p(
      "A primary surplus can coexist with an overall deficit. A primary deficit and an overall deficit cannot be compared as magnitudes unless their sign conventions match.",
      "Thặng dư sơ cấp có thể đi cùng bội chi tổng thể. Khi so quy mô bội chi sơ cấp và tổng thể, phải dùng nhất quán quy ước dấu.",
    ),
    [
      [p("Primary result", "Kết quả sơ cấp"), n("105 − 100"), n("+5")],
      [p("Overall result", "Kết quả tổng thể"), n("+5 − 8"), n("−3")],
    ],
    p(
      "Interest of 8 explains the gap between these measures.",
      "Chi lãi 8 giải thích phần chênh giữa hai chỉ tiêu.",
    ),
    [
      p(
        "If interest falls by 2 while revenue and other spending stay fixed, which balance improves?",
        "Nếu lãi giảm 2 còn thu và chi khác giữ nguyên, cán cân nào cải thiện?",
      ),
      p(
        "The overall balance improves by 2. The primary balance excludes interest and does not change.",
        "Cán cân tổng thể cải thiện 2. Sơ cấp loại lãi nên không đổi.",
      ),
    ],
  ),
  "fiscal-study-studios-v1-macro-stabilizer-reading": studio(
    p(
      "Measure the cushion created by an unchanged tax rule",
      "Đo phần đệm do quy định thuế giữ nguyên",
    ),
    p(
      "A proportional income tax makes disposable income move less than pre-tax income, as long as the marginal rate is between zero and one. When income falls, taxes fall under the unchanged rule and absorb part of the shock. This reduces the change in consumption for a given marginal propensity to consume. Automatic stabilization concerns what changes without legislative action, not whether the government separately announces a response.",
      "Thuế thu nhập tỷ lệ làm thu nhập khả dụng đổi ít hơn thu nhập trước thuế khi thuế suất cận biên nằm giữa 0 và 1. Khi thu nhập giảm, số thuế tự giảm theo quy định cũ và bù một phần cú sốc. Với cùng khuynh hướng tiêu dùng cận biên, tiêu dùng vì vậy đổi ít hơn. Ổn định tự động xét phần biến động không cần sửa luật, không phụ thuộc chính phủ có công bố thêm biện pháp hay không.",
    ),
    p(
      "The immediate cushion is not the final change in total output. Later spending rounds require the expenditure model and additional assumptions.",
      "Phần đệm tức thời chưa phải biến động tổng sản lượng cuối cùng. Các vòng chi về sau cần mô hình chi tiêu và giả định bổ sung.",
    ),
    [
      [
        p("Income shock", "Cú sốc thu nhập"),
        n("−100"),
        p("Pre-tax change", "Thay đổi trước thuế"),
      ],
      [
        p("Tax response at 20%", "Thuế phản ứng 20%"),
        n("−20"),
        p("Taxes owed fall automatically", "Thuế phải nộp tự giảm"),
      ],
      [
        p("Disposable income", "Thu nhập khả dụng"),
        n("−80"),
        p("The loss is partly cushioned", "Mức giảm được bù một phần"),
      ],
    ],
    p(
      "Tax liability and disposable income must have their own signs.",
      "Nghĩa vụ thuế và thu nhập khả dụng phải ghi dấu riêng.",
    ),
    [
      p(
        "If MPC out of disposable income is 0.75 here, what is the consumption change?",
        "Nếu khuynh hướng tiêu dùng từ thu nhập khả dụng bằng 0,75, tiêu dùng đổi bao nhiêu?",
      ),
      p(
        "Consumption falls by 60 because 0.75 × (−80) = −60.",
        "Tiêu dùng giảm 60 vì 0,75 × (−80) = −60.",
      ),
    ],
  ),
};
