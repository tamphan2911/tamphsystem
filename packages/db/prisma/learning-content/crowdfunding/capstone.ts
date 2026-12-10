import { crowdCapstoneId } from "../../../../../apps/web/sites/learn/lib/projectRules";
import { crowdPractice } from "./model";

export const crowdProjectPayouts = crowdPractice + "/project-payouts.csv";
export const crowdProjectRepayment = crowdPractice + "/project-repayment.csv";

export const crowdCapstone = {
  id: crowdCapstoneId,
  type: "PROJECT" as const,
  title: "One shift at Foundry: choose an operational priority",
  titleVi: "Một ca làm việc ở Foundry: chọn việc cần xử lý trước",
  estimatedMinutes: 110,
  content: `## Your assignment

Foundry can assign one experienced employee either to investigate payout exceptions or to run a loan follow-up pilot this week, not both. Submit a 500–800 word decision brief in either language and a separate calculation appendix. Both files below are synthetic. No real transfers, accounts, contacts, or personal data are involved.

## Option A: investigate payout exceptions

Open the [campaign payout file](${crowdProjectPayouts}). The eight requests are distinct at the same cutoff; amounts are in million VND. The ledger has already deducted each documented pending outgoing amount. Compute adjusted provider cash minus ledger cash. Record every hold: a nonzero cash discrepancy, request above ledger balance, no independent approval, destination not verified, or open dispute. An exact-balance request passes the amount check. A row that passes still needs final approval. Report the number of held requests and their total requested VND without double-counting requests with several issues.

The employee can investigate two held campaigns. Pick them using an explicit priority, such as a more urgent control issue or the amount concerned. Describe the evidence each decision depends on. Requested amounts are not recoveries or losses avoided.

## Option B: pilot targeted follow-up

Open the [loan review file](${crowdProjectRepayment}). Keep the later test separate while you choose a rule. All loans reached their original due date, and their scores were available 14 days before it. A 1 means the installment did not settle in full by the due date, 0 means it did, and a blank means unknown. Choose the lowest threshold from 75 and 80 with no more than three eligible validation loans. In each cohort, sort eligible scores descending, then loan IDs ascending, and select at most three loans. None actually received follow-up under this rule.

Report eligibility, selections, precision and recall among verified outcomes for each cohort. Show test outcome coverage overall and by channel. Give the range of test recall compatible with the unverified outcome, keeping the selected set unchanged. Compare the rule with doing no targeted follow-up. Explain why these observational results do not measure the effect of contacting a borrower.

## Decision, change check, and submission

Include one labeled table or chart. Recommend one assignment, explain the risk of deferring the other, and name an observation that would make you switch. On a copy, verify C02's destination and show how hold reasons and totals change. Separately add a fourth test slot with the same cutoff and tie-break. Label it a staffing scenario, not a newly validated rule. The two options do not have comparable measured returns.

Submit the decision brief and appendix as separate PDFs. Include reproducible formulas or copyable code, the selected IDs and the hold log. Preserve both original files. Five criteria are worth two points each: payout reconciliation, predictive evaluation and missingness, traceable calculations, justified decision, and sensitivity and limitations.`,
  contentVi: `## Nhiệm vụ

Tuần này Foundry chỉ có thể bố trí một nhân viên có kinh nghiệm để rà soát hồ sơ chi tiền đang vướng hoặc thử cách chọn người vay cần liên hệ, không đủ người làm cả hai. Viết đề xuất 500–800 từ bằng tiếng Việt hoặc tiếng Anh, kèm phụ lục tính toán riêng. Hai tệp dưới đây là dữ liệu giả định, không liên quan đến giao dịch, tài khoản hay thông tin cá nhân thật.

## Phương án A: rà soát khoản chuyển đang vướng

Mở [tệp đề nghị chuyển tiền](${crowdProjectPayouts}). Tám đề nghị thuộc tám chiến dịch, cùng thời điểm chốt và tính bằng triệu đồng. Sổ đã trừ các khoản chuyển đi đang chờ có chứng từ. Lấy tiền bên thanh toán sau điều chỉnh trừ số theo sổ. Ghi mọi lý do tạm giữ: còn chênh, số xin chuyển vượt số dư theo sổ, chưa duyệt độc lập, chưa xác minh tài khoản nhận hoặc còn tranh chấp. Bằng đúng số dư vẫn đạt bước kiểm tra số tiền. Dòng đạt vẫn cần duyệt cuối. Báo số đề nghị và tổng số tiền đề nghị đang bị giữ, không tính trùng dòng có nhiều lý do.

Nhân viên chỉ xem kỹ được hai chiến dịch. Chọn hai hồ sơ theo thứ tự ưu tiên rõ ràng, chẳng hạn mức độ khẩn của vướng mắc hoặc số tiền liên quan. Nêu chứng từ cần cho từng quyết định. Không báo số tiền xin chuyển là số đã thu hồi hay mức lỗ đã tránh.

## Phương án B: thử chọn người vay để liên hệ trước

Mở [tệp rà soát khoản vay](${crowdProjectRepayment}). Giữ riêng nhóm kiểm tra về sau trong lúc chọn quy tắc. Mọi khoản vay đã đến hạn và điểm đã có trước hạn 14 ngày. Nhãn 1 nghĩa là chưa thanh toán đủ vào ngày đến hạn ban đầu; 0 là đúng hạn; ô trống là chưa rõ. Chọn ngưỡng thấp nhất trong 75 và 80 sao cho nhóm chọn ngưỡng có không quá ba khoản đạt. Với từng nhóm, xếp khoản đạt ngưỡng theo điểm giảm dần, bằng điểm thì xếp mã tăng dần rồi chọn tối đa ba khoản. Trong dữ liệu, chưa có người vay nào thực sự được liên hệ theo quy tắc này.

Báo số đạt ngưỡng, số được chọn, tỷ lệ trễ trong số được chọn (precision) và tỷ lệ phát hiện trong số khoản trễ (recall) trên hồ sơ đã biết kết quả của từng nhóm. Với nhóm kiểm tra, báo độ bao phủ kết quả chung và theo nguồn hồ sơ. Tìm khoảng recall có thể xảy ra tùy kết quả còn thiếu, giữ nguyên nhóm được chọn. So với việc không chủ động chọn người để liên hệ. Giải thích vì sao dữ liệu quan sát không đo được tác động của việc liên hệ.

## Đề xuất, thử thay đổi và nộp bài

Lập một bảng hoặc biểu đồ có nhãn. Chọn một phương án phân ca, nêu rủi ro khi hoãn phương án kia và bằng chứng nào sẽ khiến bạn đổi ý. Trên bản sao, đánh dấu đã xác minh tài khoản của C02 rồi ghi thay đổi trong lý do giữ và số tổng. Thử riêng trường hợp có thêm chỗ thứ tư ở nhóm kiểm tra, giữ nguyên ngưỡng và cách xử lý bằng điểm. Ghi đó là kịch bản nhân sự, không phải quy tắc mới đã kiểm định. Chưa có số đo lợi ích chung để so trực tiếp hai phương án.

Nộp đề xuất và phụ lục dưới dạng hai tệp PDF riêng. Đưa công thức tính lại được hoặc mã sao chép được, danh sách mã đã chọn và nhật ký tạm giữ vào phụ lục. Giữ nguyên hai tệp gốc. Năm tiêu chí, mỗi tiêu chí hai điểm: đối chiếu khoản chuyển, đánh giá dự báo và dữ liệu thiếu, phép tính kiểm tra lại được, quyết định có căn cứ, thử độ nhạy và nêu giới hạn.`,
};
