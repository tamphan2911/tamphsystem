import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { sqlWindowUnit } from "./window-unit";

const situations = [
  item(
    "A supervisor needs one row per shop with at least one unresolved return. A join gives one row per matching return.|Người quản lý cần một dòng cho mỗi cửa hàng có ít nhất một khoản trả hàng chưa xử lý. Phép nối lại tạo một dòng cho mỗi khoản khớp.",
    "The join can repeat a shop when several returns match it.|Phép nối có thể lặp cửa hàng khi có nhiều khoản trả hàng khớp.",
    "Use a correlated EXISTS test for an unresolved return at the current shop.|Dùng EXISTS có tương quan để kiểm tra khoản trả hàng chưa xử lý của cửa hàng đang xét.",
    "A join to a child table automatically returns each shop at most once.|Phép nối sang bảng chi tiết tự bảo đảm mỗi cửa hàng xuất hiện tối đa một lần.",
    "Add the return ID to the output as a way to collapse the result to one row per shop.|Thêm mã trả hàng vào kết quả để gộp lại thành một dòng cho mỗi cửa hàng.",
  ),
  item(
    "A scalar subquery used in a price comparison returns one average per category. The source contains several categories.|Truy vấn con dạng một giá trị trong phép so sánh giá trả một trung bình cho mỗi nhóm hàng. Nguồn có nhiều nhóm.",
    "PostgreSQL cannot use several result rows as a scalar comparison value.|PostgreSQL không thể dùng nhiều dòng kết quả như một giá trị duy nhất để so sánh.",
    "Correlate the average to the current category if the rule requires a category comparison.|Nếu quy tắc yêu cầu so theo nhóm hàng, hãy tính trung bình tương quan với nhóm của dòng đang xét.",
    "PostgreSQL always takes the first subquery row without reporting an error.|PostgreSQL luôn lấy dòng đầu của truy vấn con mà không báo lỗi.",
    "Add ORDER BY inside the subquery and expect sorting alone to reduce it to one row.|Thêm ORDER BY trong truy vấn con và coi việc sắp xếp tự làm kết quả còn một dòng.",
  ),
  item(
    "A list of unlapsed memberships uses NOT IN against a cancellations query that can return a NULL member_id.|Danh sách hội viên còn hiệu lực dùng NOT IN với truy vấn danh sách đã hủy, nhưng mã hội viên trong danh sách hủy có thể là NULL.",
    "A membership without a matching cancellation can still be filtered out by an UNKNOWN result.|Hội viên không có lượt hủy nào khớp vẫn có thể bị loại vì phép kiểm tra trả kết quả chưa xác định.",
    "Use a correlated NOT EXISTS on the matching member ID to ask whether a cancellation exists.|Dùng NOT EXISTS tương quan theo mã hội viên để kiểm tra có lượt hủy khớp hay không.",
    "NOT IN automatically discards NULLs in the subquery results.|NOT IN tự bỏ các giá trị NULL trong kết quả truy vấn con.",
    "Add more NULL identifiers to ensure every nonmatching membership survives.|Thêm mã NULL để bảo đảm mọi hội viên không khớp đều được giữ.",
  ),
  item(
    "A report displays inspected shipments, but previous_shipment must refer to the previous dispatched shipment, inspected or not.|Báo cáo hiển thị chuyến hàng đã kiểm tra, nhưng previous_shipment phải chỉ chuyến đã xuất kho liền trước, dù đã kiểm tra hay chưa.",
    "Filtering inspected rows before LAG can hide the true predecessor.|Lọc chuyến đã kiểm tra trước LAG có thể làm mất chuyến liền trước thật sự.",
    "Use all dispatched rows when calculating LAG, then apply the inspection filter at the outer level.|Tính LAG trên toàn bộ chuyến đã xuất kho, rồi lọc chuyến đã kiểm tra ở truy vấn ngoài.",
    "LAG can still see rows that the same SELECT removed with WHERE.|LAG vẫn nhìn thấy các dòng đã bị WHERE của cùng SELECT loại bỏ.",
    "Keep only inspected rows at the input to LAG and sort the output by shipment date to restore missing predecessors.|Chỉ đưa chuyến đã kiểm tra vào LAG rồi sắp kết quả theo ngày để lấy lại chuyến liền trước đã mất.",
  ),
  item(
    "A billing report must display each invoice ID together with the customer's total. GROUP BY customer returns just one line per customer.|Báo cáo phải hiển thị từng mã hóa đơn cùng tổng theo khách hàng. GROUP BY customer chỉ trả một dòng cho mỗi khách.",
    "Grouping by customer has removed the invoice-level grain.|Gộp theo khách hàng làm mất cấp chi tiết hóa đơn.",
    "Use a window total partitioned by customer when every invoice line of the input should remain.|Dùng tổng cửa sổ chia theo khách hàng nếu muốn giữ từng hóa đơn đầu vào.",
    "GROUP BY customer preserves the identity of every source invoice on separate rows.|GROUP BY customer vẫn giữ từng mã hóa đơn trên những dòng riêng.",
    "Use one final row per customer but label it as one row per invoice.|Giữ một dòng cho mỗi khách rồi ghi nhãn như thể mỗi dòng là một hóa đơn.",
  ),
  item(
    "A query displays only the latest event for each device. The author defines ROW_NUMBER() and attempts to filter it in WHERE at that same query level.|Truy vấn chỉ hiển thị sự kiện mới nhất của từng thiết bị. Người viết tính ROW_NUMBER() và định lọc kết quả đó trong WHERE ở cùng cấp.",
    "The window result is not available to that WHERE clause.|Kết quả cửa sổ chưa có ở bước WHERE của cùng cấp.",
    "Compute positions in a CTE or derived table, then filter to position 1 in the outer SELECT.|Đánh số thứ tự trong CTE hoặc truy vấn con ở FROM, rồi lọc vị trí 1 ở SELECT bên ngoài.",
    "A SELECT alias makes every window result available before WHERE at the same level.|Đặt bí danh trong SELECT làm mọi kết quả cửa sổ có trước bước WHERE ở cùng cấp.",
    "Put the window function itself in the WHERE expression to force it to run earlier.|Đặt trực tiếp hàm cửa sổ vào WHERE để buộc nó chạy sớm hơn.",
  ),
  item(
    "A running subtotal orders only by delivery date. Two deliveries share the date; the first displayed row already includes both amounts.|Tổng lũy kế chỉ sắp theo ngày giao. Có hai lượt cùng ngày; ngay dòng đầu đang hiển thị đã tính tiền của cả hai.",
    "The default ordered frame can include all rows tied on the date.|Khung mặc định khi có ORDER BY có thể tính cả các dòng cùng ngày.",
    "Add the agreed tie breaker to the window ORDER BY and specify a ROWS frame ending at the current row.|Thêm cột phá trùng đã thống nhất vào ORDER BY trong cửa sổ và dùng khung ROWS đến dòng hiện tại.",
    "Every ordered window stops at the exact physical position of the displayed row by default.|Mọi cửa sổ có thứ tự mặc định đều dừng đúng vị trí từng dòng hiển thị.",
    "Keep the same date-only window and add the delivery ID only to the final display ORDER BY.|Giữ cửa sổ chỉ xếp theo ngày và chỉ thêm mã lượt giao vào ORDER BY cuối cùng.",
  ),
  item(
    "A store's first invoice shows a predecessor from another store. LAG uses an order but no partition.|Hóa đơn đầu tiên của một cửa hàng hiển thị hóa đơn liền trước thuộc cửa hàng khác. LAG có thứ tự nhưng không chia nhóm.",
    "LAG is traversing one sequence shared by all stores.|LAG đang duyệt một chuỗi chung cho mọi cửa hàng.",
    "Partition the LAG window by store while retaining the intended order inside it.|Chia cửa sổ LAG theo cửa hàng và giữ thứ tự cần dùng bên trong từng nhóm.",
    "The output ORDER BY store automatically resets LAG at each store boundary.|ORDER BY store ở kết quả cuối tự đặt lại LAG tại ranh giới mỗi cửa hàng.",
    "Average predecessor IDs across all stores to obtain a store-specific predecessor.|Lấy trung bình mã liền trước ở mọi cửa hàng để tìm hóa đơn liền trước của từng cửa hàng.",
  ),
  item(
    "One category leaderboard should show equal positions for equal scores and skip the next position after tied winners. Another export requires a unique position for each row.|Bảng xếp hạng cần cho điểm bằng nhau cùng hạng và bỏ qua hạng kế nếu có người đồng hạng nhất. Tệp xuất khác lại cần vị trí riêng cho từng dòng.",
    "The two reports require different definitions of position.|Hai báo cáo cần hai quy tắc đánh số khác nhau.",
    "Use RANK ordered by score for the leaderboard and ROW_NUMBER with a tie breaker for the export.|Dùng RANK theo điểm cho bảng xếp hạng và ROW_NUMBER kèm cột phá trùng cho tệp xuất.",
    "ROW_NUMBER assigns the same position to every row tied on the score.|ROW_NUMBER cấp cùng vị trí cho mọi dòng bằng điểm.",
    "Add a unique ID as a ranking key in RANK so equal scores still receive exactly the same rank.|Thêm mã duy nhất vào khóa xếp của RANK để các điểm bằng nhau vẫn luôn cùng hạng.",
  ),
  item(
    "A running known change is zero in a ledger prefix. One change amount in that prefix is NULL, and the opening balance is unknown.|Tổng biến động đã biết đến dòng hiện tại bằng 0. Có một khoản biến động là NULL và chưa biết số dư đầu kỳ.",
    "The known changes net to zero, but the full movement and balance cannot be inferred.|Các khoản đã biết cộng lại bằng 0, nhưng chưa thể suy ra biến động đầy đủ hay số dư.",
    "Report the known subtotal and missing count separately and obtain the missing evidence before claiming a balance.|Báo riêng tổng phần đã biết và số khoản thiếu; bổ sung dữ liệu trước khi kết luận số dư.",
    "A zero known subtotal proves the account balance is zero.|Tổng phần đã biết bằng 0 chứng minh số dư tài khoản bằng 0.",
    "Treat every missing change and the opening balance as zero without stating an assumption.|Coi mọi khoản biến động thiếu và số dư đầu kỳ bằng 0 mà không nêu giả định.",
  ),
] as const;

