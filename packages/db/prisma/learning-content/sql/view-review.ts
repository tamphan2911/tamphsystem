import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { sqlViewUnit } from "./view-unit";

const cases = [
  item(
    "A shipment dashboard reads an ordinary view. After a newly dispatched row is inserted in the same transaction, the next SELECT reads the view again.|Bảng theo dõi giao hàng dùng khung nhìn thường. Sau khi thêm một dòng đã xuất kho trong cùng giao dịch, câu SELECT tiếp theo đọc lại khung nhìn.",
    "The new row can contribute immediately if it meets the view predicate.|Dòng mới có thể được tính ngay nếu thỏa điều kiện của khung nhìn.",
    "Compare counts before and after the qualifying insert without recreating the view.|So sánh số đếm trước và sau khi thêm dòng đủ điều kiện, không tạo lại khung nhìn.",
    "A regular view always returns the rows present when it was created.|Khung nhìn thường luôn trả đúng các dòng có lúc mới tạo.",
    "Recreate the view after every insert to make new source rows visible.|Tạo lại khung nhìn sau mỗi lần thêm để dòng nguồn mới xuất hiện.",
  ),
  item(
    "A materialized report was last refreshed at 06:00. The source has a new qualifying refund committed at 09:00.|Báo cáo vật hóa được làm mới lần cuối lúc 06:00. Nguồn có khoản hoàn tiền đủ điều kiện được xác nhận lúc 09:00.",
    "The saved report may not reflect the refund yet.|Báo cáo đã lưu có thể chưa tính khoản hoàn tiền mới.",
    "Check the refresh time and test the refreshed report against source rows.|Kiểm tra giờ làm mới và đối chiếu báo cáo sau khi làm mới với các dòng nguồn.",
    "Reading a materialized view always refreshes its stored rows automatically.|Đọc khung nhìn vật hóa luôn tự làm mới dữ liệu đã lưu.",
    "Label the saved output as current to remove the refresh lag.|Ghi nhãn kết quả đã lưu là dữ liệu hiện tại để xóa độ trễ làm mới.",
  ),
  item(
    "Two invoice summaries have equal grand totals, but one could duplicate rows and offset this by omitting other rows.|Hai bảng tổng hợp hóa đơn có tổng chung bằng nhau, nhưng một bảng có thể lặp dòng này và bỏ dòng khác với số tiền bù nhau.",
    "Matching grand totals do not establish that the report rows match.|Tổng chung bằng nhau chưa chứng minh các dòng báo cáo khớp.",
    "Compare both outputs with EXCEPT ALL in both directions on the same columns.|So hai kết quả bằng EXCEPT ALL theo cả hai chiều trên cùng các cột.",
    "Equal grand totals prove the two reports are equivalent on any input.|Tổng chung bằng nhau chứng minh hai báo cáo tương đương trên mọi đầu vào.",
    "Compare only distinct totals to verify duplicate counts by invoice key.|Chỉ so các tổng khác nhau để xác minh số dòng lặp theo mã hóa đơn.",
  ),
  item(
    "An audit usually selects one shop and a one-week date range from a large sales table.|Truy vấn kiểm tra thường lấy một cửa hàng và khoảng một tuần từ bảng bán hàng lớn.",
    "A B-tree led by shop and followed by sale date can narrow this specific lookup.|B-tree có cột đầu là cửa hàng và cột sau là ngày bán có thể thu hẹp lượt tìm này.",
    "Test the composite index against this workload while verifying the result stays unchanged.|Thử chỉ mục ghép với truy vấn này và xác nhận kết quả không đổi.",
    "All multicolumn index orders are interchangeable for every query.|Mọi thứ tự cột trong chỉ mục ghép đều dùng giống nhau cho mọi truy vấn.",
    "Judge success by a different report's totals rather than running the shop and date query.|Đánh giá bằng tổng của báo cáo khác thay vì chạy truy vấn theo cửa hàng và ngày.",
  ),
  item(
    "A query needs nearly all rows in a large table. PostgreSQL uses a sequential scan even though an index exists.|Truy vấn cần gần như mọi dòng trong bảng lớn. PostgreSQL quét tuần tự dù bảng đã có chỉ mục.",
    "Reading most rows in table order can cost less than retrieving them through an index.|Đọc phần lớn dòng theo thứ tự lưu có thể ít tốn công hơn lấy qua chỉ mục.",
    "Inspect the filter selectivity, chosen scan, actual rows and buffers before recommending a change.|Kiểm tra phần dữ liệu cần lấy, cách quét, số dòng thực tế và bộ đệm trước khi đề xuất thay đổi.",
    "A sequential scan proves the existing index is corrupt.|Quét tuần tự chứng minh chỉ mục hiện có bị hỏng.",
    "Disable sequential scans permanently so every workload runs faster.|Tắt quét tuần tự vĩnh viễn để mọi truy vấn chạy nhanh hơn.",
  ),
  item(
    "One plan shows shop_code in Index Cond but ship_on + 0 in Filter.|Một kế hoạch ghi shop_code trong Index Cond nhưng ship_on + 0 ở Filter.",
    "The scan narrows by shop, while the date expression is evaluated separately.|Bước quét thu hẹp theo cửa hàng, còn biểu thức ngày được kiểm tra riêng.",
    "For the DATE column, test a semantically equivalent direct date predicate.|Với cột DATE, thử điều kiện ngày trực tiếp nhưng tương đương về kết quả.",
    "Every expression in a Filter must already be part of the index lookup.|Mọi biểu thức ở Filter đều đã nằm trong điều kiện tra chỉ mục.",
    "Change the date threshold to fewer days and compare the speed as though the reports were equivalent.|Đổi ngưỡng ngày để lấy ít ngày hơn rồi so tốc độ như thể hai báo cáo tương đương.",
  ),
  item(
    "A teammate proposes EXPLAIN ANALYZE on an UPDATE in a shared database to preview the plan without changing the data.|Một người đề xuất chạy EXPLAIN ANALYZE trên UPDATE ở cơ sở dữ liệu dùng chung để xem kế hoạch mà không đổi dữ liệu.",
    "With ANALYZE, the UPDATE actually executes and can modify data.|Có ANALYZE thì UPDATE thực sự chạy và có thể sửa dữ liệu.",
    "Use plain EXPLAIN for the estimated plan; use a separate practice database to execute a test.|Dùng EXPLAIN thường để xem kế hoạch dự kiến; dùng cơ sở dữ liệu thực hành riêng nếu cần chạy thử.",
    "EXPLAIN ANALYZE only formats the plan and cannot execute a write.|EXPLAIN ANALYZE chỉ định dạng kế hoạch, không thể thực hiện lệnh ghi.",
    "Run the UPDATE with EXPLAIN ANALYZE immediately because it is guaranteed read-only.|Chạy ngay UPDATE với EXPLAIN ANALYZE vì nó chắc chắn chỉ đọc.",
  ),
  item(
    "An EXPLAIN ANALYZE node reports actual rows = 2 and loops = 50.|Một bước trong EXPLAIN ANALYZE báo actual rows = 2 và loops = 50.",
    "The displayed actual rows are a per-loop average, not the total node output.|Số dòng thực tế hiển thị là trung bình mỗi lượt, không phải tổng số dòng của bước.",
    "Read the loop count together with rows before estimating the total work at that node.|Đọc số lượt cùng số dòng trước khi ước lượng tổng khối lượng ở bước đó.",
    "The node necessarily returned exactly two rows across all loops.|Bước này chắc chắn chỉ trả hai dòng trong toàn bộ các lượt.",
    "Ignore the loop count whenever a node's estimated rows are small.|Bỏ qua số lượt bất cứ khi nào số dòng dự kiến của một bước nhỏ.",
  ),
  item(
    "An analyst compares a plan's cost field directly with milliseconds from a single execution.|Người phân tích đem trường chi phí của kế hoạch so trực tiếp với số mili giây đo trong một lần chạy.",
    "Estimated planner cost and measured elapsed time are not the same quantity.|Chi phí mà bộ lập kế hoạch ước lượng không phải thời gian thực đo được.",
    "Compare observed work and timing separately under comparable conditions.|So khối lượng quan sát được và thời gian đo riêng, trong các điều kiện tương đương.",
    "PostgreSQL plan costs are always reported in milliseconds.|Chi phí kế hoạch PostgreSQL luôn có đơn vị mili giây.",
    "Report the cost field as a measured runtime without running comparable tests.|Báo trường chi phí như thời gian thực đo mà không chạy phép thử có thể so sánh.",
  ),
  item(
    "A source table has just received a large batch with a different distribution of statuses. Estimated and actual rows differ substantially.|Bảng nguồn vừa nhận lô lớn có phân bố trạng thái khác trước. Số dòng dự kiến lệch nhiều so với thực tế.",
    "Planner statistics or assumptions about the data distribution may no longer fit the query.|Thống kê hoặc giả định về phân bố dữ liệu có thể không còn phù hợp với truy vấn.",
    "Run ANALYZE in the practice database and compare estimates and observations again.|Chạy ANALYZE trong cơ sở dữ liệu thực hành, rồi đối chiếu lại số dự kiến và số quan sát được.",
    "Running ANALYZE guarantees that estimated rows exactly equal actual rows.|Chạy ANALYZE bảo đảm số dòng dự kiến đúng tuyệt đối bằng số thực tế.",
    "Delete mismatching observations until counts match the old estimate.|Xóa các dòng không khớp cho đến khi số đếm bằng ước lượng cũ.",
  ),
] as const;

