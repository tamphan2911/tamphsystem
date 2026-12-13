import { bi as b } from "./fields";
import { proposal, type Topic } from "./model";
import { references as p } from "./papers";
import { source } from "./sources";

const payments = b("Digital payments", "Thanh toán số");
export const fintechTopics = [
  {
    slug: "digital-payment-gaps",
    subfield: b("Digital payments", "Thanh toán số"),
    title: b("How fast did Vietnam’s payment channels grow in 2023?", "Các kênh thanh toán tại Việt Nam tăng trưởng ra sao trong năm 2023?"),
    idea: b("Compare the recorded growth of payment counts and transaction values across channels.", "So tốc độ tăng số lượt giao dịch với tốc độ tăng giá trị giao dịch giữa các kênh."),
    question: b("Which channels grew fastest, and how did their implied average value per transaction change?", "Kênh nào tăng nhanh nhất và giá trị bình quân mỗi giao dịch thay đổi ra sao?"),
    objective: b("Practice calculating growth in a ratio rather than subtracting its component growth rates.", "Tập tính tốc độ tăng của một tỷ số thay vì lấy hai tốc độ tăng thành phần trừ nhau."),
    scope: b("Five channels in Figure 31 of the ADB report, using figures compiled from the State Bank of Vietnam. Compare 2023 with 2022 within each reporting channel.", "Năm kênh ở Hình 31 của báo cáo ADB, tổng hợp từ số liệu Ngân hàng Nhà nước Việt Nam. So năm 2023 với năm 2022 trong từng kênh."),
    sources: [
      source(
        "ADB, Viet Nam’s Financial Markets (Figure 31)",
        "https://www.adb.org/sites/default/files/publication/1032456/viet-nam-financial-markets-2023-outlook-2024.pdf#page=65",
        "public",
        "Transcribe the year-on-year growth of transaction counts and values.",
        "Chép tốc độ tăng số lượt và giá trị giao dịch so với năm trước.",
      ),
    ],
    model: b("Divide the value growth factor by the count growth factor, subtract one, and multiply by 100.", "Chia hệ số tăng giá trị cho hệ số tăng số lượt, trừ 1 rồi nhân 100."),
    steps: [
      b("Keep the negative signs for ATM growth rates; use the same period in both series.", "Giữ dấu âm của các tốc độ tăng qua ATM; dùng cùng kỳ cho cả hai chuỗi."),
      b("If B2 is count growth and C2 is value growth, entered as numbers such as 54.8, use =((100+C2)/(100+B2)-1)*100 and fill down.", "Nếu B2 là tốc độ tăng số lượt và C2 là tốc độ tăng giá trị, nhập dưới dạng số như 54,8, dùng =((100+C2)/(100+B2)-1)*100 rồi kéo xuống."),
      b("Round only the final result. Do not add the channel rows together.", "Chỉ làm tròn ở kết quả cuối cùng. Không cộng các dòng kênh lại với nhau."),
    ],
    output: {
      status: "worked",
      result: b("QR had the fastest rise in transaction counts (242.5%), but its implied average transaction value fell about 24.9%.", "QR có số lượt giao dịch tăng nhanh nhất (242,5%), nhưng giá trị bình quân mỗi lượt tính ra giảm khoảng 24,9%."),
      table: {
        columns: [b("Channel", "Kênh"), b("Count growth (%)", "Tăng số lượt (%)"), b("Value growth (%)", "Tăng giá trị (%)"), b("Average value growth (%)", "Tăng giá trị bình quân (%)")],
        rows: [
          [b("Internet", "Internet"), b("54.8", "54,8"), b("6.5", "6,5"), b("-31.2", "-31,2")],
          [b("Mobile", "Điện thoại"), b("59.9", "59,9"), b("12.7", "12,7"), b("-29.5", "-29,5")],
          [b("QR", "Mã QR"), b("242.5", "242,5"), b("157.2", "157,2"), b("-24.9", "-24,9")],
          [b("POS", "Máy POS"), b("16.9", "16,9"), b("13.7", "13,7"), b("-2.7", "-2,7")],
          [b("ATM", "ATM"), b("-15.1", "-15,1"), b("-18.8", "-18,8"), b("-4.4", "-4,4")],
        ],
      },
    },
    conclusion: b("Report the fastest growing channel by count separately from the change in the size of an average transaction.", "Báo kênh tăng số lượt nhanh nhất riêng với mức thay đổi giá trị bình quân mỗi giao dịch."),
    limit: b("Channel counts may overlap. They cannot measure unique users, regional adoption, or substitution away from cash.", "Các nhóm kênh có thể chồng lấn. Không thể dùng để đếm số người dùng riêng biệt, so mức sử dụng theo vùng hoặc đo mức thay thế tiền mặt."),
    papers: [p.paymentChannels],
  },
  {
    slug: "trust-and-merchant-payment-choice",
    subfield: b("Digital payments", "Thanh toán số"),
    title: b("What happens to card sales when stores enable contactless payments?", "Doanh số qua thẻ thay đổi thế nào khi cửa hàng bật thanh toán chạm?"),
    idea: b("Follow staggered terminal upgrades using card-acquirer or checkout logs.", "Theo dõi các đợt nâng cấp thiết bị khác thời điểm bằng nhật ký của đơn vị chấp nhận thẻ hoặc hệ thống bán hàng."),
    question: b("After activation, do enabled stores record more card transactions than stores not yet upgraded?", "Sau khi bật tính năng, cửa hàng đã nâng cấp có ghi nhận nhiều giao dịch thẻ hơn cửa hàng chưa nâng cấp hay không?"),
    objective: b("Measure card activity separately from total sales and account for existing trends.", "Đo hoạt động thanh toán thẻ riêng với tổng doanh số và tính đến xu hướng có từ trước."),
    scope: b("Proposed store-week panel in Vietnam with dated terminal activation, card-transaction counts and total sales when available.", "Dự kiến dữ liệu cửa hàng theo tuần tại Việt Nam, có ngày kích hoạt máy, số giao dịch thẻ và tổng doanh số nếu có."),
    sources: [
      source(
        "Merchant contactless study and reference design",
        "https://doi.org/10.1016/j.jbankfin.2020.105938",
        "request",
        "Request aggregated store-week records from a retailer or card acquirer; the article does not provide Vietnamese logs.",
        "Xin số liệu gộp theo cửa hàng và tuần từ nhà bán lẻ hoặc đơn vị chấp nhận thẻ; bài báo không cung cấp nhật ký Việt Nam.",
      ),
    ],
    model: b("Compare changes at enabled stores with changes at similar stores not yet enabled; plot the pre-activation periods.", "So mức thay đổi ở cửa hàng đã bật tính năng với cửa hàng tương đồng chưa bật; vẽ kết quả các kỳ trước khi kích hoạt."),
    steps: [
      b("Confirm activation dates and limit the analysis to a stable set of terminals and stores.", "Xác minh ngày kích hoạt và giới hạn phân tích ở tập cửa hàng, thiết bị nhất quán."),
      b("Check whether promotions or store renovations coincided with activation.", "Kiểm tra có chương trình khuyến mãi hoặc sửa cửa hàng trùng thời điểm kích hoạt hay không."),
      b("Report counts and values separately; include total sales if the logs also cover cash.", "Báo riêng số lượt và giá trị; thêm tổng doanh số nếu nhật ký có cả tiền mặt."),
    ],
    output: proposal(b("A comparison by weeks since activation, or an annotated design if real logs are unavailable.", "Bản so sánh theo số tuần kể từ khi kích hoạt, hoặc đề cương có chú thích nếu không lấy được nhật ký thật.")),
    conclusion: b("Distinguish added card transactions from evidence that sales grew overall.", "Phân biệt tăng giao dịch thẻ với bằng chứng tổng doanh số tăng."),
    limit: b("Card-only records cannot distinguish payment substitution from additional purchases.", "Nếu chỉ có hồ sơ thanh toán thẻ, không thể tách việc đổi phương thức thanh toán khỏi phát sinh thêm giao dịch mua."),
    papers: [p.contactlessSales],
  },
  {
    slug: "digital-access-and-financial-resilience",
    subfield: b("Digital payments", "Thanh toán số"),
    title: b("How quickly do payment channels recover after a disruption?", "Các kênh thanh toán phục hồi nhanh thế nào sau gián đoạn?"),
    idea: b("Track volumes after a clearly dated disruption using reported transactions, not intentions.", "Theo dõi số giao dịch đã ghi nhận sau một gián đoạn có mốc rõ, không dùng ý định của người trả lời."),
    question: b("Which payment channel returns to its seasonal baseline first?", "Kênh thanh toán nào trở về mức thông thường theo mùa sớm nhất?"),
    objective: b("Separate the immediate fall in transactions from the duration of recovery.", "Tách mức giảm giao dịch ngay sau sự kiện khỏi thời gian cần để phục hồi."),
    scope: b("One documented Vietnam event with comparable monthly transaction totals before and after it. Verify stable channel definitions.", "Một sự kiện tại Việt Nam có ghi nhận rõ và có số giao dịch theo tháng so được trước và sau. Kiểm tra định nghĩa kênh có nhất quán không."),
    sources: [
      source(
        "ADB, Viet Nam’s Financial Markets",
        "https://www.adb.org/sites/default/files/publication/1032456/viet-nam-financial-markets-2023-outlook-2024.pdf#page=65",
        "public",
        "Use the published channel definitions to plan retrieval of monthly figures; the annual chart alone cannot estimate recovery.",
        "Dùng định nghĩa kênh trong báo cáo để lên kế hoạch lấy số liệu theo tháng; biểu đồ năm không đủ để đo tốc độ phục hồi.",
      ),
    ],
    model: b("Compare actual volumes with a pre-event seasonal forecast and show the gap over time.", "So số lượt thực tế với dự báo theo mùa ước lượng từ trước sự kiện rồi trình bày chênh lệch theo thời gian."),
    steps: [
      b("Use an independently documented event date; write down the recovery threshold before analyzing.", "Dùng ngày sự kiện được ghi nhận độc lập; chốt ngưỡng phục hồi trước khi phân tích."),
      b("Include the Lunar New Year timing where relevant and check other periods without a disruption.", "Xét thời điểm Tết Nguyên đán khi phù hợp và đối chiếu các kỳ không có gián đoạn."),
      b("Mark unavailable or reclassified observations instead of treating them as zero.", "Đánh dấu kỳ thiếu hoặc được phân loại lại, không gán bằng 0."),
    ],
    output: proposal(b("A channel-by-month chart showing the estimated baseline and recovery, if sufficient records are available.", "Biểu đồ theo kênh và tháng cho thấy mức cơ sở và quá trình phục hồi, nếu có đủ số liệu.")),
    conclusion: b("State how long the gap lasted and which results depend on the choice of baseline.", "Nêu chênh lệch kéo dài bao lâu và kết quả nào nhạy với cách chọn mức cơ sở."),
    limit: b("National counts cannot measure whether individual households maintained spending.", "Số lượt giao dịch cả nước không cho biết từng hộ có duy trì chi tiêu hay không."),
    papers: [p.paymentChannels],
  },
  {
    slug: "payroll-deposits-and-account-use",
    subfield: b("Digital payments", "Thanh toán số"),
    title: b("Does easier card payment change withdrawal behavior?", "Thanh toán thẻ thuận tiện hơn có làm thay đổi việc rút tiền mặt không?"),
    idea: b("Use dated contactless-card renewal and actual account transactions to track withdrawals and purchases.", "Dùng ngày đổi sang thẻ chạm và giao dịch thực tế để theo dõi tiền rút và các khoản mua hàng."),
    question: b("Do clients withdraw less cash after receiving a contactless card than similar clients whose cards renew later?", "Khách hàng rút ít tiền mặt hơn sau khi nhận thẻ chạm so với khách tương đồng được đổi thẻ muộn hơn hay không?"),
    objective: b("Separate a change in payment behavior from a change in the frequency of cash withdrawals.", "Tách thay đổi cách thanh toán khỏi thay đổi tần suất rút tiền mặt."),
    scope: b("Proposed Vietnam account-month panel. With permission, use anonymous customer keys, scheduled replacement dates and monthly account totals.", "Dự kiến dữ liệu tài khoản theo tháng tại Việt Nam. Khi được cấp phép, dùng mã khách hàng ẩn danh, lịch đổi thẻ và số liệu tổng hợp theo tháng."),
    sources: [
      source(
        "Account-level contactless-card study and reference design",
        "https://doi.org/10.1016/j.jmoneco.2022.06.001",
        "request",
        "Request an approved bank extract with withdrawals and card transactions. The benchmark does not provide Vietnam records.",
        "Xin ngân hàng cấp bản trích xuất về rút tiền và giao dịch thẻ. Bài tham khảo không có hồ sơ Việt Nam.",
      ),
    ],
    model: b("Compare cohorts around scheduled replacement using customers whose cards are not yet due as a comparison group.", "So các nhóm quanh thời điểm đổi thẻ theo lịch; dùng nhóm chưa đến kỳ đổi làm nhóm đối chiếu."),
    steps: [
      b("Exclude lost-card replacements or analyze them separately; verify whether the schedule was predetermined.", "Loại các trường hợp đổi do mất thẻ hoặc phân tích riêng; xác minh lịch đã được định trước hay chưa."),
      b("Show the withdrawal amount, withdrawal frequency and card purchase frequency separately.", "Trình bày riêng số tiền rút, tần suất rút và tần suất mua bằng thẻ."),
      b("Check pre-renewal trends for every cohort included in the comparison.", "Kiểm tra xu hướng trước khi đổi thẻ của từng nhóm dùng để so sánh."),
    ],
    output: proposal(b("A cohort-by-month chart or a clearly labeled simulated example if real data cannot be obtained.", "Biểu đồ theo nhóm và tháng, hoặc ví dụ mô phỏng có ghi rõ nếu không xin được dữ liệu thật.")),
    conclusion: b("Interpret card activity and cash withdrawals separately; do not assume they move in opposite directions.", "Giải thích riêng hoạt động dùng thẻ và rút tiền; không mặc định hai chỉ tiêu biến động ngược chiều."),
    limit: b("The bank observes only its own accounts; withdrawals and purchases elsewhere are outside the dataset.", "Ngân hàng chỉ quan sát tài khoản do mình quản lý; các lần rút hoặc mua ở nơi khác nằm ngoài dữ liệu."),
    papers: [p.cardCash],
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
