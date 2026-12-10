import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import { fintechCourseId, t } from "./model";
import {
  competitionEasyCases,
  competitionHardCases,
  competitionMediumCases,
} from "./competition-review-cases";

// The draft bank is not enabled for timed draws until it meets rotation capacity.
export const competitionReview = analyticsPool(
  `${fintechCourseId}-competition`,
  {
    easy: [
      {
        key: "name-the-pressure",
        cases: [
          one(
            t(
              "In the market for paid inventory reconciliation, some owners switch to a free spreadsheet that they fill themselves. Which force does that evidence illustrate?",
              "Trong thị trường phần mềm đối soát hàng tồn có thu phí, vài chủ cửa hàng chuyển sang bảng tính miễn phí tự điền. Bằng chứng này cho thấy áp lực nào?",
            ),
            t("Substitution", "Giải pháp thay thế"),
            t("Supplier bargaining", "Thương lượng từ nhà cung cấp"),
            t("New seller entry", "Người bán mới gia nhập"),
            t("Direct rivalry", "Cạnh tranh trực tiếp"),
          ),
          one(
            t(
              "A software firm announces an unreleased reconciliation product. No customer can sign up yet. How should a market map classify it today?",
              "Một hãng công bố phần mềm đối soát chưa phát hành. Hiện khách chưa thể đăng ký. Hôm nay nên xếp hãng vào nhóm nào trong bản đồ thị trường?",
            ),
            t("Potential entrant", "Đối thủ có khả năng gia nhập"),
            t("Existing direct rival", "Đối thủ trực tiếp đang bán"),
            t("Buyer coalition", "Liên minh bên mua"),
            t("Data supplier", "Nhà cung cấp dữ liệu"),
          ),
          one(
            t(
              "The only partner providing verified invoice history raises the access price. Which pressure is most directly visible?",
              "Đối tác duy nhất cung cấp lịch sử hóa đơn đã xác minh tăng giá truy cập. Sức ép nào thể hiện trực tiếp nhất?",
            ),
            t("Supplier bargaining", "Sức ép từ nhà cung cấp"),
            t("Buyer bargaining", "Sức ép từ bên mua"),
            t("Loan concentration", "Tập trung dư nợ"),
            t("Substitution by paper", "Thay thế bằng sổ giấy"),
          ),
          one(
            t(
              "A merchant clicks 'allow upload' for one trial. What does that click alone establish about future analysis?",
              "Chủ quầy bấm ‘cho tải lên’ trong một buổi thử. Chỉ riêng thao tác đó cho biết gì về các phân tích sau này?",
            ),
            t(
              "An upload was authorized for that trial; later use still needs its own justification and review.",
              "Đã cho tải lên trong buổi đó; việc dùng sau này vẫn cần căn cứ và rà soát riêng.",
            ),
            t(
              "Every field is necessary for future credit scoring.",
              "Mọi trường đều cần cho chấm điểm tín dụng sau này.",
            ),
            t(
              "Any partner may now receive the file.",
              "Từ nay đối tác nào cũng được nhận tệp.",
            ),
            t(
              "The venture now owns the customer records.",
              "Dự án đã sở hữu hồ sơ của khách.",
            ),
          ),
        ],
      },
      ...competitionEasyCases,
    ],
    medium: [
      {
        key: "controls-for-the-stated-service",
        cases: [
          both(
            t(
              "A pilot's only purpose is to show whether provider payouts match bank entries. Which two actions help limit unnecessary data use?",
              "Đợt thử chỉ nhằm xem tiền nhà cung cấp chuyển có khớp với giao dịch ngân hàng không. Hai việc nào giúp tránh dùng dữ liệu không cần thiết?",
            ),
            t(
              "Tie each imported field to a specific matching or scoping step.",
              "Gắn từng trường nhập với một bước so khớp hoặc lọc phạm vi.",
            ),
            t(
              "Replace person-level contact details with a transaction reference when sufficient.",
              "Dùng mã giao dịch thay thông tin liên hệ cá nhân nếu mã đã đủ.",
            ),
            t(
              "Retain full exports to prepare for any future product.",
              "Giữ trọn tệp để chuẩn bị cho mọi sản phẩm sau này.",
            ),
            t(
              "Ask customer support to import private messages too.",
              "Yêu cầu hỗ trợ nhập luôn tin nhắn riêng.",
            ),
          ),
          both(
            t(
              "An outage drill has 60 opening items, 12 arrivals and 44 verified completions. It downloaded 55 records. Which two statements can go into the incident report?",
              "Bài thử gián đoạn có 60 khoản tồn đầu, 12 khoản mới và 44 khoản đã xác minh. Đã tải 55 hồ sơ. Hai nhận định nào có thể ghi vào báo cáo sự cố?",
            ),
            t("The remaining queue is 28 items.", "Còn tồn 28 khoản."),
            t(
              "Some downloaded records did not count as completed.",
              "Có hồ sơ đã tải nhưng chưa được tính là hoàn tất.",
            ),
            t("Only 17 items remain.", "Chỉ còn 17 khoản."),
            t(
              "The service had no arrivals during recovery.",
              "Không phát sinh khoản mới khi khôi phục.",
            ),
          ),
          both(
            t(
              "A demonstration includes a third-party dashboard library and merchant-level pilot data. Which two actions address the relevant permissions before external sharing?",
              "Bản trình diễn có thư viện bảng điều khiển của bên khác và dữ liệu theo từng chủ quầy. Hai việc nào giúp kiểm tra quyền trước khi gửi ra ngoài?",
            ),
            t(
              "Check whether the library license allows external distribution.",
              "Kiểm giấy phép thư viện có cho phát hành ra ngoài không.",
            ),
            t(
              "Use synthetic merchant rows or check the purpose, recipient and authorization for the actual data.",
              "Dùng dòng giả lập, hoặc rà mục đích, bên nhận và quyền cho phép đối với dữ liệu thật.",
            ),
            t(
              "Treat password protection as permission to send the file.",
              "Coi việc đặt mật khẩu là được phép gửi tệp.",
            ),
            t(
              "Assume paying for a pilot transfers ownership of all components.",
              "Mặc định trả tiền thử là sở hữu mọi thành phần.",
            ),
          ),
        ],
      },
      ...competitionMediumCases,
    ],
    hard: [
      {
        key: "decide-using-evidence",
        cases: [
          both(
            t(
              "Two vendor fallbacks use distinct dashboards but both rely on the same batch exporter. An outage killed that exporter. Which two checks most improve a decision about continuity?",
              "Hai phương án dự phòng có màn hình khác nhau nhưng đều dựa vào cùng bộ xuất dữ liệu theo lô. Sự cố làm bộ xuất ngừng chạy. Hai phép kiểm nào hữu ích nhất khi quyết định khả năng duy trì?",
            ),
            t(
              "Trace which fallbacks can obtain records without that exporter.",
              "Xác định phương án nào lấy được hồ sơ mà không cần bộ xuất đó.",
            ),
            t(
              "Rehearse verification to the agreed deadline under the shared-source outage.",
              "Diễn tập xác minh kịp hạn khi mất nguồn chung.",
            ),
            t(
              "Count both fallback brands as independent because their interfaces differ.",
              "Tính hai thương hiệu dự phòng là độc lập vì giao diện khác nhau.",
            ),
            t(
              "Compare service credits without testing whether any records arrive.",
              "So khoản bồi hoàn mà không kiểm hồ sơ có về được không.",
            ),
          ),
          both(
            t(
              "A large chain demands a 20% discount while a free workbook lets small shops perform the same task. Which two observations would distinguish strong buyer power in the chain from strong substitution among small shops?",
              "Một chuỗi lớn yêu cầu giảm 20%, còn bảng tính miễn phí cho quầy nhỏ làm cùng việc. Hai quan sát nào giúp tách sức ép của chuỗi khỏi nguy cơ thay thế trong nhóm quầy nhỏ?",
            ),
            t(
              "The chain can negotiate as a group and threatens to move its entire order.",
              "Chuỗi thương lượng cho cả nhóm và có thể chuyển toàn bộ đơn hàng.",
            ),
            t(
              "Independent shops complete the task accurately with the workbook and stop renewing.",
              "Quầy độc lập làm đúng bằng bảng tính rồi không gia hạn.",
            ),
            t(
              "All competitors use similar brand colors.",
              "Mọi đối thủ dùng màu thương hiệu tương tự.",
            ),
            t(
              "A dashboard redesign was announced without customer data.",
              "Có thông báo làm lại bảng điều khiển nhưng chưa có dữ liệu khách.",
            ),
          ),
        ],
      },
      ...competitionHardCases,
    ],
    match: [
      [
        t(
          "Merchants coordinate subscription terms",
          "Nhiều chủ quầy cùng thương lượng điều khoản",
        ),
        t(
          "Buyers gaining bargaining power",
          "Bên mua tăng sức ép thương lượng",
        ),
      ],
      [
        t(
          "A partner stops providing a key export",
          "Đối tác ngừng cung cấp tệp xuất thiết yếu",
        ),
        t(
          "Service dependency becomes unavailable",
          "Mất một đầu vào mà dịch vụ phụ thuộc",
        ),
      ],
      [
        t(
          "A contractor allows internal use but not publication",
          "Nhà thầu cho dùng nội bộ nhưng không cho công bố",
        ),
        t(
          "Access without redistribution permission",
          "Có quyền dùng, chưa có quyền phát hành lại",
        ),
      ],
      [
        t(
          "A free workbook performs daily matching instead",
          "Bảng tính miễn phí làm thay phần đối soát hằng ngày",
        ),
        t(
          "A substitute solves the same job another way",
          "Giải pháp khác thực hiện cùng công việc",
        ),
      ],
      [
        t(
          "A monthly fee remains due even if few shops pay",
          "Vẫn phải trả phí tháng dù ít quầy trả tiền",
        ),
        t("A minimum contractual cost", "Chi phí tối thiểu theo thỏa thuận"),
      ],
      [
        t(
          "The receiving system matches stable IDs and balances",
          "Hệ thống nhận ghép đúng mã ổn định và số dư",
        ),
        t(
          "Evidence of technical portability",
          "Bằng chứng kỹ thuật có thể chuyển hồ sơ",
        ),
      ],
    ],
    diagnose: [
      [
        t(
          "The pilot sends optional contact fields to every vendor",
          "Đợt thử gửi cả trường liên hệ không bắt buộc cho mọi nhà cung cấp",
        ),
        t(
          "Reduce the export to fields required for the stated purpose",
          "Chỉ giữ các trường phục vụ mục đích đã nêu",
        ),
      ],
      [
        t(
          "Two vendors share a single source service",
          "Hai nhà cung cấp dùng chung một dịch vụ nguồn",
        ),
        t(
          "Test a common-source outage instead of assuming independent fallbacks",
          "Thử mất nguồn chung thay vì mặc định dự phòng độc lập",
        ),
      ],
      [
        t(
          "A demonstration uses a library with unknown publication rights",
          "Bản trình diễn dùng thư viện chưa rõ quyền công bố",
        ),
        t(
          "Verify the grant or replace that component before sharing",
          "Xác minh quyền hoặc thay thành phần trước khi gửi",
        ),
      ],
      [
        t(
          "A threshold has already been breached but recovery continues",
          "Đã vượt ngưỡng nhưng quá trình khôi phục vẫn diễn ra",
        ),
        t(
          "Escalate using the agreed rule and record the unresolved queue",
          "Báo sự cố theo quy tắc và ghi rõ số việc vẫn tồn",
        ),
      ],
      [
        t(
          "An offer prices registrations while the venture measures paying customers",
          "Đề nghị tính phí theo đăng ký nhưng dự án đo khách trả tiền",
        ),
        t(
          "Compare actual fees per verified payer at the same volume and period",
          "So phí thực trên mỗi khách trả tiền đã xác minh, cùng sản lượng và kỳ",
        ),
      ],
      [
        t(
          "A rehearsal passes only because failed records were dropped",
          "Diễn tập chỉ đạt vì đã bỏ các dòng trượt",
        ),
        t(
          "Restore the full original denominator and repeat the check",
          "Dùng lại đầy đủ mẫu số gốc rồi kiểm lại",
        ),
      ],
    ],
  },
);
