import { bi as b } from "./fields";
import { proposal, type Topic } from "./model";
import { references as p } from "./papers";
import { findex, source } from "./sources";

const payments = b("Digital payments", "Thanh toán số");
const num = (value: string) => b(value, value.replace(".", ","));
const row = (
  group: ReturnType<typeof b>,
  account: string,
  digital: string,
  merchant: string,
) => [group, num(account), num(digital), num(merchant)];
const codeHref =
  "/course-materials/research-gallery/vietnam-findex-payments.py";
const micro = (en: string, vi: string) =>
  source(
    "World Bank Microdata Library: Viet Nam Findex",
    "https://microdata.worldbank.org/index.php/catalog/7998/",
    "request",
    en,
    vi,
  );

export const fintechTopics = [
  {
    slug: "digital-payment-gaps",
    subfield: payments,
    title: b(
      "Who uses digital payments in Vietnam?",
      "Ai sử dụng thanh toán số tại Việt Nam?",
    ),
    idea: b(
      "Use World Bank survey aggregates to compare actual use with account ownership by income and residence.",
      "Dùng số liệu khảo sát gộp của Ngân hàng Thế giới để so việc sử dụng thực tế với tỷ lệ có tài khoản theo thu nhập và nơi cư trú.",
    ),
    question: b(
      "How large are Vietnam's urban–rural and income gaps in digital payment use in the 2024 survey?",
      "Trong khảo sát năm 2024, mức sử dụng thanh toán số chênh bao nhiêu giữa thành thị và nông thôn, giữa hai nhóm thu nhập?",
    ),
    objective: b(
      "Produce a transparent baseline students can reproduce and extend to other comparable survey countries or rounds.",
      "Tạo kết quả gốc dễ kiểm tra để sinh viên tính lại và mở rộng sang nước hoặc kỳ khảo sát có thể đối chiếu.",
    ),
    scope: b(
      "Global Findex 2025 country-level release, Vietnam (VNM), survey year 2024. Five preweighted aggregate rows: all adults aged 15+, urban, rural, economically richest 60% and poorest 40% within Vietnam. Shares are stored as fractions and shown below as percentages.",
      "Bản Global Findex 2025 cấp quốc gia, chọn Việt Nam (VNM), năm khảo sát 2024. Có năm dòng gộp đã dùng trọng số: người từ 15 tuổi, thành thị, nông thôn, nhóm 60% khá hơn và 40% nghèo hơn trong nước. Dữ liệu gốc là tỷ lệ thập phân; bảng dưới trình bày theo phần trăm.",
    ),
    sources: [
      findex(
        "Download the publisher's country-level Excel or CSV. Use account_t_d (account ownership), g20_any (made or received a digital payment), and merchant_pay (made a digital merchant payment).",
        "Tải Excel hoặc CSV cấp quốc gia từ nơi công bố. Dùng account_t_d (có tài khoản), g20_any (đã gửi hoặc nhận thanh toán số) và merchant_pay (đã thanh toán số cho người bán).",
      ),
    ],
    model: b(
      "Descriptive percentage-point gaps: multiply each fraction by 100, then subtract the comparison group from the reference group. Do not average subgroup rates to recreate the national estimate.",
      "Tính chênh lệch mô tả theo điểm phần trăm: nhân từng tỷ lệ với 100, rồi lấy tỷ lệ nhóm tham chiếu trừ nhóm đối chiếu. Không lấy trung bình các tỷ lệ nhóm để tính lại tỷ lệ toàn quốc.",
    ),
    steps: [
      b(
        "In the publisher workbook filter VNM and 2024, then select the five group/group2 pairs in the results table.",
        "Trong bảng tính gốc, lọc VNM và 2024 rồi chọn năm cặp group/group2 tương ứng với bảng kết quả.",
      ),
      b(
        "Check each group appears exactly once and there are no blanks. Subtract on unrounded values before reporting two decimals.",
        "Kiểm tra mỗi nhóm chỉ có một dòng và không có ô thiếu. Thực hiện phép trừ trước khi làm tròn đến hai chữ số.",
      ),
      b(
        "To reproduce with Python, run python vietnam-findex-payments.py GlobalFindexDatabase2025.csv from the folder with both files.",
        "Để tính lại bằng Python, chạy python vietnam-findex-payments.py GlobalFindexDatabase2025.csv trong thư mục có cả hai tệp.",
      ),
    ],
    output: {
      status: "worked",
      result: b(
        "62.38% of Vietnamese adults made or received a digital payment. The urban–rural difference was 8.67 percentage points, and the higher–lower income difference was 39.62 points.",
        "62,38% người trưởng thành tại Việt Nam đã gửi hoặc nhận thanh toán số. Chênh lệch thành thị–nông thôn là 8,67 điểm phần trăm; chênh lệch giữa hai nhóm thu nhập là 39,62 điểm.",
      ),
      table: {
        columns: [
          b("Group", "Nhóm"),
          b("Has an account (%)", "Có tài khoản (%)"),
          b("Digital payment (%)", "Thanh toán số (%)"),
          b("Digital merchant payment (%)", "Thanh toán số cho người bán (%)"),
        ],
        rows: [
          row(
            b("All adults", "Toàn bộ người trưởng thành"),
            "70.55",
            "62.38",
            "51.13",
          ),
          row(b("Urban", "Thành thị"), "77.01", "68.19", "58.10"),
          row(b("Rural", "Nông thôn"), "67.37", "59.52", "47.69"),
          row(b("Richest 60%", "60% khá hơn"), "85.49", "78.21", "67.53"),
          row(b("Poorest 40%", "40% nghèo hơn"), "48.11", "38.59", "26.48"),
        ],
      },
    },
    conclusion: b(
      "The observed income gap exceeds the urban–rural gap. A thesis could use microdata to examine whether income remains associated with use after accounting for age, account access and residence.",
      "Chênh lệch quan sát theo thu nhập lớn hơn chênh lệch theo nơi cư trú. Luận văn có thể dùng dữ liệu vi mô để xem thu nhập còn liên hệ với sử dụng không khi xét tuổi, khả năng có tài khoản và nơi ở.",
    ),
    limit: b(
      "These are survey point estimates without uncertainty intervals. Overlapping groups cannot isolate the role of income or residence. The difference between two national shares is not the share of account holders who do not pay digitally.",
      "Đây là ước lượng điểm chưa kèm khoảng bất định. Các nhóm có thành viên giao nhau nên không tách riêng được vai trò của thu nhập hay nơi ở. Chênh giữa hai tỷ lệ toàn quốc không phải tỷ lệ người có tài khoản nhưng không thanh toán số.",
    ),
    papers: [p.cashless, p.money],
    replication: [
      { title: "Python · vietnam-findex-payments.py", href: codeHref },
    ],
  },
  {
    slug: "trust-and-merchant-payment-choice",
    subfield: payments,
    title: b(
      "When do Vietnamese shoppers choose cash over digital payment?",
      "Khi nào người mua ở Việt Nam chọn tiền mặt thay vì thanh toán số?",
    ),
    idea: b(
      "Observe actual choices at stores that offer both digital payment and cash, separating access from trust and choice.",
      "Quan sát lựa chọn thực tế tại cửa hàng chấp nhận cả thanh toán số lẫn tiền mặt, tách khả năng tiếp cận khỏi niềm tin và lựa chọn.",
    ),
    question: b(
      "Among shoppers offered both options, is perceived payment safety associated with digital choice after accounting for store and basket size?",
      "Trong nhóm có cả hai lựa chọn, cảm nhận về an toàn có liên hệ với thanh toán số sau khi xét cửa hàng và giá trị đơn hàng không?",
    ),
    objective: b(
      "Compare reported intentions with the chosen method at checkout in a defined city sample.",
      "So ý định được nêu với phương thức đã chọn khi thanh toán tại một mẫu thành phố xác định.",
    ),
    scope: b(
      "Proposed study in selected shops in Ho Chi Minh City and Can Tho. One anonymous shopper-transaction per observation. Verify acceptance on that day; do not record names, account numbers or payment identifiers.",
      "Dự kiến khảo sát tại một số cửa hàng ở TP. Hồ Chí Minh và Cần Thơ. Mỗi quan sát là một giao dịch ẩn danh. Xác minh cửa hàng nhận cả hai phương thức vào hôm đó; không thu tên, số tài khoản hay mã giao dịch.",
    ),
    sources: [
      source(
        "Collect an anonymous checkout survey",
        "https://www.worldbank.org/en/publication/globalfindex/download-data",
        "collect",
        "Use the Findex questionnaire to inform survey wording; a new consented local survey is needed for transaction outcomes.",
        "Tham khảo cách đặt câu hỏi của Findex; cần khảo sát địa phương có đồng thuận để thu kết quả giao dịch.",
      ),
    ],
    model: b(
      "Logit with store effects or a stratified comparison, using actual digital choice as the outcome. Specify amount and eligibility rules in advance.",
      "Dùng logit có hiệu ứng cửa hàng hoặc so theo tầng, lấy lựa chọn thanh toán số thực tế làm kết quả. Quy định trước giá trị và điều kiện đưa giao dịch vào mẫu.",
    ),
    steps: [
      b(
        "Pilot question wording, then record acceptability, method, amount band and consented trust measures.",
        "Thử cách hỏi rồi ghi phương thức được chấp nhận, cách trả thực tế, khoảng giá trị và chỉ tiêu niềm tin được đồng thuận.",
      ),
      b(
        "Show unadjusted and adjusted differences, clustering by store where the design supports it.",
        "Trình bày chênh lệch trước và sau điều chỉnh, tính theo cụm cửa hàng khi thiết kế cho phép.",
      ),
    ],
    output: proposal(
      b(
        "Payment shares by store type and predicted differences by trust level, with valid counts.",
        "Tỷ lệ phương thức theo loại cửa hàng và chênh lệch dự đoán theo mức niềm tin, kèm số quan sát hợp lệ.",
      ),
    ),
    conclusion: b(
      "Compare the strength of the association across settings and be explicit about which shoppers could choose either option.",
      "So mức liên hệ giữa các bối cảnh, ghi rõ những người mua nào thực sự chọn được cả hai phương thức.",
    ),
    limit: b(
      "People who prefer digital payment may also report more trust. Without exogenous change in trust, the model cannot establish causality.",
      "Người vốn thích thanh toán số cũng có thể báo niềm tin cao hơn. Không có thay đổi khách quan về niềm tin thì mô hình không xác định được tác động nhân quả.",
    ),
    papers: [p.cashless, p.trust],
  },
  {
    slug: "digital-access-and-financial-resilience",
    subfield: b("Financial inclusion", "Tài chính toàn diện"),
    title: b(
      "Is digital access associated with financial resilience?",
      "Tiếp cận dịch vụ số có liên hệ với khả năng xoay xở tài chính không?",
    ),
    idea: b(
      "Compare Vietnam survey respondents' ability to raise emergency funds by payment use and residence.",
      "So khả năng huy động tiền khi khẩn cấp theo việc dùng thanh toán số và nơi cư trú của người trả lời tại Việt Nam.",
    ),
    question: b(
      "Do adults who use digital payments report fewer difficulties raising emergency money after accounting for observed characteristics?",
      "Người dùng thanh toán số có báo ít khó khăn huy động tiền khẩn cấp hơn sau khi xét đặc điểm quan sát được không?",
    ),
    objective: b(
      "Quantify an association, then distinguish access to payments from actual household insurance against shocks.",
      "Định lượng mối liên hệ, sau đó tách khả năng tiếp cận thanh toán khỏi việc hộ được bảo vệ thực sự trước cú sốc.",
    ),
    scope: b(
      "Vietnam adults aged 15+ in Findex 2024. Use survey weights and documented valid denominators from the questionnaire; assess how missing answers change coverage.",
      "Người ở Việt Nam từ 15 tuổi trở lên trong Findex 2024. Dùng trọng số và mẫu số hợp lệ theo bảng hỏi; xem câu trả lời thiếu làm phạm vi phân tích thay đổi thế nào.",
    ),
    sources: [
      micro(
        "Read the questionnaire and obtain respondent-level data under the provider's access conditions.",
        "Đọc bảng hỏi và lấy dữ liệu cấp người trả lời theo điều kiện của đơn vị cung cấp.",
      ),
      findex(
        "Use published national estimates as a consistency check.",
        "Dùng ước lượng toàn quốc đã công bố để đối chiếu.",
      ),
    ],
    model: b(
      "Weighted percentages and a survey-weighted model with residence, age, education and income group. Report predicted probability differences, not logit coefficients alone.",
      "Dùng tỷ lệ và mô hình có trọng số khảo sát với nơi ở, tuổi, học vấn và nhóm thu nhập. Báo chênh lệch xác suất dự đoán, không chỉ hệ số logit.",
    ),
    steps: [
      b(
        "Define the emergency-funds outcome and separate nonresponse from reported inability.",
        "Định nghĩa kết quả về tiền khẩn cấp; tách không trả lời khỏi báo không xoay được tiền.",
      ),
      b(
        "Compare the raw and adjusted association; repeat using an alternative defensible outcome category.",
        "So liên hệ thô và đã điều chỉnh; tính lại với một cách phân nhóm kết quả khác có căn cứ.",
      ),
    ],
    output: proposal(
      b(
        "Weighted estimates, valid denominators, uncertainty intervals and a sensitivity table.",
        "Ước lượng có trọng số, mẫu số hợp lệ, khoảng bất định và bảng độ nhạy.",
      ),
    ),
    conclusion: b(
      "Report whether the gap persists after adjustment; require longitudinal or experimental evidence for a claim about cushioning shocks.",
      "Nêu chênh lệch còn không sau điều chỉnh; cần dữ liệu theo dõi hoặc thực nghiệm để kết luận dịch vụ giúp giảm tác động của cú sốc.",
    ),
    limit: b(
      "Self-reported resilience is not measured consumption after an actual shock. Reverse causality and unobserved wealth remain possible.",
      "Khả năng xoay xở tự báo không phải mức tiêu dùng đo sau cú sốc thật. Vẫn có khả năng quan hệ ngược và ảnh hưởng của tài sản chưa đo.",
    ),
    papers: [p.money],
  },
  {
    slug: "payroll-deposits-and-account-use",
    subfield: b("Financial inclusion", "Tài chính toàn diện"),
    title: b(
      "Does receiving wages digitally coincide with more active account use?",
      "Người nhận lương qua tài khoản có sử dụng tài khoản thường xuyên hơn không?",
    ),
    idea: b(
      "Compare additional account activity among Vietnamese wage recipients instead of counting the payroll deposit itself as adoption.",
      "So hoạt động khác trên tài khoản của người nhận lương tại Việt Nam, không tính chính khoản lương chuyển vào là bằng chứng sử dụng.",
    ),
    question: b(
      "Among account holders who receive wages, do digital wage recipients more often make digital merchant payments than cash wage recipients?",
      "Trong số người có tài khoản và nhận lương, nhóm nhận lương số có thanh toán số cho người bán nhiều hơn nhóm nhận tiền mặt không?",
    ),
    objective: b(
      "Distinguish holding an account, receiving a salary through it and using it for a separate purchase.",
      "Tách có tài khoản, nhận lương qua tài khoản và dùng tài khoản thanh toán một khoản mua riêng.",
    ),
    scope: b(
      "Vietnam Findex 2024 adult microdata, focusing on reported wage recipients and account ownership. Verify that the questionnaire identifies payment channel consistently and record mixed channels separately.",
      "Dữ liệu vi mô Findex Việt Nam 2024, tập trung vào người báo có nhận lương và tình trạng sở hữu tài khoản. Kiểm tra bảng hỏi ghi kênh nhất quán và phân loại riêng người nhận qua nhiều cách.",
    ),
    sources: [
      micro(
        "Check payroll and merchant-payment questions, reference periods and skip patterns before narrowing the sample.",
        "Kiểm tra câu hỏi về tiền lương, thanh toán cho người bán, thời gian tham chiếu và luồng nhảy câu trước khi thu hẹp mẫu.",
      ),
    ],
    model: b(
      "Compare survey-weighted merchant payment rates by wage channel, then adjust for age, residence and reported income. Do not define the outcome to include receipt of the salary.",
      "So tỷ lệ thanh toán cho người bán có trọng số theo kênh nhận lương, rồi điều chỉnh theo tuổi, nơi cư trú và thu nhập tự báo. Không đưa việc nhận lương vào định nghĩa biến kết quả.",
    ),
    steps: [
      b(
        "Show how many respondents remain after requiring wage receipt, account ownership and valid responses.",
        "Cho biết còn bao nhiêu người sau khi yêu cầu có nhận lương, có tài khoản và trả lời hợp lệ.",
      ),
      b(
        "Compare adjusted and raw differences; report or bound estimates for mixed or missing channels separately.",
        "So chênh lệch thô và đã điều chỉnh; báo riêng hoặc đặt khoảng cho kênh hỗn hợp hay còn thiếu.",
      ),
    ],
    output: proposal(
      b(
        "Weighted rates and an adjusted probability gap, with a secondary specification that includes adults without accounts.",
        "Tỷ lệ có trọng số và chênh lệch xác suất đã điều chỉnh, kèm đặc tả phụ có cả người chưa có tài khoản.",
      ),
    ),
    conclusion: b(
      "If a gap remains, use it to motivate a consented employer pilot rather than claiming the payroll channel caused it.",
      "Nếu vẫn có chênh lệch, dùng để đề xuất thử nghiệm có đồng thuận với nơi sử dụng lao động, không kết luận do kênh nhận lương gây ra.",
    ),
    limit: b(
      "Employers and workers select payment arrangements. Conditioning on account ownership can also alter the comparison; this is descriptive, unlike the randomized reference.",
      "Người sử dụng lao động và người lao động tự chọn cách trả lương. Chỉ xét người có tài khoản cũng có thể làm đổi phép so; đây là phân tích mô tả, khác bài tham khảo có phân bổ ngẫu nhiên.",
    ),
    papers: [p.payroll],
  },
  {
    slug: "merchant-cashflow-credit-prediction",
    subfield: b("Digital lending", "Cho vay số"),
    title: b(
      "Can merchant cash-flow records improve credit-risk predictions?",
      "Dòng tiền cửa hàng có giúp dự đoán rủi ro tín dụng tốt hơn không?",
    ),
    idea: b(
      "Compare a basic merchant risk model with one that adds pre-application cash-flow stability measures.",
      "So mô hình rủi ro cơ bản với mô hình bổ sung chỉ tiêu ổn định dòng tiền trước khi nộp hồ sơ.",
    ),
    question: b(
      "Do summarized cash-flow indicators improve calibrated, out-of-time predictions of delinquency for Vietnam micro-merchants?",
      "Các chỉ tiêu tổng hợp dòng tiền có giúp dự báo quá hạn trên giai đoạn sau tốt hơn và sát tỷ lệ thực hơn đối với cửa hàng nhỏ tại Việt Nam không?",
    ),
    objective: b(
      "Measure incremental predictive value under a fixed review budget without proposing automated lending decisions.",
      "Đo phần giá trị dự báo tăng thêm khi giữ giới hạn hồ sơ được xem xét, không đề xuất tự động quyết định vay.",
    ),
    scope: b(
      "Proposed partner data, one credit application per row. Set a fixed performance window and use only measures available at application. Use pseudonymous merchant keys and summary features rather than transaction-level personal records.",
      "Dự kiến dữ liệu từ đối tác, mỗi dòng một hồ sơ. Chốt thời gian theo dõi và chỉ dùng chỉ tiêu đã có lúc nộp. Dùng mã giả danh và biến tổng hợp thay hồ sơ giao dịch cá nhân.",
    ),
    sources: [
      source(
        "Partner dataset to request; reference method",
        "https://doi.org/10.1093/rfs/hhz099",
        "request",
        "The reference does not supply Vietnamese data. Obtain approval and a governed, de-identified partner extract; with no access use synthetic data only as a method demonstration.",
        "Bài tham khảo không cung cấp dữ liệu Việt Nam. Cần phê duyệt và tệp đã bỏ định danh từ đối tác; nếu không có quyền truy cập, chỉ dùng dữ liệu giả lập để minh họa phương pháp.",
      ),
    ],
    model: b(
      "Compare two regularized logistic models using chronological train, validation and test sets, avoiding duplicate merchants across splits if the target is previously unseen merchants.",
      "So hai mô hình logistic có điều chuẩn trên tập huấn luyện, xác thực và kiểm tra chia theo thời gian; không để cùng cửa hàng ở hai tập nếu mục tiêu dự đoán cửa hàng chưa gặp.",
    ),
    steps: [
      b(
        "Freeze delinquency, feature windows and eligible accounts before training.",
        "Chốt định nghĩa quá hạn, thời gian lấy biến và tiêu chí hồ sơ trước khi huấn luyện.",
      ),
      b(
        "Check calibration, precision-recall and detections under fixed review capacity; show errors by approved, sufficiently large groups.",
        "Kiểm tra độ hiệu chỉnh, độ chính xác dương–độ bao phủ và số ca phát hiện với cùng công suất; báo sai sót theo nhóm được phép và đủ lớn.",
      ),
    ],
    output: proposal(
      b(
        "Out-of-time comparison table with calibration, review workload and limitations from missing labels.",
        "Bảng so sánh ở giai đoạn sau, gồm độ hiệu chỉnh, khối lượng xem xét và giới hạn do thiếu nhãn.",
      ),
    ),
    conclusion: b(
      "Recommend further study only if improvements persist on the frozen test and are not confined to a small subgroup.",
      "Chỉ đề xuất nghiên cứu tiếp nếu cải thiện giữ được trên tập kiểm tra đã chốt và không chỉ ở một nhóm nhỏ.",
    ),
    limit: b(
      "Outcomes observed only for approved applicants create selection bias; results cannot automatically be extended to declined applicants.",
      "Chỉ quan sát kết quả của hồ sơ đã duyệt tạo thiên lệch chọn mẫu; không tự động áp kết quả cho hồ sơ bị từ chối.",
    ),
    papers: [p.scoring],
  },
] satisfies readonly Topic[];
