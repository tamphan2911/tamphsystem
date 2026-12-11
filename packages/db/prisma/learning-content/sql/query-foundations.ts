import { p } from "../textbook-path/model";
import { pgDocs, sqlBook, sqlChapter, sqlFence } from "./model";
import { sqlQueryLab } from "./query-lab";

const chapter3 = (page: number) => `${sqlBook.chapter3}#page=${page}`;
const pg = (label: string, slug: string) =>
  ["PostgreSQL 16, " + label, pgDocs(slug)] as const;

const setup = {
  key: "postgresql-workspace",
  title: "Run a query in a separate PostgreSQL workspace",
  titleVi: "Chạy truy vấn trong môi trường PostgreSQL riêng",
  type: "LESSON_TEXT" as const,
  estimatedMinutes: 15,
  content: [
    "## Set up or reconnect",
    "If PostgreSQL and pgAdmin already work on your computer, reuse them. Otherwise use the [PostgreSQL download page](https://www.postgresql.org/download/) for your operating system. The [Windows installer](https://www.postgresql.org/download/windows/) offers both the PostgreSQL server and pgAdmin. Keep the credentials and port from your installation; do not use a shared production server for course scripts.",
    "1. Open pgAdmin and connect to your local PostgreSQL server. In the Browser tree, right-click **Databases**, choose **Create > Database**, and enter `learn_sql` if it doesn't already exist.",
    "2. Select that database and open **Tools > Query Tool**. Run all three lines below. The Data Output pane should show database `learn_sql`, a version number, and `ready = 1`.",
    sqlFence(
      "SELECT current_database() AS database_name,\n       current_setting('server_version') AS server_version,\n       1 AS ready;",
    ),
    "3. If the database name is different, close that Query Tool and open one from `learn_sql`. If the server does not connect, confirm its service is running and compare the registered host, port, and user with those from your installation.",
    "## How the course uses two environments",
    "Downloadable SQL files run in PostgreSQL. The first Learn lab uses a temporary SQLite database in the browser to test a query that works in both engines. Edit the SQL only. The browser does not connect to the PostgreSQL server you set up here. For PostgreSQL-specific syntax, follow the lesson's local instructions instead of assuming the browser supports it.",
    "## Check your connection",
    "Add `current_user AS connected_as` to the SELECT list. Run it again. Verify that the database and version still match your practice environment and that the account shown is your intended practice account.",
    "::reading-answer",
    sqlFence(
      "SELECT current_database() AS database_name,\n       current_setting('server_version') AS server_version,\n       1 AS ready, current_user AS connected_as;",
    ),
    "The value in `connected_as` depends on your installation. It is the current PostgreSQL role, not your Learn account.",
    "::end-reading-answer",
  ].join("\n\n"),
  contentVi: [
    "## Cài mới hoặc kết nối lại",
    "Nếu máy đã dùng được PostgreSQL và pgAdmin, em có thể dùng lại. Nếu chưa, chọn hệ điều hành ở [trang tải PostgreSQL](https://www.postgresql.org/download/). [Bộ cài Windows](https://www.postgresql.org/download/windows/) có cả máy chủ PostgreSQL và pgAdmin. Ghi lại tên người dùng, mật khẩu và cổng đã đặt khi cài. Không chạy tệp bài tập trên máy chủ đang phục vụ công việc thực tế.",
    "1. Mở pgAdmin và kết nối với máy chủ PostgreSQL trên máy mình. Ở cây bên trái, bấm chuột phải vào **Databases**, chọn **Create > Database**, rồi đặt tên `learn_sql` nếu chưa có.",
    "2. Chọn cơ sở dữ liệu đó rồi mở **Tools > Query Tool**. Chạy cả ba dòng bên dưới. Khung **Data Output** phải hiện tên `learn_sql`, số phiên bản và giá trị `ready = 1`.",
    sqlFence(
      "SELECT current_database() AS database_name,\n       current_setting('server_version') AS server_version,\n       1 AS ready;",
    ),
    "3. Nếu hiện tên khác, đóng cửa sổ Query Tool đó rồi mở lại từ `learn_sql`. Nếu chưa kết nối được, kiểm tra dịch vụ PostgreSQL đã chạy chưa, rồi đối chiếu máy chủ, cổng và tên người dùng với thông tin lúc cài.",
    "## Hai môi trường dùng trong khóa học",
    "Tệp SQL tải về chạy trên PostgreSQL. Bài thực hành đầu tiên trên Learn dùng cơ sở dữ liệu SQLite tạm trong trình duyệt để kiểm tra một truy vấn chạy được trên cả hai hệ. Em chỉ sửa phần SQL. Trình duyệt không kết nối tới PostgreSQL vừa cài. Với cú pháp riêng của PostgreSQL, làm theo hướng dẫn chạy trên máy ở bài tương ứng.",
    "## Kiểm tra kết nối",
    "Thêm `current_user AS connected_as` vào danh sách cột trong SELECT rồi chạy lại. Kiểm tra tên cơ sở dữ liệu và phiên bản vẫn đúng môi trường thực hành, còn tài khoản hiển thị đúng tài khoản định dùng.",
    "::reading-answer",
    sqlFence(
      "SELECT current_database() AS database_name,\n       current_setting('server_version') AS server_version,\n       1 AS ready, current_user AS connected_as;",
    ),
    "Giá trị ở cột `connected_as` tùy cách cài máy. Đây là vai trò đang dùng trong PostgreSQL, không phải tài khoản Learn.",
    "::end-reading-answer",
  ].join("\n\n"),
};

