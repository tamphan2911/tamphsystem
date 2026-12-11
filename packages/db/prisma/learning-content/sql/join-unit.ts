import { p } from "../textbook-path/model";
import { pgDocs, sqlChapter, sqlFence, sqlMaterials } from "./model";
import { joinSchemas, sqlJoinLab } from "./join-lab";

const bookCode = "https://github.com/anthonydb/practical-sql-2/blob/main/";
const questions = bookCode + "Try_It_Yourself/Try_It_Yourself.sql";
const branchRows =
  "INSERT INTO branches VALUES ('N', '01', 'Bridge'), ('S', '01', 'Harbor');";
const attempts = [
  "INSERT INTO branches VALUES ('N', '01', 'Second bridge');",
  "INSERT INTO branch_payments VALUES (11, 'S', '09', 'posted', 5000);",
  "INSERT INTO branch_payments VALUES (12, 'S', '01', 'posted', -1);",
  "INSERT INTO branch_payments VALUES (13, 'N', '01', 'posted', NULL);",
];

const chapter = sqlChapter({
  key: "keys-and-joins",
  title: p("Keys, joins, and constraints", "Khóa, phép nối và ràng buộc"),
  bookRange: p(
    "Practical SQL, 2nd edition, Chapters 7–8; PostgreSQL 16 join and constraint reference.",
    "Practical SQL, ấn bản 2, chương 7–8; tham khảo phép nối và ràng buộc trong PostgreSQL 16.",
  ),
  map: p(
    "Define the branch and payment keys, then study what a join promises about matches and unmatched rows. Verify a few constraints before reporting posted payments for every branch.",
    "Xác định khóa của chi nhánh và giao dịch, rồi học cách phép nối xử lý dòng khớp và không khớp. Kiểm tra một số ràng buộc trước khi lập báo cáo giao dịch đã ghi sổ cho toàn bộ chi nhánh.",
  ),
  outcomes: [
    p(
      "Identify the complete key and explain why a partial key can multiply matches.",
      "Xác định khóa đầy đủ và giải thích vì sao nối theo một phần khóa có thể nhân số dòng.",
    ),
    p(
      "Keep unmatched entities and count eligible matches rather than generated rows.",
      "Giữ đối tượng không có dòng khớp và đếm giao dịch đủ điều kiện, không đếm dòng do phép nối tạo ra.",
    ),
    p(
      "Use a primary key, a foreign key and a CHECK constraint to enforce different rules.",
      "Dùng khóa chính, khóa ngoại và CHECK để áp dụng các quy tắc khác nhau.",
    ),
  ],
  concepts: [
    {
      key: "relationships-and-grain",
      after: "introduction",
      title: p(
        "Read the full key and predict join cardinality",
        "Đọc đủ các cột khóa và dự đoán số dòng sau khi nối",
      ),
      passage: [
        "DeBarros, Ch. 7: join and key examples",
        bookCode + "Chapter_07/Chapter_07.sql",
      ],
      focus: p(
        "Trace what makes a record unique before matching it to another table.",
        "Xem cột nào hoặc tổ hợp cột nào xác định duy nhất một dòng trước khi nối sang bảng khác.",
      ),
      theory: [
        [
          p(
            "Two tables can describe different entities",
            "Hai bảng có thể lưu dữ liệu ở hai cấp khác nhau",
          ),
          p(
            "The directory has one row per branch. A branch code may reappear in another region, so (region, branch_code) is the key, not branch_code alone. The payment table has one row per payment, identified independently by payment_id. Multiple payments can refer to the same branch without being duplicates.",
            "Danh mục có một dòng cho mỗi chi nhánh. Mã chi nhánh có thể lặp ở vùng khác, nên khóa là cặp (region, branch_code), không phải riêng branch_code. Bảng giao dịch có một dòng cho mỗi giao dịch, nhận diện bằng payment_id. Nhiều giao dịch có thể cùng thuộc một chi nhánh mà không phải bản ghi trùng.",
          ),
        ],
        [
          p(
            "A join emits a row per eligible pair",
            "Mỗi cặp khớp điều kiện tạo một dòng kết quả",
          ),
          p(
            "A payment should match one branch when the directory key is unique and both columns are used. Join only on branch_code and a payment can match every branch reusing that code. Joining two detail tables directly on the branch key can also multiply rows: two payments and three notes would produce six pairs for the branch. Check source keys and aggregate to the needed grain before combining detail reports when each entity should appear once.",
            "Một giao dịch chỉ nên khớp một chi nhánh khi danh mục có khóa duy nhất và điều kiện dùng đủ hai cột. Nếu chỉ nối theo branch_code, giao dịch có thể khớp mọi chi nhánh trùng mã. Nối trực tiếp hai bảng chi tiết theo mã chi nhánh cũng có thể nhân dòng: hai giao dịch và ba ghi chú tạo sáu cặp. Hãy kiểm khóa nguồn và tổng hợp từng bảng về đúng cấp cần báo cáo trước khi kết hợp, nếu mỗi đối tượng chỉ được xuất hiện một lần.",
          ),
        ],
      ],
    },
    {
      key: "preserving-unmatched-branches",
      after: "relationships-and-grain",
      title: p(
        "Keep unmatched branches with an outer join",
        "Giữ chi nhánh không có dòng khớp bằng phép nối ngoài",
      ),
      passage: [
        "PostgreSQL 16: joined tables and ON versus WHERE",
        pgDocs("queries-table-expressions") + "#QUERIES-JOIN",
      ],
      focus: p(
        "Compare the same filter in ON and WHERE after a left join.",
        "So sánh kết quả khi đặt cùng một điều kiện trong ON và trong WHERE của phép nối trái.",
      ),
      theory: [
        [
          p(
            "Choose the side that defines coverage",
            "Chọn bảng quyết định phạm vi báo cáo",
          ),
          p(
            "INNER JOIN keeps only pairs that match. LEFT JOIN keeps every row from the left table and supplies NULLs in right-table columns when there is no eligible match. Here the branch directory must be on the preserved side. Put p.status = 'posted' in ON to limit eligible payment matches. Putting it in WHERE filters the NULL-extended rows out; it can also remove a branch whose only source payments are pending.",
            "INNER JOIN chỉ giữ các cặp khớp điều kiện. LEFT JOIN giữ mọi dòng của bảng bên trái và điền NULL cho các cột bên phải nếu không có dòng nào đủ điều kiện. Ở đây phải giữ danh mục chi nhánh. Đặt p.status = 'posted' trong ON để giới hạn giao dịch được ghép. Nếu đưa vào WHERE, các dòng được điền NULL bị loại; chi nhánh chỉ có giao dịch đang chờ cũng có thể biến mất.",
          ),
        ],
        [
          p(
            "Count evidence, not the placeholder row",
            "Đếm giao dịch thật, không đếm dòng điền NULL",
          ),
          p(
            "For a branch with no posted payment, COUNT(*) on the grouped result sees the placeholder row and gives one. COUNT(p.payment_id) gives zero because the payment ID is NULL there. COUNT(p.amount_vnd) instead counts known amounts, including zero. SUM ignores NULLs but returns NULL when no known amount contributes. Thus zero known payments, one payment with unknown amount, and a known amount of zero can be distinguished by the counts and sum together.",
            "Nếu chi nhánh không có giao dịch đã ghi sổ, COUNT(*) vẫn đếm dòng điền NULL và cho kết quả một. COUNT(p.payment_id) cho kết quả 0 vì mã giao dịch ở dòng đó là NULL. COUNT(p.amount_vnd) đếm số tiền đã biết, kể cả 0. SUM bỏ qua NULL nhưng trả NULL khi không có giá trị đã biết nào để cộng. Nhìn cả số đếm lẫn tổng giúp phân biệt không có giao dịch, có giao dịch nhưng thiếu tiền và có số tiền thực sự bằng 0.",
          ),
        ],
        [
          p("When another join fits", "Khi nào dùng kiểu nối khác?"),
          p(
            "RIGHT JOIN preserves the table on the right and can be rewritten as a left join by reversing the tables. FULL OUTER JOIN preserves unmatched rows from both sides. It is useful when comparing independently received directories, neither of which is assumed complete. It is not needed here: the directory sets coverage, and the foreign key forbids payments outside it. A CROSS JOIN produces every pair, which makes sense for an intended combination grid, not for matching actual payment records.",
            "RIGHT JOIN giữ bảng bên phải và có thể viết lại bằng LEFT JOIN nếu đổi chỗ hai bảng. FULL OUTER JOIN giữ cả những dòng không khớp ở hai bên, hữu ích khi so hai danh mục nhận từ hai nguồn độc lập mà chưa biết bên nào đầy đủ. Ở đây không cần dùng: danh mục xác định phạm vi báo cáo, còn khóa ngoại ngăn giao dịch tham chiếu ra ngoài danh mục. CROSS JOIN tạo mọi cặp có thể, phù hợp khi cố ý lập bảng tổ hợp, không phù hợp để ghép giao dịch thực tế.",
          ),
        ],
      ],
    },
    {
      key: "constraints-and-integrity",
      after: "preserving-unmatched-branches",
      title: p(
        "Declare and test data integrity rules",
        "Khai báo và kiểm thử ràng buộc dữ liệu",
      ),
      passage: [
        "DeBarros, Ch. 8: primary keys and constraints",
        bookCode + "Chapter_08/Chapter_08.sql",
      ],
      focus: p(
        "Compare a primary-key rule, a foreign key and a validation condition.",
        "Phân biệt quy tắc khóa chính, khóa ngoại và điều kiện kiểm tra giá trị.",
      ),
      companion: {
        passage: ["PostgreSQL 16: constraints", pgDocs("ddl-constraints")],
        focus: p(
          "Read the sections on CHECK, composite primary keys and foreign keys.",
          "Đọc các mục về CHECK, khóa chính nhiều cột và khóa ngoại.",
        ),
      },
      theory: [
        [
          p(
            "Constraints protect different facts",
            "Mỗi loại ràng buộc bảo vệ một quy tắc riêng",
          ),
          p(
            "A primary key requires unique, non-null row identity. A unique constraint can enforce another candidate key; its default NULL behavior is not the same as a primary key in PostgreSQL. The composite foreign key here requires the matched pair to exist in branches; separate NOT NULL declarations require that both parts be given. It does not imply a branch must have a payment.",
            "Khóa chính yêu cầu mã nhận diện duy nhất và không NULL. UNIQUE có thể bảo vệ một khóa ứng viên khác; cách UNIQUE xử lý NULL theo mặc định trong PostgreSQL không giống khóa chính. Khóa ngoại nhiều cột ở đây yêu cầu cặp vùng và mã có thật trong branches; NOT NULL ở từng cột buộc phải nhập cả hai phần. Khóa ngoại không bắt buộc mỗi chi nhánh có giao dịch.",
          ),
        ],
        [
          p(
            "A check is not a missing-value rule",
            "CHECK không tự cấm giá trị thiếu",
          ),
          p(
            "CHECK (amount_vnd >= 0) rejects negative numbers. An amount of NULL gives UNKNOWN and passes the check; use NOT NULL separately if missing amounts are forbidden. This report deliberately accepts missing amounts. Test valid, invalid, and missing values independently to show that each constraint enforces the intended business rule.",
            "CHECK (amount_vnd >= 0) loại số âm. Với NULL, biểu thức chưa xác định và vẫn qua CHECK; nếu cấm thiếu tiền thì phải thêm NOT NULL. Báo cáo này cố ý chấp nhận số tiền thiếu. Hãy thử riêng giá trị đúng, sai và thiếu để xem mỗi ràng buộc có áp dụng đúng quy tắc không.",
          ),
        ],
      ],
    },
  ],
  checks: [
    [
      p(
        "N,01 and S,01 both exist. One payment comes from N,01. How many directory rows can match a join on branch_code alone?",
        "Danh mục có cả N,01 và S,01. Một giao dịch đến từ N,01. Nếu chỉ nối theo branch_code, giao dịch có thể khớp bao nhiêu dòng danh mục?",
      ),
      p(
        "Two. Compare both region and branch_code to match exactly one row. DISTINCT on displayed columns is not a repair for incorrect matches.",
        "Hai. So cả region và branch_code để chỉ khớp một dòng. DISTINCT trên các cột hiển thị không sửa được việc ghép sai.",
      ),
    ],
    [
      p(
        "A branch has one pending payment and nothing posted. Why does WHERE p.status = 'posted' after LEFT JOIN remove it?",
        "Chi nhánh chỉ có một giao dịch đang chờ, không có giao dịch đã ghi sổ. Vì sao WHERE p.status = 'posted' đặt sau LEFT JOIN lại loại chi nhánh?",
      ),
      p(
        "The pending payment matches the key, so the left join has no unmatched row to add. WHERE then drops the pending match. Filtering posted status in ON makes the pending row ineligible, so the join produces a NULL-extended row for the branch.",
        "Dòng đang chờ khớp khóa nên phép nối không tạo dòng điền NULL. Sau đó WHERE bỏ giao dịch đang chờ. Nếu kiểm trạng thái đã ghi sổ trong ON, dòng đang chờ không đủ điều kiện ghép, nên phép nối giữ chi nhánh bằng một dòng điền NULL.",
      ),
    ],
    [
      p(
        "Which is rejected by CHECK (amount_vnd >= 0) alone: -1, 0, or NULL? What changes if the column also has NOT NULL?",
        "Chỉ có CHECK (amount_vnd >= 0) thì giá trị nào bị loại: -1, 0 hay NULL? Nếu cột có thêm NOT NULL thì sao?",
      ),
      p(
        "Only -1 is rejected by CHECK. Adding NOT NULL also rejects NULL. A recorded zero still qualifies.",
        "CHECK chỉ loại -1. Thêm NOT NULL thì NULL cũng bị loại. Số 0 đã ghi vẫn hợp lệ.",
      ),
    ],
  ],
  reviewLinks: [
    [
      "DeBarros Ch. 7 exercises: joining and comparing tables",
      questions + "#L317-L385",
    ],
    [
      "DeBarros Ch. 8 exercises: table design and integrity",
      questions + "#L387-L479",
    ],
  ],
});

