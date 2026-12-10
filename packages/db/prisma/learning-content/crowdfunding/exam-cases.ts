import {
  both,
  one,
  type Choice,
} from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

export const examInputs = [
  { district: "M01", goal: 40, fixed: 12, swing: 5, n: 20 },
  { district: "M02", goal: 50, fixed: 14, swing: 6, n: 24 },
  { district: "M03", goal: 60, fixed: 16, swing: 7, n: 30 },
  { district: "M04", goal: 64, fixed: 17, swing: 6, n: 28 },
  { district: "M05", goal: 70, fixed: 18, swing: 8, n: 32 },
  { district: "F01", goal: 80, fixed: 19, swing: 8, n: 32 },
  { district: "F02", goal: 100, fixed: 21, swing: 9, n: 36 },
  { district: "F03", goal: 120, fixed: 24, swing: 10, n: 40 },
  { district: "F04", goal: 130, fixed: 25, swing: 11, n: 48 },
  { district: "F05", goal: 150, fixed: 29, swing: 12, n: 54 },
] as const;

export type ExamInput = (typeof examInputs)[number];
export type ExamBuilder = (row: ExamInput) => Choice;
export type ExamPair = readonly [string, string, string, string];
type Builders = readonly [ExamBuilder, ExamBuilder];

const cash = (value: number) =>
  t(value + " million VND.", value + " triệu đồng.");
const count = (value: number) => t(value + " orders.", value + " đơn.");
const percent = (value: number) => t(value + "%.", value + "%.");
const prompt = ({ district }: ExamInput, en: string, vi: string) =>
  t(district + ": " + en, district + ": " + vi);

const openingEasy: Builders = [
  (r) =>
    one(
      prompt(
        r,
        "An all-or-nothing reward campaign needs " +
          r.goal +
          " million in settled contributions. At close, pledges exceed the target but only " +
          (r.goal - r.swing) +
          " million has settled. What follows under these written terms?",
        "Một chiến dịch có phần thưởng chỉ giữ tiền nếu thực thu đủ " +
          r.goal +
          " triệu. Khi đóng, cam kết vượt mục tiêu nhưng mới thanh toán xong " +
          (r.goal - r.swing) +
          " triệu. Xử lý thế nào theo điều khoản đã ghi?",
      ),
      t(
        "The funding condition was not met; apply the failed-campaign terms.",
        "Chưa đạt điều kiện gọi vốn; áp dụng điều khoản khi chiến dịch không đạt.",
      ),
      t(
        "Pay the organizer because pledges alone exceed the target.",
        "Chuyển tiền vì riêng số cam kết đã vượt mục tiêu.",
      ),
      t(
        "Report net proceeds equal to the goal.",
        "Ghi thực nhận bằng mức mục tiêu.",
      ),
      t(
        "Record every contributor as a shareholder.",
        "Ghi mọi người góp là cổ đông.",
      ),
    ),
  (r) =>
    one(
      prompt(
        r,
        "A reward campaign collected " +
          r.goal +
          " million. Before sending the organizer money, the provider returned " +
          r.swing +
          " million in refunds and withheld a " +
          r.fixed +
          " million fee. No other adjustments. What did the organizer receive?",
        "Chiến dịch có phần thưởng thực thu " +
          r.goal +
          " triệu. Trước khi chuyển cho bên tổ chức, đơn vị thanh toán đã hoàn " +
          r.swing +
          " triệu và trừ " +
          r.fixed +
          " triệu phí. Không có khoản khác. Bên tổ chức thực nhận bao nhiêu?",
      ),
      cash(r.goal - r.swing - r.fixed),
      cash(r.goal - r.fixed),
      cash(r.goal - r.swing),
      cash(r.goal),
    ),
];

