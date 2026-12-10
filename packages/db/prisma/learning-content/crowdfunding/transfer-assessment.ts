import {
  analyticsPool,
  one,
} from "../large-scale-data-analytics/review-builder";
import type { ExamPair } from "./exam-cases";
import { t } from "./model";
import { fundingTransfer } from "./transfer-funding";
import { platformTransfer } from "./transfer-platform";
import { lendingTransfer } from "./transfer-lending";
import { governanceTransfer } from "./transfer-governance";
import { evidenceTransfer } from "./transfer-evidence";

// Independent timed cases; the lesson checks use other data.
const timed = [
  [
    one(
      t(
        "An approved release moves 2 of 9 million VND from a library fund to unrestricted cash. A 10 million rent bill has 7 million in free cash first. What is unfunded?",
        "Có phê duyệt chuyển 2 trong 9 triệu từ quỹ thư viện sang tiền dùng tự do. Tiền thuê là 10 triệu; ban đầu có 7 triệu dùng tự do. Còn thiếu bao nhiêu?",
      ),
      t("1 million VND.", "1 triệu đồng."),
      t("Nothing.", "Không thiếu."),
      t("3 million VND.", "3 triệu đồng."),
      t("7 million VND.", "7 triệu đồng."),
    ),
    one(
      t(
        "The fixed order costs 54 million VND. The cancelable order costs 62 if continued or 12 if stopped. At a 20% chance of stopping, what is its expected cost?",
        "Đơn cố định tốn 54 triệu. Đơn hủy được tốn 62 triệu nếu tiếp tục, 12 triệu nếu dừng. Xác suất dừng 20%. Chi phí kỳ vọng của đơn hủy được là bao nhiêu?",
      ),
      t("52 million VND.", "52 triệu đồng."),
      t("50 million VND.", "50 triệu đồng."),
      t("54 million VND.", "54 triệu đồng."),
      t("62 million VND.", "62 triệu đồng."),
    ),
    one(
      t(
        "With 250 invitations, 75 people reserve and 30 pay. Which comparison with an earlier 10% payment-per-invitation pilot is valid?",
        "Trong 250 người được mời, 75 giữ chỗ và 30 trả tiền. So sánh nào đúng với lần thử trước có 10% thanh toán trên số người được mời?",
      ),
      t(
        "The rate is 12%, two percentage points higher.",
        "Tỷ lệ là 12%, cao hơn 2 điểm phần trăm.",
      ),
      t(
        "The rate is 40%, thirty points higher.",
        "Tỷ lệ là 40%, cao hơn 30 điểm.",
      ),
      t(
        "The new rate equals the reservation rate of 30%.",
        "Tỷ lệ mới bằng tỷ lệ giữ chỗ 30%.",
      ),
      t("No denominator was reported.", "Không có mẫu số."),
    ),
  ],
  [
    one(
      t(
        "An intermediary buys a 44 million VND claim for 40 without recourse and collects 34. What cash loss does it report before processing costs?",
        "Bên trung gian mua đứt khoản phải thu mệnh giá 44 triệu với giá 40 triệu, sau đó thu 34 triệu. Chưa tính phí xử lý, bên này lỗ bao nhiêu tiền?",
      ),
      t("6 million VND.", "6 triệu đồng."),
      t("10 million VND.", "10 triệu đồng."),
      t("4 million VND.", "4 triệu đồng."),
      t("No loss.", "Không lỗ."),
    ),
    one(
      t(
        "Nine units remain at a price tie: earlier demand 8, later demand 10. What does exact proportional allocation give earlier/later?",
        "Còn 9 đơn vị ở cùng giá. Người đến trước đặt 8, người đến sau đặt 10. Chia theo đúng tỷ lệ thì mỗi người lần lượt nhận bao nhiêu?",
      ),
      t("4 / 5.", "4 / 5."),
      t("8 / 1.", "8 / 1."),
      t("5 / 4.", "5 / 4."),
      t("9 / 0.", "9 / 0."),
    ),
    one(
      t(
        "A classroom contract pays 50 points if a milestone is verified. The bid is 18 and ask is 32, with no trades today. Which report is accurate?",
        "Hợp đồng mô phỏng trả 50 điểm nếu mốc được xác minh. Giá mua 18, giá bán 32, hôm nay chưa khớp. Báo cáo nào đúng?",
      ),
      t(
        "The midpoint is 25; there is no observed transaction at that price.",
        "Điểm giữa là 25; chưa quan sát thấy giao dịch ở giá đó.",
      ),
      t("The market traded at 25.", "Thị trường đã khớp ở 25."),
      t(
        "An immediate buyer can assume a fill at 18.",
        "Người muốn mua ngay có thể mặc định khớp ở 18.",
      ),
      t(
        "The contract is a donation to achieve the milestone.",
        "Hợp đồng là khoản quyên góp để đạt mốc.",
      ),
    ),
  ],
  [
    one(
      t(
        "A three-month loan deducts 4 million VND from its face value of 84 and requires repayment of 88. Which fraction is the three-month cost?",
        "Vay ba tháng ghi 84 triệu, trừ trước 4 triệu và khi đáo hạn trả 88 triệu. Phân số nào là tỷ lệ chi phí ba tháng?",
      ),
      t("8/80.", "8/80."),
      t("4/84.", "4/84."),
      t("8/84.", "8/84."),
      t("4/88.", "4/88."),
    ),
    one(
      t(
        "Two loans each lose 30 million VND under one shared 12% shock and never otherwise. What is the chance combined loss exceeds 45 million?",
        "Hai khoản vay, mỗi khoản lỗ 30 triệu nếu có cùng một cú sốc xác suất 12%; ngoài cú sốc không lỗ. Xác suất tổng lỗ trên 45 triệu là bao nhiêu?",
      ),
      t("12%.", "12%."),
      t("1.44%.", "1,44%."),
      t("24%.", "24%."),
      t("0%.", "0%."),
    ),
    one(
      t(
        "After an offer change, fewer low-risk applicants accept, with no evidence of changed effort among current borrowers. Which check addresses the most direct concern?",
        "Sau khi đổi đề nghị vay, ít người rủi ro thấp nhận hơn; chưa có bằng chứng người đang vay đổi hành vi. Nên kiểm tra gì trước?",
      ),
      t(
        "Compare the applicant mix and acceptance by measured risk group.",
        "So thành phần hồ sơ và tỷ lệ nhận đề nghị theo nhóm rủi ro.",
      ),
      t(
        "Measure only collection calls after disbursement.",
        "Chỉ đếm cuộc gọi thu nợ sau giải ngân.",
      ),
      t(
        "Treat the new default rate as a contract guarantee.",
        "Coi tỷ lệ vỡ nợ mới là mức bảo đảm trong hợp đồng.",
      ),
      t(
        "Count loans but ignore who accepts.",
        "Đếm khoản vay nhưng bỏ qua ai đồng ý vay.",
      ),
    ),
  ],
  [
    one(
      t(
        "Under a fictional rule, gross is 75 million VND, fee is 4 million and withholding is 4% of gross. What cash reaches the seller?",
        "Theo quy tắc giả định, tiền gộp 75 triệu, phí 4 triệu và giữ lại 4% trên tiền gộp. Người bán nhận bao nhiêu?",
      ),
      t("68 million VND.", "68 triệu đồng."),
      t("71 million VND.", "71 triệu đồng."),
      t("72 million VND.", "72 triệu đồng."),
      t("75 million VND.", "75 triệu đồng."),
    ),
    one(
      t(
        "A notice is assigned to 200 users; 140 finish the test and 100 answer the key loss question correctly. What is observed correct per assigned?",
        "Thông báo được phân cho 200 người; 140 làm xong và 100 trả lời đúng câu về tổn thất. Tỷ lệ trả lời đúng trên toàn bộ người được phân là bao nhiêu?",
      ),
      t("50%.", "50%."),
      t("Approximately 71.4%.", "Khoảng 71,4%."),
      t("70%.", "70%."),
      t("100%.", "100%."),
    ),
    one(
      t(
        "Service transfer reconciles 90 of 100 accounts but only 480 of 800 million VND outstanding. Which two coverage figures should be reported?",
        "Đã đối chiếu 90 trong 100 tài khoản khi bàn giao, nhưng chỉ khớp 480 trong 800 triệu dư nợ. Nên báo tỷ lệ theo số hồ sơ và dư nợ lần lượt là bao nhiêu?",
      ),
      t("90% by account / 60% by balance.", "90% theo hồ sơ / 60% theo dư nợ."),
      t("90% / 90%.", "90% / 90%."),
      t("60% by account / 90% by balance.", "60% theo hồ sơ / 90% theo dư nợ."),
      t("100% / 100%.", "100% / 100%."),
    ),
  ],
  [
    one(
      t(
        "After comparing campaigns with similar reach recorded before launch, a raw difference of 20 million VND becomes 3 million. Which claim is justified?",
        "Khi so các chiến dịch có mức tiếp cận tương tự đo trước lúc mở, chênh lệch thô 20 triệu còn 3 triệu. Có thể nói gì?",
      ),
      t(
        "Reach composition matters; the adjusted difference is not automatically causal.",
        "Khác biệt về mức tiếp cận có ảnh hưởng; chênh điều chỉnh chưa chắc là nhân quả.",
      ),
      t(
        "The causal effect is exactly 3 million.",
        "Tác động nhân quả đúng bằng 3 triệu.",
      ),
      t(
        "Reach is irrelevant because it predates launch.",
        "Số tiếp cận không liên quan vì được đo trước khi mở.",
      ),
      t(
        "The raw difference is a randomized estimate.",
        "Chênh lệch thô là ước lượng từ phân nhóm ngẫu nhiên.",
      ),
    ),
    one(
      t(
        "Three distinct people contribute a total of 24 million VND; one payment was copied into a second row. After validating IDs, what are degree and amount weight?",
        "Ba người khác nhau góp tổng 24 triệu; một giao dịch có thêm dòng sao chép. Sau khi kiểm tra mã, bậc và trọng số theo tiền là bao nhiêu?",
      ),
      t("3 people / 24 million.", "3 người / 24 triệu."),
      t("4 people / 24 million.", "4 người / 24 triệu."),
      t("24 people / 3 million.", "24 người / 3 triệu."),
      t("3 people / 0 million.", "3 người / 0 triệu."),
    ),
    one(
      t(
        "A policy contrast is +8 points; the same calculation two periods before launch gives +7 points. What is the best next check?",
        "Phép so lúc triển khai cho +8 điểm; áp cùng cách tính vào hai kỳ trước khi mở cho +7 điểm. Nên kiểm tra gì tiếp?",
      ),
      t(
        "Inspect prior trends and group-specific changes before making a causal claim.",
        "Kiểm tra xu hướng trước đó và thay đổi riêng từng nhóm trước khi kết luận nhân quả.",
      ),
      t(
        "Declare an exact causal gain of one point.",
        "Kết luận tác động nhân quả đúng 1 điểm.",
      ),
      t(
        "Discard the pre-launch data because the calculation found a difference.",
        "Loại dữ liệu trước khi mở vì phép tính cho thấy khác biệt.",
      ),
      t(
        "Treat +8 as proven because it is positive.",
        "Coi +8 đã được chứng minh vì mang dấu dương.",
      ),
    ),
  ],
] as const;

