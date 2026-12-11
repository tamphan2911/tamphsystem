import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { sqlJoinUnit } from "./join-unit";

const cases = [
  item(
    "Two regions reuse branch code 01. A payment joins to both rows.|Hai vùng cùng dùng mã chi nhánh 01. Một giao dịch khớp cả hai dòng.",
    "The join is matching only part of the branch key.|Phép nối chỉ đang so một phần khóa chi nhánh.",
    "Match both region and branch_code in the join.|So khớp cả region và branch_code trong phép nối.",
    "A payment ID must be unique in the branch directory.|Mã giao dịch phải duy nhất trong danh mục chi nhánh.",
    "Match on branch_code alone and remove arbitrary duplicates afterward.|Chỉ nối theo branch_code rồi tùy ý bỏ bớt dòng trùng.",
  ),
  item(
    "A branch has two payments and three notes in separate detail tables. Joining both detail tables on the branch key creates six pairs.|Một chi nhánh có hai giao dịch và ba ghi chú ở hai bảng chi tiết khác nhau. Nối theo khóa chi nhánh tạo sáu cặp.",
    "Every payment is paired with every note for that branch.|Mỗi giao dịch được ghép với cả ba ghi chú của chi nhánh.",
    "Summarize each detail table at branch level before joining the summaries.|Tổng hợp từng bảng chi tiết theo chi nhánh trước khi nối hai bảng tóm tắt.",
    "A complete branch key makes the two detail tables match one to one.|Dùng đủ khóa chi nhánh làm hai bảng chi tiết khớp một-một.",
    "Sum payment amounts after the detail join without changing its grain.|Cộng số tiền sau khi nối hai bảng chi tiết mà không đổi cấp dữ liệu.",
  ),
  item(
    "A branch has only pending payments. It disappears after a left join followed by WHERE p.status = 'posted'.|Một chi nhánh chỉ có giao dịch đang chờ. Nó biến mất khi nối trái rồi lọc WHERE p.status = 'posted'.",
    "The filter removes the matched pending rows; no unmatched row was added for that branch.|Bộ lọc bỏ các dòng đang chờ đã khớp; phép nối không thêm dòng không khớp cho chi nhánh đó.",
    "Move the eligibility condition into ON so the branch remains even without posted payments.|Đưa điều kiện giao dịch đã ghi sổ vào ON để giữ chi nhánh dù không có dòng phù hợp.",
    "A LEFT JOIN guarantees every branch remains after any WHERE filter.|Nối trái bảo đảm mọi chi nhánh còn lại sau mọi điều kiện WHERE.",
    "Replace the left join with an inner join to preserve the branch.|Đổi thành nối trong để giữ chi nhánh.",
  ),
  item(
    "A left join adds one NULL-extended right-side row for a branch without matching payments.|Phép nối trái thêm một dòng có cột bên phải là NULL cho chi nhánh không có giao dịch khớp.",
    "COUNT(*) counts the generated row even though there is no payment.|COUNT(*) đếm dòng được tạo dù không có giao dịch.",
    "Count a non-null payment identifier rather than every joined row.|Đếm mã giao dịch không NULL thay vì đếm mọi dòng sau nối.",
    "COUNT(*) skips generated rows automatically.|COUNT(*) tự bỏ các dòng do phép nối tạo ra.",
    "Count the left-side branch code to count only real payments.|Đếm mã chi nhánh bên trái để chỉ đếm giao dịch thật.",
  ),
  item(
    "A report must distinguish one recorded payment of zero from one posted payment with unknown amount.|Báo cáo cần phân biệt một giao dịch có số tiền 0 với một giao dịch đã ghi sổ nhưng chưa biết số tiền.",
    "The posted counts match, but the recorded-amount counts and sums differ.|Số giao dịch đã ghi sổ bằng nhau, nhưng số tiền đã ghi và tổng khác nhau.",
    "Return payment count, non-null amount count and the nullable sum.|Trả số giao dịch, số giá trị tiền không NULL và tổng có thể NULL.",
    "A known zero and an unknown amount become equivalent when the branch is grouped.|Số 0 đã biết và số tiền thiếu trở thành giống nhau khi gộp theo chi nhánh.",
    "Replace NULL with zero and report only the sum.|Thay NULL bằng 0 rồi chỉ báo tổng.",
  ),
  item(
    "A directory already contains branch N,01. An insert attempts a second N,01 with another name.|Danh mục đã có chi nhánh N,01. Câu INSERT thêm N,01 với một tên khác.",
    "The composite primary key rejects the repeated pair even if the name differs.|Khóa chính nhiều cột từ chối cặp lặp dù tên khác.",
    "Use the complete pair to identify the original record before deciding whether to update its name.|Tìm dòng gốc bằng đủ hai phần khóa trước khi quyết định có cập nhật tên không.",
    "The new branch name makes this a new primary key.|Tên khác tạo thành một khóa chính mới.",
    "Drop the primary key so that every later join remains one to one.|Bỏ khóa chính để các phép nối sau chắc chắn một-một.",
  ),
  item(
    "A payments row references a non-null region and code not present in the directory.|Một dòng giao dịch ghi vùng và mã đều không NULL nhưng cặp đó không có trong danh mục.",
    "The composite foreign key rejects the unmatched reference.|Khóa ngoại nhiều cột từ chối cặp tham chiếu không có thật.",
    "Verify the branch pair against the directory before loading the transactional row.|Xác minh cặp vùng và mã trong danh mục trước khi nạp dòng giao dịch.",
    "A primary key on payment_id makes the referenced branch exist.|Khóa chính trên payment_id khiến chi nhánh được tham chiếu tự tồn tại.",
    "Check only whether that branch code exists somewhere, regardless of its region.|Chỉ kiểm mã chi nhánh có ở đâu đó, không cần xét vùng.",
  ),
  item(
    "The amount column allows NULL and has only CHECK (amount_vnd >= 0).|Cột số tiền cho phép NULL và chỉ có CHECK (amount_vnd >= 0).",
    "A negative value violates CHECK; NULL does not.|Số âm vi phạm CHECK; NULL thì không.",
    "Test negative, zero, and NULL values separately to verify the three cases.|Thử riêng số âm, số 0 và NULL để kiểm cả ba trường hợp.",
    "CHECK automatically rejects UNKNOWN as well as FALSE.|CHECK tự từ chối giá trị chưa xác định giống như giá trị sai.",
    "Treat missing as negative to infer which rows pass the database constraint.|Coi giá trị thiếu là số âm để suy ra dòng nào qua ràng buộc.",
  ),
  item(
    "Two distinct posted payments in one branch have the same amount. Both must contribute to the branch total.|Hai giao dịch đã ghi sổ khác nhau ở cùng chi nhánh có số tiền bằng nhau. Cả hai phải đóng góp vào tổng.",
    "SUM(DISTINCT amount_vnd) undercounts this branch.|SUM(DISTINCT amount_vnd) tính thiếu tổng của chi nhánh.",
    "Verify correct key matches, then sum the amount once per eligible payment row.|Kiểm tra phép nối đúng khóa rồi cộng số tiền một lần cho mỗi giao dịch đủ điều kiện.",
    "Equal amounts prove that one of the payments is a duplicate.|Số tiền bằng nhau chứng minh một giao dịch là bản sao.",
    "Group by amount only to preserve both transaction IDs in the result.|Chỉ gộp theo số tiền để giữ cả hai mã giao dịch trong kết quả.",
  ),
  item(
    "An analyst counts branches with no qualifying payments using an inner join to the payments table.|Người phân tích đếm các chi nhánh không có giao dịch đủ điều kiện bằng cách nối trong sang bảng giao dịch.",
    "The inner join cannot return branches with no matching payment rows.|Nối trong không trả các chi nhánh không có giao dịch khớp.",
    "Start from the directory and use a left join with the eligibility condition in ON, or use NOT EXISTS.|Bắt đầu từ danh mục rồi nối trái với điều kiện đủ chuẩn trong ON, hoặc dùng NOT EXISTS.",
    "An inner join generates a placeholder for every unmatched directory row.|Nối trong tạo một dòng thay thế cho mỗi chi nhánh không khớp.",
    "Start from payments to guarantee branches with no payment get included.|Bắt đầu từ bảng giao dịch để bảo đảm chi nhánh chưa có giao dịch cũng được lấy.",
  ),
] as const;