const openingHard: Builders = [
  (r) =>
    both(
      prompt(
        r,
        "A flexible campaign receives " +
          r.goal +
          " million after fees. Production due now costs " +
          (r.goal - r.swing) +
          " million, and later shipping costs " +
          r.fixed +
          " million. No other cash is expected. Which two statements are supported?",
        "Chiến dịch giữ số đã góp dù không đủ mục tiêu, thực nhận " +
          r.goal +
          " triệu sau phí. Sản xuất phải trả ngay " +
          (r.goal - r.swing) +
          " triệu, vận chuyển về sau tốn " +
          r.fixed +
          " triệu. Không dự kiến có thêm tiền. Hai nhận định nào có căn cứ?",
      ),
      t(
        "Cash covers production due now.",
        "Đủ tiền trả chi phí sản xuất đến hạn ngay.",
      ),
      t(
        "Including shipping, the cash shortfall is " +
          (r.fixed - r.swing) +
          " million.",
        "Tính cả vận chuyển, còn thiếu " + (r.fixed - r.swing) + " triệu.",
      ),
      t(
        "All delivery costs are covered if Foundry permits flexible funding.",
        "Nếu Foundry cho giữ tiền thì đủ chi phí giao hàng.",
      ),
      t(
        "Treat the fee as extra cash available.",
        "Tính phí đã trừ là tiền còn có thể dùng.",
      ),
    ),
  (r) =>
    both(
      prompt(
        r,
        "A workshop collected " +
          r.goal +
          " million. It paid " +
          r.fixed +
          " million in refunds before fees. The platform charges 10% of the amount remaining after refunds. Supplier payment of " +
          (r.goal - r.fixed) +
          " million is due immediately. Select two supported statements.",
        "Xưởng thu " +
          r.goal +
          " triệu và hoàn " +
          r.fixed +
          " triệu trước khi tính phí. Nền tảng thu 10% trên số còn lại sau hoàn. Phải trả ngay " +
          (r.goal - r.fixed) +
          " triệu cho nhà cung cấp. Chọn hai nhận định đúng.",
      ),
      t(
        "Available campaign cash is 90% of collected cash minus refunds, with the refunds deducted before multiplying.",
        "Tiền chiến dịch còn dùng được bằng 90% của số tiền sau khi trừ hoàn.",
      ),
      t(
        "The shortfall equals the fee on the post-refund base.",
        "Khoản thiếu bằng số phí tính trên phần còn lại sau hoàn.",
      ),
      t(
        "The supplier can be paid from the entire pre-refund collection.",
        "Có thể dùng toàn bộ tiền trước hoàn để trả nhà cung cấp.",
      ),
      t(
        "Cash refunded to backers is still owed to the organizer.",
        "Tiền đã hoàn cho người góp vẫn thuộc bên tổ chức.",
      ),
    ),
];

const platformEasy: Builders = [
  (r) =>
    one(
      prompt(
        r,
        "There are " +
          r.n * 2 +
          " qualified searches, " +
          r.n +
          " matched orders and " +
          r.n / 2 +
          " settled orders. What is the denominator for settlement among matched orders?",
        "Có " +
          r.n * 2 +
          " lượt tìm đủ điều kiện, " +
          r.n +
          " đơn đã ghép và " +
          r.n / 2 +
          " đơn thực thu. Tỷ lệ thực thu trong số đơn đã ghép dùng mẫu số nào?",
      ),
      count(r.n),
      count(r.n / 2),
      count(r.n * 2),
      count(0),
    ),
  (r) =>
    one(
      prompt(
        r,
        "A kit lists for " +
          r.goal +
          " thousand VND. A fixed service fee of " +
          r.fixed +
          " thousand is split; the buyer pays " +
          r.swing +
          " thousand of it. What amount per settled order is platform revenue before its costs?",
        "Bộ hàng niêm yết " +
          r.goal +
          " nghìn đồng. Tổng phí dịch vụ " +
          r.fixed +
          " nghìn được chia giữa hai bên; người mua chịu " +
          r.swing +
          " nghìn. Mỗi đơn thực thu mang về bao nhiêu doanh thu cho nền tảng trước chi phí của nền tảng?",
      ),
      t(r.fixed + " thousand VND.", r.fixed + " nghìn đồng."),
      t(r.swing + " thousand VND.", r.swing + " nghìn đồng."),
      t(
        r.fixed - r.swing + " thousand VND.",
        r.fixed - r.swing + " nghìn đồng.",
      ),
      t(r.goal + " thousand VND.", r.goal + " nghìn đồng."),
    ),
];

