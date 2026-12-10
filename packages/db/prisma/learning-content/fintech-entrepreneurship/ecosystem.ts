import { fintechLesson, fintechPractice, source, sources, t } from "./model";

export const ecosystem = [
  fintechLesson({
    key: "follow-the-financial-activity",
    title: t(
      "Distinguish the app from the financial activity",
      "Phân biệt ứng dụng với hoạt động tài chính bên dưới",
    ),
    concept: t(
      "FinTech uses technology to change how a financial activity is delivered or operated. Classify a service by what it does, not by the name on its home screen. A reconciliation app compares records. A payment service moves or facilitates the movement of money. A credit product provides funds now in exchange for future repayment. One app can combine all three, but each activity uses different records and creates different obligations.",
      "FinTech dùng công nghệ để thay đổi cách cung cấp hoặc vận hành dịch vụ tài chính. Hãy phân loại theo việc dịch vụ thực sự làm, đừng dựa vào tên trên màn hình. Phần mềm đối soát so sánh các sổ ghi nhận. Dịch vụ thanh toán thực hiện hoặc hỗ trợ chuyển tiền. Sản phẩm tín dụng cấp tiền trước và yêu cầu hoàn trả sau. Một ứng dụng có thể có cả ba chức năng, nhưng mỗi chức năng dùng hồ sơ khác nhau và làm phát sinh nghĩa vụ khác nhau.",
    ),
    method: t(
      "For each feature, write down its input, the action it performs, what changes for the customer, and the organization responsible if it fails. If the feature changes no account balance or contract, do not describe it as moving funds or granting credit. Conversely, an interface that merely refers a customer to a lender is not necessarily the lender; inspect who signs the agreement and who bears nonpayment.",
      "Với từng tính năng, ghi đầu vào, thao tác hệ thống thực hiện, điều gì thay đổi đối với khách hàng và đơn vị nào chịu trách nhiệm nếu có sai sót. Nếu tính năng không thay đổi số dư hay hợp đồng, đừng mô tả nó là tính năng chuyển tiền hoặc cấp tín dụng. Ngược lại, nơi giới thiệu khách sang bên cho vay chưa chắc là bên cho vay. Hãy xem ai ký hợp đồng và ai chịu tổn thất nếu khách không trả.",
    ),
    worked: t(
      "A food merchant sees sales of 120,000 VND and a provider payout of 118,800 VND. Sổ Quầy marks a difference of 1,200 VND and asks the merchant to compare it with the provider statement. This is reconciliation: reading and comparing records did not initiate or complete a transfer. Calling the 1,200 VND a fee requires the statement or applicable fee schedule. The same gap could include a timing difference or adjustment.",
      "Một quầy ăn thấy doanh số 120.000 đồng và số tiền đơn vị thanh toán chuyển về là 118.800 đồng. Sổ Quầy đánh dấu khoản chênh 1.200 đồng để chủ quầy đối chiếu với bảng kê. Đây là đối soát: đọc và so sánh hồ sơ không làm phát sinh hay hoàn tất lệnh chuyển tiền. Chỉ gọi 1.200 đồng là phí khi có bảng kê hoặc biểu phí xác nhận. Chênh lệch cũng có thể do thời điểm ghi nhận hoặc một khoản điều chỉnh.",
    ),
    variation: t(
      "If the app adds a button to request an early payout, classify the new action separately. A request to release an already due balance and an advance against a future balance are not equivalent. Check the contract and the source of funds before labeling the feature.",
      "Nếu ứng dụng thêm nút nhận tiền sớm, hãy phân loại thao tác mới riêng. Yêu cầu chuyển khoản tiền đã đến hạn khác với nhận ứng trước dựa trên khoản sẽ được thanh toán sau. Xem hợp đồng và nguồn tiền trước khi gọi tên tính năng.",
    ),
    practice: [
      t(
        "Classify three features: importing a payout file, sending a payout to another bank account, and receiving 2 million VND today with a separate 2.1 million VND repayment due next month. For each, name a record that proves the activity took place.",
        "Phân loại ba tính năng: nhập tệp bảng kê, chuyển tiền thanh toán về một tài khoản ngân hàng khác, và nhận 2 triệu đồng hôm nay với nghĩa vụ trả riêng 2,1 triệu đồng vào tháng sau. Với mỗi tính năng, nêu một hồ sơ chứng minh hoạt động đã diễn ra.",
      ),
      t(
        "Importing is record processing; check the import log and record count. Sending money is payment; check a provider or bank confirmation that shows the amount and destination, not merely a click log. The last is credit; inspect the repayment agreement and separate evidence of actual disbursement.",
        "Nhập tệp là xử lý dữ liệu; xem nhật ký nhập và số dòng đã nhận. Chuyển tiền là thanh toán; xem xác nhận của đơn vị thanh toán hoặc ngân hàng có số tiền và tài khoản nhận, không chỉ xem nhật ký bấm nút. Tính năng cuối là tín dụng; xem thỏa thuận trả nợ và chứng từ cho thấy tiền đã được giải ngân.",
      ),
    ],
    check: [
      t(
        "A merchant receives a dashboard alert that 90,000 VND has not matched a bank entry. What does the alert alone establish?",
        "Chủ quầy nhận cảnh báo chưa ghép được khoản 90.000 đồng với giao dịch ngân hàng. Chỉ riêng cảnh báo cho biết điều gì?",
      ),
      t(
        "The app could not match the available records under its matching rule.",
        "Ứng dụng chưa ghép được các hồ sơ đang có theo quy tắc đối chiếu.",
      ),
      t(
        "The payment provider failed to settle funds.",
        "Đơn vị thanh toán đã không chuyển tiền.",
      ),
      t(
        "The merchant must repay a 90,000 VND advance.",
        "Chủ quầy phải hoàn trả khoản ứng trước 90.000 đồng.",
      ),
    ],
    explanation: t(
      "A failed match is evidence about records and matching rules. It is not evidence of a settlement failure or a debt without records from the organization responsible for that activity.",
      "Không ghép được chỉ phản ánh hồ sơ hiện có và quy tắc so khớp. Cần chứng từ từ đơn vị phụ trách mới có thể kết luận chuyển tiền thất bại hay phát sinh khoản nợ.",
    ),
    minutes: 13,
  }),
  fintechLesson({
    key: "approval-clearing-and-payout",
    title: t(
      "Separate payment approval from money received",
      "Phân biệt giao dịch được duyệt với tiền đã nhận",
    ),
    concept: t(
      "An approval is a recorded decision to accept an attempt under the provider's rules; it does not necessarily mean the merchant has received funds. Clearing exchanges and checks transaction details and can calculate obligations between organizations. Settlement discharges those obligations. A merchant payout is the provider's transfer to the merchant and can follow a different schedule from settlement between participants.",
      "Giao dịch được duyệt nghĩa là đơn vị xử lý đã chấp nhận yêu cầu thanh toán theo quy tắc của họ; chưa chắc chủ quầy đã nhận tiền. Bù trừ là bước trao đổi, kiểm tra thông tin giao dịch và có thể tính số tiền các bên phải trả cho nhau. Quyết toán là bước thực hiện nghĩa vụ đã xác định. Tiền chuyển về cho chủ quầy có thể theo lịch khác với lịch quyết toán giữa các đơn vị tham gia hệ thống.",
    ),
    method: t(
      "The teaching file records merchant-facing events, not clearing or inter-provider settlement. Group rows by payment ID. Use an actual payout row to count amounts received and keep pending and reversed approvals in separate categories. A blank payout amount is unknown or not yet posted under the file's rules; do not turn it into a recorded zero or deduct an assumed fee.",
      "Tệp thực hành ghi sự kiện mà chủ quầy quan sát được, không ghi bước bù trừ hay quyết toán giữa các đơn vị. Gom các dòng theo mã thanh toán. Chỉ cộng các dòng có sự kiện đã chuyển tiền cho quầy. Tách riêng khoản đang chờ và khoản đã bị đảo. Ô số tiền để trống nghĩa là chưa có số hoặc chưa ghi nhận theo quy ước của tệp; không đổi thành số 0 và không tự trừ phí.",
    ),
    worked: t(
      "P01 was approved for 120,000 VND and has a merchant payout of 118,800 VND the next day. P02 was approved for 80,000 VND but is still pending on that date; no payout is recorded. Adding both approvals gives 200,000 VND of approved value, not the 118,800 VND actually paid to the merchant on these two IDs.",
      "P01 được duyệt 120.000 đồng và hôm sau có dòng chuyển cho chủ quầy 118.800 đồng. P02 được duyệt 80.000 đồng nhưng sang hôm sau vẫn đang chờ, chưa có dòng ghi tiền chuyển. Cộng hai giao dịch đã duyệt được 200.000 đồng, khác số tiền thực chuyển 118.800 đồng của hai mã này.",
    ),
    variation: t(
      "A reversal before payout does not mean the merchant received and then returned cash. In a separate flow with a refund after payout, preserve both records; dropping the original transfer would understate gross cash activity.",
      "Giao dịch bị đảo trước khi chuyển tiền không có nghĩa chủ quầy đã nhận rồi hoàn tiền. Nếu là một luồng khác, có hoàn tiền sau khi đã nhận, hãy giữ cả hai chứng từ. Xóa khoản chuyển ban đầu sẽ làm mất một dòng tiền thực đã phát sinh.",
    ),
    practice: [
      t(
        `Open the [payment event CSV](${fintechPractice}/merchant-payout-events.csv) in a spreadsheet. Filter by event type: total all approved values, then total the merchant payouts on 3 February. Identify the IDs that are pending, reversed, and declined. Report both totals in VND and the three IDs with their states.`,
        `Mở [tệp CSV sự kiện thanh toán](${fintechPractice}/merchant-payout-events.csv) trong bảng tính. Lọc theo loại sự kiện: cộng số tiền các giao dịch đã duyệt, rồi cộng số tiền chuyển về quầy ngày 3/2. Tìm các mã đang chờ, đã đảo và bị từ chối. Ghi hai tổng bằng đồng và ba mã kèm trạng thái.`,
      ),
      t(
        "The approved total is 120,000 + 80,000 + 50,000 + 200,000 = 450,000 VND. Payouts are 118,800 + 198,000 = 316,800 VND. P02 is pending, P03 reversed before payout, and P05 declined. Do not label the 133,200 VND gap as fees: it includes pending and reversed amounts.",
        "Tổng đã duyệt là 120.000 + 80.000 + 50.000 + 200.000 = 450.000 đồng. Tổng chuyển về quầy là 118.800 + 198.000 = 316.800 đồng. P02 đang chờ, P03 đã đảo trước khi chuyển tiền, P05 bị từ chối. Không gọi toàn bộ chênh lệch 133.200 đồng là phí vì còn có khoản đang chờ và khoản đã đảo.",
      ),
    ],
    reading: source(
      sources.payments,
      "BIS CPMI glossary: clearing and settlement",
      t(
        "Compare the clearing and settlement definitions. Which of those events does the learner CSV not record?",
        "So sánh định nghĩa bù trừ và quyết toán. Tệp thực hành không ghi các bước nào?",
      ),
    ),
    check: [
      t(
        "One payment is approved at 09:00 and the provider shows it as pending at closing. Which entry belongs in the merchant's cash received total for the day?",
        "Một giao dịch được duyệt lúc 9 giờ nhưng đến cuối ngày vẫn đang chờ chuyển tiền. Ghi khoản nào vào tổng tiền thực nhận của quầy trong ngày?",
      ),
      t(
        "No received amount until a payout record or bank entry confirms it.",
        "Chưa ghi tiền thực nhận cho đến khi có dòng chuyển tiền hoặc giao dịch ngân hàng xác nhận.",
      ),
      t(
        "The approved value, since approval completes the transfer.",
        "Giá trị đã duyệt vì bước duyệt đã hoàn tất chuyển tiền.",
      ),
      t(
        "The approved value minus an estimated fee.",
        "Giá trị đã duyệt trừ phí ước tính.",
      ),
    ],
    explanation: t(
      "The totals answer different questions: approvals track accepted attempts; the cash received total requires evidence of the merchant payout.",
      "Hai tổng trả lời hai câu hỏi khác nhau: số đã duyệt phản ánh giao dịch được chấp nhận; số thực nhận phải có bằng chứng tiền đã chuyển về quầy.",
    ),
    minutes: 18,
    workshop: true,
  }),
];
