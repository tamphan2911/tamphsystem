import { b } from "./contract";
import {
  both,
  codePrompt,
  one,
  type Bank,
  type ChoiceFamily,
  type Pair,
} from "./review-builder";

const variants = [
  { hub: "COAST", deadline: 8, late: 9, short: 5, zeroId: "001", plainId: "1" },
  {
    hub: "DELTA",
    deadline: 12,
    late: 15,
    short: 9,
    zeroId: "002",
    plainId: "2",
  },
  {
    hub: "EAST",
    deadline: 16,
    late: 20,
    short: 13,
    zeroId: "003",
    plainId: "3",
  },
  {
    hub: "NORTH",
    deadline: 24,
    late: 28,
    short: 19,
    zeroId: "004",
    plainId: "4",
  },
  {
    hub: "WEST",
    deadline: 48,
    late: 50,
    short: 40,
    zeroId: "005",
    plainId: "5",
  },
] as const;
type Variant = (typeof variants)[number];
const family = (
  key: string,
  build: (x: Variant) => ReturnType<typeof one>,
): ChoiceFamily => ({ key, cases: variants.map(build) });

const easy = [
  family("promise-boundary-before-tolerance", ({ hub, deadline }) =>
    one(
      b(
        `Two sources at ${hub} report ${deadline} and ${deadline + 1} minutes for a promise of ${deadline}. The rule allows a two-minute difference only if on-time status agrees. How is the shipment classified?`,
        `Hai nguồn ở ${hub} báo ${deadline} và ${deadline + 1} phút cho cam kết ${deadline} phút. Quy tắc cho lệch tối đa hai phút nếu cùng kết luận đúng hay trễ. Đơn thuộc nhóm nào?`,
      ),
      b(
        "Unresolved because the measurements fall on opposite sides of the promise.",
        "Chưa xác minh vì hai số đo dẫn tới hai kết luận khác nhau về cam kết.",
      ),
      b(
        "On time because the smaller number meets the promise.",
        "Đúng hẹn vì số nhỏ hơn đạt cam kết.",
      ),
      b(
        "Late because all tolerated differences automatically count as late.",
        "Trễ vì mọi chênh lệch trong mức cho phép đều tính là trễ.",
      ),
      b(
        "On time because the difference is within two minutes.",
        "Đúng hẹn vì hai số lệch không quá hai phút.",
      ),
    ),
  ),
  family("same-count-different-roster", ({ hub, zeroId, plainId }) =>
    one(
      b(
        `Both extracts show the same shipment count for ${hub}. One shows ${zeroId} only before the correction and ${plainId} only after. What can you conclude?`,
        `Hai bản có cùng số đơn ở ${hub}. Mã ${zeroId} chỉ có trong bản đầu, còn ${plainId} chỉ có trong bản sửa. Kết luận được gì?`,
      ),
      b(
        "The roster changed despite the matching counts.",
        "Danh sách đơn đã thay đổi dù số đếm khớp.",
      ),
      b(
        "The IDs are the same once converted to numbers.",
        "Hai mã giống nhau khi đổi sang số.",
      ),
      b(
        "The later extract proves delivery performance improved.",
        "Bản sửa chứng minh hiệu quả giao hàng tăng.",
      ),
      b(
        "No audit is needed because the total is unchanged.",
        "Không cần đối chiếu vì tổng không đổi.",
      ),
    ),
  ),
  family("same-late-not-same-duration", ({ hub, deadline, late }) =>
    one(
      b(
        `At ${hub}, the promise is ${deadline} minutes. Two sources report ${late} and ${late + 2} minutes. The audit requires an exact duration match. How should it classify the order?`,
        `Tại ${hub}, đơn cam kết ${deadline} phút. Hai nguồn báo ${late} và ${late + 2} phút. Quy tắc yêu cầu hai số phút bằng nhau. Đơn được xếp vào nhóm nào?`,
      ),
      b(
        "Conflict, although both sources report lateness.",
        "Mâu thuẫn, dù cả hai nguồn đều ghi giao trễ.",
      ),
      b(
        "Verified late because both exceed the promise.",
        "Đã xác nhận giao trễ vì cả hai số đều vượt cam kết.",
      ),
      b(
        "No measurement because no duration met the promise.",
        "Không có số đo vì không số nào đạt cam kết.",
      ),
      b(
        "Gate only because it is the lower duration.",
        "Chỉ cổng có số đo vì số phút ở cổng thấp hơn.",
      ),
    ),
  ),
  family("read-ecdf-as-a-subset", ({ hub, late }) =>
    one(
      b(
        `The ECDF for ${hub} reads 75% at +${late} minutes using only verified rows. What does the chart support?`,
        `Đường ECDF của ${hub} đạt 75% tại +${late} phút và chỉ dùng đơn đã xác nhận. Có thể đọc kết quả thế nào?`,
      ),
      b(
        `One quarter of verified orders were more than ${late} minutes late.`,
        `Một phần tư số đơn đã xác nhận trễ hơn ${late} phút.`,
      ),
      b(
        `One quarter of all dispatches were more than ${late} minutes late.`,
        `Một phần tư tổng số đơn trễ hơn ${late} phút.`,
      ),
      b(
        `Three quarters of verified orders were exactly ${late} minutes late.`,
        `Ba phần tư số đơn đã xác nhận trễ đúng ${late} phút.`,
      ),
      b(
        "Three quarters of dispatches had two source records.",
        "Ba phần tư tổng số đơn có dòng ở cả hai nguồn.",
      ),
    ),
  ),
  family("id", ({ zeroId, plainId }) =>
    one(
      b(
        `Two distinct shipment IDs are ${zeroId} and ${plainId}. How should the CSV reader preserve them?`,
        `Hai vận đơn khác nhau có mã ${zeroId} và ${plainId}. Đọc CSV thế nào để giữ nguyên cả hai mã?`,
      ),
      b("Read the ID column as text.", "Đọc cột mã dưới dạng chuỗi."),
      b("Read the ID column as integers.", "Đọc cột mã dưới dạng số nguyên."),
      b(
        "Strip all leading zeros before checking uniqueness.",
        "Bỏ hết số 0 ở đầu rồi mới kiểm tra trùng.",
      ),
      b(
        "Use the duration in hours as the shipment ID.",
        "Dùng số giờ giao làm mã vận đơn.",
      ),
    ),
  ),
  family("deadline", ({ hub, deadline, late }) =>
    one(
      b(
        `At ${hub}, two orders promised ${deadline} hours have durations of ${deadline} and ${late} hours. Which is confirmed on time?`,
        `Tại ${hub}, hai đơn cùng cam kết ${deadline} giờ, thời gian thực tế là ${deadline} và ${late} giờ. Đơn nào xác nhận đúng hẹn?`,
      ),
      b(
        `Only the order at ${deadline} hours.`,
        `Chỉ đơn giao trong ${deadline} giờ.`,
      ),
      b(
        "Neither, because equality misses the deadline.",
        "Không đơn nào vì đúng bằng cam kết vẫn tính là trễ.",
      ),
      b(
        "Both, because each has an observed duration.",
        "Cả hai vì đều có số đo.",
      ),
      b(`Only the order at ${late} hours.`, `Chỉ đơn giao trong ${late} giờ.`),
    ),
  ),
  family("empty", ({ hub, deadline }) =>
    one(
      b(
        `All ${hub} orders promised ${deadline} hours, but no duration was observed. How should the dashboard label the observed on-time rate?`,
        `Các đơn tại ${hub} cùng cam kết ${deadline} giờ nhưng không đơn nào có số đo. Báo cáo nên ghi gì ở tỷ lệ đúng hẹn trong nhóm có số đo?`,
      ),
      b(
        "Undefined; there are no measured shipments.",
        "Không xác định; chưa có vận đơn nào có số đo.",
      ),
      b("0%; all orders were late.", "0%; mọi đơn đều trễ."),
      b(
        "100%; there is no evidence of a late order.",
        "100%; chưa thấy đơn nào trễ.",
      ),
      b(
        "Use the previous hub's measured rate without a label.",
        "Lấy tỷ lệ của điểm trước mà không ghi chú.",
      ),
    ),
  ),
  family("unit", ({ hub, zeroId }) =>
    one(
      b(
        `At ${hub}, three scans share ID ${zeroId}. The report should count dispatched shipments. What is the correct unit of a report input row?`,
        `Tại ${hub}, ba lượt quét cùng mã ${zeroId}. Báo cáo cần đếm vận đơn đã điều phối. Một dòng dùng để lập báo cáo nên đại diện cho gì?`,
      ),
      b(
        "One dispatched shipment, after applying a documented scan selection rule if needed.",
        "Một vận đơn đã điều phối, sau khi áp dụng quy tắc chọn lượt quét có ghi rõ nếu cần.",
      ),
      b(
        "One row for every scan regardless of ID.",
        "Một dòng cho mỗi lượt quét bất kể mã.",
      ),
      b(
        "One row for every hour the shipment took.",
        "Một dòng cho mỗi giờ vận chuyển.",
      ),
      b(
        "Only the earliest hub record regardless of shipment ID.",
        "Chỉ lấy dòng đầu tiên của điểm, bất kể mã vận đơn.",
      ),
    ),
  ),
];

