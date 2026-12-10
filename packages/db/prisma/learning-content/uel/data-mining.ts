import { pair as p, topic } from "../studios/model";
import { concept as c, type ModuleMaterial, type Text } from "./types";

const examples = [
  p("Reference case", "Trường hợp chuẩn"),
  p("Change one input", "Đổi một đầu vào"),
  p("New reporting period", "Kỳ báo cáo mới"),
] as const;
type Inputs = ReturnType<ModuleMaterial["samples"]>;
function skill(
  key: string,
  title: Text,
  definition: Text,
  mechanism: Text,
  example: Text,
  boundary: Text,
  decision: Text,
  distractor: Text,
  transfer: Text,
  evidence: Text,
) {
  return c(
    key,
    title,
    definition,
    mechanism,
    example,
    boundary,
    decision,
    distractor,
    transfer,
    p(
      `${decision[0]} Verify it independently: ${evidence[0]}`,
      `${decision[1]} Kiểm tra độc lập: ${evidence[1]}`,
    ),
    evidence,
  );
}
function lab(
  key: string,
  title: Text,
  definition: Text,
  en: readonly [string, string, string, string],
  vi: readonly [string, string, string, string],
  formula: Text,
  values: readonly [Inputs, Inputs, Inputs],
  interpretation: Text,
  calculate: (a: number, b: number, c: number) => number,
  python: string,
): ModuleMaterial["studio"] {
  return topic(
    `uel-mining-${key}`,
    title,
    definition,
    en,
    vi,
    formula,
    examples.map(
      (label, i) => [label, values[i]!] as const,
    ) as unknown as ModuleMaterial["studio"]["examples"],
    interpretation,
    calculate,
    python,
  );
}

const workflow: ModuleMaterial = {
  key: "workflow",
  topics: [
    c(
      "decision",
      p(
        "Start with a decision, not a model",
        "Bắt đầu từ quyết định, không phải mô hình",
      ),
      p(
        "Data mining is the systematic search for useful patterns in data. Usefulness depends on a defined decision, who will act, and the cost of being wrong.",
        "Khai thác dữ liệu là tìm có hệ thống các mẫu hữu ích trong dữ liệu. Tính hữu ích phụ thuộc vào quyết định, người sẽ hành động và hậu quả khi sai.",
      ),
      p(
        "Frame a question with an observation unit, a date, a measurable outcome, and an action. A prediction ranks cases; it does not prove that intervening changes outcomes.",
        "Đặt câu hỏi với đơn vị quan sát, mốc thời gian, kết quả đo được và hành động. Dự báo xếp hạng trường hợp, không chứng minh can thiệp làm đổi kết quả.",
      ),
      p(
        "A service team can call 60 accounts weekly. Rather than maximize overall accuracy, it ranks accounts by probability of a missed payment within 30 days and audits the top 60 for missed cases and burden.",
        "Đội dịch vụ gọi được 60 tài khoản mỗi tuần. Thay vì tối đa độ chính xác chung, đội xếp hạng nguy cơ chậm trả trong 30 ngày và kiểm tra 60 tài khoản đầu về lỗi bỏ sót và gánh nặng.",
      ),
      p(
        "A high-risk ranking does not show that calls improve repayment. Compare outreach outcomes under a separately designed evaluation before widening the policy.",
        "Xếp hạng nguy cơ cao không cho biết cuộc gọi có cải thiện trả nợ. Cần đánh giá tác động của tiếp cận riêng trước khi mở rộng chính sách.",
      ),
      p(
        "Define which 60 eligible accounts a reviewer can contact and the 30-day outcome.",
        "Xác định 60 tài khoản đủ điều kiện có thể liên hệ và kết quả trong 30 ngày.",
      ),
      p(
        "Train the largest available model before deciding how its scores will be used.",
        "Huấn luyện mô hình lớn nhất trước khi xác định cách dùng điểm.",
      ),
      p(
        "A support team wants to predict late first payments but can review only 60 accounts a week. The manager asks for 95% accuracy.",
        "Đội hỗ trợ muốn dự báo chậm kỳ trả đầu, chỉ xem được 60 tài khoản mỗi tuần. Quản lý yêu cầu độ chính xác 95%.",
      ),
      p(
        "Use the workload as a constraint. Check the fraction of confirmed late payments among the top 60, coverage of all late cases, and false alerts; a majority-class baseline could already give 95% accuracy.",
        "Dùng tải công việc làm ràng buộc. Kiểm tra tỷ lệ chậm trả thật trong 60 hồ sơ đầu, độ bao phủ mọi ca chậm và cảnh báo sai; dự báo lớp đa số có thể đã đạt 95%.",
      ),
      p(
        "A decision brief names eligible accounts, review capacity, prediction horizon and outcomes observed after scoring.",
        "Bản mô tả quyết định nêu hồ sơ đủ điều kiện, năng lực xem xét, kỳ hạn và kết quả quan sát sau thời điểm chấm điểm.",
      ),
    ),
    c(
      "grain",
      p("Observation unit and data grain", "Đơn vị quan sát và mức chi tiết"),
      p(
        "Grain is what one row stands for. A customer, an account-month and a transaction are different units even when they share a customer identifier.",
        "Mức chi tiết xác định mỗi dòng biểu diễn gì. Khách hàng, tài khoản-tháng và giao dịch là các đơn vị khác nhau dù có cùng mã khách.",
      ),
      p(
        "Choose the grain required by the decision, build a unique key at that grain, and summarize the finer-grain table before joining against it.",
        "Chọn mức chi tiết phù hợp quyết định, tạo khóa duy nhất ở mức đó, rồi tổng hợp bảng chi tiết hơn trước khi nối.",
      ),
      p(
        "One account has three debits in April. Joining monthly attributes directly to the transaction rows repeats its limit three times. Group the three debits by account and month before joining the total.",
        "Một tài khoản có ba khoản ghi nợ tháng tư. Nối trực tiếp thuộc tính tháng với giao dịch làm hạn mức lặp ba lần. Gom ba giao dịch theo tài khoản và tháng rồi mới nối tổng.",
      ),
      p(
        "Multiple accounts can belong to one customer. A unique account-month does not guarantee independent observations at customer level.",
        "Một khách có nhiều tài khoản. Khóa tài khoản-tháng duy nhất không đảm bảo quan sát độc lập ở cấp khách hàng.",
      ),
      p(
        "Aggregate to account-month and verify that the join does not increase the number of account-months.",
        "Tổng hợp theo tài khoản-tháng và kiểm tra số dòng tài khoản-tháng không tăng khi nối.",
      ),
      p(
        "Sum the limit in the joined transaction table because the account ID matches.",
        "Cộng hạn mức trong bảng giao dịch đã nối vì mã tài khoản khớp.",
      ),
      p(
        "A credit limit table has one row per account-month and the payment table has one row per debit, including repeat account IDs. The question is total exposure by account-month.",
        "Bảng hạn mức có một dòng mỗi tài khoản-tháng; bảng trả tiền có một dòng mỗi khoản ghi nợ, lặp mã tài khoản. Cần tổng dư nợ theo tài khoản-tháng.",
      ),
      p(
        "Confirm the target grain and count rows by both keys. Join a monthly payment summary and flag missing months instead of treating absence as a payment of zero unless verified.",
        "Xác nhận đơn vị và đếm theo cả hai khóa. Nối bảng tổng hợp trả tiền theo tháng và đánh dấu tháng thiếu; không coi thiếu là trả 0 nếu chưa xác minh.",
      ),
      p(
        "Compare uniqueness, row counts, and totals at account-month grain before and after joining.",
        "So sánh tính duy nhất, số dòng và tổng ở cấp tài khoản-tháng trước và sau khi nối.",
      ),
    ),
    c(
      "evidence",
      p("Discovery versus verification", "Khám phá và kiểm chứng"),
      p(
        "Discovery proposes a pattern using exploratory summaries; verification tests a predeclared pattern on data not used to discover it.",
        "Khám phá đề xuất mẫu từ tóm tắt thăm dò; kiểm chứng đánh giá mẫu đã nêu trước trên dữ liệu chưa dùng để tìm mẫu.",
      ),
      p(
        "Keep a log of filters and candidate patterns. Freeze one measurable claim before viewing the next period, so a chance winner is not mistaken for a repeatable effect.",
        "Ghi lại bộ lọc và mẫu ứng viên. Chốt một nhận định đo được trước khi xem kỳ tiếp theo để không nhầm kết quả ngẫu nhiên thành hiệu ứng lặp lại.",
      ),
      p(
        "A team finds a sharp cancellation spike on one of 24 segment charts. It tests the exact segment and rate difference on the next month rather than announcing the largest April spike as a discovery.",
        "Đội thấy hủy tăng mạnh trên một trong 24 biểu đồ phân khúc. Họ kiểm tra đúng phân khúc và chênh lệch tỷ lệ vào tháng sau thay vì kết luận từ đỉnh lớn nhất tháng tư.",
      ),
      p(
        "Even a repeated pattern can come from a shared calendar or logging change. Verification supports reproducibility, not necessarily a causal explanation.",
        "Mẫu lặp lại vẫn có thể do lịch hoặc thay đổi ghi nhật ký chung. Kiểm chứng hỗ trợ tính tái lập, chưa chắc xác định nguyên nhân.",
      ),
      p(
        "Freeze the segment rule, outcome and baseline, then test them on a new period.",
        "Chốt quy tắc phân khúc, kết quả và mốc so sánh, rồi kiểm tra trên kỳ mới.",
      ),
      p(
        "Report the largest difference in the exploration as confirmed without retesting.",
        "Báo chênh lệch lớn nhất khi khám phá là đã xác nhận mà không kiểm tra lại.",
      ),
      p(
        "After examining 30 merchant groups, an analyst finds one with an unusually high return rate. What should happen before it is used to change staffing?",
        "Sau khi xem 30 nhóm đơn vị bán, nhà phân tích thấy một nhóm hoàn hàng rất cao. Cần làm gì trước khi dùng kết quả đổi lịch nhân sự?",
      ),
      p(
        "Predefine the group and return condition, document exposure and return windows, then replicate on later data; consider holidays and processing policy on both periods.",
        "Định trước nhóm và điều kiện hoàn, ghi cửa sổ doanh số và hoàn, rồi lặp trên dữ liệu sau; xét tác động ngày lễ và chính sách xử lý của hai kỳ.",
      ),
      p(
        "A separate validation dataset uses the same approved definitions without revisiting the candidate search.",
        "Tập kiểm chứng riêng dùng đúng định nghĩa đã chốt, không dò lại toàn bộ ứng viên.",
      ),
    ),
    c(
      "cutoff",
      p(
        "Information available at decision time",
        "Thông tin có mặt lúc ra quyết định",
      ),
      p(
        "Prediction-time leakage occurs when an input includes information not actually observable when a decision is made.",
        "Rò rỉ tại thời điểm dự báo xảy ra khi đầu vào chứa thông tin chưa quan sát được vào lúc quyết định.",
      ),
      p(
        "For each candidate field record event time and availability time; include it only if both are compatible with the cutoff. Separate the label horizon from the observation window.",
        "Với mỗi trường ghi thời điểm sự kiện và thời điểm có dữ liệu; chỉ đưa vào khi cả hai phù hợp mốc cắt. Tách kỳ đo nhãn khỏi cửa sổ quan sát.",
      ),
      p(
        "If late payments are scored on Monday, a fee posted Wednesday must not predict the Monday score. It can still be recorded as evidence when auditing the outcome.",
        "Nếu dự báo trả chậm vào thứ hai, phí ghi thứ tư không được dùng để lập điểm thứ hai. Phí vẫn có thể dùng làm bằng chứng khi kiểm tra kết quả.",
      ),
      p(
        "The transaction date alone is not enough if the source system arrives at end of day or revised history overwrites the original record.",
        "Ngày giao dịch không đủ nếu hệ thống nguồn gửi dữ liệu cuối ngày hoặc lịch sử chỉnh sửa ghi đè bản gốc.",
      ),
      p(
        "Exclude the post-decision field and preserve the timestamp at which each input became available.",
        "Loại trường xuất hiện sau quyết định và giữ mốc thời gian từng đầu vào có thể dùng.",
      ),
      p(
        "Keep post-decision fields if they make validation scores better.",
        "Giữ trường phát sinh sau quyết định nếu làm điểm đánh giá tăng.",
      ),
      p(
        "A closing balance is computed at midnight. The fraud-review queue is built at noon, using a retrospective file labeled with the same date.",
        "Số dư cuối ngày tính lúc nửa đêm. Hàng đợi rà soát lập lúc trưa bằng tệp hồi cứu có cùng ngày.",
      ),
      p(
        "Use a balance available at noon or the prior close, not today’s closing value. Backtest with the cutoffs and data publication lags the reviewer actually faced.",
        "Dùng số dư có lúc trưa hoặc cuối ngày trước, không dùng số dư cuối hôm nay. Kiểm thử theo mốc cắt và độ trễ công bố thực tế.",
      ),
      p(
        "Timestamp documentation shows the cutoff, field release time, and future label period on a single timeline.",
        "Tài liệu mốc thời gian thể hiện thời điểm cắt, công bố từng trường và kỳ tạo nhãn trong tương lai.",
      ),
    ),
  ],
  studio: lab(
    "workflow",
    p(
      "Decision yield versus a baseline",
      "Hiệu suất quyết định so với mốc chuẩn",
    ),
    p(
      "Yield is the share of reviews that confirm the target outcome. It uses reviewed cases as the denominator, not all eligible cases.",
      "Hiệu suất là tỷ lệ hồ sơ đã rà soát có kết quả mục tiêu. Mẫu số là hồ sơ đã rà soát, không phải tất cả hồ sơ đủ điều kiện.",
    ),
    [
      "Confirmed cases",
      "Reviews",
      "Baseline yield (%)",
      "Lift over baseline (percentage points)",
    ],
    [
      "Ca xác nhận",
      "Lượt rà soát",
      "Hiệu suất chuẩn (%)",
      "Chênh với chuẩn (điểm phần trăm)",
    ],
    p(
      "Divide confirmed cases by reviews, multiply by 100, then subtract the baseline rate stated in percent.",
      "Chia số ca xác nhận cho lượt rà soát, nhân 100, rồi trừ tỷ lệ chuẩn tính theo phần trăm.",
    ),
    [
      [18, 60, 15],
      [24, 60, 15],
      [22, 80, 14],
    ],
    p(
      "A positive lift measures better selection under this review budget. It does not measure the benefit of contacting accounts.",
      "Chênh dương đo chọn hồ sơ tốt hơn ở ngân sách rà soát này, không đo lợi ích của việc liên hệ.",
    ),
    (a, b, c) => (100 * a) / b - c,
    "answer = 100 * a / b - c",
  ),
  samples: (i) => [14 + i, 50 + 3 * i, 10 + (i % 13)],
  reading: [
    "scikit-learn: data leakage and pipelines",
    "https://scikit-learn.org/stable/common_pitfalls.html#data-leakage",
    p(
      "Read the definition and recommended split order; apply it to the balance timestamps.",
      "Đọc định nghĩa và thứ tự chia mẫu; áp dụng vào thời điểm có số dư.",
    ),
  ],
  case: [
    p(
      "A lender sees higher first-payment delays in one weekly snapshot. The file mixes transaction rows with account attributes, contains an end-of-week field, and reviewers can examine only 80 accounts.",
      "Đơn vị cho vay thấy chậm trả kỳ đầu tăng trong ảnh chụp tuần. Tệp trộn dòng giao dịch với thuộc tính tài khoản, có trường cuối tuần, và đội chỉ xem được 80 hồ sơ.",
    ),
    p(
      "Write a three-part decision brief: account-week key, allowed inputs at Monday scoring, and a check for lift against a fixed-budget baseline in a future week.",
      "Viết bản ghi ba phần: khóa tài khoản-tuần, đầu vào dùng được lúc chấm điểm thứ hai và cách kiểm tra mức cải thiện so với chuẩn cùng ngân sách ở tuần sau.",
    ),
    p(
      "Show unique account-week rows, measured availability before scoring, and confirmed delays over the same 80-review denominator in a held-out week.",
      "Chứng minh dòng tài khoản-tuần duy nhất, đầu vào có trước mốc chấm, và ca chậm xác nhận trên cùng mẫu số 80 ở tuần kiểm chứng.",
    ),
  ],
};

