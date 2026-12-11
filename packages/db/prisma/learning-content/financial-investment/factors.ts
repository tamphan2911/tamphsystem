import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { factorBetaWorkshop, factorStressPractice } from "./factor-workshops";
import { investmentFactorsId, investmentFactorReadings as r } from "./textbook";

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
  moduleId: investmentFactorsId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Bodie, Kane, and Marcus, Investments, 11th ed., §§8.1–8.3 (pp. 246–258) on the index model and fitting it; §§9.1–9.2 (pp. 277–297) on CAPM and assumptions; §§10.1–10.5 (pp. 310–327) on factors, APT, and examples. Take the pricing argument as distinct from the fitted return equation. Chapter 13 provides optional context for empirical limits.",
    "Bodie, Kane và Marcus, Investments, ấn bản 11: mục 8.1–8.3 (tr. 246–258) về mô hình chỉ số và cách ước lượng; mục 9.1–9.2 (tr. 277–297) về CAPM và giả định; mục 10.1–10.5 (tr. 310–327) về nhân tố, APT và các ví dụ. Phân biệt lập luận định giá với phương trình ước lượng từ dữ liệu. Có thể đọc thêm chương 13 về giới hạn của bằng chứng thực nghiệm.",
  ),
  map: p(
    "Use a factor model to explain where risk comes from, then measure departures from a policy benchmark. Estimate beta and intercept on paired excess returns, distinguish the CAPM from a fitted model, and run a two-factor stress without treating it as a forecast. Basic covariance and linear regression intuition are recommended. No code is required.",
    "Dùng mô hình nhân tố để tìm nguồn rủi ro, rồi đo mức chênh lệch so với danh mục chuẩn. Hãy ước lượng beta và hệ số chặn từ các tỷ suất vượt tiền cùng kỳ, phân biệt CAPM với mô hình ước lượng, và dùng hai cú sốc để thử danh mục mà không coi đó là dự báo. Nên nắm hiệp phương sai và ý nghĩa của hồi quy tuyến tính. Không cần lập trình.",
  ),
  concepts: [
    concept(
      "single-index-model",
      p(
        "Market beta, residual risk and the index model",
        "Beta thị trường, rủi ro phần dư và mô hình chỉ số",
      ),
      r.beta,
      p(
        "Read the public passages on systematic and nonsystematic risk and the single-index model. Explain why beta alone does not specify volatility.",
        "Đọc phần công khai về rủi ro hệ thống, rủi ro riêng và mô hình một chỉ số. Giải thích vì sao chỉ biết beta chưa đủ tính độ biến động.",
      ),
      [
        [
          p(
            "Beta is sensitivity to the chosen index",
            "Beta đo độ nhạy với chỉ số đã chọn",
          ),
          p(
            "Write x as market return minus the matched cash rate and y as an investment's return minus that rate. A single-index model writes y=α+βx+ε. With an intercept in a historical linear fit, β=Cov(y,x)/Var(x) when the market series has nonzero variance; α=mean(y)−β mean(x). Beta 0.8 describes an estimated change of 0.8 percentage points per one-point market excess return change, not an 80% stock holding. Change the index, dates, frequency or portfolio mix and the estimate can change.",
            "Gọi x là tỷ suất thị trường trừ tỷ suất phần tiền cùng kỳ, y là tỷ suất khoản đầu tư trừ cùng tỷ suất đó. Mô hình một chỉ số viết y=α+βx+ε. Nếu hồi quy có hệ số chặn và x có phương sai khác 0 thì β=Cov(y,x)/Var(x); α=trung bình y−β×trung bình x. Beta 0,8 nghĩa là khi tỷ suất thị trường vượt tiền đổi 1 điểm phần trăm, phần giải thích của danh mục đổi khoảng 0,8 điểm, không phải nắm 80% cổ phiếu. Đổi chỉ số, ngày, tần suất hoặc cơ cấu danh mục có thể làm beta đổi.",
          ),
        ],
        [
          p(
            "Separate explained risk from what remains",
            "Tách phần rủi ro mô hình giải thích được",
          ),
          p(
            "When the residual is uncorrelated with the factor, Var(y)=β²Var(x)+Var(ε). This holds for an OLS sample with an intercept under consistent variance denominators and for a population model if orthogonality is assumed. Diversification can reduce uncorrelated residuals, but residuals need not be independent across holdings; an omitted factor can affect several together. Equal beta does not imply equal total risk. For fixed weights and the same factor definition, a portfolio's beta is the weighted average of constituent betas.",
            "Khi phần dư không tương quan với nhân tố, Var(y)=β²Var(x)+Var(ε). Công thức đúng cho mẫu hồi quy bình phương tối thiểu có hệ số chặn nếu tính nhất quán mẫu số; với mô hình tổng thể, cần giả định hai phần không tương quan. Đa dạng hóa có thể giảm phần dư không liên hệ với nhau, nhưng nếu mô hình bỏ sót nhân tố chung thì phần dư của nhiều khoản vẫn có thể cùng biến động. Cùng beta chưa chắc cùng rủi ro tổng. Nếu tỷ trọng cố định và dùng cùng định nghĩa nhân tố, beta danh mục bằng bình quân có trọng số của beta từng khoản.",
          ),
        ],
      ],
    ),
    concept(
      "capm-and-pricing",
      p(
        "CAPM, the security market line and model limits",
        "CAPM, đường thị trường chứng khoán và giới hạn mô hình",
      ),
      r.capm,
      p(
        "Use the lecture section on CAPM and the security market line to identify what the model prices. Do not confuse the line with a plot of realized returns.",
        "Xem đoạn giảng về CAPM và đường thị trường chứng khoán để xác định loại rủi ro nào được định giá. Đừng nhầm đường này với đồ thị tỷ suất đã xảy ra.",
      ),
      [
        [
          p(
            "Expected compensation is not a historical fit",
            "Phần bù kỳ vọng không phải kết quả hồi quy quá khứ",
          ),
          p(
            "CAPM links expected return to market beta: E[R]=r_f+β(E[R_m]−r_f). The security market line uses beta on the horizontal axis and expected return on the vertical axis. It is an equilibrium prediction under simplifying conditions, such as shared expectations and access to the same risk-free rate. A historical index regression estimates a statistical relationship; even if it uses market excess return, that alone does not establish the pricing relation or the right benchmark.",
            "CAPM liên hệ tỷ suất kỳ vọng với beta thị trường: E[R]=r_f+β(E[R_m]−r_f). Trục ngang của đường thị trường chứng khoán là beta, trục dọc là tỷ suất kỳ vọng. Đây là kết quả cân bằng theo các giả định giản lược, chẳng hạn nhà đầu tư có cùng kỳ vọng và tiếp cận cùng lãi suất phi rủi ro. Hồi quy theo chỉ số quá khứ chỉ ước lượng một liên hệ thống kê; dùng tỷ suất thị trường vượt tiền chưa đủ chứng minh quan hệ định giá hoặc chuẩn đã phù hợp.",
          ),
        ],
        [
          p(
            "Recognize the benchmark and the horizon",
            "Kiểm tra chỉ số và thời hạn",
          ),
          p(
            "Use a cash rate and premium with a matching horizon and currency. If beta is 0.8, the annual cash rate is 3%, and the assumed market premium is 5%, the CAPM estimate is 7%, not a commitment for next year. The true market portfolio is not directly observed. A chosen stock index is only a proxy for it. Fees, leverage constraints, unstable exposures and market segmentation can weaken the model's practical usefulness.",
            "Dùng lãi suất và phần bù cùng kỳ, cùng đồng tiền. Nếu beta là 0,8, tỷ suất phần tiền năm là 3% và phần bù thị trường giả định là 5%, CAPM cho 7%, không phải mức chắc chắn năm sau. Không quan sát trực tiếp được danh mục toàn thị trường. Chỉ số cổ phiếu đang dùng chỉ là đại diện. Phí, giới hạn vay, hệ số thiếu ổn định và thị trường phân mảnh có thể làm mô hình kém hữu ích hơn.",
          ),
        ],
      ],
    ),
    concept(
      "factor-loadings",
      p(
        "Multiple factors, exposures and conditional stress",
        "Nhiều nhân tố, hệ số tiếp xúc và kiểm tra theo kịch bản",
      ),
      r.multifactor,
      p(
        "In the public summary, distinguish macroeconomic, fundamental and statistical factors. Identify which inputs are observed and which are estimated.",
        "Đọc phần tóm tắt công khai để phân biệt nhân tố vĩ mô, nhân tố dựa vào đặc điểm doanh nghiệp và nhân tố thống kê. Chỉ ra dữ kiện nào quan sát được, dữ kiện nào phải ước lượng.",
      ),
      [
        [
          p(
            "A loading tells how much return responds to a factor",
            "Hệ số cho biết tỷ suất thay đổi theo một nhân tố đến mức nào",
          ),
          p(
            "A linear factor model describes return as an intercept, contributions β_jF_j, and a residual. A loading measures the response to one factor while other included factors are held constant. A factor can be a surprise in economic data or a return spread between portfolios; it need not be a tradable asset in the portfolio. APT is a separate no-arbitrage pricing argument about expected returns and exposures under assumptions. A fitted factor coefficient is not proof that the factor earns a premium in the future.",
            "Mô hình nhân tố tuyến tính tách tỷ suất thành hệ số chặn, các phần β_jF_j và phần dư. Mỗi hệ số đo mức phản ứng khi một nhân tố đổi còn các nhân tố khác trong mô hình giữ nguyên. Nhân tố có thể là phần bất ngờ trong số liệu kinh tế hoặc chênh lệch tỷ suất giữa hai danh mục, không nhất thiết là tài sản đang được nắm giữ. APT là lập luận định giá riêng dựa trên điều kiện không có cơ hội kinh doanh chênh lệch giá và các giả định của nó. Hệ số ước lượng không chứng minh nhân tố sẽ mang phần bù trong tương lai.",
          ),
        ],
        [
          p(
            "Aggregate exposures before calculating the shock",
            "Cộng các hệ số theo tỷ trọng rồi mới tính tác động",
          ),
          p(
            "With fixed value weights and common factor definitions, calculate each portfolio loading as a weighted average. Active exposure is the actual loading minus the benchmark loading. Multiplying active exposure by its factor shock gives a conditional contribution to active return. Do not add percentages of capital and estimated sensitivities. Correlation between factors matters to risk: modeled factor variance is βᵀΣ_Fβ, not generally the sum of the diagonal terms alone. The stress in this unit instead specifies shocks directly and does not assign a probability.",
            "Với tỷ trọng giá trị cố định và cùng cách định nghĩa nhân tố, tính hệ số danh mục bằng bình quân có trọng số. Mức tiếp xúc chênh lệch bằng hệ số thực tế trừ hệ số chuẩn. Nhân chênh lệch đó với cú sốc tương ứng để tìm phần đóng góp vào kết quả so chuẩn. Không cộng tỷ trọng vốn với hệ số nhạy cảm. Khi tính rủi ro, tương quan giữa các nhân tố cũng quan trọng: phương sai nhân tố theo mô hình bằng βᵀΣ_Fβ, không chỉ cộng phần đường chéo. Bài tập ở đây cho trực tiếp các cú sốc và không gán xác suất.",
          ),
        ],
      ],
    ),
    concept(
      "tracking-error",
      p(
        "Active return, tracking error and the information ratio",
        "Chênh lệch so với chuẩn, tracking error và tỷ số thông tin",
      ),
      r.tracking,
      p(
        "Use the public contrast between portfolio sensitivities and ex ante tracking error. Explain why the lesson also estimates tracking error from realized differences.",
        "Đọc phần công khai về hệ số nhạy cảm và tracking error dự báo. Giải thích vì sao bài này còn tính tracking error từ các chênh lệch đã xảy ra.",
      ),
      [
        [
          p(
            "Measure matched return differences",
            "Tính chênh lệch tỷ suất của cùng một kỳ",
          ),
          p(
            "Active return in a period is actual total return minus benchmark total return. Align dates, currency, reinvestment and fee basis. Historical tracking error here is the sample standard deviation of the periodic active returns, not the spread between two standard deviations and not the mean active return. Center differences on their own mean and divide squared deviations by n−1. A forecast tracking error instead depends on an explicit forward-looking exposure and covariance model.",
            "Chênh lệch so chuẩn trong một kỳ bằng tỷ suất toàn phần thực tế trừ tỷ suất toàn phần của chuẩn. Thống nhất ngày, đồng tiền, cách tính tái đầu tư và phí. Tracking error lịch sử ở đây là độ lệch chuẩn mẫu của các chênh lệch từng kỳ, không phải lấy hai độ lệch chuẩn trừ nhau hay lấy chênh lệch bình quân. Trừ từng chênh lệch cho trung bình của chúng rồi chia tổng bình phương cho n−1. Tracking error dự báo lại phụ thuộc vào bộ hệ số tiếp xúc và ma trận hiệp phương sai giả định cho tương lai.",
          ),
        ],
        [
          p(
            "Return and dispersion answer different questions",
            "Tỷ suất và mức dao động trả lời hai câu hỏi khác nhau",
          ),
          p(
            "The information ratio divides mean active return by tracking error on the same frequency. It is undefined if tracking error is zero; a constant nonzero active return can have zero tracking error. Low tracking error does not guarantee a positive active return. Do not multiply monthly tracking error by √12 without a reason to assume the monthly differences are comparable and serially uncorrelated. Match the annualization convention for numerator and denominator if an annual figure is used.",
            "Tỷ số thông tin lấy chênh lệch bình quân chia tracking error ở cùng tần suất. Nếu tracking error bằng 0 thì tỷ số không xác định; chênh lệch khác 0 nhưng cố định vẫn có thể không dao động. Bám chuẩn sát không bảo đảm sinh lời cao hơn chuẩn. Không nhân tracking error tháng với √12 nếu chưa có cơ sở xem các chênh lệch tháng là tương đương và không tương quan theo thời gian. Khi dùng số theo năm, cũng phải thống nhất cách quy đổi tử số và mẫu số.",
          ),
        ],
      ],
    ),
    concept(
      "appraising-alpha",
      p(
        "Historical alpha, benchmark choice and evidence",
        "Alpha lịch sử, cách chọn chuẩn và chất lượng bằng chứng",
      ),
      r.appraisal,
      p(
        "Use the public distinction between measurement, attribution and appraisal. Which question can an estimated intercept answer, and which can it not answer by itself?",
        "Đọc phần công khai phân biệt đo kết quả, phân tích nguồn đóng góp và đánh giá năng lực. Hệ số chặn ước lượng trả lời được câu hỏi nào, và không tự trả lời được câu hỏi nào?",
      ),
      [
        [
          p(
            "Alpha depends on the model",
            "Alpha phụ thuộc vào mô hình đang dùng",
          ),
          p(
            "An estimated intercept is the difference between an observed mean excess return and the mean predicted by the fitted factor term. It is not necessarily active return relative to the mandate's benchmark, and a positive estimate is not proof of skill. Omitted factors, fees, measurement timing, noisy samples and changing exposures can shift the estimate. A positive fitted intercept in the benchmark itself is a warning not to interpret every positive intercept as selection skill.",
            "Hệ số chặn ước lượng là chênh lệch giữa tỷ suất vượt tiền bình quân quan sát được và phần bình quân mô hình giải thích bằng nhân tố. Nó không nhất thiết bằng chênh lệch với chuẩn của nhiệm vụ đầu tư. Hệ số dương chưa chứng minh năng lực. Nhân tố bị bỏ sót, phí, lệch thời điểm, mẫu nhiều nhiễu và mức rủi ro thay đổi đều có thể làm ước tính dịch chuyển. Nếu chính danh mục chuẩn cũng có hệ số chặn dương, càng không nên gọi mọi hệ số dương là khả năng chọn chứng khoán.",
          ),
        ],
        [
          p(
            "Make the conclusion falsifiable",
            "Nêu cách kiểm tra lại kết luận",
          ),
          p(
            "Choose the mandate benchmark and the factor specification before interpreting results. Report the horizon, realized basis, sample size, estimation uncertainty and sensitivity to alternative specifications or subperiods. To support a skill claim, ask whether the evidence persists after relevant costs and plausible factor controls in data not used to choose the model. This unit measures differences and stress exposures; the later performance unit reconciles the sources of realized benchmark-relative returns.",
            "Chọn chuẩn theo nhiệm vụ và đặc tả nhân tố trước khi diễn giải. Ghi thời hạn, cách tính tỷ suất, số quan sát, độ bất định và mức nhạy với mô hình hoặc giai đoạn khác. Muốn nói đến năng lực, hãy kiểm tra kết quả còn giữ được sau phí và sau khi xét các nhân tố hợp lý bằng dữ liệu chưa dùng để chọn mô hình. Chương này đo chênh lệch và độ nhạy theo kịch bản; chương đánh giá kết quả sau sẽ phân tích nguồn tạo ra chênh lệch đã quan sát.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Two funds have beta 1 but different residual variance. Is their total risk necessarily equal?",
        "Hai quỹ cùng beta bằng 1 nhưng phương sai phần dư khác nhau. Rủi ro tổng có nhất thiết bằng nhau?",
      ),
      p(
        "No. With the same market series and orthogonal residuals, higher residual variance raises total variance.",
        "Không. Nếu cùng chỉ số thị trường và phần dư không tương quan với nhân tố, phương sai phần dư cao hơn làm phương sai tổng cao hơn.",
      ),
    ],
    [
      p(
        "If covariance with market excess returns is 0.012 and market variance is 0.015, what is beta?",
        "Hiệp phương sai với tỷ suất thị trường vượt tiền là 0,012, phương sai thị trường là 0,015. Beta bằng bao nhiêu?",
      ),
      p(
        "0.012/0.015 = 0.80. It has no return units.",
        "0,012/0,015 = 0,80. Beta không có đơn vị tỷ suất.",
      ),
    ],
    [
      p(
        "Show the CAPM expected return for beta 1.2, cash 3% and market premium 5%.",
        "Tính kỳ vọng theo CAPM nếu beta bằng 1,2, phần tiền sinh lời 3% và phần bù thị trường 5%.",
      ),
      p(
        "3% + 1.2 × 5% = 9%. It is a model estimate, not a recorded or guaranteed outcome.",
        "3% + 1,2 × 5% = 9%. Đây là ước tính theo mô hình, không phải kết quả đã xảy ra hoặc được bảo đảm.",
      ),
    ],
    [
      p(
        "Active market beta is +0.10 and the market shock is −6%. What is the active market contribution?",
        "Beta thị trường cao hơn chuẩn 0,10 và cú sốc thị trường là −6%. Phần tác động của thị trường so với chuẩn là bao nhiêu?",
      ),
      p(
        "−0.60 percentage points, holding the other factor contributions separate.",
        "−0,60 điểm phần trăm, chưa cộng các phần do nhân tố khác.",
      ),
    ],
    [
      p(
        "Actual and benchmark total returns are 7% and 5% in the same year. Is 2 points tracking error?",
        "Tỷ suất toàn phần thực tế và chuẩn trong cùng năm là 7% và 5%. Hai điểm phần trăm có phải tracking error không?",
      ),
      p(
        "No. It is that year's active return. Historical tracking error needs a series of matched differences.",
        "Không. Đó là chênh lệch của riêng năm đó. Muốn tính tracking error lịch sử cần một chuỗi chênh lệch cùng kỳ.",
      ),
    ],
    [
      p(
        "Active return is +0.2 points every month. What is tracking error and can you compute an information ratio?",
        "Danh mục cao hơn chuẩn đúng 0,2 điểm mỗi tháng. Tracking error bằng bao nhiêu? Có tính được tỷ số thông tin không?",
      ),
      p(
        "Tracking error is zero. The information ratio is undefined because the denominator is zero.",
        "Tracking error bằng 0. Tỷ số thông tin không xác định vì mẫu số bằng 0.",
      ),
    ],
    [
      p(
        "Does a positive fitted alpha over six months demonstrate skill?",
        "Hệ số alpha ước lượng dương trong sáu tháng có chứng minh năng lực không?",
      ),
      p(
        "No. It depends on the sample, reference index, included factors, costs and uncertainty. Check independent and longer evidence.",
        "Không. Kết quả phụ thuộc mẫu, chỉ số tham chiếu, nhân tố đưa vào, chi phí và sai số. Cần kiểm tra thêm số liệu độc lập và dài hơn.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "For readers with the textbook, the Chapter 8 end problems cover beta and the index model, and Chapter 10 provides additional factor exercises. The seven original checks and both workshops are sufficient to practice the assigned concepts without a copy.",
    "Nếu có giáo trình, bài tập cuối chương 8 giúp luyện beta và mô hình chỉ số, còn chương 10 có thêm bài về nhân tố. Bảy câu tự kiểm và hai bài thực hành tại đây đủ để luyện kiến thức đã học mà không cần có sách.",
  ),
};

const { texts, review } = lessonRows(section);
const title = p(
  "Market beta, factor exposures and tracking risk",
  "Beta thị trường, mức tiếp xúc với nhân tố và rủi ro so với chuẩn",
);
export const investmentFactors = {
  id: investmentFactorsId,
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
      key: "beta-workshop",
      title: "Workshop: Compare beta and actual benchmark tracking",
      titleVi: "Ví dụ có hướng dẫn: So beta với mức bám chuẩn thực tế",
      content: factorBetaWorkshop[0],
      contentVi: factorBetaWorkshop[1],
      estimatedMinutes: 29,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "factor-stress",
      title: "Independent practice: Reconcile a benchmark-relative factor loss",
      titleVi: "Tự luyện: Tìm nguyên nhân danh mục kém chuẩn theo nhân tố",
      content: factorStressPractice[0],
      contentVi: factorStressPractice[1],
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
