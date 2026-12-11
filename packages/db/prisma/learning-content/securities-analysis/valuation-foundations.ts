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
  securityValuationId,
  securityValuationReadings as source,
} from "./textbook";
import {
  securityForecastWorkshop,
  securityReturnWorkshop,
} from "./valuation-workshops";

type Text = ReturnType<typeof p>;
const title = p(
  "Value, return and model choice",
  "Giá trị, tỷ suất sinh lời và cách chọn mô hình",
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
  moduleId: securityValuationId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Pinto, Equity Asset Valuation, fourth edition: Chapter 3 on basic tools, Chapter 4 on valuation applications and process, and Chapter 5 on return concepts. Public CFA Institute summaries and OpenStax sections complement the required explanations below. Detailed dividend, free-cash-flow and comparable models appear in later units.",
    "Pinto, Equity Asset Valuation, ấn bản thứ 4: chương 3 về công cụ cơ bản, chương 4 về ứng dụng và quy trình định giá, chương 5 về tỷ suất sinh lời. Phần tóm tắt công khai của CFA Institute và các mục OpenStax bổ sung cho nội dung dưới đây. Các phần sau sẽ học sâu về cổ tức, dòng tiền tự do và định giá so sánh.",
  ),
  map: p(
    "Use the previous unit's dated issuer evidence. Define what is being valued, decide which cash flows and rates match that claim, and choose a model whose inputs can be defended. After the theory, compare the same price with two value estimates and turn a sales forecast into operating cash.",
    "Dùng căn cứ có ghi ngày từ phần phân tích doanh nghiệp. Xác định đối tượng cần định giá, chọn dòng tiền và tỷ suất phù hợp với quyền của người nắm giữ, rồi chọn mô hình có đầu vào giải thích được. Sau lý thuyết, so cùng một mức giá với hai mức giá trị ước tính và chuyển dự báo doanh thu thành dòng tiền hoạt động.",
  ),
  concepts: [
    reading(
      "definitions-of-value",
      p(
        "Market price, intrinsic value, book value and liquidation",
        "Giá thị trường, giá trị nội tại, giá trị sổ sách và giá trị thanh lý",
      ),
      source.foundations,
      p(
        "Read the summary's distinction between observed prices and estimated intrinsic value. Explain why they can differ without assuming the estimate is right.",
        "Đọc phần phân biệt giá quan sát với giá trị nội tại ước tính. Giải thích vì sao hai số có thể khác nhau mà chưa thể khẳng định số ước tính đúng.",
      ),
      [
        [
          p(
            "Name the amount before comparing it",
            "Gọi đúng tên đại lượng trước khi so",
          ),
          p(
            "A market price is the quoted or traded amount for a particular security at a stated time. Intrinsic value is an analyst's estimate based on future benefits and risk. Book equity is assets minus liabilities under accounting measurement and recognition rules; book equity attributable to common holders can require separating other equity interests. None of these is automatically the amount an owner would receive by selling the assets.",
            "Giá thị trường là mức giá chào hoặc giá đã giao dịch của một chứng khoán tại thời điểm cụ thể. Giá trị nội tại là ước tính dựa trên lợi ích tương lai và rủi ro. Vốn chủ sở hữu theo sổ sách bằng tài sản trừ nợ phải trả theo quy tắc đo lường, ghi nhận kế toán; muốn lấy phần thuộc cổ đông phổ thông có thể phải tách quyền lợi của các nhóm khác. Không số nào tự cho biết chủ sở hữu sẽ nhận bao nhiêu nếu bán tài sản.",
          ),
        ],
        [
          p(
            "Going concern versus liquidation",
            "Doanh nghiệp tiếp tục hoạt động hay thanh lý",
          ),
          p(
            "A going-concern valuation assumes the business continues to operate; it may include the benefits of assets working together and of replacement investment. Liquidation instead estimates net proceeds on disposal, after sale and closure costs, then allocates those proceeds according to claim priority. Timing matters: an urgent sale need not fetch the same amount as an orderly disposal. Before comparing with a share quote, translate any whole-firm estimate into the value of the specific equity class on the same date.",
            "Định giá doanh nghiệp đang hoạt động giả định doanh nghiệp tiếp tục kinh doanh, có thể tính cả lợi ích khi các tài sản phối hợp với nhau và khi đầu tư thay thế. Giá trị thanh lý xuất phát từ tiền bán tài sản sau chi phí bán và đóng cửa, rồi phân chia theo thứ tự ưu tiên. Bán gấp có thể thu khác bán có thời gian chuẩn bị. Trước khi so với giá cổ phiếu, phải quy phần giá trị toàn doanh nghiệp về đúng loại cổ phần và cùng ngày.",
          ),
        ],
      ],
    ),
    reading(
      "model-choice",
      p(
        "Choose a model that fits the claim and the evidence",
        "Chọn mô hình phù hợp với quyền nhận tiền và căn cứ",
      ),
      source.process,
      p(
        "Read the comparison of absolute and relative approaches. Identify where the analyst's forecasts enter each method and where peer selection matters.",
        "Đọc phần so sánh định giá tuyệt đối và tương đối. Xác định cách nào cần dự báo trực tiếp và cách nào phụ thuộc nhiều vào nhóm doanh nghiệp so sánh.",
      ),
      [
        [
          p("Present value and its inputs", "Giá trị hiện tại và các đầu vào"),
          p(
            "Present value models discount expected future amounts. Dividends and free cash flow to equity are cash measures for equity, paired with a required equity return. Free cash flow to the firm is before payments to debt and equity holders; value the operations at a suitable blended rate, then reconcile other assets and senior claims to the value of common equity. Using an equity rate for firm cash or subtracting debt after valuing equity directly does not give a consistent answer.",
            "Mô hình giá trị hiện tại chiết khấu các khoản dự kiến nhận trong tương lai. Cổ tức và dòng tiền tự do cho vốn chủ sở hữu thuộc về cổ đông, nên đi với tỷ suất yêu cầu của vốn chủ sở hữu. Dòng tiền tự do của doanh nghiệp tính trước khi chi trả cho chủ nợ và cổ đông; chiết khấu bằng tỷ suất phù hợp với dòng tiền hoạt động, rồi điều chỉnh tài sản ngoài hoạt động và quyền ưu tiên để ra phần của cổ đông phổ thông. Không lấy tỷ suất của cổ đông để chiết khấu dòng tiền toàn doanh nghiệp hay trừ nợ thêm một lần sau khi đã định giá trực tiếp vốn chủ sở hữu.",
          ),
        ],
        [
          p(
            "Peer prices and asset estimates answer different questions",
            "So với doanh nghiệp tương đồng khác với định giá tài sản",
          ),
          p(
            "Multiples relate a market price or enterprise value to a comparable measure, such as earnings or operating income. They are a useful market cross-check if growth, risk and accounting are reasonably comparable. An asset-based approach instead values assets and obligations individually and can be useful for a holding company or liquidation. It may miss value from an ongoing operation, and book amounts may not equal realizable prices. Choose based on the claim, business and data, not on which method gives the desired result.",
            "Hệ số định giá so giá thị trường hoặc giá trị doanh nghiệp với chỉ tiêu cùng phạm vi, chẳng hạn lợi nhuận sau thuế hay lợi nhuận hoạt động. Đây là cách đối chiếu hữu ích khi tăng trưởng, rủi ro và kế toán đủ tương đồng. Phương pháp dựa trên tài sản ước tính từng tài sản và nghĩa vụ, hữu ích với công ty nắm giữ tài sản hoặc khi thanh lý. Cách này có thể bỏ sót lợi ích từ hoạt động đang diễn ra, và số sổ sách có thể khác giá bán được. Chọn theo quyền lợi cần định giá, đặc điểm kinh doanh và dữ liệu, không chọn vì kết quả hợp ý.",
          ),
        ],
        [
          p(
            "Document the path from evidence to conclusion",
            "Ghi rõ căn cứ dẫn tới kết luận",
          ),
          p(
            "Understand the business, forecast the relevant performance, choose a model, turn its inputs into an estimate and explain the result. Show the valuation date, the price being compared, the assumptions driving the gap and a condition that would reverse the conclusion. If two models disagree, examine their inputs before averaging; they may use the same unsupported forecast rather than provide independent evidence.",
            "Tìm hiểu doanh nghiệp, dự báo kết quả cần dùng, chọn mô hình, tính mức ước tính rồi giải thích kết quả. Ghi ngày định giá, mức giá dùng để so, giả định tạo ra chênh lệch và điều kiện làm kết luận đổi chiều. Nếu hai mô hình cho số khác nhau, xem lại đầu vào trước khi lấy trung bình. Có khi cả hai cùng dựa trên một dự báo thiếu căn cứ, chứ không phải hai bằng chứng độc lập.",
          ),
        ],
      ],
    ),
    reading(
      "holding-period-return",
      p(
        "Price return, income return and holding-period return",
        "Sinh lời từ chênh lệch giá, cổ tức và cả kỳ nắm giữ",
      ),
      source.holding,
      p(
        "Use the realized-return formula. Identify which term would be lost if only the change in price were reported.",
        "Đọc công thức tỷ suất thực hiện. Xác định khoản nào bị bỏ sót nếu chỉ báo cáo chênh lệch giá.",
      ),
      [
        [
          p(
            "Combine receipts with the right starting value",
            "Cộng các khoản nhận và dùng đúng giá đầu kỳ",
          ),
          p(
            "For an initial share price P₀, sale price P₁ and cash distributions D, gross holding-period return is (P₁ − P₀ + D) ÷ P₀. A falling price can be offset partly or fully by a distribution. Use consistently split-adjusted quantities or compute investor cash receipts from the actual share counts. If comparing net outcomes, include commissions, spreads and taxes on a consistent basis; the simple formula does not compound distributions received mid-period.",
            "Với giá mua P₀, giá bán P₁ và tiền được chia D, tỷ suất cả kỳ trước phí và thuế là (P₁ − P₀ + D) ÷ P₀. Tiền được chia có thể bù một phần hoặc toàn bộ mức giảm giá. Khi có tách cổ phiếu, phải điều chỉnh số liệu nhất quán hoặc tính từ số lượng cổ phiếu và tiền thực nhận. Nếu so kết quả ròng, xử lý thống nhất phí, chênh lệch giá mua bán và thuế. Công thức đơn giản này không tính lãi từ việc tái đầu tư khoản nhận giữa kỳ.",
          ),
        ],
        [
          p("Match the horizons", "So trên cùng kỳ hạn"),
          p(
            "A six-month total return is not an annual total return. To annualize an effective return over a fraction of a year, state the compounding assumption; it does not predict the next period. Sequential percentage returns multiply as growth factors. Adding them is generally wrong because each period starts with the value reached at the end of the previous period.",
            "Tỷ suất cả kỳ sáu tháng không phải tỷ suất cả năm. Nếu quy đổi tỷ suất thực tế của một phần năm ra năm, hãy nói rõ giả định ghép lãi; phép quy đổi không dự báo kỳ tiếp theo. Với các kỳ nối tiếp, nhân các hệ số tăng trưởng. Cộng tỷ suất thường sai vì mỗi kỳ bắt đầu từ giá trị đã thay đổi sau kỳ trước.",
          ),
        ],
      ],
    ),
    reading(
      "return-benchmarks",
      p(
        "Expected, required and realized returns",
        "Tỷ suất kỳ vọng, yêu cầu và thực hiện",
      ),
      source.required,
      p(
        "Find the definition of beta in CAPM. Identify the assumptions you would need to defend before treating the model's rate as a benchmark.",
        "Tìm định nghĩa beta trong CAPM. Nêu các giả định cần giải thích trước khi dùng tỷ suất của mô hình làm chuẩn so sánh.",
      ),
      [
        [
          p("Three rates with three jobs", "Ba tỷ suất trả lời ba câu hỏi"),
          p(
            "A realized return is what happened over a completed holding period. An expected return is a forecast; with discrete scenarios it is the sum of each scenario return times its probability, with weights totaling one. A required return is the rate an investor uses to discount a claim with the stated risk. An expected return above that benchmark does not guarantee even a positive realized return. If the forecasts change, both the expected outcome and its comparison with price can change.",
            "Tỷ suất thực hiện là kết quả của kỳ nắm giữ đã kết thúc. Tỷ suất kỳ vọng là dự báo; khi dùng các kịch bản, lấy tỷ suất từng kịch bản nhân xác suất rồi cộng lại, với tổng xác suất bằng một. Tỷ suất yêu cầu là mức dùng để chiết khấu dòng tiền có rủi ro đã nêu. Kỳ vọng cao hơn yêu cầu không bảo đảm tỷ suất thực hiện sẽ dương. Đổi dự báo có thể làm đổi cả số kỳ vọng lẫn kết luận khi so với giá.",
          ),
        ],
        [
          p(
            "CAPM prices market exposure, not every risk",
            "CAPM xét mức độ gắn với thị trường, không tính mọi loại rủi ro",
          ),
          p(
            "Under CAPM the equity benchmark is risk-free rate plus beta times the market risk premium. Beta measures exposure to movements of the chosen market, not the total volatility of the share. The model assumes investors are diversified and estimates of beta and the premium depend on inputs and time periods. Use rates and cash flows in the same currency, nominal or real units, and compounding period. Do not add a risk charge twice by reducing the same receipts for risk and making an unexplained extra increase to the discount rate.",
            "Theo CAPM, tỷ suất yêu cầu của vốn chủ sở hữu bằng lãi suất phi rủi ro cộng beta nhân phần bù rủi ro thị trường. Beta đo mức nhạy với biến động của thị trường dùng làm chuẩn, không phải toàn bộ độ biến động của cổ phiếu. Mô hình giả định nhà đầu tư đã đa dạng hóa; beta và phần bù ước tính phụ thuộc dữ liệu và thời kỳ chọn. Dòng tiền và tỷ suất phải cùng đồng tiền, cùng cơ sở danh nghĩa hay thực và cùng kỳ ghép lãi. Đừng tính trùng rủi ro bằng cách hạ cùng dòng tiền vì rủi ro rồi tăng tỷ suất thêm mà không giải thích được.",
          ),
        ],
      ],
    ),
    reading(
      "forecast-assumptions",
      p(
        "Forecast drivers, scenarios and sensitivity",
        "Yếu tố dự báo, phân tích kịch bản và độ nhạy",
      ),
      source.forecast,
      p(
        "Read how sales growth can use up cash through inventory and equipment. Trace which inputs affect reported profit and which affect cash first.",
        "Đọc vì sao tăng bán hàng có thể hút tiền vào tồn kho và thiết bị. Xác định đầu vào ảnh hưởng trực tiếp tới lợi nhuận và đầu vào ảnh hưởng trước hết tới dòng tiền.",
      ),
      [
        [
          p(
            "Tie assumptions to observable drivers",
            "Gắn giả định với yếu tố có thể quan sát",
          ),
          p(
            "A forecast should specify units, dates and assumptions such as volumes, realized prices, input costs and reinvestment. Translate evidence from the earlier unit into a range of assumptions rather than repeating recent growth by default. Higher sales can consume money in receivables, inventory or equipment. Reconcile earnings into cash, distinguishing noncash expenses from cash costs and using the change in operating working capital, not its closing balance.",
            "Dự báo phải ghi đơn vị, kỳ và các giả định như sản lượng, giá thực thu, chi phí đầu vào và tái đầu tư. Dùng căn cứ ở phần trước để xác lập khoảng giả định thay vì mặc định lặp lại tốc độ tăng gần đây. Bán nhiều hơn có thể cần bỏ thêm tiền vào phải thu, tồn kho hoặc thiết bị. Đối chiếu lợi nhuận sang dòng tiền: tách chi phí không dùng tiền khỏi khoản thực chi và lấy phần thay đổi vốn lưu động hoạt động, không lấy cả số cuối kỳ.",
          ),
        ],
        [
          p(
            "Different tests answer different questions",
            "Hai phép thử trả lời hai câu hỏi khác nhau",
          ),
          p(
            "Sensitivity analysis changes one input while holding the others fixed to identify exposure to that input. A scenario changes a coherent set of inputs at once, such as quantities and prices under a demand shock. A scenario is not a probability estimate until you assign and justify a probability. Explain when your conclusion reverses and what new evidence would change your assumptions. A single precise-looking value conceals this uncertainty.",
            "Phân tích độ nhạy thay một đầu vào, giữ các đầu vào còn lại để biết kết quả phụ thuộc đầu vào đó đến đâu. Phân tích kịch bản thay đồng thời một nhóm giả định đi cùng nhau, chẳng hạn giá và lượng khi cầu giảm. Kịch bản chưa có xác suất nếu chưa gán và giải thích xác suất. Hãy chỉ ra khi nào kết luận đổi chiều và bằng chứng mới nào có thể làm mình đổi giả định. Một mức giá trị nhìn có vẻ chính xác dễ che mất sự bất định này.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Can accounting book equity establish what common shareholders would receive on liquidation?",
        "Có thể dùng vốn chủ sở hữu trên sổ để kết luận cổ đông phổ thông thực nhận bao nhiêu khi thanh lý không?",
      ),
      p(
        "No. Estimate sale proceeds, closure costs and higher-priority claims. Book values use a different measurement basis.",
        "Không. Cần ước tính tiền bán thu được, chi phí đóng cửa và quyền ưu tiên cao hơn. Giá trị sổ sách dùng cơ sở đo khác.",
      ),
    ],
    [
      p(
        "Why does a firm-cash model need a bridge to common equity?",
        "Vì sao mô hình dòng tiền toàn doanh nghiệp còn phải quy về phần cổ đông phổ thông?",
      ),
      p(
        "The discounted operating cash belongs to the capital providers together. Adjust for other assets and senior claims before dividing common equity by its consistent share count.",
        "Giá trị dòng tiền hoạt động thuộc chung các bên cấp vốn. Phải điều chỉnh tài sản khác và quyền ưu tiên trước khi chia phần vốn phổ thông cho số cổ phần thích hợp.",
      ),
    ],
    [
      p(
        "If share prices fall 20% and then rise 20%, is the original value restored, with no payouts?",
        "Giá giảm 20% rồi tăng 20%, không có tiền được chia. Giá trị có về mức ban đầu không?",
      ),
      p(
        "No. Multiplying 0.8 by 1.2 gives 0.96. The second return applies to a lower starting amount.",
        "Không. Nhân 0,8 với 1,2 được 0,96. Tỷ suất kỳ sau tính trên số đầu kỳ thấp hơn.",
      ),
    ],
    [
      p(
        "Can a share have a positive expected return and a negative realized return?",
        "Cổ phiếu có thể có tỷ suất kỳ vọng dương nhưng tỷ suất thực hiện âm không?",
      ),
      p(
        "Yes. An expected return averages possible outcomes, not the outcome that necessarily occurs.",
        "Có. Tỷ suất kỳ vọng là bình quân có trọng số của các khả năng, không phải kết quả chắc chắn xảy ra.",
      ),
    ],
    [
      p(
        "Why not discount nominal VND cash with a real rate for cash measured in another currency?",
        "Vì sao không chiết khấu dòng tiền danh nghĩa bằng đồng Việt Nam với lãi suất thực theo một đồng tiền khác?",
      ),
      p(
        "The cash measure and rate would reflect different inflation and currency assumptions. Use matched assumptions and align periods.",
        "Dòng tiền và tỷ suất sẽ phản ánh giả định khác nhau về lạm phát và đồng tiền. Hãy thống nhất cơ sở và kỳ hạn.",
      ),
    ],
    [
      p(
        "Why can an increase in sales lower FCFF?",
        "Vì sao doanh thu tăng mà FCFF có thể giảm?",
      ),
      p(
        "Additional cash tied up in inventory, customer credit or equipment can exceed the incremental operating contribution.",
        "Số tiền phải bỏ thêm vào tồn kho, bán chịu hoặc thiết bị có thể vượt số tiền hoạt động tạo thêm.",
      ),
    ],
    [
      p(
        "Is changing both volume and price to reflect weaker demand a one-input sensitivity?",
        "Đổi cả lượng và giá để phản ánh cầu giảm có phải phép thử độ nhạy một biến không?",
      ),
      p(
        "No. This is a scenario. To isolate the effect of volume, change volume only and hold price and the other forecast conditions fixed.",
        "Không. Đó là một kịch bản. Muốn tách ảnh hưởng của sản lượng, chỉ đổi lượng, giữ giá và các điều kiện dự báo còn lại.",
      ),
    ],
  ],
  reviewLinks: [source.practice, source.problems],
  practiceSource: p(
    "Try OpenStax Chapter 15 review question 2 on risk and problem 1 on realized dollar return. For problem 1, also convert the dollar result to a percentage using the purchase outlay; do not call the three-month result an annual return.",
    "Thử câu ôn tập số 2 về rủi ro và bài tập số 1 về số tiền sinh lời thực hiện trong chương 15 OpenStax. Với bài 1, đổi kết quả từ USD sang tỷ lệ phần trăm theo số tiền mua ban đầu. Không gọi tỷ suất ba tháng là tỷ suất cả năm.",
  ),
};

const { texts, review } = lessonRows(section);
const intro = (lang: Locale) =>
  [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Tell market, book, liquidation and going-concern values apart.\n- Compare a return forecast with a risk benchmark without treating either as a realized return.\n- Diagnose a mismatched model and defend a scenario or sensitivity.",
        "- Phân biệt giá thị trường, giá trị sổ sách, thanh lý và giá trị khi tiếp tục hoạt động.\n- So tỷ suất dự báo với mức yêu cầu mà không nhầm với kết quả thực hiện.\n- Nhận ra mô hình chọn không phù hợp và giải thích một phép thử kịch bản hoặc độ nhạy.",
      )[lang],
      lang,
    ),
  ].join("\n\n");

export const securitiesValuationFoundations = {
  id: securityValuationId,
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
      key: "return-workshop",
      title: "Workshop: Compare return forecasts with price and risk",
      titleVi: "Thực hành: So tỷ suất dự báo với giá và mức yêu cầu",
      content: securityReturnWorkshop(0),
      contentVi: securityReturnWorkshop(1),
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "forecast-workshop",
      title: "Workshop: Convert a sales forecast into operating cash",
      titleVi: "Thực hành: Từ dự báo doanh thu đến dòng tiền hoạt động",
      content: securityForecastWorkshop(0),
      contentVi: securityForecastWorkshop(1),
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
