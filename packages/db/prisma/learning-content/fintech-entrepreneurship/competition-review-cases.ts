import { both, one } from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

const en = new Intl.NumberFormat("en-US");
const vi = new Intl.NumberFormat("vi-VN");
const vnd = (n: number) => t(`${en.format(n)} VND`, `${vi.format(n)} đồng`);
const records = [
  [18, 2, 1],
  [40, 4, 2],
  [24, 3, 2],
  [45, 5, 3],
  [32, 2, 4],
  [60, 5, 4],
] as const;

export const competitionEasyCases = [
  {
    key: "read-the-incentive",
    cases: [
      [38, 26_000, 1_300_000],
      [52, 22_000, 1_000_000],
      [30, 35_000, 1_450_000],
      [42, 41_000, 1_600_000],
      [48, 31_000, 1_700_000],
      [55, 33_000, 1_600_000],
    ].map(([n = 0, price = 0, minimum = 0]) => {
      const bill = Math.max(n * price, minimum);
      return one(
        t(
          `A directory charges the greater of ${en.format(minimum)} VND per month or ${en.format(price)} per verified payer. It reports ${n} eligible paying shops. What is the monthly charge?`,
          `Danh mục thu số lớn hơn giữa ${vi.format(minimum)} đồng mỗi tháng và ${vi.format(price)} đồng mỗi quầy trả tiền đã xác minh. Tháng có ${n} quầy trả tiền đủ điều kiện. Phí tháng là bao nhiêu?`,
        ),
        vnd(bill),
        vnd(n * price + minimum),
        vnd(Math.min(n * price, minimum)),
        vnd(price),
      );
    }),
  },
  {
    key: "distinguish-original-and-portable-records",
    cases: records.map(([total, missing, wrong]) =>
      one(
        t(
          `An operator exports ${total} records. A replacement parses all of them, but ${missing} lack references and another ${wrong} have unreconciled balances. What can be recorded as already verified?`,
          `Bên cũ xuất ${total} hồ sơ. Bên mới đọc được hết, nhưng ${missing} dòng thiếu mã và ${wrong} dòng khác chưa khớp số dư. Có thể ghi điều gì đã xác minh?`,
        ),
        t(
          "The file can be parsed; not all records are usable for a move.",
          "Đọc được tệp; chưa phải mọi hồ sơ đều dùng được để chuyển.",
        ),
        t(
          "All records are fully usable because they appear in the file.",
          "Mọi hồ sơ đều dùng được vì xuất hiện trong tệp.",
        ),
        t(
          "The replacement already owns the original data.",
          "Bên thay thế đã sở hữu dữ liệu gốc.",
        ),
        t("No export was possible at all.", "Hoàn toàn không thể xuất tệp."),
      ),
    ),
  },
  {
    key: "name-the-pressure-or-control",
    cases: [
      one(
        t(
          "Three existing apps cut prices after competing for the same contracts. Which force does that illustrate first?",
          "Ba ứng dụng đang bán cùng giảm giá sau khi tranh hợp đồng. Điều này trước hết minh họa áp lực nào?",
        ),
        t(
          "Rivalry among existing suppliers.",
          "Cạnh tranh giữa các bên đang bán.",
        ),
        t(
          "Entry by a provider that has not entered yet.",
          "Gia nhập của một bên chưa tham gia.",
        ),
        t(
          "The bargaining power of a data supplier that raises its input price.",
          "Sức ép của nhà cung cấp dữ liệu tăng giá đầu vào.",
        ),
        t(
          "A substitute using a different way to do the job.",
          "Giải pháp thay thế làm công việc theo cách khác.",
        ),
      ),
      one(
        t(
          "A paid service is replaced by a monthly meeting and a paper checklist. In the market for tools sold as subscriptions, what is that?",
          "Dịch vụ trả phí bị thay bằng buổi họp tháng và bảng kiểm giấy. Trong thị trường công cụ thuê bao, đây là gì?",
        ),
        t(
          "A substitute workflow outside the subscription market.",
          "Quy trình thay thế bên ngoài thị trường thuê bao.",
        ),
        t(
          "A new supplier that sells the same subscription.",
          "Bên bán mới cung cấp cùng gói thuê bao.",
        ),
        t(
          "Evidence of higher supplier bargaining power for key data.",
          "Bằng chứng bên cung cấp dữ liệu tăng sức ép.",
        ),
        t(
          "A completed supplier migration of bank balances.",
          "Đã chuyển xong số dư ngân hàng sang đối tác mới.",
        ),
      ),
      one(
        t(
          "A file import needs amounts, dates and payout references. Personal phone numbers are not used. Which action limits collection to the task?",
          "Nhập tệp cần số tiền, ngày và mã chi trả. Không dùng số điện thoại cá nhân. Việc nào giúp chỉ thu dữ liệu phục vụ công việc?",
        ),
        t(
          "Omit the unnecessary phone field from the requested file.",
          "Bỏ trường số điện thoại không cần khỏi tệp yêu cầu.",
        ),
        t(
          "Request all available customer records in case a later idea emerges.",
          "Xin mọi hồ sơ khách để phòng khi có ý tưởng sau này.",
        ),
        t(
          "Allow every supplier to use the extra field by default.",
          "Mặc định cho mọi đối tác dùng trường thừa.",
        ),
        t(
          "Retain the field for longer because it is not currently used.",
          "Giữ trường lâu hơn vì chưa dùng tới.",
        ),
      ),
      one(
        t(
          "A partner gives a referral to prospects, but the contract does not grant exclusive access. What does the referral provide?",
          "Đối tác giới thiệu khách tiềm năng, nhưng thỏa thuận không cấp quyền tiếp cận độc quyền. Lời giới thiệu cho điều gì?",
        ),
        t(
          "A possible acquisition route, not protection from rival offers.",
          "Một kênh tìm khách, không phải quyền loại đề nghị của đối thủ.",
        ),
        t(
          "A guaranteed six months of paying subscriptions.",
          "Bảo đảm sáu tháng thuê bao trả phí.",
        ),
        t(
          "Authority to export the prospective customers' data.",
          "Quyền xuất dữ liệu khách tiềm năng.",
        ),
        t(
          "Proof that alternative suppliers will have no market power.",
          "Bằng chứng các bên thay thế không có sức ép thị trường.",
        ),
      ),
    ],
  },
];