const preparation: ModuleMaterial = {
  key: "preparation",
  topics: [
    c(
      "types",
      p(
        "Raw types, keys and timestamps",
        "Kiểu dữ liệu thô, khóa và mốc thời gian",
      ),
      p(
        "A schema records names, types, units and valid values. Identifiers can consist of digits without being numerical measurements.",
        "Lược đồ ghi tên, kiểu, đơn vị và giá trị hợp lệ. Mã định danh có thể toàn chữ số mà không phải đại lượng đo.",
      ),
      p(
        "Parse into a staging table with field-level checks. Dates need time zones and ordering; amounts need currency and scale; keys need a uniqueness rule.",
        "Phân tích kiểu vào bảng trung gian với kiểm tra từng trường. Ngày cần múi giờ và thứ tự; số tiền cần đơn vị; khóa cần quy tắc duy nhất.",
      ),
      p(
        "Merchant IDs 0012 and 12 may refer to different sources. Keep the raw key and add a documented mapping instead of stripping zeros silently.",
        "Mã đơn vị bán 0012 và 12 có thể thuộc nguồn khác nhau. Giữ mã thô và thêm ánh xạ đã lập tài liệu thay vì tự bỏ số 0.",
      ),
      p(
        "Two valid source timestamps may describe business date and ingestion date. Do not mark one as invalid simply because they differ.",
        "Hai mốc hợp lệ có thể lần lượt là ngày nghiệp vụ và ngày nạp. Không đánh dấu sai chỉ vì chúng khác nhau.",
      ),
      p(
        "Retain raw identifiers and parse the amount using its declared currency and scale.",
        "Giữ mã thô và đọc số tiền theo tiền tệ, thang đo được công bố.",
      ),
      p(
        "Convert every column made of digits into a floating-point number.",
        "Đổi mọi cột toàn chữ số thành số dấu phẩy động.",
      ),
      p(
        "A file mixes text account identifiers with leading zeros and whole prices expressed in thousands of VND. A merge currently drops many accounts.",
        "Tệp trộn mã tài khoản có số 0 đầu với giá nguyên tính nghìn đồng. Phép nối hiện làm mất nhiều tài khoản.",
      ),
      p(
        "Keep account IDs as text; audit zero-padding and namespaces on both feeds. Convert amounts to a common unit only after checking the metadata and rounding rule.",
        "Giữ mã tài khoản dạng văn bản; kiểm tra đệm số 0 và phạm vi mã ở hai nguồn. Chỉ đổi tiền về cùng đơn vị sau khi kiểm metadata và quy tắc làm tròn.",
      ),
      p(
        "A key audit lists unmatched values and original representations; unit checks reconcile totals after conversion.",
        "Báo cáo khóa ghi mã không khớp và dạng gốc; kiểm tra đơn vị đối chiếu tổng sau quy đổi.",
      ),
    ),
    c(
      "scale",
      p("Scaling numerical features", "Đổi thang đặc trưng số"),
      p(
        "Scaling transforms values to comparable units. Standardization subtracts the training mean and divides by training standard deviation; min-max scaling uses the minimum and range.",
        "Đổi thang đưa giá trị về đơn vị so sánh được. Chuẩn hóa z trừ trung bình huấn luyện và chia độ lệch chuẩn; min-max dùng cực tiểu và khoảng biến thiên.",
      ),
      p(
        "Fit scaling on the training subset only and apply the same transformation to validation. Large scales otherwise dominate common distance metrics.",
        "Ước lượng phép đổi thang chỉ trên mẫu huấn luyện và áp cùng phép biến đổi cho kiểm định. Thang lớn nếu không sẽ chi phối độ đo khoảng cách thường dùng.",
      ),
      p(
        "With training mean 20 minutes and deviation 5, waiting 30 minutes is two deviations above average. The number 2 is unitless and is not a waiting time.",
        "Trung bình mẫu 20 phút và độ lệch 5; đợi 30 phút cao hơn hai độ lệch chuẩn. Số 2 không có đơn vị và không phải thời gian đợi.",
      ),
      p(
        "A constant feature has zero variance and carries no within-sample distance information. It cannot be divided by zero.",
        "Đặc trưng hằng có phương sai bằng 0 và không cung cấp khoảng cách nội mẫu. Không được chia cho 0.",
      ),
      p(
        "Fit on training and reuse its parameters in every later split.",
        "Ước lượng từ mẫu huấn luyện rồi giữ tham số cho các phần dữ liệu sau.",
      ),
      p(
        "Center the validation rows using their own mean before comparing model performance.",
        "Trừ trung bình riêng của kiểm định trước khi so sánh mô hình.",
      ),
      p(
        "A lender uses waiting time in minutes and loan amount in VND in a neighbor model. New loan amounts became larger in validation.",
        "Đơn vị cho vay đưa thời gian chờ theo phút và khoản vay theo đồng vào mô hình lân cận. Khoản vay tăng trong kiểm định.",
      ),
      p(
        "Fit a scaler on training for each numerical input, then quantify how far validation values moved with the same reference. Inspect drift instead of re-centering it away.",
        "Ước lượng thang trên mẫu huấn luyện cho từng đầu vào số, rồi đo mức dịch chuyển ở mẫu kiểm định theo cùng mốc. Kiểm tra trôi thay vì xóa bằng trừ trung bình mới.",
      ),
      p(
        "Store the fitted means and scales with the model and log out-of-range values.",
        "Lưu trung bình và hệ số thang cùng mô hình, rồi ghi các giá trị ngoài khoảng.",
      ),
    ),
    c(
      "missing-outliers",
      p(
        "Missing values and outlying observations",
        "Giá trị thiếu và quan sát ngoại lai",
      ),
      p(
        "Missing means a value was not measured or is unavailable. An outlier is unusual relative to a specified comparison group, not necessarily incorrect.",
        "Giá trị thiếu chưa đo hoặc không sẵn có. Ngoại lai là bất thường so với nhóm tham chiếu, không nhất thiết sai.",
      ),
      p(
        "Count missingness by time and group, preserve flags, fit imputation on training only, and assess sensitivity. Before removing a large transaction, compare its timestamp, unit and source record.",
        "Đếm thiếu theo thời gian và nhóm, giữ cờ, ước lượng điền trên tập huấn luyện và đánh giá độ nhạy. Trước khi bỏ giao dịch lớn, kiểm mốc, đơn vị và bản gốc.",
      ),
      p(
        "A branch records 0 for approved zero-fee transfers but leaves fees blank after a system outage. Filling blanks with zero biases average fees toward zero.",
        "Chi nhánh ghi 0 cho giao dịch được miễn phí nhưng bỏ trống phí khi sự cố. Điền trống bằng 0 kéo phí trung bình về 0.",
      ),
      p(
        "Missingness related to the true unobserved value cannot be repaired by a single median without assumptions. Report a range of plausible conclusions.",
        "Nếu thiếu phụ thuộc giá trị thật chưa quan sát, trung vị không khắc phục được nếu không có giả định. Báo khoảng kết luận hợp lý.",
      ),
      p(
        "Audit missingness by source and retain a quality flag before deciding how to fill or exclude.",
        "Kiểm tra tình trạng thiếu theo nguồn và giữ cờ chất lượng trước khi quyết định điền hay loại.",
      ),
      p(
        "Delete both blank rows and all large amounts without investigating why they appear.",
        "Xóa dòng trống và mọi khoản lớn mà không tìm hiểu nguyên nhân.",
      ),
      p(
        "Missing transaction amounts cluster in a single channel after a software update. A second group has unusually large but verified wholesale transactions.",
        "Số tiền thiếu tập trung ở một kênh sau cập nhật. Nhóm khác có giao dịch bán buôn rất lớn nhưng đã xác minh.",
      ),
      p(
        "Report the pipeline incident separately. Keep verified wholesale observations, use a robust summary by segment, and treat the missing channel as uncertain until a source replay.",
        "Báo riêng sự cố đường ống. Giữ giao dịch bán buôn đã xác minh, dùng thống kê vững theo phân khúc và coi kênh thiếu là bất định đến khi nạp lại.",
      ),
      p(
        "A segment-level missingness table and source-verified extreme rows distinguish failure from genuine variation.",
        "Bảng tỷ lệ thiếu theo phân khúc và các dòng cực đoan đã đối chiếu nguồn phân biệt lỗi với biến động thật.",
      ),
    ),
    c(
      "ordered-transform",
      p("Changes, ratios and smoothing", "Sai phân, tỷ lệ và làm trơn"),
      p(
        "First differences subtract the prior value; relative changes divide that difference by the prior value. A trailing moving average summarizes the current and recent observations.",
        "Sai phân bậc nhất trừ giá trị trước; thay đổi tương đối chia sai phân cho giá trị trước. Trung bình trượt phía sau tóm tắt hiện tại và quan sát gần đây.",
      ),
      p(
        "Sort within entity and time, align periods, and decide how to treat gaps. Use only prior and current values for a feature computed at the present cutoff.",
        "Sắp xếp trong từng đối tượng theo thời gian, căn kỳ và xử lý khoảng trống. Chỉ dùng quá khứ và hiện tại cho đặc trưng tại mốc hiện tại.",
      ),
      p(
        "Sales move from 80 to 100 orders. The difference is 20 orders and relative growth is 25%. A trailing mean of days 70, 80, 100 smooths the latest spike without looking ahead.",
        "Đơn tăng từ 80 lên 100. Sai phân là 20 đơn và tăng tương đối 25%. Trung bình trượt 70, 80, 100 làm dịu đỉnh gần nhất mà không nhìn trước.",
      ),
      p(
        "Growth from zero is undefined as a percentage; report levels or a first nonzero transition. A centered moving average uses future data.",
        "Tăng từ 0 không có tỷ lệ phần trăm xác định; báo mức hoặc sự kiện từ 0 sang dương. Trung bình trượt giữa dùng dữ liệu tương lai.",
      ),
      p(
        "Report the absolute change and flag the undefined growth rate if the base is zero.",
        "Báo thay đổi tuyệt đối và đánh dấu tốc độ tăng không xác định nếu gốc bằng 0.",
      ),
      p(
        "Set the growth rate from zero to 100% regardless of the final volume.",
        "Gán tốc độ tăng từ 0 thành 100% không xét mức cuối.",
      ),
      p(
        "A branch reporting zero orders on its launch date has 18 the next day. The dashboard requests one growth percentage for every branch.",
        "Chi nhánh báo 0 đơn ngày khai trương, hôm sau có 18. Bảng điều khiển yêu cầu một tỷ lệ tăng cho mỗi chi nhánh.",
      ),
      p(
        "Show the change of 18 orders with denominator zero and keep the rate unavailable. Distinguish a genuine zero from an unreported launch day.",
        "Hiển thị tăng 18 đơn với mẫu số 0 và để tỷ lệ không xác định. Phân biệt số 0 thật với ngày khai trương chưa báo.",
      ),
      p(
        "Compare raw daily levels, actual days elapsed and the previous nonmissing observation in the same group.",
        "So sánh mức từng ngày, số ngày thực tế và quan sát trước không thiếu trong cùng nhóm.",
      ),
    ),
  ],
  studio: lab(
    "preparation",
    p("Normalize against a fixed reference", "Chuẩn hóa theo mốc cố định"),
    p(
      "A standardized score is the number of training standard deviations above or below the training mean.",
      "Điểm chuẩn hóa cho biết cách trung bình huấn luyện bao nhiêu độ lệch chuẩn, theo chiều trên hoặc dưới.",
    ),
    [
      "Observed time (min)",
      "Training mean (min)",
      "Training deviation (min)",
      "Standardized score",
    ],
    [
      "Thời gian quan sát (phút)",
      "Trung bình huấn luyện (phút)",
      "Độ lệch chuẩn huấn luyện (phút)",
      "Điểm chuẩn hóa",
    ],
    p(
      "Subtract the training mean and divide by the strictly positive training standard deviation. Do not refit the reference on the observed record.",
      "Trừ trung bình huấn luyện và chia độ lệch chuẩn huấn luyện dương. Không ước lượng lại mốc từ bản ghi đang xét.",
    ),
    [
      [33, 25, 4],
      [21, 25, 4],
      [47, 34, 5],
    ],
    p(
      "The sign shows direction and the magnitude shows distance from the training mean. It is not itself a probability.",
      "Dấu cho biết chiều, trị tuyệt đối cho biết độ xa so với trung bình. Đây không phải xác suất.",
    ),
    (a, b, c) => (a - b) / c,
    "answer = (a - b) / c",
  ),
  samples: (i) => [24 + 2 * i, 18 + i, (i % 2) + 4],
  reading: [
    "pandas: working with missing data",
    "https://pandas.pydata.org/docs/user_guide/missing_data.html",
    p(
      "Read the sections on missing-value sentinels and detection.",
      "Đọc phần ký hiệu giá trị thiếu và cách phát hiện.",
    ),
  ],
  case: [
    p(
      "A payments dashboard combines blank and zero fee entries, one thousand-VND feed and one VND feed, and a spike in wholesale transactions.",
      "Bảng thanh toán trộn phí trống và phí 0, một nguồn nghìn đồng và một nguồn đồng, cùng đỉnh giao dịch bán buôn.",
    ),
    p(
      "Write a data contract and explain which comparison can be made after conversion, which needs investigation, and which apparent anomaly should be kept.",
      "Viết hợp đồng dữ liệu và nêu so sánh nào làm được sau quy đổi, điều gì cần kiểm tra và bất thường nào nên giữ.",
    ),
    p(
      "Preserve raw units and missing flags, reconcile totals after conversion, and distinguish validated wholesale amounts from source errors.",
      "Giữ đơn vị gốc và cờ thiếu, đối chiếu tổng sau đổi đơn vị và phân biệt khoản bán buôn xác nhận với lỗi nguồn.",
    ),
  ],
};

