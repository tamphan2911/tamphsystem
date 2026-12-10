import { readingSection, type Locale } from "../reading-structure";
import { b } from "./contract";

type Foundation = {
  explanation: ReturnType<typeof b>;
  book?: readonly [
    chapter: number,
    section: string,
    prompt: ReturnType<typeof b>,
  ];
  moveReference?: boolean;
};

export const analyticsFoundations = {
  "counts-before-scaling": {
    explanation: b(
      "Grain is what one row represents. A unique key identifies a row at that grain; it is not necessarily a number. Before aggregating, name the eligible population, the measured subset and the event to count. Coverage is measured divided by eligible; the observed event rate is events divided by measured. With no measurements, the observed rate is undefined. Neither rate alone identifies the event rate for the whole population when outcomes are missing.",
      "Trước khi đếm, hãy nói rõ mỗi dòng biểu diễn đối tượng gì. Khóa dùng để nhận diện duy nhất một dòng ở cấp đó và không nhất thiết phải là số. Tách ba nhóm: toàn bộ đối tượng thuộc phạm vi báo cáo, những đối tượng có số đo và những đối tượng đã ghi nhận kết quả cần đếm. Tỷ lệ có số đo dùng nhóm đầu làm mẫu số; tỷ lệ kết quả quan sát được dùng nhóm thứ hai. Không có số đo thì tỷ lệ thứ hai chưa xác định. Khi còn thiếu kết quả, không thể chỉ nhìn hai tỷ lệ này rồi kết luận tỷ lệ thật của toàn bộ đối tượng.",
    ),
    book: [
      7,
      "7.3",
      b(
        "Compare an explicit CSV schema with inferring types from file contents. Which fields must retain their original representation?",
        "So sánh cách khai báo kiểu cột trước với cách để chương trình đoán kiểu từ nội dung CSV. Trường nào cần giữ nguyên cách ghi trong tệp?",
      ),
    ],
  },
  "freeze-dispatch-cohort-before-revising": {
    explanation: b(
      "A cohort fixes who is eligible using a rule and an eligibility window. A reporting cutoff fixes which evidence is available about that cohort. Revising a result after more evidence arrives is not the same as forming a larger cohort. Apply both cutoffs in the same time zone; a half-open window includes its start and excludes its end, so adjacent weeks cannot count the same boundary event twice.",
      "Muốn so hai lần báo cáo, trước hết xác định đối tượng nào thuộc nhóm theo dõi và khoảng thời gian dùng để chọn nhóm. Sau đó xác định đến lúc nào thì nhận dữ liệu cho mỗi lần báo cáo. Bổ sung dữ liệu cho cùng một nhóm không có nghĩa là thêm đối tượng vào nhóm. Dùng cùng múi giờ cho hai mốc. Tính cả thời điểm bắt đầu nhưng không tính thời điểm kết thúc để hai tuần liền nhau không đếm trùng sự kiện ở đúng ranh giới.",
    ),
    moveReference: true,
  },
  "storage-blocks-and-spark-tasks": {
    explanation: b(
      "A storage block is a unit for placing bytes on disks. A processing partition is a unit of data assigned to a task for a stage of computation. A shuffle groups intermediate data according to a new distribution, for example so equal keys can be combined. Replication can improve read availability but uses more storage. It neither changes the meaning of a row nor guarantees a well-balanced shuffle.",
      "Khối lưu trữ là đơn vị để chia dữ liệu thành các phần ghi lên đĩa. Phân vùng xử lý là phần dữ liệu được giao cho một tác vụ ở một giai đoạn tính toán. Khi trao đổi dữ liệu giữa các phân vùng (shuffle), Spark phân lại dữ liệu trung gian, chẳng hạn để gom các dòng cùng khóa về một nơi. Tạo bản sao giúp tệp dễ đọc được hơn khi máy gặp sự cố, nhưng tốn thêm dung lượng. Việc đó không đổi ý nghĩa của từng dòng và không bảo đảm công việc sau khi phân lại sẽ chia đều.",
    ),
    book: [
      2,
      "2.1",
      b(
        "Trace the flow from input through transformation to output. Which boxes describe data storage and which describe computation?",
        "Theo dõi luồng từ dữ liệu đầu vào qua bước biến đổi đến đầu ra. Phần nào mô tả nơi lưu dữ liệu, phần nào mô tả việc tính toán?",
      ),
    ],
    moveReference: true,
  },
  "explain-before-running": {
    explanation: b(
      "A logical plan describes the result you asked for: which rows to keep, what to group by and what to return. A physical plan describes how Spark intends to compute it, such as by scanning files or exchanging data. A transformation builds the request; an action such as collecting results or writing a file triggers computation. An Exchange in a plan signals a change in data distribution, not the measured volume or duration of network traffic.",
      "Kế hoạch logic mô tả kết quả cần lấy: giữ dòng nào, nhóm theo khóa nào và trả về những gì. Kế hoạch thực thi mô tả cách Spark dự kiến tính kết quả, chẳng hạn đọc tệp hay phân lại dữ liệu. Phép biến đổi bổ sung vào kế hoạch; thao tác như lấy kết quả hoặc ghi tệp mới kích hoạt phần tính toán. Thấy bước Exchange nghĩa là có bước phân lại dữ liệu, chứ chưa biết đã truyền bao nhiêu byte hay mất bao lâu.",
    ),
    book: [
      4,
      "4.2.1",
      b(
        "Find the first operation that actually needs computed results and contrast it with the operations that only build the request.",
        "Tìm thao tác đầu tiên thực sự cần kết quả tính toán. Phân biệt nó với các thao tác chỉ bổ sung yêu cầu vào kế hoạch.",
      ),
    ],
    moveReference: true,
  },
  "trace-a-retried-spark-task": {
    explanation: b(
      "A task is the scheduled unit of work for a partition in one stage; an attempt is one run of that task. Extra attempts belong in a diagnostic log, not as extra business rows. The engine can retry a failed task and accept one returned result without undoing external effects of earlier attempts. A repeatable external write needs its own stable key and idempotent update or commit protocol.",
      "Trong một giai đoạn, Spark giao việc trên từng phân vùng cho một tác vụ. Một lượt chạy là một lần thực hiện tác vụ đó. Nhật ký có thể ghi nhiều lượt, nhưng báo cáo nghiệp vụ không được vì thế mà đếm thêm dòng. Spark có thể chạy lại tác vụ lỗi và chỉ nhận một kết quả, nhưng không tự hoàn tác dữ liệu mà lượt trước đã ghi ra hệ thống khác. Muốn ghi lại an toàn, cần khóa ổn định và cách ghi hoặc chốt dữ liệu sao cho chạy lại không tạo thêm bản ghi.",
    ),
    moveReference: true,
  },
  "combine-counts-not-rates": {
    explanation: b(
      "A mergeable summary carries enough information to combine disjoint parts. For a proportion, retain both numerator and denominator, add each across partitions, then divide. Averaging partition rates treats each partition as equally large; it is valid when denominators are equal, but not a general rule. A partition with zero measured observations contributes zero to both counts, not a rate of zero.",
      "Muốn gộp kết quả từ các phần không trùng nhau, mỗi phần phải giữ đủ thông tin để tính lại chỉ tiêu chung. Với tỷ lệ, giữ cả tử số lẫn mẫu số, cộng riêng từng loại số đếm rồi mới chia. Lấy trung bình các tỷ lệ coi mọi phần có trọng số bằng nhau; cách đó đúng khi các mẫu số bằng nhau, nhưng không đúng nói chung. Phần không có số đo góp 0 vào cả hai số đếm, chứ không có tỷ lệ bằng 0.",
    ),
    book: [
      15,
      "15.1",
      b(
        "Identify the grouping columns and the quantities being aggregated. Decide which counts would have to survive a split across workers.",
        "Tìm các cột dùng để nhóm và những đại lượng được tổng hợp. Nếu nhiều máy tính từng phần, cần giữ lại những số đếm nào?",
      ),
    ],
  },
  "classify-nested-scan-records": {
    explanation: b(
      "Parsing asks whether bytes can be read as a record. A schema asks whether fields have the expected structure and types. A business rule asks whether the resulting values are usable together. A record can pass the first two checks and fail the third. Keep a rejection reason rather than silently dropping such a row; distinguish valid unknown values from invalid values.",
      "Bước đọc cú pháp kiểm tra xem dữ liệu trong tệp có đọc thành bản ghi được không. Bước kiểm tra cấu trúc và kiểu kiểm tra các trường có đúng dạng cần dùng hay không. Quy tắc nghiệp vụ kiểm tra các giá trị có hợp lý khi xét cùng nhau hay không. Bản ghi có thể qua hai bước đầu nhưng vẫn không dùng được. Hãy lưu lý do loại thay vì âm thầm bỏ dòng, đồng thời phân biệt giá trị chưa biết nhưng hợp lệ với giá trị sai.",
    ),
    book: [
      7,
      "7.4–7.5",
      b(
        "Compare one object per line with an object spread across lines. Decide where a reader should look for a record boundary.",
        "So sánh tệp có một đối tượng trên mỗi dòng với tệp có một đối tượng trải qua nhiều dòng. Trình đọc dựa vào đâu để biết một bản ghi kết thúc?",
      ),
    ],
    moveReference: true,
  },
  "commit-batch-and-ledger-together": {
    explanation: b(
      "An atomic transaction exposes either all its committed changes or none. An idempotent replay can be repeated without changing the accepted result again. They solve different problems: a transaction handles failure partway through, while a stable identity and a content check handle uncertain delivery or a repeat after commit. Put the event changes and the record of successful intake in the same transaction.",
      "Giao dịch nguyên tử hoặc ghi nhận trọn bộ thay đổi, hoặc không ghi nhận thay đổi nào. Gửi lại an toàn nghĩa là có thể xử lý lại mà không đổi kết quả đã ghi nhận. Hai cơ chế xử lý hai vấn đề khác nhau: giao dịch bảo vệ khi công việc lỗi giữa chừng; mã định danh ổn định và phép kiểm nội dung giúp xử lý khi không rõ lô đã đến hay khi lô đã chốt được gửi lại. Hãy ghi dữ liệu và mục xác nhận đã nhận lô trong cùng một giao dịch.",
    ),
    moveReference: true,
  },
  "project-columns-prune-partitions": {
    explanation: b(
      "A columnar format groups column values for ranges of rows, making it possible to read fewer columns. A directory partition organizes files by a value; pruning uses that value to eliminate candidate files before reading their records. A filter still determines which rows qualify. The physical layout can reduce work for frequent queries, but too many distinct directory keys can produce small files and make listing expensive.",
      "Định dạng lưu theo cột gom giá trị từng cột trong một nhóm dòng, nhờ đó có thể chỉ đọc các cột cần dùng. Phân vùng theo thư mục xếp tệp theo giá trị của một trường; bộ đọc có thể dựa vào giá trị đó để bỏ cả nhóm tệp trước khi đọc từng dòng. Điều kiện lọc vẫn quyết định giữ dòng nào. Bố trí tệp hợp với truy vấn thường dùng có thể giảm lượng đọc, nhưng quá nhiều giá trị để chia thư mục sẽ dễ tạo tệp nhỏ và làm chậm bước liệt kê.",
    ),
    book: [
      7,
      "7.8–7.9",
      b(
        "Compare the organization of CSV and Parquet. Which format can skip unneeded columns and what additional benefit can a directory layout provide?",
        "So sánh cách tổ chức dữ liệu của CSV và Parquet. Định dạng nào cho phép bỏ qua cột không cần đọc? Chia tệp theo thư mục còn có thể giúp gì?",
      ),
    ],
    moveReference: true,
  },
  "protect-shipment-grain": {
    explanation: b(
      "A join produces one result row for each matching pair. A left join also keeps unmatched left rows; it does not promise one result row per left row. To enrich a report and keep its grain, test that the lookup key is unique and that the left-side identifier still appears once. Separate no matching key from a matched row with a missing attribute.",
      "Phép nối sinh một dòng kết quả cho mỗi cặp khớp khóa. Nối trái giữ cả dòng bên trái không tìm được cặp, nhưng không bảo đảm mỗi dòng bên trái chỉ ra một dòng kết quả. Muốn bổ sung thông tin mà vẫn giữ một dòng cho mỗi đối tượng ban đầu, hãy kiểm tra khóa bảng tra không trùng và mã bên trái vẫn chỉ xuất hiện một lần. Phân biệt không tìm được khóa với tìm được dòng nhưng dòng đó thiếu thông tin.",
    ),
    book: [
      12,
      "12.3.1 and 12.3.3",
      b(
        "Identify the keys and their expected cardinality before reading the join implementation.",
        "Trước khi đọc mã nối, xác định các khóa và dự kiến mỗi khóa có thể khớp với bao nhiêu dòng.",
      ),
    ],
    moveReference: true,
  },
  "compare-row-and-clock-windows": {
    explanation: b(
      "A row window counts positions in an ordered group. A time window includes records whose timestamps fall inside a stated range. They agree only under suitable spacing and boundary rules. With irregular measurements or tied times, define ordering and endpoint inclusion explicitly. Neither method can recover a check that was never recorded.",
      "Cửa sổ theo dòng lấy các vị trí liền trước hoặc liền sau theo thứ tự đã chọn trong mỗi nhóm. Cửa sổ theo thời gian lấy các bản ghi có mốc giờ nằm trong khoảng đã định. Hai cách chỉ cho cùng kết quả khi nhịp ghi dữ liệu và quy tắc tính mốc biên phù hợp. Nếu các lượt đo không đều hoặc trùng giờ, hãy nói rõ thứ tự và có tính mốc biên hay không. Cả hai cách đều không khôi phục được lượt kiểm chưa từng được ghi.",
    ),
    moveReference: true,
  },
  "sql-and-dataframe-parity": {
    explanation: b(
      "Two implementations agree only relative to a shared input, grain, schema and missing-value rule. SQL COUNT(*) counts rows, whereas COUNT(column) excludes nulls in that expression. Even identical totals can conceal errors that cancel across groups. Compare keys and values at the declared grain in both directions; agreement is not proof that both implementations encoded the right business rule.",
      "Chỉ có thể nói hai cách tính khớp nhau khi dùng cùng đầu vào, cùng cấp tổng hợp, cùng kiểu dữ liệu và cùng quy tắc xử lý giá trị thiếu. Trong SQL, COUNT(*) đếm dòng, còn COUNT(cột) bỏ giá trị null của cột đó. Tổng chung giống nhau vẫn có thể do sai lệch ở các nhóm bù trừ nhau. Hãy đối chiếu khóa và giá trị ở đúng cấp báo cáo theo cả hai chiều. Khớp kết quả chưa chứng minh cả hai bên đã dùng đúng quy tắc nghiệp vụ.",
    ),
    book: [
      11,
      "11.3",
      b(
        "Locate the temporary view that lets SQL query a DataFrame. State which input must stay fixed when checking parity.",
        "Tìm khung nhìn tạm (temporary view) mà SQL dùng để truy vấn DataFrame. Khi đối chiếu hai cách tính thì cần giữ nguyên đầu vào nào?",
      ),
    ],
    moveReference: true,
  },
  "explore-the-paired-sample": {
    explanation: b(
      "Pearson correlation describes the direction and strength of linear association between two measured quantities. Each pair must belong to the same unit, and the coefficient is undefined if either quantity is constant. Dropping incomplete pairs changes the set being described; show its size and what was excluded. A strong association does not show that changing one quantity causes a change in the other.",
      "Hệ số tương quan Pearson cho biết chiều và độ mạnh của mối liên hệ tuyến tính giữa hai đại lượng đo được. Mỗi cặp giá trị phải thuộc cùng một đối tượng. Nếu một đại lượng không đổi, hệ số không xác định. Bỏ các cặp thiếu dữ liệu làm thay đổi tập đang được mô tả, nên cần ghi số cặp còn lại và số trường hợp bị loại. Tương quan mạnh không chứng minh thay đổi một đại lượng sẽ làm đại lượng kia thay đổi.",
    ),
    moveReference: true,
  },
  "draw-and-weight-a-stratified-followup-sample": {
    explanation: b(
      "Strata are non-overlapping groups covering the sampling frame. With a simple random sample inside a stratum, each selected unit represents N/n units from that stratum, with N eligible and n selected. An equally sized sample from each stratum does not make the strata equally large in the population. Weights address the sampling design, not unknown outcomes or uncertainty from drawing a finite sample.",
      "Khi lấy mẫu phân tầng, chia toàn bộ danh sách lấy mẫu thành các nhóm không trùng nhau. Nếu chọn ngẫu nhiên đơn giản trong một tầng có N đối tượng và lấy n, mỗi đối tượng được chọn đại diện cho N/n đối tượng trong tầng đó. Lấy cùng số lượng ở các tầng không có nghĩa là các tầng chiếm tỷ trọng bằng nhau trong tổng thể. Trọng số giúp tính đúng theo cách lấy mẫu, nhưng không tự bổ sung kết quả chưa biết hay loại bỏ sai số chọn mẫu.",
    ),
    moveReference: true,
  },
  "repeatable-shipment-report": {
    explanation: b(
      "A repeatable report names the input versions, transformation rules and dependencies, then produces the expected evidence from a fresh run. Distinguish rerunning the same computation from validating it against an independent reference: the first can repeat a bug perfectly. Compare identities, values and missing categories at the declared grain before treating a result as decision evidence.",
      "Muốn người khác chạy lại được báo cáo, cần ghi rõ phiên bản đầu vào, quy tắc xử lý và thư viện cần dùng, rồi tạo được kết quả dự kiến từ một lần chạy mới. Chạy lại cùng phép tính khác với đối chiếu bằng nguồn độc lập: một chương trình sai vẫn có thể lặp lại y nguyên lỗi cũ. Trước khi dùng kết quả để ra quyết định, hãy kiểm tra mã, giá trị và các trường hợp thiếu dữ liệu theo đúng cấp của báo cáo.",
    ),
    book: [
      17,
      "17.1.1 and 17.1.4",
      b(
        "Trace the full input-to-output pipeline. Identify where to add independent checks before making an exported report visible.",
        "Theo dõi quy trình từ đầu vào đến tệp kết quả. Đánh dấu những chỗ có thể thêm phép kiểm độc lập trước khi công bố báo cáo.",
      ),
    ],
  },
  "publish-complete-report-versions": {
    explanation: b(
      "Separate constructing a version, validating it and making it current. Readers should resolve one active version and use its files together, rather than pick the newest copy of each file. An atomic pointer replacement on a compatible filesystem can prevent readers from seeing a partly updated pointer. It does not by itself guarantee recovery after power loss or protect against competing writers.",
      "Tách ba việc: tạo phiên bản, kiểm tra phiên bản và chọn bản đang công bố. Người đọc phải xác định một phiên bản rồi dùng tất cả tệp thuộc bản đó, không chọn riêng tệp mới nhất của từng loại. Trên hệ tệp hỗ trợ thao tác thay thế nguyên tử, việc đổi tệp chỉ đến phiên bản có thể ngăn người đọc thấy nội dung cập nhật dở. Riêng thao tác đó không bảo đảm khôi phục sau khi mất điện hay ngăn hai bên ghi đè lên nhau.",
    ),
    moveReference: true,
  },
} satisfies Record<string, Foundation>;

