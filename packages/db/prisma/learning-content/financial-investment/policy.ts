import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { policyPractice, policyWorkshop } from "./policy-workshops";
import {
  investmentPolicyId,
  investmentPolicyReadings as sources,
} from "./textbook";

const introduction = "introduction";
const concept = (
  key: string,
  title: Concept["title"],
  passage: Concept["passage"],
  focus: Concept["focus"],
  theory: Concept["theory"],
): Concept => ({
  key,
  after: introduction,
  title,
  passage,
  passageHeading: p("Assigned reading", "Tài liệu đọc"),
  focus,
  theory,
});

const section: TextbookSection = {
  moduleId: investmentPolicyId,
  introKey: introduction,
  coreKeys: [],
  bookRange: p(
    "Bodie, Kane, and Marcus, Investments, eleventh edition: §28.1 (pp. 932–936) on the decision process and objectives, §28.2 (pp. 937–939) on constraints, and §28.3 (pp. 939–941) on the policy statement. Read Chapters 1–4 selectively if you need to review instruments or trading. The assigned English-language companion readings are available separately; no purchase is required.",
    "Bodie, Kane và Marcus, Investments, ấn bản thứ 11: mục 28.1 (tr. 932–936) về quy trình và mục tiêu đầu tư, mục 28.2 (tr. 937–939) về ràng buộc, mục 28.3 (tr. 939–941) về văn bản chính sách đầu tư. Có thể xem chương 1–4 để ôn công cụ tài chính và giao dịch. Các tài liệu đọc kèm bằng tiếng Anh mở được riêng, không cần mua giáo trình.",
  ),
  map: p(
    "Start by defining whose resources are invested and why. Then separate the required return from the ability to withstand losses, put cash deadlines in the mandate, and choose a comparison that was known before results. You should be able to explain why a portfolio with a higher forecast can still be unsuitable. Basic statistics and Securities Analysis are recommended; no actual brokerage account or programming is needed.",
    "Trước hết, xác định nguồn tiền của ai và đầu tư để làm gì. Tiếp đó, tách mục tiêu sinh lời khỏi khả năng chịu lỗ, ghi ngày phải chi tiền vào chính sách và chọn chuẩn so sánh trước khi biết kết quả. Sau chương này, bạn giải thích được vì sao phương án có mức sinh lời dự báo cao hơn vẫn có thể không phù hợp. Nên biết thống kê cơ bản và đã học Phân tích chứng khoán. Không cần tài khoản giao dịch hay lập trình.",
  ),
  concepts: [
    concept(
      "mandate",
      p(
        "The portfolio, the mandate and the decision process",
        "Danh mục, nhiệm vụ đầu tư và quy trình ra quyết định",
      ),
      sources.planning,
      p(
        "In the introduction, find the relationship between an investment policy statement and strategic asset allocation. Explain which is decided first and why.",
        "Trong phần giới thiệu, tìm đoạn nối văn bản chính sách đầu tư với phân bổ tài sản dài hạn. Giải thích việc nào cần làm trước và vì sao.",
      ),
      [
        [
          p(
            "A portfolio has a purpose beyond the value of each position",
            "Danh mục phải phục vụ mục đích chung",
          ),
          p(
            "A position is one holding, such as a bond. A portfolio is a defined collection of holdings managed together for a particular investor or pool of money. Specify which assets, liabilities and cash flows belong to that pool before interpreting weights or results. A well-priced security can still be a poor fit: it might increase exposure to the same industries the investor already holds, or take too long to sell before a payment.",
            "Một khoản nắm giữ có thể là một lô trái phiếu. Danh mục là tập hợp các khoản được quản lý chung cho một nhà đầu tư hoặc một quỹ xác định. Trước khi đọc tỷ trọng và kết quả, hãy xác định tài sản, nghĩa vụ và dòng tiền nào thuộc quỹ đó. Chứng khoán có giá hấp dẫn vẫn có thể không phù hợp nếu làm danh mục phụ thuộc thêm vào ngành đã nắm nhiều, hoặc không bán kịp trước ngày chi tiền.",
          ),
        ],
        [
          p("From purpose to implementation", "Từ mục đích đến cách thực hiện"),
          p(
            "The mandate says what the manager is responsible for, which limits apply, and who can make or approve decisions. The investment policy statement (IPS) records it in actionable form. Plan by translating funding needs and limits into a long-term mix; implement through eligible instruments, managers and trades; then compare results and risk with the original plan. Feedback may prompt rebalancing or review. It does not authorize quietly rewriting the limits.",
            "Nhiệm vụ đầu tư nêu người quản lý chịu trách nhiệm về việc gì, phải giữ giới hạn nào và ai có quyền quyết định. Văn bản chính sách đầu tư (IPS) ghi các yêu cầu đó đủ cụ thể để thực hiện. Giai đoạn lập kế hoạch chuyển nhu cầu chi tiền và giới hạn rủi ro thành cơ cấu tài sản dài hạn. Sau khi chọn công cụ và giao dịch trong phạm vi cho phép, hãy đối chiếu kết quả và rủi ro với kế hoạch ban đầu. Kết quả có thể dẫn đến cân đối lại danh mục hoặc xem xét chính sách, chứ không cho phép tự ý đổi giới hạn.",
          ),
        ],
      ],
    ),
    concept(
      "objectives",
      p(
        "Set a return objective and a risk test",
        "Đặt mục tiêu sinh lời và cách kiểm tra rủi ro",
      ),
      sources.objectives,
      p(
        "Read the definitions of realized return and volatility. In your own words, contrast the standard deviation of past returns with a floor on cash at a future payment date.",
        "Đọc phần về tỷ suất thực tế và độ biến động. Tự giải thích vì sao độ lệch chuẩn của tỷ suất quá khứ khác số tiền tối thiểu phải có vào ngày chi trả.",
      ),
      [
        [
          p(
            "State the basis of every return figure",
            "Nêu rõ cơ sở của từng tỷ suất",
          ),
          p(
            "A return objective describes a desired or required outcome, such as preserving purchasing power after costs over a given horizon. An expected return is a forecast under a set of assumptions. A realized return describes what actually happened. Compare figures only after aligning horizon, currency, inflation treatment and fees. If a nominal yearly return is 6% and inflation is 3%, the exact real return is 1.06/1.03 − 1, about 2.91%, before any costs not already included.",
            "Mục tiêu sinh lời nói rõ kết quả muốn hoặc cần đạt, chẳng hạn giữ sức mua sau phí trong một thời hạn xác định. Tỷ suất kỳ vọng là dự báo theo các giả định; tỷ suất thực tế là kết quả đã xảy ra. Trước khi so, hãy thống nhất thời hạn, đồng tiền, cách xử lý lạm phát và phí. Nếu tỷ suất danh nghĩa năm là 6% và lạm phát 3%, tỷ suất thực chính xác bằng 1,06 chia 1,03 rồi trừ 1, xấp xỉ 2,91% trước các khoản phí chưa tính.",
          ),
        ],
        [
          p(
            "Define the harm that matters",
            "Xác định tổn thất nào đáng quan tâm",
          ),
          p(
            "Volatility measures how spread out returns are, up and down. A scenario-loss rule asks whether the portfolio stays above a threshold if a specified set of returns occurs. It does not tell you the probability of that outcome or guarantee a maximum loss. A payment-shortfall rule asks whether money is available on a date. A portfolio can satisfy a volatility limit yet fail to meet a cash date; specify all tests that are essential, not just one number.",
            "Độ biến động đo mức phân tán của tỷ suất, cả tăng lẫn giảm. Giới hạn lỗ theo kịch bản kiểm tra danh mục có vượt mức lỗ cho phép nếu đúng tình huống giả định xảy ra hay không. Nó không cho biết xác suất và không bảo đảm danh mục sẽ không bao giờ lỗ hơn. Ràng buộc chi trả lại hỏi có đủ tiền vào một ngày cụ thể không. Danh mục có thể đạt giới hạn biến động mà vẫn không đủ tiền đúng hạn; cần ghi riêng từng phép kiểm quan trọng.",
          ),
        ],
      ],
    ),
    concept(
      "constraints",
      p(
        "Ability to take risk and binding constraints",
        "Khả năng chịu rủi ro và các ràng buộc bắt buộc",
      ),
      sources.suitability,
      p(
        "In Compliance Practices, identify liquidity, expected cash flows, investable funds and horizon. For each, give an observable fact that would force a review.",
        "Ở phần Compliance Practices, tìm các mục về thanh khoản, dòng tiền dự kiến, nguồn vốn đầu tư và thời hạn. Với mỗi mục, nêu một dấu hiệu cụ thể buộc phải xem lại chính sách.",
      ),
      [
        [
          p(
            "Willingness does not fund obligations",
            "Chấp nhận rủi ro không đồng nghĩa có khả năng chịu lỗ",
          ),
          p(
            "Willingness to take risk describes how the investor feels about uncertainty and losses. Risk capacity depends on what the investor can absorb without failing to meet obligations. A near-term grant or payroll date may tighten capacity even for an investor who is comfortable with market swings. If the two disagree, do not take more risk simply because the investor says they can tolerate it. Verify the obligations, quantify the exposure and agree on a consistent policy.",
            "Mức sẵn lòng chịu rủi ro phản ánh thái độ của nhà đầu tư trước bất định và thua lỗ. Khả năng chịu rủi ro phụ thuộc vào mức lỗ có thể chịu mà vẫn thực hiện được cam kết. Một khoản tài trợ hoặc kỳ trả lương sắp đến có thể làm khả năng đó giảm dù nhà đầu tư không ngại thị trường lên xuống. Khi hai yếu tố không khớp, không tăng rủi ro chỉ vì nhà đầu tư nói họ chấp nhận được. Hãy xác minh nghĩa vụ, lượng hóa ảnh hưởng và thống nhất lại chính sách.",
          ),
        ],
        [
          p(
            "A binding rule is a filter",
            "Ràng buộc bắt buộc là điều kiện để được xét",
          ),
          p(
            "A high return forecast does not compensate for violating a binding limit. List dated cash needs, eligible investments, concentration limits, currency exposure, and applicable tax, legal or contractual restrictions. Separate minimum spendable cash from the market value of assets that might need time to sell. State who may approve an exception. If none of the choices meets every binding rule, return to the decision owner with options and trade-offs; do not report a failed candidate as feasible.",
            "Dự báo sinh lời cao không bù được việc vi phạm giới hạn bắt buộc. Hãy lập danh sách hạn chi tiền, tài sản được phép mua, mức tập trung tối đa, giới hạn ngoại tệ và yêu cầu về thuế, pháp lý hoặc hợp đồng nếu có. Tách tiền có thể dùng ngay khỏi giá trị thị trường của tài sản cần thời gian để bán. Ghi rõ ai có quyền duyệt ngoại lệ. Nếu không phương án nào đáp ứng đủ điều kiện, hãy trình phương án thay thế và đánh đổi cho người có thẩm quyền, thay vì báo rằng một phương án không đạt lại khả thi.",
          ),
        ],
      ],
    ),
    concept(
      "benchmark",
      p(
        "Policy weights and a fair benchmark",
        "Tỷ trọng chính sách và chuẩn so sánh phù hợp",
      ),
      sources.benchmark,
      p(
        "Read the passages on benchmark quality and benchmark selection. Explain why a comparison must be specified in advance and why performance measurement is not attribution.",
        "Đọc phần về tiêu chí và cách chọn chuẩn. Giải thích vì sao phải chọn chuẩn từ trước và vì sao đo kết quả chưa cho biết nguồn gốc của chênh lệch.",
      ),
      [
        [
          p(
            "A policy portfolio is a reference, not the real holdings",
            "Danh mục chuẩn là phương án tham chiếu, không phải danh mục thực tế",
          ),
          p(
            "Strategic weights describe a long-term target for eligible asset groups. Actual weights can differ after trades or market moves. A policy benchmark defines the reference weights, eligible sleeve indexes, return currency and rebalancing calendar so its performance can be reproduced. A stock-only series is not usually a fair baseline for a portfolio required to hold substantial bonds and cash. An appropriate benchmark should be relevant to the mandate, measurable and specified before the comparison period.",
            "Tỷ trọng chiến lược là cơ cấu mục tiêu dài hạn giữa các nhóm tài sản được phép nắm giữ. Tỷ trọng thực tế có thể lệch sau khi giao dịch hoặc giá biến động. Để tính lại kết quả của danh mục chuẩn, cần biết tỷ trọng chuẩn, chỉ số của từng nhóm, đồng tiền đo lường và lịch cân đối lại. Chỉ số toàn cổ phiếu thường không phù hợp với danh mục phải nắm nhiều trái phiếu và tiền. Chuẩn cần phù hợp nhiệm vụ đầu tư, đo được và được chọn trước kỳ đánh giá.",
          ),
        ],
        [
          p(
            "One period, matched inputs",
            "Tính trong cùng một kỳ và cùng cơ sở",
          ),
          p(
            "For one period with no intra-period benchmark trades, weight each sleeve's total return by its opening benchmark weight. Subtract that result from the actual portfolio's return on the stated cost basis to report excess return. Make currency, income reinvestment assumptions and fees explicit. A mandate can have both a funding objective and an investment benchmark: beating the benchmark does not mean a withdrawal objective was met.",
            "Trong một kỳ không giao dịch cân đối lại chuẩn, lấy tỷ trọng chuẩn đầu kỳ nhân với tỷ suất sinh lời toàn phần của từng nhóm rồi cộng lại. Lấy tỷ suất của danh mục thực tế trừ tỷ suất chuẩn để ra chênh lệch, ghi rõ đang so trước hay sau phí. Nêu đồng tiền đo lường và giả định tái đầu tư khoản được chi trả. Một quỹ có thể có cả mục tiêu chi tiền lẫn chuẩn so sánh đầu tư. Vượt chuẩn chưa chứng minh quỹ có đủ tiền chi đúng hạn.",
          ),
        ],
      ],
    ),
    concept(
      "governance",
      p(
        "Write, monitor and revise the policy",
        "Soạn, theo dõi và sửa chính sách đầu tư",
      ),
      sources.governance,
      p(
        "Read the discussion about decision authority and monitoring. Identify one fact that should trigger an early policy review and one that calls only for checking existing rules.",
        "Đọc phần về thẩm quyền và theo dõi. Nêu một dữ kiện cần xem lại chính sách sớm và một dữ kiện chỉ cần đối chiếu với quy tắc đang áp dụng.",
      ),
      [
        [
          p(
            "What a usable policy records",
            "Một chính sách dùng được cần ghi gì?",
          ),
          p(
            "Record the purpose, effective date, risk and return objectives, cash schedule, exclusions, weight ranges, benchmark, who implements trades, and who approves changes. Suppose the approach permits 35% equity with a ten-point band. Specify whether endpoints count as within the band and what happens on a breach. Assign responsibility for the first response and escalation. Otherwise two managers may react differently to the same report.",
            "Ghi mục đích, ngày hiệu lực, mục tiêu sinh lời và rủi ro, lịch chi, tài sản bị loại, khoảng tỷ trọng, chuẩn so sánh, người thực hiện giao dịch và người duyệt thay đổi. Nếu tỷ trọng cổ phiếu mục tiêu là 35% với biên độ 10 điểm phần trăm, hãy ghi rõ hai đầu mút có được chấp nhận không và xử lý thế nào khi vượt biên. Nêu ai xử lý trước, ai quyết định khi phải trình lên. Nếu không, hai người có thể xử lý khác nhau dù đọc cùng một báo cáo.",
          ),
        ],
        [
          p(
            "Distinguish drift from a change in purpose",
            "Phân biệt lệch tỷ trọng với thay đổi mục đích",
          ),
          p(
            "Drift after market moves usually calls for checking existing weights and rules. A new funding commitment, a changed payment date or loss of an eligible vehicle may call for formally reviewing the policy. Verify the information and its effective date, test the effect, obtain approval and keep the previous benchmark history intact. A past shortfall should not be made to disappear by substituting a new benchmark retroactively.",
            "Tỷ trọng lệch sau biến động giá thường chỉ cần kiểm tra và xử lý theo chính sách hiện hành. Cam kết chi mới, hạn chi đổi hoặc một công cụ không còn được phép đầu tư có thể buộc phải xem lại chính sách. Xác minh thông tin cùng ngày hiệu lực, kiểm tra tác động rồi xin phê duyệt và giữ nguyên lịch sử của chuẩn cũ. Không xóa chênh lệch đã xảy ra bằng cách thay chuẩn cho các kỳ trước.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Can a cheap share be unsuitable for a portfolio?",
        "Cổ phiếu có giá hấp dẫn vẫn có thể không phù hợp với danh mục không?",
      ),
      p(
        "Yes. It can breach a concentration limit, duplicate existing exposures or be too hard to sell before a payment. Cheap on a model is not the same as suitable.",
        "Có. Cổ phiếu có thể làm vượt giới hạn tập trung, tăng rủi ro đã có hoặc khó bán đúng hạn. Giá thấp theo mô hình không đồng nghĩa phù hợp với quỹ.",
      ),
    ],
    [
      p(
        "A fund needs 170 million at a known date. It has 150 million spendable by then and bonds worth 90 that cannot settle until later. What cash gap is relevant?",
        "Quỹ cần 170 triệu đúng hạn, có 150 triệu dùng được và trái phiếu trị giá 90 triệu nhưng bán xong chỉ nhận tiền sau hạn. Quỹ thiếu bao nhiêu?",
      ),
      p(
        "The gap is 20 million at the payment date. The bonds have value but cannot fund this payment as stated.",
        "Thiếu 20 triệu vào ngày chi. Trái phiếu có giá trị nhưng không tài trợ được khoản chi theo lịch đã cho.",
      ),
    ],
    [
      p(
        "Can a stress loss of 8% be interpreted as an 8% probability of loss?",
        "Nếu mất 8% trong kịch bản xấu, xác suất thua lỗ có phải 8% không?",
      ),
      p(
        "No. The 8% is the size of the loss conditional on the stress assumptions, not a probability or a maximum possible loss.",
        "Không. 8% là mức lỗ nếu kịch bản xảy ra, không phải xác suất hay mức lỗ tối đa có thể xảy ra.",
      ),
    ],
    [
      p(
        "Which matters if a willing investor cannot absorb a loss without missing a payment?",
        "Nhà đầu tư sẵn lòng chịu lỗ, nhưng sẽ không trả được một khoản đến hạn nếu lỗ. Nên ưu tiên điều gì?",
      ),
      p(
        "The ability to pay constrains the feasible exposure. State that capacity and discuss alternatives rather than using willingness to override it.",
        "Khả năng chi trả giới hạn mức rủi ro có thể chấp nhận. Ghi rõ khả năng chịu lỗ và bàn phương án khác, không dùng thái độ sẵn lòng để bỏ qua ràng buộc.",
      ),
    ],
    [
      p(
        "Opening benchmark weights are 60% bonds and 40% equity. Their matched total returns are 3% and −2%. What is the benchmark return?",
        "Danh mục chuẩn đầu kỳ gồm 60% trái phiếu và 40% cổ phiếu. Tỷ suất toàn phần cùng kỳ là 3% và −2%. Danh mục chuẩn sinh lời bao nhiêu?",
      ),
      p(
        "0.60 × 3% + 0.40 × (−2%) = 1.00%. These are beginning weights for a single period without benchmark trades.",
        "0,60 × 3% + 0,40 × (−2%) = 1,00%. Dùng tỷ trọng đầu kỳ vì chỉ tính một kỳ không có giao dịch cân đối lại chuẩn.",
      ),
    ],
    [
      p(
        "When is changing the benchmark appropriate?",
        "Khi nào có thể đổi chuẩn so sánh?",
      ),
      p(
        "When a documented change, such as a formally revised mandate, makes the old benchmark unsuitable. Set the new rule from a fixed date, preserve history, and disclose it.",
        "Khi có thay đổi được ghi nhận, chẳng hạn nhiệm vụ đầu tư mới đã được phê duyệt khiến chuẩn cũ không còn phù hợp. Áp dụng từ một ngày rõ ràng, giữ lịch sử và công bố thay đổi.",
      ),
    ],
    [
      p(
        "May a manager approve a 7% expected-return proposal that violates the mandatory reserve if the target is 6%?",
        "Mục tiêu kỳ vọng là 6%. Người quản lý có được chọn phương án 7% nhưng không đủ mức tiền dự trữ bắt buộc không?",
      ),
      p(
        "No. Test the reserve separately. If no feasible proposal remains, request a revised proposal or authorized review of the mandate.",
        "Không. Phải kiểm tra dự trữ riêng. Nếu không còn phương án đạt đủ điều kiện, yêu cầu phương án mới hoặc trình người có thẩm quyền xem xét nhiệm vụ đầu tư.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "For extra practice if you have the textbook, use the Chapter 28 problems about investment objectives and constraints. The seven checks above and the separate workshop are original tasks; you do not need the book to complete them.",
    "Nếu có giáo trình, có thể làm thêm các câu cuối chương 28 về mục tiêu và ràng buộc đầu tư. Bảy câu trên và bài thực hành riêng là bài do khóa học biên soạn; không cần sách để làm.",
  ),
};

const { texts, review } = lessonRows(section);
const title = p(
  "Portfolio policy and investment constraints",
  "Chính sách đầu tư và ràng buộc của danh mục",
);

export const investmentPolicy = {
  id: investmentPolicyId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: introduction,
      title: title[0],
      titleVi: title[1],
      content: textbookMap(section, 0),
      contentVi: textbookMap(section, 1),
      estimatedMinutes: 8,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...lesson }) => ({
      ...lesson,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "policy-workshop",
      title: "Workshop: Choose a feasible scholarship portfolio",
      titleVi: "Ví dụ có hướng dẫn: Chọn danh mục cho quỹ học bổng",
      content: policyWorkshop[0],
      contentVi: policyWorkshop[1],
      estimatedMinutes: 28,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "policy-practice",
      title: "Independent practice: Test an updated grant schedule",
      titleVi: "Tự luyện: Kiểm tra danh mục khi lịch chi tài trợ thay đổi",
      content: policyPractice[0],
      contentVi: policyPractice[1],
      estimatedMinutes: 22,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