const match = pairs([
  [
    "Keep one outer entity when any related record qualifies.|Giữ một đối tượng bên ngoài nếu có bản ghi liên quan đủ điều kiện.",
    "Correlated EXISTS|EXISTS có tương quan",
  ],
  [
    "Name a query result for another part of the statement.|Đặt tên một kết quả truy vấn để bước khác trong câu lệnh sử dụng.",
    "Common table expression|Biểu thức bảng chung (CTE)",
  ],
  [
    "Restart the calculation separately for each account.|Tính lại từ đầu cho từng tài khoản.",
    "PARTITION BY account|PARTITION BY theo tài khoản",
  ],
  [
    "Read the preceding row's identifier in the specified order.|Lấy mã của dòng liền trước theo thứ tự đã định.",
    "LAG of the identifier|LAG trên cột mã",
  ],
  [
    "Add from the first row through this row's position.|Cộng từ dòng đầu đến đúng vị trí dòng hiện tại.",
    "ROWS frame ending at CURRENT ROW|Khung ROWS kết thúc tại CURRENT ROW",
  ],
  [
    "Assign the same place to tied scores and leave gaps afterward.|Cho các điểm bằng nhau cùng hạng và bỏ quãng sau nhóm đồng hạng.",
    "RANK|RANK",
  ],
]);
const diagnose = [0, 2, 3, 5, 6, 7].map((index) => {
  const [evidence, , action] = situations[index]!;
  return [evidence, action] as const;
});
const append = (base: Text, en: string, vi: string) =>
  p(`${base[0]} ${en}`, `${base[1]} ${vi}`);

