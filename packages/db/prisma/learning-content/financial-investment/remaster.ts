import { p } from "../textbook-path/model";
import {
  offlineInvestmentUnits,
  investmentOfflineBody,
} from "./offline-reading";
import { investmentWalkthroughs } from "./model-walkthroughs";
import { investmentFoundations } from "./remaster-foundations";
import { investmentImplementation } from "./remaster-implementation";
import { remasteredInvestmentFigures } from "./remaster-figures";
import {
  investmentDownloadRoot,
  investmentMarketSource,
} from "./vietnam-models";

const models: Readonly<Record<string, ReturnType<typeof p>>> = {
  ...investmentFoundations,
  ...investmentImplementation,
};
const figures = Object.entries(remasteredInvestmentFigures);
const firstUnitIds = offlineInvestmentUnits.map(({ id }) => id);
const chapterPath = [
  p(
    "1. Express the mandate and choose a numeraire and horizon.\n2. Separate objectives and measurable constraints from assumptions.\n3. Choose a policy benchmark and assign who monitors it.",
    "1. Viết nhiệm vụ và chọn đồng tiền, kỳ đánh giá.\n2. Tách mục tiêu, ràng buộc đo được và các giả định.\n3. Chọn chuẩn chính sách và phân công người theo dõi.",
  ),
  p(
    "1. Measure price, total, real and compound returns.\n2. Translate historical observations into inputs, with explicit uncertainty.\n3. Allocate between cash and a risky sleeve under constraints; check the result in Excel.",
    "1. Đo tỷ suất theo giá, toàn phần, thực và lũy kế.\n2. Từ quan sát lịch sử xây dựng đầu vào và ghi rõ độ bất định.\n3. Phân bổ giữa tiền và nhóm tài sản rủi ro trong giới hạn; đối chiếu kết quả bằng Excel.",
  ),
  p(
    "1. Identify common versus specific risk and estimate covariance.\n2. Map feasible two-asset weights to volatility and mean return.\n3. Find the minimum-variance point and stress correlation.",
    "1. Tách rủi ro chung và riêng, ước tính hiệp phương sai.\n2. Chuyển tổ hợp tỷ trọng khả thi thành độ biến động và tỷ suất trung bình.\n3. Tìm điểm phương sai tối thiểu và thử tăng tương quan.",
  ),
  p(
    "1. Estimate a one-factor regression.\n2. Contrast historical beta with CAPM and multifactor required returns.\n3. Measure tracking error and evaluate what historical alpha can and cannot show.",
    "1. Ước lượng hồi quy một nhân tố.\n2. Phân biệt beta lịch sử với tỷ suất yêu cầu theo CAPM và mô hình nhiều nhân tố.\n3. Đo tracking error và đánh giá giới hạn của alpha lịch sử.",
  ),
  p(
    "1. Convert bond prices into rate, curve and spread sensitivities.\n2. Test whether the portfolio can meet its liabilities.\n3. Translate foreign returns into VND and separate hedged notional from remaining exposure.",
    "1. Từ giá trái phiếu suy ra độ nhạy với lãi suất, từng nút đường cong và chênh lệch.\n2. Kiểm tra khả năng đáp ứng nghĩa vụ.\n3. Quy đổi tỷ suất ngoại tệ sang VND và tách phần đã phòng hộ khỏi phần còn mở.",
  ),
  p(
    "1. Measure drift before any trade.\n2. Compare calendar review and tolerance bands.\n3. Fund any trade, account for costs and confirm post-trade weights.",
    "1. Đo độ lệch tỷ trọng trước giao dịch.\n2. So sánh quy tắc theo lịch với quy tắc theo biên.\n3. Xác định nguồn tiền, tính chi phí và kiểm tra tỷ trọng sau giao dịch.",
  ),
  p(
    "1. Measure the return that fits the decision, with or without external flows.\n2. Match the benchmark and reconcile allocation, selection and interaction.\n3. Compare total versus active risk before judging results.",
    "1. Chọn cách đo tỷ suất phù hợp, có hoặc không có dòng tiền bên ngoài.\n2. Ghép đúng chuẩn rồi đối chiếu phần phân bổ, lựa chọn và tương tác.\n3. So rủi ro toàn danh mục với rủi ro chủ động trước khi kết luận.",
  ),
  p(
    "1. Separate monitoring thresholds from changes to the mandate.\n2. Test dated liquidity and challenge model outputs.\n3. Write the decision record and justify who can approve an exception.",
    "1. Tách ngưỡng theo dõi khỏi thay đổi nhiệm vụ đầu tư.\n2. Kiểm tra thanh khoản theo thời điểm và phản biện kết quả mô hình.\n3. Lập hồ sơ quyết định và giải thích ai được duyệt ngoại lệ.",
  ),
] as const;

