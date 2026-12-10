import { b } from "./contract";
import {
  both,
  codePrompt,
  one,
  type Bank,
  type ChoiceFamily,
  type Pair,
  type Text,
} from "./review-builder";

const hubs = ["EAST", "NORTH", "PARK", "SOUTH", "WEST"];
const family = (
  key: string,
  make: (hub: string, i: number) => ReturnType<typeof one>,
): ChoiceFamily => ({ key, cases: hubs.map(make) });
const chooseTwo = (en: string, vi: string) =>
  b(en + " Select two.", vi + " Chọn hai.");
const context = (hub: string, question: Text) =>
  b(`For ${hub}: ${question[0]}`, `Tại ${hub}: ${question[1]}`);

const easy = [
  family("cache-or-local-checkpoint", (hub, i) =>
    one(
      b(
        `A report for ${hub} has ${i + 2} cached partitions. Their original inputs are unchanged. What distinguishes releasing an inherited cache from losing the blocks of a materialized local checkpoint?`,
        `Báo cáo tại ${hub} có ${i + 2} phân vùng lưu đệm, đầu vào gốc không đổi. Xóa bộ nhớ đệm còn quan hệ phụ thuộc khác gì với mất khối của checkpoint cục bộ đã tạo?`,
      ),
      b(
        "The cache can be recomputed through its parent; a local checkpoint may already have dropped that parent.",
        "Bộ nhớ đệm có thể tính lại từ nguồn; checkpoint cục bộ có thể đã bỏ quan hệ phụ thuộc đó.",
      ),
      b(
        "Both always restart from a durable published file.",
        "Cả hai luôn chạy lại từ tệp bền vững đã công bố.",
      ),
      b(
        "The local checkpoint necessarily keeps all original dependencies.",
        "Checkpoint cục bộ chắc chắn giữ mọi phụ thuộc ban đầu.",
      ),
      b(
        "Releasing a cache necessarily changes the business predicate.",
        "Giải phóng bộ nhớ đệm chắc chắn làm đổi điều kiện nghiệp vụ.",
      ),
    ),
  ),
  family("close-estimate-different-verdict", (hub, i) =>
    one(
      b(
        `At ${hub}, an exact count of ${i + 400} reaches the review threshold of the same value. The approximate count is one lower and within tolerance. What should the audit flag?`,
        `Tại ${hub}, số chính xác ${i + 400} vừa chạm ngưỡng xem lại. Số ước lượng thấp hơn một nhưng sai số vẫn trong mức cho phép. Bảng kiểm định cần báo gì?`,
      ),
      b(
        "Error is within tolerance, but the threshold decision changed.",
        "Sai số trong mức cho phép nhưng kết luận tại ngưỡng đã đổi.",
      ),
      b(
        "Both checks pass because the counts are close.",
        "Cả hai kiểm tra đạt vì hai số đếm gần nhau.",
      ),
      b(
        "Both checks fail because any nonzero error is unacceptable.",
        "Cả hai kiểm tra không đạt vì sai số khác 0 đều không chấp nhận.",
      ),
      b(
        "The exact and approximate decisions are unknown.",
        "Không xác định được cả kết luận chính xác lẫn gần đúng.",
      ),
    ),
  ),
  family("rank-band-not-a-time-bound", (hub, i) =>
    one(
      b(
        `At ${hub}, admissible ranks for an approximate p90 include deliveries of 10 minutes and ${i + 65} minutes. What follows from the rank guarantee alone?`,
        `Tại ${hub}, dải hạng được phép của p90 gần đúng có các đơn giao trong 10 phút và ${i + 65} phút. Chỉ từ giới hạn hạng, có thể kết luận gì?`,
      ),
      b(
        "Either value may fit the rank check, and the operational threshold can distinguish them.",
        "Cả hai giá trị có thể đạt kiểm tra hạng, nhưng ngưỡng vận hành vẫn có thể cho hai kết luận.",
      ),
      b(
        "The error in minutes cannot exceed the number of ranks allowed.",
        "Sai số theo phút không thể vượt số hạng cho phép.",
      ),
      b(
        "The smaller time must be the exact p90.",
        "Số phút nhỏ hơn chắc chắn là p90 chính xác.",
      ),
      b(
        "The average of the two times must be the approximate p90.",
        "Trung bình hai số phút chắc chắn là p90 gần đúng.",
      ),
    ),
  ),
  family("union-overlap-before-count", (hub, i) =>
    one(
      b(
        `Two ${hub} batches each have ${i + 3} distinct known customers and share one ID. Which operation gives the exact count for the whole hub?`,
        `Hai lô tại ${hub} mỗi lô có ${i + 3} khách đã biết không trùng; có một mã chung. Phép nào cho số đếm chính xác của cả điểm?`,
      ),
      b(
        "Union the distinct IDs, then count the union.",
        "Hợp các tập mã không trùng rồi đếm tập hợp.",
      ),
      b(
        "Add the two batch distinct counts.",
        "Cộng số khách không trùng của hai lô.",
      ),
      b("Keep only the common ID.", "Chỉ giữ mã chung."),
      b(
        "Use the number of dispatches as the customer count.",
        "Dùng số vận đơn làm số khách.",
      ),
    ),
  ),
  family("frequency-not-percentile", (hub, i) =>
    one(
      b(
        `At ${hub}, two batches have different measured counts and different p90 values. The original whole-minute frequencies are retained for ${i + 2} distinct values. Which summary can recover the exact pooled p90?`,
        `Tại ${hub}, hai lô khác số đơn có số đo và khác p90. Bảng tần số gốc còn lưu ${i + 2} giá trị phút khác nhau. Thông tin nào giúp tính p90 chung chính xác?`,
      ),
      b(
        "Add frequencies for each exact minute and locate the pooled rank.",
        "Cộng tần số của từng số phút chính xác rồi tìm hạng trên toàn bộ số đo.",
      ),
      b(
        "Average the two p90 values, weighted only by row counts.",
        "Lấy trung bình hai p90, dùng số dòng làm trọng số.",
      ),
      b(
        "Take the smaller p90 because it covers more observations.",
        "Lấy p90 nhỏ hơn vì bao quát nhiều số đo hơn.",
      ),
      b(
        "Average the two batch minima and label it p90.",
        "Lấy trung bình hai giá trị nhỏ nhất rồi ghi là p90.",
      ),
    ),
  ),
  family("shuffle-write-not-disk-spill", (hub, i) =>
    one(
      b(
        `A local aggregation for ${hub} writes ${i + 12} shuffle records and records zero disk spill. What does this establish?`,
        `Phép tổng hợp cục bộ tại ${hub} ghi ${i + 12} bản ghi trao đổi, nhưng chỉ số ghi tràn ra đĩa bằng 0. Có thể kết luận gì?`,
      ),
      b(
        "It wrote shuffle data without recording disk spill.",
        "Có ghi dữ liệu trao đổi nhưng không ghi nhận phần tràn ra đĩa.",
      ),
      b(
        "No data crossed a shuffle boundary.",
        "Không dữ liệu nào đi qua bước trao đổi.",
      ),
      b(
        "Every shuffle byte necessarily stayed in memory.",
        "Mọi byte trao đổi chắc chắn luôn nằm trong bộ nhớ.",
      ),
      b("It read that many source files.", "Đã đọc đúng chừng đó tệp nguồn."),
    ),
  ),
  family("successful-retry-not-a-new-partition", (hub, i) =>
    one(
      b(
        `In one report for ${hub}, partition ${i} fails at attempt 0 and returns a result at attempt 1. How should the report and diagnostic count it?`,
        `Trong báo cáo tại ${hub}, phân vùng ${i} lỗi ở lần 0 và trả kết quả ở lần 1. Báo cáo và bảng theo dõi nên đếm thế nào?`,
      ),
      b(
        "One partition result and two attempt events.",
        "Một kết quả phân vùng và hai sự kiện lần chạy.",
      ),
      b(
        "Two partition results, because the first task handled rows.",
        "Hai kết quả phân vùng vì tác vụ đầu đã xử lý dòng.",
      ),
      b(
        "No partition result, because the first attempt failed.",
        "Không có kết quả vì lần đầu lỗi.",
      ),
      b(
        "Two new dispatch batches, each with a new business key.",
        "Hai lô vận đơn mới, mỗi lô dùng khóa nghiệp vụ mới.",
      ),
    ),
  ),
  family("same-rows-different-source-bytes", (hub, i) =>
    one(
      b(
        `Two source tasks for ${hub} each read ${i + 12} records. One reads much more input data in bytes. What further comparison would help explain a difference in task duration?`,
        `Hai tác vụ đọc nguồn tại ${hub} cùng đọc ${i + 12} bản ghi. Một tác vụ đọc nhiều byte hơn hẳn. Nên xem thêm gì để giải thích chênh lệch thời gian chạy?`,
      ),
      b(
        "Compare task durations and other relevant stage metrics, such as spill and shuffle reads.",
        "So thời gian tác vụ và chỉ số liên quan của giai đoạn, như ghi tạm ra đĩa và lượng đọc sau trao đổi.",
      ),
      b(
        "Use row counts alone, since equal counts rule out different costs.",
        "Chỉ dùng số dòng, vì số dòng bằng nhau loại trừ chênh lệch chi phí.",
      ),
      b(
        "Treat the source bytes as the exact bytes transferred during a shuffle.",
        "Coi số byte nguồn là số byte thực tế trao đổi qua shuffle.",
      ),
      b(
        "Count the higher-byte task twice in the business report.",
        "Đếm tác vụ có nhiều byte hơn hai lần trong báo cáo nghiệp vụ.",
      ),
    ),
  ),
  family("same-count-sparse-partitions", (hub, i) =>
    one(
      b(
        `A diagnostic for ${hub} shows ${i + 8} partition slots but only two partition IDs in its grouped row counts. What goes in the occupancy table for the other slots?`,
        `Bảng kiểm tra tại ${hub} có ${i + 8} phân vùng, nhưng kết quả đếm nhóm chỉ có hai mã phân vùng. Điền gì cho các phân vùng còn lại?`,
      ),
      b(
        "A zero load for each absent slot.",
        "Mỗi phân vùng vắng mặt có tải bằng 0.",
      ),
      b(
        "The mean load of the two observed slots.",
        "Tải trung bình của hai phân vùng quan sát được.",
      ),
      b(
        "A positive load because all slots were requested.",
        "Tải dương vì đã yêu cầu đủ số phân vùng.",
      ),
      b(
        "A new shipment count equal to the number of empty slots.",
        "Số vận đơn mới bằng số phân vùng rỗng.",
      ),
    ),
  ),
  family("adaptive-plan-after-action", (hub, i) =>
    one(
      b(
        `For ${hub}, a grouped query starts with ${i + 10} shuffle partitions. Its final adaptive plan reads coalesced partitions and its group counts match the fixed plan. What changed?`,
        `Truy vấn nhóm tại ${hub} bắt đầu với ${i + 10} phân vùng trao đổi. Kế hoạch thích ứng cuối đọc các phân vùng đã gộp; số đếm nhóm vẫn khớp với kế hoạch cố định. Điều gì đã đổi?`,
      ),
      b(
        "The execution layout, not the answer for these inputs.",
        "Cách chia việc đã đổi, không phải kết quả trên đầu vào này.",
      ),
      b(
        "The definition of a measured delivery.",
        "Cách xác định một đơn có số đo.",
      ),
      b("The number of dispatches in the source.", "Số vận đơn trong nguồn."),
      b(
        "The number of distinct hubs must have fallen.",
        "Số điểm phân biệt chắc chắn đã giảm.",
      ),
    ),
  ),
  family("grouping-vs-partitions", (hub, i) =>
    one(
      b(
        `A network report includes ${hub}. With adaptive execution off, the team increases the shuffle partitions from ${i + 2} to ${i + 5} and keeps the same groupBy("hub"). What should remain unchanged?`,
        `Báo cáo toàn mạng có điểm ${hub}. Nhóm tắt thực thi thích ứng, tăng số phân vùng trao đổi từ ${i + 2} lên ${i + 5} và vẫn dùng groupBy("hub"). Kết quả nào phải giữ nguyên?`,
      ),
      b(
        "The keys and counts of the hub groups.",
        "Khóa và số đếm của các nhóm theo điểm.",
      ),
      b(
        "The number of partitions configured for the shuffle.",
        "Số phân vùng đã cấu hình cho bước trao đổi.",
      ),
      b(
        "The exact task IDs and placement of every group.",
        "Mã tác vụ và vị trí chính xác của từng nhóm.",
      ),
      b(
        "The number of partitions that must be nonempty.",
        "Số phân vùng bắt buộc có dữ liệu.",
      ),
    ),
  ),
  family("plan-without-a-read", (hub, i) =>
    one(
      b(
        `A phase for ${hub} displays InMemoryTableScan. Its action later submits ${i + 1} jobs, but read counters are missing. What can the audit say?`,
        `Một bước tại ${hub} có InMemoryTableScan. Lệnh sau đó gửi ${i + 1} công việc, nhưng không có số đếm lượt đọc. Có thể kết luận gì?`,
      ),
      b(
        "The plan can read a cache, but actual cache reuse was not established.",
        "Kế hoạch có thể đọc bộ nhớ đệm, nhưng chưa xác nhận đã dùng lại dữ liệu.",
      ),
      b(
        "Every partition was read only from cache.",
        "Mọi phân vùng chỉ được đọc từ bộ nhớ đệm.",
      ),
      b(
        "The jobs did not run because the cache appeared in the plan.",
        "Các công việc không chạy vì kế hoạch có bộ nhớ đệm.",
      ),
      b(
        "The original source was read exactly once per job.",
        "Mỗi công việc đọc nguồn gốc đúng một lần.",
      ),
    ),
  ),
  family("lazy", (hub, i) =>
    one(
      codePrompt(
        context(
          hub,
          b(
            "Which line asks Spark to return a result?",
            "Dòng nào yêu cầu Spark trả kết quả?",
          ),
        ),
        `a = rows.filter(F.col("hours") >= ${i})\nb = a.groupBy("hub").count()\nc = b.collect()`,
      ),
      b("The third line, collect().", "Dòng thứ ba, collect()."),
      b("The first line, filter().", "Dòng thứ nhất, filter()."),
      b(
        "The second line, groupBy().count().",
        "Dòng thứ hai, groupBy().count().",
      ),
      b(
        "None; all three are only transformations.",
        "Không dòng nào; cả ba chỉ khai báo phép biến đổi.",
      ),
    ),
  ),
  family("driver", (hub) =>
    one(
      context(
        hub,
        b(
          "A task has finished counting its partition. Which component coordinates the final job and receives collect() output?",
          "Một tác vụ đã đếm xong phân vùng. Thành phần nào điều phối công việc và nhận kết quả collect()?",
        ),
      ),
      b("The driver.", "Driver, tức tiến trình điều phối."),
      b("The CSV source file.", "Tệp CSV nguồn."),
      b("The partition key.", "Khóa phân vùng."),
      b(
        "The Spark executor writing the other partition.",
        "Tiến trình đang ghi phân vùng khác.",
      ),
    ),
  ),
  family("exchange", (hub, i) =>
    one(
      context(
        hub,
        b(
          `The plan has Exchange hashpartitioning(hub, ${i + 2}) before its final grouped count. What does this Exchange arrange?`,
          `Kế hoạch có Exchange hashpartitioning(hub, ${i + 2}) trước lần đếm theo nhóm cuối cùng. Bước này làm gì?`,
        ),
      ),
      b(
        "Bring records or partial results for the same hub key together.",
        "Gom dòng hoặc kết quả tạm có cùng mã điểm về cùng nơi.",
      ),
      b(
        "Convert the hub code to elapsed hours.",
        "Đổi mã điểm thành số giờ thực tế.",
      ),
      b(
        "Ensure exactly one source file per hub.",
        "Bảo đảm mỗi điểm có đúng một tệp đầu vào.",
      ),
      b(
        "Evaluate whether the business data contains missing durations.",
        "Đánh giá dữ liệu nghiệp vụ có thiếu thời gian không.",
      ),
    ),
  ),
  family("pickup", (hub, i) =>
    one(
      context(
        hub,
        b(
          `An analyst needs only ${i + 2} final hub rows from millions of shipments. What should be collected to the driver?`,
          `Người phân tích chỉ cần ${i + 2} dòng tổng hợp từ hàng triệu vận đơn. Nên lấy dữ liệu nào về driver?`,
        ),
      ),
      b(
        "The bounded grouped result after aggregation.",
        "Bảng kết quả nhỏ sau khi tổng hợp.",
      ),
      b("Every raw shipment before filtering.", "Mọi vận đơn trước khi lọc."),
      b(
        "Every row that belongs to one arbitrary partition.",
        "Mọi dòng thuộc một phân vùng tùy ý.",
      ),
      b(
        "The entire dataset twice so the driver can check duplicates.",
        "Toàn bộ dữ liệu hai lần để driver kiểm tra trùng.",
      ),
    ),
  ),
];

