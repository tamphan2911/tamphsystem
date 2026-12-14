import { independentPractice } from "../reading-structure";
import { b } from "./contract";

type Pair = ReturnType<typeof b>;
type Unit = {
  title: Pair;
  chapter: Pair;
  doc: string;
  concepts: Pair;
  states: readonly (readonly [Pair, Pair])[];
  example: Pair;
  task: Pair;
  solution: Pair;
};
const spark = "https://spark.apache.org/docs/3.5.10/";
const book = "https://www.manning.com/books/spark-in-action-second-edition";

export const bigDataOpenings = {
  "trustworthy-baseline": {
    title: b(
      "A trustworthy local baseline",
      "Mốc đối chiếu cục bộ đáng tin cậy",
    ),
    chapter: b(
      "Spark in Action 2e, Chapters 3 and 7: typed data and CSV ingestion.",
      "Spark in Action ấn bản 2, chương 3 và 7: kiểu dữ liệu và nhập CSV.",
    ),
    doc: "sql-ref-null-semantics.html#null-handling-in-built-in-aggregate-expressions",
    concepts: b(
      "Define the population and grain before computing performance. A manifest row describes one shipment; an event scan is a different observation. An elapsed duration may be measured, still unknown, or invalid under the contract. Reporting the observed on-time share alongside coverage makes the denominator visible. Neither the observed rate nor simply treating unknowns as late answers the question of the actual rate for all shipments.",
      "Xác định tập đối tượng và đơn vị dòng trước khi tính hiệu suất. Một dòng kê khai là một chuyến, còn lượt quét là một quan sát khác. Thời lượng có thể đã đo, chưa biết hoặc không hợp lệ theo quy tắc. Báo tỷ lệ đúng hạn ở nhóm đã đo cùng độ bao phủ để người đọc thấy mẫu số. Tỷ lệ ở nhóm đã đo và cách tự gán chuyến chưa biết thành trễ đều không đo đúng tỷ lệ thực của toàn bộ chuyến.",
    ),
    states: [
      [
        b("Population", "Phạm vi"),
        b("All five trips in the manifest", "Đủ năm chuyến trong bảng kê"),
      ],
      [
        b("Coverage", "Độ bao phủ"),
        b("Four measured; one unknown", "Bốn chuyến có số đo; một chưa biết"),
      ],
      [
        b("Performance", "Hiệu suất"),
        b(
          "Three of four measured trips are on time",
          "Ba trong bốn chuyến đã đo đúng hạn",
        ),
      ],
    ],
    example: b(
      "The measurement coverage is 4/5 and the on-time share among measured trips is 3/4. With one unresolved trip, the total-population rate is between 3/5 and 4/5 under this simple setup. State equality at the promised deadline as on time under this course's contract.",
      "Độ bao phủ là 4/5; tỷ lệ đúng hạn ở chuyến đã đo là 3/4. Một chuyến chưa biết khiến tỷ lệ trên toàn bộ nằm từ 3/5 đến 4/5 trong tình huống này. Theo quy tắc của khóa, đúng bằng hạn cam kết vẫn tính đúng hạn.",
    ),
    task: b(
      "Use the baseline summary to update the scenario when the unresolved trip is measured exactly at the promised time. Report the new denominators and rates.",
      "Dùng cách tổng hợp trong phần nền tảng để cập nhật khi chuyến chưa biết được xác nhận đúng bằng hạn. Báo mẫu số và tỷ lệ mới.",
    ),
    solution: b(
      "Measured rises from four to five; on-time rises from three to four. Coverage is 5/5 and the observed rate is 4/5. That is now also the population rate for these five trips.",
      "Số đã đo tăng từ bốn lên năm, số đúng hạn tăng từ ba lên bốn. Độ bao phủ 5/5, tỷ lệ đúng hạn 4/5 và nay đó cũng là tỷ lệ của cả năm chuyến.",
    ),
  },
  "local-and-distributed": {
    title: b("Local and distributed execution", "Thực thi cục bộ và phân tán"),
    chapter: b(
      "Spark in Action 2e, Chapters 2–5: execution, tables and Spark applications.",
      "Spark in Action ấn bản 2, chương 2–5: thực thi, bảng và ứng dụng Spark.",
    ),
    doc: "rdd-programming-guide.html#shuffle-operations",
    concepts: b(
      "A transformation describes a new dataset; an action requests a result and can trigger execution. The driver coordinates and partitions let work run in parallel. A shuffle redistributes data, for example so records with the same grouping key can meet. A local plan can show grouping and partition movement, but wall-clock time in a classroom run cannot predict a cluster's performance.",
      "Phép biến đổi mô tả tập dữ liệu mới; hành động yêu cầu kết quả và có thể kích hoạt thực thi. Driver điều phối, các phân vùng cho phép làm song song. Shuffle phân phối lại dữ liệu, chẳng hạn để các dòng cùng khóa nhóm gặp nhau. Kế hoạch chạy cục bộ có thể cho thấy gộp nhóm và chuyển phân vùng, nhưng thời gian chạy lớp học không dự báo hiệu suất cụm.",
    ),
    states: [
      [
        b("Plan", "Kế hoạch"),
        b(
          "Read, filter and aggregate at stated grain",
          "Đọc, lọc và gộp theo cấp đã nêu",
        ),
      ],
      [
        b("Execution", "Thực thi"),
        b(
          "Inspect physical plan and actions",
          "Xem kế hoạch vật lý và thao tác kích hoạt",
        ),
      ],
      [
        b("Measurement", "Đo lường"),
        b(
          "Compare distribution and repeated runs separately",
          "So phân bố và các lần chạy riêng",
        ),
      ],
    ],
    example: b(
      "A synthetic source initially has partitions of 300 and 300 rows. Grouping by a hub key sends 500 records for the largest hub to one destination before reduction. The biggest grouping workload is uneven even though input partitions were equally sized. Inspect the distribution rather than using the input count as a proxy.",
      "Nguồn giả lập ban đầu có hai phân vùng 300 và 300 dòng. Gom theo mã kho đưa 500 dòng của kho lớn nhất tới cùng một đích trước khi tổng hợp. Việc gom nhóm bị lệch dù phân vùng đầu vào đều. Hãy xem phân bố thay vì lấy số dòng đầu vào làm đại diện.",
    ),
    task: b(
      "In the partition lab compare a local filtered scan to a grouped report on the same rows. What can the plans show, and what would require a representative cluster run?",
      "Trong bài phân vùng, so đọc và lọc cục bộ với báo cáo gộp trên cùng dòng. Kế hoạch cho thấy gì, và điều gì cần chạy trên cụm đại diện?",
    ),
    solution: b(
      "Compare whether the physical plans need to exchange rows and where grouping occurs, plus the observed output distribution. Throughput, spill and network effects at production scale require representative workload and cluster measurements.",
      "So kế hoạch vật lý có trao đổi dòng giữa phân vùng không, gộp ở đâu và phân bố đầu ra quan sát được. Năng suất, tràn bộ nhớ ra đĩa và tác động mạng ở quy mô thật cần tải và cụm đại diện.",
    ),
  },
  "ingestion-and-storage": {
    title: b("Ingestion and columnar storage", "Thu nhận và lưu trữ theo cột"),
    chapter: b(
      "Spark in Action 2e, §§7.3–7.4, 7.8–7.9 and Appendix Q.",
      "Spark in Action ấn bản 2, mục 7.3–7.4, 7.8–7.9 và phụ lục Q.",
    ),
    doc: "sql-data-sources-parquet.html",
    concepts: b(
      "Ingestion has a contract: parse the raw record, validate approved values, classify failures and retain evidence before publishing a typed result. Storage format and partition strategy are separate decisions. Parquet stores values by column groups, supporting column selection; directory partitioning can limit which files a filter opens when it aligns with the partition key. Neither validates the business meanings of parsed records.",
      "Thu nhận dữ liệu có hợp đồng: đọc dòng thô, kiểm giá trị cho phép, phân loại lỗi và giữ bằng chứng trước khi công bố dữ liệu đã định kiểu. Định dạng lưu và cách chia thư mục là hai quyết định riêng. Parquet lưu theo cột nên hỗ trợ lấy cột cần thiết; chia thư mục theo khóa có thể giảm số tệp cần mở nếu điều kiện lọc dùng khóa đó. Không cơ chế nào tự kiểm ý nghĩa nghiệp vụ của dòng đã đọc.",
    ),
    states: [
      [
        b("Raw provenance", "Bằng chứng nguồn"),
        b("File and line identifier", "Tệp và mã dòng"),
      ],
      [
        b("Validation", "Kiểm hợp lệ"),
        b(
          "Accepted count and named reject reasons",
          "Số dòng nhận và lý do bị loại",
        ),
      ],
      [
        b("Published dataset", "Dữ liệu công bố"),
        b(
          "Stable schema and explicit physical layout",
          "Lược đồ ổn định và bố trí tệp rõ ràng",
        ),
      ],
    ],
    example: b(
      "A synthetic file has ten input lines: eight valid, one malformed and one with a status forbidden by the contract. Publish the eight rows and retain two rejects, even if the forbidden record parsed as JSON. A later filter on a partition key can limit reads; it cannot fix that content issue.",
      "Tệp giả lập có mười dòng: tám hợp lệ, một sai cú pháp và một có trạng thái không được phép. Công bố tám dòng, giữ hai dòng bị loại dù dòng sai trạng thái vẫn đọc được dưới dạng JSON. Lọc theo khóa phân vùng sau đó có thể giảm lần đọc tệp, không sửa nội dung sai.",
    ),
    task: b(
      "Run the ingestion example on a copy, correcting the invalid status but leaving the malformed line alone. Explain what should change in the accepted and reject layers.",
      "Chạy ví dụ trên bản sao, sửa trạng thái không hợp lệ nhưng giữ dòng sai cú pháp. Giải thích lớp nhận và lớp lỗi thay đổi thế nào.",
    ),
    solution: b(
      "Accepted rises to nine; one syntax reject remains. Both layers still reconcile to ten input lines. Verify the corrected record appears once with the expected type before writing the new snapshot.",
      "Số nhận tăng lên chín; còn một lỗi cú pháp. Hai lớp vẫn cộng thành mười dòng đầu vào. Kiểm dòng đã sửa xuất hiện đúng một lần với kiểu dữ liệu dự kiến trước khi ghi bản mới.",
    ),
  },
  "dataframe-transforms": {
    title: b("DataFrame transformations", "Biến đổi DataFrame"),
    chapter: b(
      "Spark in Action 2e, §§3.1–3.2 and 12.2–12.3: schema and joins.",
      "Spark in Action ấn bản 2, mục 3.1–3.2 và 12.2–12.3: lược đồ và nối bảng.",
    ),
    doc: "sql-ref-syntax-qry-select-join.html",
    concepts: b(
      "State what one row means before any join. A left join preserves left rows but can multiply them when several right rows match. Verify uniqueness of a lookup key at the required grain, distinguish a missing match from a matched NULL, and aggregate only after checking those invariants. Summing first can hide a fan-out because the totals still look plausible.",
      "Nêu mỗi dòng có nghĩa gì trước khi nối. Nối trái giữ dòng bên trái nhưng có thể nhân bản nếu khớp nhiều dòng bên phải. Kiểm khóa ở bảng tra có duy nhất ở đúng cấp cần dùng không, tách không khớp khỏi khớp nhưng thiếu giá trị, rồi mới tổng hợp. Tính tổng trước có thể che việc nhân dòng vì con số vẫn trông hợp lý.",
    ),
    states: [
      [
        b("Before", "Trước nối"),
        b("Four shipments with unique IDs", "Bốn chuyến có mã duy nhất"),
      ],
      [
        b("Lookup problem", "Lỗi bảng tra"),
        b(
          "One shipment matches two versions of its route",
          "Một chuyến khớp hai phiên bản tuyến",
        ),
      ],
      [
        b("After", "Sau nối"),
        b(
          "Five output rows but four unique shipment IDs",
          "Năm dòng kết quả nhưng chỉ bốn mã chuyến",
        ),
      ],
    ],
    example: b(
      "The five output rows cannot be treated as five shipments. Select the single applicable route using the declared date and key policy before joining. A missing distance in a valid route match is a quality condition, not proof the route is absent.",
      "Không thể coi năm dòng đầu ra là năm chuyến. Hãy chọn đúng một phiên bản tuyến theo ngày và khóa đã định rồi mới nối. Có tuyến đúng nhưng thiếu khoảng cách là tình trạng dữ liệu riêng, không chứng minh không có tuyến.",
    ),
    task: b(
      "Run the join audit with the two versions in the worked route fixture. Explain why dropping duplicates after summing cannot reliably repair the result.",
      "Chạy kiểm tra phép nối với hai phiên bản tuyến trong bài mẫu. Giải thích sao bỏ dòng trùng sau khi tính tổng không sửa được kết quả một cách đáng tin.",
    ),
    solution: b(
      "The repeated shipment already contributed multiple times, possibly under different route attributes. Enforce the intended lookup cardinality before summing, preserve the unresolved exception if selection is not possible, then compare distinct IDs and counts.",
      "Một chuyến đã được cộng nhiều lần, có thể theo các thuộc tính tuyến khác nhau. Kiểm quan hệ nối trước khi tổng hợp, giữ ngoại lệ nếu chưa chọn được phiên bản đúng, rồi đối chiếu số mã duy nhất và số dòng.",
    ),
  },
  "sql-and-exploration": {
    title: b(
      "Spark SQL and exploratory analysis",
      "Spark SQL và phân tích khám phá",
    ),
    chapter: b(
      "Spark in Action 2e, §§11.1–11.3 and 15.1–15.2: SQL and summaries.",
      "Spark in Action ấn bản 2, mục 11.1–11.3 và 15.1–15.2: SQL và số tổng hợp.",
    ),
    doc: "sql-ref-null-semantics.html",
    concepts: b(
      "Two APIs can produce identical totals while making the same population mistake. Compare SQL and DataFrame results on identical source versions, filters, keys, missing-value treatment and ordering. Inspect counts by source and subgroup, not just the headline total. A high measured success rate with low coverage can justify investigation, not a conclusion about the unmeasured population.",
      "Hai cách viết có thể cho cùng tổng vì cùng mắc lỗi chọn tập dữ liệu. So kết quả SQL và DataFrame trên cùng phiên bản nguồn, bộ lọc, khóa, xử lý thiếu và thứ tự. Đối chiếu số đếm theo nguồn và nhóm, không chỉ tổng. Tỷ lệ tốt trên tập đã đo nhưng bao phủ thấp có thể là lý do điều tra, chưa kết luận cho phần chưa đo.",
    ),
    states: [
      [
        b("Same result", "Cùng kết quả"),
        b(
          "Both summaries show 8 of 10 measured on time",
          "Cả hai báo 8 trên 10 chuyến đã đo đúng hạn",
        ),
      ],
      [
        b("Control total", "Số kiểm soát"),
        b("The manifest contains 20 shipments", "Bảng kê có 20 chuyến"),
      ],
      [
        b("Interpretation", "Diễn giải"),
        b(
          "50% coverage; unmeasured cohort remains unresolved",
          "Bao phủ 50%; còn nhóm chưa xác định",
        ),
      ],
    ],
    example: b(
      "A report that joins only measured rows can give the same 80% measured rate in code and SQL. An inventory count exposes what both missed. Keep the manifest key set as the population and display measured, on-time and unresolved counts together.",
      "Báo cáo chỉ nối các chuyến có số đo có thể cho cùng tỷ lệ 80% ở cả mã lẫn SQL. Đếm tập kê khai cho thấy phần cả hai bỏ sót. Giữ danh sách mã bảng kê làm tổng thể và hiện số có đo, đúng hạn và chưa xác định cạnh nhau.",
    ),
    task: b(
      "In the parity exercise add one measured late trip from the unresolved group. What must change if both implementations are correct?",
      "Trong bài đối chiếu hai cách viết, bổ sung kết quả một chuyến trễ thuộc nhóm chưa biết. Nếu cả hai đúng thì những số nào phải đổi?",
    ),
    solution: b(
      "Manifest stays 20; measured becomes 11, on-time remains eight, unresolved falls to nine. The measured rate changes from 8/10 to 8/11 and coverage from 10/20 to 11/20. Compare these controls, not only one rounded percentage.",
      "Bảng kê vẫn 20; đã đo lên 11, đúng hạn giữ tám, chưa biết còn chín. Tỷ lệ đúng hạn ở nhóm đã đo từ 8/10 thành 8/11 và độ bao phủ từ 10/20 lên 11/20. So đủ số kiểm soát, không chỉ tỷ lệ đã làm tròn.",
    ),
  },
  "reproducible-report": {
    title: b(
      "Reproducible reporting and handoff",
      "Báo cáo có thể chạy lại và bàn giao",
    ),
    chapter: b(
      "Spark in Action 2e, §§5.2, 6.4 and 17.1: running jobs and delivering results.",
      "Spark in Action ấn bản 2, mục 5.2, 6.4 và 17.1: chạy công việc và bàn giao kết quả.",
    ),
    doc: "sql-programming-guide.html",
    concepts: b(
      "A reproducible report states its input versions, code version, environment, row grain and assumptions. A clean rerun demonstrates that published files came from the intended inputs without relying on an old cache or leftover output. A controlled data change asks a different question: did the pipeline react only where expected? Document both the returned data and the decision the evidence supports.",
      "Báo cáo có thể chạy lại phải ghi phiên bản nguồn, mã, môi trường, cấp dòng và giả định. Chạy lại trong thư mục sạch chứng minh tệp xuất phát từ đầu vào đã chọn, không dựa vào cache cũ hay đầu ra còn sót. Thử thay đổi dữ liệu có kiểm soát hỏi việc khác: quy trình có chỉ đổi phần dự kiến không? Ghi cả kết quả lẫn phạm vi quyết định có bằng chứng hỗ trợ.",
    ),
    states: [
      [
        b("Baseline", "Bản đối chiếu"),
        b(
          "Fixed input manifest and output controls",
          "Danh sách nguồn cố định và số kiểm soát đầu ra",
        ),
      ],
      [
        b("Changed copy", "Bản sao thay đổi"),
        b(
          "One scan changes from unknown to measured late",
          "Một lượt quét từ chưa biết thành đã đo và trễ",
        ),
      ],
      [
        b("Evidence", "Bằng chứng"),
        b(
          "Only its cohort counts change",
          "Chỉ số đếm ở nhóm liên quan thay đổi",
        ),
      ],
    ],
    example: b(
      "A corrected NORTH scan should increase observed by one and reduce unknown by one if the shipment was already in the manifest. The shipment and on-time counts remain fixed. If SOUTH changes too, pause and inspect join keys, accidental reuse of old files and measures shared across cohorts.",
      "Sửa một lượt quét của NORTH phải tăng số đã đo một và giảm số chưa biết một nếu chuyến đã có trong bảng kê. Số chuyến và số đúng hạn giữ nguyên. Nếu SOUTH cũng đổi, dừng để kiểm khóa nối, việc dùng nhầm tệp cũ và cách tính gộp giữa nhóm.",
    ),
    task: b(
      "Run the handoff check on a fresh output folder. Name two things to report in addition to a matching final file count.",
      "Chạy kiểm bàn giao trên thư mục đầu ra mới. Ngoài số tệp cuối khớp, nêu thêm hai điều phải báo.",
    ),
    solution: b(
      "Report exact input versions or fingerprints and a row/key reconciliation proving that the intended populations were processed. A controlled-change result is additional evidence that the outputs follow the inputs rather than a cached baseline.",
      "Báo phiên bản hoặc dấu vân tay của tệp nguồn và đối chiếu dòng, khóa để chứng minh đã xử lý đúng phạm vi. Thử thay đổi có kiểm soát bổ sung bằng chứng đầu ra theo đầu vào chứ không phải bản lưu cũ.",
    ),
  },
} satisfies Record<string, Unit>;

