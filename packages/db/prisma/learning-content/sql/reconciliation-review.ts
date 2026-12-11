import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { sqlReconciliationId } from "./reconciliation-unit";

const cases = [
  item(
    "Two regions reuse code 05 on the same report date.|Hai vùng cùng dùng mã 05 trong một ngày báo cáo.",
    "The code and date do not identify the region.|Mã và ngày chưa xác định được vùng.",
    "Join on region, branch code and local day.|Nối theo vùng, mã chi nhánh và ngày địa phương.",
    "Equal codes always identify the same branch nationwide.|Mã giống nhau luôn chỉ cùng một chi nhánh trên toàn quốc.",
    "Drop region from both summaries before matching.|Bỏ vùng khỏi hai bảng tổng hợp trước khi ghép.",
  ),
  item(
    "Six ledger entries share one bank summary key for a day.|Sáu bút toán sổ có chung khóa với một dòng tổng hợp ngân hàng trong ngày.",
    "A detail join would repeat the bank total six times.|Nối trực tiếp từng dòng chi tiết sẽ lặp tổng ngân hàng sáu lần.",
    "Summarize ledger rows to the bank grain before joining.|Gộp sổ về cùng cấp với ngân hàng trước khi nối.",
    "A unique bank key makes the detailed join one-to-one.|Khóa ngân hàng duy nhất làm phép nối chi tiết thành một-một.",
    "Sum the bank total over the joined detail rows as written.|Cộng tổng ngân hàng trên các dòng chi tiết sau nối như hiện tại.",
  ),
  item(
    "A bank date has no matching ledger day. The dashboard uses an inner join.|Một ngày có số liệu ngân hàng nhưng không có dòng sổ khớp. Báo cáo dùng nối trong.",
    "The unmatched bank key will not appear.|Khóa chỉ có ở ngân hàng sẽ không xuất hiện.",
    "Use a full outer join that preserves either source's unmatched keys.|Dùng nối ngoài đầy đủ để giữ khóa không khớp ở cả hai nguồn.",
    "An inner join keeps unmatched rows from both sides.|Nối trong giữ dòng không khớp ở hai bên.",
    "Keep the inner join and assume omitted keys were reconciled.|Giữ nối trong rồi coi mọi khóa bị loại đều đã đối soát.",
  ),
  item(
    "A posted row has no recorded timestamp.|Một bút toán đã ghi sổ nhưng thiếu thời điểm.",
    "It is posted but cannot be assigned to this or another month from the available data.|Dòng đã ghi sổ nhưng chưa thể xếp vào tháng nào từ dữ liệu hiện có.",
    "Count it in a missing-time control and list its ID separately.|Đếm riêng vào nhóm thiếu thời điểm và liệt kê mã để kiểm tra.",
    "A missing posting time proves the entry belongs to the previous month.|Thiếu thời điểm chứng minh bút toán thuộc tháng trước.",
    "Fill in the period start as its posting time without additional evidence.|Tự lấy mốc đầu kỳ làm thời điểm ghi sổ dù chưa có bằng chứng.",
  ),
  item(
    "A bank and ledger day have the same counts. One ledger amount is NULL.|Một ngày có số đếm ngân hàng và sổ bằng nhau. Một khoản tiền trong sổ là NULL.",
    "Count agreement does not establish complete monetary agreement.|Số đếm khớp chưa chứng minh toàn bộ số tiền khớp.",
    "Flag incomplete amounts and leave the full monetary difference undefined.|Đánh dấu còn thiếu số tiền và để chênh lệch đầy đủ là chưa xác định.",
    "The missing ledger amount must be zero because the counts agree.|Khoản thiếu chắc chắn bằng 0 vì số đếm khớp.",
    "Coalesce the missing value to zero and claim an exact difference.|Thay khoản thiếu bằng 0 rồi kết luận chênh lệch chính xác.",
  ),
  item(
    "Both complete daily totals are equal, but one source counts two transactions and the other one.|Cả hai tổng trong ngày đều đầy đủ và bằng nhau, nhưng một nguồn đếm hai giao dịch, nguồn kia đếm một.",
    "There is a count mismatch despite zero monetary difference.|Số đếm vẫn lệch dù chênh lệch tiền bằng 0.",
    "Report both counts and the zero monetary difference, and request underlying records.|Báo hai số đếm và chênh lệch tiền bằng 0, rồi yêu cầu hồ sơ chi tiết.",
    "Equal amounts prove each underlying transaction matches.|Tổng bằng nhau chứng minh từng giao dịch bên dưới đã khớp.",
    "Overwrite the counts with one common value before handoff.|Ghi đè hai số đếm thành cùng một giá trị trước khi bàn giao.",
  ),
  item(
    "A posting instant is exactly the first local midnight of the next month.|Thời điểm ghi sổ đúng 0 giờ địa phương đầu tháng sau.",
    "It is outside the current half-open month.|Dòng này nằm ngoài khoảng nửa mở của tháng hiện tại.",
    "Apply the named zone and an exclusive upper boundary.|Dùng tên múi giờ và loại đúng mốc cuối khỏi kỳ.",
    "The posting belongs to both months because midnight is a shared boundary.|Giao dịch thuộc cả hai tháng vì 0 giờ là mốc chung.",
    "Use an inclusive upper condition for every period.|Dùng điều kiện tính cả mốc cuối ở mọi kỳ.",
  ),
  item(
    "The number of eligible ledger entries was counted independently. Summing ledger counts after the join gives a higher number.|Đã đếm riêng số bút toán sổ đủ điều kiện. Cộng số đếm của sổ sau phép nối lại cho số lớn hơn.",
    "The report may have multiplied eligible ledger rows or groups.|Báo cáo có thể đã nhân dòng hoặc nhân nhóm của sổ.",
    "Audit the grain and join keys before treating the output as reconciled.|Kiểm tra cấp dữ liệu và khóa nối trước khi coi báo cáo đã đối soát.",
    "The higher number proves the ledger had more source records than the independent count.|Kết quả lớn hơn chứng minh nguồn sổ có nhiều dòng hơn số đếm độc lập.",
    "Ignore the independent count and declare the joined count correct.|Bỏ qua số đếm độc lập và coi số sau nối là đúng.",
  ),
  item(
    "One known amount on a matched day is changed inside a practice savepoint.|Một số tiền đã biết ở ngày đang khớp được sửa trong savepoint thực hành.",
    "The targeted day's amount difference can change without changing counts.|Chênh lệch tiền của ngày đó có thể đổi mà số đếm không đổi.",
    "Predict the affected key, rerun both reads and check the original result after rollback.|Dự đoán khóa bị ảnh hưởng, đọc lại báo cáo và kiểm lại kết quả ban đầu sau khi hủy thay đổi.",
    "A change test requires permanently saving the altered practice data.|Phép thử yêu cầu lưu vĩnh viễn dữ liệu thực hành đã sửa.",
    "Change multiple unrelated keys without recording a prediction or restoring the baseline.|Sửa nhiều khóa không liên quan mà không dự đoán hay khôi phục kết quả gốc.",
  ),
  item(
    "The complete numeric report has a bank total higher than the ledger on one key. No individual settlement references are available.|Báo cáo đủ số liệu có một khóa ngân hàng cao hơn sổ. Chưa có mã đối chiếu của từng giao dịch.",
    "The direction of the difference is observed, but its cause is not established.|Đã thấy chiều chênh lệch, nhưng chưa xác định nguyên nhân.",
    "State bank minus ledger and request settlement references and cutoff evidence before adjustment.|Nêu chênh lệch ngân hàng trừ sổ và yêu cầu mã đối chiếu, bằng chứng về mốc chốt trước khi điều chỉnh.",
    "The larger bank total proves the bank introduced the error.|Tổng ngân hàng lớn hơn chứng minh ngân hàng gây lỗi.",
    "Adjust the ledger immediately using the aggregate difference alone.|Điều chỉnh sổ ngay chỉ dựa trên chênh lệch tổng.",
  ),
] as const;

