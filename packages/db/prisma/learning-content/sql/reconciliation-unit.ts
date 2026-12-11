import { p } from "../textbook-path/model";
import { pgDocs, sqlBook, sqlChapter, sqlMaterials } from "./model";

export const sqlReconciliationId = "sql-reconciliation";
export const sqlCapstoneId = `${sqlReconciliationId}-capstone`;
const resource = (name: string, lang: 0 | 1) =>
  `${sqlMaterials}/${name}-${lang === 0 ? "en" : "vi"}.sql`;

const chapter = sqlChapter({
  key: "reconciliation",
  title: p("Settlement reconciliation", "Đối soát thanh toán"),
  bookRange: p(
    "Practical SQL, 2nd edition, Chapter 20 for communicating a data finding, with Chapters 7, 9, and 12–13 as technical references.",
    "Practical SQL, ấn bản thứ hai, chương 20 về trình bày phát hiện từ dữ liệu; dùng lại kỹ thuật ở chương 7, 9 và 12–13.",
  ),
  map: p(
    "Define a comparable grain and cutoff, reconcile the population, then separate observed differences from outcomes you cannot determine. Validate the method on a small batch before analyzing the capstone data.",
    "Xác định cấp dữ liệu và mốc chốt có thể so sánh, đối chiếu phạm vi rồi tách sai khác quan sát được khỏi những trường hợp chưa đủ thông tin. Thử phương pháp trên lô nhỏ trước khi phân tích dữ liệu bài tổng hợp.",
  ),
  outcomes: [
    p(
      "Build a daily report without multiplying rows or dropping unmatched keys.",
      "Lập báo cáo theo ngày mà không nhân dòng hoặc làm mất khóa chỉ có ở một nguồn.",
    ),
    p(
      "Explain reconciliation gaps with counts, known subtotals, and missing-data evidence.",
      "Giải thích phần chưa khớp bằng số đếm, tổng phần đã biết và bằng chứng về dữ liệu thiếu.",
    ),
    p(
      "Hand off runnable SQL, observed results, and a qualified recommendation.",
      "Bàn giao câu SQL chạy được, kết quả quan sát được và kiến nghị có nêu giới hạn.",
    ),
  ],
  concepts: [
    {
      key: "control-grain-and-exceptions",
      after: "introduction",
      title: p(
        "Reconcile identical keys and report unknowns separately",
        "Đối soát theo cùng khóa và báo riêng phần chưa biết",
      ),
      passage: [
        "PostgreSQL 16: joins and unmatched rows",
        pgDocs("queries-table-expressions") + "#QUERIES-JOIN",
      ],
      passageHeading: p(
        "Consult the PostgreSQL reference",
        "Tra cứu tài liệu PostgreSQL",
      ),
      focus: p(
        "Check what FULL OUTER JOIN preserves and how USING merges the join keys.",
        "Xem FULL OUTER JOIN giữ những dòng nào và USING gộp các cột khóa ra sao.",
      ),
      theory: [
        [
          p(
            "Compare like with like before comparing amounts",
            "So cùng đối tượng, cùng kỳ trước khi so số tiền",
          ),
          p(
            "The bank extract has one row per region, branch code and local settlement date. The ledger has one row per entry. Filter eligible posted entries by the local month's actual boundaries, derive the local day, then aggregate to the bank grain. Use all three key components. Equal branch codes in different regions are not the same branch. A full outer join of the summaries preserves ledger-only and bank-only keys. The branch directory validates identities; it does not create rows for every day.",
            "Sao kê tổng hợp có một dòng cho mỗi vùng, mã chi nhánh và ngày quyết toán theo giờ địa phương. Sổ có một dòng cho mỗi bút toán. Hãy lọc bút toán đã ghi sổ theo hai mốc thực của tháng, xác định ngày địa phương rồi gộp cho cùng cấp với sao kê. Dùng đủ ba thành phần khóa; mã chi nhánh trùng ở hai vùng không phải cùng chi nhánh. Nối ngoài đầy đủ giữa hai bảng tổng hợp giữ cả khóa chỉ có ở sổ lẫn khóa chỉ có ở ngân hàng. Danh mục chi nhánh dùng để kiểm mã, không dùng để sinh dòng cho mọi ngày.",
          ),
        ],
        [
          p(
            "Missing evidence is not a measured discrepancy",
            "Thiếu bằng chứng không phải là đã đo được sai lệch",
          ),
          p(
            "A missing posting time prevents assigning a posted entry to a period. Keep a separate count and list of those IDs. A known posting time with an unknown amount still contributes to its daily entry count. If both sources cover the day but the ledger amount is incomplete, a known ledger subtotal cannot be subtracted from the bank total and presented as the full discrepancy. Even when the amounts match, counts can disagree; identical totals alone cannot release the report.",
            "Thiếu thời điểm ghi sổ khiến chưa thể xếp bút toán vào kỳ. Hãy đếm và liệt kê riêng các mã đó. Nếu đã biết thời điểm nhưng thiếu số tiền, bút toán vẫn được tính vào số đếm trong ngày. Khi hai nguồn cùng có dữ liệu cho ngày đó nhưng sổ còn thiếu số tiền, không thể lấy tổng ngân hàng trừ tổng phần đã biết của sổ rồi gọi đó là sai lệch đầy đủ. Ngay cả nếu tổng tiền bằng nhau, số đếm vẫn có thể khác; chỉ nhìn tổng không đủ căn cứ để chốt báo cáo.",
          ),
        ],
      ],
    },
    {
      key: "reproducible-handoff",
      after: "control-grain-and-exceptions",
      title: p(
        "Verify the controls and explain what remains unresolved",
        "Kiểm chứng số liệu đối chiếu và nêu phần chưa giải quyết",
      ),
      passage: [
        "Practical SQL, 2nd edition: Chapter 20, Telling Your Data's Story",
        sqlBook.page,
      ],
      focus: p(
        "Use the communication chapter to turn a result into a qualified handoff, not as a source of the synthetic data.",
        "Dùng chương về trình bày phát hiện để viết bản bàn giao có nêu giới hạn; bộ dữ liệu giả lập không lấy từ sách.",
      ),
      theory: [
        [
          p(
            "Reconcile populations independently of the report join",
            "Đối chiếu phạm vi bằng truy vấn độc lập với phép nối",
          ),
          p(
            "Count all posted ledger rows and check that in-period plus outside-period plus missing-time equals that total. Then compare the sum of daily ledger counts in the report with the independent in-period count. Check the in-period bank key count independently as well. These are controls against lost and multiplied rows, not a guarantee that every amount is right. For a targeted test, change one known amount in a separate transaction and predict which row and status should change.",
            "Đếm toàn bộ bút toán đã ghi sổ và kiểm rằng số trong kỳ cộng số ngoài kỳ cộng số thiếu thời điểm bằng tổng đó. Sau đó so tổng số bút toán theo các ngày trong báo cáo với số bút toán trong kỳ đếm độc lập. Kiểm riêng số khóa ngân hàng thuộc kỳ. Đây là biện pháp phát hiện mất hoặc nhân dòng, không bảo đảm từng số tiền đều đúng. Để thử một thay đổi có chủ đích, sửa một số tiền đã biết trong giao dịch riêng và dự đoán dòng nào, trạng thái nào sẽ đổi.",
          ),
        ],
        [
          p(
            "Give the next reviewer evidence, not an unsupported cause",
            "Bàn giao bằng chứng, không suy đoán nguyên nhân",
          ),
          p(
            "State the period, timezone, unit, and scope before the totals. Show a complete mismatch separately from records with no counterpart or incomplete amounts, with a key and follow-up action for each. Different posting and settlement rules can cause delays; this sample gives no evidence of which system is wrong. A reproducible handoff includes the exact SQL and observed results, plus the evidence needed before releasing or adjusting the numbers.",
            "Nêu kỳ, múi giờ, đơn vị tiền và phạm vi trước khi trình bày tổng. Tách dòng có sai lệch xác định khỏi dòng không có đối chiếu hoặc thiếu số tiền; ghi khóa và bước kiểm tra tiếp theo. Quy tắc ghi sổ và quyết toán khác nhau có thể gây lệch thời điểm, nhưng bộ mẫu không cho biết hệ thống nào sai. Bản bàn giao có thể kiểm lại phải có câu SQL đầy đủ, kết quả thực tế và thông tin cần bổ sung trước khi công bố hay điều chỉnh số liệu.",
          ),
        ],
      ],
    },
  ],
  checks: [
    [
      p(
        "The bank summary has two regions with branch code 01 on the same date. What keys are needed, and when should the ledger be grouped?",
        "Sao kê có hai vùng cùng mã chi nhánh 01 trong một ngày. Cần khóa nào và gộp sổ khi nào?",
      ),
      p(
        "Group the eligible ledger to region, branch code and local day before the full outer join on those same keys.",
        "Gộp các bút toán đủ điều kiện theo vùng, mã chi nhánh và ngày địa phương, rồi nối ngoài đầy đủ trên chính ba cột đó.",
      ),
    ],
    [
      p(
        "One posted row has an unknown date and another has a known date but unknown amount. Where should each be counted?",
        "Một bút toán đã ghi sổ thiếu thời điểm, một bút toán khác biết ngày nhưng thiếu số tiền. Đếm từng dòng ở đâu?",
      ),
      p(
        "Keep the missing time in a separate population control. If the known date falls in the period, count that row in its ledger day but not as a known amount.",
        "Đếm riêng dòng thiếu thời điểm khi đối chiếu phạm vi. Nếu ngày đã biết thuộc kỳ, đếm dòng đó vào ngày tương ứng nhưng không tính là dòng có số tiền.",
      ),
    ],
    [
      p(
        "The bank and ledger totals are both 100,000 VND, with one bank transaction and two complete ledger entries. Can the day be marked matched?",
        "Ngân hàng và sổ đều có tổng 100.000 đồng, nhưng ngân hàng đếm một giao dịch còn sổ có hai dòng đủ số tiền. Có đánh dấu là khớp không?",
      ),
      p(
        "No. Report the count mismatch and a zero monetary difference. A zero amount difference does not resolve the count difference.",
        "Không. Báo chênh lệch số đếm và chênh lệch tiền bằng 0. Hai tổng tiền bằng nhau không giải quyết được việc số dòng khác nhau.",
      ),
    ],
  ],
  reviewLinks: [
    [
      "PostgreSQL 16: aggregate functions and NULL",
      pgDocs("functions-aggregate"),
    ],
  ],
});