const exercises: Readonly<
  Record<
    string,
    {
      sheet: string;
      intro: ReturnType<typeof p>;
      task: ReturnType<typeof p>;
      check: ReturnType<typeof p>;
    }
  >
> = {
  "returns-and-allocation-return-workshop": {
    sheet: "Returns",
    intro: p(
      "Use the CafeF adjusted closes in Data; VN-Index is a price index. Keep both interpretations separate.",
      "Dùng giá đóng cửa điều chỉnh của CafeF trong trang Data; VN-Index là chỉ số giá. Không diễn giải hai loại chuỗi như nhau.",
    ),
    task: p(
      "In Returns, enter price today ÷ price yesterday − 1 in B6:E94. Derive each asset's one-day mean and standard deviation. Compare February 4–June 13 wealth, indexed to 100, without summing daily changes. Submit the first FPT return, its ending index and one reason it differs from 100 plus the sum of daily returns.",
      "Trong Returns, nhập giá hôm nay chia giá hôm trước rồi trừ 1 ở B6:E94. Tính tỷ suất ngày bình quân và độ lệch chuẩn từng mã. So giá trị từ 4/2 đến 13/6 khi quy đầu kỳ về 100, không cộng tỷ suất ngày. Nộp tỷ suất FPT ngày đầu, chỉ số cuối kỳ và một lý do kết quả khác 100 cộng tổng tỷ suất ngày.",
    ),
    check: p(
      "The first FPT observation after the starting date is +0.0640%; indexed ending wealth is about 79.61. Linking multiplies growth factors, so a percentage loss applies to the wealth remaining from previous days.",
      "Tỷ suất FPT ở phiên đầu sau ngày gốc khoảng +0,0640%; chỉ số tài sản cuối kỳ khoảng 79,61. Khi ghép kỳ phải nhân hệ số tăng, vì mỗi khoản lỗ tính trên số tài sản còn lại sau những phiên trước.",
    ),
  },
  "diversification-covariance-workshop": {
    sheet: "Frontier",
    intro: p(
      "Use FPT and VCB from one date intersection. Complete Returns first, then use the matched daily changes in Frontier.",
      "Dùng FPT và VCB trong cùng tập ngày. Hoàn thành Returns trước, sau đó dùng các cặp tỷ suất ngày trong Frontier.",
    ),
    task: p(
      "Compute variances, covariance and correlation in B5:B8. Complete the 0%–100% FPT weight grid, then find the row with the lowest volatility. Report that grid weight, its daily volatility and what happens if you replace only the correlation with 0.90.",
      "Tính phương sai, hiệp phương sai và tương quan ở B5:B8. Hoàn thành lưới tỷ trọng FPT từ 0% đến 100% rồi tìm dòng có độ biến động thấp nhất. Báo tỷ trọng ở dòng đó, độ biến động ngày và điều gì thay đổi khi chỉ tăng tương quan lên 0,90.",
    ),
    check: p(
      "Sample correlation is 0.5711. The continuous minimum is about 27.94% FPT and 1.7441% daily volatility; the one-percentage-point grid chooses 28%. At 0.90 correlation the unconstrained minimum moves below zero FPT, so the long-only minimum is 100% VCB.",
      "Tương quan mẫu là 0,5711. Nghiệm trên miền liên tục khoảng 27,94% FPT, độ biến động ngày 1,7441%; lưới mỗi điểm phần trăm chọn 28%. Với tương quan 0,90, nghiệm chưa ràng buộc có tỷ trọng FPT âm, nên danh mục không bán khống chọn 100% VCB.",
    ),
  },
  "factor-exposures-beta-workshop": {
    sheet: "Exposure",
    intro: p(
      "Use the VN-Index as a price-based market proxy for a descriptive daily regression, not as a total-return benchmark.",
      "Dùng VN-Index chỉ phản ánh giá làm biến đại diện thị trường trong hồi quy mô tả theo ngày, không coi đó là chuẩn tỷ suất toàn phần.",
    ),
    task: p(
      "Estimate beta and intercept for each stock in Exposure using matched Returns columns. Cross-check beta with SLOPE. Change the regression window and explain why even a positive intercept in one window would not prove investment skill.",
      "Ước tính beta và hệ số chặn từng mã trong Exposure từ các cột cùng ngày ở Returns. Kiểm tra beta bằng SLOPE. Đổi khoảng ngày hồi quy rồi giải thích vì sao hệ số chặn dương ở một giai đoạn vẫn không chứng minh được năng lực đầu tư.",
    ),
    check: p(
      "Full-window sample betas are approximately FPT 1.036, VCB 1.008 and HPG 1.123. A window change can move beta and the intercept. The short sample and price-only market proxy rule out treating the intercept as a measure of persistent skill.",
      "Beta toàn mẫu xấp xỉ FPT 1,036; VCB 1,008; HPG 1,123. Đổi khoảng ngày có thể làm cả beta và hệ số chặn thay đổi. Không dùng mẫu ngắn và chỉ số giá để khẳng định hệ số chặn đo được năng lực bền vững.",
    ),
  },
  "rebalancing-funded-reset-workshop": {
    sheet: "Drift",
    intro: p(
      "This is a separate, historical monitoring exercise. It does not use the 650/350 account, the 12% trade cap, or the fees in the fictional reset above. Start at FPT/VCB/HPG weights of 50%/30%/20%, with no external flows and a monitoring band of ±3 percentage points on FPT.",
      "Đây là bài theo dõi riêng dùng giá lịch sử. Không dùng số dư 650/350, giới hạn giao dịch 12% hay mức phí của tình huống giả định ở trên. Bắt đầu với tỷ trọng FPT/VCB/HPG là 50%/30%/20%, không có dòng tiền ngoài; biên theo dõi FPT là ±3 điểm phần trăm.",
    ),
    task: p(
      "Grow each holding from the initial adjusted close and divide its value by current total wealth. Flag a breach only when the absolute drift exceeds three points. Report the first flagged date and final FPT weight if no rebalancing is executed. This task stops before simulating a fill.",
      "Tính giá trị từng mã từ giá điều chỉnh đầu kỳ rồi chia giá trị mã đó cho tổng tài sản hiện tại. Chỉ đánh dấu khi độ lệch tuyệt đối vượt ba điểm phần trăm. Báo ngày đầu có tín hiệu và tỷ trọng FPT cuối kỳ nếu không tái cân bằng. Bài này dừng trước bước mô phỏng khớp lệnh.",
    ),
    check: p(
      "First breach: 12 March 2025. The ending FPT weight is about 45.82% without trades. A signal known at close is not a fill at the same close; any simulation must specify execution timing and costs.",
      "Lần đầu vượt biên: 12/3/2025. Tỷ trọng FPT cuối kỳ khoảng 45,82% nếu không giao dịch. Tín hiệu có sau lúc đóng cửa không phải lệnh đã khớp ở chính giá đó; cần quy định thời điểm và phí nếu mô phỏng giao dịch.",
    ),
  },
  "performance-attribution-attribution-bridge-practice": {
    sheet: "Attribution",
    intro: p(
      "Compare the 50/30/20 stock basket with a one-third-each benchmark over one fixed period; both hold the same stocks and no flows occur.",
      "So danh mục cổ phiếu 50/30/20 với chuẩn chia mỗi mã một phần ba trên một kỳ cố định; cả hai giữ cùng mã và không có dòng tiền ngoài.",
    ),
    task: p(
      "Calculate each stock's full-period return and the benchmark return, then compute each Brinson–Fachler allocation effect in Attribution. Reconcile the sum with portfolio return minus benchmark return. Explain why the selection and interaction effects both vanish.",
      "Tính tỷ suất cả kỳ từng mã và tỷ suất chuẩn, rồi tính hiệu ứng phân bổ Brinson–Fachler ở Attribution. Đối chiếu tổng với tỷ suất danh mục trừ tỷ suất chuẩn. Giải thích vì sao cả hiệu ứng lựa chọn và tương tác đều bằng 0.",
    ),
    check: p(
      "The portfolio trails the equal-weight benchmark by about 2.89 percentage points. Both sides have identical returns within each holding, so r_Pi−r_Bi = 0. This numerical check is against the defined stock basket, not the VN-Index.",
      "Danh mục kém chuẩn chia đều khoảng 2,89 điểm phần trăm. Tỷ suất cùng mã ở hai bên giống nhau nên r_Pi−r_Bi = 0. Phép đối chiếu này dùng rổ cổ phiếu đã định, không dùng VN-Index.",
    ),
  },
};