const medium = [
  family("count-v-size", ({ hub, deadline, late }) =>
    both(
      codePrompt(
        b(
          `For ${hub}, promised hours are ${deadline} for each row. Select two true statements about this code.`,
          `Tại ${hub}, mỗi đơn cam kết ${deadline} giờ. Chọn hai nhận định đúng về đoạn mã.`,
        ),
        `# s is a pandas Series with dtype Int64\ns = pd.Series([${deadline}, ${late}, pd.NA], dtype="Int64")\na = s.size\nb = s.count()`,
      ),
      b(
        "a includes the unmeasured shipment.",
        "a tính cả vận đơn thiếu số đo.",
      ),
      b(
        "b is the denominator for the observed on-time rate.",
        "b là mẫu số của tỷ lệ đúng hẹn trong nhóm có số đo.",
      ),
      b("a and b are equal.", "a và b bằng nhau."),
      b(
        "b counts only the known on-time shipment.",
        "b chỉ đếm đơn xác nhận đúng hẹn.",
      ),
    ),
  ),
  family("raw-counts", ({ hub, short, deadline, late }) =>
    both(
      b(
        `At ${hub}, the manifest lists four orders promised ${deadline} hours. Elapsed hours are ${short}, ${late}, blank and blank. Which two statements belong in the report?`,
        `Tại ${hub}, bốn đơn cam kết ${deadline} giờ. Thời gian thực tế là ${short}, ${late}, trống và trống. Hai nhận định nào nên đưa vào báo cáo?`,
      ),
      b("Coverage is 2/4.", "Tỷ lệ có số đo là 2/4."),
      b(
        "On time among measured orders is 1/2.",
        "Tỷ lệ đúng hẹn trong nhóm có số đo là 1/2.",
      ),
      b(
        "Two unmeasured orders are confirmed late.",
        "Hai đơn thiếu số đo được xác nhận giao trễ.",
      ),
      b(
        "The manifest contains only two orders.",
        "Danh sách điều phối chỉ có hai đơn.",
      ),
    ),
  ),
  family("plot-labels", ({ hub, deadline }) =>
    both(
      b(
        `A ${hub} chart for the ${deadline}-hour service shows 4/10 coverage and 3/4 on time among measured. What two label choices protect interpretation?`,
        `Biểu đồ dịch vụ ${deadline} giờ tại ${hub} ghi có số đo 4/10 và đúng hẹn trong nhóm có số đo 3/4. Hai cách ghi nhãn nào giúp tránh hiểu sai?`,
      ),
      b(
        "Keep total orders visible as the coverage denominator.",
        "Hiện rõ mẫu số của mức độ có số đo là tổng số đơn.",
      ),
      b(
        "Name the measured population on the on-time panel.",
        "Ghi rõ biểu đồ đúng hẹn chỉ tính trong nhóm có số đo.",
      ),
      b(
        "Replace both ratios with a single unlabeled average.",
        "Thay hai tỷ lệ bằng một số trung bình không ghi nhãn.",
      ),
      b(
        "Label the 3/4 figure as the rate for all ten orders.",
        "Ghi 3/4 là tỷ lệ của cả mười đơn.",
      ),
    ),
  ),
  family("rerun-input", ({ hub, zeroId, deadline }) =>
    both(
      b(
        `Rerunning the same grouping after clearing only ${hub} shipment ${zeroId}'s elapsed time removes an on-time observation at ${deadline} hours. What two raw counts must fall?`,
        `Chạy lại phép nhóm sau khi chỉ xóa thời gian thực tế của đơn ${zeroId} tại ${hub}. Trước đó đơn đúng hẹn ở mức ${deadline} giờ. Hai số đếm nào chắc chắn giảm?`,
      ),
      b("Number of measured shipments.", "Số đơn có số đo."),
      b("Number of confirmed on-time shipments.", "Số đơn xác nhận đúng hẹn."),
      b("Number of manifest shipments.", "Số đơn trong danh sách điều phối."),
      b("Number of missing durations.", "Số đơn thiếu thời gian thực tế."),
    ),
  ),
];