const platformHard: Builders = [
  (r) =>
    both(
      prompt(
        r,
        "A fixed-fee marketplace transfers " +
          r.swing +
          " thousand VND of the same fee from the backer to the organizer, keeping the listed price unchanged. It does not yet know how many orders will settle. What follows per settled order?",
        "Nền tảng giữ nguyên tổng phí và giá niêm yết, chuyển " +
          r.swing +
          " nghìn tiền phí từ người góp sang bên tổ chức. Chưa biết số đơn sẽ thực thu. Trên mỗi đơn thực thu, có thể nói gì?",
      ),
      t(
        "The final charge paid by the backer falls.",
        "Số tiền cuối cùng người góp trả giảm.",
      ),
      t(
        "The organizer receives less after fees.",
        "Bên tổ chức thực nhận ít hơn sau phí.",
      ),
      t(
        "The platform now earns " +
          r.swing +
          " thousand more per settled order.",
        "Nền tảng nay thu thêm " + r.swing + " nghìn trên mỗi đơn thực thu.",
      ),
      t(
        "The number of paid-out orders necessarily increases.",
        "Số đơn đã chuyển tiền chắc chắn tăng.",
      ),
    ),
  (r) =>
    both(
      prompt(
        r,
        "A redesigned checkout leaves matches fixed at " +
          r.n +
          " in successive comparable reports. Settlements rise from " +
          r.n / 2 +
          " to " +
          (r.n - r.swing) +
          "; completed payouts stay at " +
          r.n / 2 +
          ". Both reports close after equal follow-up. Which two metrics move in opposite directions?",
        "Giao diện thanh toán mới không đổi số đơn đã ghép: cả hai báo cáo đều có " +
          r.n +
          " đơn. Số thực thu tăng từ " +
          r.n / 2 +
          " lên " +
          (r.n - r.swing) +
          "; số chuyển xong giữ nguyên " +
          r.n / 2 +
          ". Hai báo cáo có cùng thời gian theo dõi. Hai chỉ tiêu nào đổi theo hướng trái ngược?",
      ),
      t(
        "Settlement among matched orders rises.",
        "Tỷ lệ thực thu trong nhóm đã ghép tăng.",
      ),
      t(
        "Completed payouts among settled orders fall.",
        "Tỷ lệ chuyển xong trong nhóm đã thực thu giảm.",
      ),
      t("The volume of completed payouts rises.", "Số khoản chuyển xong tăng."),
      t(
        "Settlement among matched orders falls.",
        "Tỷ lệ thực thu trong nhóm đã ghép giảm.",
      ),
    ),
];

const lendingEasy: Builders = [
  (r) =>
    one(
      prompt(
        r,
        "The loan contract's face value is " +
          r.goal +
          " million and the lender withholds an origination fee of " +
          r.swing +
          " million. Which amount is the borrower able to spend immediately?",
        "Hợp đồng ghi gốc " +
          r.goal +
          " triệu và bên cho vay giữ " +
          r.swing +
          " triệu phí lúc giải ngân. Bên vay dùng được ngay bao nhiêu?",
      ),
      cash(r.goal - r.swing),
      cash(r.goal),
      cash(r.goal + r.swing),
      cash(r.swing),
    ),
  (r) =>
    one(
      prompt(
        r,
        "A sponsor holds all of a " +
          r.goal +
          " million loan. The platform only services it, with no guarantee. Who bears an unrecovered principal loss of " +
          r.fixed +
          " million under this contract?",
        "Bên cấp vốn giữ toàn bộ khoản vay " +
          r.goal +
          " triệu. Nền tảng chỉ quản lý thu nợ, không bảo lãnh. Theo hợp đồng, ai chịu " +
          r.fixed +
          " triệu tiền gốc không thu hồi được?",
      ),
      t(
        "The sponsor that holds the claim.",
        "Bên cấp vốn đang nắm quyền đòi nợ.",
      ),
      t("The platform that sends statements.", "Nền tảng gửi sao kê."),
      t(
        "Platform users who did not finance the loan.",
        "Người dùng nền tảng không tài trợ khoản vay.",
      ),
      t(
        "The payment provider merely because it clears funds.",
        "Đơn vị thanh toán chỉ vì xử lý tiền.",
      ),
    ),
];

