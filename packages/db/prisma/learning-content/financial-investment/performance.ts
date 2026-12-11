import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { attributionPractice, flowWorkshop } from "./performance-workshops";
import {
  investmentPerformanceId,
  investmentPerformanceReadings as r,
} from "./textbook";

const introKey = "introduction";
const concept = (
  key: string,
  title: Concept["title"],
  passage: Concept["passage"],
  focus: Concept["focus"],
  theory: Concept["theory"],
): Concept => ({
  key,
  after: introKey,
  title,
  passage,
  focus,
  theory,
  passageHeading: p("Assigned reading", "Tài liệu đọc"),
});

const section: TextbookSection = {
  moduleId: investmentPerformanceId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Bodie, Kane, and Marcus, Investments, 11th ed.: §24.1 (from p. 811) on time- and money-weighted returns and risk adjustment; §§24.2–24.3 (from pp. 823 and 826) on style and changing exposures; §24.5 (from p. 835) on attribution. The open companion on Brinson–Fachler sets the exact arithmetic convention for our exercises.",
    "Bodie, Kane và Marcus, Investments, ấn bản 11: mục 24.1 (từ tr. 811) về tỷ suất theo thời gian, tỷ suất theo dòng tiền và điều chỉnh theo rủi ro; mục 24.2–24.3 (từ tr. 823 và 826) về phong cách đầu tư và thay đổi cơ cấu danh mục; mục 24.5 (từ tr. 835) về phân tích nguồn tạo chênh lệch. Tài liệu mở về Brinson–Fachler nêu cách tính cụ thể dùng trong bài tập.",
  ),
  map: p(
    "Use the same reporting period throughout. Separate return measurement, attribution and appraisal. The worked example uses an account with a deposit; the independent practice uses another account with no flows or interim trades. A spreadsheet is optional; no live data or programming is required.",
    "Giữ cùng kỳ báo cáo trong từng phép so sánh. Phân biệt đo tỷ suất, phân tích nguồn tạo chênh lệch và đánh giá theo rủi ro. Ví dụ có hướng dẫn xét tài khoản có tiền nộp; bài tự luyện dùng tài khoản khác, không có dòng tiền hay giao dịch giữa kỳ. Có thể dùng bảng tính nhưng không cần dữ liệu thị trường trực tiếp hoặc lập trình.",
  ),
  concepts: [
    concept(
      "measuring-returns-with-flows",
      p(
        "Time-weighted and money-weighted returns",
        "Tỷ suất theo thời gian và theo dòng tiền",
      ),
      r.measurement,
      p(
        "In section 2.A, compare the discussions of time-weighted returns and Modified Dietz with provision 2.A.29 on money-weighted returns. Focus on the valuation and cash-flow assumptions; the workshop is not a GIPS compliance report.",
        "Trong phần 2.A, đối chiếu cách tính tỷ suất theo thời gian và Modified Dietz với mục 2.A.29 về tỷ suất theo dòng tiền. Chú ý thời điểm định giá và thời điểm nhận tiền; bài tập không nhằm lập báo cáo tuân thủ GIPS.",
      ),
      [
        [
          p(
            "Remove the mechanical jump when cash enters",
            "Không tính khoản tiền nộp thành lãi đầu tư",
          ),
          p(
            "An external flow enters or leaves the account boundary, such as a client's deposit or withdrawal. A dividend paid into cash inside the account is investment income, not an external contribution. A true time-weighted return (TWR) uses valuations immediately before and after external flows. Divide each subperiod's value just before its next flow by its opening value just after the previous flow, then subtract one. Link the growth factors by multiplication. For example, +10% followed by −5% gives 1.10×0.95−1 = 4.50%, not 5%. If precise flow-date values are missing, Modified Dietz estimates a period return as (end value − start value − net deposits)/(start value + time-weighted net deposits). Each flow's weight is the fraction of the period it was held under the chosen timing convention. A large flow during a volatile period can make this approximation misleading.",
            "Dòng tiền bên ngoài là tiền hoặc tài sản đi qua ranh giới tài khoản, chẳng hạn khách hàng nộp hoặc rút vốn. Cổ tức về số dư tiền trong tài khoản là thu nhập đầu tư, không phải vốn nộp thêm. Để tính chính xác tỷ suất theo thời gian (TWR), định giá ngay trước và sau mỗi dòng tiền bên ngoài. Với từng khoảng, lấy giá trị ngay trước dòng tiền tiếp theo chia cho giá trị đầu khoảng ngay sau dòng tiền trước, rồi trừ một. Nhân các hệ số tăng trưởng để ghép kỳ. Ví dụ, tăng 10% rồi giảm 5% cho 1,10×0,95−1 = 4,50%, không phải 5%. Nếu thiếu định giá đúng lúc tiền vào ra, Modified Dietz ước tính tỷ suất kỳ bằng (giá trị cuối − giá trị đầu − tiền nộp ròng)/(giá trị đầu + tiền nộp ròng quy theo thời gian nắm giữ). Trọng số của từng khoản là phần thời gian còn lại theo quy ước đã chọn. Khoản tiền lớn vào lúc giá biến động mạnh có thể làm xấp xỉ này sai đáng kể.",
          ),
        ],
        [
          p(
            "Ask what the investor's capital earned",
            "Tính tỷ suất trên số vốn nhà đầu tư thực bỏ ra",
          ),
          p(
            "A money-weighted return (MWR) can be found as the internal rate of return on the investor's dated cash flows. Use a negative sign for capital invested, positive for withdrawals received, and include positive terminal value as if liquidated. IRR for equally spaced flows gives a rate per interval. For irregular dates use a dated calculation such as XIRR, state its annual basis and convert to the reporting horizon when comparing. An investor adding capital before a weak interval can get a lower MWR than TWR. Reversing cash-flow signs throughout does not change the root, but mixing conventions can. Multiple sign changes can produce multiple roots or no meaningful result; check the cash flows and disclose ambiguity rather than accepting a spreadsheet output blindly.",
            "Có thể tìm tỷ suất theo dòng tiền (MWR) bằng tỷ suất hoàn vốn nội bộ trên những dòng tiền có ngày cụ thể của nhà đầu tư. Ghi âm phần vốn bỏ ra, dương phần rút đã nhận và cộng giá trị cuối kỳ dương như thể tất toán tài khoản. Nếu các mốc cách đều, IRR cho tỷ suất của một khoảng. Nếu ngày không cách đều, dùng phép tính theo ngày như XIRR, ghi rõ cách quy năm và quy đổi về kỳ cần so sánh. Nộp thêm vốn ngay trước một giai đoạn giảm có thể làm MWR thấp hơn TWR. Đảo dấu toàn bộ dòng tiền không làm đổi nghiệm, nhưng dùng lẫn hai quy ước thì có thể sai. Dòng tiền đổi dấu nhiều lần có thể cho nhiều nghiệm hoặc không có nghiệm có ý nghĩa; kiểm lại dữ liệu và nêu rõ sự bất định thay vì chấp nhận ngay kết quả bảng tính.",
          ),
        ],
      ],
    ),
    concept(
      "benchmarks-and-net-returns",
      p(
        "Comparable benchmarks and fee bases",
        "Chọn chuẩn so sánh phù hợp và ghi rõ cách tính phí",
      ),
      r.benchmark,
      p(
        "Read the public summary on benchmark qualities and mis-specification. Explain why a price index or a benchmark chosen afterward can distort the comparison.",
        "Đọc tóm tắt công khai về đặc điểm của chuẩn tốt và hậu quả khi chọn sai. Giải thích vì sao chỉ số giá hoặc chuẩn chọn sau khi biết kết quả làm lệch phép so sánh.",
      ),
      [
        [
          p(
            "Choose the reference before observing the result",
            "Chọn chuẩn trước khi biết kết quả",
          ),
          p(
            "A benchmark represents the opportunity or policy the manager was asked to follow. Specify it in advance, make the constituent indexes and weights unambiguous, and align currency, hedging basis, valuation dates and treatment of income. A 55/45 stock-and-bond policy normally needs a blend and an explicit rebalancing schedule, not an all-stock index. Comparing the portfolio's total return with an index that ignores dividends can overstate relative performance. Comparing investor MWR with an index TWR confuses two different questions; use matched TWR or simulate the same external flows for an investor comparison.",
            "Danh mục chuẩn đại diện cho cơ hội đầu tư hoặc cơ cấu chính sách mà người quản lý phải theo. Chọn từ trước, ghi rõ chỉ số thành phần và tỷ trọng, rồi dùng nhất quán đồng tiền, cách xử lý phòng hộ, ngày định giá và thu nhập. Chính sách 55% cổ phiếu, 45% trái phiếu thường cần chuẩn hỗn hợp có lịch tái cân bằng rõ, không phải chỉ số toàn cổ phiếu. Lấy tỷ suất toàn phần so với chỉ số không tính cổ tức có thể làm danh mục có vẻ vượt chuẩn nhiều hơn. So MWR của nhà đầu tư trực tiếp với TWR của chỉ số cũng là so hai đại lượng khác nhau; hãy dùng TWR cùng cơ sở, hoặc mô phỏng cùng lịch dòng tiền nếu muốn so trải nghiệm nhà đầu tư.",
          ),
        ],
        [
          p(
            "Report which costs are already included",
            "Nêu phí nào đã nằm trong tỷ suất",
          ),
          p(
            "Return labels must say which expenses have already been deducted. In these lessons, gross means before the specified management fee but after any trading effects already in sleeve values; net subtracts that management fee exactly once. Report both absolute return and the arithmetic gap in percentage points on a common basis. A model benchmark may have no management fee: disclose that asymmetry rather than silently assigning it the portfolio's fee. A late change of benchmark needs a dated rationale and transparent history, not retroactive replacement of a failed comparator.",
            "Nhãn trên báo cáo phải cho biết đã trừ khoản chi nào. Trong chương này, tỷ suất trước phí là trước khoản phí quản lý được nêu riêng, nhưng vẫn phản ánh tác động giao dịch đã nằm trong giá trị từng nhóm. Tỷ suất sau phí chỉ trừ phí quản lý ấy một lần. Báo cả tỷ suất riêng của danh mục và chênh lệch theo điểm phần trăm trên cùng cơ sở. Chuẩn mô phỏng có thể không chịu phí quản lý; hãy ghi rõ khác biệt đó, không tự gán cho chuẩn mức phí của danh mục. Nếu đổi chuẩn, lưu ngày và lý do, cùng lịch sử so sánh; không thay chuẩn ngược về trước chỉ vì kết quả không đạt.",
          ),
        ],
      ],
    ),
    concept(
      "return-contribution",
      p(
        "Absolute contribution and why it is not attribution",
        "Đóng góp vào tỷ suất danh mục khác gì phân tích chênh lệch so với chuẩn?",
      ),
      r.contribution,
      p(
        "Read the sections on contribution, attribution and residuals. Identify what can still be reported if there is no appropriate benchmark.",
        "Đọc phần phân biệt đóng góp, phân tích chênh lệch và phần còn dư. Xác định vẫn có thể báo số nào nếu không tìm được chuẩn phù hợp.",
      ),
      [
        [
          p(
            "Compute weight times return in a matched period",
            "Nhân tỷ trọng đầu kỳ với tỷ suất cùng kỳ",
          ),
          p(
            "For one period with no interim transfers or trades, the contribution of a sleeve to portfolio return is its opening portfolio weight times its total return. The contributions of an exhaustive set of sleeves sum to the portfolio return on the same cost basis. A 25% sleeve earning 8% contributes 2 percentage points, not 8 points. If cash was held, include it with its own weight and return. In real accounts with interim trades or changing weights, use subperiods or a transaction-based method instead of pretending the opening weights held all month.",
            "Trong một kỳ không có chuyển vốn giữa kỳ hoặc giao dịch, đóng góp của một nhóm tài sản bằng tỷ trọng đầu kỳ nhân tỷ suất toàn phần của nhóm. Nếu đã tính đủ các nhóm và dùng cùng cách xử lý phí, cộng các phần đóng góp sẽ ra tỷ suất danh mục. Nhóm chiếm 25% và sinh lời 8% đóng góp 2 điểm phần trăm, không phải 8 điểm. Nếu giữ tiền mặt, tính cả tỷ trọng và tỷ suất của tiền mặt. Với tài khoản thực có giao dịch giữa kỳ hoặc thay đổi cơ cấu, chia kỳ nhỏ hoặc dùng phương pháp dựa trên giao dịch, không giả định tỷ trọng đầu tháng giữ nguyên suốt tháng.",
          ),
        ],
        [
          p(
            "A positive contribution can accompany underperformance",
            "Đóng góp dương vẫn có thể đi cùng kết quả kém chuẩn",
          ),
          p(
            "Contribution asks which holdings made the portfolio gain or lose. Attribution asks which decisions explain its difference from a benchmark. The same sleeve can add to the absolute return and lag its equivalent benchmark sleeve. If totals fail to match, first check cash, fee treatment, stale marks, weights, dates and currency. An unexplained residual should be reported as such and investigated, not silently assigned to skill or selection. If there is no defensible benchmark, present contribution without pretending to have relative attribution.",
            "Đóng góp trả lời nhóm tài sản nào làm danh mục tăng hay giảm. Phân tích chênh lệch so với chuẩn trả lời quyết định nào làm kết quả khác chuẩn. Cùng một nhóm có thể làm danh mục lãi nhưng vẫn kém nhóm tương ứng trong chuẩn. Nếu cộng không khớp, trước hết kiểm tra tiền mặt, phí, giá cũ, tỷ trọng, ngày và đồng tiền. Phần dư chưa giải thích được phải ghi rõ và kiểm tra, không tự gán cho kỹ năng hay lựa chọn tài sản. Nếu không có chuẩn giải thích được vì sao phù hợp, chỉ báo đóng góp vào tỷ suất danh mục.",
          ),
        ],
      ],
    ),
    concept(
      "brinson-fachler",
      p(
        "One-period allocation, selection and interaction",
        "Tách ảnh hưởng của phân bổ, lựa chọn và tương tác trong một kỳ",
      ),
      r.attribution,
      p(
        "In the Foundations section, inspect the Brinson–Fachler allocation baseline. Notice what changes by sleeve and what stays the same when compared with the uncentered allocation variant.",
        "Trong phần Foundations, xem mốc so sánh của phần phân bổ theo Brinson–Fachler. Để ý kết quả từng nhóm khác thế nào so với công thức không trừ tỷ suất toàn chuẩn, và tổng có thay đổi không.",
      ),
      [
        [
          p(
            "Define the three terms and their units",
            "Định nghĩa ba thành phần và đơn vị",
          ),
          p(
            "Let wp and wb be the actual and benchmark opening weights for one sleeve, rp and rb its returns, and RB the total benchmark return in the same currency and period. Our arithmetic Brinson–Fachler convention sets allocation = (wp−wb)×(rb−RB), selection = wb×(rp−rb), and interaction = (wp−wb)×(rp−rb). Positive allocation can come from underweighting a sleeve whose benchmark return was below RB, even if that sleeve still gained. Selection asks how the active sleeve did at benchmark weight. Interaction is the extra effect of applying the active weight to the active sleeve return. Enter all inputs as decimals; convert contributions to percentage points on output.",
            "Ký hiệu wp và wb là tỷ trọng đầu kỳ thực tế và trong chuẩn của một nhóm, rp và rb là tỷ suất tương ứng, RB là tỷ suất toàn chuẩn theo cùng đồng tiền và kỳ đo. Theo quy ước cộng số học Brinson–Fachler dùng ở đây: phân bổ = (wp−wb)×(rb−RB); lựa chọn = wb×(rp−rb); tương tác = (wp−wb)×(rp−rb). Giảm tỷ trọng một nhóm mà chuẩn của nhóm sinh lời thấp hơn RB có thể tạo hiệu ứng phân bổ dương, dù bản thân nhóm vẫn tăng. Hiệu ứng lựa chọn đo kết quả riêng của nhóm ở tỷ trọng chuẩn. Tương tác là phần phát sinh thêm do áp dụng tỷ trọng lệch chuẩn vào chênh lệch tỷ suất của nhóm. Nhập số dạng thập phân, rồi đổi kết quả thành điểm phần trăm.",
          ),
        ],
        [
          p(
            "Reconcile before interpreting",
            "Đối chiếu cho khớp trước khi diễn giải",
          ),
          p(
            "If both weight sets sum to one and cover the same sleeves, the weighted benchmark centering term cancels in total. Sum the three effects across all sleeves and check against Rp−RB, where Rp is actual total return. Using wp rather than wb for selection already includes interaction, so do not add it a second time. Report fund-level fees separately when they were not part of sleeve returns. This identity is for one arithmetic period. Adding raw monthly effects generally does not reproduce compounded active return; use a stated linking methodology or report periods separately.",
            "Nếu hai bộ tỷ trọng đều cộng thành 100% và có cùng các nhóm, phần trừ tỷ suất toàn chuẩn triệt tiêu khi cộng chung. Hãy cộng ba hiệu ứng trên mọi nhóm và kiểm tra bằng Rp−RB, với Rp là tỷ suất toàn danh mục thực tế. Nếu lấy wp thay wb trong phần lựa chọn thì đã gộp tương tác, không được cộng lần nữa. Nếu tỷ suất từng nhóm chưa tính phí quản lý chung, ghi riêng phí. Đẳng thức này áp dụng cho chênh lệch số học trong một kỳ. Cộng thẳng các hiệu ứng tháng thường không ra chênh lệch lũy kế; phải dùng phương pháp liên kết công bố rõ hoặc báo từng kỳ riêng.",
          ),
        ],
      ],
    ),
    concept(
      "risk-adjusted-appraisal",
      p(
        "Sharpe ratio, information ratio and evidence of skill",
        "Hệ số Sharpe, hệ số thông tin và bằng chứng về năng lực",
      ),
      r.appraisal,
      p(
        "Use the public summary's contrast between total and benchmark-relative risk. Choose a ratio for each question rather than treating one ratio as universally better.",
        "Đọc phần phân biệt rủi ro tổng thể với rủi ro so với chuẩn. Chọn hệ số theo câu hỏi cần trả lời, không coi một hệ số luôn tốt hơn hệ số kia.",
      ),
      [
        [
          p(
            "Use a denominator that matches the question",
            "Chọn mẫu số đúng với câu hỏi",
          ),
          p(
            "In this unit Sharpe uses mean periodic return above a constant same-period risk-free rate divided by the portfolio's sample return volatility. The information ratio (IR) instead divides mean periodic portfolio-minus-benchmark return by sample tracking error, the standard deviation of those paired gaps. A manager can have a higher Sharpe ratio but lower IR than another manager; each measures compensation for a different kind of risk. Use the same dates, frequency and fee basis within a comparison. If a denominator is zero, the ratio is undefined, not evidence of infinite skill.",
            "Trong chương này, hệ số Sharpe lấy tỷ suất bình quân mỗi kỳ vượt lãi suất phi rủi ro cố định cùng kỳ, rồi chia cho độ lệch chuẩn mẫu của tỷ suất danh mục. Hệ số thông tin (IR) lấy chênh lệch bình quân từng kỳ giữa danh mục và chuẩn, chia cho độ lệch chuẩn mẫu của chính các chênh lệch ấy, tức tracking error. Một người quản lý có thể có Sharpe cao hơn nhưng IR thấp hơn người khác; hai hệ số đo phần bù cho hai loại rủi ro khác nhau. Khi so sánh, giữ cùng ngày, tần suất và cơ sở phí. Mẫu số bằng không thì hệ số không xác định, không phải bằng chứng năng lực vô hạn.",
          ),
        ],
        [
          p(
            "Do not infer persistence from a favorable observation",
            "Một kết quả tốt không chứng minh sẽ lặp lại",
          ),
          p(
            "Appraisal asks whether the outcome justifies confidence after accounting for risk, mandate and costs. A good quarter or a positive ratio from three observations is descriptive evidence, not proof of skill. Check benchmark fit, exposures that changed, whether returns are serially dependent or stale, how often results are negative, and results after fees over other periods. Annualizing by square-root-of-time requires assumptions; it does not create new evidence. Use attribution to frame further questions, not to claim that a manager caused outcomes the model cannot identify.",
            "Đánh giá hiệu quả hỏi liệu kết quả có đáng tin sau khi xét rủi ro, mục tiêu được giao và phí hay không. Một quý tốt hay một hệ số dương tính từ ba quan sát chỉ mô tả mẫu, chưa chứng minh năng lực. Kiểm tra chuẩn có phù hợp không, mức tiếp xúc rủi ro có thay đổi không, tỷ suất các kỳ có phụ thuộc nhau hoặc dựa trên giá cũ không, có bao nhiêu kỳ âm và kết quả sau phí ở các giai đoạn khác. Quy năm bằng căn bậc hai của thời gian cần giả định, không làm xuất hiện thêm bằng chứng. Dùng phân tích chênh lệch để đặt câu hỏi tiếp theo, không quy công cho người quản lý về điều mô hình chưa tách được.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Is cash from a dividend retained in the account an external flow?",
        "Cổ tức giữ lại trong tài khoản có phải dòng tiền bên ngoài không?",
      ),
      p(
        "No. It is internal income and belongs in total return; a client withdrawal of cash is an external flow.",
        "Không. Đó là thu nhập của danh mục, phải tính trong tỷ suất toàn phần. Khoản khách hàng rút ra mới là dòng tiền bên ngoài.",
      ),
    ],
    [
      p(
        "When is a money-weighted return more useful than TWR?",
        "Khi nào tỷ suất theo dòng tiền hữu ích hơn TWR?",
      ),
      p(
        "When asking what the investor earned given the size and timing of their actual contributions and withdrawals.",
        "Khi muốn biết khoản vốn thực tế sinh lời ra sao, có tính đến quy mô và thời điểm nộp, rút tiền.",
      ),
    ],
    [
      p(
        "If the portfolio includes dividends but the index excludes them, what must change?",
        "Danh mục tính cổ tức còn chỉ số không tính. Cần sửa gì để so được?",
      ),
      p(
        "Use a comparable total-return benchmark and align the rest of the reporting basis.",
        "Dùng chuẩn tỷ suất toàn phần có thể so sánh và thống nhất các quy ước còn lại.",
      ),
    ],
    [
      p(
        "A 20% sleeve earns 5% while its benchmark earns 8%. Can its absolute contribution be positive?",
        "Nhóm chiếm 20%, sinh lời 5% trong khi chuẩn của nhóm đạt 8%. Đóng góp tuyệt đối có thể dương không?",
      ),
      p(
        "Yes. It adds one percentage point to the portfolio even though the sleeve lagged its benchmark by three points.",
        "Có. Nhóm đóng góp một điểm phần trăm cho danh mục dù kém chuẩn của nhóm ba điểm.",
      ),
    ],
    [
      p(
        "A sleeve is underweight and its benchmark return is below the total benchmark. What is the Brinson–Fachler allocation sign?",
        "Nhóm có tỷ trọng thấp hơn chuẩn và tỷ suất chuẩn của nhóm thấp hơn toàn chuẩn. Hiệu ứng phân bổ Brinson–Fachler mang dấu gì?",
      ),
      p(
        "Positive. Both differences are negative, so their product is positive.",
        "Dương. Hai chênh lệch đều âm nên tích dương.",
      ),
    ],
    [
      p(
        "Why not add interaction to selection computed at actual weights?",
        "Vì sao không cộng tương tác vào lựa chọn đã tính theo tỷ trọng thực tế?",
      ),
      p(
        "Actual-weight selection equals benchmark-weight selection plus interaction. Adding it again double-counts it.",
        "Lựa chọn theo tỷ trọng thực tế đã bằng lựa chọn theo tỷ trọng chuẩn cộng tương tác. Cộng thêm sẽ bị trùng.",
      ),
    ],
    [
      p(
        "Is a very high information ratio over three quarters proof of skill?",
        "Hệ số thông tin rất cao trong ba quý có chứng minh năng lực không?",
      ),
      p(
        "No. Verify the benchmark, inputs and costs and evaluate across different periods. A short sample does not establish persistence.",
        "Không. Cần kiểm tra chuẩn, dữ liệu, phí và kết quả ở nhiều giai đoạn khác. Mẫu ngắn chưa chứng minh kết quả sẽ lặp lại.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "With the textbook, continue to Chapter 24 end-of-chapter material (pp. 841–852), focusing on return measurement, risk adjustment and attribution. All exercises on this page and in the workshops are original and self-contained.",
    "Nếu có giáo trình, làm thêm bài cuối Chương 24 (tr. 841–852), ưu tiên đo tỷ suất, điều chỉnh theo rủi ro và phân tích chênh lệch so với chuẩn. Các câu ở đây và hai bài thực hành do khóa học biên soạn, có đủ dữ liệu để làm không cần sách.",
  ),
};

const { texts, review } = lessonRows(section);
const title = p(
  "Performance measurement and attribution",
  "Đo lường hiệu quả và phân tích chênh lệch so với chuẩn",
);
export const investmentPerformance = {
  id: investmentPerformanceId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: introKey,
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
      key: "cash-flow-return-workshop",
      title: "Workshop: Reconcile returns with a midperiod deposit",
      titleVi: "Ví dụ có hướng dẫn: Tính tỷ suất khi có tiền nộp giữa kỳ",
      content: flowWorkshop[0],
      contentVi: flowWorkshop[1],
      estimatedMinutes: 29,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "attribution-bridge-practice",
      title: "Independent practice: Reconcile a benchmark performance gap",
      titleVi: "Tự luyện: Đối chiếu các nguồn tạo chênh lệch so với chuẩn",
      content: attributionPractice[0],
      contentVi: attributionPractice[1],
      estimatedMinutes: 34,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