const match = pairs([
  [
    "Save a report definition and evaluate it when read.|Lưu định nghĩa báo cáo và tính khi đọc.",
    "Regular view|Khung nhìn thường",
  ],
  [
    "Persist a report result and refresh it deliberately.|Lưu kết quả báo cáo và chủ động làm mới.",
    "Materialized view|Khung nhìn vật hóa",
  ],
  [
    "Compare the multiplicity of report rows in both directions.|So số lần lặp của các dòng theo cả hai chiều.",
    "Two-way EXCEPT ALL|EXCEPT ALL hai chiều",
  ],
  [
    "Narrow the keys considered by a plan's index scan.|Thu hẹp tập khóa được xét khi quét chỉ mục.",
    "Index Cond|Index Cond",
  ],
  [
    "Observe rows, timing and buffer activity of a practice SELECT.|Quan sát số dòng, thời gian và bộ đệm của SELECT thực hành.",
    "EXPLAIN (ANALYZE, BUFFERS)|EXPLAIN (ANALYZE, BUFFERS)",
  ],
  [
    "Update statistics used for planning without running the target report.|Cập nhật thống kê phục vụ lập kế hoạch mà không chạy báo cáo đích.",
    "ANALYZE on a table|ANALYZE trên bảng",
  ],
]);
const diagnose = [0, 2, 4, 5, 6, 9].map((i) => {
  const [evidence, , check] = cases[i]!;
  return [evidence, check] as const;
});
const ask = (base: Text, en: string, vi: string) =>
  p(`${base[0]} ${en}`, `${base[1]} ${vi}`);

