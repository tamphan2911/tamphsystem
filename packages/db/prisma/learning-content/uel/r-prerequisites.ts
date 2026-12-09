import { appliedRByKey } from "./r-applied";
import { appliedSlug } from "./r-applied/model";
import type { Text } from "./types";

type Reference = { name: Text; url: string; vietnamese?: boolean };
const ref = (
  en: string,
  vi: string,
  url: string,
  vietnamese = false,
): Reference => ({ name: [en, vi], url, vietnamese });
const timeValue = ref(
  "OpenStax: time value of money",
  "OpenStax: giá trị thời gian của tiền",
  "https://openstax.org/books/principles-finance-2e/pages/7-2-time-value-of-money-tvm-basics",
);
const returns = ref(
  "OpenStax: risk and return",
  "OpenStax: rủi ro và lợi suất",
  "https://openstax.org/books/principles-finance-2e/pages/15-1-risk-and-return-to-an-individual-asset",
);
const portfolios = ref(
  "OpenStax: multi-asset risk and return",
  "OpenStax: rủi ro và lợi suất của nhiều tài sản",
  "https://openstax.org/books/principles-finance-2e/pages/15-2-risk-and-return-to-multiple-assets",
);
const introR = ref(
  "An Introduction to R",
  "Tài liệu nhập môn R",
  "https://cran.r-project.org/doc/manuals/r-release/R-intro.html",
);
const normal = ref(
  "NIST: normal distribution",
  "NIST: phân phối chuẩn",
  "https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm",
);
const forecasts = ref(
  "Forecasting: Principles and Practice, chapter 5",
  "Forecasting: Principles and Practice, chương 5",
  "https://otexts.com/fpp3/toolbox.html",
);
const timeSeries = ref(
  "Forecasting: time-series graphics",
  "Forecasting: đồ thị chuỗi thời gian",
  "https://otexts.com/fpp3/graphics.html",
);
const regression = ref(
  "An Introduction to Statistical Learning with R",
  "Nhập môn học thống kê với R",
  "https://www.statlearning.com/resources-second-edition",
);
const futures = ref(
  "CME: what a futures contract is",
  "CME: hợp đồng tương lai là gì",
  "https://www.cmegroup.com/education/courses/introduction-to-futures/definition-of-a-futures-contract",
);
const vnFutures = ref(
  "HNX: VN30 futures contract specifications",
  "HNX: mẫu hợp đồng tương lai chỉ số VN30",
  "https://www.vpdt.hnx.vn/vi-vn/huong-dan/chi-tiet-thu-tuc-36-65.html",
  true,
);
const options = ref(
  "Options Industry Council: options basics",
  "Options Industry Council: kiến thức cơ bản về quyền chọn",
  "https://www.optionseducation.org/optionsoverview/options-basics",
);
const settlement = ref(
  "CME: daily settlement",
  "CME: thanh toán hằng ngày theo giá thị trường",
  "https://www.cmegroup.com/education/courses/introduction-to-futures/mark-to-market",
);