const visualization: ModuleMaterial = {
  key: "visualization",
  topics: [
    skill(
      "distribution",
      p("Distributions and binning", "Phân phối và chia khoảng"),
      p(
        "A histogram counts or measures density within numeric intervals. A bar chart compares labeled categories, not contiguous numeric intervals.",
        "Histogram đếm hoặc đo mật độ theo khoảng số. Biểu đồ cột so sánh nhóm tên, không phải các khoảng số liên tiếp.",
      ),
      p(
        "Fix common bins when comparing distributions. With unequal widths, use density so area, not height alone, represents frequency.",
        "Giữ khoảng chia chung khi so phân phối. Nếu khoảng rộng khác nhau, dùng mật độ để diện tích, không phải chiều cao, biểu thị tần số.",
      ),
      p(
        "Of 80 transfers, 40 are below 10 million VND and 40 between 10 and 30 million. The counts match, but the first interval has twice the frequency per million VND.",
        "Trong 80 giao dịch, 40 dưới 10 triệu và 40 từ 10 đến 30 triệu. Số lượng bằng nhau nhưng mật độ theo triệu đồng của khoảng đầu gấp đôi.",
      ),
      p(
        "A strong right tail may vanish in overly wide bins. Inspect quantiles and multiple reasonable bin widths.",
        "Đuôi phải dài có thể biến mất khi khoảng quá rộng. Kiểm phân vị và vài độ rộng hợp lý.",
      ),
      p(
        "Use shared bins and a common proportion or density scale; show each sample size.",
        "Dùng khoảng chia chung, tỷ lệ hoặc mật độ cùng thang và ghi cỡ mẫu.",
      ),
      p(
        "Compare the tallest raw count bars with each branch's original bin widths.",
        "So cột đếm cao nhất với độ rộng khoảng riêng của mỗi chi nhánh.",
      ),
      p(
        "Two branches show different histogram axes for processing time; one has three times more records.",
        "Hai chi nhánh dùng trục histogram thời gian xử lý khác nhau; một có số bản ghi gấp ba.",
      ),
      p(
        "The plotted intervals, width, normalization and number of records are visible.",
        "Biểu đồ nêu khoảng, độ rộng, chuẩn hóa và số bản ghi.",
      ),
    ),
    skill(
      "scatter",
      p("Scatter plots and association", "Biểu đồ phân tán và liên hệ"),
      p(
        "A scatter plot displays paired values per observation. Correlation summarizes linear association, not intervention or direction of causality.",
        "Biểu đồ phân tán đặt một cặp giá trị cho mỗi quan sát. Tương quan tóm tắt liên hệ tuyến tính, không cho biết can thiệp hay chiều nhân quả.",
      ),
      p(
        "Look for form, spread, and influential points. Color by a meaningful subgroup when pooling changes the relationship; use small multiples when points overlap.",
        "Xem dạng, độ phân tán và điểm ảnh hưởng. Mã màu theo nhóm có nghĩa khi gộp làm đổi mối liên hệ; tách ô khi điểm chồng.",
      ),
      p(
        "Pooled loan amount and waiting time slope upward because business loans are both bigger and slower. Within both product types the cloud may be flat.",
        "Khoản vay và thời gian chờ tăng cùng nhau khi gộp vì vay kinh doanh vừa lớn vừa chậm. Trong từng nhóm, đám điểm có thể phẳng.",
      ),
      p(
        "Zero Pearson correlation can hide a U-shaped relationship. Inspect points and do not interpret zero as independence.",
        "Tương quan Pearson bằng 0 có thể che quan hệ chữ U. Xem các điểm; không suy ra độc lập.",
      ),
      p(
        "Show both pooled and grouped scatter plots on common axes.",
        "Vẽ cả biểu đồ gộp và tách nhóm theo cùng trục.",
      ),
      p(
        "Read the pooled trend as a causal effect without checking categories.",
        "Coi xu hướng gộp là tác động nhân quả mà không kiểm nhóm.",
      ),
      p(
        "Application size and wait time are positively correlated in a pooled export with one retail and one business product.",
        "Quy mô hồ sơ và thời gian chờ tương quan dương trong tệp gộp sản phẩm cá nhân và doanh nghiệp.",
      ),
      p(
        "Use product labels and compare within-group slopes before proposing a workflow change.",
        "Dùng nhãn sản phẩm và so độ dốc trong từng nhóm trước khi đề xuất đổi quy trình.",
      ),
    ),
    skill(
      "time-plots",
      p(
        "Lines, gaps and denominators",
        "Đường thời gian, khoảng trống và mẫu số",
      ),
      p(
        "A time-series line orders observations by their real time coordinates. A rate divides the event count by an exposure measured for that period.",
        "Đường chuỗi thời gian sắp quan sát theo tọa độ thời gian thật. Tỷ lệ chia số sự kiện cho lượng phơi nhiễm cùng kỳ.",
      ),
      p(
        "Sort chronologically, preserve missing periods as gaps, and label intervals. Pair rates with their denominators if volumes change.",
        "Sắp theo thời gian, để kỳ thiếu thành khoảng trống và ghi độ dài kỳ. Ghép tỷ lệ với mẫu số nếu khối lượng đổi.",
      ),
      p(
        "Ten failed payments are 10% of 100 Monday attempts but 1% of 1,000 Tuesday attempts. Counts alone suggest there was no change.",
        "Mười lần lỗi là 10% của 100 lần thử thứ hai nhưng 1% của 1.000 lần thứ ba. Chỉ nhìn số đếm thấy như không đổi.",
      ),
      p(
        "An equal rate based on 10 attempts and 10,000 attempts carries very different sampling uncertainty.",
        "Cùng tỷ lệ trên 10 và 10.000 lượt có bất định chọn mẫu rất khác.",
      ),
      p(
        "Preserve a visible gap for the missing day and display counts beside the rates.",
        "Giữ khoảng trống cho ngày thiếu và hiển thị số đếm cạnh tỷ lệ.",
      ),
      p(
        "Insert zero at the missing day and join all points with equal spacing.",
        "Chèn 0 vào ngày thiếu và nối điểm với khoảng cách bằng nhau.",
      ),
      p(
        "The daily transaction feed missed a day during maintenance. The chart is used to judge failure rates.",
        "Nguồn giao dịch ngày thiếu dữ liệu một ngày bảo trì. Biểu đồ dùng đánh giá tỷ lệ lỗi.",
      ),
      p(
        "Show reporting completeness and daily attempt counts; do not interpret an unobserved day as zero failures.",
        "Hiển thị độ đầy đủ và số lượt thử từng ngày; không diễn giải ngày chưa quan sát là không lỗi.",
      ),
    ),
    skill(
      "encoding",
      p(
        "Chart encoding and credible comparisons",
        "Mã hóa biểu đồ và so sánh đáng tin",
      ),
      p(
        "An encoding maps values to position, length, color or shape. Choose the channel and scale that support the intended comparison.",
        "Mã hóa ánh xạ giá trị sang vị trí, độ dài, màu hoặc hình. Chọn kênh và thang phục vụ phép so sánh cần thiết.",
      ),
      p(
        "For category magnitude use aligned lengths with a zero baseline; for incremental variation use a clearly labeled position plot. Provide units, headings and labels that do not rely on color alone.",
        "So độ lớn nhóm bằng chiều dài thẳng hàng với gốc 0; xem biến động nhỏ bằng biểu đồ vị trí ghi rõ trục. Cung cấp đơn vị, tiêu đề và nhãn không chỉ dựa màu.",
      ),
      p(
        "A bar chart clipped at 98% makes 98.5% versus 99% look twice as large. A dot plot with an explicit narrow axis can emphasize the half-point difference honestly.",
        "Cột cắt gốc ở 98% khiến 98,5% so 99% trông gấp đôi. Biểu đồ điểm với trục hẹp ghi rõ có thể làm nổi chênh nửa điểm trung thực.",
      ),
      p(
        "A logarithmic scale can clarify relative growth, but cannot show zero directly and changes the meaning of visual distance.",
        "Thang log có thể làm rõ tăng trưởng tương đối nhưng không hiển thị 0 trực tiếp và đổi nghĩa khoảng cách trực quan.",
      ),
      p(
        "Use a labeled dot plot for the narrow comparison, and disclose the axis range and units.",
        "Dùng biểu đồ điểm ghi nhãn cho so sánh hẹp, công bố phạm vi trục và đơn vị.",
      ),
      p(
        "Trim the base of a length-encoded bar chart to make the larger group dominate.",
        "Cắt gốc biểu đồ cột mã hóa chiều dài để nhóm lớn trông vượt trội.",
      ),
      p(
        "A service manager wants to inspect small changes around 99% on-time processing across products.",
        "Quản lý muốn xem thay đổi nhỏ quanh 99% xử lý đúng hạn giữa các sản phẩm.",
      ),
      p(
        "Provide category labels and numerical rates, distinguish percentage points from percentage change, and accompany small differences with uncertainty where relevant.",
        "Ghi nhãn nhóm và tỷ lệ số, phân biệt điểm phần trăm với phần trăm thay đổi và kèm bất định khi cần.",
      ),
    ),
  ],
  studio: lab(
    "visualization",
    p(
      "Frequency density and histogram area",
      "Mật độ tần số và diện tích histogram",
    ),
    p(
      "For a proportion-density histogram, each bin's width times its height equals its share of the dataset.",
      "Với histogram mật độ tỷ lệ, độ rộng nhân chiều cao mỗi khoảng bằng tỷ trọng quan sát của khoảng.",
    ),
    [
      "Bin count",
      "Total observations",
      "Bin width (min)",
      "Density (proportion per minute)",
    ],
    [
      "Số dòng trong khoảng",
      "Tổng quan sát",
      "Độ rộng (phút)",
      "Mật độ (tỷ trọng trên phút)",
    ],
    p(
      "First compute the bin's proportion as count divided by total; divide again by bin width.",
      "Tính tỷ trọng bằng số đếm chia tổng; chia tiếp cho độ rộng khoảng.",
    ),
    [
      [40, 80, 10],
      [40, 80, 20],
      [90, 240, 15],
    ],
    p(
      "Equal counts with unequal widths do not give equal heights. Area recovers the proportion.",
      "Số đếm bằng nhau nhưng độ rộng khác nhau thì chiều cao khác nhau. Diện tích cho lại tỷ trọng.",
    ),
    (a, b, c) => a / (b * c),
    "answer = a / (b * c)",
  ),
  samples: (i) => [17 + i, 170 + 2 * i, 3 + (i % 7)],
  case: [
    p(
      "The operations team reports a jump in service delays. A histogram has mixed bin widths and traces of the outage day are missing.",
      "Đội vận hành báo trễ dịch vụ tăng. Histogram dùng độ rộng lẫn lộn và mất dữ liệu ngày sự cố.",
    ),
    p(
      "Sketch a comparable distribution and a time chart. State the meaning of each axis and how missing periods will appear.",
      "Phác phân phối so sánh được và biểu đồ thời gian. Nêu ý nghĩa mỗi trục và cách thể hiện kỳ thiếu.",
    ),
    p(
      "Use common bin edges or normalized density, label the denominator and time unit, and leave missing exposure visible rather than plotting zero.",
      "Dùng mốc khoảng chung hoặc mật độ chuẩn hóa, ghi mẫu số và đơn vị thời gian, và thể hiện ngày thiếu thay vì vẽ 0.",
    ),
  ],
};