const match = pairs([
  [
    "The branch is identified by region and code together.|Chi nhánh được nhận diện bằng cả vùng và mã.",
    "Composite key|Khóa nhiều cột",
  ],
  [
    "An eligible payment must refer to a directory entry.|Một giao dịch hợp lệ phải tham chiếu chi nhánh trong danh mục.",
    "Foreign key|Khóa ngoại",
  ],
  [
    "Every pair must match before it appears in the result.|Chỉ cặp nào khớp mới xuất hiện trong kết quả.",
    "Inner join|Phép nối trong",
  ],
  [
    "An unmatched directory entry survives with null detail columns.|Chi nhánh không khớp vẫn còn, với các cột chi tiết là NULL.",
    "Left join|Phép nối trái",
  ],
  [
    "Matched detail rows are counted only if they have a payment ID.|Chỉ đếm dòng chi tiết khớp có mã giao dịch.",
    "Count a right-side identifier|Đếm mã nhận diện ở phía phải",
  ],
  [
    "The expression rejects negative amounts but explicitly permits missing ones.|Biểu thức từ chối số âm nhưng quy tắc vẫn cho phép số tiền thiếu.",
    "CHECK on a nullable amount|CHECK trên cột số tiền cho phép NULL",
  ],
]);
const diagnose = [0, 1, 2, 3, 6, 8].map((i) => {
  const [observation, , correction] = cases[i]!;
  return [observation, correction] as const;
});