type Primer = { text: Text; reading: Reference[] };
const primer = (en: string, vi: string, ...reading: Reference[]): Primer => ({
  text: [en, vi],
  reading,
});
const primers: Record<string, Primer> = {
  "r-basics": primer(
    "For a deposit statement, the opening balance is the amount before interest and fees. A 6% rate is 0.06 in arithmetic. In R, use a numeric value for an amount and character text for an identifier such as an account number.",
    "Trên sao kê tiền gửi, số dư đầu kỳ là số tiền trước khi tính lãi và phí. Khi tính, viết 6% dưới dạng 0,06. Trong R, lưu số tiền bằng kiểu số; lưu mã tài khoản bằng kiểu ký tự để giữ nguyên mã.",
    timeValue,
    introR,
  ),
  probability: primer(
    "A probability describes a share of possible outcomes under a model. A percentile works in reverse: given a share, it finds the cutoff at or below which that share falls. In a normal model the mean locates the center and standard deviation sets the spread.",
    "Xác suất cho biết phần kết quả có thể rơi vào một nhóm theo mô hình. Phân vị làm ngược lại: từ một tỷ lệ cho trước, tìm ngưỡng sao cho phần kết quả nằm dưới hoặc bằng ngưỡng có tỷ lệ đó. Trong phân phối chuẩn, trung bình xác định tâm và độ lệch chuẩn đo độ phân tán.",
    normal,
  ),
  "r-structures": primer(
    "A share price, a share count, and a return measure different things. A simple price return compares two prices for the same stock; holdings are quantities. Use the ticker and trading date together to align observations, and distinguish a missing price from zero.",
    "Giá cổ phiếu, số lượng nắm giữ và lợi suất là ba đại lượng khác nhau. Lợi suất theo giá so hai mức giá của cùng một mã; vị thế nắm giữ là số lượng. Ghép quan sát theo cả mã và ngày giao dịch. Giá còn thiếu không phải giá bằng 0.",
    returns,
    introR,
  ),
  "r-charts": primer(
    "Decide what one observation represents before choosing a chart. A dated row can support a time plot; one point comparing the portfolio and benchmark needs both values on the same date. A benchmark is a reference for comparison, not the portfolio itself.",
    "Xác định một quan sát là gì trước khi vẽ. Dòng có ngày có thể dùng để vẽ chuỗi thời gian. Một điểm so danh mục với chuẩn cần hai giá trị ở cùng ngày. Chuẩn là mốc đối chiếu, không phải chính danh mục.",
    timeSeries,
  ),
  "r-series": primer(
    "A time series follows one quantity through time. A lag is an earlier observation, a level is the amount itself, and a first difference subtracts the preceding level. A forecast may only use information known at its forecast date; keep later actuals for evaluation.",
    "Chuỗi thời gian theo dõi một đại lượng qua các kỳ. Độ trễ là quan sát ở kỳ trước; mức là giá trị gốc; sai phân bậc một lấy mức hiện tại trừ mức liền trước. Khi dự báo chỉ dùng thông tin đã có tại thời điểm dự báo, giữ số thực tế sau đó để đánh giá.",
    timeSeries,
    forecasts,
  ),
  "r-risk": primer(
    "A return is a percentage change; a risk report often uses the opposite sign so positive loss means losing money. Compare observations over the same horizon. A threshold can flag an observation for review without proving it is a data error.",
    "Lợi suất là mức thay đổi theo phần trăm. Báo cáo rủi ro thường đổi dấu để số lỗ dương nghĩa là mất tiền. Chỉ so các quan sát có cùng kỳ hạn. Vượt ngưỡng là tín hiệu cần kiểm tra, chưa đủ để kết luận dữ liệu sai.",
    returns,
  ),
  var: primer(
    "Sort losses from smallest to largest. A loss quantile selects a threshold at a specified share of that distribution; there can still be losses above it. For Value at Risk (VaR), state both the horizon and confidence level.",
    "Xếp các khoản lỗ từ nhỏ đến lớn. Phân vị lỗ chọn một ngưỡng ứng với một tỷ lệ xác định trong phân phối; vẫn có thể lỗ cao hơn ngưỡng. Với VaR (giá trị chịu rủi ro), luôn nêu kỳ hạn và mức tin cậy.",
    returns,
    normal,
  ),
  realized: primer(
    "A log return is the difference of logged prices; consecutive log returns add. Squared intraday returns do not cancel when one move is up and another is down. Their sum summarizes within-day variability.",
    "Lợi suất log là hiệu giữa log của hai mức giá; các lợi suất log liền kỳ cộng được. Sau khi bình phương, biến động tăng và giảm trong ngày không triệt tiêu. Tổng các bình phương phản ánh độ biến động trong phiên.",
    returns,
  ),
  "r-pricing": primer(
    "A benchmark is a comparison return. A risk-free rate represents a cash reference for the same period; subtract it from both returns before comparing excess returns. A regression slope measures a fitted association, not a guaranteed gain or causal effect.",
    "Lợi suất chuẩn dùng để đối chiếu. Lãi suất phi rủi ro là mức tham chiếu tiền mặt cùng kỳ; trừ mức này khỏi cả hai lợi suất để so phần vượt trội. Hệ số góc hồi quy đo mối liên hệ ước lượng, không bảo đảm sinh lời và không chứng minh nhân quả.",
    returns,
    regression,
  ),
  factors: primer(
    "A return factor is a measured series used to explain common moves, such as market, size, or value returns. With several predictors, a coefficient describes a fitted change while the other included factors are held fixed.",
    "Nhân tố lợi suất là một chuỗi số dùng để giải thích biến động chung, chẳng hạn thị trường, quy mô hoặc giá trị. Khi có nhiều biến giải thích, hệ số của một nhân tố đo thay đổi ước lượng khi giữ các nhân tố còn lại cố định.",
    regression,
    portfolios,
  ),
  "r-volatility": primer(
    "Variance averages squared deviations; volatility is its square root and has the same units as the return. A conditional estimate uses information available at the forecast date. Check whether inputs are decimal returns or percentage points.",
    "Phương sai đo độ lệch bình phương trung bình. Độ biến động là căn bậc hai của phương sai và có cùng đơn vị với lợi suất. Ước lượng có điều kiện chỉ dùng số liệu đã biết tại thời điểm dự báo. Kiểm tra đầu vào là số thập phân hay điểm phần trăm.",
    returns,
    forecasts,
  ),
  "portfolio-var": primer(
    "Portfolio returns are weighted combinations of same-date asset returns. Two individually risky assets can offset each other on some dates. Calculate portfolio losses first; an average of individual loss quantiles generally gives a different result.",
    "Lợi suất danh mục là tổng có trọng số của lợi suất các tài sản cùng ngày. Hai tài sản biến động mạnh vẫn có thể bù trừ nhau ở một số ngày. Tính khoản lỗ của cả danh mục trước; bình quân phân vị lỗ từng tài sản thường cho kết quả khác.",
    portfolios,
  ),
  gmm: primer(
    "A residual is the observed outcome minus the fitted outcome. A moment restriction can require the average product of a residual and an instrument to be zero in the population. A useful instrument must also help explain the input of interest; correlation with that input alone does not establish validity.",
    "Phần dư là kết quả quan sát trừ kết quả mô hình khớp. Một điều kiện mô men có thể yêu cầu tích giữa phần dư và biến công cụ có kỳ vọng bằng 0. Biến công cụ còn phải giúp giải thích biến đầu vào cần nghiên cứu; riêng tương quan với đầu vào chưa đủ để kết luận hợp lệ.",
    regression,
  ),
  "variance-update": primer(
    "A one-step variance forecast uses the last observed shock and the preceding forecast. The shock affects the update through its square, so a positive and negative shock of the same size have the same effect in this model. The coefficients in this lesson are given, not estimated.",
    "Dự báo phương sai một bước dùng cú sốc vừa quan sát và dự báo liền trước. Mô hình đưa bình phương cú sốc vào cập nhật, nên hai cú sốc trái dấu nhưng cùng độ lớn có ảnh hưởng như nhau. Các hệ số ở bài này được cho sẵn, không phải kết quả ước lượng.",
    forecasts,
    returns,
  ),
  "r-portfolios": primer(
    "A portfolio weight is the share of the total invested in one asset. Portfolio return averages asset returns using those weights; risk also depends on how returns move together. A weight cap limits exposure, and the cash return used for comparison must match the observation horizon.",
    "Trọng số danh mục là tỷ lệ vốn đầu tư vào một tài sản. Lợi suất danh mục bình quân lợi suất từng tài sản theo trọng số; rủi ro còn phụ thuộc việc chúng biến động cùng hay ngược chiều. Trần trọng số giới hạn tỷ trọng, và lợi suất tiền mặt dùng để so phải cùng kỳ hạn.",
    portfolios,
  ),
  tangency: primer(
    "The Sharpe ratio measures excess return per unit of volatility. Subtract the cash rate before dividing by standard deviation, and use the same return horizon throughout. A portfolio that breaches a weight limit is not an available choice in the constrained comparison.",
    "Tỷ số Sharpe đo lợi suất vượt mức tiền mặt trên mỗi đơn vị biến động. Trừ lợi suất tiền mặt rồi mới chia cho độ lệch chuẩn; mọi đầu vào phải cùng kỳ hạn. Danh mục vượt trần trọng số không phải phương án khả thi khi có ràng buộc.",
    portfolios,
  ),
  "r-derivatives": primer(
    "A futures contract creates an obligation; an option gives its buyer a right in exchange for a premium. The underlying is what the contract references, the strike is the option's agreed exercise price, and expiry is the end of the contract. Keep price per unit separate from cash per contract.",
    "Hợp đồng tương lai tạo nghĩa vụ; quyền chọn trao quyền cho người mua đổi lấy phí. Tài sản cơ sở là đối tượng được hợp đồng tham chiếu. Giá thực hiện là giá thỏa thuận trong quyền chọn; đáo hạn là thời điểm hợp đồng kết thúc. Phân biệt giá mỗi đơn vị và số tiền mỗi hợp đồng.",
    vnFutures,
    options,
  ),
  futures: primer(
    "A futures contract is an exchange-standardized obligation on an underlying asset or index. The long side gains when the settlement price rises; the short side gains when it falls. The multiplier converts a price-point move into cash per contract; margin is collateral, not the maximum loss.",
    "Hợp đồng tương lai là nghĩa vụ được sở giao dịch chuẩn hóa, dựa trên tài sản hoặc chỉ số cơ sở. Bên mua có lãi khi giá thanh toán tăng, bên bán có lãi khi giá giảm. Hệ số nhân đổi số điểm biến động thành tiền mỗi hợp đồng. Ký quỹ là tài sản bảo đảm, không phải mức lỗ tối đa.",
    vnFutures,
    futures,
    settlement,
  ),
  payoff: primer(
    "A call gives its buyer the right to buy at the strike; a put gives the right to sell at the strike. A European option is exercisable only at expiry. With strike 100 and expiry price 107, a long call pays 7 per unit; after a premium of 3, nominal profit is 4.",
    "Quyền chọn mua cho phép người mua quyền mua tài sản ở giá thực hiện; quyền chọn bán cho phép bán ở giá đó. Quyền chọn kiểu châu Âu chỉ được thực hiện khi đáo hạn. Nếu giá thực hiện là 100 và giá đáo hạn là 107, quyền mua thu 7 mỗi đơn vị; trừ phí 3 thì lãi danh nghĩa là 4.",
    options,
  ),
  valuation: primer(
    "An option premium today is not the same as its payoff at expiry. The strike fixes the exercise price; higher volatility changes the range of possible future payoffs. Discounting expresses a future cash amount in today's units. This lesson prices European options under the stated model.",
    "Phí quyền chọn hôm nay không phải dòng tiền khi đáo hạn. Giá thực hiện được ấn định trong hợp đồng; độ biến động làm thay đổi phạm vi kết quả có thể xảy ra. Chiết khấu đưa tiền tương lai về giá trị hôm nay. Bài này định giá quyền chọn châu Âu theo các giả định đã nêu.",
    options,
    timeValue,
  ),
  monte: primer(
    "A European call pays only when the expiry price exceeds the strike; its buyer pays a premium up front. Monte Carlo averages simulated discounted payoffs, not observed prices. The standard error measures numerical uncertainty in that average, not the risk of holding the option.",
    "Quyền chọn mua châu Âu chỉ có dòng tiền khi giá đáo hạn cao hơn giá thực hiện; người mua trả phí từ đầu. Monte Carlo lấy trung bình dòng tiền mô phỏng đã chiết khấu, không lấy trung bình giá quan sát. Sai số chuẩn đo độ bất định của kết quả mô phỏng, không đo rủi ro nắm giữ quyền chọn.",
    options,
    timeValue,
  ),
  "r-indicators": primer(
    "A trading signal is a rule built from information available at a particular time. A close-based indicator can only be calculated after that close, so keep the signal date separate from the first possible execution. One basis point is one-hundredth of a percentage point.",
    "Tín hiệu giao dịch là quy tắc dùng thông tin đã có tại một thời điểm. Chỉ báo dựa trên giá đóng cửa chỉ tính được sau khi phiên kết thúc. Do đó, tách ngày phát tín hiệu khỏi ngày sớm nhất có thể khớp lệnh. Một điểm cơ bản bằng một phần trăm của một điểm phần trăm.",
    returns,
    timeSeries,
  ),
  average: primer(
    "A trailing average summarizes only the current and preceding observations. A simple moving average gives these values equal weight; an exponential average puts more weight on recent values. Neither is proof of future trend or trade profitability.",
    "Trung bình trượt lùi chỉ tóm tắt quan sát hiện tại và các quan sát liền trước. Trung bình trượt đơn dùng trọng số bằng nhau; trung bình trượt hàm mũ ưu tiên giá trị gần đây. Cả hai không chứng minh xu hướng hay lợi nhuận giao dịch trong tương lai.",
    timeSeries,
  ),
  "r-ml": primer(
    "A predictor is an input known when making a forecast; the target is the later outcome to predict. Fit a model on earlier rows and compare forecasts on later held-out rows using the same target dates. A baseline is a simple forecast the fitted model must be compared against.",
    "Biến dự báo là đầu vào đã biết khi lập dự báo; biến đích là kết quả về sau cần dự đoán. Khớp mô hình trên các dòng trước, rồi chấm dự báo trên các dòng giữ lại sau đó và cùng ngày đích. Mô hình chuẩn là cách dự báo đơn giản dùng để đối chiếu.",
    regression,
    forecasts,
  ),
  validation: primer(
    "Keep training, model selection, and final evaluation in chronological order. Do not choose a model by looking at final test errors. Mean absolute error averages the size of errors; root mean squared error gives larger errors more weight.",
    "Xếp huấn luyện, chọn mô hình và đánh giá cuối theo thứ tự thời gian. Không nhìn sai số của tập kiểm tra cuối để chọn mô hình. MAE là trung bình độ lớn sai số; RMSE nhạy hơn với sai số lớn.",
    forecasts,
    regression,
  ),
};