const medium = [
  family("parts", (hub, i) =>
    both(
      context(
        hub,
        chooseTwo(
          `One partition has 1 on time out of 1 measured. Another has 2 out of ${i + 5}. What can the merge stage report?`,
          `Một phân vùng đúng hẹn 1/1 đơn có số đo. Phân vùng kia đúng hẹn 2/${i + 5}. Bước gộp báo được gì?`,
        ),
      ),
      b(
        "There are three known on-time orders across these partitions.",
        "Hai phân vùng có tổng cộng ba đơn xác nhận đúng hẹn.",
      ),
      b(
        `The pooled measured rate is 3/${i + 6}.`,
        `Tỷ lệ gộp trong nhóm có số đo là 3/${i + 6}.`,
      ),
      b(
        "Use two partitions as the denominator.",
        "Dùng số phân vùng là hai làm mẫu số.",
      ),
      b(
        "The mean of the two rates is the pooled result.",
        "Trung bình hai tỷ lệ là tỷ lệ gộp.",
      ),
    ),
  ),
  family("local", (hub, i) =>
    both(
      context(
        hub,
        chooseTwo(
          `A Spark pipeline returns the same ${i + 2} groups as pandas on a laptop. What has actually been demonstrated?`,
          `Chạy Spark trên máy cá nhân cho cùng ${i + 2} nhóm như pandas. Kết quả này chứng minh được gì?`,
        ),
      ),
      b(
        "Both implementations agree on the checked input.",
        "Hai cách cho cùng kết quả trên đầu vào đã kiểm tra.",
      ),
      b(
        "The pipeline can be tested without a production cluster.",
        "Có thể kiểm tra quy trình mà chưa cần cụm chạy thật.",
      ),
      b(
        "An actual cluster cannot encounter network bottlenecks.",
        "Cụm thật sẽ không bị nghẽn mạng.",
      ),
      b(
        "The laptop runtime proves which production cluster configuration is fastest.",
        "Thời gian chạy máy cá nhân chứng minh cấu hình cụm thật nào nhanh nhất.",
      ),
    ),
  ),
  family("missing-partial", (hub, i) =>
    both(
      context(
        hub,
        chooseTwo(
          `An extra partition adds ${i + 3} shipments with no duration. No other data changes. What happens to the pooled report?`,
          `Một phân vùng mới thêm ${i + 3} đơn thiếu thời gian. Các dữ liệu khác giữ nguyên. Báo cáo gộp đổi thế nào?`,
        ),
      ),
      b("The total increases.", "Tổng số đơn tăng."),
      b(
        "The measured denominator is unchanged.",
        "Mẫu số có số đo giữ nguyên.",
      ),
      b(
        "The new rows are confirmed late.",
        "Các dòng mới được xác nhận giao trễ.",
      ),
      b(
        "The number of known on-time shipments increases.",
        "Số đơn xác nhận đúng hẹn tăng.",
      ),
    ),
  ),
  family("filter", (hub, i) =>
    both(
      codePrompt(
        context(
          hub,
          chooseTwo(
            "What does changing the filter do here?",
            "Đổi điều kiện lọc ở đây có tác dụng gì?",
          ),
        ),
        `report = rows.filter(F.col("hours") > ${i + 8}).groupBy("hub").count()\nreport.collect()`,
      ),
      b(
        "It can change which rows enter the grouping.",
        "Có thể đổi những dòng đi vào bước nhóm.",
      ),
      b(
        "Changing the condition does not eliminate the need to combine partial counts for the same key.",
        "Đổi điều kiện không làm mất nhu cầu gộp số đếm tạm theo cùng khóa.",
      ),
      b(
        "It guarantees each input partition contains only one hub.",
        "Nó bảo đảm mỗi phân vùng đầu vào chỉ có một điểm.",
      ),
      b(
        "It makes the whole calculation run on pandas.",
        "Nó chuyển toàn bộ phép tính sang pandas.",
      ),
    ),
  ),
];

