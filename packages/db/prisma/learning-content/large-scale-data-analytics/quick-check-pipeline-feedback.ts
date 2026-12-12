import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";

export const analyticsPipelineFeedback: Readonly<Record<string, Bilingual>> = {
  "ingestion-and-storage-classify-nested-scan-records": [
    "The contract allows blanks for in-transit shipments, whose completed duration is not yet known. A delivered record must supply a valid duration; a negative duration is invalid.",
    "Quy ước cho phép bỏ trống thời gian của lô đang vận chuyển vì chưa biết thời gian hoàn tất. Lô đã giao phải có thời gian hợp lệ; số âm là không hợp lệ.",
  ],
  "ingestion-and-storage-classify-exact-units-before-rounding": [
    "Compare exact normalized units first: 60.001 seconds exceeds 60 seconds. Rounding for presentation must not move it across the promise threshold.",
    "So giá trị chính xác sau khi quy đổi đơn vị: 60,001 giây vượt mức cam kết 60 giây. Làm tròn để hiển thị không được đổi kết luận đúng hạn.",
  ],
  "ingestion-and-storage-gate-batches-by-source-not-just-overall": [
    "The release policy requires both overall acceptance and each mandatory source's threshold. Hold the batch and name the source that failed; its failures can be masked in the pooled rate.",
    "Quy tắc yêu cầu cả lô đạt và từng nguồn bắt buộc đạt ngưỡng riêng. Cần giữ lô và nêu nguồn không đạt; tỷ lệ chung có thể che lỗi của nguồn nhỏ.",
  ],
  "ingestion-and-storage-verify-expected-deliveries-before-intake": [
    "A duplicate or unexpected delivery can replace a missing expected ID in the count. Compare the exact expected IDs with received IDs and verify file contents separately.",
    "Một tệp trùng hoặc ngoài kế hoạch có thể bù đúng số tệp còn thiếu. Hãy đối chiếu danh sách mã cần nhận và mã đã nhận, rồi kiểm tra nội dung từng tệp.",
  ],
  "ingestion-and-storage-parse-scanner-console": [
    "An error token is not valid elapsed-time syntax under the intake contract. NA is explicitly allowed for an in-transit record and tells you the measurement is missing, not zero.",
    "Ký hiệu lỗi không đúng cú pháp thời gian của nguồn. NA được cho phép với lô đang vận chuyển và cho biết chưa có số đo, không phải thời gian bằng 0.",
  ],
  "ingestion-and-storage-normalize-versions-before-reconciling": [
    "An identical normalized payload for the same event ID is a replay of one event. If a normalized field differs, the ID matches but the evidence conflicts. A different event ID is not an exact replay.",
    "Cùng mã sự kiện và cùng toàn bộ dữ liệu sau chuẩn hóa là gửi lại một sự kiện. Nếu một trường khác, mã khớp nhưng bằng chứng xung đột. Khác mã thì không phải gửi lại đúng sự kiện đó.",
  ],
  "ingestion-and-storage-commit-batch-and-ledger-together": [
    "The event writes and ledger row share one transaction, so a rollback removes both. Readers cannot see new events without a corresponding committed batch entry.",
    "Các sự kiện và dòng nhật ký nằm trong cùng giao dịch. Hoàn tác sẽ bỏ cả hai; người đọc không thấy dữ liệu mới khi chưa có bản ghi lô được xác nhận.",
  ],
  "ingestion-and-storage-append-corrections-and-reconstruct-reports": [
    "Rank only revisions that were visible by the cutoff. Ranking all revisions first could pick a later correction, then filtering it away would also lose the earlier version that was visible.",
    "Chỉ xếp hạng các bản sửa đã có trước mốc chốt. Nếu xếp tất cả trước, có thể chọn bản đến muộn rồi loại nó đi, đồng thời làm mất bản cũ thực sự có ở thời điểm chốt.",
  ],
  "ingestion-and-storage-hold-one-snapshot-across-report-queries": [
    "The open read transaction continues to use its existing snapshot. The writer can commit release 2 successfully while the reader still sees release 1 until it starts a new snapshot.",
    "Giao dịch đọc đang mở vẫn dùng ảnh chụp đã lấy. Bên ghi có thể xác nhận bản 2 thành công, còn bên đọc vẫn thấy bản 1 cho tới khi mở ảnh chụp mới.",
  ],
  "ingestion-and-storage-replay-approved-repairs-with-audit-history": [
    "Inserting the accepted row, recording the repair and closing quarantine are atomic. If the insertion fails, the original rejection stays unresolved and no repair record commits.",
    "Chèn dòng hợp lệ, ghi nhận sửa lỗi và đóng cách ly phải cùng thành công. Nếu chèn thất bại, lỗi gốc vẫn chưa xử lý xong và bản ghi sửa lỗi không được lưu.",
  ],
  "ingestion-and-storage-project-columns-prune-partitions": [
    "The filter decides which rows pass. Projection decides which columns are returned. Adding a column without changing the filter keeps the rows and makes each wider.",
    "Điều kiện lọc chọn dòng nào đi qua. Phép chọn cột quyết định giữ trường nào. Thêm một cột mà giữ nguyên bộ lọc thì vẫn các dòng đó, nhưng mỗi dòng có thêm dữ liệu.",
  ],
  "ingestion-and-storage-compare-parquet-layouts-by-query": [
    "A candidate file is not a fixed amount of work. Its size, rows and metadata may differ across layouts, so compare actual scan metrics rather than counts of file names alone.",
    "Một tệp có thể cần đọc không đại diện cho khối lượng cố định. Hai cách bố trí có thể khác dung lượng, số dòng và siêu dữ liệu. Hãy so số liệu đọc thực tế, không chỉ đếm tệp.",
  ],
  "ingestion-and-storage-normalize-parquet-versions-before-combining": [
    "Two columns can have compatible data types while using different time units or invalid values. Normalize units and validate values against the same contract before combining rows.",
    "Hai cột có thể tương thích kiểu dữ liệu nhưng dùng đơn vị thời gian khác nhau hoặc chứa giá trị sai. Phải đổi về cùng đơn vị và kiểm tra giá trị theo một quy ước trước khi gộp.",
  ],
  "ingestion-and-storage-separate-directory-row-group-and-row-filters": [
    "A row group's summary can show that at least one row might qualify without proving all rows qualify. The individual duration predicate still has to be applied.",
    "Thông tin tóm tắt của nhóm dòng chỉ cho thấy có thể có dòng đạt điều kiện, không chứng minh mọi dòng đều đạt. Vẫn phải kiểm tra điều kiện thời gian trên từng dòng.",
  ],
  "ingestion-and-storage-verify-compaction-preserves-logical-rows": [
    "Compaction is allowed to change file boundaries and bytes. It is not allowed to change the data. Compare the schema and logical rows with values and multiplicities, not just the totals.",
    "Gộp tệp được phép đổi ranh giới tệp và cách lưu byte, nhưng không được đổi dữ liệu. Hãy so lược đồ, giá trị và số lần xuất hiện của từng dòng, không chỉ so tổng.",
  ],
  "ingestion-and-storage-build-and-verify-a-bounded-backfill-candidate": [
    "A matching patch can explicitly withdraw a value by setting it to null. Testing non-null would miss that instruction. The key flag distinguishes the matched withdrawal from no patch.",
    "Một bản vá khớp khóa có thể cố ý rút số đo bằng cách đặt null. Nếu chỉ kiểm tra giá trị khác null thì bỏ sót yêu cầu này. Cờ khớp khóa phân biệt rút giá trị với không có bản vá.",
  ],
  "dataframe-transforms-protect-shipment-grain": [
    "The lookup must have one row per (hub, service) for this join. A duplicate lookup key can multiply one shipment across several output rows even if both inputs look reasonable on their own.",
    "Bảng tra phải có đúng một dòng cho mỗi cặp (trung tâm, dịch vụ). Khóa trùng có thể nhân một lô thành nhiều dòng sau khi ghép, dù nhìn riêng hai bảng đều có vẻ hợp lý.",
  ],
  "dataframe-transforms-match-the-route-effective-at-dispatch": [
    "The interval includes its start and excludes its end. At noon the older version has ended and the newer has just become valid. This avoids double matching at a boundary.",
    "Khoảng hiệu lực lấy mốc bắt đầu nhưng không lấy mốc kết thúc. Đúng 12 giờ, bản cũ hết hiệu lực và bản mới bắt đầu. Nhờ vậy một lô không khớp hai bản ở ranh giới.",
  ],
  "dataframe-transforms-use-only-outcomes-known-at-dispatch": [
    "An earlier dispatch does not imply an earlier observation. If its outcome was recorded only after the current decision, using it would introduce information not available at that time.",
    "Xuất hàng sớm hơn không có nghĩa quan sát được kết quả sớm hơn. Nếu kết quả chỉ được ghi sau lúc ra quyết định, đưa nó vào sẽ dùng thông tin chưa có vào thời điểm đó.",
  ],
  "dataframe-transforms-profile-transform-and-verify-export": [
    "Zero measured durations leaves no observed gaps to sum. A blank sum preserves that distinction from a known zero, which might come from exact matches or cancelling differences.",
    "Không có thời gian nào được đo thì không có chênh lệch đã biết để cộng. Tổng để trống khác với tổng đo được bằng 0, vốn có thể do khớp đúng hoặc các chênh lệch triệt tiêu nhau.",
  ],
  "dataframe-transforms-classify-dock-capacity-with-nulls": [
    "A negative occupancy is already invalid regardless of capacity. The missing capacity would block a valid occupancy comparison, but cannot override a known invalid count.",
    "Số chỗ đang dùng âm đã không hợp lệ, bất kể sức chứa. Thiếu sức chứa làm không thể so một số đếm hợp lệ, nhưng không xóa lỗi âm đã biết.",
  ],
  "dataframe-transforms-audit-two-dock-snapshots-by-key": [
    "Slot 02 exists on both sides and the recorded fields agree under a null-safe comparison. That does not fill in the two missing occupancy values or prove actual occupancy stayed unchanged.",
    "Ô 02 có trong cả hai bảng và các trường đã ghi khớp khi so có xét null. Điều đó không điền được hai giá trị trống hay chứng minh số chỗ sử dụng thực tế không đổi.",
  ],
  "dataframe-transforms-compare-row-and-clock-windows": [
    "The window is [80 − 30, 80), so it includes minute 50 but excludes all minute-80 peers. Only records for the same zone qualify.",
    "Cửa sổ là [80 − 30, 80), lấy phút 50 nhưng không lấy bất kỳ dòng nào ở phút 80. Chỉ dùng bản ghi cùng khu vực.",
  ],
  "dataframe-transforms-audit-coverage-against-changing-check-schedules": [
    "The expected schedule has five slots. One has a valid measured zero, none has a blank record, and four do not have a record at all.",
    "Lịch có năm mốc cần kiểm tra. Một mốc có số đo hợp lệ bằng 0, không mốc nào có dòng bỏ trống, và bốn mốc không có bản ghi.",
  ],
  "dataframe-transforms-resolve-allocation-revisions-at-a-cutoff": [
    "Arrival determines whether a revision is visible, not which visible revision wins. The greatest visible revision is 6, so the booking state is cancelled even though revision 5 arrived later.",
    "Thời điểm nhận quyết định bản sửa nào đã có tại mốc chốt, không quyết định bản nào thắng. Bản số 6 có thứ tự cao hơn nên lịch đặt đã hủy, dù bản số 5 đến sau.",
  ],
  "dataframe-transforms-gate-a-candidate-against-an-independent-row-contract": [
    "A distinct-set comparison sees (W, 0) on both sides and misses one copy. exceptAll preserves multiplicity; align columns and compare both directions to detect missing or extra copies.",
    "So tập các dòng khác nhau chỉ thấy (W, 0) ở cả hai phía và bỏ sót một bản. exceptAll giữ số lần xuất hiện; hãy căn thứ tự cột và so hai chiều để phát hiện thiếu hoặc dư bản.",
  ],
  "dataframe-transforms-audit-load-totals-after-expanding-items": [
    "The audit uses the parent shipment and line position to identify an item line. Two positions with one SKU can represent two legitimate lines and must both be counted.",
    "Đợt đối soát nhận diện dòng hàng bằng mã lô cha và vị trí dòng. Hai vị trí có cùng SKU vẫn có thể là hai dòng hợp lệ; phải tính cả hai.",
  ],
  "dataframe-transforms-allocate-a-charge-without-losing-rounding-units": [
    "The floor allocations leave one unit undistributed. Award it to the largest fractional remainder, using the specified tie-break when needed. This makes the allocation add to 80.",
    "Các phần nguyên mới cộng được 79 nên còn một đơn vị chưa phân bổ. Giao cho phần dư thập phân lớn nhất, dùng quy tắc xử lý bằng nhau nếu cần, để tổng đúng 80.",
  ],
  "dataframe-transforms-assign-business-days-from-utc-events": [
    "When clocks repeat an hour, two UTC instants can display the same local time. Retain the UTC instant or another stable identity and derive the local business day separately.",
    "Khi đồng hồ lùi lại một giờ, hai thời điểm UTC có thể hiển thị cùng giờ địa phương. Giữ thời điểm UTC hoặc mã ổn định và tính ngày nghiệp vụ riêng.",
  ],
  "dataframe-transforms-merge-interruptions-without-double-counting-minutes": [
    "The earlier union remains open to minute 10 because [2,4) is nested inside [0,10). Compare the new start 8 with the greatest prior end, 10, to see that the intervals connect.",
    "Khoảng gộp trước vẫn kéo tới phút 10 vì [2,4) nằm trong [0,10). Cần so mốc bắt đầu 8 với mốc kết thúc trước lớn nhất là 10 để thấy hai khoảng có nối nhau.",
  ],
  "dataframe-transforms-separate-tag-membership-from-shipment-totals": [
    "A semi join selects each qualifying shipment once, even if several tags match. An inner join to the bridge can repeat package counts once per tag.",
    "Semi join giữ mỗi lô đủ điều kiện một lần, dù nhiều thẻ khớp. Ghép trong với bảng liên kết có thể lặp số kiện một lần cho mỗi thẻ.",
  ],
  "dataframe-transforms-label-rollup-rows-without-hiding-missing-categories": [
    "grouping(service) equal to one means service was aggregated away. A zero with a null service means the original category is unknown, not a subtotal.",
    "grouping(service) bằng 1 nghĩa là cột dịch vụ đã được gộp lên cấp tổng. Nếu cờ bằng 0 mà dịch vụ là null thì đó là nhóm dịch vụ chưa biết, không phải dòng tổng.",
  ],
};
