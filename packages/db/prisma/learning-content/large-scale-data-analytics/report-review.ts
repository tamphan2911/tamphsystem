import { b } from "./contract";
import {
  both,
  codePrompt,
  one,
  type Bank,
  type ChoiceFamily,
} from "./review-builder";

const cases = [
  ["BANK", "003", 8, 4],
  ["COAST", "008", 12, 5],
  ["DELTA", "012", 24, 6],
  ["ISLAND", "025", 48, 7],
  ["WEST", "031", 72, 8],
] as const;
type Case = (typeof cases)[number];
const family = (
  key: string,
  build: (x: Case) => ReturnType<typeof one>,
): ChoiceFamily => ({ key, cases: cases.map(build) });

export const reportBank: Bank = {
  easy: [
    family("one-version-per-reader", ([hub, id]) =>
      one(
        b(
          `A reader at ${hub} opens the counts for report ${id}. CURRENT changes before the reader opens its notes. How does the reader avoid mixing versions?`,
          `Ở ${hub}, người đọc mở số đếm của báo cáo ${id}. CURRENT đổi trước khi họ mở ghi chú. Đọc thế nào để không trộn phiên bản?`,
        ),
        b(
          "Read CURRENT once and use that immutable version for both files.",
          "Đọc CURRENT một lần rồi lấy cả hai tệp từ phiên bản đó, với nội dung không bị sửa.",
        ),
        b(
          "Read CURRENT separately for every filename.",
          "Đọc CURRENT lại trước khi mở từng tệp.",
        ),
        b(
          "Choose the newest counts and the oldest notes.",
          "Chọn số đếm mới nhất và ghi chú cũ nhất.",
        ),
        b(
          "Accept any notes file if both counts tables contain the same hub.",
          "Chấp nhận ghi chú bất kỳ nếu hai bảng số đếm có cùng điểm.",
        ),
      ),
    ),
    family("population", ([hub, id]) =>
      one(
        b(
          `Scan ${id} at ${hub} is valid but its ID is absent from the dispatch manifest. Where should the report count it?`,
          `Bản ghi quét ${id} ở ${hub} hợp lệ nhưng mã không có trong danh sách điều phối. Báo cáo nên đếm ở đâu?`,
        ),
        b(
          "In the separate scan-only audit.",
          "Trong phần đối chiếu mã chỉ có ở nguồn quét.",
        ),
        b(
          "As a measured dispatch from the manifest.",
          "Là một đơn điều phối có số đo.",
        ),
        b(
          "As a confirmed late dispatch at the hub.",
          "Là một đơn xác nhận giao trễ tại điểm.",
        ),
        b(
          "In both the manifest and scan-only counts.",
          "Đếm cả trong danh sách lẫn nhóm chỉ có ở nguồn quét.",
        ),
      ),
    ),
    family("sha", ([hub, id]) =>
      one(
        codePrompt(
          b(
            `After reviewing ${hub} shipment ${id}, you record this value for the input file. What does it help compare?`,
            `Sau khi kiểm tra đơn ${id} tại ${hub}, bạn ghi giá trị này cho tệp đầu vào. Dùng nó để so điều gì?`,
          ),
          'fingerprint = hashlib.sha256(Path("shipments.csv").read_bytes()).hexdigest()',
        ),
        b(
          "Whether two runs used the same file contents byte for byte.",
          "Hai lần chạy có dùng tệp giống nhau từng byte hay không.",
        ),
        b(
          "Whether all recorded durations are true.",
          "Mọi số giờ đã ghi có chính xác hay không.",
        ),
        b(
          "Which route caused the most delays.",
          "Tuyến nào gây nhiều đơn trễ nhất.",
        ),
        b(
          "Which machine completed the job fastest.",
          "Máy nào hoàn thành nhanh nhất.",
        ),
      ),
    ),
    family("conflict", ([hub, id, t]) =>
      one(
        b(
          `The manifest puts ${id} at ${hub}, while an otherwise valid delivered scan shows a different hub and ${t} hours. Which delivery state applies?`,
          `Danh sách ghi ${id} ở ${hub}; bản ghi đã giao hợp lệ về kiểu và thời gian ${t} giờ nhưng ghi điểm khác. Đơn thuộc trạng thái nào?`,
        ),
        b(
          "Conflicting hub; do not count its elapsed time.",
          "Mâu thuẫn điểm; không dùng số giờ của lượt quét.",
        ),
        b(
          "Confirmed delivery at the manifest hub.",
          "Đã xác nhận giao tại điểm ghi trong danh sách.",
        ),
        b("No scan row exists.", "Không có dòng dữ liệu quét."),
        b(
          "Pending because the scan was not written.",
          "Đang đi vì chưa ghi lượt quét.",
        ),
      ),
    ),
    family("clean-folder", ([hub, , , n]) =>
      one(
        b(
          `An analyst wants another person to reproduce ${n} summary rows for ${hub}. Which rerun is the better check?`,
          `Người phân tích muốn đồng nghiệp tái lập ${n} dòng tổng hợp cho ${hub}. Cách chạy lại nào kiểm tra tốt hơn?`,
        ),
        b(
          "Run with the same input snapshots and script in an empty working folder.",
          "Dùng cùng bản đầu vào và mã, chạy trong thư mục làm việc trống.",
        ),
        b(
          "Read the old report without running code.",
          "Đọc báo cáo cũ mà không chạy mã.",
        ),
        b(
          "Append a second export to the first output and compare the file sizes.",
          "Ghi nối bản xuất thứ hai vào kết quả đầu rồi so kích thước tệp.",
        ),
        b(
          "Change both the inputs and the runtime before comparing only the chart title.",
          "Đổi cả đầu vào và môi trường rồi chỉ so tiêu đề biểu đồ.",
        ),
      ),
    ),
  ],
  medium: [
    family("precedence", ([hub, id, t]) =>
      both(
        codePrompt(
          b(
            `For ${hub} shipment ${id}, the source has a different hub and a delivered duration of -${t} hours. Choose two true statements about the rule order.`,
            `Đơn ${id} trong danh sách thuộc ${hub}; nguồn quét ghi điểm khác và đã giao trong -${t} giờ. Chọn hai nhận định đúng về thứ tự kiểm tra.`,
          ),
          'if invalid_scan:\n    state = "invalid"\nelif scan_hub != manifest_hub:\n    state = "conflict"',
        ),
        b(
          "The shipment contributes to the invalid count.",
          "Đơn được đếm vào nhóm không hợp lệ.",
        ),
        b(
          "It does not also contribute to the conflict count.",
          "Không đếm đơn thêm vào nhóm mâu thuẫn.",
        ),
        b(
          "The classifier counts it twice because two rules apply.",
          "Bộ phân loại đếm hai lần vì có hai lỗi.",
        ),
        b(
          "The negative duration is an on-time observation.",
          "Số giờ âm là một số đo đúng hẹn.",
        ),
      ),
    ),
    family("independent", ([hub, id, t]) =>
      both(
        b(
          `Shipment ${id} at ${hub} arrived at its ${t}-hour promise and has no matching route. Choose two counts to which it contributes.`,
          `Đơn ${id} tại ${hub} giao đúng bằng mức cam kết ${t} giờ nhưng không khớp tuyến. Chọn hai số đếm có đơn này.`,
        ),
        b("Known on-time shipments.", "Đơn đã xác nhận đúng hẹn."),
        b("Shipments without a route match.", "Đơn không tìm thấy tuyến."),
        b(
          "Shipments without any readable scan.",
          "Đơn không có bản ghi quét đọc được.",
        ),
        b(
          "Shipments with an invalid duration.",
          "Đơn có thời gian không hợp lệ.",
        ),
      ),
    ),
    family("denominators", ([hub, , , n]) =>
      both(
        b(
          `The manifest lists ${n + 4} orders at ${hub}; ${n} are measured and 3 are on time. Which two labeled ratios belong in the report?`,
          `Danh sách có ${n + 4} đơn tại ${hub}, trong đó ${n} đơn có số đo và 3 đơn đúng hẹn. Hai tỷ lệ có nhãn nào nên đưa vào báo cáo?`,
        ),
        b(
          `Measurement coverage: ${n}/${n + 4}.`,
          `Tỷ lệ có số đo: ${n}/${n + 4}.`,
        ),
        b(
          `On time among measured: 3/${n}.`,
          `Tỷ lệ đúng hẹn trong nhóm có số đo: 3/${n}.`,
        ),
        b(
          `On time among measured: 3/${n + 4}.`,
          `Tỷ lệ đúng hẹn trong nhóm có số đo: 3/${n + 4}.`,
        ),
        b(`Measurement coverage: 3/${n}.`, `Tỷ lệ có số đo: 3/${n}.`),
      ),
    ),
    family("metadata", ([hub, id]) =>
      both(
        b(
          `A colleague must rerun the analysis that included ${hub} shipment ${id}. What two kinds of information help identify the exact run?`,
          `Đồng nghiệp cần chạy lại phân tích có đơn ${hub} mã ${id}. Hai loại thông tin nào giúp xác định chính xác lần chạy?`,
        ),
        b(
          "Input file names and their content fingerprints.",
          "Tên tệp đầu vào và dấu vân tay nội dung.",
        ),
        b(
          "The code revision and runtime versions used.",
          "Phiên bản mã cùng phiên bản môi trường đã dùng.",
        ),
        b(
          "Only the analyst's display settings.",
          "Chỉ thiết lập hiển thị của người phân tích.",
        ),
        b(
          "A screenshot of the final number without its inputs.",
          "Ảnh chụp số cuối cùng mà không có đầu vào.",
        ),
      ),
    ),
  ],
  hard: [
    family("add-counts-at-report-grain", ([hub, id]) =>
      both(
        b(
          `Report ${id} at ${hub} displays one nonoverlapping row per service. One service has three dispatches but no measured outcomes. Which two actions make the hub summary correct?`,
          `Báo cáo ${id} tại ${hub} có một dòng mỗi dịch vụ, không trùng đơn. Một dịch vụ có ba đơn nhưng không có số đo. Hai cách nào giúp tổng hợp đúng theo điểm?`,
        ),
        b(
          "Include those three dispatches in the coverage denominator.",
          "Tính ba đơn đó vào mẫu số của tỷ lệ có số đo.",
        ),
        b(
          "Pool on-time and measured counts before computing the observed rate.",
          "Cộng riêng số đúng hẹn và số có số đo rồi mới tính tỷ lệ quan sát.",
        ),
        b(
          "Exclude the service from the manifest because its rate is undefined.",
          "Bỏ dịch vụ khỏi danh sách vì chưa tính được tỷ lệ.",
        ),
        b(
          "Use a simple average of service percentages with undefined rates treated as zero.",
          "Lấy trung bình tỷ lệ dịch vụ và thay tỷ lệ không xác định bằng 0.",
        ),
      ),
    ),
    family("observed-rate-does-not-rank-hubs", ([hub, id]) =>
      both(
        b(
          `Brief ${id} shows 7 of 8 measured dispatches on time at ${hub}, out of a roster of 20. Which two statements make the brief defensible?`,
          `Bản đề xuất ${id} tại ${hub} ghi 7 trong 8 đơn có số đo đúng hẹn, trên danh sách 20 đơn. Hai nhận định nào có căn cứ?`,
        ),
        b(
          "Report 7/8 as the observed fraction and 8/20 as measurement coverage.",
          "Ghi 7/8 là tỷ lệ quan sát, còn 8/20 là tỷ lệ có số đo.",
        ),
        b(
          "Do not rank fleet-wide hub performance from the measured fraction alone.",
          "Không xếp hạng hiệu suất toàn bộ của các điểm chỉ dựa vào tỷ lệ trong nhóm có số đo.",
        ),
        b(
          "Count the twelve unresolved shipments as late because they lack evidence.",
          "Tính mười hai đơn chưa rõ là giao trễ vì thiếu bằng chứng.",
        ),
        b(
          "Use 7/8 as the rate on all twenty dispatches.",
          "Dùng 7/8 làm tỷ lệ của cả hai mươi đơn.",
        ),
      ),
    ),
    family("prove-handoff-input-identity", ([hub, id]) =>
      both(
        b(
          `An independent rerun for ${hub} report ${id} uses a same-named file from another folder and produces the expected totals. Which two additional checks are necessary?`,
          `Chạy lại báo cáo ${id} tại ${hub} bằng tệp trùng tên ở thư mục khác vẫn cho tổng dự kiến. Hai bước nào còn cần thiết?`,
        ),
        b(
          "Verify the exact input fingerprint against the pinned evidence bundle.",
          "Đối chiếu mã băm đầu vào với gói bằng chứng đã chốt.",
        ),
        b(
          "Run a documented command that explicitly selects the intended source.",
          "Dùng lệnh đã ghi rõ, trỏ đúng tới tệp dự kiến.",
        ),
        b(
          "Accept the rerun solely because its exit status is zero.",
          "Chấp nhận chỉ vì tiến trình báo chạy thành công.",
        ),
        b(
          "Drop the input identity check when the aggregated numbers agree.",
          "Bỏ đối chiếu đầu vào khi các số tổng hợp khớp.",
        ),
      ),
    ),
    family("typed-report-equivalence", ([hub, id]) =>
      both(
        b(
          `Report ${id} for ${hub} uses the same pinned records after a writer upgrade. The new CSV changes column order and percentage formatting. Which two checks belong before release?`,
          `Báo cáo ${id} tại ${hub} vẫn dùng đúng bản dữ liệu cũ sau khi đổi công cụ ghi tệp. CSV mới đổi thứ tự cột và cách ghi tỷ lệ. Hai bước nào cần làm trước khi phát hành?`,
        ),
        b(
          "Match named, typed count fields by unique hub key.",
          "Đối chiếu các cột số đếm theo tên, đúng kiểu và theo mã điểm không trùng.",
        ),
        b(
          "Check displays separately, including the missing rate at zero coverage.",
          "Kiểm tra riêng cách hiển thị, kể cả tỷ lệ không xác định khi không có số đo.",
        ),
        b(
          "Demand the same file bytes even when the layout was deliberately changed.",
          "Đòi tệp giống từng byte dù bố cục được chủ ý thay đổi.",
        ),
        b(
          "Ignore changed denominators whenever the rounded labels match.",
          "Bỏ qua mẫu số thay đổi nếu nhãn đã làm tròn trùng nhau.",
        ),
      ),
    ),
    family("negative-release-control", ([hub, id]) =>
      both(
        b(
          `Release ${id} at ${hub} passed on clean data. Which two checks would demonstrate that it rejects a wrong-scope report without making it visible?`,
          `Bản ${id} tại ${hub} đã qua kiểm tra với dữ liệu sạch. Hai việc nào chứng minh báo cáo sai phạm vi bị chặn và không được đưa lên?`,
        ),
        b(
          "Replace one valid manifest ID with a unique outside ID and expect a scope failure.",
          "Đổi một mã hợp lệ thành mã ngoài danh sách không trùng và dự kiến lỗi phạm vi.",
        ),
        b(
          "Confirm the visible pointer still references the last passing release.",
          "Xác nhận con trỏ hiện hành vẫn trỏ tới bản đạt gần nhất.",
        ),
        b(
          "Approve the altered candidate because the row count is unchanged.",
          "Duyệt bản đã đổi vì số dòng không đổi.",
        ),
        b(
          "Remove the check for ID membership and verify only the chart.",
          "Bỏ kiểm tra mã thuộc danh sách hay không rồi chỉ xem biểu đồ.",
        ),
      ),
    ),
    family("revision-and-generation", ([hub, id]) =>
      both(
        b(
          `Writer ${id} at ${hub} refreshes its head generation but still holds a build from source revision 18. The current head uses revision 20. Which two checks are required before promoting a different build in this workflow?`,
          `Tác vụ ${id} tại ${hub} đã đọc lại số thế hệ nhưng vẫn giữ báo cáo từ bản sửa nguồn 18. Bản hiện hành dùng bản sửa 20. Quy trình này cần hai điều kiện nào trước khi công bố một bản dựng khác?`,
        ),
        b(
          "The expected generation must still match at the time of the update.",
          "Thế hệ dự kiến phải còn khớp tại thời điểm cập nhật.",
        ),
        b(
          "The candidate must use a newer source revision than the current head.",
          "Bản dự kiến công bố phải dùng bản sửa nguồn mới hơn bản hiện hành.",
        ),
        b(
          "The older build is eligible once its generation is refreshed.",
          "Chỉ cần đọc lại thế hệ thì bản dựng cũ đủ điều kiện công bố.",
        ),
        b(
          "The candidate's label must sort after the current label.",
          "Mã phiên bản mới phải đứng sau mã hiện tại theo thứ tự chữ cái.",
        ),
      ),
    ),
    family("renewed-report-reader", ([hub, id]) =>
      both(
        b(
          `Cleanup at ${hub} made an eligibility list for version ${id}, then a reader renewed its lease. Which two rules keep the reader safe while still allowing future cleanup?`,
          `Tác vụ dọn tại ${hub} lập danh sách đủ điều kiện thu hồi bản ${id}, sau đó người đọc gia hạn quyền giữ bản. Hai quy tắc nào bảo vệ lượt đọc mà sau này vẫn dọn được?`,
        ),
        b(
          "Recheck eligibility in coordination with renewals at removal time.",
          "Kiểm tra lại điều kiện ngay lúc thu hồi và phối hợp với bước gia hạn.",
        ),
        b(
          "Keep the version while any qualifying lease remains active.",
          "Giữ phiên bản chừng nào còn ít nhất một quyền giữ bản hợp lệ.",
        ),
        b(
          "Use the initial list without rechecking after renewal.",
          "Dùng nguyên danh sách đầu tiên, không kiểm tra lại sau khi gia hạn.",
        ),
        b(
          "Redirect the reader to the newest notes mid-read.",
          "Chuyển người đọc sang tệp ghi chú mới nhất giữa chừng.",
        ),
      ),
    ),
    family("changed-hub", ([hub, id, t]) =>
      both(
        codePrompt(
          b(
            `Correct the scan for ${id} from another hub to ${hub}. It is delivered at exactly the ${t}-hour promise, and the manifest and routes do not change. What two statements hold?`,
            `Sửa bản ghi quét ${id} từ điểm khác thành ${hub}. Đơn đã giao đúng bằng cam kết ${t} giờ; danh sách và bảng tuyến không đổi. Hai nhận định nào đúng?`,
          ),
          `scan["hub"] = "${hub}"  # change only the scan record`,
        ),
        b(
          "Measured and on-time counts each increase by one.",
          "Số có số đo và số đúng hẹn đều tăng một.",
        ),
        b(
          "The conflict count falls by one while the manifest total stays unchanged.",
          "Số mâu thuẫn giảm một nhưng tổng số đơn giữ nguyên.",
        ),
        b(
          "The correction adds one dispatch to the manifest.",
          "Việc sửa làm tăng một đơn trong danh sách điều phối.",
        ),
        b(
          "The corrected scan proves the operation itself improved.",
          "Bản ghi được sửa chứng minh khâu vận hành đã cải thiện.",
        ),
      ),
    ),
    family("reconciliation", ([hub, , , n]) =>
      both(
        codePrompt(
          b(
            `The ${hub} report covers ${n} orders. Which two assertions express relationships a valid report should maintain?`,
            `Báo cáo ${hub} có ${n} đơn. Hai điều kiện nào phải đúng nếu báo cáo hợp lệ?`,
          ),
          "orders = row.orders\nstates = row.measured + row.pending + row.no_scan + row.invalid + row.conflict",
        ),
        b("orders equals states.", "orders bằng states."),
        b(
          "Known on-time count is at most the measured count.",
          "Số đơn xác nhận đúng hẹn không vượt số đơn có số đo.",
        ),
        b(
          "orders equals states plus the count with no route.",
          "orders bằng states cộng số đơn không khớp tuyến.",
        ),
        b(
          "The known on-time count can legally exceed the measured count.",
          "Số đơn xác nhận đúng hẹn có thể vượt số đơn có số đo.",
        ),
      ),
    ),
    family("unreferenced", ([hub, , , km]) =>
      both(
        b(
          `An unused reference route at ${hub} changes from ${km} to ${km + 3} km. The manifest and scans are unchanged. Which two differences should an audit expect?`,
          `Một tuyến tại ${hub} không được dùng đổi từ ${km} thành ${km + 3} km. Danh sách và dữ liệu quét không đổi. Kiểm tra nên thấy hai điều gì?`,
        ),
        b(
          "The route file fingerprint changes.",
          "Dấu vân tay tệp tuyến thay đổi.",
        ),
        b(
          "The hub summary from current shipments can still be identical.",
          "Bảng tổng hợp từ các đơn hiện có vẫn có thể giống nhau.",
        ),
        b(
          "The manifest file fingerprint must change.",
          "Dấu vân tay tệp danh sách buộc phải đổi.",
        ),
        b(
          "The company's known on-time count must increase.",
          "Số đơn xác nhận đúng hẹn của công ty buộc phải tăng.",
        ),
      ),
    ),
    family("decision", ([hub, , , n]) =>
      both(
        b(
          `At ${hub}, the observed rate improved after ${n} conflicting scans were reconciled; no dispatch process changed. What two points belong in the decision memo?`,
          `Tại ${hub}, tỷ lệ quan sát tăng sau khi đối chiếu ${n} lượt quét mâu thuẫn; khâu điều phối không đổi. Hai điểm nào nên đưa vào bản đề xuất?`,
        ),
        b(
          "Explain that source reconciliation changed the observed sample.",
          "Giải thích việc đối chiếu nguồn đã làm đổi nhóm có số đo.",
        ),
        b(
          "Name an independent result that would justify changing the operational recommendation.",
          "Nêu kết quả độc lập có thể khiến bạn đổi đề xuất vận hành.",
        ),
        b(
          "Claim the higher rate demonstrates the process became faster.",
          "Khẳng định tỷ lệ cao hơn chứng minh quy trình nhanh hơn.",
        ),
        b(
          "Remove evidence about measurement coverage from the memo.",
          "Bỏ bằng chứng về mức độ có số đo khỏi bản đề xuất.",
        ),
      ),
    ),
  ],
  match: [
    [
      b("The manifest repeats a shipment ID.", "Danh sách lặp mã vận đơn."),
      b(
        "The report must resolve or reject a broken input key.",
        "Báo cáo phải xử lý hoặc từ chối đầu vào có khóa lỗi.",
      ),
    ],
    [
      b(
        "A valid scan matches an ID but not its hub.",
        "Bản ghi hợp lệ khớp mã nhưng sai điểm.",
      ),
      b(
        "The delivery state is conflict.",
        "Trạng thái giao hàng là mâu thuẫn.",
      ),
    ],
    [
      b(
        "The route lookup has no match.",
        "Không tìm thấy tuyến trong bảng tra.",
      ),
      b(
        "The route gap is measured separately from the delivery state.",
        "Ghi thiếu tuyến riêng với trạng thái giao hàng.",
      ),
    ],
    [
      b(
        "The anti join finds an ID only in scans.",
        "Nối loại trừ tìm thấy mã chỉ có ở nguồn quét.",
      ),
      b(
        "Track it outside the manifest denominator.",
        "Theo dõi ngoài mẫu số của danh sách.",
      ),
    ],
    [
      b(
        "Unchanged input file hashes after a rerun.",
        "Dấu vân tay đầu vào không đổi sau khi chạy lại.",
      ),
      b(
        "The bytes of the checked inputs were identical.",
        "Nội dung từng byte của các đầu vào đã kiểm tra giống nhau.",
      ),
    ],
    [
      b(
        "Every manifest shipment receives exactly one delivery state.",
        "Mỗi vận đơn có đúng một trạng thái giao hàng.",
      ),
      b(
        "Summing these state counts reconciles to the manifest total.",
        "Cộng số đếm các trạng thái sẽ bằng tổng số đơn.",
      ),
    ],
  ],
  diagnose: [
    [
      b(
        "Scan-only IDs increased the dispatch denominator.",
        "Mã chỉ có ở nguồn quét làm tăng mẫu số điều phối.",
      ),
      b(
        "Anchor totals to the manifest and audit orphan scans separately.",
        "Tính tổng từ danh sách và đối chiếu riêng mã chỉ có ở nguồn quét.",
      ),
    ],
    [
      b(
        "The second execution reuses a stale export in the same folder.",
        "Lần chạy thứ hai dùng lại bản xuất cũ trong cùng thư mục.",
      ),
      b(
        "Run from a fresh folder and compare newly generated outputs.",
        "Chạy trong thư mục mới rồi so kết quả vừa tạo.",
      ),
    ],
    [
      b(
        "An otherwise valid scan lists the wrong hub but its duration is counted.",
        "Bản ghi đúng ở các trường khác nhưng sai điểm, số giờ vẫn bị đếm.",
      ),
      b(
        "Exclude conflicts from measured delivery counts.",
        "Không đếm bản ghi mâu thuẫn vào số đơn có số đo.",
      ),
    ],
    [
      b(
        "A memo attributes a higher observed rate to staffing on the same snapshot.",
        "Bản đề xuất quy tỷ lệ quan sát cao hơn cho nhân sự dù vẫn dùng cùng ảnh chụp vận hành.",
      ),
      b(
        "Separate measurement changes from operational evidence and request an independent check.",
        "Tách sửa dữ liệu khỏi bằng chứng vận hành rồi yêu cầu xác minh độc lập.",
      ),
    ],
    [
      b(
        "Two missingness reports cannot be compared because the data file revision is unknown.",
        "Không so được hai báo cáo thiếu dữ liệu vì không rõ phiên bản tệp nguồn.",
      ),
      b(
        "Record the exact input snapshot and fingerprint for each run.",
        "Ghi đúng bản đầu vào và dấu vân tay cho mỗi lần chạy.",
      ),
    ],
    [
      b(
        "Summing delivery states produces more rows than the manifest.",
        "Cộng các trạng thái giao hàng ra nhiều dòng hơn danh sách.",
      ),
      b(
        "Check key fanout and ensure only one delivery state per order.",
        "Kiểm tra khóa làm nhân dòng và bảo đảm một đơn chỉ có một trạng thái.",
      ),
    ],
  ],
};
