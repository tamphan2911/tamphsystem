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
  creditComparisonWorkshop,
  durationWorkshop,
} from "./bond-risk-workshops";
import {
  securityBondRiskId,
  securityBondRiskReadings as source,
} from "./textbook";

type Text = ReturnType<typeof p>;
const title = p(
  "Bond sensitivity, credit and issuer comparison",
  "Độ nhạy giá trái phiếu, tín dụng và so sánh bên phát hành",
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
  moduleId: securityBondRiskId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "CFA Institute, Fixed Income Analysis, fifth edition: Chapter 5 for interest-rate risk, Chapter 6 for corporate credit and selected Chapter 10 topics on default and loss severity. The course remains focused on one security or comparison between issuers; portfolio immunization is outside this unit.",
    "CFA Institute, Fixed Income Analysis, ấn bản thứ 5: chương 5 về rủi ro lãi suất, chương 6 về tín dụng doanh nghiệp và một số phần chương 10 về vỡ nợ và mức tổn thất. Phần này tập trung vào từng chứng khoán hoặc so sánh bên phát hành, không đi vào phòng ngừa rủi ro cho cả danh mục.",
  ),
  map: p(
    "Start from the priced cash schedule, then isolate yield risk and understand what the approximation leaves out. Next, examine the resources and obligations of the actual borrower and the priority of the issue you are valuing.",
    "Xuất phát từ lịch tiền đã định giá, tách ảnh hưởng của lợi suất và xem phép xấp xỉ bỏ qua điều gì. Sau đó xem nguồn lực, nghĩa vụ của đúng bên vay và thứ tự ưu tiên của trái phiếu đang định giá.",
  ),
  concepts: [
    reading(
      "duration",
      p(
        "Macaulay duration, modified duration and PVBP",
        "Duration Macaulay, duration điều chỉnh và PVBP",
      ),
      source.duration,
      p(
        "Compare the time measure with the yield sensitivity and money sensitivity. Check the rate basis for converting Macaulay to modified duration.",
        "Phân biệt thước đo thời gian với độ nhạy theo tỷ lệ và theo số tiền. Kiểm tra quy ước lợi suất khi đổi Macaulay sang duration điều chỉnh.",
      ),
      [
        [
          p(
            "One measure describes time; another describes sensitivity",
            "Một đại lượng đo thời gian, đại lượng khác đo độ nhạy",
          ),
          p(
            "Macaulay duration is the present-value-weighted average time to receive fixed cash flows, in years. Modified duration is the negative fractional price derivative with respect to the stated annual yield. With annual effective yield y and annual coupons, divide Macaulay duration by 1 + y. For nominal annual YTM with m compounding periods, and Macaulay measured in years, divide by 1 + y/m. Multiplying the result by a yield change in decimals gives the magnitude of a first-order fractional price move.",
            "Duration Macaulay là thời gian nhận tiền bình quân theo trọng số hiện giá, tính bằng năm. Duration điều chỉnh là độ nhạy tương đối của giá khi thay đổi lợi suất năm, lấy dấu ngược để biểu diễn giá giảm khi lợi suất tăng. Nếu lợi suất hiệu dụng năm là y và trả lãi mỗi năm, chia Macaulay cho 1 + y. Với YTM danh nghĩa năm ghép lãi m kỳ và Macaulay tính bằng năm, chia cho 1 + y/m. Nhân kết quả với mức đổi lợi suất dạng thập phân để ước độ lớn tỷ lệ đổi giá bậc nhất.",
          ),
        ],
        [
          p(
            "Keep basis points and price units distinct",
            "Không nhầm điểm cơ bản với đơn vị giá",
          ),
          p(
            "One basis point is 0.01 percentage points, or 0.0001 in decimal yield. Approximate PVBP is full price × modified duration × 0.0001 and is reported as a positive price-change magnitude. The signed change for a rise is negative for an option-free bond with positive receipts. Using price per 100 gives PVBP per 100, not the sensitivity of the entire position. For a larger exact change, reprice the cash rather than assuming a constant slope.",
            "Một điểm cơ bản bằng 0,01 điểm phần trăm, tức 0,0001 ở dạng thập phân. PVBP xấp xỉ bằng giá đầy đủ × duration điều chỉnh × 0,0001, trình bày dưới dạng độ lớn dương. Với trái phiếu không kèm quyền chọn có tiền nhận dương, nếu lợi suất tăng thì giá đổi theo dấu âm. Giá tính trên 100 mệnh giá cho PVBP trên 100, không phải mức nhạy của cả vị thế. Nếu mức đổi lớn, tính lại giá thay vì giả định độ dốc không đổi.",
          ),
        ],
      ],
    ),
    reading(
      "convexity",
      p(
        "Convexity and the limits of a linear approximation",
        "Độ lồi và giới hạn của xấp xỉ tuyến tính",
      ),
      source.convexity,
      p(
        "Find how the second-order adjustment changes estimated gains and losses under equal-sized shocks.",
        "Xem phần hiệu chỉnh bậc hai làm mức tăng và giảm ước tính thay đổi ra sao khi lợi suất dịch cùng lượng theo hai chiều.",
      ),
      [
        [
          p(
            "Price response curves away from its tangent",
            "Quan hệ giá và lợi suất không phải đường thẳng",
          ),
          p(
            "Yield convexity is the second price derivative divided by price. For an option-free fixed-cash-flow bond with positive receipts it is positive. The approximation is ΔP/P ≈ −Dmod × Δy + ½ × convexity × (Δy)². At equal up and down yield changes, the positive second term makes the estimated price rise larger than the corresponding estimated price decline. The gain from the adjustment is not protection against default or a guarantee of a gain.",
            "Độ lồi theo lợi suất là đạo hàm bậc hai của giá chia cho giá. Với trái phiếu không kèm quyền chọn và dòng tiền cố định dương, độ lồi dương. Công thức xấp xỉ: ΔP/P ≈ −Dmod × Δy + ½ × độ lồi × (Δy)². Khi lợi suất tăng hoặc giảm cùng lượng, số hạng thứ hai dương làm giá tăng khi lợi suất giảm nhiều hơn giá giảm khi lợi suất tăng. Hiệu chỉnh này không bảo vệ khỏi vỡ nợ hay bảo đảm có lời.",
          ),
        ],
        [
          p(
            "Changing the cash schedule changes the risk measure",
            "Đổi lịch tiền thì thước đo rủi ro cũng đổi",
          ),
          p(
            "A callable bond's payments can change with yields because lower rates may make early redemption attractive to the issuer. It need not have positive effective convexity in a given range. Use a scenario-based revaluation that reflects exercise under each curve rather than borrowing the option-free bond formula. Even for fixed cash, a very large shock can make the approximation inaccurate.",
            "Trái phiếu có quyền mua lại trước hạn có thể đổi dòng tiền khi lợi suất đổi, vì lãi suất thấp khiến bên phát hành muốn trả sớm. Trong một khoảng lợi suất, độ lồi hiệu dụng không nhất thiết dương. Hãy định giá lại theo từng đường cong, xét khả năng thực hiện quyền thay vì áp công thức của trái phiếu không kèm quyền chọn. Ngay với dòng tiền cố định, cú sốc lớn vẫn có thể làm xấp xỉ sai nhiều.",
          ),
        ],
      ],
    ),
    reading(
      "curve-risk",
      p(
        "Curve shocks, effective duration and spread risk",
        "Cú sốc đường cong, duration hiệu dụng và rủi ro chênh lệch",
      ),
      source.curve,
      p(
        "Compare a parallel benchmark movement with a change at one maturity. Note when the cash schedule must be re-estimated.",
        "So dịch chuyển song song lãi suất chuẩn với thay đổi ở riêng một kỳ hạn. Ghi nhận khi nào phải dự báo lại lịch tiền.",
      ),
      [
        [
          p(
            "A single yield change hides where the curve moved",
            "Một mức đổi YTM không cho biết đoạn nào đã dịch chuyển",
          ),
          p(
            "Yield duration changes one internal rate while holding promised cash fixed. Curve-based analysis can shift the whole benchmark curve or one segment. An effective-duration approximation is (price with curve down − price with curve up) ÷ (2 × initial full price × size of the shock), re-estimating cash when needed. Key-rate duration focuses on a specified maturity while keeping the rest of the scenario controlled. A twist can affect a long cash flow materially without the same change at short maturities.",
            "Duration theo YTM thay một tỷ suất nội hoàn, giữ tiền cam kết cố định. Phân tích theo đường cong có thể đổi cả đường chuẩn hoặc riêng một đoạn. Duration hiệu dụng xấp xỉ bằng (giá khi đường cong giảm − giá khi đường cong tăng) ÷ (2 × giá đầy đủ ban đầu × độ lớn cú sốc), dự báo lại tiền nếu cần. Duration theo kỳ hạn trọng yếu tập trung vào một mốc và kiểm soát phần còn lại. Đường cong đổi hình có thể làm tiền nhận xa bị ảnh hưởng nhiều mà kỳ hạn ngắn không đổi tương ứng.",
          ),
        ],
        [
          p(
            "Separate benchmark rates from issuer spreads",
            "Tách lãi suất chuẩn khỏi chênh lệch của bên phát hành",
          ),
          p(
            "A change in a corporate bond's yield may reflect benchmark rates, credit spreads or both. A wider spread with unchanged benchmark increases the discount for the issuer in a simple spread scenario. A spread can include credit risk compensation, trading liquidity and option or tax effects; it is not itself a physical default probability. Compare cases using a matched benchmark and consistent quote basis. A yield-based approximation is not a complete decomposition of these drivers.",
            "Lợi suất trái phiếu doanh nghiệp đổi có thể do lãi suất chuẩn, chênh lệch tín dụng hoặc cả hai. Nếu chuẩn giữ nguyên mà chênh lệch tăng, trong kịch bản giản lược tỷ suất chiết khấu của trái phiếu đó sẽ tăng. Chênh lệch có thể gồm phần bù tín dụng, thanh khoản, quyền chọn hoặc thuế; nó không phải xác suất vỡ nợ thực tế. So các trường hợp với mức chuẩn tương đồng và cùng quy ước báo giá. Xấp xỉ theo YTM không tách đầy đủ các nguyên nhân.",
          ),
        ],
      ],
    ),
    reading(
      "credit-loss",
      p(
        "Default probability, loss severity and creditor priority",
        "Xác suất vỡ nợ, mức tổn thất và thứ tự ưu tiên",
      ),
      source.credit,
      p(
        "Separate the probability of default from loss given default. Compare what issuer analysis and the terms of the particular issue each tell you.",
        "Tách xác suất vỡ nợ khỏi tỷ lệ tổn thất khi vỡ nợ. So thông tin từ bên phát hành với thông tin từ điều khoản của từng trái phiếu.",
      ),
      [
        [
          p(
            "Default likelihood and recovery are different estimates",
            "Khả năng vỡ nợ khác số tiền có thể thu hồi",
          ),
          p(
            "Probability of default is assessed for a stated horizon. Loss given default is the fraction of exposure not recovered conditional on default. In a simple one-period example with fixed exposure and recovery fraction of exposure, expected loss equals exposure × default probability × (1 − recovery rate). More detailed estimates allow changing exposure, different recovery times and default paths. Expected loss is neither a worst-case loss nor a market spread.",
            "Xác suất vỡ nợ phải nêu rõ khoảng thời gian. Tỷ lệ tổn thất khi vỡ nợ là phần dư nợ chịu rủi ro không thu được nếu sự kiện vỡ nợ đã xảy ra. Trong bài một kỳ với dư nợ và tỷ lệ thu hồi cố định, tổn thất kỳ vọng bằng dư nợ × xác suất vỡ nợ × (1 − tỷ lệ thu hồi). Mô hình đầy đủ xét dư nợ thay đổi, thời gian thu hồi và nhiều đường dẫn đến vỡ nợ. Tổn thất kỳ vọng không phải số lỗ xấu nhất hay chênh lệch lợi suất trên thị trường.",
          ),
        ],
        [
          p(
            "Read the particular claim",
            "Đọc đúng quyền của trái phiếu đang xét",
          ),
          p(
            "Debt from the same borrower can have different recovery because collateral, ranking and guarantees differ. Check the legal borrower and any guarantee first, then test disposal costs and claims ahead of the bond. A rating summarizes a view of credit, not a promise about default or recovery; issuer and issue ratings need not agree. Do not equate a well-known parent name with an enforceable guarantee.",
            "Cùng bên vay nhưng các trái phiếu có thể thu hồi khác nhau vì tài sản bảo đảm, ưu tiên và bảo lãnh khác nhau. Trước hết kiểm tra pháp nhân vay và điều khoản bảo lãnh, rồi xét chi phí xử lý tài sản và quyền đứng trước trái phiếu. Xếp hạng tóm tắt một đánh giá tín dụng, không cam kết xác suất vỡ nợ hay mức thu hồi; xếp hạng bên phát hành có thể khác từng trái phiếu. Không coi tên công ty mẹ nổi tiếng là bảo lãnh có thể thực thi.",
          ),
        ],
      ],
    ),
    reading(
      "issuer-capacity",
      p(
        "Credit capacity, covenants and refinancing",
        "Khả năng trả nợ, cam kết tài chính và tái cấp vốn",
      ),
      source.issuer,
      p(
        "Read the corporate credit factors and assess capacity independently from collateral and covenants. Identify the numbers needed for a dated debt-service schedule.",
        "Đọc các yếu tố tín dụng doanh nghiệp và xét khả năng tạo tiền riêng với tài sản bảo đảm, điều khoản. Xác định số liệu cần để lập lịch trả nợ theo ngày.",
      ),
      [
        [
          p(
            "Use ratios as diagnostics, not conclusions",
            "Dùng tỷ số để phát hiện vấn đề, không thay kết luận",
          ),
          p(
            "Credit analysis considers capacity to pay, collateral, covenants and borrower behavior. Interest coverage compares EBIT with interest expense over the same period. A leverage ratio such as debt to EBITDA needs a consistent consolidation scope and a defensible earnings denominator. Neither ratio includes a full schedule of principal, restricted cash, commitments or replacement investment. Build a cash model that puts operating receipts and debt amounts against dates, and test lower sales, late collections and a financing shortfall.",
            "Phân tích tín dụng xét khả năng trả nợ, tài sản bảo đảm, cam kết tài chính và cách bên vay thực hiện nghĩa vụ. Hệ số trả lãi lấy EBIT chia chi phí lãi cùng kỳ. Tỷ lệ đòn bẩy như nợ trên EBITDA cần cùng phạm vi hợp nhất và mẫu số có căn cứ. Hai tỷ số đều không thay được lịch trả gốc, tiền bị hạn chế, cam kết và chi thay tài sản. Lập bảng đưa dòng tiền hoạt động và nợ về đúng ngày, rồi thử tiêu thụ giảm, thu chậm và thiếu vốn vay.",
          ),
        ],
        [
          p("Refinancing is conditional", "Tái cấp vốn phụ thuộc điều kiện"),
          p(
            "A covenant is a contractual commitment or restriction. Read the exact definition, threshold, test date and consequence rather than assuming every breach causes immediate default. A credit line provides liquidity only if accessible when needed; verify commitment, conditions and expiry, and model resulting debt service. Contrast ability to make a payment with ability to keep the minimum operating reserve. The issue with stronger creditor protection may still be unattractive at the quoted price; separate credit evidence from the investment conclusion.",
            "Cam kết tài chính là nghĩa vụ hay hạn chế ghi trong hợp đồng. Đọc đúng cách tính, ngưỡng, ngày kiểm tra và hậu quả, không mặc định vi phạm nào cũng lập tức thành vỡ nợ. Hạn mức chỉ hỗ trợ thanh khoản nếu rút được khi cần; kiểm tra cam kết, điều kiện và ngày hết hạn rồi tính tiền trả nợ phát sinh. Phân biệt đủ tiền trả một khoản với đủ giữ dự trữ vận hành tối thiểu. Trái phiếu bảo vệ chủ nợ tốt hơn vẫn có thể không hấp dẫn ở mức giá báo; cần tách đánh giá tín dụng khỏi kết luận đầu tư.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Why are Macaulay and modified duration not interchangeable?",
        "Vì sao không dùng Macaulay và duration điều chỉnh thay cho nhau?",
      ),
      p(
        "Macaulay weights cash dates. Modified duration adjusts that measure for the yield convention to estimate price sensitivity.",
        "Macaulay bình quân thời điểm có trọng số. Duration điều chỉnh quy đổi đại lượng đó theo lợi suất để ước độ nhạy giá.",
      ),
    ],
    [
      p(
        "How do you write a 40 basis point yield increase in the duration formula?",
        "Tăng lợi suất 40 điểm cơ bản thì nhập bao nhiêu vào công thức duration?",
      ),
      p(
        "Use +0.004. Forty basis points are 0.40 percentage points, not 40%.",
        "Dùng +0,004. Bốn mươi điểm cơ bản bằng 0,40 điểm phần trăm, không phải 40%.",
      ),
    ],
    [
      p(
        "Why can a callable bond respond differently from an option-free bond when rates fall?",
        "Vì sao khi lãi suất giảm, trái phiếu có thể bị mua lại sớm phản ứng khác trái phiếu không kèm quyền chọn?",
      ),
      p(
        "The issuer may call sooner, changing the cash schedule and limiting the price gain.",
        "Bên phát hành có thể mua lại sớm, làm đổi lịch tiền và giới hạn mức tăng giá.",
      ),
    ],
    [
      p(
        "Does a larger corporate yield spread always mean the benchmark rate rose?",
        "Chênh lệch trái phiếu doanh nghiệp lớn hơn có luôn nghĩa là lãi suất chuẩn tăng không?",
      ),
      p(
        "No. It is a relative measure; the spread can widen even when the benchmark is unchanged.",
        "Không. Đây là đại lượng tương đối; chênh lệch có thể tăng khi chuẩn giữ nguyên.",
      ),
    ],
    [
      p(
        "Can two issues of the same corporate borrower have different losses in default?",
        "Hai trái phiếu cùng một bên vay có thể chịu tổn thất khác khi vỡ nợ không?",
      ),
      p(
        "Yes. Collateral, guarantees and seniority can change recovery for each claim.",
        "Có. Tài sản bảo đảm, bảo lãnh và ưu tiên có thể làm số thu hồi khác nhau.",
      ),
    ],
    [
      p(
        "Why can a business with high interest coverage still have a principal payment problem?",
        "Vì sao hệ số trả lãi cao mà vẫn có thể thiếu tiền trả gốc?",
      ),
      p(
        "The ratio measures interest against earnings, not when cash, principal, investment and refinancing needs occur.",
        "Tỷ số so lãi vay với lợi nhuận, không cho biết ngày thu tiền, trả gốc, chi đầu tư hay cần vay lại.",
      ),
    ],
    [
      p(
        "What must be true before a committed credit line counts in the stressed cash schedule?",
        "Điều kiện nào cần thỏa trước khi tính hạn mức cam kết vào dòng tiền khi bị sốc?",
      ),
      p(
        "It must remain available and drawable in time under the stress assumptions. Include the resulting service and covenant effect.",
        "Hạn mức phải còn hiệu lực và rút kịp trong kịch bản xấu. Tính cả nghĩa vụ phát sinh và ảnh hưởng đến cam kết tài chính.",
      ),
    ],
  ],
  reviewLinks: [source.practice],
  practiceSource: p(
    "Try the OpenStax Chapter 6 problem on Jamilah's interest coverage. State two further numbers needed to check whether the borrower can repay debt principal next year.",
    "Thử bài chương 6 OpenStax tính hệ số trả lãi của Jamilah. Nêu thêm hai số liệu cần có để xem bên vay trả được gốc năm sau không.",
  ),
};

const { texts, review } = lessonRows(section);
const intro = (lang: Locale) =>
  [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Approximate rate sensitivity and compare with exact repricing.\n- Distinguish benchmark, spread, default and recovery risk.\n- Compare two issuers using dated debt service and financing conditions rather than one ratio.",
        "- Ước độ nhạy giá rồi so với kết quả tính lại chính xác.\n- Phân biệt rủi ro lãi suất chuẩn, chênh lệch, vỡ nợ và thu hồi.\n- So hai bên phát hành theo lịch trả nợ và điều kiện tài trợ, không dựa vào một tỷ số.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
export const securitiesBondRisk = {
  id: securityBondRiskId,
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
      key: "duration-workshop",
      title: "Workshop: Compare duration and convexity with exact repricing",
      titleVi: "Thực hành: So duration và độ lồi với giá tính lại chính xác",
      content: durationWorkshop(0),
      contentVi: durationWorkshop(1),
      estimatedMinutes: 35,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "credit-workshop",
      title: "Workshop: Compare borrowers under the same cash shock",
      titleVi: "Thực hành: So hai bên vay dưới cùng cú sốc dòng tiền",
      content: creditComparisonWorkshop(0),
      contentVi: creditComparisonWorkshop(1),
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