const features: ModuleMaterial = {
  key: "features",
  topics: [
    skill(
      "filters",
      p("Filter selection", "Chọn đặc trưng bằng lọc"),
      p(
        "A filter scores inputs before fitting the final model, using criteria such as low variance, redundancy, or association with the target.",
        "Phương pháp lọc chấm đầu vào trước khi huấn luyện mô hình cuối, theo tiêu chí như phương sai nhỏ, trùng lặp hoặc liên hệ với nhãn.",
      ),
      p(
        "Within training, flag constant features and duplicate proxies. Fit any label-based score inside each validation fold so held-out labels do not select features.",
        "Trong tập huấn luyện, đánh dấu đặc trưng hằng và biến trùng. Ước lượng điểm dùng nhãn bên trong từng phần chia để nhãn giữ lại không tham gia chọn.",
      ),
      p(
        "Daily turnover and the same turnover in thousands are duplicates after rescaling. Retain the one with a stable definition before regression.",
        "Doanh số ngày và cùng số tính theo nghìn là trùng sau quy đổi. Giữ biến có định nghĩa ổn định trước khi hồi quy.",
      ),
      p(
        "A weak feature alone may matter in interaction. A rare indicator may identify important uncommon cases despite low variance.",
        "Biến yếu riêng lẻ có thể hữu ích khi tương tác. Cờ hiếm có thể nhận diện sự kiện quan trọng dù phương sai thấp.",
      ),
      p(
        "Audit redundancy and fit label-based filters only within training splits.",
        "Kiểm tra dư thừa và chỉ lọc theo nhãn trong phần huấn luyện.",
      ),
      p(
        "Rank all inputs once using the target over the full dataset, then split.",
        "Xếp mọi đầu vào theo nhãn toàn bộ dữ liệu rồi mới chia.",
      ),
      p(
        "Eighty vendor fields were scored using all labels before cross-validation; two amount fields differ only in units.",
        "Tám mươi trường được chấm theo toàn bộ nhãn trước chia chéo; hai trường số tiền chỉ khác đơn vị.",
      ),
      p(
        "Rerun the scoring within each training fold and remove a documented duplicate, rather than trusting the contaminated score.",
        "Chấm lại bên trong từng phần huấn luyện và loại biến trùng đã có chứng cứ; không tin điểm bị nhiễm.",
      ),
    ),
    skill(
      "wrappers",
      p("Wrapper and embedded selection", "Chọn kiểu bao và nhúng"),
      p(
        "A wrapper evaluates candidate subsets with a fitted model. Embedded selection comes from fitting itself, such as an L1 penalty that can set coefficients to zero.",
        "Kiểu bao đánh giá tập biến ứng viên bằng mô hình đã khớp. Kiểu nhúng chọn ngay khi khớp, ví dụ phạt L1 có thể đưa hệ số về 0.",
      ),
      p(
        "Tune the subset search or penalty using inner folds and evaluate the completed procedure on outer data. Compare selection stability, not only mean error.",
        "Chọn tập biến hoặc mức phạt ở chia mẫu bên trong, đánh giá cả quy trình trên phần ngoài. So tính ổn định lựa chọn, không chỉ lỗi trung bình.",
      ),
      p(
        "Dropping a sensor gives a validation error of 9.1 versus 9.0 with it. Given an acquisition fee, a stable near-tie may favor the cheaper model.",
        "Bỏ cảm biến cho lỗi 9,1 so 9,0 khi giữ. Nếu có phí thu thập, kết quả sát nhau ổn định có thể nghiêng về mô hình rẻ hơn.",
      ),
      p(
        "With correlated features, a sparse model may keep only one almost arbitrarily. No causal ranking follows from that choice.",
        "Với biến tương quan, mô hình thưa có thể giữ một biến khá tùy ý. Lựa chọn không tạo xếp hạng nhân quả.",
      ),
      p(
        "Compare subsets under the same inner folds and report held-out performance and selection stability.",
        "So tập biến trong cùng phần chia bên trong, báo hiệu quả trên phần giữ lại và tính ổn định chọn.",
      ),
      p(
        "Pick the subset with the best score on the final test set and report that same result.",
        "Chọn tập có điểm tốt nhất trên mẫu kiểm tra cuối rồi báo chính điểm đó.",
      ),
      p(
        "An analyst tries 20 subsets on a test month and requests publication of the top score as unbiased.",
        "Nhà phân tích thử 20 tập biến trên một tháng kiểm tra và muốn công bố điểm cao nhất là không chệch.",
      ),
      p(
        "Lock the selected procedure and evaluate it on a fresh period without using the test month to choose again.",
        "Chốt quy trình đã chọn và đánh giá trên kỳ mới, không dùng tháng kiểm tra để chọn lại.",
      ),
    ),
    skill(
      "pca",
      p("Principal component analysis", "Phân tích thành phần chính"),
      p(
        "Principal component analysis constructs orthogonal directions from numerical features. Components are linear combinations, not a subset of original columns.",
        "Phân tích thành phần chính tạo các hướng trực giao từ đặc trưng số. Thành phần là tổ hợp tuyến tính, không phải tập con cột gốc.",
      ),
      p(
        "Center the data and decide whether to scale by inspecting units. Fit directions on training, then project later data using the same center and directions.",
        "Trừ tâm và quyết định chuẩn hóa theo đơn vị. Ước lượng hướng ở huấn luyện rồi chiếu dữ liệu sau bằng cùng tâm và hướng.",
      ),
      p(
        "Many sales channels rise together. A first component can capture shared demand, while a second can contrast digital and in-store volume.",
        "Nhiều kênh bán cùng tăng. Thành phần đầu có thể giữ nhu cầu chung; thành phần hai đối chiếu lượng trực tuyến và tại cửa hàng.",
      ),
      p(
        "High variance is not the same as prediction value. A low-variance component may distinguish rare anomalies.",
        "Phương sai cao không đồng nghĩa giá trị dự báo. Thành phần phương sai nhỏ có thể tách bất thường hiếm.",
      ),
      p(
        "Treat retained variance as a compression measure and verify task performance separately.",
        "Coi phương sai giữ lại là thước đo nén và kiểm riêng hiệu quả bài toán.",
      ),
      p(
        "Keep enough components for 95% variance and assume 95% classification accuracy.",
        "Giữ thành phần cho 95% phương sai rồi coi độ chính xác phân loại là 95%.",
      ),
      p(
        "A two-component projection preserves 96% of variation but alarms from a rare device type are no longer separated.",
        "Phép chiếu hai chiều giữ 96% biến thiên nhưng không tách được cảnh báo từ thiết bị hiếm.",
      ),
      p(
        "Compare held-out recall for the rare group against the original features and verify the scaling and loadings.",
        "So độ bao phủ nhóm hiếm trên mẫu giữ lại với đầu vào gốc, kiểm cách chuẩn hóa và hệ số tải.",
      ),
    ),
    skill(
      "holdout",
      p(
        "Feature cost and evidence of improvement",
        "Chi phí đặc trưng và bằng chứng cải thiện",
      ),
      p(
        "Ablation removes an input or representation to measure its incremental usefulness under a fixed workflow.",
        "Thử loại bỏ đo giá trị tăng thêm của đầu vào hoặc biểu diễn trong một quy trình cố định.",
      ),
      p(
        "Hold data split, metric and baseline fixed. Compare error, latency and feature availability and identify behavior in important groups.",
        "Giữ phần chia, chỉ số và chuẩn. So lỗi, độ trễ và tính sẵn có; tách hành vi theo nhóm quan trọng.",
      ),
      p(
        "A vendor score raises aggregate accuracy from 81% to 82% but arrives two days after the decision. A genuine live feature must arrive before the cutoff.",
        "Điểm bên ngoài tăng độ chính xác 81% lên 82% nhưng đến sau quyết định hai ngày. Đặc trưng thực tế phải có trước mốc cắt.",
      ),
      p(
        "Ablating one correlated feature may have little effect even when the group is important; test related inputs jointly.",
        "Bỏ một biến tương quan có thể ít tác động dù cả nhóm quan trọng; kiểm thử nhóm biến cùng nhau.",
      ),
      p(
        "Test feature groups with identical splits and include availability, cost, and subgroup metrics.",
        "Thử nhóm biến cùng phần chia và kèm thời điểm sẵn có, chi phí và chỉ số nhóm.",
      ),
      p(
        "Approve any costly vendor feature when the training score improves.",
        "Chấp thuận mọi biến tốn phí nếu điểm huấn luyện tăng.",
      ),
      p(
        "An expensive address-level field improved training scores, but arrives after the weekly call list is locked.",
        "Trường địa chỉ tốn phí tăng điểm huấn luyện, nhưng đến sau khi chốt danh sách gọi trong tuần.",
      ),
      p(
        "Compare timestamped availability to the action deadline and run a no-field baseline on the next held-out period.",
        "So giờ có dữ liệu với hạn hành động và chạy đối chứng không dùng trường trên kỳ giữ lại.",
      ),
    ),
  ],
  studio: lab(
    "features",
    p(
      "Cost-adjusted savings from a feature",
      "Tiết kiệm sau khi tính phí đặc trưng",
    ),
    p(
      "An extra feature is worthwhile only if the reduction in errors is valuable enough under the same decision scope.",
      "Biến thêm chỉ đáng dùng nếu giảm thiệt hại đủ lớn trong cùng phạm vi quyết định.",
    ),
    [
      "Baseline error cost (thousand VND)",
      "Feature model error cost (thousand VND)",
      "Feature fee (thousand VND)",
      "Net savings (thousand VND)",
    ],
    [
      "Chi phí lỗi chuẩn (nghìn đồng)",
      "Chi phí lỗi khi thêm biến (nghìn đồng)",
      "Phí đặc trưng (nghìn đồng)",
      "Tiết kiệm ròng (nghìn đồng)",
    ],
    p(
      "Subtract feature-model error cost and the fee from the baseline error cost; all figures refer to the same held-out period.",
      "Trừ chi phí lỗi của mô hình mới và phí biến khỏi chi phí lỗi chuẩn; mọi số cùng kỳ giữ lại.",
    ),
    [
      [125, 93, 19],
      [125, 93, 35],
      [144, 112, 16],
    ],
    p(
      "A negative result means the fee exceeds the avoided error cost. Inspect uncertainty before acquiring the feature.",
      "Âm nghĩa là phí lớn hơn chi phí lỗi tránh được. Kiểm tra bất định trước khi mua.",
    ),
    (a, b, c) => a - b - c,
    "answer = a - b - c",
  ),
  samples: (i) => [220 + 8 * i, 135 + 4 * i, 40 + (i % 13)],
  case: [
    p(
      "An analyst wants to compress 50 correlated indicators to five components while another wants a sparse, interpretable model without the vendor field.",
      "Một nhà phân tích muốn nén 50 chỉ số tương quan thành năm thành phần, người khác muốn mô hình thưa dễ hiểu và bỏ biến bên ngoài.",
    ),
    p(
      "Design a comparison of the two approaches and a baseline. Record the preprocessing fit location, decision metrics, operating cost and one stability check.",
      "Thiết kế so sánh hai cách với gốc. Ghi nơi ước lượng tiền xử lý, chỉ số quyết định, phí vận hành và một kiểm tra ổn định.",
    ),
    p(
      "Fit all feature operations inside training, compare the same held-out cases, and record subgroup errors, feature costs and changes across folds.",
      "Ước lượng mọi biến đổi trong huấn luyện, so cùng hồ sơ giữ lại và ghi lỗi theo nhóm, phí đặc trưng, thay đổi giữa phần chia.",
    ),
  ],
};