export const competitionMediumCases = [
  {
    key: "compare-two-partner-invoices",
    cases: [
      [24, 64, 1_700_000, 32_000, 46_000],
      [32, 92, 1_850_000, 29_000, 48_000],
      [28, 82, 1_450_000, 24_000, 39_000],
      [19, 75, 1_100_000, 22_000, 44_000],
      [37, 88, 2_000_000, 28_000, 51_000],
      [23, 58, 1_500_000, 33_000, 49_000],
    ].map(([low = 0, high = 0, minimum = 0, a = 0, b = 0]) => {
      const al = Math.max(minimum, a * low);
      const ah = Math.max(minimum, a * high);
      return both(
        t(
          `At ${low} or ${high} verified payers, A bills the larger of ${en.format(minimum)} VND and ${en.format(a)} VND per payer; B bills ${en.format(b)} VND per payer without a minimum. What two invoice comparisons follow?`,
          `Với ${low} hoặc ${high} khách trả tiền đã xác minh, A thu số lớn hơn giữa ${vi.format(minimum)} đồng và ${vi.format(a)} đồng mỗi khách. B thu ${vi.format(b)} đồng mỗi khách, không có sàn. Hai phép so hóa đơn nào đúng?`,
        ),
        t(
          `At ${low}, A costs ${en.format(al)} VND and B ${en.format(b * low)} VND.`,
          `Ở ${low}, A tốn ${vi.format(al)} đồng và B ${vi.format(b * low)} đồng.`,
        ),
        t(
          `At ${high}, A costs ${en.format(ah)} VND and B ${en.format(b * high)} VND.`,
          `Ở ${high}, A tốn ${vi.format(ah)} đồng và B ${vi.format(b * high)} đồng.`,
        ),
        t(
          "Always add A's minimum to its per-payer fee under these terms.",
          "Theo điều khoản này luôn cộng sàn của A vào phí mỗi khách.",
        ),
        t(
          "B charges the minimum in a month with low verified volume.",
          "Tháng sản lượng xác minh thấp, B thu thêm mức tối thiểu.",
        ),
      );
    }),
  },
  {
    key: "verify-portability-not-only-a-row-count",
    cases: records.map(([total, missing, wrong]) =>
      both(
        t(
          `A test imports ${total} rows. ${missing} cannot be linked and ${wrong} other rows have incorrect balances. One of the balance failures is critical. Which two checks summarize the result?`,
          `Đợt thử nhập ${total} dòng. ${missing} dòng không nối được qua mã và ${wrong} dòng khác sai số dư. Có một dòng sai số dư thuộc loại quan trọng. Hai kết quả nào đúng?`,
        ),
        t(
          `Usable rows number ${total - missing - wrong} under a complete-and-correct rule.`,
          `Theo tiêu chí đủ và đúng, có ${total - missing - wrong} dòng dùng được.`,
        ),
        t(
          "The critical-record requirement fails if every critical balance must match.",
          "Điều kiện dòng quan trọng không đạt nếu mọi số dư quan trọng phải khớp.",
        ),
        t(
          `All ${total} are usable because the import parsed them.`,
          `Cả ${total} dùng được vì hệ thống đọc được dòng.`,
        ),
        t(
          "Every balance is wrong because at least one critical row fails.",
          "Mọi số dư đều sai vì có một dòng quan trọng không đạt.",
        ),
      ),
    ),
  },
  {
    key: "keep-scope-and-authority-distinct",
    cases: [
      [
        t("payout matching", "so khớp tiền về"),
        t("loan pricing", "định giá khoản vay"),
      ],
      [
        t("payout reporting", "báo cáo tiền về"),
        t("advertising lists", "lập danh sách quảng cáo"),
      ],
      [
        t("refund case review", "rà hồ sơ hoàn tiền"),
        t("an external product demo", "trình diễn sản phẩm cho bên ngoài"),
      ],
      [
        t(
          "technical testing with synthetic data",
          "thử kỹ thuật bằng dữ liệu giả",
        ),
        t(
          "moving customer files to a live provider",
          "chuyển tệp khách sang đối tác thật",
        ),
      ],
      [
        t("account reconciliation", "đối soát tài khoản"),
        t("training a credit model", "huấn luyện mô hình tín dụng"),
      ],
    ].map(([[p, purpose], [q, change]]) =>
      both(
        t(
          `A pilot allows ${p}. A partner now proposes ${q}. Which two actions are needed before allowing the change?`,
          `Đợt thử cho phép ${purpose}. Đối tác nay đề xuất ${change}. Hai bước nào cần làm trước khi cho đổi?`,
        ),
        t(
          "Document the new purpose and check scope, recipient and authority separately.",
          "Ghi mục đích mới, kiểm riêng phạm vi, bên nhận và quyền cho phép.",
        ),
        t(
          "Identify minimal necessary records and document what should not be transferred.",
          "Xác định chứng từ tối thiểu và ghi phần không được chuyển.",
        ),
        t(
          "Reclassify the pilot permission as unrestricted without asking.",
          "Tự coi quyền của đợt thử là không giới hạn.",
        ),
        t(
          "Assume deleting field names alone grants reuse of the values.",
          "Mặc định xóa tên trường là được dùng lại các giá trị.",
        ),
      ),
    ),
  },
];

