import { b } from "./contract";
import {
  both,
  codePrompt,
  one,
  type Bank,
  type ChoiceFamily,
  type Pair,
} from "./review-builder";

const runs = [
  ["PORT", "DELTA", "003", 7],
  ["NORTH", "SOUTH", "014", 9],
  ["COAST", "EAST", "008", 12],
  ["HILL", "VALLEY", "027", 16],
  ["WEST", "NORTH", "000", 20],
] as const;
type Run = (typeof runs)[number];
const family = (
  key: string,
  make: (run: Run) => ReturnType<typeof one>,
): ChoiceFamily => ({ key, cases: runs.map(make) });

const easy = [
  family("expected-digest-and-count-both", ([hub, , id, n]) =>
    one(
      b(
        `The manifest for ${hub} expects ${n} rows in file ${id}. The receipt has exactly ${n} rows, but its digest differs. What may the loader conclude?`,
        `Bảng kê tại ${hub} dự kiến ${n} dòng trong tệp ${id}. Tệp nhận đúng ${n} dòng nhưng khác dấu vân tay. Trình nạp có thể kết luận gì?`,
      ),
      b(
        "The row count agrees but the file is not verified.",
        "Số dòng khớp nhưng tệp chưa qua đối chiếu.",
      ),
      b(
        "Row-count parity proves it is the correct file.",
        "Số dòng bằng nhau chứng minh đúng tệp.",
      ),
      b(
        "The unexpected bytes can automatically replace the manifest.",
        "Nội dung byte khác có thể tự thay bảng kê.",
      ),
      b(
        "The file must contain exactly one malformed row.",
        "Tệp chắc chắn có đúng một dòng sai dạng.",
      ),
    ),
  ),
  family("repair-atomic-with-accept", ([hub, , id]) =>
    one(
      b(
        `An approved repair for event ${id} at ${hub} writes its audit row, then the accepted-event insert collides with an existing key. Both writes are in one transaction. What should remain visible after rollback?`,
        `Bản sửa đã duyệt của sự kiện ${id} tại ${hub} đã ghi dòng kiểm tra, rồi lệnh thêm sự kiện được nhận gặp khóa đã có. Hai lệnh ở cùng giao dịch. Sau hoàn tác, còn thấy gì?`,
      ),
      b(
        "The prior accepted data and unresolved quarantine, without a committed repair.",
        "Dữ liệu đã nhận trước đó và dòng loại còn mở, không có mục sửa đã cam kết.",
      ),
      b(
        "The new repair but no accepted event.",
        "Có mục sửa mới nhưng không có sự kiện được nhận.",
      ),
      b(
        "Two accepted events with the same key.",
        "Hai sự kiện được nhận có cùng khóa.",
      ),
      b(
        "Neither the original quarantine nor the previous accepted event.",
        "Không còn dòng loại gốc lẫn sự kiện được nhận trước đó.",
      ),
    ),
  ),
  family("threshold-before-display-rounding", ([hub, , id, limit]) =>
    one(
      b(
        `After converting to seconds, shipment ${id} at ${hub} took ${limit}.001 seconds against a promise of ${limit}. The display rounds to whole seconds. How should it be classified?`,
        `Đổi về giây, mã ${id} tại ${hub} mất ${limit},001 giây so với cam kết ${limit} giây. Bảng hiển thị làm tròn đến giây nguyên. Đơn thuộc nhóm nào?`,
      ),
      b(
        "Late, because the exact value exceeds the promise.",
        "Trễ vì giá trị chính xác vượt cam kết.",
      ),
      b(
        "On time, because the display shows equal values.",
        "Đúng hẹn vì hai giá trị hiển thị giống nhau.",
      ),
      b(
        "Unmeasured, because the value contains a fraction.",
        "Chưa đo vì giá trị có phần lẻ.",
      ),
      b(
        "A rejected record, because a measured duration cannot exceed the promise.",
        "Dòng bị loại vì số đo không được vượt cam kết.",
      ),
    ),
  ),
  family("gate-remembers-required-feed", ([hub, , , n]) =>
    one(
      b(
        `An optional feed for ${hub} contributes ${n} clean records. Its required partner contributes no rows. The overall rejection rate is zero. What must the release gate do?`,
        `Nguồn tùy chọn tại ${hub} gửi ${n} dòng sạch. Nguồn đối tác bắt buộc không gửi dòng nào. Tỷ lệ loại chung bằng 0. Bước xét công bố phải làm gì?`,
      ),
      b(
        "Hold the batch and identify the missing required feed.",
        "Giữ lô và ghi rõ nguồn bắt buộc đang thiếu.",
      ),
      b(
        "Publish because no input row was rejected.",
        "Công bố vì không có dòng đầu vào bị loại.",
      ),
      b(
        "Count the missing feed as one accepted placeholder row.",
        "Tính nguồn vắng là một dòng giữ chỗ đã được nhận.",
      ),
      b(
        "Add unmeasured rows until the empty source exceeds its threshold.",
        "Thêm dòng chưa đo cho đến khi nguồn vắng vượt ngưỡng.",
      ),
    ),
  ),
  family("compaction-parity-beyond-counts", ([hub, , id]) =>
    one(
      b(
        `Compaction at ${hub} leaves the total row count unchanged, but ${id} now has a different duration. What is the correct release decision?`,
        `Sau khi gộp tệp tại ${hub}, tổng dòng vẫn bằng nhau nhưng mã ${id} đổi số phút. Nên quyết định công bố thế nào?`,
      ),
      b(
        "Reject it as pure compaction; it did not preserve the logical records.",
        "Không chấp nhận như một lần chỉ gộp tệp vì nội dung bản ghi đã đổi.",
      ),
      b(
        "Publish because unchanged row count is sufficient.",
        "Công bố vì tổng dòng không đổi là đủ.",
      ),
      b(
        "Publish after confirming that fewer files exist.",
        "Công bố sau khi xác nhận có ít tệp hơn.",
      ),
      b(
        "Replace the original duration with zero to restore parity.",
        "Thay thời gian gốc bằng 0 để khôi phục kết quả.",
      ),
    ),
  ),
  family("exclusive-backfill-end", ([hub, , id, day]) =>
    one(
      b(
        `A ${hub} backfill applies from April 1 through, but not including, April ${day}. Shipment ${id} was dispatched on April ${day}. What should the candidate auditor do if that row changes?`,
        `Lần sửa tại ${hub} tính từ ngày 1 đến trước ngày ${day} tháng 4. Mã ${id} được điều phối vào ngày ${day}. Nếu dòng đó đổi, bước đối chiếu phải làm gì?`,
      ),
      b(
        "Flag an out-of-window change, even if the report's totals match.",
        "Báo thay đổi ngoài khoảng, kể cả khi tổng số của báo cáo vẫn khớp.",
      ),
      b(
        "Allow it because the end date belongs to the window.",
        "Chấp nhận vì ngày kết thúc nằm trong khoảng.",
      ),
      b(
        "Treat the new value as a separate dispatch.",
        "Coi giá trị mới là một vận đơn khác.",
      ),
      b(
        "Ignore it unless the total row count changes.",
        "Bỏ qua trừ khi tổng số dòng đổi.",
      ),
    ),
  ),
  family("evolved-minute-unit", ([hub, , id]) =>
    one(
      b(
        `A new Parquet export at ${hub} changes the numeric duration for ${id} from minutes to seconds but keeps the field type as int32. What must the loader do before combining it with old files?`,
        `Tệp Parquet mới tại ${hub} đổi thời lượng của mã ${id} từ phút sang giây nhưng cột vẫn là int32. Trước khi gộp với tệp cũ, trình nạp cần làm gì?`,
      ),
      b(
        "Apply an explicit unit rule for that source version; the shared type alone is insufficient.",
        "Áp dụng quy tắc đơn vị rõ ràng cho phiên bản đó; cùng kiểu số là chưa đủ.",
      ),
      b(
        "Concatenate immediately because integer types match.",
        "Gộp ngay vì kiểu số nguyên giống nhau.",
      ),
      b(
        "Turn durations with different units into zeros.",
        "Thay các thời lượng khác đơn vị bằng 0.",
      ),
      b(
        "Infer minutes from the number of digits in the identifier.",
        "Suy số phút từ số chữ số của mã.",
      ),
    ),
  ),
  family("row-group-candidate-at-inclusive-maximum", ([hub, , , deadline]) =>
    one(
      b(
        `A file under ${hub} contains a row group whose measured maximum is ${deadline} minutes. The scan keeps durations at least ${deadline}. How should a metadata check treat the group?`,
        `Tệp ở ${hub} có nhóm dòng với số phút đo lớn nhất là ${deadline}. Truy vấn giữ số phút từ ${deadline} trở lên. Kiểm tra siêu dữ liệu nên xử lý nhóm thế nào?`,
      ),
      b(
        "Keep the group as a candidate, then apply the predicate to actual rows.",
        "Giữ nhóm để xét rồi áp dụng điều kiện lên từng dòng thật.",
      ),
      b(
        "Prune the group because its maximum merely equals the threshold.",
        "Bỏ nhóm vì số lớn nhất chỉ bằng ngưỡng.",
      ),
      b(
        "Keep every row in the group without filtering.",
        "Giữ mọi dòng của nhóm mà không cần lọc.",
      ),
      b(
        "Treat the maximum as the common duration of all rows.",
        "Coi số lớn nhất là thời gian của mọi dòng.",
      ),
    ),
  ),
  family("stale-expected-revision", ([hub, , id, rev]) =>
    one(
      b(
        `A correction for ${id} at ${hub} expects revision ${rev}, but revision ${rev + 1} already committed. An earlier change in the same batch was provisionally written. What should the writer do?`,
        `Bản sửa mã ${id} tại ${hub} dự kiến phiên bản ${rev}, nhưng phiên bản ${rev + 1} đã cam kết. Trước đó trong cùng lô, một dòng khác đã tạm ghi. Bên ghi nên làm gì?`,
      ),
      b(
        "Roll back the whole batch and have the source review the current revision.",
        "Hoàn tác cả lô và yêu cầu nguồn xem lại phiên bản hiện hành.",
      ),
      b(
        "Keep the earlier row, but omit the batch from the ledger.",
        "Giữ dòng đã ghi trước nhưng không ghi lô vào sổ.",
      ),
      b(
        "Treat the stale change as an exact replay regardless of content.",
        "Coi bản sửa cũ là gửi lại y nguyên bất kể nội dung.",
      ),
      b(
        "Delete the newer revision so the expectation becomes true.",
        "Xóa phiên bản mới để phiên bản dự kiến trở thành đúng.",
      ),
    ),
  ),
  family("report-holds-snapshot", ([hub, , , rev]) =>
    one(
      b(
        `In the SQLite WAL lab, a reader at ${hub} has already read release ${rev}. A second connection commits ${rev + 1}. Which release does the still-open read transaction use for its next SELECT?`,
        `Trong bài SQLite WAL, bên đọc tại ${hub} đã đọc mốc ${rev}. Kết nối khác cam kết mốc ${rev + 1}. Giao dịch đọc chưa đóng dùng mốc nào cho câu SELECT kế tiếp?`,
      ),
      b(
        "The same earlier release until the read transaction ends.",
        "Vẫn dùng mốc cũ cho đến khi giao dịch đọc kết thúc.",
      ),
      b(
        "The new release immediately, regardless of its snapshot.",
        "Dùng ngay mốc mới, bất kể bản dữ liệu đang đọc.",
      ),
      b("An average of the two releases.", "Trung bình của hai mốc."),
      b(
        "No release, because reads and a commit cannot coexist in this example.",
        "Không có mốc nào vì trong bài không thể đồng thời đọc và cam kết.",
      ),
    ),
  ),
  family("layout-missing-predicate-key", ([hub, , , days]) =>
    one(
      b(
        `A dataset has one file per day on each of ${days} days. The file paths do not contain a hub key. How many files can a directory-only filter for ${hub} rule out?`,
        `Bộ dữ liệu có một tệp mỗi ngày, tổng cộng ${days} ngày. Đường dẫn không chứa mã điểm. Nếu chỉ xét thư mục, bộ lọc cho ${hub} loại được bao nhiêu tệp?`,
      ),
      b(
        "None; the directory labels do not give a hub value.",
        "Không tệp nào; nhãn thư mục không cho biết mã điểm.",
      ),
      b(
        "All files; an unlisted key cannot match.",
        "Mọi tệp; khóa không được liệt kê không thể khớp.",
      ),
      b(
        "All except one, because a hub filter always selects one file.",
        "Tất cả trừ một, vì lọc điểm luôn lấy đúng một tệp.",
      ),
      b("All except the most recent day.", "Tất cả trừ ngày mới nhất."),
    ),
  ),
  family("schema", ([hub, , id]) =>
    one(
      codePrompt(
        b(
          `Scan ${id} at ${hub} arrives as shown. Which procedure makes the expected types explicit before parsing?`,
          `Bản ghi quét ${id} tại ${hub} có dữ liệu như dưới đây. Cách nào khai báo trước kiểu dữ liệu mong đợi?`,
        ),
        `raw = '{"shipment_id":"${id}","hub":"${hub}","scan":{"status":"delivered","hours":0}}'`,
      ),
      b(
        "Declare a schema with a nested struct for the scan.",
        "Khai báo lược đồ có cấu trúc lồng cho bản ghi quét.",
      ),
      b(
        "Sort the raw lines by shipment ID.",
        "Sắp các dòng thô theo mã vận đơn.",
      ),
      b(
        "Count all route rows before opening the file.",
        "Đếm các dòng tuyến trước khi mở tệp.",
      ),
      b(
        "Rename the file without changing parsing options.",
        "Đổi tên tệp mà không thay thiết lập đọc.",
      ),
    ),
  ),
  family("zero", ([hub, , id]) =>
    one(
      b(
        `Event ${id} at ${hub} is delivered with hours=0. All other fields are valid. How does the stated rule classify it?`,
        `Đơn ${id} tại ${hub} đã giao với hours=0. Các trường còn lại hợp lệ. Theo quy tắc, phân loại thế nào?`,
      ),
      b(
        "Accepted: zero is a non-negative measured duration.",
        "Được nhận: 0 là số đo không âm.",
      ),
      b(
        "Missing: all falsy numeric values mean null.",
        "Thiếu số đo: mọi giá trị số được coi là sai đều là null.",
      ),
      b(
        "Invalid: a valid delivered event always needs a positive duration.",
        "Không hợp lệ: đã giao thì số giờ luôn phải dương.",
      ),
      b(
        "Unknown status: no nonzero time was observed.",
        "Trạng thái không rõ vì không thấy số giờ khác 0.",
      ),
    ),
  ),
  family("partition", ([hub, neighbor]) =>
    one(
      b(
        `A Parquet dataset has hub=${hub} and hub=${neighbor} folders. A filter requires hub=${hub}. What could be skipped without reading inside the files?`,
        `Bộ tệp Parquet có thư mục hub=${hub} và hub=${neighbor}. Bộ lọc yêu cầu hub=${hub}. Có thể bỏ qua phần nào mà không đọc bên trong tệp?`,
      ),
      b(`Files in hub=${neighbor}.`, `Các tệp trong hub=${neighbor}.`),
      b(`Files in hub=${hub}.`, `Các tệp trong hub=${hub}.`),
      b(
        "All files regardless of where they are stored.",
        "Toàn bộ tệp bất kể thư mục.",
      ),
      b(
        "Only rows with blank durations in the requested hub.",
        "Chỉ các dòng thiếu thời gian tại điểm được chọn.",
      ),
    ),
  ),
  family("projection", ([hub]) =>
    one(
      b(
        `At ${hub}, analysts need only shipment IDs and elapsed hours. Which operation determines these columns in the result?`,
        `Tại ${hub}, nhóm phân tích chỉ cần mã vận đơn và số giờ thực tế. Thao tác nào quyết định hai cột xuất hiện?`,
      ),
      b("Project the requested columns.", "Chọn đúng hai cột cần đọc."),
      b("Filter for non-null hours.", "Lọc các dòng có số giờ."),
      b("Increase the number of input files.", "Tăng số lượng tệp đầu vào."),
      b(
        "Create one partition per shipment.",
        "Tạo một phân vùng riêng cho mỗi đơn.",
      ),
    ),
  ),
];