const hard = [
  family("equal-age-coverage", ({ hub }) =>
    both(
      b(
        `At ${hub}, dispatch A was sent 20 minutes before extraction; B was sent 6 minutes before. You measure proof within 10 minutes of dispatch. Which two treatments are correct?`,
        `Tại ${hub}, đơn A được điều phối trước lúc trích 20 phút, đơn B trước 6 phút. Bạn đo việc có bằng chứng trong 10 phút kể từ lúc điều phối. Hai cách xử lý nào đúng?`,
      ),
      b(
        "A belongs in the ten-minute denominator.",
        "A thuộc mẫu số theo mốc mười phút.",
      ),
      b(
        "B should be excluded from this fixed-age denominator.",
        "Chưa đưa B vào mẫu số của mốc chờ cố định này.",
      ),
      b(
        "Any proof for A visible at extraction met the ten-minute cutoff.",
        "Bằng chứng của A có khi trích thì chắc chắn đã đến trong mười phút.",
      ),
      b(
        "Count B as late if it has no proof yet.",
        "Tính B là giao trễ nếu chưa có bằng chứng.",
      ),
    ),
  ),
  family("followup-can-rule-out", ({ hub }) =>
    both(
      b(
        `A fixed fleet needs 60 on-time shipments, with 56 confirmed. Three unknowns are at ${hub} and two elsewhere. Which two statements follow?`,
        `Toàn bộ danh sách cố định cần 60 đơn đúng hẹn, đã xác nhận 56. Còn ba đơn chưa rõ ở ${hub} và hai ở nơi khác. Hai nhận định nào đúng?`,
      ),
      b(
        `At least two unknowns at ${hub} must be on time, even if both others are on time.`,
        `Ít nhất hai đơn chưa rõ ở ${hub} phải đúng hẹn, ngay cả khi cả hai đơn ở nơi khác đều đúng hẹn.`,
      ),
      b(
        `Verifying all three at ${hub} as on time would not establish the fleet target.`,
        `Xác nhận cả ba đơn ở ${hub} đúng hẹn vẫn chưa đủ để kết luận toàn bộ đã đạt.`,
      ),
      b(
        `If two unknowns at ${hub} are confirmed late, the fleet target remains possible.`,
        `Nếu xác nhận hai đơn chưa rõ ở ${hub} giao trễ, toàn bộ vẫn có thể đạt mục tiêu.`,
      ),
      b(
        "All five unknowns can be recorded as late before verification.",
        "Có thể ghi cả năm đơn chưa rõ là trễ trước khi xác minh.",
      ),
    ),
  ),
  family("rerun-with-reordered-input", ({ hub }) =>
    both(
      b(
        `For ${hub}, two clean runs use the same script, target and rule. A teammate has reordered the CSV rows without changing any field values. Which two observations support a precise handoff?`,
        `Hai lần chạy ở ${hub} dùng cùng mã, mục tiêu và quy tắc. Đồng nghiệp đổi thứ tự dòng CSV nhưng không sửa giá trị nào. Hai nhận xét nào giúp bàn giao chính xác?`,
      ),
      b(
        "The exact input bytes are different, so this is not an exact-source match.",
        "Nội dung tệp theo từng byte đã khác, nên đây không phải đúng bản nguồn cũ.",
      ),
      b(
        "Counts based only on distinct shipment statuses can still agree.",
        "Các số đếm chỉ dựa vào trạng thái của từng vận đơn vẫn có thể khớp.",
      ),
      b(
        "Matching counts prove that the unchanged original file was used.",
        "Số đếm khớp chứng minh đã dùng đúng tệp gốc chưa chỉnh sửa.",
      ),
      b(
        "A different fingerprint proves at least one delivery status changed.",
        "Mã băm khác chứng minh có ít nhất một đơn đổi trạng thái giao hàng.",
      ),
    ),
  ),
  family("fixed-fleet-bounds-update", ({ hub }) =>
    both(
      b(
        `For ${hub}, the fleet bound treats every unresolved shipment as late at one endpoint and on time at the other. An unresolved shipment is confirmed late without changing the roster. Which two things follow?`,
        `Ở ${hub}, một cận coi mọi đơn chưa rõ là trễ, cận kia coi đều đúng hẹn. Sau đó xác nhận một đơn chưa rõ là trễ, giữ nguyên danh sách. Hai kết quả nào đúng?`,
      ),
      b(
        "The upper bound falls because one fewer unresolved shipment could be on time.",
        "Cận trên giảm vì bớt một đơn chưa rõ có khả năng đúng hẹn.",
      ),
      b(
        "The lower bound and fleet denominator stay the same.",
        "Cận dưới và mẫu số toàn bộ không đổi.",
      ),
      b(
        "The lower bound rises because another record is verified.",
        "Cận dưới tăng vì có thêm một dòng đã xác minh.",
      ),
      b(
        "The fleet denominator falls by one because the order was late.",
        "Mẫu số toàn bộ giảm một vì đơn giao trễ.",
      ),
    ),
  ),
  family("fixed-promise-comparison", ({ hub }) =>
    both(
      b(
        `The publication rate changed for ${hub} after promise and duration corrections. Which two actions support a fixed-promise comparison of the same measured shipments?`,
        `Tỷ lệ công bố ở ${hub} đổi sau khi sửa cam kết và thời gian. Hai việc nào giúp so cùng các đơn có số đo với cam kết không đổi?`,
      ),
      b(
        "Match on stable shipment ID and keep only shared IDs measured in both extracts.",
        "Ghép theo mã đơn ổn định và chỉ giữ mã chung có số đo ở cả hai bản.",
      ),
      b(
        "Flag changed promises separately and exclude them from the fixed-promise comparison.",
        "Đánh dấu riêng đơn đổi cam kết và loại khỏi phép so giữ nguyên cam kết.",
      ),
      b(
        "Assume a missing measurement is zero in the version that lacks it.",
        "Coi số đo bị thiếu là 0 ở bản không có số đo.",
      ),
      b(
        "Compare two averages over unrelated rosters and label them paired.",
        "So hai số trung bình trên hai danh sách khác nhau rồi gọi là theo cặp.",
      ),
    ),
  ),
  family("fixed-reporting-cohort", ({ hub, deadline, late }) =>
    both(
      b(
        `At ${hub}, a shipment promised ${deadline} hours was dispatched before the weekly close. Its ${late}-hour measurement became available exactly at the close, which is excluded from the first snapshot. It appears in the revision. Choose two conclusions.`,
        `Tại ${hub}, một đơn cam kết ${deadline} giờ được điều phối trước lúc chốt tuần. Số đo ${late} giờ có đúng mốc chốt nên chưa vào bản đầu, nhưng có ở bản cập nhật. Chọn hai nhận định đúng.`,
      ),
      b(
        "Both snapshots count that shipment in the same dispatch cohort.",
        "Cả hai bản đều đếm vận đơn đó trong cùng tuần điều phối.",
      ),
      b(
        "Only the revised snapshot counts its measured late outcome.",
        "Chỉ bản cập nhật đếm kết quả giao trễ có số đo của đơn.",
      ),
      b(
        "The shipment moves into the next week's dispatch denominator.",
        "Đơn chuyển sang mẫu số điều phối của tuần sau.",
      ),
      b(
        "The first snapshot should count the missing outcome as zero hours.",
        "Bản đầu nên coi kết quả chưa có là 0 giờ.",
      ),
    ),
  ),
  family("zero-fill", ({ hub, deadline, late }) =>
    both(
      codePrompt(
        b(
          `What two problems does this code create for ${hub}? The source has one late duration and one missing duration; all promises are positive.`,
          `Đoạn mã gây ra hai lỗi nào cho ${hub}? Nguồn có một đơn trễ và một đơn thiếu thời gian; mọi mức cam kết đều dương.`,
        ),
        `elapsed = pd.Series([${late}, pd.NA], dtype="Int64")\nobserved = elapsed.fillna(0)\nmeasured = observed.count()\non_time = observed.le(${deadline}).sum()`,
      ),
      b(
        "The missing duration is counted as measured.",
        "Thời gian còn thiếu bị đếm là có số đo.",
      ),
      b(
        "The missing duration is counted as on time.",
        "Đơn thiếu thời gian bị đếm là đúng hẹn.",
      ),
      b(
        "The original late duration becomes missing.",
        "Thời gian của đơn trễ ban đầu trở thành giá trị thiếu.",
      ),
      b(
        "The total number of input shipments falls to one.",
        "Tổng số vận đơn đầu vào giảm còn một.",
      ),
    ),
  ),
  family("labels-and-bounds", ({ hub, deadline }) =>
    both(
      b(
        `The ${deadline}-hour service at ${hub} has 10 orders, 4 measured and 3 confirmed on time. Which two conclusions can be defended without assumptions about the missing six?`,
        `Dịch vụ ${deadline} giờ tại ${hub} có 10 đơn, 4 đơn có số đo và 3 đơn xác nhận đúng hẹn. Hai nhận định nào đúng mà không cần giả định về sáu đơn thiếu số đo?`,
      ),
      b(
        "At least three and at most nine orders were on time.",
        "Có ít nhất ba và nhiều nhất chín đơn đúng hẹn.",
      ),
      b(
        "The measured rate of 3/4 is not automatically the rate for all ten orders.",
        "Tỷ lệ 3/4 trong nhóm có số đo không mặc nhiên là tỷ lệ của cả mười đơn.",
      ),
      b("At most four orders were on time.", "Nhiều nhất bốn đơn đúng hẹn."),
      b(
        "All six unmeasured orders arrived late.",
        "Cả sáu đơn thiếu số đo đều giao trễ.",
      ),
    ),
  ),
  family("truthiness", ({ hub, deadline, short }) =>
    both(
      codePrompt(
        b(
          `At ${hub}, 0 is a measured duration. Which two statements describe the defect in this Python filter?`,
          `Tại ${hub}, số giờ bằng 0 vẫn là số đo. Hai nhận định nào mô tả đúng lỗi của bộ lọc Python này?`,
        ),
        `elapsed = [0, ${short}, None]\nkept = [hours for hours in elapsed if hours]\non_time = sum(hours <= ${deadline} for hours in kept)`,
      ),
      b(
        "It drops the measured zero along with the missing value.",
        "Bộ lọc loại cả số đo bằng 0 lẫn giá trị thiếu.",
      ),
      b(
        "Replacing the truth test with hours is not None preserves zero.",
        "Đổi điều kiện thành hours is not None sẽ giữ số 0.",
      ),
      b(
        "The time greater than zero is dropped by the filter.",
        "Bộ lọc loại số giờ lớn hơn 0.",
      ),
      b(
        "It preserves the known measured denominator unchanged.",
        "Mẫu số có số đo không thay đổi.",
      ),
    ),
  ),
  family("nonadditive", ({ hub, deadline }) =>
    both(
      b(
        `Two teams summarize ${hub}'s ${deadline}-hour shipments. A has 1/1 known on time; B has 2/9. What two choices give a valid overall measured rate?`,
        `Hai nhóm tổng hợp các đơn cam kết ${deadline} giờ tại ${hub}. A đúng hẹn 1/1, B đúng hẹn 2/9 trong nhóm có số đo. Hai lựa chọn nào cho tỷ lệ chung hợp lệ?`,
      ),
      b(
        "Add known on-time counts and measured counts separately.",
        "Cộng riêng số đã xác nhận đúng hẹn và số có số đo.",
      ),
      b(
        "Publish 3/10 with the measured population named.",
        "Báo 3/10 và ghi rõ chỉ tính trong nhóm có số đo.",
      ),
      b(
        "Average the two percentages without weights.",
        "Lấy trung bình hai tỷ lệ mà không dùng trọng số.",
      ),
      b(
        "Report 3/2 because two teams contributed.",
        "Báo 3/2 vì có hai nhóm tham gia.",
      ),
    ),
  ),
];