const lendingHard: Builders = [
  (r) =>
    both(
      prompt(
        r,
        "A lender invests " +
          r.goal +
          " million. The loan pays either " +
          (r.goal + r.fixed) +
          " net if performing or " +
          (r.goal - r.swing) +
          " net on default, both at year-end. Assume a 20% probability of default and no other cash flows. Which two statements hold?",
        "Bên cho vay bỏ " +
          r.goal +
          " triệu. Cuối năm thu ròng " +
          (r.goal + r.fixed) +
          " nếu trả đủ hoặc " +
          (r.goal - r.swing) +
          " nếu vỡ nợ. Giả sử xác suất vỡ nợ 20%, không có dòng tiền khác. Hai nhận định nào đúng?",
      ),
      t(
        "Use weights 0.8 and 0.2 on the performing and default receipts, respectively.",
        "Lần lượt dùng trọng số 0,8 và 0,2 cho tiền thu trong hai trường hợp trả đủ và vỡ nợ.",
      ),
      t(
        "If only the default receipt is realized, principal loss is " +
          r.swing +
          " million.",
        "Nếu thực tế chỉ thu theo kịch bản vỡ nợ thì mất " +
          r.swing +
          " triệu vốn gốc.",
      ),
      t(
        "The performing receipt is certain because the contract names it.",
        "Chắc chắn thu đủ vì hợp đồng ghi số đó.",
      ),
      t(
        "Use the default receipt alone as the expected receipt.",
        "Dùng riêng mức thu khi vỡ nợ làm số thu kỳ vọng.",
      ),
    ),
  (r) =>
    both(
      prompt(
        r,
        "One party keeps " +
          r.n +
          " shares while total shares double after a new equity issue. The company also considers a loan with scheduled repayment. No share changes hands for cash in this investor's account. Which two statements are supported?",
        "Một bên giữ nguyên " +
          r.n +
          " cổ phần, còn tổng số cổ phần tăng gấp đôi sau phát hành mới. Công ty cũng cân nhắc khoản vay có lịch trả. Nhà đầu tư này không bán cổ phần nhận tiền. Hai nhận định nào có căn cứ?",
      ),
      t(
        "The existing shareholder's ownership percentage is halved.",
        "Tỷ lệ sở hữu của cổ đông cũ giảm một nửa.",
      ),
      t(
        "The loan has a scheduled claim, distinct from ownership.",
        "Khoản vay có quyền nhận tiền theo lịch, khác với quyền sở hữu.",
      ),
      t(
        "The shareholder necessarily lost exactly half of their invested cash.",
        "Cổ đông chắc chắn mất đúng nửa số tiền đã đầu tư.",
      ),
      t(
        "Issuing equity guarantees repayment to all shareholders.",
        "Phát hành cổ phần bảo đảm hoàn vốn cho mọi cổ đông.",
      ),
    ),
];

