import { p } from "../textbook-path/model";
import { pgDocs, sqlChapter, sqlFence } from "./model";
import { sqlWindowLab } from "./window-lab";

const ch13 =
  "https://github.com/anthonydb/practical-sql-2/blob/main/Chapter_13/Chapter_13.sql";
const ch13Exercises =
  "https://github.com/anthonydb/practical-sql-2/blob/main/Try_It_Yourself/Try_It_Yourself.sql#L810-L879";

const chapter = sqlChapter({
  key: "subqueries-and-windows",
  title: p(
    "Subqueries, CTEs, and window functions",
    "Truy vấn con, CTE và hàm cửa sổ",
  ),
  bookRange: p(
    "Practical SQL, 2nd edition, Chapter 13 for subqueries and WITH; Chapter 12, Listing 12-13, and PostgreSQL 16 for window functions.",
    "Practical SQL, ấn bản thứ hai, chương 13 cho truy vấn con và WITH; ví dụ 12-13 của chương 12 và tài liệu PostgreSQL 16 cho hàm cửa sổ.",
  ),
  map: p(
    "Choose among a subquery, a grouped result, and a window according to the output grain. Define stages with WITH, then calculate previous and cumulative values before applying the display filter.",
    "Chọn truy vấn con, phép tổng hợp nhóm hoặc hàm cửa sổ tùy theo mỗi dòng kết quả cần đại diện cho gì. Dùng WITH để tách các bước, rồi tính giá trị liền trước và lũy kế trước khi lọc dòng hiển thị.",
  ),
  outcomes: [
    p(
      "Choose a scalar subquery or EXISTS and explain how its result affects the outer rows.",
      "Chọn truy vấn con trả một giá trị hoặc EXISTS và giải thích cách chúng ảnh hưởng đến các dòng bên ngoài.",
    ),
    p(
      "Use a CTE to separate source eligibility, measurement and display without changing the intended population.",
      "Dùng CTE để tách bước chọn dữ liệu nguồn, tính chỉ tiêu và hiển thị mà vẫn giữ đúng phạm vi thống kê.",
    ),
    p(
      "Define a window partition, tie-breaking order and row frame, and distinguish known subtotals from complete balances.",
      "Chọn nhóm tính riêng, thứ tự khi trùng ngày và phạm vi dòng của cửa sổ; phân biệt tổng phần đã biết với số dư đầy đủ.",
    ),
  ],
  concepts: [
    {
      key: "subquery-result-shapes",
      after: "introduction",
      title: p(
        "Use a subquery for a value, a set, or existence",
        "Dùng truy vấn con để lấy giá trị, lấy tập dòng hoặc kiểm tra tồn tại",
      ),
      passage: [
        "DeBarros, Ch. 13: subqueries and correlated EXISTS",
        ch13 + "#L8-L131",
      ],
      focus: p(
        "Read the SELECT and EXISTS examples; identify the reference to the outer alias.",
        "Đọc các ví dụ SELECT và EXISTS; tìm chỗ tham chiếu bí danh của truy vấn bên ngoài.",
      ),
      theory: [
        [
          p(
            "Different positions require different result shapes",
            "Vị trí đặt truy vấn con quyết định dạng kết quả",
          ),
          p(
            "A subquery can supply rows in FROM, a comparison value in SELECT or WHERE, or an existence test. A scalar subquery returns one column and at most one row in PostgreSQL: no row is treated as NULL and more than one row is an error. A single aggregate without GROUP BY returns one row, though its value might be NULL. For example, amount > (SELECT AVG(amount) FROM payments WHERE status = 'posted') compares an amount with one overall average. If no posted amount is known, the comparison is UNKNOWN.",
            "Truy vấn con có thể cung cấp các dòng cho FROM, một giá trị để dùng trong SELECT hoặc WHERE, hay kết quả kiểm tra có dòng khớp không. Trong PostgreSQL, truy vấn con dạng một giá trị phải trả một cột và tối đa một dòng: không có dòng thì coi là NULL, nhiều dòng thì báo lỗi. Một hàm tổng hợp không có GROUP BY trả một dòng, nhưng giá trị vẫn có thể là NULL. Chẳng hạn, amount > (SELECT AVG(amount) FROM payments WHERE status = 'posted') so số tiền với một trung bình chung. Nếu chưa ghi số tiền cho bất kỳ giao dịch đã ghi sổ nào, phép so sánh cho kết quả chưa xác định.",
          ),
        ],
        [
          p(
            "EXISTS tests for a match without multiplying output rows",
            "EXISTS kiểm tra có dòng khớp mà không nhân số dòng kết quả",
          ),
          p(
            "A correlated subquery refers to the current outer row. WHERE EXISTS (SELECT 1 FROM payments p WHERE p.account_code = a.account_code AND p.status = 'posted') keeps an outer account if at least one eligible payment exists. Three matching payments still keep the account once. NOT EXISTS reverses that test. Do not replace it blindly with NOT IN: NULLs in the list can turn a non-match into UNKNOWN rather than TRUE.",
            "Truy vấn con tương quan dùng giá trị của dòng đang xét ở truy vấn bên ngoài. WHERE EXISTS (SELECT 1 FROM payments p WHERE p.account_code = a.account_code AND p.status = 'posted') giữ tài khoản nếu có ít nhất một giao dịch đã ghi sổ. Có ba dòng khớp thì tài khoản vẫn chỉ xuất hiện một lần. NOT EXISTS kiểm tra ngược lại. Đừng thay bằng NOT IN mà chưa kiểm tra dữ liệu: giá trị NULL trong danh sách có thể khiến trường hợp không khớp cho kết quả chưa xác định thay vì đúng.",
          ),
        ],
      ],
    },
    {
      key: "cte-stages-and-populations",
      after: "subquery-result-shapes",
      title: p(
        "Separate the population, metrics, and display with CTEs",
        "Dùng CTE để tách phạm vi dữ liệu, chỉ tiêu và phần hiển thị",
      ),
      passage: [
        "DeBarros, Ch. 13: WITH queries and reuse",
        ch13 + "#L177-L237",
      ],
      focus: p(
        "Trace which columns and rows a named intermediate query supplies.",
        "Xem từng truy vấn trung gian có tên cung cấp các cột và dòng nào.",
      ),
      companion: {
        passage: ["PostgreSQL 16: WITH queries", pgDocs("queries-with")],
        focus: p(
          "Read the nonrecursive SELECT example; recursive queries are not required here.",
          "Đọc ví dụ SELECT không đệ quy; bài này không yêu cầu truy vấn đệ quy.",
        ),
      },
      theory: [
        [
          p(
            "Name intermediary results by what they represent",
            "Đặt tên kết quả trung gian theo ý nghĩa",
          ),
          p(
            "A common table expression (CTE) names the result of a query inside one statement. For the ledger, posted means all eligible source entries, measured means those same entries with calculated columns, and the last SELECT decides what to display. The CTEs are not persistent tables. Their names document the intended grain and population; they do not promise that the database will save each stage separately or make it faster.",
            "Biểu thức bảng chung (CTE) đặt tên cho kết quả của một truy vấn trong phạm vi một câu lệnh. Trong bài sổ giao dịch, posted gồm tất cả bút toán đã ghi sổ, measured vẫn là các dòng đó nhưng có thêm cột tính toán, còn SELECT cuối quyết định hiển thị dòng nào. CTE không phải bảng lưu lâu dài. Tên CTE giúp đọc hiểu mỗi dòng đại diện cho gì và dữ liệu gồm những dòng nào; không bảo đảm hệ quản trị sẽ lưu riêng từng bước hay chạy nhanh hơn.",
          ),
        ],
        [
          p(
            "Filter population before measuring; filter display afterward",
            "Lọc phạm vi tính trước, lọc dòng hiển thị sau",
          ),
          p(
            "A window function sees rows remaining after WHERE and any grouping at its own query level. A posted-only rule therefore belongs before the ledger windows. The review flag is only a display rule: filtering it at the same level as LAG would make LAG find the previous flagged row rather than the previous posted row. To filter on a computed window value itself, calculate that value in a CTE or derived table and filter in the outer query.",
            "Hàm cửa sổ chỉ thấy các dòng còn lại sau WHERE và sau bước gộp nhóm nếu có, trong cùng cấp truy vấn. Vì vậy, điều kiện chỉ tính bút toán đã ghi sổ phải đặt trước hàm cửa sổ. Cờ rà soát chỉ quyết định dòng nào được xem: nếu lọc cờ ở cùng cấp với LAG, hàm sẽ tìm bút toán cần rà soát liền trước thay vì bút toán đã ghi sổ liền trước. Muốn lọc theo chính kết quả hàm cửa sổ, hãy tính giá trị trong CTE hoặc truy vấn con ở FROM rồi lọc ở truy vấn ngoài.",
          ),
        ],
      ],
    },
    {
      key: "window-grain-and-ties",
      after: "cte-stages-and-populations",
      title: p(
        "Keep detail rows and define an order within each account",
        "Giữ từng dòng chi tiết và xác định thứ tự trong từng tài khoản",
      ),
      passage: [
        "PostgreSQL 16: window functions tutorial",
        pgDocs("tutorial-window"),
      ],
      passageHeading: p(
        "Consult the PostgreSQL tutorial",
        "Đọc hướng dẫn PostgreSQL",
      ),
      focus: p(
        "Compare a grouped result, a partition aggregate, and an ordered partition.",
        "Phân biệt kết quả gộp nhóm, tổng theo từng nhóm trong cửa sổ và thứ tự tính trong nhóm.",
      ),
      theory: [
        [
          p(
            "GROUP BY reduces rows; a window adds a value to each row",
            "GROUP BY gộp dòng, còn hàm cửa sổ thêm giá trị cho từng dòng",
          ),
          p(
            "SELECT account_code, SUM(change_vnd) ... GROUP BY account_code returns one row per account. SUM(change_vnd) OVER (PARTITION BY account_code) repeats the account total on each detail row without removing its entry ID. Do not sum those repeated account totals to recover overall money; they appear once per detail row. A window without PARTITION BY uses one partition for all its input rows.",
            "SELECT account_code, SUM(change_vnd) ... GROUP BY account_code trả một dòng cho mỗi tài khoản. SUM(change_vnd) OVER (PARTITION BY account_code) lặp tổng của tài khoản trên từng dòng chi tiết mà vẫn giữ mã bút toán. Đừng cộng lại các tổng bị lặp này để tính tổng chung, vì mỗi tổng xuất hiện một lần trên mỗi dòng chi tiết. Nếu không có PARTITION BY, hàm cửa sổ coi mọi dòng đầu vào là một nhóm tính chung.",
          ),
        ],
        [
          p(
            "Define what previous means and break ties deliberately",
            "Nêu rõ thế nào là dòng liền trước và cách xếp khi trùng",
          ),
          p(
            "LAG(entry_id) returns the ID from the preceding row in the window order, or NULL for the first row of the partition. Booking date alone cannot order multiple entries on that date. Add entry_id only because this exercise defines that tie rule; in a real ledger, verify whether a posting sequence or event time is required. ORDER BY inside OVER controls calculations, whereas final ORDER BY controls the output display. ROW_NUMBER assigns a unique position; RANK shares the same rank among ties and leaves gaps. Choose the definition before choosing the function.",
            "LAG(entry_id) lấy mã bút toán của dòng liền trước theo thứ tự cửa sổ. Dòng đầu tiên trong mỗi tài khoản trả NULL. Chỉ dùng ngày ghi sổ thì chưa biết xếp thế nào khi có nhiều bút toán cùng ngày. Bài này quy định dùng thêm entry_id; với sổ thật, hãy kiểm tra có cần dùng số thứ tự ghi sổ hoặc thời điểm phát sinh không. ORDER BY trong OVER quyết định thứ tự tính, còn ORDER BY cuối quyết định thứ tự hiển thị. ROW_NUMBER đánh số riêng cho từng dòng; RANK cho các dòng đồng hạng cùng thứ hạng và bỏ qua hạng tiếp theo tương ứng. Chọn quy tắc trước khi chọn hàm.",
          ),
        ],
      ],
    },
    {
      key: "frames-and-missing-values",
      after: "window-grain-and-ties",
      title: p(
        "Choose a window frame and preserve unknown changes",
        "Chọn phạm vi tính cửa sổ và giữ khoản biến động chưa biết",
      ),
      passage: [
        "PostgreSQL 16: frames, peers, and LAG",
        pgDocs("functions-window"),
      ],
      passageHeading: p(
        "Consult the PostgreSQL reference",
        "Tra cứu tài liệu PostgreSQL",
      ),
      focus: p(
        "Check which functions depend on the frame and which use the ordered partition.",
        "Xem hàm nào dùng phạm vi dòng và hàm nào dựa vào thứ tự của cả nhóm.",
      ),
      theory: [
        [
          p(
            "Partition, order, and frame are separate choices",
            "Nhóm tính, thứ tự và phạm vi dòng là ba lựa chọn khác nhau",
          ),
          p(
            "A partition sets the boundary between accounts. The window ORDER BY gives the sequence. The frame chooses which rows in that sequence feed a window aggregate on this row. With an ORDER BY, the default frame also includes later peers that tie on all ordering keys. If you order only by date, the first entry on a date may already include all same-date changes. ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW says to stop at this physical position in the defined sequence. Use both a deterministic order and an explicit frame. LAG uses its partition order, not an aggregate's frame.",
            "PARTITION BY tách dữ liệu theo tài khoản. ORDER BY trong cửa sổ quy định thứ tự. Khung cửa sổ chọn các dòng trong thứ tự đó để đưa vào phép tổng hợp cho dòng hiện tại. Khi có ORDER BY, khung mặc định tính cả các dòng đứng sau nhưng trùng toàn bộ cột sắp xếp. Nếu chỉ xếp theo ngày, ngay dòng đầu trong ngày có thể đã tính các bút toán còn lại của ngày đó. ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW yêu cầu tính từ đầu đến đúng vị trí hiện tại trong thứ tự đã định. Hãy ghi rõ cả thứ tự lẫn khung tính. LAG dựa vào thứ tự trong nhóm, không dựa vào khung của hàm tổng hợp.",
          ),
        ],
        [
          p(
            "A running subtotal does not reconstruct a balance",
            "Tổng biến động lũy kế không tự cho biết số dư",
          ),
          p(
            "For each prefix of posted entries, SUM(change_vnd) adds known changes and returns NULL when none are known yet. COUNT(*) minus COUNT(change_vnd) counts missing changes over the same frame. An account with a zero known subtotal can still have missing changes. Even if no changes are missing, an ending balance requires a valid opening balance and full movement coverage; the lab deliberately does not supply a starting balance.",
            "Tính đến từng dòng đã ghi sổ, SUM(change_vnd) cộng các khoản đã biết và trả NULL nếu chưa biết khoản nào. COUNT(*) trừ COUNT(change_vnd) trong cùng khung cho biết số khoản còn thiếu. Tổng phần đã biết bằng 0 vẫn có thể đi kèm khoản chưa ghi. Ngay cả khi không thiếu khoản nào, muốn tính số dư cuối kỳ vẫn cần số dư đầu kỳ đúng và đủ biến động. Bài này không cung cấp số dư đầu kỳ.",
          ),
        ],
      ],
    },
  ],
  checks: [
    [
      p(
        "Write the existence predicate that keeps accounts with at least one posted entry. Would two matching entries duplicate the account?",
        "Viết điều kiện để giữ tài khoản có ít nhất một bút toán đã ghi sổ. Nếu có hai bút toán khớp thì tài khoản có bị lặp không?",
      ),
      p(
        "Use WHERE EXISTS (SELECT 1 FROM ledger_entries l WHERE l.account_code = a.account_code AND l.status = 'posted') with a as the outer account alias. The outer account is kept once, regardless of the number of matches.",
        "Dùng WHERE EXISTS (SELECT 1 FROM ledger_entries l WHERE l.account_code = a.account_code AND l.status = 'posted'), với a là bí danh tài khoản của truy vấn ngoài. Có bao nhiêu dòng khớp thì tài khoản bên ngoài vẫn chỉ được giữ một lần.",
      ),
    ],
    [
      p(
        "A report shows only refunds flagged for inspection. The previous row must be the previous approved refund. Where do the approval and inspection filters go?",
        "Báo cáo chỉ hiển thị khoản hoàn tiền được đánh dấu kiểm tra. Dòng liền trước phải là khoản hoàn tiền đã duyệt liền trước. Đặt hai điều kiện ở đâu?",
      ),
      p(
        "Filter to approved refunds in the input to LAG. Apply the inspection flag in the outer query, after the previous approved refund has been identified.",
        "Lọc khoản đã duyệt trước khi đưa vào LAG. Chỉ lọc cờ kiểm tra ở truy vấn ngoài, sau khi đã xác định khoản được duyệt liền trước.",
      ),
    ],
    [
      p(
        "Two entries have the same booking date. How do you stop the first entry's subtotal from including the second?",
        "Hai bút toán cùng ngày ghi sổ. Làm sao để tổng tại dòng đầu không tính cả dòng thứ hai?",
      ),
      p(
        "Add the agreed tie breaker to the window order, then specify ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW for the running sum. Final display sorting alone cannot fix the window.",
        "Thêm cột phá trùng theo quy tắc đã thống nhất vào thứ tự cửa sổ, rồi dùng ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW cho tổng lũy kế. Chỉ sắp xếp khi hiển thị không sửa được phép tính cửa sổ.",
      ),
    ],
    [
      p(
        "A posted ledger shows a zero known running change and one missing change. Can the report conclude that the actual balance did not change?",
        "Sổ cho thấy tổng biến động đã biết bằng 0 nhưng còn thiếu số tiền của một bút toán. Có thể kết luận số dư thực không đổi không?",
      ),
      p(
        "No. Only the known changes sum to zero; the missing item could change the net movement. To state an actual balance, establish both complete changes and the opening balance.",
        "Không. Chỉ phần đã biết cộng lại bằng 0; khoản còn thiếu có thể làm thay đổi biến động ròng. Muốn nêu số dư thực, phải có đủ các khoản biến động và số dư đầu kỳ.",
      ),
    ],
  ],
  reviewLinks: [
    ["DeBarros Ch. 13 exercises: subqueries and CTEs", ch13Exercises],
    [
      "DeBarros Listing 12-13: a cumulative interval with OVER",
      "https://github.com/anthonydb/practical-sql-2/blob/main/Chapter_12/Chapter_12.sql#L229-L235",
    ],
  ],
});