const match = pairs([
  [
    "Check which posted rows cannot be assigned to a month.|Kiểm tra dòng đã ghi sổ chưa thể xếp vào tháng.",
    "Missing-time control|Đối chiếu dòng thiếu thời điểm",
  ],
  [
    "Keep the keys occurring in just one of two summaries.|Giữ khóa chỉ có trong một trong hai bảng tổng hợp.",
    "Full outer join|Nối ngoài đầy đủ",
  ],
  [
    "Count ledger entries with recorded monetary values, including zero.|Đếm bút toán có số tiền, kể cả số 0.",
    "COUNT(amount_vnd)|COUNT(amount_vnd)",
  ],
  [
    "Align ledger detail with branch-day bank summaries.|Đưa sổ chi tiết về cùng cấp với bảng ngân hàng theo ngày và chi nhánh.",
    "Group ledger rows before joining|Gộp sổ trước khi nối",
  ],
  [
    "Restore the baseline after a targeted practice change.|Khôi phục kết quả gốc sau phép thử thay đổi có chủ đích.",
    "ROLLBACK TO SAVEPOINT|ROLLBACK TO SAVEPOINT",
  ],
  [
    "Include the first instant but exclude the next period’s first instant.|Tính mốc đầu nhưng loại mốc đầu kỳ sau.",
    "Half-open cutoff|Khoảng chốt kỳ nửa mở",
  ],
]);
const diagnose = [0, 1, 2, 3, 5, 9].map((index) => {
  const [base, , action] = cases[index]!;
  return [base, action] as const;
});
const ask = (base: Text, en: string, vi: string) =>
  p(`${base[0]} ${en}`, `${base[1]} ${vi}`);