const governanceEasy: Builders = [
  (r) =>
    one(
      prompt(
        r,
        "Provider cash is " +
          r.goal +
          " million. The ledger already removed " +
          r.swing +
          " million for a documented transfer still pending at the provider. Which provider amount can be compared to the ledger now?",
        "Bên thanh toán báo " +
          r.goal +
          " triệu. Sổ đã trừ khoản chuyển có chứng từ " +
          r.swing +
          " triệu mà bên thanh toán còn đang xử lý. Lấy số nào để so với sổ?",
      ),
      cash(r.goal - r.swing),
      cash(r.goal),
      cash(r.goal + r.swing),
      cash(r.swing),
    ),
  (r) =>
    one(
      prompt(
        r,
        "An organizer asks about a refund of " +
          r.swing +
          " million that has been approved, but there is no completed provider transaction. Which status can you report?",
        "Bên tổ chức hỏi khoản hoàn " +
          r.swing +
          " triệu đã duyệt nhưng chưa có giao dịch hoàn tất ở bên thanh toán. Có thể báo trạng thái nào?",
      ),
      t(
        "Approved; completion not yet verified.",
        "Đã duyệt; chưa xác nhận hoàn tất.",
      ),
      t("Paid based on approval alone.", "Đã hoàn vì có phê duyệt."),
      t(
        "Rejected because the cash has not arrived.",
        "Đã từ chối vì tiền chưa về.",
      ),
      t(
        "Paid on the date the campaign page was updated.",
        "Đã hoàn vào ngày cập nhật trang chiến dịch.",
      ),
    ),
];

const governanceHard: Builders = [
  (r) =>
    both(
      prompt(
        r,
        "Provider cash for a campaign is " +
          r.goal +
          " million; documented pending outgoing is " +
          r.swing +
          " million, already posted in the ledger. Recorded cash is " +
          (r.goal - r.swing) +
          " million, and the request is smaller. The receiving account changed and the approver owns shares in the recipient. Select two necessary actions.",
        "Tiền của chiến dịch ở bên thanh toán là " +
          r.goal +
          " triệu; sổ đã trừ khoản chuyển chờ " +
          r.swing +
          " triệu có chứng từ. Sổ còn " +
          (r.goal - r.swing) +
          " triệu, đề nghị thấp hơn số này. Tài khoản nhận vừa đổi và người duyệt có cổ phần bên nhận. Chọn hai việc cần làm.",
      ),
      t(
        "Hold and independently verify the changed destination.",
        "Tạm giữ và xác minh độc lập tài khoản nhận đã đổi.",
      ),
      t(
        "Record the conflict and assign a different authorized approver.",
        "Ghi xung đột lợi ích và giao cho người khác có thẩm quyền duyệt.",
      ),
      t("Release because amounts reconcile.", "Cho chuyển vì số tiền đã khớp."),
      t(
        "Treat the changed account alone as proof of fraud.",
        "Coi riêng việc đổi tài khoản là bằng chứng gian lận.",
      ),
    ),
  (r) =>
    both(
      prompt(
        r,
        "A campaign paid " +
          r.swing +
          " million labeled as a service fee on the statement. A later help page renamed that line 'withholding'; both an investor and the organizer may be subject to different jurisdictions. What can the review say?",
        "Sao kê một chiến dịch ghi " +
          r.swing +
          " triệu phí dịch vụ. Trang trợ giúp về sau gọi dòng đó là 'khấu trừ'; nhà đầu tư và bên tổ chức có thể thuộc hai khu vực pháp lý khác nhau. Hồ sơ rà soát có thể ghi gì?",
      ),
      t(
        "Record the old statement's fee and the timing of the new policy separately.",
        "Ghi riêng khoản phí theo sao kê cũ và ngày thay đổi quy chế.",
      ),
      t(
        "Check the official provisions in force for each relevant party before concluding about tax.",
        "Kiểm tra văn bản chính thức có hiệu lực với từng bên liên quan trước khi kết luận về thuế.",
      ),
      t(
        "The latest help page proves the older deduction was tax already remitted.",
        "Trang trợ giúp mới chứng minh khoản trừ cũ đã nộp thành thuế.",
      ),
      t(
        "Any deduction with no separate tax line establishes that no law applies.",
        "Nếu không có dòng thuế riêng thì chắc chắn không có quy định pháp luật áp dụng.",
      ),
    ),
];