export const windowWorkshopSql = `WITH entries(account_code, booked_on, entry_id, change_vnd) AS (
    VALUES ('A', DATE '2024-03-01', 10, 100000),
           ('A', DATE '2024-03-01', 12, -25000),
           ('A', DATE '2024-03-02', 20, 40000),
           ('B', DATE '2024-03-01', 21, NULL),
           ('B', DATE '2024-03-02', 26, 0)
)
SELECT account_code, entry_id, change_vnd,
       SUM(change_vnd) OVER (PARTITION BY account_code) AS account_total,
       SUM(change_vnd) OVER (PARTITION BY account_code ORDER BY booked_on) AS through_date,
       SUM(change_vnd) OVER (
          PARTITION BY account_code ORDER BY booked_on, entry_id
          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS through_entry
FROM entries
ORDER BY account_code, booked_on, entry_id;`;

export const groupedWorkshopSelect = `SELECT account_code, SUM(change_vnd) AS account_total
FROM entries
GROUP BY account_code
ORDER BY account_code;`;

const accountPracticeSource = `WITH accounts(code) AS (VALUES ('A'), ('B'), ('C')),
     entries(code, status) AS (VALUES ('A', 'posted'), ('A', 'posted'),
                                    ('B', 'pending'), (NULL, 'posted'))`;