function workbook(lang: 0 | 1, solution: boolean) {
  const suffix = lang ? "vi" : "en";
  const label = solution
    ? lang
      ? "Tải tệp Excel đã giải"
      : "Download the completed Excel workbook"
    : lang
      ? "Tải tệp Excel để làm bài"
      : "Download the Excel starter";
  return (
    "[" +
    label +
    "](" +
    investmentDownloadRoot +
    "/vietnam-portfolio-" +
    (solution ? "solution-" : "starter-") +
    suffix +
    ".xlsx)"
  );
}

export function withInvestmentRemaster(
  moduleId: string,
  id: string,
  stored: string,
  lang: 0 | 1,
) {
  const index = firstUnitIds.indexOf(moduleId as (typeof firstUnitIds)[number]);
  if (index < 0 || !id.startsWith(moduleId + "-")) return stored;
  const slug = id.slice(moduleId.length + 1);
  const base = investmentOfflineBody(moduleId, id, stored, lang);
  const figure = figures.find(([, f]) => f.target.id === id);
  const diagram = figure ? "\n\n::reading-figure " + figure[0] : "";
  const concept = /^textbook-([a-z-]+)-v1$/.exec(slug)?.[1];
  if (slug === "introduction") {
    return (
      "## " +
      (lang
        ? "Trình tự học và kết quả cần đạt"
        : "Study sequence and outcomes") +
      "\n\n" +
      chapterPath[index]![lang] +
      "\n\n" +
      base
    );
  }
  if (concept && Object.hasOwn(models, concept)) {
    const trace = investmentWalkthroughs[concept];
    return (
      "## " +
      (lang
        ? "Nền tảng và giả định của mô hình"
        : "Model foundations and assumptions") +
      "\n\n" +
      models[concept]![lang] +
      diagram +
      (trace ? "\n\n## " + trace[0][lang] + "\n\n" + trace[1][lang] : "") +
      "\n\n" +
      base
    );
  }
  const exercise = exercises[id.slice("financial-investment-".length)];
  if (!exercise) return base + diagram;
  const h =
    slug === "funded-reset-workshop"
      ? lang
        ? "Bài riêng: theo dõi tỷ trọng theo giá lịch sử"
        : "Separate exercise: monitor weights using historical prices"
      : lang
        ? "Thực hành Excel với dữ liệu Việt Nam"
        : "Excel application with Vietnamese market data";
  const datasets =
    "[" +
    (lang ? "Tải CSV gốc" : "Download the source CSV") +
    "](" +
    investmentDownloadRoot +
    "/vietnam-market-2025.csv) · [Source](" +
    investmentMarketSource +
    ")";
  return [
    base,
    "## " + h,
    exercise.intro[lang],
    diagram.trim(),
    workbook(lang, false) + " · " + datasets,
    (lang ? "**Trang tính:** " : "**Worksheet:** ") +
      "`" +
      exercise.sheet +
      "`. " +
      exercise.task[lang],
    "::reading-answer",
    (lang
      ? "Chỉ mở để đối chiếu sau khi tự làm. "
      : "Open this reference after attempting the task. ") +
      exercise.check[lang] +
      "\n\n" +
      workbook(lang, true),
    "::end-reading-answer",
  ]
    .filter(Boolean)
    .join("\n\n");
}