export const sqlWindowPool = analyticsPool(sqlWindowUnit.id, {
  easy: [
    {
      key: "interpret",
      cases: situations.map(([base, answer, , wrong, wrongAction]) =>
        one(
          append(base, "Which conclusion follows?", "Kết luận nào có căn cứ?"),
          answer,
          wrong,
          wrongAction,
          p(
            "Sorting the displayed result guarantees the correct calculation.",
            "Chỉ cần sắp xếp kết quả hiển thị là bảo đảm tính đúng.",
          ),
        ),
      ),
    },
    {
      key: "repair",
      cases: situations.map(([base, , action, wrong, wrongAction]) =>
        one(
          append(
            base,
            "What should the analyst do?",
            "Người phân tích nên xử lý thế nào?",
          ),
          action,
          wrongAction,
          wrong,
          p(
            "Keep the query and its inputs unchanged and rename the output column to resolve the discrepancy.",
            "Giữ nguyên truy vấn và đầu vào, chỉ đổi tên cột kết quả để khắc phục sai lệch.",
          ),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "audit",
      cases: situations.flatMap(([base, fact, action, wrong, wrongAction]) => [
        both(
          append(
            base,
            "Select the conclusion that follows and the suitable action.",
            "Chọn kết luận có căn cứ và cách xử lý phù hợp.",
          ),
          fact,
          action,
          wrong,
          wrongAction,
        ),
        both(
          append(
            base,
            "Select the two claims or actions to reject.",
            "Chọn hai nhận định hoặc cách xử lý cần bác bỏ.",
          ),
          wrong,
          wrongAction,
          fact,
          action,
        ),
      ]),
    },
  ],
  hard: [
    {
      key: "repair-two-independent-queries",
      cases: situations.flatMap(([a, , aCheck, , aWrong], index) =>
        situations
          .slice(index + 1)
          .map(([b, , bCheck, , bWrong]) =>
            both(
              p(
                `Query A: ${a[0]} Query B: ${b[0]} Select one suitable action for each.`,
                `Truy vấn A: ${a[1]} Truy vấn B: ${b[1]} Chọn một cách xử lý cho mỗi truy vấn.`,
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

export const sqlWindowReview = () =>
  composeAssessment(
    `${sqlWindowUnit.id}-review`,
    [sqlWindowPool],
    "SECTION_REVIEW",
  );