const contract = p(
  "Create a temporary view `close_report` with `region`, `branch_code`, `business_day`, `ledger_rows`, `known_rows`, `ledger_vnd`, `bank_rows`, `bank_vnd`, `result`, and `difference_vnd`. Show every in-period key present on either side, sorted by the three keys when reading the report. Classify in this order: `bank_only` if no ledger day; `ledger_only` if no bank day; `incomplete_amounts` if both exist but ledger amounts are missing; `mismatch` if both exist and complete but counts or totals differ; `matched` otherwise. On days with both sources and complete ledger amounts, use bank minus ledger even when the difference is zero. Leave it NULL otherwise. Keep absent-source measures NULL and a recorded zero as zero.",
  "Tạo khung nhìn tạm `close_report` gồm `region`, `branch_code`, `business_day`, `ledger_rows`, `known_rows`, `ledger_vnd`, `bank_rows`, `bank_vnd`, `result` và `difference_vnd`. Giữ mọi khóa thuộc kỳ xuất hiện ở ít nhất một nguồn; sắp theo ba cột khóa khi đọc báo cáo. Phân loại theo thứ tự: `bank_only` nếu chỉ có ngân hàng; `ledger_only` nếu chỉ có sổ; `incomplete_amounts` nếu có cả hai nhưng sổ thiếu số tiền; `mismatch` nếu sổ đủ số tiền mà số đếm hoặc tổng khác; còn lại là `matched`. Khi có cả hai nguồn và sổ đủ số tiền, lấy ngân hàng trừ sổ, kể cả khi bằng 0. Các trường hợp khác để chênh lệch là NULL. Chỉ tiêu của nguồn không có dòng cũng là NULL; số 0 đã ghi vẫn giữ nguyên.",
);