const outcomesEasy: Builders = [
  (r) =>
    one(
      prompt(
        r,
        r.n +
          " due loans include " +
          r.n / 2 +
          " verified on time and " +
          r.swing +
          " with an unknown result. The rest are verified late. What is the minimum rate of on-time payment among all due loans?",
        "Trong " +
          r.n +
          " khoản đến hạn, " +
          r.n / 2 +
          " khoản xác minh đúng hạn, " +
          r.swing +
          " chưa rõ, còn lại xác minh trễ. Tỷ lệ trả đúng hạn thấp nhất trên toàn bộ khoản đến hạn là bao nhiêu?",
      ),
      percent(50),
      percent(0),
      percent(100),
      percent(25),
    ),
  (r) =>
    one(
      prompt(
        r,
        "A decision score is frozen at day " +
          r.fixed +
          ". Which variable could be used then if its stated record exists?",
        "Điểm xét hồ sơ được chốt ở ngày " +
          r.fixed +
          ". Nếu hồ sơ tương ứng có sẵn, dùng được biến nào tại ngày đó?",
      ),
      t(
        "Verified repayments recorded by the preceding day.",
        "Các khoản đã xác minh trả nợ trước ngày chốt.",
      ),
      t("Payments received the following month.", "Khoản nhận vào tháng sau."),
      t("Appeals opened after the decision.", "Khiếu nại mở sau quyết định."),
      t(
        "The future late-payment label used for evaluation.",
        "Nhãn trả trễ về sau dùng để đánh giá.",
      ),
    ),
];

const outcomesHard: Builders = [
  (r) =>
    both(
      prompt(
        r,
        "A region's funded share rises by " +
          r.fixed +
          " percentage points; a comparison rises by " +
          r.swing +
          " points. A storm affects only the comparison during rollout. Which two statements are supported?",
        "Tỷ lệ đạt mục tiêu của một khu tăng " +
          r.fixed +
          " điểm phần trăm; khu đối chiếu tăng " +
          r.swing +
          " điểm. Giông bão chỉ ảnh hưởng khu đối chiếu lúc triển khai. Hai nhận định nào có căn cứ?",
      ),
      t(
        "The descriptive difference in changes is " +
          (r.fixed - r.swing) +
          " percentage points.",
        "Phép trừ hai mức thay đổi cho " +
          (r.fixed - r.swing) +
          " điểm phần trăm.",
      ),
      t(
        "The comparison shock weakens the causal interpretation.",
        "Cú sốc ở khu đối chiếu làm cách diễn giải nhân quả kém đáng tin.",
      ),
      t(
        "The storm proves the policy worked.",
        "Giông bão chứng minh chính sách có tác dụng.",
      ),
      t(
        "Identical average effects must hold for every campaign.",
        "Tác động của mỗi chiến dịch chắc chắn bằng mức trung bình.",
      ),
    ),
  (r) =>
    both(
      prompt(
        r,
        "In a later cohort, " +
          r.swing +
          " loans reach a frozen cutoff but capacity is four. Two of the four selected loans are verified late; there are five verified late and one unverified outcome outside the selection. Which two statements follow?",
        "Trong nhóm kiểm tra về sau, " +
          r.swing +
          " khoản đạt ngưỡng chốt trước nhưng chỉ xử lý được bốn. Hai trong bốn khoản được chọn xác minh trễ; tổng có năm khoản xác minh trễ và một khoản ngoài nhóm chọn chưa rõ. Hai nhận định nào đúng?",
      ),
      t(
        "Precision among selected is 2 / 4.",
        "Trong nhóm chọn, tỷ lệ thực sự trễ là 2 / 4.",
      ),
      t(
        "Full-cohort recall is between 2 / 6 and 2 / 5.",
        "Tỷ lệ phát hiện trên cả nhóm nằm từ 2 / 6 đến 2 / 5.",
      ),
      t(
        "The unverified loan must be on time because the score did not select it.",
        "Khoản chưa rõ chắc chắn đúng hạn vì không được chọn.",
      ),
      t(
        "The counts prove that contacting borrowers prevents default.",
        "Số đếm chứng minh liên hệ người vay ngăn được vỡ nợ.",
      ),
    ),
];

export const examBuilders = [
  { easy: openingEasy, hard: openingHard },
  { easy: platformEasy, hard: platformHard },
  { easy: lendingEasy, hard: lendingHard },
  { easy: governanceEasy, hard: governanceHard },
  { easy: outcomesEasy, hard: outcomesHard },
] as const;