const medium = [
  family("schema-business", ([hub, , id]) =>
    both(
      b(
        `A valid JSON object for ${hub} contains ID ${id}, status delivered and no hours field. Select two true statements.`,
        `Đối tượng JSON đúng cú pháp tại ${hub} chứa mã ${id}, trạng thái delivered nhưng không có trường hours. Chọn hai nhận định đúng.`,
      ),
      b(
        "It can be parsed into a nullable hours column.",
        "Có thể đọc dòng vào cột hours cho phép giá trị thiếu.",
      ),
      b(
        "A business rule rejects a delivered event without hours.",
        "Quy tắc nghiệp vụ loại đơn đã giao mà thiếu số giờ.",
      ),
      b(
        "The absent field is proof of a syntax error.",
        "Thiếu trường chứng minh cú pháp sai.",
      ),
      b(
        "The parser should infer zero hours.",
        "Trình đọc nên tự suy ra 0 giờ.",
      ),
    ),
  ),
  family("first-reason", ([hub, , id, hours]) =>
    both(
      b(
        `Scan ${id} at ${hub} has an unrecognized status and -${hours} hours. The pipeline checks status before checking for negative hours and reports one reason. Select two findings.`,
        `Bản ghi ${id} tại ${hub} có trạng thái không hợp lệ và số giờ -${hours}. Quy trình kiểm tra trạng thái trước số giờ âm và chỉ ghi một lý do. Chọn hai nhận định.`,
      ),
      b(
        "This scan contributes one count to unknown status.",
        "Bản ghi được đếm một lần vào nhóm trạng thái không hợp lệ.",
      ),
      b(
        "A separate rule-by-rule audit could count both violations.",
        "Nếu kiểm tra riêng theo từng quy tắc, có thể đếm cả hai lỗi.",
      ),
      b(
        "The first-reason report adds one count to each violated rule.",
        "Báo cáo lý do đầu tiên cộng một lần cho mỗi lỗi.",
      ),
      b(
        "The scan is accepted because the rule order is defined.",
        "Bản ghi được nhận vì đã xác định thứ tự kiểm tra.",
      ),
    ),
  ),
  family("pushdown", ([hub, neighbor]) =>
    both(
      codePrompt(
        b(
          `The dataset uses folders hub=${hub} and hub=${neighbor}. What two choices does this call make?`,
          `Bộ tệp dùng thư mục hub=${hub} và hub=${neighbor}. Lệnh dưới đây thực hiện hai lựa chọn nào?`,
        ),
        `subset = dataset.to_table(\n    columns=["shipment_id", "elapsed_hours"],\n    filter=ds.field("hub") == "${hub}",\n)`,
      ),
      b(
        "Return only shipment_id and elapsed_hours.",
        "Chỉ trả mã vận đơn và số giờ thực tế.",
      ),
      b(
        `Select ${hub} rows using the hub filter.`,
        `Chọn dòng ${hub} bằng bộ lọc điểm trung chuyển.`,
      ),
      b(
        "Fill elapsed blanks before scanning.",
        "Điền số giờ thiếu trước khi quét.",
      ),
      b(
        "Return the hub field because it is used by the filter.",
        "Trả thêm cột hub vì bộ lọc dùng cột đó.",
      ),
    ),
  ),
  family("separate", ([hub, , id]) =>
    both(
      b(
        `An in-transit scan ${id} at ${hub} has no hours. The accepted-record report feeds a delivery-rate dashboard. Select two safe interpretations.`,
        `Bản ghi ${id} tại ${hub} ghi đang đi và thiếu thời gian. Báo cáo bản ghi hợp lệ được dùng cho bảng tỷ lệ giao hàng. Chọn hai cách hiểu đúng.`,
      ),
      b(
        "The scan can be accepted as an in-transit observation.",
        "Có thể nhận bản ghi như bằng chứng đơn đang đi.",
      ),
      b(
        "It should not count as a measured delivered outcome.",
        "Không đếm bản ghi là kết quả đã giao có số đo.",
      ),
      b("It is a confirmed late delivery.", "Đã xác nhận giao trễ."),
      b(
        "It has zero elapsed delivery hours.",
        "Thời gian giao thực tế bằng 0.",
      ),
    ),
  ),
];