const similarity: ModuleMaterial = {
  key: "similarity",
  topics: [
    skill(
      "distance",
      p("Similarity and distance", "Độ tương đồng và khoảng cách"),
      p(
        "Distance measures dissimilarity. Manhattan sums absolute coordinate differences; Euclidean takes the square root of their squared sum.",
        "Khoảng cách đo độ khác nhau. Manhattan cộng chênh lệch tuyệt đối; Euclid lấy căn tổng bình phương chênh lệch.",
      ),
      p(
        "Define meaningful features and scale them before comparing distance. Categorical values need an encoding or a distance appropriate to categories.",
        "Chọn đặc trưng có nghĩa và chuẩn hóa trước khi đo. Giá trị phân loại cần mã hóa hoặc độ đo phù hợp.",
      ),
      p(
        "For scaled profiles (1, 4) and (4, 8), the coordinate gaps are 3 and 4. Euclidean distance is 5 and Manhattan distance is 7.",
        "Hồ sơ đã đổi thang (1, 4) và (4, 8) chênh 3 và 4. Khoảng cách Euclid là 5, Manhattan là 7.",
      ),
      p(
        "Two customers may be near in usage and far in risk. Distance is a consequence of the chosen representation.",
        "Hai khách có thể gần về sử dụng và xa về rủi ro. Khoảng cách phụ thuộc cách biểu diễn đã chọn.",
      ),
      p(
        "Scale amount and frequency separately; use a categorical mismatch measure for channel.",
        "Đổi thang số tiền và tần suất riêng; dùng độ bất đồng phân loại cho kênh.",
      ),
      p(
        "Treat category codes 1, 2 and 3 as evidence of equal ordered differences.",
        "Coi mã nhóm 1, 2, 3 là bằng chứng về khoảng chênh có thứ tự bằng nhau.",
      ),
      p(
        "Visit count and payment amount determine nearest merchants. Channel names were converted to the arbitrary codes 1, 2, and 3.",
        "Số lượt và số tiền xác định đối tác gần nhất. Tên kênh được đổi thành các mã tùy ý 1, 2 và 3.",
      ),
      p(
        "Show neighbor ranks after changing amount units without changing their economic value; confirm arbitrary channel numbering no longer changes ranks.",
        "Kiểm xếp hạng lân cận sau đổi đơn vị tiền mà không đổi giá trị kinh tế; xác nhận đánh số kênh tùy ý không còn làm đổi hạng.",
      ),
    ),
    skill(
      "neighborhood",
      p("Neighborhood size", "Kích thước vùng lân cận"),
      p(
        "The neighborhood size k is the number of nearby reference records used to make a local prediction. In unweighted k-nearest-neighbor classification, rank labeled reference records by distance from the new record, select the first k, and give each selected record one vote. The most frequent label wins. Distance decides which records can vote; it is not evidence of a class by itself.\n\nA small k can preserve differences between nearby groups, but one mislabeled or unusual record can change the result. A larger k makes each individual record less influential, but can mix distinct groups. Compare values of k on separate validation data using the same distance rule and the cost of each type of mistake.",
        "Kích thước vùng lân cận k là số bản ghi tham chiếu gần nhất dùng để dự đoán cho một bản ghi mới. Với phương pháp k láng giềng gần nhất không dùng trọng số, hãy xếp các bản ghi đã có nhãn theo khoảng cách đến bản ghi mới, lấy k bản ghi đứng đầu, rồi cho mỗi bản ghi một phiếu. Nhãn có nhiều phiếu nhất là kết quả dự đoán. Khoảng cách quyết định bản ghi nào được bỏ phiếu; bản thân khoảng cách không cho biết nhãn.\n\nKhi k nhỏ, mô hình có thể giữ được sự khác biệt giữa các nhóm nằm gần nhau, nhưng chỉ một bản ghi gán nhãn sai hoặc khác thường cũng có thể làm đổi kết quả. Khi k lớn, mỗi bản ghi ít ảnh hưởng hơn, nhưng mô hình có thể gộp cả những nhóm vốn khác nhau. Hãy dùng cùng cách đo khoảng cách và so sánh các giá trị k trên tập xác thực riêng, có tính đến hậu quả của từng loại dự đoán sai.",
      ),
      p(
        "Small k responds to fine structure and noise; large k smooths across groups. Select k on held-out or cross-validated data and handle ties explicitly.",
        "k nhỏ phản ứng với cấu trúc nhỏ lẫn nhiễu; k lớn làm trơn qua nhóm. Chọn k trên phần kiểm định và quy định cách xử lý hòa.",
      ),
      p(
        "Neighbors with labels 1, 0, 0, 0, 1 classify positive with k=1 but negative with k=5. Inspect distances before interpreting this flip.",
        "Nhãn láng giềng 1, 0, 0, 0, 1 cho dương với k=1 và âm với k=5. Xem khoảng cách trước khi diễn giải đổi nhãn.",
      ),
      p(
        "A tie does not justify silently choosing the label that improves the test score. Sparse regions can make even the nearest point far away.",
        "Không xử lý hòa bằng cách chọn nhãn làm tăng điểm kiểm tra. Vùng thưa có thể khiến cả điểm gần nhất vẫn rất xa.",
      ),
      p(
        "Tune k under validation, state a tie rule, and flag distant neighbors.",
        "Chọn k bằng kiểm định, nêu quy tắc hòa và đánh dấu vùng có láng giềng xa.",
      ),
      p(
        "Set k to one because a point always predicts itself well in training.",
        "Đặt k bằng một vì mỗi điểm luôn tự dự báo tốt trong huấn luyện.",
      ),
      p(
        "An analyst's nearest-neighbor model works well on existing accounts but has only one distant neighbor for a new merchant segment.",
        "Mô hình lân cận tốt trên tài khoản hiện có nhưng chỉ có một láng giềng xa cho phân khúc mới.",
      ),
      p(
        "Inspect the distance distribution by segment and compare several k settings on cases from the new segment that were not used for fitting.",
        "Xem phân phối khoảng cách theo phân khúc, so vài k trên hồ sơ phân khúc mới chưa dùng để khớp.",
      ),
    ),
    skill(
      "partition",
      p("Partitioning with k-means", "Phân hoạch bằng k-means"),
      p(
        "K-means assigns each point to the closest centroid and updates each centroid to the mean of its assigned members. It reduces squared within-cluster distances.",
        "K-means gán điểm vào tâm gần nhất và cập nhật tâm bằng trung bình của các thành viên. Mục tiêu giảm tổng bình phương khoảng cách nội cụm.",
      ),
      p(
        "Initialize k centers, alternate assignment and update, and compare multiple starts. Use units and scales that make the squared-distance criterion meaningful.",
        "Khởi tạo k tâm, lặp gán và cập nhật, so nhiều khởi tạo. Dùng đơn vị và thang làm tiêu chí bình phương khoảng cách có nghĩa.",
      ),
      p(
        "If a cluster contains (1, 2), (3, 2), its centroid is (2, 2). It represents the mean and need not be an actual customer.",
        "Cụm có (1, 2), (3, 2) thì tâm là (2, 2). Đó là trung bình, không nhất thiết là khách thật.",
      ),
      p(
        "Inertia always weakly decreases as k rises at the optimum, so the smallest training inertia alone tends to favor too many clusters.",
        "Tổng bình phương nội cụm không tăng khi k tăng ở tối ưu, nên chỉ chọn số thấp nhất thường thiên về quá nhiều cụm.",
      ),
      p(
        "Compare a range of k and check solution stability and whether the segments are actionable.",
        "So một dải k, kiểm tính ổn định và xem phân khúc có giúp hành động hay không.",
      ),
      p(
        "Use one random start and choose as many clusters as possible for the smallest inertia.",
        "Dùng một khởi tạo và chọn nhiều cụm nhất để tổng bình phương nhỏ nhất.",
      ),
      p(
        "A team segments merchant habits for three offers. An extreme large merchant dominates one centroid.",
        "Đội phân cụm hành vi đối tác cho ba ưu đãi. Một giao dịch cực lớn chi phối một tâm.",
      ),
      p(
        "Compare memberships across starts, test a robust transformation, and document whether the extreme merchant should be handled separately.",
        "So thành viên qua nhiều khởi tạo, thử biến đổi vững và ghi có cần xử lý riêng đối tác cực đoan.",
      ),
    ),
    skill(
      "hierarchy",
      p("Linkage and boundaries", "Liên kết phân cấp và ranh giới"),
      p(
        "Agglomerative clustering starts from individual points and merges groups. Linkage defines the distance between groups.",
        "Phân cụm kết tụ bắt đầu từ điểm riêng rồi gộp nhóm. Phương pháp liên kết xác định khoảng cách giữa các nhóm.",
      ),
      p(
        "Single linkage uses the closest pair and may chain; complete linkage uses the farthest pair; average linkage averages cross-group distances. A dendrogram summarizes merge levels.",
        "Liên kết đơn dùng cặp gần nhất và có thể nối chuỗi; liên kết đầy đủ dùng cặp xa nhất; trung bình lấy trung bình các cặp chéo nhóm. Cây phân cấp tóm mức gộp.",
      ),
      p(
        "Two compact groups connected by a line of intermediate points can merge early under single linkage but remain apart with complete linkage.",
        "Hai nhóm chặt nối bằng dãy điểm trung gian có thể gộp sớm bằng liên kết đơn nhưng còn tách khi dùng liên kết đầy đủ.",
      ),
      p(
        "A cluster is not a ground-truth class. Interpretation changes with feature representation, linkage, and where the tree is cut.",
        "Cụm không phải nhãn thật. Diễn giải thay theo biểu diễn đầu vào, liên kết và vị trí cắt cây.",
      ),
      p(
        "Compare dendrogram cuts across linkage choices and inspect the connecting points.",
        "So vị trí cắt cây giữa các kiểu liên kết và xem điểm nối.",
      ),
      p(
        "Label every dendrogram leaf as a true segment independent of linkage.",
        "Coi mỗi lá là một phân khúc thật không phụ thuộc liên kết.",
      ),
      p(
        "A hierarchy links two apparent groups through a few intermediates. The clustering will guide a distinct service for each group.",
        "Cây nối hai nhóm rõ qua vài điểm trung gian. Cụm sẽ định hình dịch vụ riêng cho từng nhóm.",
      ),
      p(
        "Check whether the bridge is a real continuum and compare stability and business interpretation under other linkages.",
        "Kiểm dãy nối có phải liên tục thật rồi so ổn định và diễn giải nghiệp vụ ở liên kết khác.",
      ),
    ),
  ],
  studio: lab(
    "similarity",
    p(
      "Squared distance with a feature weight",
      "Bình phương khoảng cách với trọng số",
    ),
    p(
      "A weighted squared distance increases quickly with coordinate separation and permits one feature to matter more.",
      "Bình phương khoảng cách có trọng số tăng nhanh theo chênh lệch tọa độ và cho phép ưu tiên một đặc trưng.",
    ),
    [
      "Gap in activity units",
      "Gap in balance units",
      "Balance weight",
      "Weighted squared distance",
    ],
    [
      "Chênh mức hoạt động",
      "Chênh mức số dư",
      "Trọng số số dư",
      "Bình phương khoảng cách có trọng số",
    ],
    p(
      "Square both gaps. Multiply the squared balance gap by the weight, then add the squared activity gap.",
      "Bình phương hai chênh lệch. Nhân bình phương chênh số dư với trọng số, rồi cộng bình phương mức hoạt động.",
    ),
    [
      [3, 4, 1],
      [3, 4, 2],
      [2, 6, 3],
    ],
    p(
      "Changing a weight can change the nearest neighbor without changing either customer. Justify weights before inspecting outcomes.",
      "Đổi trọng số có thể đổi láng giềng gần nhất, dù hai khách không đổi. Giải thích trọng số trước khi xem kết quả.",
    ),
    (a, b, c) => a * a + c * b * b,
    "answer = a * a + c * b * b",
  ),
  samples: (i) => [2 + i, 3 + (i % 9), 1 + (i % 4)],
  video: {
    id: "4b5d3muPQmA",
    minutes: 9,
    credit: "StatQuest with Josh Starmer",
    title: p("K-means and the choice of k", "K-means và chọn số cụm"),
    focus: p(
      "Trace the assignment and center update in the small example. Why does a smaller within-cluster sum of squares not decide k by itself?",
      "Theo dõi bước gán và cập nhật tâm. Vì sao chỉ tổng bình phương nội cụm nhỏ hơn không quyết định được k?",
    ),
    summary: p(
      "K-means alternates nearest-center assignments and mean updates. An elbow suggests diminishing improvement; stability and intended use matter too.",
      "K-means luân phiên gán về tâm gần nhất và tính lại trung bình. Điểm khuỷu gợi mức cải thiện giảm dần; vẫn cần tính ổn định và mục đích sử dụng.",
    ),
  },
  reading: [
    "scikit-learn: clustering",
    "https://scikit-learn.org/stable/modules/clustering.html#clustering",
    p(
      "Compare the k-means and hierarchical clustering subsections.",
      "So các mục về k-means và phân cụm phân cấp.",
    ),
  ],
  case: [
    p(
      "A bank proposes three merchant segments from volume, frequency and territory code. A few wholesale accounts dominate raw distances.",
      "Ngân hàng đề xuất ba phân khúc từ khối lượng, tần suất và mã vùng. Vài tài khoản bán buôn chi phối khoảng cách thô.",
    ),
    p(
      "Specify a representation, compare k-means with a hierarchical cut, and justify distinct treatment only if groups remain useful.",
      "Nêu biểu diễn, so k-means với cách cắt phân cấp và chỉ đề xuất xử lý riêng khi nhóm còn hữu ích.",
    ),
    p(
      "Report scaled distance, group size and stability across seeds and representations, including a row-level audit of wholesale accounts.",
      "Báo khoảng cách đã đổi thang, cỡ và ổn định nhóm qua khởi tạo, biểu diễn, kèm kiểm từng hồ sơ bán buôn.",
    ),
  ],
};

const generalization: ModuleMaterial = {
  key: "generalization",
  topics: [
    skill(
      "errors",
      p("Training and validation errors", "Lỗi huấn luyện và kiểm định"),
      p(
        "Generalization is performance on new relevant observations. Underfitting misses structure; overfitting fits training-specific variation that does not recur.",
        "Khái quát hóa là kết quả trên quan sát phù hợp chưa gặp. Chưa khớp bỏ cấu trúc; quá khớp bám biến động riêng mẫu huấn luyện không lặp.",
      ),
      p(
        "Compare training and validation errors against a simple baseline on a common scale. Both high suggests bias; low training and high validation suggests overfitting or shift.",
        "So lỗi huấn luyện và kiểm định với chuẩn đơn giản cùng thang. Cả hai cao gợi chệch; huấn luyện thấp, kiểm định cao gợi quá khớp hoặc trôi.",
      ),
      p(
        "A tree memorizes orders with training error 1% and validation error 24%. A shallower tree gives 10% and 14%, a better candidate despite worse training.",
        "Cây ghi nhớ đơn cho lỗi huấn luyện 1%, kiểm định 24%. Cây nông cho 10% và 14%, tốt hơn dù lỗi huấn luyện cao hơn.",
      ),
      p(
        "A validation gap can reflect a different population or time, not just complexity. Check distributions before changing the model.",
        "Khoảng cách kiểm định có thể do tổng thể hoặc kỳ khác, không chỉ độ phức tạp. Kiểm phân phối trước khi đổi mô hình.",
      ),
      p(
        "Diagnose the gap against a simpler model and verify the splits represent intended use.",
        "Chẩn đoán chênh với mô hình đơn giản và xác minh phần chia đại diện cách dùng.",
      ),
      p(
        "Choose the model with the lowest training error regardless of validation results.",
        "Chọn mô hình có lỗi huấn luyện thấp nhất không xét kết quả kiểm định.",
      ),
      p(
        "A flexible model's training error halves but its error on a comparable held-out month rises.",
        "Lỗi huấn luyện mô hình linh hoạt giảm một nửa nhưng lỗi trên một tháng giữ lại tương đương lại tăng.",
      ),
      p(
        "Compare multiple held-out periods and inspect learning curves; separate potential overfitting from a genuine calendar shift.",
        "So nhiều kỳ giữ lại và xem đường cong học; tách quá khớp tiềm năng với biến động lịch thật.",
      ),
    ),
    skill(
      "curve",
      p("Learning curves", "Đường cong học"),
      p(
        "A learning curve traces training and validation scores as training-set size increases. A complexity curve changes a model parameter instead.",
        "Đường cong học theo dõi điểm huấn luyện và kiểm định khi cỡ tập huấn luyện tăng. Đường cong độ phức tạp thay tham số mô hình.",
      ),
      p(
        "Use comparable folds and several sample sizes. If a validation curve is improving and the gap shrinks, more representative observations may help.",
        "Dùng phần chia tương đương và vài cỡ mẫu. Nếu đường kiểm định cải thiện và chênh thu hẹp, dữ liệu đại diện thêm có thể hữu ích.",
      ),
      p(
        "Training loss rises from 2 to 4 while validation loss falls from 12 to 7 as n grows. The narrowing gap is stronger evidence than the first score alone.",
        "Khi n tăng, lỗi huấn luyện tăng 2 lên 4 còn kiểm định giảm 12 xuống 7. Khoảng chênh thu hẹp cho bằng chứng tốt hơn một điểm đầu.",
      ),
      p(
        "A flat high-error curve can signal a limited model or weak inputs; adding rows from the same process may not solve it.",
        "Đường phẳng ở lỗi cao có thể do mô hình hạn chế hoặc đầu vào yếu; thêm dòng cùng quy trình có thể không giải quyết.",
      ),
      p(
        "Compare larger representative samples and show mean loss plus variation across equivalent folds.",
        "So mẫu đại diện lớn hơn và thể hiện lỗi trung bình cùng độ biến động qua các phần chia tương đương.",
      ),
      p(
        "Call a plot of accuracy against decision-tree depth a learning curve of sample size.",
        "Gọi đồ thị độ chính xác theo độ sâu cây là đường học theo cỡ mẫu.",
      ),
      p(
        "A sponsor asks whether to collect more records or switch models. Current scores come from one training size.",
        "Nhà tài trợ hỏi thu thêm dữ liệu hay đổi mô hình. Hiện chỉ có điểm từ một cỡ tập huấn luyện.",
      ),
      p(
        "Vary training size at fixed settings and vary settings at a fixed size in a second analysis.",
        "Thay cỡ mẫu với thiết lập cố định, rồi thay thiết lập với cỡ mẫu cố định ở phân tích thứ hai.",
      ),
    ),
    skill(
      "regularize",
      p("Regularization and complexity", "Chính quy hóa và độ phức tạp"),
      p(
        "Regularization discourages complexity through a penalty or constraint. It can reduce variance at the price of more bias.",
        "Chính quy hóa giảm độ phức tạp qua mức phạt hoặc ràng buộc. Có thể giảm phương sai nhưng làm tăng độ chệch.",
      ),
      p(
        "In ridge regression an L2 penalty makes large coefficients expensive. In a tree, limiting depth or leaf size restricts the number of detailed rules.",
        "Hồi quy ridge dùng phạt L2 khiến hệ số lớn đắt hơn. Với cây, giới hạn độ sâu hoặc cỡ lá hạn chế số luật chi tiết.",
      ),
      p(
        "A tree that uses leaves of one observation can memorize noise. Requiring at least 20 per leaf can reduce noisy splits, but may obscure a small group.",
        "Cây có lá một quan sát có thể ghi nhớ nhiễu. Yêu cầu ít nhất 20 mỗi lá giảm nhánh nhiễu nhưng có thể che nhóm nhỏ.",
      ),
      p(
        "A very large penalty can produce underfitting even when smaller settings improve validation.",
        "Mức phạt rất lớn có thể gây chưa khớp dù mức nhỏ cải thiện kiểm định.",
      ),
      p(
        "Tune the penalty in validation and look for stable performance rather than a single best training score.",
        "Tinh chỉnh mức phạt ở kiểm định và tìm kết quả ổn định thay vì một điểm huấn luyện tối đa.",
      ),
      p(
        "Always raise the penalty until every coefficient is nearly zero.",
        "Luôn tăng mức phạt đến khi mọi hệ số gần 0.",
      ),
      p(
        "Validation error falls as tree depth is reduced from 20 to 6, then rises at depth 1.",
        "Lỗi kiểm định giảm khi độ sâu cây từ 20 xuống 6, sau đó tăng ở độ sâu 1.",
      ),
      p(
        "Report the error profile and uncertainty across candidate depths; check small segments before adopting a simpler tree.",
        "Báo đồ thị lỗi và bất định qua độ sâu; kiểm các nhóm nhỏ trước khi chọn cây đơn giản hơn.",
      ),
    ),
    skill(
      "split",
      p("Validate across time and groups", "Kiểm định theo thời gian và nhóm"),
      p(
        "A split aims to simulate how new records arrive. A grouped split separates related units; a time split evaluates later periods after earlier training.",
        "Chia mẫu mô phỏng cách bản ghi mới đến. Chia theo nhóm tách đơn vị liên quan; chia theo thời gian đánh giá kỳ sau khi học kỳ trước.",
      ),
      p(
        "Group repeated accounts if users must generalize to new customers; use earlier cutoffs for future forecasting. Fit imputation and scaling only inside training.",
        "Gom quan sát tài khoản lặp khi cần khái quát sang khách mới; dùng kỳ trước khi dự báo kỳ sau. Chỉ điền thiếu và chuẩn hóa trong huấn luyện.",
      ),
      p(
        "Two records from the same complaint appear in train and test after random splitting. Grouping by complaint avoids counting near-duplicates as independent success.",
        "Hai dòng cùng khiếu nại vào cả huấn luyện và kiểm tra khi chia ngẫu nhiên. Gom theo khiếu nại tránh tính bản gần trùng là thành công độc lập.",
      ),
      p(
        "Chronological splits can be unstable if every test period is small. Consider a series of rolling cutoffs while keeping a final untouched holdout.",
        "Chia theo thời gian có thể không ổn định nếu kỳ kiểm tra quá nhỏ. Dùng nhiều mốc trượt và giữ riêng mẫu cuối chưa xem.",
      ),
      p(
        "Align the holdout with deployment, isolate related records, and fit transformations after splitting.",
        "Căn tập giữ lại theo triển khai, tách bản liên quan và ước lượng biến đổi sau khi chia.",
      ),
      p(
        "Shuffle neighboring observations arbitrarily for a next-month forecast.",
        "Xáo các quan sát lân cận tùy ý để dự báo tháng sau.",
      ),
      p(
        "A time-stamped merchant dataset has several daily rows per merchant and the model must forecast the next month for existing merchants.",
        "Dữ liệu đơn vị bán có nhiều dòng ngày trên mỗi đơn vị, mô hình dự báo tháng sau cho đơn vị hiện có.",
      ),
      p(
        "Use date cutoffs, keep future feature engineering out of training, and report performance by merchant cohort and period.",
        "Dùng mốc ngày, tránh đặc trưng tương lai trong huấn luyện và báo hiệu quả theo lứa đơn vị, theo kỳ.",
      ),
    ),
  ],
  studio: lab(
    "generalization",
    p(
      "Validation gain after simplifying a model",
      "Cải thiện kiểm định khi đơn giản hóa mô hình",
    ),
    p(
      "A generalization gap is validation loss minus training loss; a reduction in the gap is not always a reduction in validation loss.",
      "Chênh khái quát hóa là lỗi kiểm định trừ lỗi huấn luyện; giảm chênh không luôn đồng nghĩa giảm lỗi kiểm định.",
    ),
    [
      "Training loss",
      "Original validation loss",
      "Simpler model validation loss",
      "Validation improvement (loss units)",
    ],
    [
      "Lỗi huấn luyện",
      "Lỗi kiểm định ban đầu",
      "Lỗi kiểm định mô hình đơn giản",
      "Mức cải thiện (đơn vị lỗi)",
    ],
    p(
      "Subtract the simpler model's validation loss from original validation loss. Use training loss only to discuss the original gap.",
      "Trừ lỗi kiểm định mô hình đơn giản khỏi lỗi kiểm định ban đầu. Lỗi huấn luyện chỉ dùng bàn chênh ban đầu.",
    ),
    [
      [3, 17, 12],
      [3, 17, 19],
      [6, 25, 15],
    ],
    p(
      "A positive result is an improvement on this held-out split. It need not hold for other cohorts and dates.",
      "Dương là cải thiện trên phần giữ lại này. Kết quả không nhất thiết giữ cho lứa và ngày khác.",
    ),
    (a, b, c) => b - c,
    "answer = b - c",
  ),
  samples: (i) => [2 + (i % 7), 20 + 3 * i, 13 + i],
  case: [
    p(
      "A high-capacity model improved training metrics but did worse on the first month after a policy change. It used merchant IDs and some customers appear in multiple weeks.",
      "Mô hình độ phức tạp cao cải thiện huấn luyện nhưng kém hơn tháng đầu sau đổi chính sách. Nó dùng mã đơn vị và có khách xuất hiện nhiều tuần.",
    ),
    p(
      "Separate overfitting, information leakage and drift. Propose a time-based evaluation and tests of two model settings.",
      "Tách quá khớp, rò rỉ và dịch chuyển. Đề xuất kiểm định theo kỳ và thử hai thiết lập mô hình.",
    ),
    p(
      "Report train and validation loss across pre- and post-policy cutoffs, compare a simpler baseline, and audit ID and timestamp behavior.",
      "Báo lỗi huấn luyện và kiểm định quanh mốc luật, so chuẩn đơn giản và kiểm hành vi mã, thời điểm.",
    ),
  ],
};