export const sqlJoinPool = analyticsPool(sqlJoinUnit.id, {
  easy: [
    {
      key: "predict",
      cases: cases.map(([c, a, , w, w2], i) =>
        one(
          p(
            c[0] + " Which conclusion follows?",
            c[1] + " Kết luận nào có căn cứ?",
          ),
          a,
          w,
          w2,
          cases[(i + 2) % cases.length]![3],
        ),
      ),
    },
    {
      key: "correct",
      cases: cases.map(([c, , a, w, w2], i) =>
        one(
          p(
            c[0] + " What is a suitable correction or check?",
            c[1] + " Nên sửa hoặc kiểm tra thế nào?",
          ),
          a,
          w,
          w2,
          cases[(i + 3) % cases.length]![4],
        ),
      ),
    },
  ],
  medium: [
    {
      key: "audit",
      cases: cases.flatMap(([c, a, b, w, w2]) => [
        both(
          p(
            c[0] + " Select the supported interpretation and next step.",
            c[1] + " Chọn cách hiểu đúng và bước tiếp theo.",
          ),
          a,
          b,
          w,
          w2,
        ),
        both(
          p(
            c[0] + " Select the two claims to reject.",
            c[1] + " Chọn hai nhận định cần bác bỏ.",
          ),
          w,
          w2,
          a,
          b,
        ),
      ]),
    },
  ],
  hard: [
    {
      key: "fix-two-reports",
      cases: cases.flatMap(([c, , a, , w], i) =>
        cases
          .slice(i + 1)
          .map(([d, , b, , w2]) =>
            both(
              p(
                c[0] +
                  " Separately: " +
                  d[0] +
                  " Select a suitable action for each situation.",
                c[1] +
                  " Xét riêng: " +
                  d[1] +
                  " Chọn một bước xử lý phù hợp cho mỗi tình huống.",
              ),
              a,
              b,
              w,
              w2,
            ),
          ),
      ),
    },
  ],
  match,
  diagnose,
});

export const sqlJoinReview = () =>
  composeAssessment(
    `${sqlJoinUnit.id}-review`,
    [sqlJoinPool],
    "SECTION_REVIEW",
  );