const lessonGroups = [
  fundingTransfer,
  platformTransfer,
  lendingTransfer,
  governanceTransfer,
  evidenceTransfer,
] as const;

export function transferQuestions(pool: string, moduleIndex: number) {
  return analyticsPool(pool, {
    easy: timed[moduleIndex]!.map((item, i) => ({
      key: lessonGroups[moduleIndex]![i]!.lesson.key,
      cases: [item],
    })),
    medium: [],
    hard: [],
    match: [],
    diagnose: [],
  }).questions.map((question) => ({
    ...question,
    poolKey: pool,
    id: pool + "-" + question.id,
  }));
}

export const transferExamObservations: readonly ExamPair[] = [
  [
    "Cash earmarked for books reaches the bank, with the earmark unchanged",
    "Tiền dành riêng cho sách đã vào tài khoản, điều kiện vẫn giữ nguyên",
    "Settlement without unrestricted spending authority",
    "Tiền đã chuyển nhưng chưa được dùng ngoài mục đích",
  ],
  [
    "A 100-point event contract has quotes of 42 and 58, without execution",
    "Hợp đồng có chi trả 100 điểm, giá mua và bán 42 và 58, chưa khớp",
    "Indicative quote range, not a realized price or certain probability",
    "Khoảng báo giá tham khảo, chưa phải giá khớp hay xác suất chắc chắn",
  ],
  [
    "Two unrelated borrowers fail together when their common customer stops paying",
    "Hai người vay không liên quan cùng vỡ nợ khi khách hàng chung ngừng trả",
    "Dependence through a shared shock",
    "Phụ thuộc do cùng chịu một cú sốc",
  ],
  [
    "A backup servicer reconciles nearly all account IDs but far less of the value",
    "Bên thu nợ dự phòng khớp gần hết mã hồ sơ nhưng khớp ít hơn nhiều về số tiền",
    "High account coverage can coexist with low balance coverage",
    "Tỷ lệ theo số hồ sơ cao vẫn có thể đi cùng tỷ lệ theo dư nợ thấp",
  ],
  [
    "A pre-policy rollout contrast is nearly as large as the post-policy one",
    "Chênh lệch tính trước chính sách gần bằng chênh lệch sau chính sách",
    "Evidence of divergence at a placebo date",
    "Có dấu hiệu hai nhóm đã tách nhau ở mốc giả",
  ],
];