export const sqlReconciliationPool = analyticsPool(sqlReconciliationId, {
  easy: [
    {
      key: "read-evidence",
      cases: cases.map(([base, answer, , wrong, wrongAction]) =>
        one(
          ask(base, "Which conclusion follows?", "Kết luận nào có căn cứ?"),
          answer,
          wrong,
          wrongAction,
          p(
            "The row's label alone proves the report is complete.",
            "Chỉ cần đọc nhãn của dòng là biết báo cáo đầy đủ.",
          ),
        ),
      ),
    },
    {
      key: "choose-control",
      cases: cases.map(([base, , action, wrong, wrongAction]) =>
        one(
          ask(
            base,
            "What should the analyst do?",
            "Người phân tích nên làm gì?",
          ),
          action,
          wrongAction,
          wrong,
          p(
            "Keep the data and query unchanged and rename the report to resolve the issue.",
            "Giữ nguyên dữ liệu và truy vấn, chỉ đổi tên báo cáo để xử lý.",
          ),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "audit",
      cases: cases.flatMap(([base, answer, action, wrong, wrongAction]) => [
        both(
          ask(
            base,
            "Select the supported conclusion and appropriate action.",
            "Chọn kết luận có căn cứ và cách xử lý phù hợp.",
          ),
          answer,
          action,
          wrong,
          wrongAction,
        ),
        both(
          ask(
            base,
            "Select the two claims or actions to reject.",
            "Chọn hai nhận định hoặc cách xử lý cần bác bỏ.",
          ),
          wrong,
          wrongAction,
          answer,
          action,
        ),
      ]),
    },
  ],
  hard: [
    {
      key: "audit-two-exceptions",
      cases: cases.flatMap(([a, , aCheck, , aWrong], i) =>
        cases
          .slice(i + 1)
          .map(([b, , bCheck, , bWrong]) =>
            both(
              p(
                `Case A: ${a[0]} Case B: ${b[0]} Select an appropriate action for each case.`,
                `Tình huống A: ${a[1]} Tình huống B: ${b[1]} Chọn một cách xử lý cho mỗi tình huống.`,
              ),
              aCheck,
              bCheck,
              aWrong,
              bWrong,
            ),
          ),
      ),
    },
  ],
  match,
  diagnose,
});

export const sqlReconciliationReview = () =>
  composeAssessment(
    `${sqlReconciliationId}-review`,
    [sqlReconciliationPool],
    "SECTION_REVIEW",
  );
