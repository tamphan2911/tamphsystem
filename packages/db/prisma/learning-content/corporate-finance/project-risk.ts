import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import { corporateFinanceId, financeRiskReadings as open } from "./textbook";
import {
  projectUncertaintyWorkshop,
  returnsWorkshop,
} from "./project-risk-workshops";

export const financeRiskId = `${corporateFinanceId}-project-risk`;
const title = p(
  "Project uncertainty, risk and required returns",
  "Bất định của dự án, rủi ro và tỷ suất sinh lời yêu cầu",
);

const section: TextbookSection = {
  moduleId: financeRiskId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Ross et al., tenth Canadian edition, Chapters 11–13. Start with project evaluation, then historical returns, diversification and the security market line.",
    "Ross và cộng sự, ấn bản Canada thứ 10, Chương 11–13. Bắt đầu từ đánh giá dự án, sau đó học tỷ suất sinh lời trong quá khứ, đa dạng hóa và đường thị trường chứng khoán.",
  ),
  map: p(
    "Use the timeline and NPV concepts from the previous sections. First ask how wrong assumptions affect a project. Then change viewpoint: an investor can hold several assets and is exposed to the ways returns move together. Keep those two risk questions separate. No coding or live market data is required.",
    "Vận dụng trục thời gian và NPV đã học ở các phần trước. Trước hết, xem dự án thay đổi thế nào nếu giả định sai. Sau đó đổi góc nhìn: nhà đầu tư có thể nắm giữ nhiều tài sản, nên cần xét tỷ suất sinh lời của chúng biến động cùng nhau ra sao. Phân biệt hai câu hỏi về rủi ro này. Không cần lập trình hay dữ liệu thị trường trực tiếp.",
  ),
  concepts: [
    {
      key: "forecast",
      after: "introduction",
      title: p(
        "Test one input or build a coherent scenario",
        "Thay từng giả định hay lập cả một kịch bản?",
      ),
      passage: open.scenarios,
      focus: p(
        "Compare the recession forecast with the one-variable tests. Focus on what is held fixed, not on copying the income statement.",
        "So dự báo suy thoái với phép thử từng biến. Chú ý yếu tố nào được giữ nguyên, không cần chép lại báo cáo kết quả kinh doanh.",
      ),
      theory: [
        [
          p(
            "Forecasting risk starts with the source of value",
            "Tìm rủi ro dự báo từ nguồn tạo giá trị",
          ),
          p(
            "Forecasting risk is the possibility that estimated cash flows or the model behind them are wrong. A positive base-case NPV does not show where the advantage comes from. Ask what supports sales volume, the realized selling price and the unit margin. Tie key assumptions to evidence such as contracted orders, available capacity or a supplier quote. If the case depends on charging more than competitors, explain what customers would be paying for.",
            "Rủi ro dự báo là khả năng dòng tiền ước tính hoặc mô hình lập dự báo không đúng. NPV dương ở kịch bản cơ sở chưa cho biết lợi thế đến từ đâu. Hãy hỏi điều gì bảo đảm sản lượng, giá bán thực nhận và phần chênh lệch trên mỗi đơn vị. Đối chiếu giả định quan trọng với bằng chứng như đơn hàng đã ký, công suất thực tế hay báo giá của nhà cung cấp. Nếu dự án cần bán đắt hơn đối thủ, phải giải thích khách hàng trả thêm vì điều gì.",
          ),
        ],
        [
          p(
            "Choose the test to match the question",
            "Chọn phép thử theo câu hỏi cần trả lời",
          ),
          p(
            "Sensitivity analysis changes one assumption at a time and measures the resulting change in NPV. Quantities that depend on that input must still update: changing volume also changes total variable costs. Scenario analysis changes a coherent set of assumptions together; in a weak market, both sales volume and price may fall. A simulation draws many sets of assumptions from specified distributions and a dependence model. None of these methods makes an unverified forecast reliable. A downside case is not a probability estimate unless probabilities have been justified separately.",
            "Phân tích độ nhạy thay một giả định mỗi lần rồi đo NPV thay đổi bao nhiêu. Các số phụ thuộc vào giả định đó vẫn phải cập nhật: sản lượng đổi thì tổng biến phí cũng đổi. Phân tích kịch bản thay đồng thời một nhóm giả định phù hợp với nhau; chẳng hạn khi thị trường yếu, cả sản lượng và giá bán có thể giảm. Mô phỏng tạo nhiều bộ giả định theo các phân phối và quan hệ phụ thuộc đã chọn. Không cách nào tự làm cho dự báo thiếu căn cứ trở nên đáng tin. Kịch bản bất lợi không phải là ước lượng xác suất nếu chưa có cơ sở gán xác suất.",
          ),
        ],
      ],
    },
    {
      key: "break-even",
      after: "introduction",
      title: p(
        "Separate cash, accounting and financial break-even",
        "Phân biệt hòa vốn tiền mặt, kế toán và tài chính",
      ),
      passage: open.breakEven,
      passageHeading: p(
        "Read an NPV break-even comparison",
        "Đọc thêm về ngưỡng NPV bằng 0",
      ),
      focus: p(
        "Find the section on sensitivity and break-even. Compare solving for a threshold with testing a chosen input change.",
        "Tìm mục độ nhạy và hòa vốn. Phân biệt tìm mức đầu vào làm NPV bằng 0 với thử thay một đầu vào theo mức đã chọn.",
      ),
      theory: [
        [
          p(
            "State what needs to equal zero",
            "Nói rõ đại lượng nào phải bằng 0",
          ),
          p(
            "Take a simple no-tax project with constant annual volume Q, unit price P, unit variable cost v, fixed cash operating costs F and annual depreciation D. Operating cash is Q(P − v) − F, and EBIT subtracts D as well. If P > v, cash break-even is F/(P − v), and accounting break-even is (F + D)/(P − v). These are annual operational screens. Neither accounts for when the original investment was paid or what return investors require.",
            "Xét dự án đơn giản không tính thuế, mỗi năm bán Q đơn vị với giá P, biến phí mỗi đơn vị v, định phí bằng tiền F và khấu hao D. Dòng tiền hoạt động bằng Q(P − v) − F; EBIT trừ thêm D. Nếu P > v, sản lượng hòa vốn tiền mặt là F/(P − v), còn hòa vốn kế toán là (F + D)/(P − v). Hai ngưỡng này đo kết quả vận hành mỗi năm. Chúng không xét ngày bỏ vốn ban đầu hay mức sinh lời nhà đầu tư yêu cầu.",
          ),
        ],
        [
          p(
            "Test whether the project earns back its investment in value",
            "Kiểm tra dự án có bù đủ giá trị vốn bỏ ra không",
          ),
          p(
            "Financial break-even sets the full NPV to zero. If the only outlay is I today and the same annual operating cash arrives for n years, discount one unit of cash per year to get the annuity factor A. Required annual cash is I/A, so financial break-even volume is (F + I/A)/(P − v). In a more general model include taxes, working capital and net exit flows directly when solving for zero NPV. If contribution per unit is nonpositive, more sales alone cannot reach a positive required contribution under this model.",
            "Hòa vốn tài chính đặt NPV của toàn dự án bằng 0. Nếu chỉ bỏ I hôm nay và thu cùng một dòng tiền hoạt động vào cuối mỗi năm trong n năm, hệ số niên kim A là giá trị hiện tại của dòng tiền 1 đơn vị mỗi năm. Dòng tiền cần đạt mỗi năm là I/A, nên sản lượng hòa vốn tài chính bằng (F + I/A)/(P − v). Với mô hình đầy đủ, đưa thuế, vốn lưu động và dòng tiền ròng cuối dự án vào khi tìm NPV bằng 0. Nếu bán thêm một đơn vị mà phần chênh lệch P − v không dương, chỉ tăng sản lượng không thể đạt tổng mức đóng góp dương cần thiết trong mô hình này.",
          ),
        ],
      ],
    },
    {
      key: "commitment",
      after: "introduction",
      title: p(
        "Operating leverage and the ability to adapt",
        "Đòn bẩy hoạt động và khả năng điều chỉnh dự án",
      ),
      passage: open.leverage,
      passageHeading: p(
        "Compare the accounting measure",
        "Đối chiếu với thước đo theo lợi nhuận kế toán",
      ),
      focus: p(
        "Compare the two firms with different fixed costs. The reading divides contribution by operating income; this lesson divides it by operating cash. Do not treat the two denominators as interchangeable when depreciation is present.",
        "So sánh hai doanh nghiệp có định phí khác nhau. Tài liệu lấy doanh thu trừ biến phí rồi chia cho lợi nhuận hoạt động; bài này chia cho dòng tiền hoạt động. Không dùng hai mẫu số thay cho nhau khi có khấu hao.",
      ),
      theory: [
        [
          p(
            "More fixed costs can amplify changes in operating cash",
            "Định phí cao có thể làm dòng tiền biến động mạnh hơn",
          ),
          p(
            "In the no-tax model, each extra sale raises operating cash by P − v if the margin and fixed costs are unchanged. At a current positive operating cash flow, the cash-flow degree of operating leverage equals Q(P − v) divided by operating cash. A small percentage change in volume multiplied by this ratio gives the percentage cash response under these assumptions. High fixed commitments can make the ratio large, particularly near cash break-even. At zero cash the ratio is undefined; show changes in money instead of quoting a percentage.",
            "Trong mô hình không thuế, mỗi đơn vị bán thêm làm dòng tiền hoạt động tăng P − v nếu phần chênh và định phí không đổi. Khi dòng tiền hoạt động hiện tại dương, hệ số đòn bẩy tính trên dòng tiền bằng Q(P − v) chia cho dòng tiền hoạt động. Nhân tỷ lệ thay đổi nhỏ của sản lượng với hệ số này sẽ cho tỷ lệ thay đổi của dòng tiền theo các giả định trên. Cam kết định phí lớn có thể làm hệ số cao, nhất là gần ngưỡng hòa vốn tiền mặt. Khi dòng tiền bằng 0, hệ số không xác định; hãy trình bày mức thay đổi bằng tiền thay vì tỷ lệ.",
          ),
        ],
        [
          p(
            "A later choice matters only if it is feasible",
            "Quyền quyết định sau này chỉ có giá trị nếu thực hiện được",
          ),
          p(
            "A firm may be able to pilot, expand, postpone or abandon a project after learning more. This flexibility can affect value. Estimate what triggers the decision, what action costs and what the firm could collect on exit. Do not count a hypothetical shutdown saving if a contract still requires payments. If cash or staff are limited, compare feasible project combinations using their aggregate NPV rather than assuming every good standalone proposal can proceed.",
            "Doanh nghiệp có thể thử nghiệm, mở rộng, hoãn hoặc dừng dự án sau khi có thêm thông tin. Khả năng điều chỉnh này có thể làm đổi giá trị dự án. Cần nêu dấu hiệu nào khiến doanh nghiệp hành động, hành động tốn bao nhiêu và có thể thu hồi gì khi dừng. Không tính tiết kiệm do đóng cửa nếu hợp đồng vẫn bắt buộc thanh toán. Nếu thiếu vốn hoặc nhân lực, hãy so tổng NPV của các tổ hợp khả thi thay vì coi mọi dự án có NPV riêng dương đều làm được.",
          ),
        ],
      ],
    },
    {
      key: "returns",
      after: "introduction",
      title: p(
        "Measure realized and expected returns separately",
        "Phân biệt tỷ suất sinh lời thực tế và kỳ vọng",
      ),
      passage: open.returns,
      focus: p(
        "Distinguish the dividend and price-change components, then compare the arithmetic and geometric historical summaries.",
        "Tách phần cổ tức và phần thay đổi giá, rồi so trung bình cộng với trung bình nhân của tỷ suất trong quá khứ.",
      ),
      companion: {
        passage: open.probability,
        focus: p(
          "Read the expected-value calculation using the probability of each outcome.",
          "Đọc cách tính kỳ vọng từ xác suất của từng kết quả.",
        ),
      },
      theory: [
        [
          p(
            "Returns use the starting value",
            "Tỷ suất sinh lời lấy giá trị đầu kỳ làm gốc",
          ),
          p(
            "For one period and a positive initial price, realized holding-period return equals (ending price − starting price + cash distributions during the period) divided by starting price. A historical arithmetic mean describes the average one-period outcome; a geometric mean describes a constant compound rate that reproduces the historical growth factor. A gain of 20% followed by a loss of 20% averages to 0% arithmetically but leaves 96% of the initial wealth. Neither historical statistic is a forecast on its own.",
            "Với giá đầu kỳ dương, tỷ suất sinh lời thực tế của một kỳ bằng (giá cuối kỳ − giá đầu kỳ + các khoản tiền nhận trong kỳ) chia cho giá đầu kỳ. Trung bình cộng mô tả kết quả bình quân một kỳ trong quá khứ. Trung bình nhân cho mức tăng theo lãi kép không đổi tạo ra cùng mức tăng tích lũy. Tăng 20% rồi giảm 20% có trung bình cộng bằng 0%, nhưng chỉ còn 96% giá trị ban đầu. Không thể dùng riêng một trong hai số quá khứ làm dự báo.",
          ),
        ],
        [
          p(
            "Expected return is weighted; dispersion is separate",
            "Tỷ suất kỳ vọng tính theo xác suất, độ phân tán đo riêng",
          ),
          p(
            "For distinct and exhaustive states, multiply each possible return by its probability and add. The probabilities sum to 1. To calculate variance with known probabilities, weight each squared deviation from that expectation by its state probability. Standard deviation is the square root of variance, in the same units as the returns. It measures spread in both directions, not the probability of losing money; the probability of loss sums only the probabilities of states with negative returns. Prices may reflect widely available information, and historical excess returns alone do not establish an exploitable pattern.",
            "Với các trạng thái không trùng nhau và bao quát mọi khả năng, nhân mỗi tỷ suất với xác suất tương ứng rồi cộng lại. Tổng xác suất bằng 1. Để tính phương sai khi đã biết xác suất, lấy chênh lệch so với kỳ vọng, bình phương rồi nhân xác suất và cộng qua các trạng thái. Độ lệch chuẩn là căn bậc hai của phương sai, cùng đơn vị với tỷ suất sinh lời. Nó đo độ phân tán cả hai phía, không phải xác suất lỗ; xác suất lỗ chỉ cộng xác suất ở các trạng thái có tỷ suất âm. Giá có thể đã phản ánh nhiều thông tin công khai, nên tỷ suất vượt trội trong quá khứ chưa chứng minh có quy luật để kiếm lời.",
          ),
        ],
      ],
    },
    {
      key: "diversification",
      after: "introduction",
      title: p(
        "Diversification depends on how returns move together",
        "Hiệu quả đa dạng hóa phụ thuộc vào mức độ biến động cùng nhau",
      ),
      passage: open.portfolio,
      focus: p(
        "Use the examples with different correlations. Explain why a second stock in the same sector may contribute little to diversification.",
        "Đọc các ví dụ có hệ số tương quan khác nhau. Giải thích vì sao thêm cổ phiếu cùng ngành có thể giúp giảm rủi ro rất ít.",
      ),
      theory: [
        [
          p(
            "Combine holdings within each common state",
            "Gộp các khoản đầu tư trong cùng một trạng thái",
          ),
          p(
            "For a one-period long-only portfolio, each weight is the position's initial value divided by total initial value. Apply those weights to returns in the same state. Expected portfolio return equals the weighted average of individual expected returns. Portfolio volatility usually is not a weighted average of individual volatilities. For two assets its variance is w₁²σ₁² + w₂²σ₂² + 2w₁w₂Cov(R₁,R₂); the last term captures comovement. Alternatively, compute portfolio return in each state and then take its probability-weighted variance.",
            "Với danh mục không bán khống trong một kỳ, tỷ trọng bằng giá trị đầu kỳ của khoản đầu tư chia tổng giá trị đầu kỳ. Dùng các tỷ trọng đó để gộp các tỷ suất trong cùng trạng thái. Tỷ suất kỳ vọng của danh mục bằng trung bình có trọng số của các tỷ suất kỳ vọng riêng. Độ biến động danh mục thường không bằng trung bình có trọng số của các độ biến động riêng. Với hai tài sản, phương sai bằng w₁²σ₁² + w₂²σ₂² + 2w₁w₂Cov(R₁,R₂); số hạng cuối phản ánh mức độ biến động cùng nhau. Cũng có thể tính tỷ suất danh mục theo từng trạng thái rồi tính phương sai theo xác suất.",
          ),
        ],
        [
          p(
            "Owning more names is not enough",
            "Nắm giữ nhiều mã chưa chắc đã đủ",
          ),
          p(
            "Firm-specific risks may offset one another when a portfolio spreads exposures. A shared market shock can affect many holdings at the same time and does not disappear merely by adding names. Returns that move less closely together can reduce volatility relative to a weighted average of individual standard deviations, but a mixed portfolio can still be more volatile than its safest constituent. Historical correlations are estimates and can change during stress.",
            "Rủi ro riêng của từng doanh nghiệp có thể bù trừ khi danh mục phân bổ qua nhiều khoản đầu tư. Cú sốc chung của thị trường có thể ảnh hưởng nhiều mã cùng lúc và không mất đi chỉ vì thêm mã. Các tài sản ít biến động cùng nhau có thể làm độ lệch chuẩn danh mục thấp hơn trung bình có trọng số của các độ lệch chuẩn riêng, nhưng danh mục vẫn có thể biến động hơn tài sản ít rủi ro nhất trong nhóm. Tương quan ước tính từ quá khứ có thể thay đổi khi thị trường căng thẳng.",
          ),
        ],
      ],
    },
    {
      key: "beta",
      after: "introduction",
      title: p(
        "Use beta to connect market exposure to required return",
        "Dùng beta để nối độ nhạy với thị trường và tỷ suất yêu cầu",
      ),
      passage: open.capm,
      focus: p(
        "Look at the fitted market slope and security market line. Identify what changes when only beta changes.",
        "Xem hệ số góc khi so với tỷ suất thị trường và đường thị trường chứng khoán. Xác định đại lượng nào đổi khi chỉ thay beta.",
      ),
      theory: [
        [
          p(
            "Beta is market sensitivity, not all volatility",
            "Beta đo độ nhạy với thị trường, không đo toàn bộ biến động",
          ),
          p(
            "Beta equals Cov(asset return, market return) divided by market variance, when market variance is positive. It is also the slope of a simple regression with an intercept. Beta of 1 is market-like sensitivity; negative beta indicates the fitted response moves in the opposite direction. Residual variation means beta is not a promise about any one period. A high-volatility asset can have low beta if most of its variation is unrelated to the market.",
            "Beta bằng hiệp phương sai giữa tỷ suất của tài sản và của thị trường chia cho phương sai thị trường, với điều kiện phương sai thị trường dương. Đây cũng là hệ số góc của hồi quy đơn có hệ số chặn. Beta bằng 1 nghĩa là mức độ nhạy tương đương thị trường; beta âm cho biết quan hệ ước tính có chiều ngược lại. Tài sản vẫn có thể biến động ngoài phần gắn với thị trường, nên beta không dự đoán chắc kết quả của một kỳ cụ thể. Tài sản biến động mạnh vẫn có thể có beta thấp nếu biến động đó phần lớn không đi cùng thị trường.",
          ),
        ],
        [
          p(
            "Read what CAPM assumes and what it gives you",
            "Hiểu giả định và kết quả của CAPM",
          ),
          p(
            "In the capital asset pricing model, the required return is the risk-free rate plus beta times the market risk premium, where the premium is expected market return less the risk-free rate. Match horizon and currency and use a relevant market proxy. This benchmark prices market exposure for diversified investors; it does not say a company can ignore operational losses or cash shortfalls. For a new project, a quoted equity beta from a different business or financing mix is not automatically an appropriate project input. The next unit matches discount rates to the type of cash flow being valued.",
            "Theo mô hình định giá tài sản vốn (CAPM), tỷ suất yêu cầu bằng lãi suất phi rủi ro cộng beta nhân phần bù rủi ro thị trường. Phần bù bằng tỷ suất kỳ vọng của thị trường trừ lãi suất phi rủi ro. Dùng số liệu cùng kỳ hạn, cùng đồng tiền và chỉ số đại diện thị trường phù hợp. Mô hình này định giá phần rủi ro gắn với thị trường đối với nhà đầu tư đã đa dạng hóa; doanh nghiệp vẫn phải xét lỗ vận hành và thiếu tiền. Beta cổ phiếu của một doanh nghiệp có ngành nghề hoặc cơ cấu vốn khác không đương nhiên dùng được cho dự án mới. Phần học tiếp theo sẽ ghép tỷ lệ chiết khấu với loại dòng tiền cần định giá.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "A sales-volume test keeps the unit variable cost fixed. Should total variable cost stay fixed too?",
        "Phép thử sản lượng giữ nguyên biến phí mỗi đơn vị. Có giữ nguyên tổng biến phí không?",
      ),
      p(
        "No. Total variable cost is the tested volume times the fixed unit cost. Recalculate that formula; only the independent unit-cost assumption stays fixed.",
        "Không. Tổng biến phí bằng sản lượng đang thử nhân biến phí mỗi đơn vị. Phải tính lại theo sản lượng; chỉ giả định về biến phí đơn vị được giữ nguyên.",
      ),
    ],
    [
      p(
        "A project has zero EBIT at its current volume. Must its NPV be zero?",
        "Dự án có EBIT bằng 0 tại sản lượng hiện tại. NPV có bắt buộc bằng 0 không?",
      ),
      p(
        "No. EBIT includes depreciation and measures one period. NPV includes dated project cash flows and the required return; only the financial break-even threshold sets NPV to zero.",
        "Không. EBIT tính khấu hao và đo kết quả một kỳ. NPV xét dòng tiền toàn dự án theo thời điểm và tỷ suất yêu cầu; chỉ ngưỡng hòa vốn tài chính đặt NPV bằng 0.",
      ),
    ],
    [
      p(
        "Does a pessimistic and an optimistic scenario establish a 50% probability of each?",
        "Có một kịch bản bi quan và một kịch bản lạc quan, có thể kết luận mỗi kịch bản có xác suất 50% không?",
      ),
      p(
        "No. Those are conditional outcomes. Equal probabilities would be a new assumption and need justification; show the range separately first.",
        "Không. Đó là kết quả nếu các giả định tương ứng xảy ra. Gán xác suất bằng nhau là giả định mới, cần có căn cứ; trước hết nên trình bày riêng khoảng kết quả.",
      ),
    ],
    [
      p(
        "Three transport companies share fuel and demand exposure. Why might adding the third stock remove little risk?",
        "Ba công ty vận tải cùng chịu biến động giá nhiên liệu và nhu cầu. Vì sao thêm cổ phiếu công ty thứ ba có thể giảm rủi ro rất ít?",
      ),
      p(
        "The shared shocks can move the three returns together. Adding a name reduces concentration only to the extent it adds different exposures or offsets current ones.",
        "Cú sốc chung có thể làm tỷ suất của cả ba cổ phiếu cùng biến động. Thêm một mã chỉ giảm tập trung nếu khoản mới bổ sung nguồn rủi ro khác hoặc bù trừ phần đã có.",
      ),
    ],
    [
      p(
        "With a 4% risk-free rate, a 6% market risk premium and beta 0.5, what does CAPM say?",
        "Với lãi suất phi rủi ro 4%, phần bù rủi ro thị trường 6% và beta 0,5, CAPM cho kết quả gì?",
      ),
      p(
        "The model gives 4% + 0.5 × 6% = 7% required return, not a promised realized return. Do not subtract the risk-free rate again; the market input was already a premium.",
        "Mô hình cho tỷ suất yêu cầu 4% + 0,5 × 6% = 7%, không phải mức chắc chắn đạt được. Không trừ lãi suất phi rủi ro lần nữa vì 6% đã là phần bù.",
      ),
    ],
  ],
  reviewLinks: [open.practice],
};

const { texts, review } = lessonRows(section);
function intro(lang: Locale) {
  return [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Explain a downside result using linked assumptions, not a guessed probability.\n- Compare three break-even thresholds and identify the assumptions behind each.\n- Use matched states to calculate portfolio returns, then distinguish standard deviation from beta.",
        "- Giải thích kết quả bất lợi từ các giả định liên quan, không tự gán xác suất.\n- So sánh ba ngưỡng hòa vốn và nêu giả định của từng ngưỡng.\n- Tính tỷ suất danh mục từ các trạng thái tương ứng, rồi phân biệt độ lệch chuẩn với beta.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
}

export const corporateFinanceRisk = {
  id: financeRiskId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      content: intro(0),
      contentVi: intro(1),
      estimatedMinutes: 7,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "project-uncertainty-workshop",
      title: "Workshop: Stress-test a two-year project",
      titleVi: "Thực hành: Kiểm tra dự án hai năm khi điều kiện xấu đi",
      content: projectUncertaintyWorkshop(0),
      contentVi: projectUncertaintyWorkshop(1),
      estimatedMinutes: 32,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "portfolio-risk-workshop",
      title: "Workshop: Compare volatility and market exposure",
      titleVi: "Thực hành: So sánh độ biến động và độ nhạy với thị trường",
      content: returnsWorkshop(0),
      contentVi: returnsWorkshop(1),
      estimatedMinutes: 31,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