export const bigDataCourseId = "large-scale-data-analytics";
export type BigDataOpeningKey = keyof typeof bigDataOpenings;
export const bigDataOpeningPdf = (key: BigDataOpeningKey, lang: 0 | 1) =>
  `/course-materials/further-reading/big-data-study-${key}-${lang ? "vi" : "en"}.pdf`;

export function bigDataOpeningBody(
  key: BigDataOpeningKey,
  lang: 0 | 1,
  download = true,
) {
  const unit = bigDataOpenings[key];
  return [
    lang
      ? "## Khái niệm và bằng chứng cần kiểm"
      : "## Concepts and evidence to verify",
    unit.concepts[lang],
    [
      lang
        ? "| Mốc kiểm | Điều cần đối chiếu |"
        : "| Checkpoint | Evidence to compare |",
      "| --- | --- |",
      ...unit.states.map(
        ([step, evidence]) => `| ${step[lang]} | ${evidence[lang]} |`,
      ),
    ].join("\n"),
    lang ? "## Ví dụ có lời giải" : "## Worked example",
    unit.example[lang],
    independentPractice([unit.task, unit.solution], lang),
    lang ? "## Đọc trước buổi thực hành" : "## Read before the workshop",
    `${unit.chapter[lang]} [${lang ? "Giáo trình" : "Textbook"}](${book}) · [Source](${spark + unit.doc})`,
    download &&
      (lang
        ? `[Tải tài liệu do khóa học biên soạn (PDF tiếng Việt)](${bigDataOpeningPdf(key, lang)})`
        : `[Download original course notes (English PDF)](${bigDataOpeningPdf(key, lang)})`),
  ]
    .filter(Boolean)
    .join("\n\n");
}