export const existsWorkshopSql = `${accountPracticeSource}
SELECT a.code
FROM accounts AS a
WHERE EXISTS (SELECT 1 FROM entries AS e
              WHERE e.code = a.code AND e.status = 'posted')
ORDER BY a.code;`;
export const joinWorkshopSql = `${accountPracticeSource}
SELECT a.code
FROM accounts AS a
JOIN entries AS e ON e.code = a.code AND e.status = 'posted'
ORDER BY a.code;`;

function existsWorkshopBody(lang: 0 | 1) {
  return [
    p(
      "## Check which accounts have a posted entry",
      "## Kiểm tra tài khoản nào có bút toán đã ghi sổ",
    )[lang],
    p(
      "The accounts list has one row per account. The synthetic entries list has two posted rows for A, one pending row for B, no row for C, and one posted row with no assigned account. In PostgreSQL, run each query separately and compare account codes and row counts.",
      "Danh mục có một dòng cho mỗi tài khoản. Dữ liệu giả lập có hai bút toán đã ghi sổ ở A, một bút toán đang chờ ở B, không có bút toán cho C và một bút toán đã ghi sổ nhưng chưa có mã tài khoản. Trên PostgreSQL, hãy chạy riêng từng truy vấn rồi so sánh mã tài khoản và số dòng.",
    )[lang],
    sqlFence(existsWorkshopSql),
    sqlFence(joinWorkshopSql),
    p(
      "Change EXISTS to NOT EXISTS in the first query and run again. Which accounts should appear? Compare it with using a NOT IN subquery that returns the codes of posted entries, including NULL.",
      "Đổi EXISTS thành NOT EXISTS trong truy vấn thứ nhất rồi chạy lại. Tài khoản nào phải xuất hiện? So sánh với cách dùng NOT IN trên truy vấn con trả mã của các bút toán đã ghi sổ, kể cả NULL.",
    )[lang],
    "::reading-answer",
    p(
      "EXISTS returns A once because at least one matching posted row exists. JOIN returns A twice because there are two matching pairs. NOT EXISTS returns B and C. With WHERE a.code NOT IN (SELECT e.code FROM entries e WHERE e.status = 'posted'), the right-hand list includes A and NULL. A is excluded by its match; B and C are excluded because comparing against the list gives UNKNOWN, not TRUE. The NULL-coded entry should be audited separately rather than assigned to B or C.",
      "EXISTS trả A một lần vì có ít nhất một bút toán đã ghi sổ khớp. JOIN trả A hai lần vì có hai cặp khớp. NOT EXISTS trả B và C. Với WHERE a.code NOT IN (SELECT e.code FROM entries e WHERE e.status = 'posted'), danh sách bên phải có A và NULL. A bị loại vì có mã khớp; B và C cũng bị loại vì kết quả kiểm tra là chưa xác định chứ không phải đúng. Cần kiểm tra riêng bút toán chưa có mã tài khoản, không tự gán cho B hay C.",
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

function workshopBody(lang: 0 | 1) {
  return [
    p(
      "## Compare three sums over the same ledger rows",
      "## So sánh ba cách tính tổng trên cùng sổ giao dịch",
    )[lang],
    p(
      "Run this query in a PostgreSQL practice database. The sample is embedded and already restricted to posted entries. No earlier files or setup are needed.",
      "Chạy truy vấn này trong cơ sở dữ liệu PostgreSQL thực hành. Dữ liệu mẫu nằm trong câu lệnh và chỉ gồm bút toán đã ghi sổ. Không cần tệp hay bảng từ bài trước.",
    )[lang],
    sqlFence(windowWorkshopSql),
    p(
      "1. Compare the three totals on entries 10 and 12. Explain why through_date is the same for both even though the ledger order distinguishes the entries.\n2. For account B, explain why the first through_entry is NULL but the next is zero.\n3. Replace the last SELECT with a GROUP BY account_code that returns one total per account. Run it and explain which details disappeared.",
      "1. So sánh ba cột tổng của bút toán 10 và 12. Vì sao through_date bằng nhau ở hai dòng dù chúng có thứ tự khác nhau trong sổ?\n2. Với tài khoản B, giải thích vì sao through_entry ở dòng đầu là NULL nhưng sang dòng tiếp theo lại bằng 0.\n3. Thay SELECT cuối bằng truy vấn GROUP BY account_code để lấy một tổng cho mỗi tài khoản. Chạy thử và nêu những chi tiết không còn trong kết quả.",
    )[lang],
    "::reading-answer",
    p(
      "Both A rows repeat the account total, 115,000 VND, and share the end-of-date subtotal, 75,000 VND. The row frame shows 100,000 at entry 10 and 75,000 at entry 12. B begins with an unknown amount, so its running known subtotal begins at NULL and becomes zero only when a recorded zero appears. This does not turn the unknown into zero. Grouping gives one row for A and one for B; it removes IDs and the progression within an account.",
      "Hai dòng đầu của A cùng lặp tổng tài khoản 115.000 đồng và cùng có tổng đến hết ngày là 75.000 đồng. Nếu tính đến từng dòng, bút toán 10 có 100.000 đồng và bút toán 12 có 75.000 đồng. Tài khoản B bắt đầu bằng khoản chưa biết số tiền nên tổng phần đã biết là NULL; tổng chỉ thành 0 khi gặp khoản thực sự được ghi bằng 0. Khoản chưa biết vẫn chưa biết. Nếu GROUP BY, kết quả chỉ còn một dòng cho A và một dòng cho B; không còn mã bút toán hay diễn biến trong từng tài khoản.",
    )[lang],
    sqlFence(groupedWorkshopSelect),
    "::end-reading-answer",
  ].join("\n\n");
}

export const sqlWindowUnit = {
  id: chapter.id,
  title: chapter.title,
  titleVi: chapter.titleVi,
  lessons: [
    chapter.opening,
    ...chapter.concepts,
    {
      key: "compare-exists-and-joins",
      title: "Compare EXISTS, NOT EXISTS, and a join",
      titleVi: "So sánh EXISTS, NOT EXISTS và phép nối",
      type: "LESSON_WORKSHOP" as const,
      estimatedMinutes: 12,
      content: existsWorkshopBody(0),
      contentVi: existsWorkshopBody(1),
    },
    {
      key: "compare-window-frames",
      title: "Compare account, date, and entry totals",
      titleVi: "So sánh tổng theo tài khoản, theo ngày và theo từng bút toán",
      type: "LESSON_WORKSHOP" as const,
      estimatedMinutes: 18,
      content: workshopBody(0),
      contentVi: workshopBody(1),
    },
    sqlWindowLab,
    chapter.practice,
  ],
};