function constraintBody(lang: 0 | 1) {
  const vi = lang === 1;
  return [
    vi
      ? "## Thử từng ràng buộc trên PostgreSQL"
      : "## Test each constraint in PostgreSQL",
    vi
      ? `Mở Query Tool trong cơ sở dữ liệu PostgreSQL thực hành riêng. Chạy phần chuẩn bị dưới đây trong cửa sổ mới. Tệp [SQL khởi đầu](${sqlMaterials}/branch-join-starter-vi.sql) có thêm mẫu báo cáo; không chạy tệp đó trong cùng cửa sổ đã tạo các bảng tạm này.`
      : `Open Query Tool in a separate PostgreSQL practice database and run the setup below in a new tab. The [starter SQL file](${sqlMaterials}/branch-join-starter-en.sql) has a richer reporting example; don't run it in the same tab as these temporary tables.`,
    sqlFence([...joinSchemas, branchRows].join("\n\n")),
    vi
      ? "Khi pgAdmin bật tự động xác nhận giao dịch (auto-commit), chọn và chạy từng INSERT bên dưới riêng, theo thứ tự, không chạy cả khối một lần. Trước mỗi lượt, dự đoán câu lệnh thành công hay báo lỗi. Sau cả bốn lượt, chạy SELECT cuối để xem mã giao dịch nào được lưu. Đóng Query Tool khi xong để xóa bảng tạm."
      : "With pgAdmin auto-commit enabled, select and run each INSERT below on its own, in order. Predict whether it succeeds before you run it. Finally, run the SELECT to see which payment ID was stored. Close Query Tool when done to discard the temporary tables.",
    sqlFence(
      [...attempts, "SELECT payment_id, amount_vnd FROM branch_payments;"].join(
        "\n\n",
      ),
    ),
    "::reading-answer",
    vi
      ? "Câu 1 bị khóa chính từ chối vì lặp cặp N,01. Câu 2 bị khóa ngoại từ chối vì không có S,09. Câu 3 tìm đúng chi nhánh nhưng CHECK từ chối số âm. Câu 4 được nhận: NULL không vi phạm CHECK và cột số tiền không có NOT NULL. SELECT trả giao dịch 13 với số tiền NULL."
      : "The first INSERT fails the primary key because N,01 already exists. The second fails the foreign key because S,09 is absent. The third matches a branch but fails CHECK on the negative amount. The fourth succeeds: NULL passes CHECK and the amount column is nullable. The final SELECT returns payment 13 with a NULL amount.",
    "::end-reading-answer",
  ].join("\n\n");
}

const workshop = {
  key: "test-database-constraints",
  title: "Test a composite key and a payment constraint",
  titleVi: "Kiểm thử khóa nhiều cột và ràng buộc giao dịch",
  type: "LESSON_WORKSHOP" as const,
  estimatedMinutes: 15,
  content: constraintBody(0),
  contentVi: constraintBody(1),
};

export const sqlJoinUnit = {
  id: chapter.id,
  title: chapter.title,
  titleVi: chapter.titleVi,
  lessons: [
    chapter.opening,
    ...chapter.concepts,
    workshop,
    sqlJoinLab,
    chapter.practice,
  ],
};