const hard = [
  family("rollback-retry", ([hub, , id, hours]) =>
    both(
      b(
        `A new batch for ${hub} inserts event ${id} at ${hours} minutes, then encounters a conflicting payload for another key. The ledger insert and all event writes share one transaction. Which two observations should a new connection make after rollback?`,
        `Một lô mới tại ${hub} ghi sự kiện ${id} với thời lượng ${hours} phút rồi gặp nội dung mâu thuẫn ở mã khác. Mục sổ lô và các dòng sự kiện được ghi trong cùng giao dịch. Hai nhận định nào đúng với kết nối mới sau khi hoàn tác?`,
      ),
      b(
        "The new event ID was not committed.",
        "Mã sự kiện mới chưa được ghi thành công.",
      ),
      b(
        "The failed batch ID is not recorded as completed.",
        "Mã lô thất bại không được ghi là đã hoàn tất.",
      ),
      b(
        "All earlier successful batches also disappear.",
        "Các lô đã thành công trước đó đều biến mất.",
      ),
      b(
        "A corrected retry of the failed ID must be skipped.",
        "Bản sửa gửi lại theo mã lô lỗi bắt buộc bị bỏ qua.",
      ),
    ),
  ),
  family("normalized-replay", ([hub, , id, hours]) =>
    both(
      b(
        `For ${hub}, event ${id} appears with duration ${hours} hours in CSV, ${hours * 60} minutes in JSON, and ${hours * 60 + 1} minutes in a second JSON batch. All other payload fields agree and are valid. Which two observations follow from the taught reconciliation rule?`,
        `Tại ${hub}, sự kiện ${id} có thời lượng ${hours} giờ trong CSV, ${hours * 60} phút trong JSON và ${hours * 60 + 1} phút trong lô JSON thứ hai. Các trường còn lại hợp lệ và khớp nhau. Hai nhận định nào đúng theo quy tắc đối chiếu đã học?`,
      ),
      b(
        "The first two representations match after converting units.",
        "Hai bản đầu khớp sau khi đổi đơn vị.",
      ),
      b(
        "All three valid copies belong to a single conflict key.",
        "Cả ba bản hợp lệ thuộc cùng một mã mâu thuẫn.",
      ),
      b(
        "Keep only the first row and hide its disagreement with the third.",
        "Chỉ giữ dòng đầu và bỏ qua mâu thuẫn với dòng thứ ba.",
      ),
      b(
        "Count all three as accepted because the source files differ.",
        "Nhận cả ba vì đến từ các tệp khác nhau.",
      ),
    ),
  ),
  family("unknown-null", ([hub, , id, hours]) =>
    both(
      codePrompt(
        b(
          `The schema accepts null status and ${id} at ${hub} has status null with hours ${hours}. Under Spark SQL null rules, what two statements describe this filter?`,
          `Lược đồ cho phép trạng thái null và bản ghi ${id} tại ${hub} có trạng thái null, số giờ ${hours}. Theo cách Spark SQL xử lý null, hai nhận định nào đúng về bộ lọc?`,
        ),
        `sample = rows.where(F.col("shipment_id") == "${id}")\nbad = sample.where(~F.col("status").isin("delivered", "in_transit"))`,
      ),
      b(
        "The comparison produces null rather than true, so the row is not in bad.",
        "Phép so trả null, không phải true, nên dòng không thuộc bad.",
      ),
      b(
        "Add an explicit isNull test to reject a missing status here.",
        "Thêm điều kiện isNull để loại trạng thái thiếu ở bước này.",
      ),
      b(
        "The tilde automatically converts a null comparison into true.",
        "Dấu ngã tự đổi phép so null thành true.",
      ),
      b(
        "The schema fills the status from the hours column.",
        "Lược đồ lấy giá trị cột giờ để điền trạng thái.",
      ),
    ),
  ),
  family("many-files", ([hub, neighbor, , hours]) =>
    both(
      b(
        `The common query compares ${hub} and ${neighbor} for the last ${hours} days. A proposed layout uses one directory per shipment ID. Which two concerns are relevant?`,
        `Truy vấn thường gặp so ${hub} và ${neighbor} trong ${hours} ngày gần nhất. Có đề xuất tạo một thư mục cho mỗi mã vận đơn. Hai vấn đề nào cần cân nhắc?`,
      ),
      b(
        "A high-cardinality key might generate many small files.",
        "Khóa có quá nhiều giá trị có thể sinh nhiều tệp nhỏ.",
      ),
      b(
        "Partition candidates should reflect recurring filters such as hub or date, with observed file sizes checked.",
        "Cân nhắc phân vùng theo bộ lọc dùng thường xuyên như điểm hoặc ngày, rồi kiểm tra kích thước tệp thực tế.",
      ),
      b(
        "A different directory per ID guarantees fast hub comparisons.",
        "Một thư mục mỗi mã bảo đảm truy vấn theo điểm chạy nhanh.",
      ),
      b(
        "Parquet forbids using dates as partition values.",
        "Parquet không cho phép dùng ngày làm giá trị phân vùng.",
      ),
    ),
  ),
  family("schema-drift", ([hub, , id]) =>
    both(
      b(
        `A new upstream export for ${hub} writes scan.hours as an object instead of an integer for ${id}. Which two diagnostic actions belong before assigning an on-time metric?`,
        `Bản xuất dữ liệu mới của ${hub} ghi scan.hours dạng đối tượng thay vì số nguyên ở đơn ${id}. Trước khi tính chỉ tiêu đúng hẹn, nên làm hai việc nào?`,
      ),
      b(
        "Check the raw record against the expected schema and isolate the incompatibility.",
        "Đối chiếu bản ghi gốc với lược đồ và tách lỗi không tương thích.",
      ),
      b(
        "Keep parse failures visible instead of converting them into inferred delivery outcomes.",
        "Ghi rõ lỗi đọc dữ liệu thay vì suy ra kết quả giao hàng từ lỗi.",
      ),
      b(
        "Assign zero hours to all incompatible values.",
        "Gán 0 giờ cho mọi giá trị sai kiểu.",
      ),
      b(
        "Count the object as a confirmed late duration.",
        "Coi đối tượng đó là thời gian giao trễ đã xác nhận.",
      ),
    ),
  ),
  family("projection-parity", ([hub, neighbor]) =>
    both(
      b(
        `A report keeps the same hub=${hub} filter and adds promised_hours to its column list. A separate run changes the filter to ${neighbor} and keeps the original column list. Which two statements hold?`,
        `Một lần chạy giữ bộ lọc hub=${hub} và thêm cột promised_hours. Lần khác đổi bộ lọc sang ${neighbor} nhưng giữ danh sách cột cũ. Hai nhận định nào đúng?`,
      ),
      b(
        "The column addition need not change which rows qualify.",
        "Thêm cột không làm đổi điều kiện để một dòng được chọn.",
      ),
      b(
        "Changing hub can change which file fragments are considered.",
        "Đổi điểm có thể làm đổi các phần tệp được xét.",
      ),
      b(
        "Adding the column necessarily reads every hub folder.",
        "Thêm cột buộc phải đọc mọi thư mục điểm trung chuyển.",
      ),
      b(
        "Changing hub necessarily changes the result's column list.",
        "Đổi điểm buộc phải đổi danh sách cột kết quả.",
      ),
    ),
  ),
];