const evaluation: ModuleMaterial = {
  key: "evaluation",
  topics: [
    skill(
      "matrix",
      p("Confusion matrix and denominators", "Ma trận nhầm lẫn và mẫu số"),
      p(
        "A confusion matrix cross-tabulates predicted and observed labels. Define the positive class before counting true and false positives and negatives.",
        "Ma trận nhầm lẫn lập bảng chéo nhãn dự báo và quan sát. Xác định lớp dương trước khi đếm dương thật, dương giả, âm thật và âm giả.",
      ),
      p(
        "Precision uses predicted positives as denominator; recall uses actual positives. Accuracy combines both kinds of correct predictions across all records.",
        "Độ chính xác dương dùng tổng dự báo dương; độ bao phủ dùng tổng dương thật theo nhãn. Accuracy dùng mọi dự báo đúng trên toàn mẫu.",
      ),
      p(
        "With 12 true alerts, 18 false alerts and 8 missed cases, precision is 12/30 and recall is 12/20. Workload and coverage are different questions.",
        "Có 12 cảnh báo đúng, 18 cảnh báo sai và 8 ca bỏ sót. Độ chính xác dương là 12/30 và bao phủ 12/20. Tải và độ bao phủ là hai câu hỏi khác nhau.",
      ),
      p(
        "Precision is undefined when nobody is flagged; reporting zero by convention still requires showing the underlying count.",
        "Độ chính xác dương không xác định khi không ai được cảnh báo; nếu quy ước báo 0 vẫn phải nêu số đếm.",
      ),
      p(
        "Report both positive-class metrics with their denominators, plus total alerts and missed cases.",
        "Báo hai chỉ số lớp dương với mẫu số, số cảnh báo và số ca bỏ sót.",
      ),
      p(
        "Report only accuracy on a rare-event dataset with many true negatives.",
        "Chỉ báo accuracy trên dữ liệu sự kiện hiếm có nhiều âm đúng.",
      ),
      p(
        "With 1% late cases, a model that flags no accounts reports 99% accuracy.",
        "Với 1% hồ sơ trễ, mô hình không cảnh báo ai có accuracy 99%.",
      ),
      p(
        "Contrast with the majority baseline and show the zero alert count and zero recall for the late class.",
        "So với chuẩn lớp đa số, ghi số cảnh báo 0 và độ bao phủ lớp trễ 0.",
      ),
    ),
    skill(
      "threshold",
      p("Thresholds and decision costs", "Ngưỡng và chi phí quyết định"),
      p(
        "A threshold translates a continuous score into a case decision. False-positive and false-negative costs depend on how the decision is used.",
        "Ngưỡng chuyển điểm liên tục thành quyết định. Chi phí dương giả và âm giả phụ thuộc cách dùng quyết định.",
      ),
      p(
        "Choose a threshold on validation given an alert budget and relative costs. Interpret receiver operating characteristic and precision–recall curves with the base rate in mind.",
        "Chọn ngưỡng trên mẫu kiểm định với ngân sách cảnh báo và chi phí tương đối. Diễn giải đường ROC và precision–recall cùng tỷ lệ nền.",
      ),
      p(
        "Lowering a risk threshold generally flags more cases. It cannot reduce recall on fixed scores but may overload reviewers with false alerts.",
        "Hạ ngưỡng thường tăng hồ sơ cảnh báo. Nó không làm giảm độ bao phủ trên tập điểm cố định nhưng có thể quá tải vì cảnh báo sai.",
      ),
      p(
        "A threshold chosen under one prevalence may stop meeting a precision target when the event becomes less frequent.",
        "Ngưỡng chọn ở tỷ lệ nền này có thể không đạt mục tiêu độ chính xác dương khi sự kiện hiếm hơn.",
      ),
      p(
        "Pick a validation threshold meeting the review budget and report both error counts on a held-out month.",
        "Chọn ngưỡng kiểm định đáp ứng ngân sách và báo cả hai lỗi trên tháng giữ lại.",
      ),
      p(
        "Automatically set 0.5 for every model because its score is displayed between zero and one.",
        "Luôn đặt 0,5 cho mọi mô hình chỉ vì điểm hiển thị từ 0 đến 1.",
      ),
      p(
        "A score model is used to prioritize 40 alerts per day. At its old threshold it produces 70 cases after seasonality changes.",
        "Điểm dùng ưu tiên 40 cảnh báo mỗi ngày. Sau thay đổi mùa vụ, ngưỡng cũ tạo 70 hồ sơ.",
      ),
      p(
        "Use a recent validation period to estimate alert volume and misses, preserve the review cap, and retest the chosen rule prospectively.",
        "Dùng kỳ kiểm định gần để ước số cảnh báo và bỏ sót, giữ trần rà soát, rồi kiểm quy tắc trên kỳ sau.",
      ),
    ),
    skill(
      "regression",
      p("Regression loss and residual plots", "Lỗi hồi quy và đồ thị phần dư"),
      p(
        "A residual is observed minus predicted. Mean absolute error (MAE) averages absolute residuals; root mean squared error (RMSE) emphasizes large misses and has the original units.",
        "Phần dư là quan sát trừ dự báo. Sai số tuyệt đối trung bình MAE lấy trung bình trị tuyệt đối; căn sai số bình phương trung bình RMSE nhấn lỗi lớn và cùng đơn vị gốc.",
      ),
      p(
        "Choose loss in line with the use case. Plot signed residuals by time, fitted value and group; the mean residual can be small even when errors are large.",
        "Chọn hàm mất mát theo bài toán. Vẽ phần dư có dấu theo thời gian, giá trị khớp và nhóm; trung bình phần dư nhỏ dù lỗi lớn.",
      ),
      p(
        "Errors of −100, 0 and +100 VND have mean zero, MAE 66.67 VND and RMSE 81.65 VND. Opposite signs cancel only in the mean.",
        "Lỗi −100, 0 và +100 đồng có trung bình 0, MAE 66,67 đồng và RMSE 81,65 đồng. Dấu triệt tiêu chỉ ở trung bình.",
      ),
      p(
        "Percent error divides by an observed value; it is undefined at zero and unstable close to zero.",
        "Lỗi phần trăm chia theo quan sát; không xác định khi bằng 0 và không ổn định gần 0.",
      ),
      p(
        "Report MAE and RMSE with units and inspect large residuals and shifts by period.",
        "Báo MAE và RMSE với đơn vị, kiểm phần dư lớn và thay đổi theo kỳ.",
      ),
      p(
        "Use average signed error alone to report absolute forecasting accuracy.",
        "Chỉ dùng trung bình sai số có dấu để nói độ chính xác tuyệt đối.",
      ),
      p(
        "A cash-flow forecast averages near-zero residuals but misses the largest outflow days by wide margins.",
        "Dự báo dòng tiền có phần dư trung bình gần 0 nhưng sai nhiều vào ngày chi lớn nhất.",
      ),
      p(
        "Show the distribution and tail cases and compare against a simple forecast on the same dates.",
        "Thể hiện phân phối và trường hợp đuôi, so chuẩn dự báo đơn giản trên cùng ngày.",
      ),
    ),
    skill(
      "comparison",
      p("Fair model comparisons", "So sánh mô hình công bằng"),
      p(
        "A fair comparison holds the evaluation cases, information cutoff, outcome and metric fixed. A baseline makes any improvement interpretable.",
        "So sánh công bằng giữ nguyên hồ sơ, mốc thông tin, kết quả và chỉ số. Đối chứng giúp diễn giải mức cải thiện.",
      ),
      p(
        "Record per-case errors and compare paired differences rather than scores from unrelated samples. Select the model on validation and keep the test set locked.",
        "Ghi lỗi từng hồ sơ và so chênh theo cặp thay vì điểm trên mẫu khác. Chọn mô hình ở kiểm định và khóa mẫu kiểm tra.",
      ),
      p(
        "A complex model scored 0.83 on a recent holiday week. The baseline scored 0.80 on a normal week. Rerun both on the holiday before interpreting three points as improvement.",
        "Mô hình phức tạp đạt 0,83 tuần lễ, chuẩn đạt 0,80 tuần thường. Chạy cả hai trên tuần lễ trước khi diễn giải ba điểm là cải thiện.",
      ),
      p(
        "A small average improvement can be uncertain or hurt an important subgroup. Check stability, performance slices and operating burden.",
        "Cải thiện trung bình nhỏ có thể không chắc hoặc hại một nhóm lớn. Kiểm ổn định, kết quả theo lát và gánh vận hành.",
      ),
      p(
        "Re-evaluate both candidates on the same cases and report paired errors and subgroup differences.",
        "Đánh giá lại cả hai trên cùng hồ sơ và báo lỗi cùng cặp, chênh theo nhóm.",
      ),
      p(
        "Rank scores from different periods and datasets without checking their comparability.",
        "Xếp hạng điểm từ kỳ và dữ liệu khác mà không kiểm khả năng so sánh.",
      ),
      p(
        "Two teams propose competing classifiers. Their evaluation samples have different products, dates and default rates.",
        "Hai đội đề xuất mô hình phân loại. Mẫu đánh giá khác sản phẩm, ngày và tỷ lệ vỡ nợ.",
      ),
      p(
        "Build a common time-stamped test table with the same target and decide the positive label, budget and error costs before comparing.",
        "Tạo bảng kiểm tra chung có thời điểm và nhãn giống nhau, chốt lớp dương, ngân sách và chi phí lỗi trước khi so.",
      ),
    ),
  ],
  studio: lab(
    "evaluation",
    p("Cost of classification errors", "Chi phí lỗi phân loại"),
    p(
      "A weighted error cost sums each mistake count times its cost. This example sets the cost of one false alert to one unit.",
      "Chi phí lỗi có trọng số cộng số lỗi nhân chi phí tương ứng. Ví dụ đặt chi phí một cảnh báo sai là một đơn vị.",
    ),
    [
      "False alerts",
      "Missed cases",
      "Cost per miss (units)",
      "Total decision cost (units)",
    ],
    [
      "Cảnh báo sai",
      "Ca bỏ sót",
      "Chi phí mỗi ca bỏ (đơn vị)",
      "Tổng chi phí quyết định (đơn vị)",
    ],
    p(
      "Add false alerts to missed cases multiplied by the cost per miss. Compare thresholds on the same set of cases.",
      "Cộng số cảnh báo sai với ca bỏ sót nhân chi phí mỗi ca. So ngưỡng trên cùng hồ sơ.",
    ),
    [
      [30, 8, 6],
      [30, 5, 6],
      [19, 14, 4],
    ],
    p(
      "A threshold with more false alerts can still have lower total cost if it prevents enough costly misses.",
      "Ngưỡng nhiều cảnh báo sai vẫn có thể ít tổng chi phí nếu giảm đủ số bỏ sót đắt.",
    ),
    (a, b, c) => a + b * c,
    "answer = a + b * c",
  ),
  samples: (i) => [24 + 3 * i, 5 + i, 4 + (i % 3)],
  video: {
    id: "Kdsp6soqA7o",
    minutes: 8,
    credit: "StatQuest with Josh Starmer",
    title: p("Reading a confusion matrix", "Đọc ma trận nhầm lẫn"),
    focus: p(
      "Identify which cells represent an incorrect positive and a missed positive. Verify the chosen positive class first.",
      "Chỉ hai ô thể hiện dương sai và dương bỏ sót. Xác minh lớp dương đã chọn trước.",
    ),
    summary: p(
      "A confusion matrix exposes tradeoffs hidden by accuracy. State which axis is predicted and which is observed before reading metrics.",
      "Ma trận cho thấy đánh đổi bị accuracy che khuất. Xác định trục dự báo và quan sát trước khi đọc chỉ số.",
    ),
  },
  case: [
    p(
      "A model flags suspicious transactions under a 60-alert capacity. Management wants a lower missed-case count and an affordable review burden.",
      "Mô hình cảnh báo giao dịch với giới hạn 60. Quản lý muốn giảm bỏ sót và giữ chi phí rà soát.",
    ),
    p(
      "Compare a baseline and two thresholds. Report a confusion matrix and decision cost and explain your recommendation under a shift in prevalence.",
      "So chuẩn và hai ngưỡng. Báo ma trận và chi phí rồi giải thích khuyến nghị khi tỷ lệ nền đổi.",
    ),
    p(
      "Use the same holdout, compare true and false alerts and misses, and show how an alternative cost changes the preferred threshold.",
      "Dùng cùng mẫu giữ lại, so cảnh báo đúng, sai và bỏ sót, rồi xem chi phí khác đổi ngưỡng ưu tiên thế nào.",
    ),
  ],
};

