import { p } from "../textbook-path/model";
import { pgDocs, sqlChapter } from "./model";
import { sqlPlanWorkshop } from "./plan-workshop";
import { sqlViewLab } from "./view-lab";

const book = "https://github.com/anthonydb/practical-sql-2/blob/main/";
const chapter = sqlChapter({
  key: "views-and-query-plans",
  title: p(
    "Reusable reports and query plans",
    "Báo cáo dùng lại và kế hoạch thực thi truy vấn",
  ),
  bookRange: p(
    "Practical SQL, 2nd edition, Chapters 17 and 8 for views and indexes; Chapter 19 for statistics and maintenance.",
    "Practical SQL, ấn bản thứ hai, chương 17 và 8 về khung nhìn và chỉ mục; chương 19 về thống kê và bảo trì.",
  ),
  map: p(
    "Specify a report before storing its definition. Test its results on changes to the data, then inspect the database plan and judge whether an index serves a particular query.",
    "Xác định báo cáo phải trả gì trước khi lưu định nghĩa. Kiểm tra kết quả khi dữ liệu thay đổi, rồi xem kế hoạch của hệ quản trị để đánh giá chỉ mục có ích cho truy vấn cụ thể hay không.",
  ),
  outcomes: [
    p(
      "Define and verify the grain, scope, and columns of a reusable view.",
      "Xác định và kiểm tra mỗi dòng đại diện cho gì, phạm vi dữ liệu và các cột của khung nhìn dùng lại.",
    ),
    p(
      "Distinguish a regular view from a materialized view and state when results can become stale.",
      "Phân biệt khung nhìn thường với khung nhìn vật hóa và chỉ ra khi nào dữ liệu có thể cũ.",
    ),
    p(
      "Verify query equivalence before evaluating an index, and read estimated and actual work in a PostgreSQL plan.",
      "Kiểm tra hai truy vấn có cùng kết quả trước khi đánh giá chỉ mục; đọc số liệu dự kiến và thực tế trong kế hoạch PostgreSQL.",
    ),
  ],
  concepts: [
    {
      key: "view-contract-and-refresh",
      after: "introduction",
      title: p(
        "Define what a view returns and when it updates",
        "Xác định khung nhìn trả gì và cập nhật khi nào",
      ),
      passage: [
        "DeBarros, Ch. 17: regular and materialized views",
        book + "Chapter_17/Chapter_17.sql#L10-L75",
      ],
      focus: p(
        "Compare what CREATE VIEW saves with what CREATE MATERIALIZED VIEW saves.",
        "So sánh CREATE VIEW và CREATE MATERIALIZED VIEW lưu những gì.",
      ),
      theory: [
        [
          p(
            "A reusable definition should have stable meaning",
            "Định nghĩa dùng lại cần có ý nghĩa thống nhất",
          ),
          p(
            "A regular view names a SELECT that callers can query like a table. For a daily settlement view, declare one row per branch and posting date, only posted source rows, and explicit column names. Specify how NULL differs from zero and whether a day with no eligible rows appears. Consumers can use an outer ORDER BY for display; the reporting contract should not rely on an incidental order from the view.",
            "Khung nhìn thường đặt tên cho một câu SELECT để người dùng có thể truy vấn như bảng. Với báo cáo đối soát ngày, quy định một dòng cho mỗi cặp chi nhánh và ngày ghi sổ, chỉ tính bút toán đã ghi sổ và đặt tên rõ cho các cột. Nêu NULL khác số 0 thế nào và ngày không có dòng đủ điều kiện có xuất hiện không. Truy vấn đọc báo cáo nên dùng ORDER BY riêng nếu cần sắp xếp; không dựa vào thứ tự tình cờ của khung nhìn.",
          ),
        ],
        [
          p(
            "Stored results are a different freshness choice",
            "Lưu sẵn kết quả là một lựa chọn khác về độ mới",
          ),
          p(
            "Reading a regular view evaluates its query over the source rows visible to the statement. It does not store a snapshot of the view result; transaction visibility still applies. In PostgreSQL, a materialized view stores its result. A refresh runs the definition again, so a report can be stale between refreshes. Use one only when the acceptable delay, storage and refresh costs are understood. In the lab, a new row must be visible on the next read in the same transaction, so a regular view is the right model.",
            "Khi đọc khung nhìn thường, hệ quản trị tính truy vấn trên các dòng nguồn mà câu lệnh được phép nhìn thấy. Nó không lưu sẵn bản chụp kết quả; quy tắc về phạm vi dữ liệu nhìn thấy trong giao dịch vẫn áp dụng. Trong PostgreSQL, khung nhìn vật hóa lưu kết quả. Lệnh làm mới chạy lại định nghĩa, nên báo cáo có thể cũ giữa hai lần làm mới. Chỉ chọn cách này khi đã biết độ trễ chấp nhận được và chi phí lưu trữ, làm mới. Trong bài, dòng mới phải xuất hiện khi đọc lại trong cùng giao dịch, nên dùng khung nhìn thường.",
          ),
        ],
      ],
    },
    {
      key: "query-equivalence-before-performance",
      after: "view-contract-and-refresh",
      title: p(
        "Verify report equivalence before judging speed",
        "Đối chiếu kết quả báo cáo trước khi đánh giá tốc độ",
      ),
      passage: [
        "DeBarros, Ch. 17: view with a derived measure",
        book + "Chapter_17/Chapter_17.sql#L27-L52",
      ],
      focus: p(
        "Trace the source rows and derived columns before querying the view.",
        "Theo dõi dòng nguồn và cột tính toán trước khi truy vấn khung nhìn.",
      ),
      theory: [
        [
          p(
            "Compare rows, not just grand totals",
            "So từng dòng, không chỉ so tổng chung",
          ),
          p(
            "Two reports can have equal counts and totals but assign a payment to different days. Compare the intended keys, values and multiplicity. In PostgreSQL, EXCEPT ALL in both directions reveals unmatched rows and extra duplicates; plain EXCEPT ignores duplicates. An empty difference on one dataset is evidence for that dataset, not general proof. Include cases with duplicate amounts, missing values and no eligible rows, and also inspect the predicates and join keys.",
            "Hai báo cáo có thể trùng số đếm và tổng chung nhưng xếp giao dịch vào ngày khác nhau. Hãy so khóa, giá trị và số lần mỗi dòng xuất hiện. Trên PostgreSQL, EXCEPT ALL theo cả hai chiều tìm được dòng không khớp và dòng lặp dư; EXCEPT thường bỏ qua số lần lặp. Không có sai khác trên một bộ dữ liệu chỉ chứng minh cho bộ đó, chưa chứng minh cho mọi đầu vào. Hãy thử số tiền trùng, dữ liệu thiếu và trường hợp không có dòng đủ điều kiện, đồng thời xem kỹ điều kiện lọc và khóa nối.",
          ),
        ],
        [
          p(
            "Dates and NULLs matter when rewriting a predicate",
            "Viết lại điều kiện phải giữ đúng nghĩa của ngày và NULL",
          ),
          p(
            "For a DATE column, one day can be described as equality to that date or a half-open window from it to the next date. The same is not generally true for a timestamp compared to a single midnight. The workshop uses DATE and compares a direct range with an equivalent expression on that column. Neither turns missing amounts into zero; the view reports amount coverage separately.",
            "Với cột DATE, một ngày có thể được diễn đạt bằng dấu bằng hoặc bằng khoảng từ ngày đó đến trước ngày kế tiếp. Không thể áp dụng y nguyên cho cột timestamp nếu so bằng với một mốc 0 giờ. Bài thực hành dùng DATE và so điều kiện khoảng trực tiếp với một biểu thức tương đương trên cột đó. Cả hai đều không thay số tiền thiếu bằng 0; báo cáo có số đếm riêng cho dòng đã ghi số tiền.",
          ),
        ],
      ],
    },
    {
      key: "indexes-and-selectivity",
      after: "query-equivalence-before-performance",
      title: p(
        "Choose an index for a selective workload",
        "Chọn chỉ mục cho truy vấn chỉ lấy một phần nhỏ dữ liệu",
      ),
      passage: [
        "DeBarros, Ch. 8: B-tree indexes and benchmark queries",
        book + "Chapter_08/Chapter_08.sql#L192-L205",
      ],
      focus: p(
        "Look for a change in the scan strategy without a change in the query result.",
        "Quan sát cách quét thay đổi mà kết quả truy vấn không đổi.",
      ),
      companion: {
        passage: [
          "PostgreSQL 16: multicolumn indexes",
          pgDocs("indexes-multicolumn"),
        ],
        focus: p(
          "Read how equality on leading columns and a range on the next column restrict a B-tree scan.",
          "Đọc cách điều kiện bằng ở các cột đầu và khoảng ở cột tiếp theo thu hẹp bước quét chỉ mục B-tree.",
        ),
      },
      theory: [
        [
          p(
            "Match the indexed column order to the query",
            "Chọn thứ tự cột chỉ mục theo truy vấn",
          ),
          p(
            "A B-tree speeds suitable equality and range lookups. An index on (branch_code, posted_on) is useful when the report fixes a branch and then restricts a range of dates. The ordinary index can seek the known branch and narrow that part by date. Wrapping a date column in an expression can prevent that predicate from becoming a direct date index condition, even if the expression returns the same result. Consider the simplest equivalent predicate first.",
            "Chỉ mục B-tree hỗ trợ tìm theo giá trị bằng hoặc theo một khoảng khi phù hợp. Chỉ mục (branch_code, posted_on) hữu ích nếu báo cáo chọn một chi nhánh rồi giới hạn khoảng ngày. Hệ quản trị có thể tìm phần của chi nhánh đó và thu hẹp tiếp theo ngày. Nếu dùng biểu thức trên cột ngày, điều kiện có thể không dùng được trực tiếp phần ngày của chỉ mục thường, dù kết quả không đổi. Trước hết hãy xem có thể viết điều kiện tương đương đơn giản hơn không.",
          ),
        ],
        [
          p(
            "Indexes trade storage and write work for read paths",
            "Chỉ mục đổi thêm dung lượng và công ghi để hỗ trợ đọc",
          ),
          p(
            "An index takes space and must be maintained as source rows change. A sequential scan can be cheaper when the query reads most rows, the table is small, or the available index does not narrow candidates enough. PostgreSQL uses planner estimates and may choose an index scan, bitmap scan or sequential scan depending on the data and settings. Do not force an index to make the worksheet succeed; explain the plan actually chosen.",
            "Chỉ mục tốn dung lượng và cần cập nhật khi dữ liệu nguồn thay đổi. Quét tuần tự có thể ít tốn công hơn khi truy vấn lấy phần lớn số dòng, bảng nhỏ hoặc chỉ mục không thu hẹp đủ tập ứng viên. PostgreSQL dựa vào ước lượng để chọn quét qua chỉ mục, quét bitmap hoặc quét tuần tự tùy dữ liệu và cài đặt. Không ép dùng chỉ mục để ra kết quả như bài mẫu; hãy giải thích kế hoạch thực tế mà hệ quản trị chọn.",
          ),
        ],
      ],
    },
    {
      key: "explain-estimates-and-observations",
      after: "indexes-and-selectivity",
      title: p(
        "Read a plan without confusing estimates and measurements",
        "Đọc kế hoạch và phân biệt ước lượng với số đo",
      ),
      passage: ["PostgreSQL 16: using EXPLAIN", pgDocs("using-explain")],
      passageHeading: p(
        "Consult the PostgreSQL reference",
        "Tra cứu tài liệu PostgreSQL",
      ),
      focus: p(
        "Read the scan examples and identify which figures are estimates, per-loop averages, or buffer counters.",
        "Đọc các ví dụ bước quét và xác định số liệu nào là ước lượng, trung bình mỗi lượt hay số liệu bộ đệm.",
      ),
      theory: [
        [
          p(
            "EXPLAIN describes; EXPLAIN ANALYZE runs",
            "EXPLAIN mô tả; EXPLAIN ANALYZE chạy thật",
          ),
          p(
            "EXPLAIN shows the proposed plan, estimated costs and estimated rows. Cost units are not milliseconds. EXPLAIN (ANALYZE, BUFFERS) actually executes the statement and adds observed timing, rows and buffer activity. In the worksheet use it only on SELECT in a separate practice database. On a write statement it can make real changes. At a node executed repeatedly, reported actual rows are a per-loop average; read the loop count before interpreting total work.",
            "EXPLAIN cho biết kế hoạch dự kiến, chi phí và số dòng ước lượng. Đơn vị chi phí không phải mili giây. EXPLAIN (ANALYZE, BUFFERS) thực sự chạy câu lệnh rồi bổ sung thời gian đo được, số dòng và thông tin bộ đệm. Trong bài chỉ chạy trên SELECT ở cơ sở dữ liệu thực hành riêng. Với lệnh ghi, nó có thể thay đổi dữ liệu thật. Ở bước chạy nhiều lần, số dòng thực tế hiển thị là trung bình mỗi lượt, nên xem thêm số lượt trước khi đánh giá tổng khối lượng.",
          ),
        ],
        [
          p("Inspect where rows are narrowed", "Xem bước nào thu hẹp số dòng"),
          p(
            "Index Cond limits entries considered by the index. Filter checks rows at that node rather than narrowing the index search. Estimated rows far from actual rows invite a statistics or skew check. ANALYZE updates planner statistics, but it does not guarantee a particular result or plan. Compare the same predicates and data, record the scan and counters, and interpret timing in light of caching and workload rather than relying on one run.",
            "Index Cond giới hạn mục được xét trong chỉ mục. Filter kiểm điều kiện trên các dòng đến bước đó, không trực tiếp thu hẹp lượt tìm trong chỉ mục. Nếu số dòng ước lượng lệch xa số thực tế, hãy kiểm tra thống kê hoặc dữ liệu phân bố lệch. ANALYZE cập nhật thống kê phục vụ lập kế hoạch nhưng không bảo đảm một kết quả hay kế hoạch cụ thể. So sánh trên cùng điều kiện và dữ liệu, ghi cách quét và số liệu, rồi cân nhắc bộ nhớ đệm và tải hệ thống thay vì dựa vào một lần đo.",
          ),
        ],
      ],
    },
  ],
  checks: [
    [
      p(
        "A report must reflect newly posted rows on its next read in the same transaction. Which kind of view fits, and how would you test it?",
        "Báo cáo phải nhận dòng mới ghi sổ khi đọc lại trong cùng giao dịch. Chọn loại khung nhìn nào và kiểm tra ra sao?",
      ),
      p(
        "Use a regular view. Read a known branch/day, insert a qualifying row, and read again, checking both the count and total against the new source rows.",
        "Dùng khung nhìn thường. Đọc kết quả một chi nhánh/ngày đã biết, thêm một dòng đủ điều kiện rồi đọc lại; đối chiếu cả số đếm và tổng với dữ liệu nguồn mới.",
      ),
    ],
    [
      p(
        "Two reports have equal sums but one branch/day is repeated. Which comparison would expose the duplicate?",
        "Hai báo cáo có tổng bằng nhau nhưng một cặp chi nhánh/ngày xuất hiện lặp. So sánh thế nào để phát hiện dòng dư?",
      ),
      p(
        "Compare keyed row multiplicity, for example with EXCEPT ALL in both directions on the same projected columns. Plain EXCEPT can hide duplicate copies.",
        "So cả số lần xuất hiện theo khóa, chẳng hạn dùng EXCEPT ALL theo hai chiều trên cùng các cột. EXCEPT thường có thể che mất dòng bị lặp.",
      ),
    ],
    [
      p(
        "A plan has the branch in Index Cond and a derived date in Filter. What does the index actually narrow?",
        "Kế hoạch ghi chi nhánh trong Index Cond và ngày đã biến đổi trong Filter. Chỉ mục thực sự thu hẹp phần nào?",
      ),
      p(
        "The index condition narrows the branch. This plan checks the date expression separately; inspect a direct range predicate for the DATE column before deciding whether to add an expression index.",
        "Điều kiện chỉ mục thu hẹp theo chi nhánh. Kế hoạch kiểm biểu thức ngày riêng; hãy thử cách viết khoảng trực tiếp trên cột DATE trước khi cân nhắc chỉ mục biểu thức.",
      ),
    ],
    [
      p(
        "Why might a scan of nearly every row use no index after adding one? What would you record before recommending another index?",
        "Vì sao truy vấn gần như toàn bảng vẫn không dùng chỉ mục mới? Em sẽ ghi lại gì trước khi đề xuất thêm chỉ mục?",
      ),
      p(
        "Reading most rows in table order can be less expensive. Record the plan, predicates, estimated and actual rows, buffers and workload. First verify that the compared queries return equivalent results.",
        "Đọc gần hết bảng theo thứ tự lưu có thể ít tốn công hơn. Ghi kế hoạch, điều kiện, số dòng dự kiến và thực tế, bộ đệm và tải truy vấn. Trước hết xác nhận các truy vấn đang so cho kết quả tương đương.",
      ),
    ],
  ],
  reviewLinks: [
    [
      "DeBarros Ch. 17 examples: query a view and refresh a materialized view",
      book + "Chapter_17/Chapter_17.sql#L10-L75",
    ],
    [
      "DeBarros Ch. 19: statistics and maintenance examples",
      book + "Chapter_19/Chapter_19.sql#L10-L78",
    ],
  ],
});

export const sqlViewUnit = {
  id: chapter.id,
  title: chapter.title,
  titleVi: chapter.titleVi,
  lessons: [
    chapter.opening,
    ...chapter.concepts,
    sqlViewLab,
    sqlPlanWorkshop,
    chapter.practice,
  ],
};