const sourceNotes = p(
  "February 2024 uses `Asia/Ho_Chi_Minh`. `close_branches` lists valid `(region, branch_code)` pairs. `close_ledger` has one row per `entry_id`, a status, an instant `posted_at`, and an optional VND amount. Only posted rows with an instant inside the February half-open window belong in the report. `close_bank` contains one summary per `(region, branch_code, settled_on)` with a positive count `payment_count` and a known VND total. Compare only February local settlement dates. All data are fictional.",
  "Tháng 2/2024 tính theo `Asia/Ho_Chi_Minh`. `close_branches` liệt kê các cặp `(region, branch_code)` hợp lệ. `close_ledger` có một dòng cho mỗi `entry_id`, gồm trạng thái, thời điểm `posted_at` và số tiền đồng có thể thiếu. Báo cáo chỉ lấy dòng đã ghi sổ từ mốc đầu đến trước mốc cuối tháng 2. `close_bank` có một dòng tổng hợp cho mỗi `(region, branch_code, settled_on)`, gồm số giao dịch dương `payment_count` và tổng tiền đồng đã biết. Chỉ so các ngày quyết toán địa phương trong tháng 2. Mọi dữ liệu đều giả lập.",
);

function calibrationBody(lang: 0 | 1) {
  return [
    p(
      "## Verify the method on a small batch",
      "## Kiểm tra phương pháp trên một lô nhỏ",
    )[lang],
    p(
      `Open the [calibration starter](${resource("close-calibration-starter", lang)}) in a separate PostgreSQL practice database. Run the setup, then write your own report. Work in one Query Tool tab and run ROLLBACK after comparing outputs.`,
      `Mở [tệp khởi đầu cho lô kiểm tra](${resource("close-calibration-starter", lang)}) trong cơ sở dữ liệu PostgreSQL thực hành riêng. Chạy phần chuẩn bị rồi tự viết báo cáo. Dùng cùng cửa sổ Query Tool và chạy ROLLBACK sau khi đối chiếu.`,
    )[lang],
    sourceNotes[lang],
    contract[lang],
    p(
      "Then count posted rows in, out of, and unknown for the period. List missing-time IDs separately. Compare your results with the worked file before using the project data.",
      "Sau đó đếm số dòng đã ghi sổ trong kỳ, ngoài kỳ và chưa xác định kỳ. Liệt kê riêng mã dòng thiếu thời điểm. So kết quả với tệp lời giải trước khi làm bài tổng hợp.",
    )[lang],
    "::reading-answer",
    p(
      `[Worked SQL](${resource("close-calibration-solution", lang)}). The report has four keys: N/01 February 1 matched at zero; N/01 February 2 ledger only; N/01 February 3 bank only; S/01 February 1 mismatch at +1,000 VND. The posted population is five: three in February, one outside and one missing its posting time (ID 4).`,
      `[Tệp SQL lời giải](${resource("close-calibration-solution", lang)}). Báo cáo có bốn khóa: N/01 ngày 1/2 khớp với số tiền 0; N/01 ngày 2/2 chỉ có sổ; N/01 ngày 3/2 chỉ có ngân hàng; S/01 ngày 1/2 lệch +1.000 đồng. Có năm bút toán đã ghi sổ: ba trong tháng 2, một ngoài kỳ và một thiếu thời điểm (mã 4).`,
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

function projectBody(lang: 0 | 1) {
  return [
    p(
      "## February close: release or investigate?",
      "## Chốt tháng 2: công bố hay kiểm tra tiếp?",
    )[lang],
    p(
      `Open the [project dataset and SQL starter](${resource("close-project-starter", lang)}) in a separate PostgreSQL practice database. This is a new batch, not the walkthrough. Run each section in the same Query Tool tab and finish with ROLLBACK. The file has all data; no earlier files or real bank records are needed.`,
      `Mở [dữ liệu và tệp SQL khởi đầu](${resource("close-project-starter", lang)}) trong cơ sở dữ liệu PostgreSQL thực hành riêng. Đây là lô mới, khác với bài hướng dẫn. Chạy các phần trong cùng cửa sổ Query Tool và kết thúc bằng ROLLBACK. Tệp chứa đủ dữ liệu; không cần tệp bài trước hay dữ liệu ngân hàng thật.`,
    )[lang],
    sourceNotes[lang],
    contract[lang],
    p(
      "1. Verify source keys and the period boundaries. Count all posted ledger entries, the in-period entries, the outside entries, and posted IDs with no time. Compare the in-period ledger count and in-month bank key count with the independent sums or counts of their presence in the report.\n2. Build and run the report. Identify the actionable exceptions by key. Distinguish same-total count mismatches, known monetary differences, and incomplete or one-sided records. Do not label the bank or ledger wrong without evidence.\n3. In a savepoint, update exactly one known ledger amount on an initially matched, complete day. Predict which key, classification, and monetary difference should change. Rerun the report and show the result, then roll back to the savepoint and verify the original report is restored.\n4. Recommend which evidence the operator should obtain before releasing the close. Explain limits, including whether these daily aggregates prove transaction-level matching.",
      "1. Kiểm tra khóa nguồn và hai mốc kỳ. Đếm toàn bộ bút toán đã ghi sổ, số trong kỳ, số ngoài kỳ và số dòng thiếu thời điểm; liệt kê mã các dòng thiếu. So số bút toán trong kỳ và số khóa ngân hàng trong tháng đếm riêng với số tương ứng trong báo cáo.\n2. Lập và chạy báo cáo. Nêu khóa của từng ngoại lệ cần xử lý. Phân biệt trường hợp tổng bằng nhau nhưng số đếm lệch, trường hợp chênh lệch tiền đã xác định và trường hợp thiếu dữ liệu hoặc chỉ có một nguồn. Không kết luận nguồn nào sai khi chưa có bằng chứng.\n3. Trong một savepoint, sửa đúng một số tiền sổ đã biết ở ngày ban đầu khớp và đủ dữ liệu. Dự đoán khóa, loại kết quả và chênh lệch tiền nào sẽ đổi. Chạy lại báo cáo, trình bày kết quả, rồi hủy về savepoint và kiểm rằng báo cáo trở lại như cũ.\n4. Kiến nghị cần bổ sung bằng chứng nào trước khi chốt. Nêu giới hạn, kể cả việc tổng theo ngày có chứng minh từng giao dịch đã được ghép đúng hay không.",
    )[lang],
    p("## Submission", "## Bài nộp")[lang],
    p(
      "Submit two PDFs: a short settlement decision and a SQL evidence appendix. The appendix must contain the complete runnable SQL as selectable text, observed report and control outputs, verification steps and the changed-batch check. Use the original case and your own test, not the calibration solution output. The instructor grades five criteria out of two points each: population and cutoff, report construction, interpretation, change test, and reproducible handoff.",
      "Nộp hai tệp PDF: bản kiến nghị chốt đối soát ngắn và phụ lục bằng chứng SQL. Phụ lục phải có đủ câu lệnh SQL chạy được dưới dạng văn bản chọn được, kết quả báo cáo và đối chiếu thực tế, các bước kiểm tra và kết quả thử thay đổi dữ liệu. Dùng lô bài tổng hợp và phép thử của em, không nộp kết quả của bài mẫu. Giảng viên chấm năm tiêu chí, tối đa hai điểm mỗi tiêu chí: phạm vi và mốc kỳ, lập báo cáo, diễn giải, thử thay đổi và bàn giao có thể chạy lại.",
    )[lang],
  ].join("\n\n");
}

export const sqlReconciliationUnit = {
  id: chapter.id,
  title: chapter.title,
  titleVi: chapter.titleVi,
  lessons: [
    chapter.opening,
    ...chapter.concepts,
    {
      key: "calibrate-the-reconciliation",
      type: "LESSON_WORKSHOP" as const,
      title: "Verify a small settlement reconciliation",
      titleVi: "Kiểm tra đối soát trên một lô thanh toán nhỏ",
      estimatedMinutes: 30,
      content: calibrationBody(0),
      contentVi: calibrationBody(1),
    },
    chapter.practice,
  ],
};

export const sqlCapstone = {
  id: sqlCapstoneId,
  type: "PROJECT" as const,
  estimatedMinutes: 100,
  title: "Capstone: Reconcile February settlements",
  titleVi: "Bài tổng hợp: Đối soát thanh toán tháng 2",
  content: projectBody(0),
  contentVi: projectBody(1),
};