const web: ModuleMaterial = {
  key: "web",
  topics: [
    skill(
      "permission",
      p(
        "Source permission and data minimization",
        "Quyền nguồn và tối thiểu hóa dữ liệu",
      ),
      p(
        "Web data mining studies structured or textual information from web sources with authorization and a known license or purpose.",
        "Khai thác web nghiên cứu thông tin có cấu trúc hoặc văn bản từ nguồn được phép và có giấy phép hoặc mục đích rõ.",
      ),
      p(
        "Prefer an approved export, open dataset or documented interface. Record permission, allowed use, revision, and whether any fields identify individuals.",
        "Ưu tiên bản xuất được duyệt, dữ liệu mở hoặc giao diện tài liệu hóa. Ghi quyền, cách dùng cho phép, phiên bản và trường định danh.",
      ),
      p(
        "For market listing counts use the publisher's aggregates if available. Personal profiles do not improve the count and increase risk.",
        "Đếm niêm yết thị trường thì dùng tổng công bố nếu có. Hồ sơ cá nhân không giúp số đếm và làm tăng rủi ro.",
      ),
      p(
        "Public visibility is not permission to reuse, redistribute or collect personal records. When rights are unclear, use a synthetic fixture.",
        "Hiển thị công khai không đồng nghĩa quyền dùng lại, phân phối hoặc thu cá nhân. Khi quyền chưa rõ, dùng bộ mô phỏng.",
      ),
      p(
        "Use the licensed aggregate release and retain attribution and collection scope.",
        "Dùng bản tổng hợp có phép, giữ ghi công và phạm vi thu.",
      ),
      p(
        "Infer unrestricted reuse from the fact that a page is visible to anyone.",
        "Suy quyền dùng lại vô hạn chỉ vì trang ai cũng xem được.",
      ),
      p(
        "A marketplace dashboard has a public chart and a licensed monthly CSV export. The study needs only monthly item counts.",
        "Bảng thị trường có đồ thị công khai và bản CSV tháng cấp phép. Nghiên cứu chỉ cần số mục theo tháng.",
      ),
      p(
        "Capture the publisher, release version, fields used, and the permission covering this analysis.",
        "Lưu nhà công bố, phiên bản, trường dùng và quyền áp dụng cho phân tích.",
      ),
    ),
    skill(
      "event",
      p(
        "Event grain and repeated observations",
        "Mức chi tiết sự kiện và bản lặp",
      ),
      p(
        "An event schema defines what happened, when, and under which non-identifying or authorized key. An impression, visit and unique entity are separate units.",
        "Lược đồ sự kiện định nghĩa việc, thời gian và khóa không định danh hoặc được phép. Lượt hiển thị, phiên và đối tượng duy nhất là đơn vị khác.",
      ),
      p(
        "Document which timestamp and key define the event. Deduplicate reliable event IDs without collapsing distinct actions by the same entity.",
        "Ghi mốc và khóa định nghĩa sự kiện. Khử trùng theo mã sự kiện đáng tin, không gộp hành động riêng của cùng đối tượng.",
      ),
      p(
        "The same event ID appears twice after a permitted export is retried. Two unique event IDs from the same anonymous visit may represent two actions.",
        "Một mã sự kiện lặp khi xuất lại. Hai mã khác trong cùng phiên ẩn danh có thể là hai hành động.",
      ),
      p(
        "Identical row contents do not always imply duplication due to time truncation or deliberately aggregated counts.",
        "Nội dung dòng giống nhau không luôn là trùng do thời gian bị cắt độ chính xác hoặc tổng hợp chủ đích.",
      ),
      p(
        "Use the declared unique event key and audit retry duplicates separately from repeat visits.",
        "Dùng khóa sự kiện được khai báo duy nhất, kiểm trùng do thử lại riêng với lượt lặp.",
      ),
      p(
        "Drop all rows with the same visit identifier.",
        "Bỏ mọi dòng có cùng mã phiên.",
      ),
      p(
        "A mock clickstream contains three views from one visit and one duplicated event ID from an export retry.",
        "Dòng nhấp mô phỏng có ba lượt xem chung phiên và một mã trùng do xuất lại.",
      ),
      p(
        "Compare raw row count, unique event count and unique visit count and reconcile the difference.",
        "So số dòng thô, sự kiện duy nhất và phiên duy nhất rồi giải thích chênh.",
      ),
    ),
    skill(
      "provenance",
      p(
        "Provenance, versions and schema change",
        "Xuất xứ, phiên bản và đổi lược đồ",
      ),
      p(
        "Provenance describes how data was obtained and transformed. A versioned snapshot allows a later analyst to reproduce the same calculation.",
        "Thông tin nguồn gốc nêu dữ liệu thu và đổi thế nào. Bản chụp có phiên bản cho phép tái lập phép tính.",
      ),
      p(
        "Track retrieval time, source version, schema, transformation steps and coverage. Check for renamed, dropped and changed-unit fields before loading regular reports.",
        "Theo dõi mốc lấy, phiên bản, lược đồ, bước xử lý và độ phủ. Kiểm trường đổi tên, bị bỏ, đổi đơn vị trước khi nạp báo cáo.",
      ),
      p(
        "A feed changes product price from major to minor currency units. Schema tests that record units prevent a hundredfold artificial jump.",
        "Nguồn đổi giá từ đơn vị tiền chính sang lẻ. Kiểm lược đồ có ghi đơn vị ngăn cú tăng giả một trăm lần.",
      ),
      p(
        "A snapshot may be revised after release. Record the exact version used rather than claiming a live URL is immutable.",
        "Bản chụp có thể sửa sau phát hành. Ghi phiên bản đã dùng thay vì giả định URL sống không đổi.",
      ),
      p(
        "Version the allowed snapshot and stop the transformation when units or fields violate its schema contract.",
        "Lưu phiên bản bản chụp được phép và dừng xử lý khi đơn vị, trường vi phạm hợp đồng lược đồ.",
      ),
      p(
        "Interpret a sudden unit change as actual growth without testing the source.",
        "Coi thay đổi đơn vị đột ngột là tăng thật mà không kiểm nguồn.",
      ),
      p(
        "The latest open monthly export has changed column names and includes a documented revision to historical values.",
        "Bản xuất mở tháng mới đổi tên cột và có ghi sửa giá trị lịch sử.",
      ),
      p(
        "Reconcile a stable sample and record the revised fields, units, version, timestamp and transformation.",
        "Đối chiếu mẫu ổn định và ghi trường sửa, đơn vị, phiên bản, thời điểm và phép biến đổi.",
      ),
    ),
    skill(
      "coverage",
      p("Funnel and coverage bias", "Phễu và sai lệch độ phủ"),
      p(
        "A funnel is an ordered set of stages for the same cohort over a defined window. Coverage is the fraction of eligible activity observable in the data.",
        "Phễu là chuỗi bước có thứ tự cho cùng nhóm trong cửa sổ xác định. Độ phủ là phần hoạt động đủ điều kiện quan sát được.",
      ),
      p(
        "Follow cohorts from entry and use a common conversion horizon. Split by channel and rule changes before interpreting trends.",
        "Theo lứa từ lúc vào và dùng kỳ chuyển đổi chung. Tách theo kênh và thay đổi quy tắc trước khi diễn giải.",
      ),
      p(
        "Of 120 visits in the cohort, 48 start the form and 24 complete it within 24 hours. Completion is 20% of visits and 50% of starts.",
        "Trong 120 phiên cùng lứa, 48 bắt đầu biểu mẫu và 24 hoàn tất trong 24 giờ. Hoàn tất là 20% lượt vào và 50% lượt bắt đầu.",
      ),
      p(
        "Recent visits can have less time to convert. Users without telemetry can also be missing systematically, not uniformly.",
        "Phiên mới có ít thời gian chuyển hơn. Người không có ghi nhận cũng có thể thiếu có hệ thống.",
      ),
      p(
        "Compare cohorts with equal follow-up time and show eligible and observed counts.",
        "So các lứa có cùng thời gian theo dõi và ghi số đủ điều kiện và số quan sát.",
      ),
      p(
        "Divide today's completions by yesterday's visits without confirming they are the same cohort.",
        "Chia số hoàn thành hôm nay cho lượt vào hôm qua mà không xác nhận cùng lứa.",
      ),
      p(
        "Conversion appears to fall after one channel stopped emitting success events and another cohort has not yet reached 24 hours.",
        "Tỷ lệ giảm sau khi một kênh ngừng ghi hoàn tất và lứa kia chưa đủ 24 giờ.",
      ),
      p(
        "Use complete cohorts and reconcile logged conversions against an independent permitted aggregate by channel.",
        "Dùng lứa đã đủ kỳ và đối chiếu chuyển đổi ghi nhận với số tổng độc lập được phép theo kênh.",
      ),
    ),
  ],
  studio: lab(
    "web",
    p(
      "Conversion after reconciling duplicate events",
      "Chuyển đổi sau khi đối chiếu sự kiện trùng",
    ),
    p(
      "Measure conversions per eligible visit in an observed cohort. The duplicate count here is verified from repeated completion-event IDs.",
      "Đo hoàn tất trên lượt vào đủ điều kiện cùng lứa. Số trùng ở đây đã xác minh từ mã sự kiện hoàn tất lặp.",
    ),
    [
      "Completion rows",
      "Verified duplicate rows",
      "Eligible visits",
      "Adjusted conversion (%)",
    ],
    [
      "Dòng hoàn tất",
      "Dòng trùng đã xác minh",
      "Lượt vào đủ điều kiện",
      "Chuyển đổi hiệu chỉnh (%)",
    ],
    p(
      "Subtract verified duplicate rows, divide by eligible visits, and multiply by 100. Assume one genuine completion per eligible visit.",
      "Trừ dòng trùng đã xác minh, chia lượt vào đủ điều kiện rồi nhân 100. Giả định mỗi lượt có tối đa một hoàn tất thật.",
    ),
    [
      [29, 5, 120],
      [29, 9, 120],
      [45, 7, 160],
    ],
    p(
      "This corrects one specific duplication error, not missing telemetry or the effect of people absent from the observed cohort.",
      "Chỉ sửa một lỗi trùng cụ thể, không sửa dữ liệu ghi nhận thiếu hay ảnh hưởng của người ngoài lứa quan sát.",
    ),
    (a, b, c) => (100 * (a - b)) / c,
    "answer = 100 * (a - b) / c",
  ),
  samples: (i) => [30 + 2 * i, 4 + (i % 3), 140 + 4 * i],
  reading: [
    "W3C: Data on the Web Best Practices",
    "https://www.w3.org/TR/dwbp/#metadata",
    p(
      "Read about structural metadata, licensing and provenance; map them to the case.",
      "Đọc metadata cấu trúc, giấy phép và nguồn gốc; ánh xạ vào tình huống.",
    ),
  ],
  case: [
    p(
      "An authorized export has duplicate completion IDs, a missing channel, and cohorts with unequal time to finish the funnel.",
      "Bản xuất được phép trùng mã hoàn tất, thiếu một kênh và thời gian hoàn tất phễu khác nhau giữa các lứa.",
    ),
    p(
      "Write an input manifest, a repeatable reconciliation and a report that separates measured conversions from unknown coverage.",
      "Lập danh mục đầu vào, quy trình đối chiếu có thể chạy lại và báo cáo tách chuyển đổi đo được khỏi độ phủ chưa biết.",
    ),
    p(
      "Document export rights and version, deduplicate by event ID, retain known channel coverage, and compare only cohorts with matched follow-up.",
      "Ghi quyền và phiên bản bản xuất, khử trùng theo mã sự kiện, giữ thông tin độ phủ và chỉ so lứa có kỳ theo dõi khớp.",
    ),
  ],
};

