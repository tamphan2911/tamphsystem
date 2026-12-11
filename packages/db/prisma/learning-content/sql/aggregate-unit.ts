import { p } from "../textbook-path/model";
import { sqlAggregateLab } from "./aggregate-lab";
import { pgDocs, sqlChapter, sqlFence } from "./model";

const bookCode = "https://github.com/anthonydb/practical-sql-2/blob/main/";
const exercises = bookCode + "Try_It_Yourself/Try_It_Yourself.sql";

const chapter = sqlChapter({
  key: "aggregation-and-quality",
  title: p(
    "Aggregation and data quality",
    "Tổng hợp và kiểm tra chất lượng dữ liệu",
  ),
  bookRange: p(
    "Practical SQL, 2nd edition, Chapters 6, 9, and 11: arithmetic, grouping, and descriptive statistics.",
    "Practical SQL, ấn bản thứ hai, chương 6, 9 và 11: phép tính, tổng hợp theo nhóm và thống kê mô tả.",
  ),
  map: p(
    "First define the unit of a summary row and the population it describes. Then use counts and totals to expose missing amounts. Compare weighted rates and statistics before building a payment report.",
    "Trước hết, xác định mỗi dòng tổng hợp đại diện cho nhóm nào và gồm những giao dịch nào. Sau đó, dùng số đếm và tổng để phát hiện số tiền còn thiếu. Cuối cùng, phân biệt các cách tính tỷ lệ và thống kê trước khi lập báo cáo giao dịch.",
  ),
  outcomes: [
    p(
      "Declare the grain, then distinguish row eligibility from group inclusion.",
      "Xác định cấp tổng hợp, rồi phân biệt điều kiện chọn giao dịch với điều kiện giữ nhóm.",
    ),
    p(
      "Use counts, conditional counts and nullable totals to report what is known and what is missing.",
      "Dùng số đếm, số đếm có điều kiện và tổng có thể là NULL để báo rõ phần đã biết và phần còn thiếu.",
    ),
    p(
      "Choose a denominator and explain what an average, median or coverage rate does not show.",
      "Chọn mẫu số phù hợp và giải thích điều mà số trung bình, trung vị hay tỷ lệ có số tiền không cho biết.",
    ),
  ],
  concepts: [
    {
      key: "group-grain-and-filters",
      after: "introduction",
      title: p(
        "Set the report grain and filter in the right order",
        "Chọn cấp tổng hợp và đặt điều kiện lọc đúng chỗ",
      ),
      passage: [
        "DeBarros, Ch. 9: GROUP BY and HAVING examples",
        bookCode + "Chapter_09/Chapter_09.sql",
      ],
      focus: p(
        "Read a grouping query as two decisions: who enters, then which groups are shown.",
        "Đọc truy vấn theo hai quyết định: giao dịch nào được tính, rồi nhóm nào được đưa vào báo cáo.",
      ),
      companion: {
        passage: [
          "PostgreSQL 16: aggregate functions tutorial",
          pgDocs("tutorial-agg"),
        ],
        focus: p(
          "Compare the WHERE, GROUP BY and HAVING examples.",
          "So sánh các ví dụ dùng WHERE, GROUP BY và HAVING.",
        ),
      },
      theory: [
        [
          p(
            "One input row need not equal one output row",
            "Một dòng nguồn không nhất thiết tạo một dòng kết quả",
          ),
          p(
            "An aggregate reduces a set of rows to one value. GROUP BY builds one set per distinct combination of the group columns. If a report needs one row per region and channel, group by both. Grouping by channel alone pools regions; grouping by payment ID keeps each payment separate. Select the keys and aggregates, not a random detail value. SQLite may accept an ungrouped detail column in some cases; that does not make its result meaningful or valid in PostgreSQL.",
            "Hàm tổng hợp lấy nhiều dòng và trả về một giá trị. GROUP BY gom dòng theo từng tổ hợp giá trị của các cột được chọn. Báo cáo cần một dòng cho mỗi cặp vùng và kênh thì phải gộp theo cả hai. Chỉ dùng kênh sẽ trộn các vùng; thêm mã giao dịch lại tách riêng từng giao dịch. Trong SELECT, lấy cột dùng để gộp và kết quả tổng hợp, không lấy tùy ý một cột chi tiết. SQLite đôi khi chấp nhận cột chi tiết không có trong GROUP BY, nhưng giá trị trả về chưa chắc có ý nghĩa và cách viết đó có thể không chạy trên PostgreSQL.",
          ),
        ],
        [
          p(
            "WHERE and HAVING answer different questions",
            "WHERE và HAVING trả lời hai câu hỏi khác nhau",
          ),
          p(
            "WHERE filters individual input rows before grouping. HAVING tests each aggregate group after the counts or totals are formed. WHERE status = 'posted' decides which payments count; HAVING COUNT(*) >= 3 decides which resulting groups appear. Use ORDER BY separately to control display order. The threshold omits small groups; it does not turn their amounts into zero.",
            "WHERE lọc từng dòng trước khi gộp. HAVING lọc các nhóm sau khi đã tính số đếm hoặc tổng. WHERE status = 'posted' xác định giao dịch nào được tính; HAVING COUNT(*) >= 3 xác định nhóm nào được hiển thị. Dùng ORDER BY riêng nếu cần sắp xếp. Ngưỡng ba giao dịch chỉ làm nhóm nhỏ không xuất hiện, không có nghĩa số tiền trong nhóm bằng 0.",
          ),
        ],
      ],
    },
    {
      key: "count-and-missing-amounts",
      after: "group-grain-and-filters",
      title: p(
        "Count rows, known amounts, and recorded zeros",
        "Đếm giao dịch, số tiền đã ghi và số tiền bằng 0",
      ),
      passage: [
        "PostgreSQL 16: general-purpose aggregate functions",
        pgDocs("functions-aggregate") + "#FUNCTIONS-AGGREGATE-TABLE",
      ],
      passageHeading: p(
        "Consult the PostgreSQL reference",
        "Tra cứu tài liệu PostgreSQL",
      ),
      focus: p(
        "Check the input to each aggregate and its result when every amount is NULL.",
        "Xem từng hàm tổng hợp dùng giá trị nào và trả gì nếu cả nhóm đều thiếu số tiền.",
      ),
      theory: [
        [
          p("Match the count to the question", "Chọn hàm đếm theo câu hỏi"),
          p(
            "After filtering the payment table, COUNT(*) counts every eligible payment. COUNT(amount_vnd) counts rows with known amounts, including zero. Their difference counts missing amounts. To count only zeros, use COUNT(CASE WHEN amount_vnd = 0 THEN 1 END): a nonzero or NULL amount yields NULL from CASE and is not counted. Adding ELSE 0 would make every row count because 0 is not NULL.",
            "Sau khi lọc bảng giao dịch, COUNT(*) đếm mọi giao dịch thỏa điều kiện. COUNT(amount_vnd) chỉ đếm giao dịch có số tiền, kể cả số 0. Lấy hai số đếm trừ nhau sẽ biết bao nhiêu giao dịch còn thiếu số tiền. Để chỉ đếm số 0, dùng COUNT(CASE WHEN amount_vnd = 0 THEN 1 END). Nếu số tiền khác 0 hoặc là NULL, CASE trả NULL nên dòng đó không được đếm. Nếu thêm ELSE 0, COUNT sẽ đếm cả những dòng đó vì 0 không phải NULL.",
          ),
        ],
        [
          p(
            "A known subtotal is not necessarily the full total",
            "Tổng phần đã biết chưa chắc là tổng của cả nhóm",
          ),
          p(
            "SUM(amount_vnd) skips NULL. When no value contributes, it returns NULL, unlike a sum of actual zeros. Leave that distinction visible and report the coverage beside the sum. SUM(DISTINCT amount_vnd) is not a de-duplication rule for payments: two different IDs can have the same amount. Investigate duplicates by their source identity, not by the number you intend to add.",
            "SUM(amount_vnd) bỏ qua NULL. Khi không có số tiền nào để cộng, SUM trả NULL, khác với trường hợp cộng các số 0 thật. Giữ nguyên sự khác biệt đó và báo kèm tỷ lệ giao dịch có số tiền. Không dùng SUM(DISTINCT amount_vnd) để xử lý giao dịch trùng: hai mã giao dịch khác nhau vẫn có thể cùng số tiền. Kiểm tra trùng theo mã ở nguồn, không theo giá trị cần cộng.",
          ),
        ],
      ],
    },
    {
      key: "coverage-and-denominators",
      after: "count-and-missing-amounts",
      title: p(
        "Use the right denominator for coverage",
        "Chọn đúng mẫu số khi tính tỷ lệ có số tiền",
      ),
      passage: [
        "DeBarros, Ch. 6: arithmetic, percentages and integer division",
        bookCode + "Chapter_06/Chapter_06.sql",
      ],
      focus: p(
        "Work out what a percentage measures and when division truncates.",
        "Xác định tỷ lệ đang đo điều gì và lúc nào phép chia bỏ phần lẻ.",
      ),
      theory: [
        [
          p(
            "Define the denominator in words before writing SQL",
            "Nói rõ mẫu số trước khi viết SQL",
          ),
          p(
            "For amount coverage among posted payments, the numerator is posted payments with a recorded amount, and the denominator is all posted payments. A basis point is one hundredth of a percentage point. To report whole basis points, use COUNT(amount_vnd) * 10000 / COUNT(*) with integer operands and truncate. For a decimal percentage in PostgreSQL, use 100.0 * COUNT(amount_vnd) / NULLIF(COUNT(*), 0). NULLIF makes an empty overall population undefined instead of a division error. The grouped lab has no zero-count group because HAVING requires at least three rows.",
            "Tỷ lệ có số tiền trong các giao dịch đã ghi sổ lấy số giao dịch đã ghi sổ có số tiền chia cho toàn bộ giao dịch đã ghi sổ. Một điểm cơ bản bằng một phần trăm của một điểm phần trăm. Để lấy số nguyên điểm cơ bản, dùng COUNT(amount_vnd) * 10000 / COUNT(*) với các toán hạng nguyên và bỏ phần lẻ. Để ra tỷ lệ phần trăm có phần lẻ trong PostgreSQL, dùng 100.0 * COUNT(amount_vnd) / NULLIF(COUNT(*), 0). NULLIF giúp trả NULL khi tính tỷ lệ chung cho tập rỗng, thay vì lỗi chia cho 0. Trong bài thực hành, HAVING yêu cầu ít nhất ba dòng nên không có nhóm nào có mẫu số 0.",
          ),
        ],
        [
          p(
            "A percentage for a typical group is not an overall percentage",
            "Tỷ lệ trung bình theo nhóm khác tỷ lệ chung theo giao dịch",
          ),
          p(
            "Suppose one channel has 2 known amounts out of 2 payments and another has 30 out of 100. Averaging the channel rates equally gives 65%; it answers a question about channels. Across all payments the rate is 32/102, about 31.37%; it answers a question about individual payments. To combine published group data, add unrounded numerators and denominators before dividing. If small groups are hidden, state whether the overall rate still includes them.",
            "Giả sử một kênh có 2 trên 2 giao dịch ghi số tiền, kênh khác có 30 trên 100. Trung bình hai tỷ lệ, với mỗi kênh có trọng số như nhau, là 65%; kết quả này mô tả các kênh. Trong toàn bộ giao dịch, tỷ lệ là 32/102, khoảng 31,37%; đây mới là tỷ lệ của từng giao dịch xét chung. Khi gộp từ bảng tổng hợp, hãy cộng số đếm ở tử và mẫu rồi mới chia, không tính từ tỷ lệ đã làm tròn. Nếu ẩn các nhóm nhỏ, ghi rõ tỷ lệ chung có tính chúng hay không.",
          ),
        ],
      ],
    },
    {
      key: "mean-median-and-outliers",
      after: "coverage-and-denominators",
      title: p(
        "Interpret averages and medians when amounts are incomplete",
        "Đọc số trung bình và trung vị khi còn thiếu số tiền",
      ),
      passage: [
        "DeBarros, Ch. 11: descriptive statistics and percentiles",
        bookCode + "Chapter_11/Chapter_11.sql",
      ],
      focus: p(
        "Compare how a mean and a percentile respond to a large recorded amount.",
        "So sánh phản ứng của số trung bình và phân vị khi xuất hiện một khoản tiền lớn.",
      ),
      theory: [
        [
          p(
            "An average describes the observed values",
            "Số trung bình mô tả phần đã quan sát",
          ),
          p(
            "AVG(amount_vnd) divides the sum by the number of known amounts, not by the number of posted payments. It can be pulled upward by one large amount. Replacing missing values with zero makes a different assumption and changes the statistic. If a channel tends to omit amounts on larger purchases, the observed average can differ systematically from the true average even when many amounts are recorded.",
            "AVG(amount_vnd) lấy tổng chia cho số giao dịch có số tiền, không phải toàn bộ giao dịch đã ghi sổ. Một giao dịch lớn có thể kéo số trung bình lên. Gán số tiền thiếu bằng 0 là đưa vào một giả định khác và sẽ đổi kết quả. Nếu một kênh hay thiếu số tiền ở các giao dịch lớn, trung bình từ dữ liệu đã ghi có thể lệch so với trung bình thật, dù tỷ lệ có số tiền khá cao.",
          ),
        ],
        [
          p(
            "The median describes the middle, not total exposure",
            "Trung vị cho biết vị trí giữa, không cho biết tổng số tiền",
          ),
          p(
            "After sorting known values, the continuous median is the middle value for an odd count and the midpoint of the two middle values for an even count. PostgreSQL expresses it as percentile_cont(0.5) WITHIN GROUP (ORDER BY amount_vnd); it can return an amount not present in any row. Unlike a mean it depends on positions, so increasing an already largest value may not move it. Keep the total and coverage when those are part of the decision; the median does not replace them.",
            "Sau khi xếp các số tiền đã biết theo thứ tự, trung vị liên tục là giá trị đứng giữa nếu số quan sát lẻ, hoặc trung bình của hai giá trị giữa nếu số quan sát chẵn. Trong PostgreSQL, viết percentile_cont(0.5) WITHIN GROUP (ORDER BY amount_vnd); kết quả có thể không trùng số tiền của giao dịch nào. Khác với số trung bình, trung vị dựa vào vị trí nên tăng thêm giá trị vốn đã lớn nhất có thể không làm trung vị thay đổi. Nếu quyết định cần cả tổng tiền và tỷ lệ có số tiền, vẫn phải báo các chỉ tiêu đó; trung vị không thay thế được.",
          ),
        ],
      ],
    },
  ],
  checks: [
    [
      p(
        "Where should the posted-status condition and the minimum of three posted rows go? Write the two clauses.",
        "Đặt điều kiện đã ghi sổ và ngưỡng ít nhất ba giao dịch ở đâu? Hãy viết hai mệnh đề.",
      ),
      p(
        "Use WHERE status = 'posted' before grouping and HAVING COUNT(*) >= 3 afterward. HAVING COUNT(amount_vnd) >= 3 would test a different rule.",
        "Dùng WHERE status = 'posted' trước khi gộp và HAVING COUNT(*) >= 3 sau khi gộp. HAVING COUNT(amount_vnd) >= 3 lại kiểm ngưỡng theo số giao dịch có số tiền.",
      ),
    ],
    [
      p(
        "Why is COUNT(CASE WHEN amount_vnd = 0 THEN 1 ELSE 0 END) unreliable for counting zeros? Rewrite it.",
        "Vì sao COUNT(CASE WHEN amount_vnd = 0 THEN 1 ELSE 0 END) không đếm đúng số giao dịch có số tiền bằng 0? Hãy viết lại.",
      ),
      p(
        "Remove ELSE 0. Other rows then yield NULL, which COUNT skips. A recorded zero evaluates the condition as true.",
        "Bỏ ELSE 0. Những dòng còn lại trả NULL nên COUNT không đếm. Dòng có số tiền đã ghi đúng bằng 0 thỏa điều kiện.",
      ),
    ],
    [
      p(
        "A report already has recorded_count and posted_count by channel. Write a PostgreSQL expression for overall decimal coverage, with an undefined result when no payments are included.",
        "Bảng tổng hợp có recorded_count và posted_count theo kênh. Viết biểu thức PostgreSQL tính tỷ lệ phần trăm chung có phần lẻ, trả NULL nếu không có giao dịch.",
      ),
      p(
        "Use 100.0 * SUM(recorded_count) / NULLIF(SUM(posted_count), 0). This includes only the channel rows supplied to the expression, so reconcile them against the intended population.",
        "Dùng 100.0 * SUM(recorded_count) / NULLIF(SUM(posted_count), 0). Biểu thức chỉ tính các dòng kênh được đưa vào; hãy đối chiếu xem chúng đã bao phủ đúng tập giao dịch cần báo cáo chưa.",
      ),
    ],
    [
      p(
        "A report says the median observed payment is stable. What two other measures would you ask for before judging payment coverage and total value?",
        "Báo cáo cho thấy trung vị của các số tiền đã ghi khá ổn định. Cần thêm hai chỉ tiêu nào để nhận xét về dữ liệu thiếu và tổng số tiền?",
      ),
      p(
        "Ask for the known subtotal and the count of recorded amounts relative to all eligible payments. The subtotal may be incomplete; a stable median says nothing about that missing share.",
        "Xem tổng các số tiền đã biết và số giao dịch có số tiền so với toàn bộ giao dịch đủ điều kiện. Tổng có thể chưa đầy đủ; trung vị ổn định không cho biết còn thiếu bao nhiêu giao dịch.",
      ),
    ],
  ],
  reviewLinks: [
    [
      "DeBarros Ch. 9 exercises: grouping and summaries",
      exercises + "#L481-L617",
    ],
    [
      "DeBarros Ch. 11 exercises: descriptive statistics",
      exercises + "#L675-L740",
    ],
  ],
});