export const sqlViewPool = analyticsPool(sqlViewUnit.id, {
  easy: [
    {
      key: "interpret",
      cases: cases.map(([base, fact, , wrong, wrongCheck]) =>
        one(
          ask(base, "Which conclusion follows?", "Kết luận nào có căn cứ?"),
          fact,
          wrong,
          wrongCheck,
          p(
            "Changing the output label changes the database's underlying report rows.",
            "Đổi nhãn kết quả làm thay đổi dữ liệu mà báo cáo lấy từ cơ sở dữ liệu.",
          ),
        ),
      ),
    },
    {
      key: "check",
      cases: cases.map(([base, , check, wrong, wrongCheck]) =>
        one(
          ask(
            base,
            "What is the suitable next step?",
            "Bước tiếp theo phù hợp là gì?",
          ),
          check,
          wrongCheck,
          wrong,
          p(
            "Ignore the query and compare only the ordering of the column headings.",
            "Bỏ qua truy vấn và chỉ so thứ tự tiêu đề các cột.",
          ),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "audit",
      cases: cases.flatMap(([base, fact, check, wrong, wrongCheck]) => [
        both(
          ask(
            base,
            "Select the supported interpretation and check.",
            "Chọn diễn giải có căn cứ và cách kiểm tra phù hợp.",
          ),
          fact,
          check,
          wrong,
          wrongCheck,
        ),
        both(
          ask(
            base,
            "Select the two statements or actions to reject.",
            "Chọn hai nhận định hoặc cách xử lý cần bác bỏ.",
          ),
          wrong,
          wrongCheck,
          fact,
          check,
        ),
      ]),
    },
  ],
  hard: [
    {
      key: "audit-independent-reports",
      cases: cases.flatMap(([a, , aCheck, , aWrong], i) =>
        cases
          .slice(i + 1)
          .map(([b, , bCheck, , bWrong]) =>
            both(
              p(
                `Report A: ${a[0]} Report B: ${b[0]} Select an appropriate next step for each.`,
                `Báo cáo A: ${a[1]} Báo cáo B: ${b[1]} Chọn một bước phù hợp cho mỗi báo cáo.`,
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

export const sqlViewReview = () =>
  composeAssessment(
    `${sqlViewUnit.id}-review`,
    [sqlViewPool],
    "SECTION_REVIEW",
  );