const text: ModuleMaterial = {
  key: "text",
  topics: [
    skill(
      "corpus",
      p("Document, corpus and annotation", "Tài liệu, ngữ liệu và gán nhãn"),
      p(
        "A corpus is a defined collection of documents. Document boundaries and label definitions decide what the model can learn and predict.",
        "Ngữ liệu là tập tài liệu có phạm vi. Ranh giới tài liệu và định nghĩa nhãn quyết định mô hình học và dự báo gì.",
      ),
      p(
        "Choose an authorized unit, remove identifying content where feasible, agree on labels, and measure reviewer agreement on a shared sample.",
        "Chọn đơn vị được phép, bỏ nội dung nhận diện khi có thể, thống nhất nhãn và đo đồng thuận giữa người rà trên mẫu chung.",
      ),
      p(
        "A ticket contains a subject, two replies and a final resolution. For initial intent classification, the first message is a reasonable unit; resolution text would reveal the future label.",
        "Phiếu có tiêu đề, hai phản hồi và kết luận xử lý. Phân loại ý định ban đầu nên dùng tin nhắn đầu; kết luận làm lộ nhãn tương lai.",
      ),
      p(
        "Label disagreement may reflect ambiguity rather than annotator mistakes. Define an unknown or multi-label policy before selecting a model.",
        "Bất đồng nhãn có thể do mơ hồ chứ không phải lỗi gán. Chốt quy tắc không rõ hoặc đa nhãn trước khi chọn mô hình.",
      ),
      p(
        "Define the prediction-time document, use authorized text, and reconcile labels on a sample.",
        "Định nghĩa tài liệu tại thời điểm dự báo, dùng văn bản được phép và đối chiếu nhãn trên mẫu.",
      ),
      p(
        "Concatenate replies written after the outcome to make the original intent easier to predict.",
        "Ghép phản hồi viết sau kết quả để dễ dự báo ý định ban đầu.",
      ),
      p(
        "A synthetic ticket benchmark includes an initial note and a resolution note. The model is meant to assign a queue before resolution.",
        "Bộ phiếu mô phỏng có ghi chú đầu và ghi chú kết thúc. Mô hình gán hàng đợi trước khi giải quyết.",
      ),
      p(
        "Review labels independently, preserve document and thread identifiers for grouped splitting, and record which text is eligible at triage.",
        "Rà nhãn độc lập, giữ mã tài liệu và luồng để chia theo nhóm, ghi văn bản hợp lệ lúc phân loại.",
      ),
    ),
    skill(
      "tokens",
      p(
        "Normalization, tokens and local phrases",
        "Chuẩn hóa, đơn vị từ và cụm ngắn",
      ),
      p(
        "Tokenization breaks text into units such as words, subwords or characters. An n-gram keeps a short sequence of n consecutive units.",
        "Tách từ chia văn bản thành đơn vị như từ, phần từ hoặc ký tự. N-gram giữ chuỗi n đơn vị liên tiếp.",
      ),
      p(
        "Normalize Unicode consistently, decide how to treat punctuation and preserve meaningful accents or negations. Evaluate word and character choices against the actual languages.",
        "Chuẩn hóa Unicode nhất quán, định cách xử lý dấu câu và giữ dấu hoặc phủ định có nghĩa. Đánh giá cách tách theo từ và ký tự trên ngôn ngữ thật.",
      ),
      p(
        "“Không thu phí” and “thu phí” contain the same fee phrase but opposite meaning. Keeping the negation or short phrase retains the distinction.",
        "“Không thu phí” và “thu phí” có cùng cụm chỉ phí nhưng nghĩa ngược nhau. Giữ phủ định hoặc cụm ngắn bảo toàn khác biệt.",
      ),
      p(
        "Simple whitespace segmentation splits Vietnamese multi-syllable words. Its output can be a baseline, not a linguistic gold standard.",
        "Tách theo khoảng trắng chia từ tiếng Việt nhiều âm tiết. Có thể dùng làm chuẩn so sánh, không phải chuẩn ngôn ngữ.",
      ),
      p(
        "Keep accents and negation; compare word phrases and character n-grams on the same evaluation set.",
        "Giữ dấu và phủ định; so cụm từ với n-gram ký tự trên cùng tập đánh giá.",
      ),
      p(
        "Strip all accents and discard negative particles as a universal cleanup.",
        "Luôn bỏ dấu và xóa từ phủ định như quy tắc làm sạch chung.",
      ),
      p(
        "Support notes include 'hoàn tiền' and 'không hoàn tiền'; accent-free variants also occur in one channel.",
        "Ghi chú hỗ trợ có 'hoàn tiền' và 'không hoàn tiền'; một kênh cũng có biến thể không dấu.",
      ),
      p(
        "Use a small validation set with negation and accent variants, then inspect errors before fixing the preprocessing rule.",
        "Dùng mẫu kiểm định có phủ định và biến thể dấu, rồi xem lỗi trước khi chốt tiền xử lý.",
      ),
    ),
    skill(
      "weights",
      p("Count features and term weighting", "Đặc trưng đếm và trọng số từ"),
      p(
        "Term frequency (TF) measures how often a term occurs in a document. Inverse document frequency (IDF) downweights terms that appear across many documents.",
        "Tần số từ TF đo từ xuất hiện trong một tài liệu. Tần số tài liệu nghịch đảo IDF giảm trọng số từ có mặt trong nhiều tài liệu.",
      ),
      p(
        "Build vocabulary and document frequencies from training, then reuse them for validation. Use smoothing if defined and understand whether document vectors are normalized.",
        "Lập từ vựng và tần số tài liệu từ huấn luyện rồi dùng lại cho kiểm định. Dùng làm trơn theo định nghĩa và biết véc-tơ có chuẩn hóa không.",
      ),
      p(
        "In 100 training documents, a phrase appearing in five has higher IDF than a phrase appearing in 95. Repeating a phrase within one document raises TF, not its document frequency.",
        "Trong 100 tài liệu huấn luyện, cụm xuất hiện ở năm tài liệu có IDF cao hơn cụm ở 95. Lặp trong một tài liệu tăng TF, không tăng tần số tài liệu.",
      ),
      p(
        "A very rare token might be a typo or an identifier rather than useful evidence. Check frequency and permissions before interpreting a weight.",
        "Token rất hiếm có thể là lỗi gõ hoặc mã nhận diện chứ không phải tín hiệu. Kiểm tần số và quyền trước khi diễn giải.",
      ),
      p(
        "Fit document frequencies on training and test sensitivity to rare tokens and normalization.",
        "Ước lượng tần số tài liệu ở huấn luyện và kiểm độ nhạy với từ hiếm, chuẩn hóa.",
      ),
      p(
        "Compute IDF on all text including the final held-out period.",
        "Tính IDF trên mọi văn bản, kể cả kỳ giữ lại cuối.",
      ),
      p(
        "An analyst builds a vocabulary from all months then evaluates on the last month because labels were kept separate.",
        "Nhà phân tích lập từ vựng từ mọi tháng rồi đánh giá tháng cuối vì đã tách nhãn.",
      ),
      p(
        "Repeat the pipeline with a frozen training vocabulary and quantify out-of-vocabulary coverage in the later month.",
        "Lặp quy trình với từ vựng huấn luyện cố định và đo tỷ lệ từ ngoài từ vựng trong tháng sau.",
      ),
    ),
    skill(
      "text-evaluation",
      p(
        "Text evaluation and subgroup errors",
        "Đánh giá văn bản và lỗi theo nhóm",
      ),
      p(
        "A text baseline may use term counts and a simple classifier. Compare richer representations against it on documents from suitable times or groups.",
        "Chuẩn văn bản có thể dùng đếm từ và mô hình đơn giản. So biểu diễn phức tạp hơn trên tài liệu theo kỳ hoặc nhóm phù hợp.",
      ),
      p(
        "Group replies, copies and templates before splitting. Report per-label precision and recall as well as subgroup errors for language and length.",
        "Gom thư trả lời, bản sao và mẫu trước khi chia. Báo độ chính xác dương và độ bao phủ theo nhãn, lỗi theo ngôn ngữ và độ dài.",
      ),
      p(
        "The majority language has 92% accuracy and a minority language has 55%. An aggregate near 90% can mask the weaker language's errors.",
        "Ngôn ngữ đa số đạt 92%, thiểu số 55%. Trung bình gần 90% có thể che lỗi ngôn ngữ yếu hơn.",
      ),
      p(
        "Human annotations can encode policy inconsistencies. High agreement with historical labels does not mean the model's categories are fair or useful.",
        "Nhãn người có thể phản ánh chính sách không nhất quán. Khớp tốt nhãn lịch sử không bảo đảm nhóm công bằng hoặc hữu ích.",
      ),
      p(
        "Hold out complete threads and compare per-language and per-label performance against the count baseline.",
        "Giữ riêng toàn bộ luồng và so theo ngôn ngữ, nhãn với chuẩn đếm từ.",
      ),
      p(
        "Randomly split individual replies and report only overall accuracy.",
        "Chia ngẫu nhiên phản hồi riêng và chỉ báo accuracy tổng.",
      ),
      p(
        "A Vietnamese-English triage model scores high after copied message templates appear across splits.",
        "Mô hình phân loại Việt-Anh đạt điểm cao khi mẫu tin sao chép xuất hiện ở nhiều phần chia.",
      ),
      p(
        "Group duplicates and templates, retain a later period unseen, and hand-audit disagreements in each language.",
        "Gom bản trùng và mẫu, giữ riêng kỳ sau chưa xem và rà thủ công bất đồng từng ngôn ngữ.",
      ),
    ),
  ],
  studio: lab(
    "text",
    p("Term weighting with smoothed IDF", "Trọng số từ theo IDF làm trơn"),
    p(
      "This classroom formula uses raw term count times smoothed IDF, with a natural logarithm. It does not normalize the whole document vector.",
      "Công thức dùng số đếm từ nhân IDF làm trơn với log tự nhiên. Không chuẩn hóa toàn véc-tơ tài liệu.",
    ),
    [
      "Term count in document",
      "Training documents",
      "Training documents with term",
      "Unnormalized TF–IDF",
    ],
    [
      "Số lần từ trong tài liệu",
      "Số tài liệu huấn luyện",
      "Tài liệu huấn luyện có từ",
      "TF–IDF chưa chuẩn hóa",
    ],
    p(
      "Add one to both document counts in their ratio. Take the natural log, add one, then multiply by the term count.",
      "Cộng một vào cả hai số tài liệu trong tỷ số. Lấy log tự nhiên, cộng một rồi nhân số lần từ.",
    ),
    [
      [3, 120, 8],
      [3, 120, 45],
      [2, 160, 16],
    ],
    p(
      "When more training documents contain the term, IDF falls even if its count in this document stays fixed.",
      "Khi từ có mặt trong nhiều tài liệu huấn luyện hơn, IDF giảm dù số đếm trong tài liệu này giữ nguyên.",
    ),
    (a, b, c) => a * (1 + Math.log((1 + b) / (1 + c))),
    "from math import log\nanswer = a * (1 + log((1 + b) / (1 + c)))",
  ),
  samples: (i) => [2 + (i % 6), 120 + 3 * i, 8 + i],
  reading: [
    "scikit-learn: text feature extraction",
    "https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction",
    p(
      "Study bag-of-words and TF-IDF; compare the library's default normalization with the lab.",
      "Đọc túi từ và TF-IDF; so chuẩn hóa mặc định của thư viện với mô phỏng.",
    ),
  ],
  case: [
    p(
      "A help center wants to triage synthetic Vietnamese and English tickets. The dataset contains duplicate templates and some replies written after assignment.",
      "Trung tâm muốn phân tuyến phiếu hỗ trợ Việt-Anh mô phỏng. Bộ dữ liệu có mẫu trùng và vài phản hồi viết sau khi phân tuyến.",
    ),
    p(
      "Propose a leakage-resistant dataset and baseline, compare error slices, and present one failure involving negation or underrepresented text.",
      "Đề xuất bộ dữ liệu tránh rò và đối chứng, so lát lỗi, nêu một lỗi do phủ định hoặc văn bản thiếu đại diện.",
    ),
    p(
      "Exclude post-assignment text, group threads and copies, fit vocabulary on training, and report both overall and per-language errors.",
      "Loại văn bản sau phân tuyến, gom luồng và bản sao, học từ vựng trong huấn luyện, báo lỗi tổng và theo ngôn ngữ.",
    ),
  ],
  localLab: {
    title: p(
      "Compare a word baseline and phrase features",
      "So chuẩn túi từ và đặc trưng cụm từ",
    ),
    setup: p(
      "Run locally in a Python notebook with scikit-learn. The examples below are synthetic and need no download.",
      "Chạy trong notebook Python trên máy có scikit-learn. Ví dụ mô phỏng, không cần tải dữ liệu.",
    ),
    task: p(
      "Inspect the vocabulary from two encodings. Explain why the word counts in the first two rows do not separate which action is negated; use the phrase features to identify the difference.",
      "Xem từ vựng của hai cách mã hóa. Giải thích vì sao đếm từ ở hai dòng đầu không phân biệt hành động bị phủ định; dùng đặc trưng cụm để chỉ khác biệt.",
    ),
    expected: p(
      "The first two unigram vectors are equal. The corresponding bigram vectors differ because 'not refund' and 'not charge' are distinct phrases.",
      "Hai vectơ unigram đầu như nhau. Vectơ bigram khác vì 'not refund' và 'not charge' là hai cụm riêng.",
    ),
    language: "python",
    code: "from sklearn.feature_extraction.text import CountVectorizer\n\ndocs = ['refund not charge', 'charge not refund', 'refund requested']\nfor width in (1, 2):\n    enc = CountVectorizer(ngram_range=(width, width))\n    counts = enc.fit_transform(docs).toarray()\n    print(enc.get_feature_names_out())\n    print(counts)\n    print('First two equal:', (counts[0] == counts[1]).all())",
  },
};

export const dataMiningModules = [
  workflow,
  preparation,
  visualization,
  features,
  similarity,
  generalization,
  evaluation,
  web,
  text,
] as const;