const hard = [
  family("peer-task-disk-spill-diagnosis", (hub, i) =>
    both(
      b(
        `For ${hub}, successful task ${i + 40} has ordinary shuffle read, a positive disk-spill metric and a much longer duration than its stage peers. Which two interpretations are justified?`,
        `Tại ${hub}, tác vụ thành công ${i + 40} có lượng đọc sau trao đổi bình thường, chỉ số ghi tạm ra đĩa dương và chạy lâu hơn hẳn các tác vụ cùng giai đoạn. Hai nhận định nào có căn cứ?`,
      ),
      b(
        "Inspect spill and the task timeline even without unusually high shuffle read.",
        "Kiểm tra lượng ghi tạm và diễn biến tác vụ dù lượng đọc không cao bất thường.",
      ),
      b(
        "The table alone does not identify the operation that caused the delay.",
        "Chỉ bảng này chưa chỉ ra phép xử lý nào gây chậm.",
      ),
      b(
        "All tasks with larger reads must have spilled more.",
        "Tác vụ nào đọc nhiều hơn cũng phải ghi tạm nhiều hơn.",
      ),
      b(
        "Include any failed attempts as successful peers when comparing durations.",
        "Coi lượt lỗi như tác vụ thành công khi so thời gian.",
      ),
    ),
  ),
  family("skew", (hub, i) =>
    both(
      context(
        hub,
        chooseTwo(
          `After a grouped operation, one shuffle task gets ${i + 80}% of all intermediate records. Which follow-ups fit this symptom?`,
          `Sau một phép nhóm, một tác vụ nhận ${i + 80}% tổng số bản ghi trung gian. Hai bước nào phù hợp với dấu hiệu này?`,
        ),
      ),
      b(
        "Compare key frequencies to see whether one key dominates.",
        "So tần suất các khóa để xem có một khóa chiếm phần lớn không.",
      ),
      b(
        "Inspect per-task input and duration rather than using only the mean task time.",
        "Xem đầu vào và thời gian từng tác vụ thay vì chỉ nhìn trung bình.",
      ),
      b(
        "Assume network throughput is identical on every worker and rule out skew.",
        "Giả định mọi máy có cùng tốc độ mạng rồi loại trừ mất cân bằng.",
      ),
      b(
        "Fix the diagnosis by collecting all raw rows to the driver.",
        "Khắc phục bằng cách lấy mọi dòng thô về driver.",
      ),
    ),
  ),
  family("many-groups", (hub, i) =>
    both(
      context(
        hub,
        chooseTwo(
          `A previously small dashboard switches its grouping key from hub to shipment ID and could return ${i + 9} million rows. Which two revisions address driver memory risk?`,
          `Báo cáo trước đây nhỏ, nay đổi khóa nhóm từ điểm sang mã vận đơn và có thể trả ${i + 9} triệu dòng. Hai cách sửa nào xử lý rủi ro bộ nhớ ở driver?`,
        ),
      ),
      b(
        "Write the detailed output to distributed storage.",
        "Ghi kết quả chi tiết vào kho lưu trữ phân tán.",
      ),
      b(
        "Collect a bounded summary that directly answers the dashboard question.",
        "Chỉ lấy về bảng nhỏ trả lời đúng câu hỏi của báo cáo.",
      ),
      b(
        "Sort by shipment ID and collect every row as before.",
        "Sắp theo mã rồi lấy về mọi dòng như cũ.",
      ),
      b(
        "Assume grouping always returns a small result.",
        "Mặc định cứ nhóm thì kết quả nhỏ.",
      ),
    ),
  ),
  family("unweighted", (hub, i) =>
    both(
      codePrompt(
        context(
          hub,
          chooseTwo(
            "Which changes make the pooled measured rate correct for different partition sizes?",
            "Hai thay đổi nào giúp tính đúng tỷ lệ gộp khi các phân vùng có quy mô khác nhau?",
          ),
        ),
        `rates = [1 / 1, 2 / ${i + 7}]\ncombined = sum(rates) / len(rates)`,
      ),
      b(
        "Preserve counts before merging rather than keeping only rounded rates.",
        "Giữ số đếm trước khi gộp thay vì chỉ giữ tỷ lệ làm tròn.",
      ),
      b(
        "Divide summed on-time counts by summed measured counts.",
        "Chia tổng số đúng hẹn cho tổng số có số đo.",
      ),
      b(
        "Give every partition the same weight regardless of its denominator.",
        "Cho mọi phân vùng cùng trọng số bất kể mẫu số.",
      ),
      b(
        "Treat unmeasured orders as observed late orders.",
        "Coi các đơn thiếu số đo là đơn đã xác nhận trễ.",
      ),
    ),
  ),
  family("partition-count", (hub, i) =>
    both(
      context(
        hub,
        chooseTwo(
          `A one-file example shows a hash Exchange using ${i + 4} partitions. What conclusions are justified?`,
          `Ví dụ đọc một tệp xuất hiện bước Exchange theo hàm băm dùng ${i + 4} phân vùng. Có thể kết luận gì?`,
        ),
      ),
      b(
        "Input file count and exchange partition count describe different stages.",
        "Số tệp đầu vào và số phân vùng trao đổi thuộc hai bước khác nhau.",
      ),
      b(
        "Even a single small file can lead Spark to plan an Exchange.",
        "Chỉ một tệp nhỏ vẫn có thể khiến Spark lập kế hoạch trao đổi dữ liệu.",
      ),
      b(
        "Spark has exactly that many machines.",
        "Cụm Spark có đúng từng đó máy.",
      ),
      b(
        "The plan reports which network is fastest in production.",
        "Kế hoạch cho biết mạng nào nhanh nhất khi chạy thật.",
      ),
    ),
  ),
];