export function rPrerequisite(
  moduleId: string,
  sessionId: string,
  lang: 0 | 1,
) {
  const prefix = "financial-software-r-";
  if (!moduleId.startsWith(prefix) || !sessionId.startsWith(moduleId + "-"))
    return "";
  const section = moduleId.slice(prefix.length);
  const key = sessionId.slice(moduleId.length + 1);
  const applied = appliedRByKey.get(section);
  const slug = applied ? appliedSlug(applied, key) : key;
  const recipe = applied?.lessons[slug]?.recipe;
  const topic =
    slug === "brief"
      ? section
      : (recipe ??
        (slug.startsWith("probability-")
          ? "probability"
          : section === "r-series" && /arima|decision-memo|r-code/.test(slug)
            ? "validation"
            : section));
  const data = primers[topic] ?? primers[section];
  if (!data) return "";
  return [
    lang ? "## Kiến thức cần nắm trước" : "## Before you start",
    data.text[lang],
    `**${lang ? "Xem thêm nếu cần" : "Optional refresher"}:** ${data.reading
      .map(
        ({ name, url, vietnamese }) =>
          `[${name[lang]}](${url})${lang && !vietnamese ? " (tiếng Anh)" : !lang && vietnamese ? " (Vietnamese)" : ""}`,
      )
      .join(" · ")}`,
  ].join("\n\n");
}