const chapter = sqlChapter({
  key: "query-foundations",
  title: p(
    "Queries, row meaning, and deterministic results",
    "Truy vấn, ý nghĩa mỗi dòng và thứ tự kết quả",
  ),
  bookRange: p(
    "Practical SQL, 2nd ed. (2022), Chapters 1–3; PostgreSQL 16 comparison reference.",
    "Practical SQL, ấn bản 2 (2022), chương 1–3; tra cứu phép so sánh trong PostgreSQL 16.",
  ),
  map: p(
    "Confirm a working query tool. Find what a source row represents, then choose output columns, filter rows and sort the result. Build the payment exception query and explain its behavior on missing values and ties.",
    "Kiểm tra công cụ chạy truy vấn. Xác định mỗi dòng nguồn biểu diễn gì, rồi chọn cột đầu ra, lọc dòng và sắp thứ tự. Viết truy vấn rà soát giao dịch và giải thích cách xử lý số tiền thiếu hoặc bằng nhau.",
  ),
  outcomes: [
    p(
      "Choose an output grain without deleting valid records that share an amount.",
      "Chọn đúng đơn vị của một dòng kết quả mà không làm mất các giao dịch khác nhau có cùng số tiền.",
    ),
    p(
      "Use parentheses, thresholds, and NULL tests to encode a reporting rule.",
      "Dùng ngoặc, ngưỡng và phép kiểm NULL để viết đúng điều kiện báo cáo.",
    ),
    p(
      "Sort ties deterministically and verify a result on a changed dataset.",
      "Quy định thứ tự khi giá trị bằng nhau và kiểm lại kết quả trên dữ liệu đã thay đổi.",
    ),
  ],
  concepts: [
    {
      key: "select-and-grain",
      after: "postgresql-workspace",
      title: p(
        "What does one output row represent?",
        "Mỗi dòng kết quả đại diện cho điều gì?",
      ),
      passage: ["Practical SQL 2e, Chapter 3, pp. 1–2", chapter3(1)],
      focus: p(
        "Compare inspecting all columns with projecting the columns a report actually needs.",
        "So việc xem mọi cột với việc chỉ lấy những cột báo cáo thực sự cần.",
      ),
      theory: [
        [
          p(
            "A row represents something",
            "Xác định mỗi dòng lưu thông tin về đối tượng nào",
          ),
          p(
            "A payment table can have one row per payment, even if a branch appears often and several payments have the same amount. A primary key is a non-null, unique identifier for the row, not the value you happen to be reporting. Decide whether the output should contain one row per payment, per branch, or per distinct branch-and-status pair before writing the query.",
            "Bảng giao dịch có thể lưu mỗi giao dịch ở một dòng dù mã chi nhánh xuất hiện nhiều lần và nhiều giao dịch có cùng số tiền. Khóa chính là mã nhận diện dòng, không được trùng và không được thiếu; đó không nhất thiết là giá trị đang cần báo cáo. Trước khi viết truy vấn, hãy xác định muốn mỗi dòng kết quả là một giao dịch, một chi nhánh hay một cặp chi nhánh và trạng thái không trùng nhau.",
          ),
        ],
        [
          p(
            "Choosing columns is not choosing rows",
            "Chọn cột không phải là lọc dòng",
          ),
          p(
            "FROM identifies the input table. The SELECT list chooses which columns or expressions each retained row displays; WHERE controls which rows are retained. SELECT branch, amount_kvnd alone can show seemingly identical lines for two different transactions. Keep payment_id when an auditor must trace a line to a transaction. Only use DISTINCT when the combinations of selected values, rather than individual transactions, are the intended output.",
            "FROM xác định bảng đầu vào. Danh sách trong SELECT chọn cột hoặc biểu thức hiển thị; WHERE quyết định giữ lại những dòng nào. Nếu chỉ viết SELECT branch, amount_kvnd, hai giao dịch khác nhau có thể trông giống hệt. Nếu cần dò từ kết quả về giao dịch gốc, giữ payment_id. Chỉ dùng DISTINCT khi mục tiêu là lấy từng tổ hợp giá trị trong danh sách cột đúng một lần, không phải theo từng giao dịch.",
          ),
        ],
        [
          p("Name a calculated result", "Đặt tên cho cột kết quả tính toán"),
          p(
            "AS gives an output expression a useful name. For example, SELECT amount_kvnd * 1000 AS amount_vnd FROM payments converts thousands of VND to VND in the result. It does not modify the table or fill missing amounts. PostgreSQL lets ORDER BY refer to a standalone output alias.",
            "AS đặt tên cho biểu thức ở đầu ra. Ví dụ, SELECT amount_kvnd * 1000 AS amount_vnd FROM payments đổi đơn vị từ nghìn đồng sang đồng trong kết quả. Truy vấn không sửa bảng hay điền số tiền thiếu. PostgreSQL cho phép ORDER BY dùng trực tiếp bí danh của cột kết quả.",
          ),
        ],
      ],
    },
    {
      key: "where-and-missing-values",
      after: "select-and-grain",
      title: p(
        "Filter true, false, and unknown conditions",
        "Lọc điều kiện đúng, sai và chưa xác định",
      ),
      passage: ["Practical SQL 2e, Chapter 3, pp. 7–9", chapter3(7)],
      focus: p(
        "Check the threshold endpoints and how grouping changes which rows qualify.",
        "Xem điều kiện có lấy các giá trị đúng ngưỡng không và dấu ngoặc làm thay đổi tập dòng kết quả thế nào.",
      ),
      companion: {
        passage: pg("comparison predicates", "functions-comparison"),
        focus: p(
          "Read the IS NULL and IS NOT NULL predicates.",
          "Đọc hai điều kiện IS NULL và IS NOT NULL.",
        ),
      },
      theory: [
        [
          p(
            "A predicate is evaluated per row",
            "Điều kiện được xét riêng cho từng dòng",
          ),
          p(
            "WHERE keeps only TRUE. It drops FALSE and UNKNOWN. For an unknown amount, neither amount_kvnd >= 500 nor amount_kvnd < 500 is TRUE. Use IS NULL to test missing values, and do not replace missing amounts with zero unless the business has explicitly defined that rule. The value 500 means 500,000 VND in a column measured in thousands of VND.",
            "WHERE chỉ giữ dòng có điều kiện đúng, bỏ dòng có điều kiện sai hoặc chưa xác định. Nếu chưa biết số tiền, cả amount_kvnd >= 500 lẫn amount_kvnd < 500 đều không đúng theo nghĩa SQL chấp nhận để giữ dòng. Dùng IS NULL để kiểm tra giá trị thiếu. Không tự thay bằng số 0 nếu chưa có quy định nghiệp vụ. Với cột tính theo nghìn đồng, giá trị 500 tương ứng 500.000 đồng.",
          ),
        ],
        [
          p(
            "Make the reporting rule visible",
            "Viết điều kiện để thấy rõ quy tắc báo cáo",
          ),
          p(
            "AND binds more tightly than OR. Writing A AND B OR C without parentheses means (A AND B) OR C. If the status test A must apply to both alternatives, write A AND (B OR C). Test one row that meets each branch, one row of the wrong status, and the amount exactly on the threshold. SQL BETWEEN includes both endpoints; for adjacent buckets, an explicit exclusive upper bound avoids overlap.",
            "SQL xét AND trước OR. Viết A AND B OR C không có ngoặc nghĩa là (A AND B) OR C. Nếu điều kiện trạng thái A phải áp dụng cho cả hai trường hợp, hãy viết A AND (B OR C). Thử một dòng đúng theo mỗi nhánh, một dòng sai trạng thái và một dòng có số tiền đúng bằng ngưỡng. BETWEEN lấy cả hai đầu mút; nếu chia thành các khoảng liền nhau, dùng cận trên loại trừ để tránh đếm trùng.",
          ),
        ],
      ],
    },
    {
      key: "sort-and-distinct",
      after: "where-and-missing-values",
      title: p(
        "Explicit ordering, ties, and distinct values",
        "Quy định thứ tự, xử lý trường hợp bằng nhau và lấy giá trị không trùng",
      ),
      passage: ["Practical SQL 2e, Chapter 3, pp. 3–6", chapter3(3)],
      focus: p(
        "Compare a second sort key with the values DISTINCT groups together.",
        "Phân biệt cột sắp xếp phụ với các cột xác định tổ hợp không trùng khi dùng DISTINCT.",
      ),
      companion: {
        passage: pg("sorting rows", "queries-order"),
        focus: p(
          "Check PostgreSQL's default position for NULL under DESC, then specify NULLS LAST explicitly.",
          "Xem PostgreSQL mặc định đặt NULL ở đâu khi xếp DESC, rồi dùng NULLS LAST để quy định rõ.",
        ),
      },
      theory: [
        [
          p(
            "A result is unordered unless the query says otherwise",
            "Không có ORDER BY thì không có thứ tự bảo đảm",
          ),
          p(
            "A table has no promised display order. ORDER BY amount_kvnd DESC ranks known amounts high to low. In PostgreSQL, descending order puts NULL first by default; use DESC NULLS LAST if unread amounts belong at the end. Append payment_id ASC to resolve ties, including ties between NULL amounts. LIMIT alone selects an arbitrary subset; sorting by amount alone still leaves ties unresolved.",
            "Bảng không bảo đảm dòng sẽ hiện theo một thứ tự cố định. ORDER BY amount_kvnd DESC xếp số tiền đã biết từ cao xuống thấp. Trong PostgreSQL, khi xếp giảm dần, mặc định NULL hiện trước; dùng DESC NULLS LAST nếu muốn đưa số tiền chưa biết xuống cuối. Thêm payment_id ASC để phân thứ tự giữa các giao dịch bằng tiền, kể cả khi cùng NULL. Chỉ dùng LIMIT thì tập dòng lấy ra không được bảo đảm; xếp theo số tiền thôi vẫn chưa xử lý trường hợp bằng nhau.",
          ),
        ],
        [
          p(
            "DISTINCT changes the row definition",
            "DISTINCT thay đổi ý nghĩa của một dòng kết quả",
          ),
          p(
            "SELECT DISTINCT branch, status returns each combination once. It is appropriate for an inventory of represented branch-status pairs, not for a report that must list individual payments. A duplicate-looking projection is not proof of duplicated source data. Compare keys before removing any source records.",
            "SELECT DISTINCT branch, status chỉ trả mỗi cặp chi nhánh và trạng thái một lần. Cách này hợp khi cần biết những cặp nào có mặt, không hợp khi phải liệt kê từng giao dịch. Hai dòng nhìn giống nhau sau khi chọn cột chưa chứng minh dữ liệu gốc bị trùng. Hãy đối chiếu khóa trước khi bỏ bản ghi.",
          ),
        ],
      ],
    },
  ],
  checks: [
    [
      p(
        "A report selects branch and amount from two records with different payment IDs but the same branch and amount. Why can two result lines look identical?",
        "Báo cáo chỉ lấy mã chi nhánh và số tiền của hai giao dịch khác mã nhưng trùng cả hai giá trị đó. Vì sao hai dòng kết quả có thể giống nhau?",
      ),
      p(
        "The distinguishing ID is not projected. The two transactions are still separate; retain the ID unless one row per combination is actually required.",
        "Kết quả không hiển thị mã để phân biệt. Đây vẫn là hai giao dịch; giữ mã trừ khi báo cáo thực sự chỉ cần một dòng cho mỗi tổ hợp.",
      ),
    ],
    [
      p(
        "Explain why `WHERE amount_kvnd <> 0` does not retrieve payments whose amount is unknown.",
        "Giải thích vì sao `WHERE amount_kvnd <> 0` không lấy các giao dịch chưa biết số tiền.",
      ),
      p(
        "NULL is not a known nonzero value. The comparison is UNKNOWN and WHERE discards it. Add an explicit IS NULL branch only if the report is meant to include those rows.",
        "NULL không phải là một giá trị đã biết và khác 0. Phép so cho kết quả chưa xác định, nên WHERE bỏ dòng đó. Chỉ thêm nhánh IS NULL nếu báo cáo cần lấy cả những dòng này.",
      ),
    ],
    [
      p(
        "A PostgreSQL query ranks rows by descending amount and limits output to five rows. What might make the top five unreliable? Name a change for each issue.",
        "Truy vấn PostgreSQL xếp giảm dần theo số tiền rồi lấy năm dòng. Hai vấn đề nào có thể làm kết quả không đúng mong muốn? Sửa từng vấn đề thế nào?",
      ),
      p(
        "NULL can rank before known amounts: specify NULLS LAST (or exclude unknowns if the report requires it). Ties at the cutoff are not settled by amount alone: add a unique, explicit secondary key.",
        "NULL có thể đứng trước số tiền đã biết: ghi NULLS LAST hoặc loại các dòng thiếu nếu đó là yêu cầu báo cáo. Giao dịch bằng tiền ở sát vị trí thứ năm chưa có thứ tự rõ ràng: thêm một khóa duy nhất để phân thứ tự.",
      ),
    ],
  ],
  reviewLinks: [["Practical SQL 2e, Chapter 3: Try It Yourself", chapter3(12)]],
});

export const sqlQueryFoundations = {
  id: chapter.id,
  title: chapter.title,
  titleVi: chapter.titleVi,
  lessons: [
    chapter.opening,
    setup,
    ...chapter.concepts,
    sqlQueryLab,
    chapter.practice,
  ],
};