const match: Pair[] = [
  [
    b(
      "A count is returned by a terminal action.",
      "Một lệnh cuối trả về số đếm.",
    ),
    b(
      "Spark has evaluated the required upstream work.",
      "Spark đã thực hiện các bước trước đó cần cho kết quả.",
    ),
  ],
  [
    b(
      "Physical plan contains a hash Exchange keyed by hub.",
      "Kế hoạch vật lý có Exchange theo hàm băm của mã điểm.",
    ),
    b(
      "Spark plans to redistribute partial records by key.",
      "Spark dự kiến phân lại kết quả tạm theo khóa.",
    ),
  ],
  [
    b(
      "An executor receives a task for an input partition.",
      "Một tiến trình thực thi nhận tác vụ của một phân vùng.",
    ),
    b(
      "It processes the assigned slice of data.",
      "Tiến trình xử lý phần dữ liệu được giao.",
    ),
  ],
  [
    b(
      "A small grouped table reaches the notebook through collect().",
      "Một bảng tổng hợp nhỏ về notebook qua collect().",
    ),
    b("The driver holds the resulting rows.", "Driver giữ các dòng kết quả."),
  ],
  [
    b(
      "All late orders are filtered before a summary.",
      "Các đơn trễ bị loại trước khi tổng hợp.",
    ),
    b(
      "Those orders no longer contribute to the grouped counts.",
      "Các đơn đó không còn đi vào số đếm theo nhóm.",
    ),
  ],
  [
    b(
      "A group receives partial counts from three tasks.",
      "Một nhóm nhận số đếm tạm từ ba tác vụ.",
    ),
    b(
      "The result must combine counts from all three tasks.",
      "Kết quả phải cộng số đếm từ cả ba tác vụ.",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    b(
      "A report brings millions of source rows to one process.",
      "Báo cáo đưa hàng triệu dòng thô về một tiến trình.",
    ),
    b(
      "Aggregate or export before collecting a bounded result.",
      "Tổng hợp hoặc xuất tệp trước khi lấy bảng nhỏ về.",
    ),
  ],
  [
    b(
      "The merged rate ignores denominator size.",
      "Tỷ lệ gộp bỏ qua độ lớn mẫu số.",
    ),
    b(
      "Retain additive numerator and denominator counts through the shuffle.",
      "Giữ tử số và mẫu số dạng số đếm để cộng sau khi trao đổi dữ liệu.",
    ),
  ],
  [
    b(
      "One key occupies almost all records of the longest shuffle task.",
      "Một khóa chiếm gần hết bản ghi trong tác vụ trao đổi chạy lâu nhất.",
    ),
    b(
      "Check the distribution of keys for skew.",
      "Kiểm tra phân bố khóa có lệch không.",
    ),
  ],
  [
    b(
      "A laptop timing is presented as proof of fast distributed execution.",
      "Thời gian trên máy cá nhân được coi là bằng chứng cụm chạy nhanh.",
    ),
    b(
      "Measure on representative clustered input and inspect execution indicators.",
      "Đo trên cụm với đầu vào đại diện rồi xem các chỉ số thực thi.",
    ),
  ],
  [
    b(
      "Two implementations disagree for only one hub but agree overall.",
      "Hai cách tính lệch ở một điểm nhưng tổng chung khớp.",
    ),
    b(
      "Compare by key and field, not just a total.",
      "So theo từng khóa và từng trường, không chỉ so tổng.",
    ),
  ],
  [
    b(
      "One configured partition number is treated as the count of input files.",
      "Số phân vùng trong cấu hình bị coi là số tệp đầu vào.",
    ),
    b(
      "Separate file layout, scan partitions, and shuffle partitions in the plan.",
      "Phân biệt cách bố trí tệp, phân vùng đọc và phân vùng trao đổi trong kế hoạch.",
    ),
  ],
];

export const distributedBank: Bank = { easy, medium, hard, match, diagnose };