export function withAnalyticsFoundation(
  key: string,
  body: string,
  lang: Locale,
) {
  const lesson: Foundation | undefined =
    analyticsFoundations[key as keyof typeof analyticsFoundations];
  if (!lesson) return body;
  const blocks = [
    readingSection(
      b("Foundations", "Kiến thức nền"),
      lesson.explanation[lang],
      lang,
    ),
  ];
  if (lesson.book) {
    const [chapter, section, prompt] = lesson.book;
    const url = `https://livebook.manning.com/book/spark-in-action-with-examples-in-java/chapter-${chapter}`;
    const label = lang ? "Giáo trình (tiếng Anh)" : "Textbook reading";
    blocks.push(
      `${label}: [Perrin, *Spark in Action*, 2e, §${section}](${url}). ${prompt[lang]}`,
    );
  }
  const delimiter = "\n\n::end-reading-answer\n\n";
  const end = body.lastIndexOf(delimiter);
  if (lesson.moveReference && end >= 0) {
    let source = body.slice(end + delimiter.length);
    if (key === "draw-and-weight-a-stratified-followup-sample") {
      source = b(
        "Read §6.1, Estimating the Population Total, in [Penn State STAT 506](https://online.stat.psu.edu/stat506/Lesson06). Compare the population share Nₕ/N of a stratum with its sample share. A proportion is a mean when outcomes are coded 0 or 1.",
        "Trong [Penn State STAT 506](https://online.stat.psu.edu/stat506/Lesson06) (tiếng Anh), đọc phần ước lượng tổng thể ở §6.1, mục Estimating the Population Total. So tỷ trọng Nₕ/N của một tầng trong tổng thể với tỷ trọng của tầng đó trong mẫu. Khi mã hóa kết quả thành 0 hoặc 1, giá trị trung bình chính là tỷ lệ.",
      )[lang];
    }
    blocks.push(
      source.replace(
        /^Source(?: \(tiếng Anh\))?: /,
        lang ? "Tài liệu tham khảo (tiếng Anh): " : "Reference: ",
      ),
    );
    body = body.slice(0, end) + "\n\n::end-reading-answer";
  }
  return [...blocks, body].join("\n\n");
}