const match: Pair[] = [
  [
    b(
      "A source field is blank for elapsed hours.",
      "Ô số giờ thực tế bỏ trống.",
    ),
    b(
      "No elapsed measurement is recorded.",
      "Chưa có số đo thời gian thực tế.",
    ),
  ],
  [
    b("Elapsed equals promised hours.", "Thời gian thực tế bằng đúng cam kết."),
    b(
      "A measured delivery is at the on-time boundary.",
      "Đơn có số đo nằm đúng ngưỡng đúng hẹn.",
    ),
  ],
  [
    b("Coverage is 5/8.", "Tỷ lệ có số đo là 5/8."),
    b(
      "Five of eight shipments have an observed duration.",
      "Năm trong tám đơn có số đo thời gian.",
    ),
  ],
  [
    b("Observed on time is 3/5.", "Tỷ lệ đúng hẹn trong nhóm có số đo là 3/5."),
    b(
      "Three of five measured shipments met the promise.",
      "Ba trong năm đơn có số đo giao đúng cam kết.",
    ),
  ],
  [
    b(
      "The chart labels the on-time rate N/A.",
      "Biểu đồ ghi N/A cho tỷ lệ đúng hẹn.",
    ),
    b("The measured denominator is zero.", "Mẫu số có số đo bằng 0."),
  ],
  [
    b("The reader preserves 001 and 1.", "Trình đọc giữ nguyên 001 và 1."),
    b(
      "These IDs can remain two different keys.",
      "Hai mã vẫn có thể là hai khóa khác nhau.",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    b(
      "An order with no scan changes from missing to on time after fillna(0).",
      "Đơn không có lượt quét chuyển từ thiếu số đo sang đúng hẹn sau fillna(0).",
    ),
    b(
      "Keep null elapsed hours and exclude them from known on-time counts.",
      "Giữ thời gian thiếu và không tính đơn đó vào số xác nhận đúng hẹn.",
    ),
  ],
  [
    b(
      "Rows are counted twice after adding a file containing the same shipment IDs.",
      "Một số đơn bị đếm hai lần sau khi thêm tệp chứa mã đã có.",
    ),
    b(
      "Check key uniqueness across inputs before grouping.",
      "Kiểm tra mã có trùng giữa các tệp trước khi nhóm.",
    ),
  ],
  [
    b(
      "On-time arrivals at exactly 8 hours are labeled late.",
      "Đơn đến đúng 8 giờ bị xếp trễ dù cam kết 8 giờ.",
    ),
    b(
      "Use an inclusive comparison at the promised threshold.",
      "Dùng điều kiện có dấu bằng tại ngưỡng cam kết.",
    ),
  ],
  [
    b(
      "An unweighted mean of hub percentages is labeled the company rate.",
      "Trung bình không trọng số của tỷ lệ theo điểm được ghi là tỷ lệ toàn công ty.",
    ),
    b(
      "Recompute the ratio from combined numerators and denominators.",
      "Cộng tử số, cộng mẫu số rồi mới tính tỷ lệ chung.",
    ),
  ],
  [
    b(
      "A reader mistakes a zero-height rate for a hub with no measurements.",
      "Người xem nhầm cột 0% với điểm không có số đo.",
    ),
    b(
      "Label an undefined rate N/A and a measured zero rate with its actual denominator.",
      "Ghi N/A nếu không tính được tỷ lệ; nếu tỷ lệ bằng 0, ghi mẫu số thực.",
    ),
  ],
  [
    b(
      "Shipment IDs collapse at import, before duplicate checking begins.",
      "Mã vận đơn bị nhập thành cùng giá trị trước khi kiểm tra trùng.",
    ),
    b(
      "Enforce a string type before reading IDs.",
      "Khai báo kiểu chuỗi trước khi đọc cột mã.",
    ),
  ],
];

export const baselineBank: Bank = { easy, medium, hard, match, diagnose };