const match: Pair[] = [
  [
    b(
      "One JSON object appears per input line.",
      "Mỗi dòng đầu vào có một đối tượng JSON.",
    ),
    b(
      "Use the JSON Lines convention for this file.",
      "Tệp dùng quy ước mỗi dòng là một đối tượng JSON.",
    ),
  ],
  [
    b(
      "The query asks only for two named fields.",
      "Truy vấn chỉ yêu cầu hai trường.",
    ),
    b(
      "Column projection controls the fields returned.",
      "Danh sách cột được chọn quyết định trường nào trả về.",
    ),
  ],
  [
    b(
      "A hub folder cannot satisfy the equality filter.",
      "Giá trị trong tên thư mục điểm không thể thỏa điều kiện bằng.",
    ),
    b(
      "Partition pruning can skip those file fragments.",
      "Có thể bỏ qua các phần tệp ở phân vùng đó.",
    ),
  ],
  [
    b(
      "A delivered scan has no elapsed duration.",
      "Bản ghi đã giao nhưng thiếu thời gian.",
    ),
    b(
      "The event is invalid for delivery measurement.",
      "Bản ghi không hợp lệ để đo thời gian giao.",
    ),
  ],
  [
    b(
      "An in-transit scan lacks elapsed hours.",
      "Bản ghi đang đi và thiếu thời gian.",
    ),
    b(
      "The record can be accepted without proving delivery.",
      "Có thể nhận bản ghi, nhưng chưa chứng minh hàng đã giao.",
    ),
  ],
  [
    b(
      "A well-formed event violates several field rules.",
      "Bản ghi đọc được nhưng vi phạm nhiều quy tắc.",
    ),
    b(
      "A first-reason audit counts the event once under the earliest applicable reason.",
      "Báo cáo lý do đầu tiên chỉ đếm một lần theo quy tắc vi phạm đầu tiên.",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    b(
      "A corrupt JSON line stops the read.",
      "Một dòng JSON hỏng làm bước đọc dừng.",
    ),
    b(
      "Inspect syntax or source corruption before business classification.",
      "Kiểm tra cú pháp hoặc lỗi tại nguồn trước khi phân loại nghiệp vụ.",
    ),
  ],
  [
    b(
      "Nullable statuses vanish from a negated IN rejection filter.",
      "Trạng thái thiếu không xuất hiện khi lọc loại bằng phủ định IN.",
    ),
    b(
      "Test IS NULL explicitly as part of rejection.",
      "Kiểm tra IS NULL riêng trong điều kiện loại.",
    ),
  ],
  [
    b(
      "A report scans two hub directories although one could not match.",
      "Báo cáo đọc hai thư mục điểm dù một thư mục không thể khớp.",
    ),
    b(
      "Verify partition discovery, then push a filter on the partition field.",
      "Kiểm tra nhận diện phân vùng rồi truyền bộ lọc theo trường phân vùng.",
    ),
  ],
  [
    b(
      "The file listing grows to one tiny folder per ID.",
      "Danh sách tệp phình thành một thư mục nhỏ cho mỗi mã.",
    ),
    b(
      "Revisit the partition key using recurring queries and file sizes.",
      "Xem lại khóa phân vùng dựa trên truy vấn thường dùng và kích thước tệp.",
    ),
  ],
  [
    b(
      "An output claims full records were read although only two fields are requested.",
      "Kết quả ghi là đọc cả bản ghi dù truy vấn chỉ yêu cầu hai trường.",
    ),
    b(
      "Distinguish projected fields from the row coverage of the filter.",
      "Phân biệt các trường cần đọc với các dòng thỏa bộ lọc.",
    ),
  ],
  [
    b(
      "Two reason counts include the same event but the report claims each is counted once.",
      "Hai nhóm lý do cùng đếm một bản ghi nhưng báo cáo nói mỗi bản ghi được đếm một lần.",
    ),
    b(
      "Enforce ordered first-match classification and reconcile to the input count.",
      "Phân loại theo điều kiện khớp đầu tiên rồi đối chiếu với số dòng đầu vào.",
    ),
  ],
];

export const ingestionBank: Bank = { easy, medium, hard, match, diagnose };