export const aggregateWorkshopSql = `WITH readings(batch, amount_vnd) AS (
    VALUES ('before', 100000), ('before', 140000), ('before', 160000),
           ('before', 200000), ('before', NULL),
           ('after', 100000), ('after', 140000), ('after', 160000),
           ('after', 1200000), ('after', NULL)
)
SELECT batch, COUNT(*) AS payment_count, COUNT(amount_vnd) AS recorded_count,
       SUM(amount_vnd) AS known_total_vnd, ROUND(AVG(amount_vnd), 0) AS mean_vnd,
       percentile_cont(0.5) WITHIN GROUP (ORDER BY amount_vnd) AS median_vnd
FROM readings
GROUP BY batch
ORDER BY CASE batch WHEN 'before' THEN 1 ELSE 2 END;`;

function workshopBody(lang: 0 | 1) {
  return [
    p(
      "## Check the effect of a large payment",
      "## Kiểm tra ảnh hưởng của một khoản tiền lớn",
    )[lang],
    p(
      "In a PostgreSQL practice database, run the whole query below. WITH readings just names the embedded sample; no earlier table is needed. Look at the five transactions in each group. The two batches are identical except that the largest recorded amount rises from 200,000 to 1,200,000 VND. One amount is missing in each batch.",
      "Trong cơ sở dữ liệu PostgreSQL thực hành, chạy cả truy vấn bên dưới. WITH readings chỉ đặt tên cho dữ liệu mẫu trong câu lệnh; không cần bảng từ bài trước. Mỗi nhóm có năm giao dịch. Hai nhóm giống nhau, trừ khoản đã ghi lớn nhất tăng từ 200.000 lên 1.200.000 đồng. Mỗi nhóm có một giao dịch chưa ghi số tiền.",
    )[lang],
    sqlFence(aggregateWorkshopSql),
    p(
      "1. Use the two count columns to check the share of recorded amounts. Compare the known total, mean and median. Which statistics change, and why?\n2. Replace both NULLs with 0 and run again. Compare with the original report. Would you make that replacement if the actual amounts were unknown?",
      "1. Dựa vào hai cột số đếm để kiểm tra tỷ lệ giao dịch có số tiền. So sánh tổng đã biết, trung bình và trung vị. Chỉ tiêu nào thay đổi, vì sao?\n2. Thay cả hai giá trị NULL bằng 0 rồi chạy lại. So với kết quả ban đầu. Nếu thực sự chưa biết số tiền, em có nên thay như vậy không?",
    )[lang],
    "::reading-answer",
    p(
      "Four of five amounts are known in each original batch. The known total rises from 600,000 to 1,600,000 VND and the mean from 150,000 to 400,000 VND; both depend on the largest amount. The middle two known amounts stay at 140,000 and 160,000 VND, making the median 150,000 in both batches. Replacing NULL with zero makes both batches report all five amounts as known, leaves the sums unchanged, lowers the means to 120,000 and 320,000 and moves both medians to 140,000. That substitution claims evidence you do not have.",
      "Ban đầu, mỗi nhóm có bốn trên năm giao dịch ghi số tiền. Tổng phần đã biết tăng từ 600.000 lên 1.600.000 đồng và trung bình tăng từ 150.000 lên 400.000 đồng vì cả hai đều chịu ảnh hưởng của khoản lớn nhất. Hai giá trị ở giữa vẫn là 140.000 và 160.000 đồng nên trung vị của cả hai nhóm là 150.000 đồng. Điền 0 vào chỗ thiếu làm báo cáo tưởng cả năm số tiền đã được ghi. Tổng không đổi, nhưng trung bình giảm còn 120.000 và 320.000 đồng, còn cả hai trung vị giảm xuống 140.000 đồng. Không nên điền như vậy khi chưa có số tiền thực tế.",
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

const workshop = {
  key: "compare-observed-statistics",
  title: "Compare the mean and median in PostgreSQL",
  titleVi: "So sánh số trung bình và trung vị trên PostgreSQL",
  type: "LESSON_WORKSHOP" as const,
  estimatedMinutes: 18,
  content: workshopBody(0),
  contentVi: workshopBody(1),
};

export const sqlAggregateUnit = {
  id: chapter.id,
  title: chapter.title,
  titleVi: chapter.titleVi,
  lessons: [
    chapter.opening,
    ...chapter.concepts,
    workshop,
    sqlAggregateLab,
    chapter.practice,
  ],
};
