import { b } from "./contract";
import {
  both,
  codePrompt,
  one,
  type Bank,
  type ChoiceFamily,
  type Pair,
} from "./review-builder";

const samples = [
  ["BAY", "express", 2, 28],
  ["CANAL", "standard", 3, 35],
  ["COAST", "express", 4, 41],
  ["DELTA", "standard", 5, 62],
  ["PORT", "express", 6, 79],
] as const;
type Sample = (typeof samples)[number];
const family = (
  key: string,
  build: (x: Sample) => ReturnType<typeof one>,
): ChoiceFamily => ({ key, cases: samples.map(build) });

export const joinBank: Bank = {
  easy: [
    family("nested-placeholder-not-an-item", ([hub, , n]) =>
      one(
        b(
          `At ${hub}, ${n} loads with empty item arrays each produce a placeholder row after posexplode_outer. How many actual item positions do those loads contribute?`,
          `Ở ${hub}, có ${n} chuyến với danh sách hàng rỗng. Sau posexplode_outer, mỗi chuyến sinh một dòng giữ chỗ. Những chuyến này có tổng cộng bao nhiêu vị trí mặt hàng thật?`,
        ),
        b(
          "Zero; the placeholder position is null.",
          "Không có vị trí nào; cột vị trí của dòng giữ chỗ là null.",
        ),
        b(
          `${n}; each output row is necessarily an item.`,
          `${n}; mỗi dòng kết quả nhất thiết là một mặt hàng.`,
        ),
        b(
          `${n * 2}; each placeholder contributes a key and a position.`,
          `${n * 2}; mỗi dòng giữ chỗ góp một khóa và một vị trí.`,
        ),
        b(
          "Unknown even though each list is explicitly empty.",
          "Chưa rõ, dù đã xác nhận mỗi danh sách đều rỗng.",
        ),
      ),
    ),
    family("clock-lookback-at-boundary", ([hub, , n, minute]) =>
      one(
        codePrompt(
          b(
            `At ${hub}, inspect minute ${minute}. Which earlier minutes can enter this frame?`,
            `Ở ${hub}, xét phút ${minute}. Cửa sổ này có thể lấy những phút nào trước đó?`,
          ),
          `frame = Window.partitionBy("hub").orderBy("minute").rangeBetween(-${n}, -1)`,
        ),
        b(
          `From ${minute - n} through ${minute - 1}, at ${hub}.`,
          `Từ phút ${minute - n} đến ${minute - 1}, ở ${hub}.`,
        ),
        b(
          `From ${minute - n + 1} through ${minute}, at ${hub}.`,
          `Từ phút ${minute - n + 1} đến ${minute}, ở ${hub}.`,
        ),
        b(
          `The previous ${n} rows regardless of minute.`,
          `${n} dòng trước, bất kể phút ghi nhận.`,
        ),
        b(
          `Any records in the previous ${n} minutes, even at other hubs.`,
          `Mọi bản ghi trong ${n} phút trước, kể cả ở điểm khác.`,
        ),
      ),
    ),
    family("dock-overflow-not-invalid", ([hub, , n]) =>
      one(
        b(
          `At ${hub}, a slot has capacity ${n} and occupancy ${n + 2}, both verified. Under the dock audit policy, which status is appropriate?`,
          `Ở ${hub}, một khung giờ có sức chứa ${n} nhưng đang dùng ${n + 2} chỗ. Cả hai số đã được xác minh. Quy tắc kiểm tra xếp khung này vào nhóm nào?`,
        ),
        b(
          "Over capacity; keep it as an observed event.",
          "Quá tải; giữ lại vì đây là tình trạng đã quan sát.",
        ),
        b(
          "Invalid; occupancy must never exceed capacity in the data.",
          "Dữ liệu sai; số chỗ dùng không bao giờ được vượt sức chứa trong bảng.",
        ),
        b(
          "Unknown; all capacity values require a second extract.",
          "Chưa rõ; phải chờ bản xuất khác mới dùng được số liệu sức chứa.",
        ),
        b(
          "Within capacity; cap the occupancy at the capacity value.",
          "Không quá tải; hạ số chỗ dùng xuống bằng sức chứa.",
        ),
      ),
    ),
    family("key", ([hub, service]) =>
      one(
        b(
          `The reference distinguishes express from standard at ${hub}. A shipment uses ${service}. Which key should it use to look up its route?`,
          `Bảng tra ở ${hub} phân biệt express với standard. Một đơn dùng dịch vụ ${service}. Nên dùng khóa nào để tìm tuyến của đơn?`,
        ),
        b("(hub, service).", "(điểm trung chuyển, dịch vụ)."),
        b("Hub alone.", "Chỉ điểm trung chuyển."),
        b(
          "Shipment ID, which the lookup does not store.",
          "Mã vận đơn, dù bảng tra không có trường này.",
        ),
        b("Measured duration alone.", "Chỉ thời gian thực tế."),
      ),
    ),
    family("left", ([hub, service, n]) =>
      one(
        codePrompt(
          b(
            `There are ${n} ${service} shipments at ${hub} and no matching route. What happens to those shipments?`,
            `Có ${n} đơn ${service} ở ${hub} nhưng không có tuyến khớp. Các đơn đó ra sao?`,
          ),
          'result = shipments.join(routes, ["hub", "service"], "left")',
        ),
        b(
          "They remain, with missing columns from the route table.",
          "Các đơn vẫn còn; cột lấy từ bảng tuyến để thiếu.",
        ),
        b("They disappear from the output.", "Các đơn biến mất khỏi kết quả."),
        b(
          "Each is duplicated by every unused route.",
          "Mỗi đơn bị nhân lên theo mọi tuyến không dùng.",
        ),
        b(
          "They receive a distance of zero.",
          "Các đơn được gán quãng đường bằng 0.",
        ),
      ),
    ),
    family("anti", ([hub, service]) =>
      one(
        codePrompt(
          b(
            `The route table has a row for (${hub}, ${service}), but its distance is blank. Does that key appear in the anti join result?`,
            `Bảng tuyến có dòng (${hub}, ${service}) nhưng bỏ trống quãng đường. Khóa đó có xuất hiện trong kết quả nối loại trừ không?`,
          ),
          'unmatched = shipments.join(routes, ["hub", "service"], "left_anti")',
        ),
        b(
          "No, a reference row with the key exists.",
          "Không, vì bảng tra có dòng mang khóa này.",
        ),
        b(
          "Yes, because any blank value means there is no route row.",
          "Có, vì bất kỳ ô trống nào cũng nghĩa là không có dòng tuyến.",
        ),
        b(
          "Yes, but it is relabeled as a WEST route.",
          "Có, nhưng được đổi thành tuyến WEST.",
        ),
        b(
          "It appears exactly once for every nonblank route distance.",
          "Nó xuất hiện một lần cho mỗi quãng đường không trống.",
        ),
      ),
    ),
    family("scope", ([hub, service, , km]) =>
      one(
        b(
          `No manifest shipment uses the ${km} km ${service} route at ${hub}. Should the route row itself add one shipment to a manifest-first left join?`,
          `Không đơn nào trong danh sách dùng tuyến ${service} dài ${km} km tại ${hub}. Riêng dòng tuyến đó có làm tăng một đơn khi nối trái từ danh sách điều phối không?`,
        ),
        b(
          "No, the route table only supplies attributes to manifest shipments.",
          "Không, bảng tuyến chỉ bổ sung thông tin cho các đơn trong danh sách.",
        ),
        b(
          "Yes, every reference route is a shipment.",
          "Có, mỗi tuyến trong bảng tra là một vận đơn.",
        ),
        b(
          "Yes, because nonzero distances count as shipments.",
          "Có, vì quãng đường khác 0 được tính là vận đơn.",
        ),
        b(
          "No, because left joins drop all route distances.",
          "Không, vì nối trái bỏ mọi quãng đường.",
        ),
      ),
    ),
  ],
  medium: [
    family("interval-union-running-maximum", ([hub, , n]) =>
      both(
        b(
          `At ${hub}, a long outage ends at minute ${n + 10}. A nested report ends at minute ${n + 2}, then another starts at minute ${n + 7}. Which two statements correctly describe the union?`,
          `Ở ${hub}, khoảng gián đoạn dài kết thúc ở phút ${n + 10}. Một báo cáo nằm bên trong kết thúc ở phút ${n + 2}, rồi một khoảng khác bắt đầu ở phút ${n + 7}. Hai nhận định nào đúng khi tính thời lượng không trùng?`,
        ),
        b(
          "The later report connects to the long outage even though it misses the nested one.",
          "Khoảng bắt đầu sau vẫn nối với khoảng dài dù không chồng khoảng nằm bên trong.",
        ),
        b(
          "Use the greatest end among earlier reports to decide whether to split.",
          "Dùng mốc cuối lớn nhất trong các khoảng trước để quyết định có tách hay không.",
        ),
        b(
          "Split because the immediately previous end is smaller than the new start.",
          "Tách vì mốc cuối dòng liền trước nhỏ hơn mốc bắt đầu của khoảng mới.",
        ),
        b(
          "Add all three lengths without removing the shared minutes.",
          "Cộng cả ba thời lượng mà không loại phút trùng.",
        ),
      ),
    ),
    family("version-and-receipt-have-different-roles", ([hub, , n, minute]) =>
      both(
        b(
          `At ${hub}, booking revision ${n} cancels at receipt minute ${minute}. Revision ${n - 1} arrives one minute later. For a cutoff at minute ${minute + 1}, which two rules keep the active list correct?`,
          `Ở ${hub}, hệ thống nhận bản hủy số ${n} vào phút ${minute}. Bản số ${n - 1} đến muộn hơn một phút. Khi chốt ở phút ${minute + 1}, hai quy tắc nào giúp giữ đúng danh sách đang dùng?`,
        ),
        b(
          "Use receipt time only to determine which messages were available at the cutoff.",
          "Dùng phút nhận để xác định đã có những bản nào tại mốc chốt.",
        ),
        b(
          "Select the highest visible revision before filtering out cancelled bookings.",
          "Chọn bản có số lớn nhất trong các bản đã nhận rồi mới loại lịch hủy.",
        ),
        b(
          "Let the last receipt win even when it has a lower revision.",
          "Lấy bản đến sau cùng dù số bản sửa thấp hơn.",
        ),
        b(
          "Remove cancellations from the events before choosing winners.",
          "Bỏ dòng hủy trước khi chọn bản có hiệu lực.",
        ),
      ),
    ),
    family("counts", ([hub, service, n]) =>
      both(
        codePrompt(
          b(
            `All ${n} ${service} shipments at ${hub} match a route with a blank distance. Choose two correct counts.`,
            `Cả ${n} đơn ${service} tại ${hub} đều khớp tuyến nhưng quãng đường bỏ trống. Chọn hai số đếm đúng.`,
          ),
          'matched = F.count("route_found")  # true on a match\nknown_distance = F.count("route_km")',
        ),
        b(`matched is ${n}.`, `matched bằng ${n}.`),
        b("known_distance is 0.", "known_distance bằng 0."),
        b("matched is 0.", "matched bằng 0."),
        b(`known_distance is ${n}.`, `known_distance bằng ${n}.`),
      ),
    ),
    family("fanout", ([hub, service, n, km]) =>
      both(
        b(
          `For ${hub} ${service}, there are ${n} shipments but two reference rows, at ${km} and ${km + 20} km. A left join uses both keys without validation. What happens? Choose two.`,
          `Ở ${hub} có ${n} đơn ${service} nhưng bảng tra có hai dòng quãng đường ${km} km và ${km + 20} km. Nối trái theo cả hai trường mà không kiểm tra khóa. Chọn hai nhận định đúng.`,
        ),
        b(
          `Those shipments produce ${n * 2} joined rows.`,
          `Các đơn đó tạo ${n * 2} dòng sau khi nối.`,
        ),
        b(
          "The one-row-per-shipment grain is lost.",
          "Không còn bảo đảm mỗi vận đơn một dòng.",
        ),
        b(
          "A composite key guarantees uniqueness on the reference side.",
          "Khóa ghép tự bảo đảm phía bảng tra không trùng.",
        ),
        b(
          "A left join automatically averages conflicting distances.",
          "Nối trái tự lấy trung bình hai quãng đường khác nhau.",
        ),
      ),
    ),
    family("missed-key", ([hub, service, n]) =>
      both(
        b(
          `An inner join drops ${n} ${hub} ${service} shipments that lack a route. The report should cover the whole manifest. Choose two appropriate replacements.`,
          `Nối trong bỏ ${n} đơn ${service} ở ${hub} vì thiếu tuyến. Báo cáo cần bao quát cả danh sách. Chọn hai cách sửa phù hợp.`,
        ),
        b(
          "Use a left join for the manifest summary.",
          "Dùng nối trái để tổng hợp danh sách điều phối.",
        ),
        b(
          "Use a left anti join separately to list the unmatched lookup keys.",
          "Dùng nối loại trừ bên trái riêng để liệt kê khóa không khớp.",
        ),
        b(
          "Use only the intersecting keys to define all dispatched orders.",
          "Chỉ dùng các khóa giao nhau để định nghĩa toàn bộ đơn đã điều phối.",
        ),
        b(
          "Impute the lost rows as confirmed late.",
          "Coi các đơn đã mất khỏi bảng là giao trễ đã xác nhận.",
        ),
      ),
    ),
    family("prior-validation", ([hub, service, , km]) =>
      both(
        b(
          `The route table lists (${hub}, ${service}, ${km}) twice. Even though both distances agree, what two checks belong before releasing a report?`,
          `Bảng tra ghi hai lần dòng (${hub}, ${service}, ${km}). Dù quãng đường giống nhau, cần hai kiểm tra nào trước khi công bố báo cáo?`,
        ),
        b(
          "Check duplicate composite keys in the reference.",
          "Kiểm tra khóa ghép bị lặp trong bảng tra.",
        ),
        b(
          "Reconcile joined row count with manifest row count after addressing the key issue.",
          "Sau khi xử lý lỗi khóa, đối chiếu số dòng đã nối với số dòng trong danh sách.",
        ),
        b(
          "Use row order to decide which duplicate is valid, without a documented rule.",
          "Dùng thứ tự dòng để tự chọn bản ghi đúng mà không có quy tắc.",
        ),
        b(
          "Drop every shipment with any repeated attribute.",
          "Bỏ mọi đơn có bất kỳ thuộc tính nào lặp lại.",
        ),
      ),
    ),
  ],
  hard: [
    family("overlapping-tag-report-grain", ([hub, , n]) =>
      both(
        b(
          `At ${hub}, ${n} shipments each have two valid tags, and some raw links repeat. Which two checks support accurate tag and overall views?`,
          `Ở ${hub}, có ${n} vận đơn mang hai nhãn hợp lệ; một số dòng gắn nhãn bị lặp. Hai cách nào giúp báo cáo đúng cả theo nhãn lẫn tổng chung?`,
        ),
        b(
          "Check uniqueness at (shipment ID, tag) before grouping by tag.",
          "Bảo đảm mỗi cặp (mã vận đơn, nhãn) chỉ xuất hiện một lần trước khi nhóm theo nhãn.",
        ),
        b(
          "Compute the overall total at shipment grain, not by adding tag totals.",
          "Tính tổng chung trên bảng mỗi vận đơn một dòng, không cộng tổng của các nhãn.",
        ),
        b(
          "Keep repeated bridge rows because every repeated row represents a new package.",
          "Giữ dòng liên kết lặp vì mỗi dòng lặp là thêm một kiện.",
        ),
        b(
          "Drop every shipment with several valid tags from the overall total.",
          "Bỏ khỏi tổng chung mọi vận đơn mang nhiều nhãn hợp lệ.",
        ),
      ),
    ),
    family("verify-integer-fee-shares", ([hub, , n]) =>
      both(
        b(
          `At ${hub}, a charge of ${3 * n + 1} units is allocated to three equal positive weights. Which two checks confirm the specified integer allocation with alphabetical tie-break?`,
          `Ở ${hub}, chia phí ${3 * n + 1} đơn vị cho ba nhóm có trọng số dương bằng nhau. Hai kiểm tra nào xác nhận đã chia đúng quy tắc số nguyên, ưu tiên theo thứ tự mã khi bằng nhau?`,
        ),
        b(
          "Check that the sum of posted shares equals the original charge.",
          "Kiểm tra tổng các phần đã ghi đúng bằng phí ban đầu.",
        ),
        b(
          `Check that the earliest category receives ${n + 1} and each other category receives ${n}.`,
          `Kiểm tra nhóm có mã đứng đầu nhận ${n + 1}, hai nhóm còn lại mỗi nhóm nhận ${n}.`,
        ),
        b(
          "Check that every rounded share is the same.",
          "Kiểm tra mọi phần sau khi làm tròn đều bằng nhau.",
        ),
        b(
          "Check only that each category is present once.",
          "Chỉ kiểm tra mỗi nhóm xuất hiện đúng một lần.",
        ),
      ),
    ),
    family("typed-multiset-output", ([hub, , n]) =>
      both(
        b(
          `A file for ${hub} has ${n} copies of one projected pair, but the independent example expects ${n + 1}. The column order can differ. Which two steps give an exact typed comparison?`,
          `Một tệp cho ${hub} có ${n} dòng giống nhau, trong khi bảng chuẩn lập riêng có ${n + 1}. Thứ tự cột có thể khác nhau. Hai bước nào giúp so sánh chính xác cả kiểu lẫn nội dung?`,
        ),
        b(
          "Check column names and types, then align column positions by name.",
          "Kiểm tra tên, kiểu cột rồi sắp vị trí cột theo tên.",
        ),
        b(
          "Find missing and excess copies with exceptAll in both directions.",
          "Dùng exceptAll hai chiều để tìm số dòng thiếu và thừa.",
        ),
        b(
          "Use distinct first so each projected pair is counted once.",
          "Dùng distinct trước để mỗi cặp chỉ được tính một lần.",
        ),
        b(
          "Convert all values to text and accept any result with the same sum.",
          "Đổi mọi giá trị thành chuỗi rồi chấp nhận nếu tổng bằng nhau.",
        ),
      ),
    ),
    family("audit-silent-schedule", ([hub, , n]) =>
      both(
        b(
          `The timetable lists ${n} checks at ${hub}, but the feed sends no rows for that hub. Which two choices keep this visible and prevent unrelated arrivals from boosting coverage?`,
          `Lịch có ${n} lần kiểm tra tại ${hub}, nhưng dữ liệu nhận được không có dòng nào của điểm này. Hai cách nào giúp phát hiện tình trạng đó và không tính nhầm các dòng ngoài lịch?`,
        ),
        b(
          "Start from the expected schedule and left join arrivals on hub and minute.",
          "Bắt đầu từ các mốc theo lịch rồi nối trái dữ liệu nhận được theo điểm và phút.",
        ),
        b(
          "Audit arrivals without an expected key separately as unscheduled.",
          "Đối chiếu riêng dòng nhận được nhưng không khớp mốc, xếp vào nhóm ngoài lịch.",
        ),
        b(
          "Group only observed rows; absent hubs will appear with a count of zero.",
          "Chỉ nhóm các dòng đã nhận; điểm không có dòng sẽ tự xuất hiện với số đếm 0.",
        ),
        b(
          "Use all received records as measured scheduled checks.",
          "Coi mọi dòng đã nhận là một lần theo lịch có số đo.",
        ),
      ),
    ),
    family("dock-diff-coverage", ([hub, , n]) =>
      both(
        b(
          `At ${hub}, the same ${n} dock slot IDs occur in both extracts, one extra ID occurs only in each, and occupancy may be null. Which two choices let the audit keep and classify every ID?`,
          `Ở ${hub}, có ${n} mã khung xuất hiện trong cả hai bản, mỗi bản có thêm một mã riêng, còn số chỗ dùng có thể bị thiếu. Hai cách nào giúp giữ và phân loại đủ mọi mã?`,
        ),
        b(
          "Full outer join on the slot ID after checking unique keys in both extracts.",
          "Kiểm tra khóa không trùng ở cả hai bản rồi nối ngoài đầy đủ theo mã khung.",
        ),
        b(
          "Keep separate old and new presence markers independent of the occupancy columns.",
          "Giữ hai cột đánh dấu có mặt ở bản cũ và bản mới, không dựa vào cột số chỗ dùng.",
        ),
        b(
          "Join on occupancy as well as ID so edits do not count as changes.",
          "Nối theo cả mã và số chỗ dùng để dòng sửa không bị tính là thay đổi.",
        ),
        b(
          "Classify any blank occupancy in the new extract as a removed slot.",
          "Coi khung nào thiếu số chỗ dùng ở bản mới là khung bị bỏ.",
        ),
      ),
    ),
    family("outcome-availability", ([hub, service, n]) =>
      both(
        codePrompt(
          b(
            `For ${hub} ${service}, a historical order was dispatched at sequence ${n} and its delivery outcome was first available at sequence ${n + 4}. For the order at sequence ${n + 2}, which two statements are true?`,
            `Tại ${hub} ${service}, một đơn trước được điều phối ở lượt ${n} và chỉ biết kết quả giao từ lượt ${n + 4}. Với đơn ở lượt ${n + 2}, hai nhận định nào đúng?`,
          ),
          "prior_three = Window.partitionBy('hub').orderBy('dispatch_seq').rowsBetween(-3, -1)",
        ),
        b(
          "The earlier dispatch is in the previous-three-row window if the hub sequences are consecutive.",
          "Nếu thứ tự trong điểm liên tiếp, đơn đó thuộc cửa sổ ba dòng trước.",
        ),
        b(
          "Its outcome is not yet usable and must be excluded by an availability check.",
          "Kết quả của đơn đó chưa dùng được và phải bị loại khi kiểm tra thời điểm có dữ liệu.",
        ),
        b(
          "The ordered frame automatically excludes every outcome loaded later.",
          "Cửa sổ đã sắp thứ tự tự loại mọi kết quả được nạp về sau.",
        ),
        b(
          "Count the outcome because all recorded durations are known at every dispatch.",
          "Cứ đếm kết quả vì mọi thời gian ghi trong tệp đã có ở mọi lượt điều phối.",
        ),
      ),
    ),
    family("where", ([hub, service, n]) =>
      both(
        codePrompt(
          b(
            `The route reference has no ${hub} ${service} row; there are ${n} such manifest shipments. Select two effects of this code.`,
            `Bảng tuyến không có dòng ${hub} ${service}, nhưng danh sách có ${n} đơn như vậy. Chọn hai nhận định đúng về đoạn mã.`,
          ),
          "SELECT m.shipment_id\nFROM manifest m LEFT JOIN routes r\n  ON m.hub = r.hub AND m.service = r.service\nWHERE r.route_km > 0",
          "sql",
        ),
        b(
          "The WHERE clause drops the unmatched shipments.",
          "Mệnh đề WHERE loại các đơn không khớp.",
        ),
        b(
          "It also drops matched route rows whose distance is null.",
          "Điều kiện này cũng loại các đơn khớp tuyến nhưng thiếu quãng đường.",
        ),
        b(
          "The left join guarantees all manifest IDs survive the subsequent WHERE.",
          "Nối trái bảo đảm mọi mã sống sót sau điều kiện WHERE.",
        ),
        b(
          "It converts missing distances to positive distances before filtering.",
          "Nó đổi quãng đường thiếu thành quãng đường dương trước khi lọc.",
        ),
      ),
    ),
    family("coarse", ([hub, service, n]) =>
      both(
        codePrompt(
          b(
            `${hub} has two services in routes and ${n} ${service} shipments. Which two changes or checks address the grain error?`,
            `Bảng tuyến có hai dịch vụ ở ${hub} và có ${n} đơn ${service}. Hai cách sửa hoặc kiểm tra nào xử lý nguy cơ nhân dòng?`,
          ),
          'joined = shipments.join(routes, ["hub"], "left")',
        ),
        b("Join on both hub and service.", "Nối theo cả điểm và dịch vụ."),
        b(
          "Check one route row per non-null composite key.",
          "Kiểm tra mỗi khóa ghép không thiếu chỉ có một dòng tuyến.",
        ),
        b(
          "Group after the join and assume repeated rows cancel.",
          "Nhóm sau khi nối rồi giả định các dòng lặp tự triệt tiêu.",
        ),
        b(
          "Replace missing routes with duplicate rows for the same hub.",
          "Dùng các dòng trùng của cùng điểm để thay tuyến thiếu.",
        ),
      ),
    ),
    family("versions", ([hub, service, , km]) =>
      both(
        b(
          `The ${hub} ${service} route changed from ${km} to ${km + 15} km at noon. The extract stores both versions and orders from before and after noon. Choose two ways to keep the history without fanning out the shipments.`,
          `Tuyến ${hub} ${service} đổi từ ${km} thành ${km + 15} km lúc giữa trưa. Bản trích có cả hai phiên bản và các đơn trước lẫn sau mốc đó. Chọn hai cách giữ lịch sử mà không làm một đơn khớp nhiều dòng.`,
        ),
        b(
          "Use shipment time with documented route effective periods.",
          "Dùng thời điểm vận đơn và khoảng hiệu lực tuyến đã quy định.",
        ),
        b(
          "Check that at most one effective route matches each shipment.",
          "Kiểm tra mỗi đơn khớp tối đa một tuyến có hiệu lực.",
        ),
        b(
          "Use the newest route for every historical shipment without saying so.",
          "Dùng tuyến mới nhất cho mọi đơn cũ mà không ghi rõ.",
        ),
        b(
          "Keep both versions matched to every shipment.",
          "Cho mọi đơn khớp cả hai phiên bản.",
        ),
      ),
    ),
    family("balanced-errors", ([hub, service, n]) =>
      both(
        b(
          `The joined table has the same size as the manifest: ${n} ${hub} ${service} shipments went missing in an inner join, and other IDs gained ${n} extra rows. What two checks reveal the problem?`,
          `Bảng nối có số dòng bằng danh sách: nối trong làm mất ${n} đơn ${service} tại ${hub}, nhưng các mã khác sinh thêm ${n} dòng. Hai kiểm tra nào phát hiện lỗi này?`,
        ),
        b(
          "Compare the manifest and output ID sets for missing shipments.",
          "So tập mã của danh sách và kết quả để tìm đơn bị mất.",
        ),
        b(
          "Count output rows by shipment ID and look for repeats.",
          "Đếm số dòng theo mã vận đơn trong kết quả để tìm mã lặp.",
        ),
        b(
          "Compare only the grand row totals again.",
          "Chỉ so lại tổng số dòng.",
        ),
        b(
          "Inspect the routing distance average but ignore key coverage.",
          "Xem quãng đường trung bình mà bỏ qua mức độ khớp khóa.",
        ),
      ),
    ),
  ],
  match: [
    [
      b(
        "Both hub and service are present in the join condition.",
        "Điều kiện nối có cả điểm và dịch vụ.",
      ),
      b(
        "The lookup uses the full business key.",
        "Phép tra dùng đủ khóa nghiệp vụ.",
      ),
    ],
    [
      b(
        "A left join finds no route for an order.",
        "Nối trái không tìm thấy tuyến cho một đơn.",
      ),
      b(
        "The shipment remains but has null lookup attributes.",
        "Vận đơn vẫn còn, các thuộc tính tra cứu bị thiếu.",
      ),
    ],
    [
      b(
        "The route exists with null kilometers.",
        "Tuyến có trong bảng nhưng thiếu số kilômét.",
      ),
      b(
        "A match flag can be true even though distance is absent.",
        "Cờ khớp vẫn có thể đúng dù thiếu quãng đường.",
      ),
    ],
    [
      b(
        "A left anti join returns a manifest key.",
        "Nối loại trừ bên trái trả về một khóa trong danh sách.",
      ),
      b(
        "No right-side key satisfied the join condition.",
        "Không có khóa bên phải thỏa điều kiện nối.",
      ),
    ],
    [
      b(
        "The output contains two records with the same shipment ID.",
        "Kết quả có hai dòng cùng mã vận đơn.",
      ),
      b(
        "The desired one-row-per-shipment grain is not met.",
        "Kết quả không đạt yêu cầu mỗi đơn một dòng.",
      ),
    ],
    [
      b(
        "The reference has a route no shipment uses.",
        "Bảng tra có tuyến không đơn nào dùng.",
      ),
      b(
        "It does not add a row to a manifest-first left report.",
        "Tuyến không làm tăng số dòng nếu báo cáo nối trái từ danh sách.",
      ),
    ],
  ],
  diagnose: [
    [
      b(
        "Only joining on hub duplicates shipments across services.",
        "Chỉ nối theo điểm làm một đơn khớp nhiều dịch vụ.",
      ),
      b(
        "Use the hub-and-service composite key.",
        "Dùng khóa ghép gồm điểm và dịch vụ.",
      ),
    ],
    [
      b(
        "Duplicate route keys exist even after adding service to the join.",
        "Khóa tuyến vẫn trùng dù điều kiện nối đã thêm dịch vụ.",
      ),
      b(
        "Validate or resolve reference duplicates by a documented business rule.",
        "Kiểm tra hoặc xử lý khóa trùng theo quy tắc nghiệp vụ có ghi rõ.",
      ),
    ],
    [
      b(
        "Missing routes and known routes with blank distances share one count.",
        "Không tìm thấy tuyến và có tuyến nhưng thiếu quãng đường bị gộp chung.",
      ),
      b(
        "Track route existence independently of distance availability.",
        "Ghi riêng trạng thái tìm thấy tuyến và trạng thái có quãng đường.",
      ),
    ],
    [
      b(
        "IDs without routes vanish after a WHERE on right-side distance.",
        "Mã không có tuyến biến mất sau WHERE theo quãng đường bên phải.",
      ),
      b(
        "Keep route availability as a flag in the coverage report instead of filtering those orders out.",
        "Trong báo cáo độ bao phủ, giữ cờ trạng thái tuyến thay vì lọc bỏ các đơn đó.",
      ),
    ],
    [
      b(
        "Rows still total correctly even though some orders vanished and others repeat.",
        "Tổng số dòng vẫn đúng dù mất một số đơn và lặp các đơn khác.",
      ),
      b(
        "Verify both ID set coverage and per-ID multiplicity.",
        "Kiểm tra cả tập mã còn đủ và số dòng theo từng mã.",
      ),
    ],
    [
      b(
        "One business key legitimately refers to different routes over time.",
        "Một khóa nghiệp vụ tương ứng với các tuyến khác nhau qua thời gian.",
      ),
      b(
        "Compare effective periods against the shipment timestamp.",
        "Đối chiếu ngày giờ vận đơn với khoảng hiệu lực của tuyến.",
      ),
    ],
  ] satisfies Pair[],
};