export const competitionHardCases = [
  {
    key: "stress-an-exclusive-deal",
    cases: [
      [22, 63, 1_600_000, 27_000, 44_000],
      [29, 85, 1_900_000, 30_000, 50_000],
      [24, 69, 1_700_000, 26_000, 41_000],
      [34, 90, 2_050_000, 31_000, 48_000],
      [25, 72, 1_380_000, 25_000, 42_000],
      [31, 95, 1_670_000, 21_000, 39_000],
    ].map(([low = 0, high = 0, min = 0, a = 0, b = 0]) => {
      const costA = Math.max(min, a * low);
      const costB = b * low;
      return both(
        t(
          `An exclusive partner charges at least ${en.format(min)} VND monthly or ${en.format(a)} per payer if greater. A nonexclusive offer charges ${en.format(b)} VND per payer. Marketing expects ${high} payers, but only ${low} have been observed. Which two points belong in a decision memo?`,
          `Đối tác độc quyền thu ít nhất ${vi.format(min)} đồng/tháng hoặc ${vi.format(a)} đồng mỗi khách trả tiền nếu cao hơn. Đề nghị không độc quyền thu ${vi.format(b)} đồng mỗi khách. Tiếp thị dự kiến ${high} khách nhưng mới quan sát ${low}. Hai điểm nào nên ghi vào ghi chú quyết định?`,
        ),
        t(
          `At the observed count, the exclusive offer costs ${en.format(costA - costB)} VND more.`,
          `Ở số đã quan sát, đề nghị độc quyền tốn thêm ${vi.format(costA - costB)} đồng.`,
        ),
        t(
          "Validate repeatable volume and the value of the routes exclusivity would block.",
          "Kiểm có đạt lặp lại được sản lượng không và giá trị những kênh sẽ mất khi độc quyền.",
        ),
        t(
          `The ${high} forecast proves a committed recurring volume.`,
          `Dự báo ${high} chứng minh đã cam kết sản lượng định kỳ.`,
        ),
        t(
          "Rival access is irrelevant because there is a high-volume case favoring exclusivity.",
          "Kênh cạnh tranh không quan trọng vì có kịch bản lượng cao có lợi cho độc quyền.",
        ),
      );
    }),
  },
  {
    key: "compare-recovery-with-a-common-dependency",
    cases: [
      [85, 18, 76, 67, 30],
      [100, 12, 98, 80, 24],
      [92, 24, 110, 88, 20],
      [120, 25, 136, 100, 33],
      [78, 17, 92, 74, 16],
      [65, 21, 81, 70, 12],
    ].map(([open = 0, arrived = 0, available = 0, checked = 0, cap = 0]) => {
      const pending = open + arrived - checked;
      return both(
        t(
          `After an outage, ${open} items were waiting and ${arrived} more arrived. Two fallback exports share one source. They supply a total of ${available} distinct records but the team verifies only ${checked} unique items by the deadline. The unresolved cap is ${cap}. Which two observations follow?`,
          `Sau gián đoạn có ${open} khoản chờ, thêm ${arrived} khoản mới. Hai bản xuất dự phòng dùng chung một nguồn. Chúng cung cấp ${available} hồ sơ khác nhau nhưng nhóm chỉ xác minh ${checked} khoản không trùng đúng hạn. Trần chưa xử lý là ${cap}. Hai nhận định nào đúng?`,
        ),
        t(
          `The unresolved count is ${pending} and breaches the cap.`,
          `Còn ${pending} khoản, vượt trần.`,
        ),
        t(
          "The exports do not prove independent fallback capacity because they share a source.",
          "Hai bản xuất chưa chứng minh dự phòng độc lập vì dùng chung nguồn.",
        ),
        t(
          `The unresolved count is ${Math.max(0, open + arrived - available)} because downloading equals verified recovery.`,
          `Còn ${Math.max(0, open + arrived - available)} khoản vì tải xuống là đã khôi phục xong.`,
        ),
        t(
          "Two exports automatically remove any common point of failure.",
          "Có hai bản xuất thì đương nhiên không còn điểm lỗi chung.",
        ),
      );
    }),
  },
  {
    key: "apply-independent-exit-gates",
    cases: [
      [20, 4, 4, 3, 80],
      [30, 4, 5, 4, 85],
      [16, 2, 4, 3, 85],
      [50, 7, 8, 6, 85],
      [24, 3, 6, 5, 85],
      [40, 4, 9, 7, 85],
    ].map(([total = 0, failed = 0, critical = 0, passed = 0, limit = 0]) => {
      const usable = total - failed;
      return both(
        t(
          `An exit exercise has ${total} original rows, ${failed} failing reconciliation. ${passed} of ${critical} critical records pass. The overall floor is ${limit}%, and every critical row must pass. Only a synthetic rehearsal is authorized. Which two statements guide the next action?`,
          `Diễn tập rời đối tác có ${total} dòng gốc, ${failed} dòng không khớp. Có ${passed} trong ${critical} hồ sơ quan trọng đạt. Ngưỡng chung là ${limit}%, mọi dòng quan trọng phải đạt. Hiện chỉ được diễn tập với dữ liệu giả. Hai nhận định nào dùng để chọn bước tiếp?`,
        ),
        t(
          `Coverage is ${usable}/${total} and meets the overall floor, but the critical gate fails.`,
          `Độ phủ ${usable}/${total} đạt ngưỡng chung, nhưng điều kiện hồ sơ quan trọng không đạt.`,
        ),
        t(
          "Real transfer still needs separate authority after any technical fix.",
          "Sau khi sửa kỹ thuật, vẫn cần quyền riêng cho việc chuyển thật.",
        ),
        t(
          "Overall coverage passing overrides critical failures.",
          "Đủ độ phủ chung thì bỏ qua lỗi hồ sơ quan trọng.",
        ),
        t(
          "A synthetic rehearsal permits the use of real records after termination.",
          "Diễn tập giả lập cho phép dùng hồ sơ thật sau khi chấm dứt.",
        ),
      );
    }),
  },
];
