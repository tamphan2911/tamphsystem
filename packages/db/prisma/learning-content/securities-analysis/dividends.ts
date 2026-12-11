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
  dividendConstantGrowthWorkshop,
  dividendStagesWorkshop,
} from "./dividend-workshops";
import {
  securityDividendsId,
  securityDividendsReadings as source,
} from "./textbook";

type Text = ReturnType<typeof p>;
const title = p(
  "Dividends and multistage equity valuation",
  "Định giá cổ phiếu bằng cổ tức qua nhiều giai đoạn",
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
  moduleId: securityDividendsId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Pinto, Equity Asset Valuation, fourth edition, Chapter 7. Follow the chapter from the dividend cash-flow definition through constant growth, implied growth, explicit and stable stages, and sustainability checks. Public CFA Institute and OpenStax selections support the required teaching.",
    "Pinto, Equity Asset Valuation, ấn bản thứ 4, chương 7. Học từ cách xác định dòng cổ tức đến tăng trưởng đều, tăng trưởng hàm ý, dự báo nhiều giai đoạn và kiểm tra tăng trưởng có duy trì được không. Các phần đọc công khai của CFA Institute và OpenStax bổ sung cho bài học.",
  ),
  map: p(
    "Use the equity required return from the previous unit. Establish which dividends belong to the buyer, decide whether a stable payout is defensible, and put the continuing value on the correct date. Then check how changes in growth or risk affect a comparison with price.",
    "Dùng tỷ suất yêu cầu của vốn cổ phần đã học. Xác định cổ tức nào thuộc về người mua, xem mức chi trả ổn định có căn cứ không và đặt giá trị của phần dài hạn đúng mốc thời gian. Cuối cùng kiểm tra thay đổi về tăng trưởng hoặc rủi ro ảnh hưởng thế nào khi so với giá.",
  ),
  concepts: [
    reading(
      "payout-policy",
      p(
        "Dividends, repurchases and payout policy",
        "Cổ tức, mua lại cổ phiếu và chính sách chi trả",
      ),
      source.payout,
      p(
        "Compare a stable cash dividend with a constant payout ratio and with a repurchase. Identify payments the holder of one share receives without selling.",
        "So chính sách giữ cổ tức ổn định với giữ tỷ lệ chi trả cố định và với mua lại cổ phiếu. Xác định khoản người giữ một cổ phần nhận được mà không phải bán.",
      ),
      [
        [
          p(
            "Recognize regular and special distributions",
            "Phân biệt cổ tức thường kỳ và khoản đặc biệt",
          ),
          p(
            "A dividend is a distribution to shareholders. A regular cash dividend may be smoothed over time, so profitability can move before the dividend changes. A fixed payout ratio instead ties the payment to earnings, which can make it fluctuate more. A special dividend is not a promise of recurring cash. Include an expected future special payment once if the modeled holder is entitled to it; do not use a past one-off as a permanent base. A stock dividend or split changes share units rather than creating cash for that holder.",
            "Cổ tức là khoản phân phối cho cổ đông. Doanh nghiệp có thể giữ cổ tức tiền mặt thường kỳ tương đối ổn định, nên lợi nhuận có thể biến động trước khi cổ tức đổi. Chính sách tỷ lệ chi trả cố định gắn cổ tức với lợi nhuận, vì vậy số tiền có thể lên xuống nhiều hơn. Cổ tức đặc biệt không phải cam kết trả đều. Nếu dự kiến người nắm giữ sẽ nhận một khoản đặc biệt trong tương lai, tính khoản đó một lần; không lấy khoản đã trả một lần làm mức nền vĩnh viễn. Cổ tức bằng cổ phiếu hay chia tách làm đổi số lượng cổ phiếu, không tạo tiền mặt cho người giữ.",
          ),
        ],
        [
          p(
            "Assess whether distributions reflect capacity",
            "Đánh giá chi trả có phù hợp với khả năng tạo tiền không",
          ),
          p(
            "Repurchases pay the shareholders who sell. They can change the share count and future per-share dividends, but they are not a cash dividend to every continuing shareholder. Compare payouts with earnings, cash available to equity, financing needs and reinvestment policy. A dividend discount model is most useful when the distribution forecast is meaningful and supportable. If dividends are absent, erratic or unlikely to reflect capacity, a cash-flow or residual-income model can provide a better-supported starting point.",
            "Mua lại cổ phiếu trả tiền cho cổ đông bán. Hoạt động này có thể đổi số cổ phần và cổ tức trên mỗi cổ phần sau này, nhưng không phải cổ tức tiền mặt trả cho mọi cổ đông tiếp tục nắm giữ. So khoản phân phối với lợi nhuận, tiền còn lại cho cổ đông, nhu cầu tài trợ và kế hoạch tái đầu tư. Chiết khấu cổ tức hữu ích nhất khi có thể dự báo khoản chi trả có căn cứ. Nếu không chia, chi trả thất thường hoặc cổ tức xa khả năng tạo tiền, nên cân nhắc dòng tiền tự do hay thu nhập thặng dư.",
          ),
        ],
      ],
    ),
    reading(
      "dividend-timeline",
      p(
        "Dividend timing and the equity discount rate",
        "Thời điểm nhận cổ tức và tỷ suất chiết khấu cổ phần",
      ),
      source.gordon,
      p(
        "Identify the distinction between the dividend just paid and the next expected dividend in the formula. Check when each is measured.",
        "Xác định khác biệt giữa cổ tức vừa trả và cổ tức dự kiến kỳ tới trong công thức. Kiểm tra từng khoản phát sinh khi nào.",
      ),
      [
        [
          p(
            "Value the buyer's future cash, not last year's cash",
            "Định giá tiền người mua sẽ nhận, không tính tiền đã trả kỳ trước",
          ),
          p(
            "The dividend discount model discounts expected cash dividends to common shareholders at the required return on common equity. D₀ is the dividend just paid and D₁ the amount expected at the first future payment date. If D₀ has already been distributed, the new owner does not receive it. If you start with D₀ and dividends grow by g in the next period, calculate D₁ = D₀ × (1 + g). With a known D₁, do not grow it again merely to use a formula.",
            "Mô hình chiết khấu cổ tức đưa các khoản cổ tức tiền mặt kỳ vọng của cổ đông phổ thông về hiện tại bằng tỷ suất yêu cầu của vốn cổ phần phổ thông. D₀ là cổ tức vừa trả, D₁ là khoản dự kiến ở lần trả đầu tiên trong tương lai. D₀ đã phân phối thì người mua mới không nhận được. Nếu biết D₀ và kỳ tới tăng g, tính D₁ = D₀ × (1 + g). Nếu đề đã cho D₁, không nhân tăng trưởng thêm một lần chỉ để đưa vào công thức.",
          ),
        ],
        [
          p(
            "A sale price represents someone else's next receipts",
            "Giá bán đại diện cho dòng tiền về sau của người mua tiếp theo",
          ),
          p(
            "If you model a sale at the end of year n after that year's dividend, the sale value represents dividends beginning in year n+1. Dₙ and the sale value are both dated n, but represent different receipts. Discount both n periods. If payments are quarterly, model quarter-end dates and a consistently converted rate rather than treating all payments as an annual dividend without stating the timing assumption.",
            "Nếu dự kiến bán cuối năm n sau khi nhận cổ tức năm đó, giá bán đại diện cho cổ tức từ năm n+1 trở đi. Dₙ và giá bán cùng ở mốc n nhưng là hai khoản khác nhau; đều chiết khấu n kỳ. Nếu trả hằng quý, lấy mốc cuối từng quý và quy đổi tỷ suất tương ứng. Không gộp mọi khoản thành một khoản cuối năm mà không nêu giả định về thời điểm.",
          ),
        ],
      ],
    ),
    reading(
      "gordon-growth",
      p(
        "Constant growth and the Gordon model",
        "Tăng trưởng đều và mô hình Gordon",
      ),
      source.gordon,
      p(
        "Read the assumptions and limitations of the constant-growth model. Explain why the required rate must exceed perpetual growth.",
        "Đọc các giả định và giới hạn của mô hình tăng trưởng đều. Giải thích vì sao tỷ suất yêu cầu phải lớn hơn tăng trưởng vĩnh viễn.",
      ),
      [
        [
          p(
            "The formula represents a convergent stream",
            "Công thức tính tổng một dòng tiền hội tụ",
          ),
          p(
            "With dividend D₁ next period, constant growth g and required return k, V₀ = D₁ ÷ (k − g), provided k > g. Each discounted dividend is the previous discounted dividend times (1 + g) ÷ (1 + k). Under ordinary positive gross factors, the infinite sum converges only when that ratio is below one. With g = 0, the expression reduces to D₁ ÷ k, also a useful benchmark for noncallable perpetual preferred stock with a supportable fixed payment.",
            "Với cổ tức kỳ tới D₁, tốc độ tăng đều g và tỷ suất yêu cầu k, V₀ = D₁ ÷ (k − g), với điều kiện k > g. Mỗi khoản cổ tức sau chiết khấu bằng khoản trước nhân (1 + g) ÷ (1 + k). Khi các hệ số đều dương như thông thường, tổng vô hạn chỉ hội tụ nếu tỷ số này nhỏ hơn một. Với g = 0, công thức còn D₁ ÷ k. Đây cũng là mốc tham khảo cho cổ phiếu ưu đãi vĩnh viễn, không bị mua lại theo quyền của bên phát hành và có mức chi trả cố định đủ căn cứ.",
          ),
        ],
        [
          p(
            "Small gaps magnify assumption errors",
            "Chênh lệch nhỏ làm sai số giả định ảnh hưởng lớn",
          ),
          p(
            "As growth approaches the required return from below, the denominator shrinks and model value becomes very sensitive. An output from growth equal to or above the required return is not a cheap or negative-value signal; the formula is inapplicable. Use a stable growth rate consistent with the firm's long-run economics and the currency and inflation basis of the required return. Today's rapid growth does not support that growth indefinitely.",
            "Khi tốc độ tăng tiến sát tỷ suất yêu cầu từ phía dưới, mẫu số nhỏ và giá trị rất nhạy với giả định. Nếu tăng trưởng bằng hoặc lớn hơn tỷ suất yêu cầu, không coi kết quả là tín hiệu cổ phiếu rẻ hay có giá trị âm; công thức không áp dụng được. Chọn tốc độ dài hạn phù hợp với hoạt động, đồng tiền và cơ sở lạm phát của tỷ suất yêu cầu. Tăng nhanh hôm nay không có nghĩa là sẽ tăng nhanh mãi.",
          ),
        ],
      ],
    ),
    reading(
      "implied-growth",
      p(
        "Implied growth, reinvestment and payout capacity",
        "Tăng trưởng hàm ý, tái đầu tư và khả năng chi trả",
      ),
      source.stages,
      p(
        "Find the summary on implied dividend growth and the sustainable growth rate. Compare a growth figure reverse-engineered from the price with one supported by operations.",
        "Tìm phần tóm tắt về tăng trưởng cổ tức hàm ý và tăng trưởng có thể duy trì. So mức tính ngược từ giá với mức có căn cứ hoạt động.",
      ),
      [
        [
          p(
            "Reverse the model, not the market's intentions",
            "Giải ngược mô hình, không đoán ý định thị trường",
          ),
          p(
            "If P₀ = D₁ ÷ (k − g), then, holding D₁ fixed, implied growth equals k − D₁ ÷ P₀ for a positive price. If only D₀ is fixed and D₁ = D₀ × (1 + g), solve instead for g = (k × P₀ − D₀) ÷ (P₀ + D₀). These are model conditions under which price and value agree. A high implied rate signals demanding assumptions, not proof the quoted price is wrong.",
            "Nếu P₀ = D₁ ÷ (k − g) và giữ D₁ cố định, tăng trưởng hàm ý bằng k − D₁ ÷ P₀ khi giá dương. Nếu chỉ cố định D₀ và D₁ = D₀ × (1 + g), phải giải g = (k × P₀ − D₀) ÷ (P₀ + D₀). Đó là điều kiện để mô hình cho giá trị bằng giá thị trường. Mức hàm ý cao cho thấy mô hình cần giả định khá mạnh, chưa chứng minh giá sai.",
          ),
        ],
        [
          p("A growth rate requires a source", "Tăng trưởng phải có nguồn"),
          p(
            "A simplified sustainable growth benchmark is retention ratio times ROE, assuming stable profitability, payout and leverage with no new common equity and a consistent beginning-equity ROE basis. This describes how reinvested earnings could grow equity and earnings under the assumptions; it is not a guarantee of the dividend path. Paying out more leaves less internally financed reinvestment at the same ROE. Historical ROE inflated by leverage or one-off gains is a weak long-run input.",
            "Một mốc tăng trưởng giản lược bằng tỷ lệ lợi nhuận giữ lại nhân ROE, với giả định khả năng sinh lời, chính sách chi trả và đòn bẩy ổn định, không phát hành thêm cổ phần phổ thông và tính ROE trên vốn đầu kỳ nhất quán. Mốc này mô tả lợi nhuận giữ lại có thể làm vốn và lợi nhuận tăng thế nào theo giả định, không bảo đảm đường đi của cổ tức. Chi trả nhiều hơn thì còn ít tiền tự tài trợ tái đầu tư nếu ROE không đổi. ROE quá khứ cao do đòn bẩy hoặc lãi một lần không phải căn cứ dài hạn tốt.",
          ),
        ],
      ],
    ),
    reading(
      "multistage",
      p(
        "Explicit dividends, transition and terminal value",
        "Dự báo cổ tức, chuyển giai đoạn và giá trị cuối kỳ",
      ),
      source.stages,
      p(
        "Compare the two-stage model with the H-model and three-stage alternatives. Trace the date of terminal value and the first payment included in it.",
        "So mô hình hai giai đoạn với mô hình H và mô hình ba giai đoạn. Xác định mốc tính giá trị cuối kỳ và khoản đầu tiên đã được tính trong phần đó.",
      ),
      [
        [
          p(
            "Join the two parts without overlap",
            "Ghép hai phần mà không tính trùng",
          ),
          p(
            "Forecast D₁ through Dₙ with a defensible near-term path. If steady growth g begins after year n, Dₙ₊₁ = Dₙ × (1 + g) and Vₙ = Dₙ₊₁ ÷ (k − g) at the end of year n, after Dₙ. Present value is the sum of the explicit discounted dividends plus Vₙ discounted n periods. Do not discount Vₙ for an extra year because its numerator is dated n+1, and do not add Dₙ₊₁ separately.",
            "Dự báo D₁ đến Dₙ theo giả định ngắn hạn có căn cứ. Nếu tăng trưởng ổn định g bắt đầu sau năm n thì Dₙ₊₁ = Dₙ × (1 + g), còn Vₙ = Dₙ₊₁ ÷ (k − g) là giá trị tại cuối năm n sau khi trả Dₙ. Giá trị hôm nay bằng tổng cổ tức dự báo riêng đã chiết khấu cộng Vₙ chiết khấu n kỳ. Không chiết khấu Vₙ thêm năm nữa chỉ vì tử số ở năm n+1 và không cộng Dₙ₊₁ riêng.",
          ),
        ],
        [
          p(
            "Make the transition an economic assumption",
            "Chọn cách chuyển giai đoạn có căn cứ kinh doanh",
          ),
          p(
            "Two stages imply an immediate switch in growth at the boundary. If a company is expected to slow gradually, an H-model approximates a linear fade in growth; alternatively forecast a transition explicitly in a third stage. Those approaches still need a defensible mature payout and risk assumption. Report the present value of the terminal amount as a share of total value. A high share is not an arithmetic error, but should prompt a range of rate and growth tests rather than a precise point claim.",
            "Hai giai đoạn giả định tốc độ tăng đổi ngay tại mốc chuyển. Nếu doanh nghiệp dự kiến chậm dần, mô hình H xấp xỉ quá trình tăng trưởng giảm đều; cũng có thể dự báo chi tiết giai đoạn chuyển tiếp trong mô hình ba giai đoạn. Cả hai vẫn cần giả định có căn cứ về tỷ lệ chi trả và rủi ro ở giai đoạn ổn định. Báo cáo giá trị hiện tại của phần cuối kỳ chiếm bao nhiêu trong tổng. Tỷ trọng cao không phải lỗi tính, nhưng nên thử nhiều mức chiết khấu và tăng trưởng thay vì khẳng định một con số chính xác.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "How do you treat a special cash dividend that was already paid before purchase?",
        "Xử lý thế nào với cổ tức đặc biệt đã trả trước ngày mua?",
      ),
      p(
        "It is not a future receipt to this buyer. Do not include it in next year's regular dividend base.",
        "Đó không phải tiền người mua này sẽ nhận. Không đưa vào mức nền cổ tức thường kỳ năm tới.",
      ),
    ],
    [
      p(
        "Does a repurchase pay every investor who keeps holding their shares?",
        "Mua lại cổ phiếu có trả tiền cho mọi cổ đông tiếp tục nắm giữ không?",
      ),
      p(
        "No. Cash goes to sellers. Continuing holders may see different per-share economics, but they do not receive that purchase price.",
        "Không. Tiền trả cho người bán. Quyền lợi tính trên mỗi cổ phần giữ lại có thể thay đổi, nhưng người giữ không nhận tiền mua lại.",
      ),
    ],
    [
      p(
        "Why does the Gordon expression require k greater than g?",
        "Vì sao công thức Gordon đòi hỏi k lớn hơn g?",
      ),
      p(
        "The discounted payments must decrease in a geometric sequence for the sum to be finite; growth at or above the discount rate prevents this.",
        "Các khoản sau chiết khấu phải giảm theo cấp số nhân để tổng hữu hạn. Nếu tăng trưởng bằng hoặc vượt tỷ suất chiết khấu thì điều kiện không thỏa.",
      ),
    ],
    [
      p(
        "What changes when you solve implied growth with D₀ instead of a fixed D₁?",
        "Tính tăng trưởng hàm ý từ D₀ khác gì với giữ cố định D₁?",
      ),
      p(
        "D₁ must then be modeled as D₀ times (1 + g), so growth enters both the numerator and the denominator.",
        "Phải viết D₁ bằng D₀ nhân (1 + g). Khi đó tăng trưởng xuất hiện ở cả tử số và mẫu số.",
      ),
    ],
    [
      p(
        "At the same ROE, can you raise both the payout and sustainable growth by assumption alone?",
        "Cùng ROE, có thể chỉ bằng giả định mà tăng cả tỷ lệ chia và tăng trưởng bền vững không?",
      ),
      p(
        "Not under the simplified retention model. Higher payout lowers retention, so the growth benchmark falls unless another assumption changes.",
        "Không theo mô hình giữ lại giản lược. Chia nhiều hơn làm tỷ lệ giữ lại giảm, nên mức tăng trưởng giảm nếu các giả định khác không đổi.",
      ),
    ],
    [
      p(
        "Where does the year-four dividend belong if the explicit forecast ends in year three?",
        "Cổ tức năm 4 nằm ở đâu nếu dự báo riêng kết thúc vào năm 3?",
      ),
      p(
        "It is the first payment in the terminal value at the end of year three. Do not add it to the explicit year-three dividend.",
        "Đó là khoản đầu tiên dùng để tính giá trị cuối kỳ tại cuối năm 3. Không cộng nó riêng vào cổ tức năm 3.",
      ),
    ],
    [
      p(
        "Why report that most of estimated value comes from the terminal component?",
        "Vì sao nên nêu rằng phần lớn giá trị ước tính đến từ giá trị cuối kỳ?",
      ),
      p(
        "It shows the conclusion depends heavily on mature payout, growth and risk assumptions. Test those assumptions and show what would reverse it.",
        "Điều đó cho biết kết luận phụ thuộc nhiều vào chi trả, tăng trưởng và rủi ro dài hạn. Hãy kiểm tra các giả định ấy và chỉ rõ khi nào kết luận đổi chiều.",
      ),
    ],
  ],
  reviewLinks: [source.practice],
  practiceSource: p(
    "In OpenStax Chapter 11, try problem 3 on level dividends and problem 6 on implied growth with a fixed next payment. Explain why their inputs are compatible with the respective formulas.",
    "Trong chương 11 OpenStax, thử bài 3 về cổ tức không đổi và bài 6 về tăng trưởng hàm ý khi biết cổ tức kỳ tới. Giải thích vì sao dữ kiện phù hợp với từng công thức.",
  ),
};

const { texts, review } = lessonRows(section);
const intro = (lang: Locale) =>
  [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Separate regular distributions from special payments and choose when to use a dividend model.\n- Value stable and two-stage dividends with the correct date and discount rate.\n- Interpret implied growth and explain when a change in assumptions reverses the result.",
        "- Tách cổ tức thường kỳ khỏi khoản đặc biệt và chọn khi nào dùng mô hình cổ tức.\n- Định giá cổ tức tăng đều và hai giai đoạn với mốc thời gian, tỷ suất phù hợp.\n- Diễn giải tăng trưởng hàm ý và chỉ rõ khi nào đổi giả định làm kết luận đổi chiều.",
      )[lang],
      lang,
    ),
  ].join("\n\n");

export const securitiesDividends = {
  id: securityDividendsId,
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
    ...texts.map(({ after: _, ...lesson }) => ({
      ...lesson,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "constant-growth-workshop",
      title:
        "Workshop: Value a regular dividend without repeating a special payment",
      titleVi:
        "Thực hành: Định giá cổ tức thường kỳ, không lặp lại khoản đặc biệt",
      content: dividendConstantGrowthWorkshop(0),
      contentVi: dividendConstantGrowthWorkshop(1),
      estimatedMinutes: 25,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "multistage-workshop",
      title: "Workshop: Build a two-stage dividend valuation",
      titleVi: "Thực hành: Lập mô hình chiết khấu cổ tức hai giai đoạn",
      content: dividendStagesWorkshop(0),
      contentVi: dividendStagesWorkshop(1),
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
