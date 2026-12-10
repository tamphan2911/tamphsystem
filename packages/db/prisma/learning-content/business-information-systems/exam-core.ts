import { words, type Wording } from "../econometrics/exam-design";
import { one, type Choice } from "../large-scale-data-analytics/review-builder";

export type ExamEvidence = {
  decisions: readonly Choice[];
  meanings: readonly (readonly [Wording, Wording])[];
  fixes: readonly (readonly [Wording, Wording])[];
};

export function decision(
  prompt: Wording,
  correct: Wording,
  a: Wording,
  b: Wording,
  c: Wording,
) {
  return one(words(prompt), words(correct), words(a), words(b), words(c));
}

export const coreExam = {
  organization: {
    decisions: [
      decision(
        "Permits must be issued within two days of receiving a complete application. Which metric reflects this objective?|Giấy phép phải được cấp trong hai ngày kể từ lúc nhận đủ hồ sơ. Chỉ tiêu nào phản ánh mục tiêu này?",
        "Share of complete applications due by cutoff that were issued within two days|Tỷ lệ hồ sơ đầy đủ đã đến hạn và được cấp trong hai ngày",
        "Share of issued permits printed on one page|Tỷ lệ giấy phép đã cấp được in trên một trang",
        "Scans per clerk per hour|Số lượt quét trên mỗi nhân viên mỗi giờ",
        "Average time only among permits issued on the same day|Thời gian bình quân chỉ của giấy phép được cấp trong ngày",
      ),
      decision(
        "A university wants to trace a room repair until the room can be used again. Which event ends the process?|Trường muốn theo dõi sửa phòng đến lúc phòng dùng lại được. Sự kiện nào kết thúc quy trình?",
        "Facilities verifies reopening|Bộ phận cơ sở vật chất xác nhận đã mở lại phòng",
        "A technician is assigned|Kỹ thuật viên được phân công",
        "A repair request is entered|Yêu cầu sửa được nhập",
        "A supplier sends a quote|Nhà cung cấp gửi báo giá",
      ),
      decision(
        "A gas meter installation produces one work order and four field messages. How many installations do the messages establish?|Một lần lắp đồng hồ khí có một phiếu việc và bốn thông báo hiện trường. Chỉ từ số thông báo biết đã lắp bao nhiêu lần?",
        "None until the completed state is verified against the work order|Chưa xác định được nếu chưa xác minh trạng thái hoàn tất theo phiếu việc",
        "Four, one per message|Bốn, mỗi thông báo là một lần",
        "Five, counting the work order as well|Năm, tính cả phiếu việc",
        "Two, because there are different types of records|Hai, vì có hai loại bản ghi",
      ),
      decision(
        "A cross-team enrollment process moves applications quickly at intake but waits at identity checks. Which intervention tests the full bottleneck?|Quy trình đăng ký nhận đơn nhanh nhưng chờ lâu ở xác minh danh tính. Cách nào kiểm tra điểm nghẽn toàn quy trình?",
        "Measure the queue and cycle time from intake through verification|Đo hàng chờ và thời gian từ tiếp nhận đến xác minh",
        "Count how many desks intake has|Đếm số bàn tiếp nhận",
        "Use the average checking time only for files completed today|Chỉ lấy thời gian xác minh của hồ sơ hoàn tất hôm nay",
        "Combine the intake count with last year's budget|Ghép số đơn tiếp nhận với ngân sách năm trước",
      ),
      decision(
        "A library says it exists to preserve access to archives. What is an operational objective rather than its mission?|Thư viện tồn tại để bảo đảm tiếp cận tài liệu lưu trữ. Đâu là mục tiêu vận hành chứ không phải sứ mệnh?",
        "Provide 95% of requested files within three business days this semester|Cung cấp 95% tài liệu được yêu cầu trong ba ngày làm việc vào học kỳ này",
        "Preserve public access for the long term|Duy trì quyền tiếp cận của công chúng lâu dài",
        "Define who owns the library building|Xác định ai sở hữu tòa nhà thư viện",
        "Maintain the idea that archives matter|Giữ quan điểm rằng lưu trữ có vai trò quan trọng",
      ),
      decision(
        "At dispatch, delivery references are recorded but the picking team's order line is lost. What is the main risk?|Khi giao, vẫn ghi mã chuyến nhưng mất số dòng đơn của khâu soạn. Rủi ro chính là gì?",
        "The recipient cannot trace which commitment the quantity fulfilled|Bên nhận không truy được số lượng đã đáp ứng cam kết nào",
        "All pickups become invalid by definition|Mọi lần lấy hàng tự động không hợp lệ",
        "The accounting period always reopens|Kỳ kế toán luôn tự mở lại",
        "The courier's work is counted twice by definition|Công việc của bên vận chuyển mặc nhiên bị tính hai lần",
      ),
      decision(
        "A weekly report drops when one branch stops sending data. What is defensible before claiming service demand fell?|Báo cáo tuần giảm khi một chi nhánh ngừng gửi dữ liệu. Nên làm gì trước khi kết luận nhu cầu giảm?",
        "Confirm site coverage at both cutoffs and compare like cohorts|Xác minh phạm vi chi nhánh ở hai mốc chốt rồi so nhóm tương đương",
        "Treat every absent file as zero demand|Coi mọi tệp thiếu là không có nhu cầu",
        "Retitle the report from weekly to monthly|Đổi tiêu đề báo cáo tuần thành tháng",
        "Compare a new mean with last year's peak|So trung bình mới với đỉnh năm trước",
      ),
      decision(
        "Two teams run a claims process; no one owns the cross-team due date. Which missing role should be defined?|Hai phòng xử lý bồi hoàn nhưng không ai chịu trách nhiệm về hạn từ đầu đến cuối. Cần xác định vai trò nào?",
        "An end-to-end process owner while retaining each local approval role|Người theo dõi toàn quy trình, vẫn giữ vai trò duyệt tại từng khâu",
        "A second author for the intake manual only|Thêm người viết sổ tay tiếp nhận",
        "An external bank to approve all internal steps|Ngân hàng bên ngoài duyệt mọi bước nội bộ",
        "A courier to set the accounting period|Bên vận chuyển đặt kỳ kế toán",
      ),
      decision(
        "A repair dashboard lists the mean completion time but omits jobs still open at the cut. Which addition addresses that gap?|Bảng sửa chữa cho thời gian hoàn thành bình quân nhưng không có phiếu còn mở lúc chốt. Nên bổ sung gì?",
        "Count or share of overdue open jobs with a defined cutoff|Số hoặc tỷ lệ phiếu đang mở quá hạn tại mốc chốt rõ ràng",
        "Mean number of characters on each closed work order|Số ký tự bình quân trên mỗi phiếu đã đóng",
        "The name of the reporting spreadsheet|Tên tệp bảng tính báo cáo",
        "A second mean using the same closed jobs|Một trung bình khác vẫn tính đúng nhóm đã đóng",
      ),
      decision(
        "A nonprofit and a retailer both lower cost per case. Which statement follows?|Tổ chức phi lợi nhuận và nhà bán lẻ cùng giảm chi phí mỗi hồ sơ. Nhận định nào có căn cứ?",
        "Check each organization's objectives and quality or coverage before calling both successes|Đối chiếu mục tiêu và chất lượng hay độ phủ của từng tổ chức trước khi gọi cả hai là thành công",
        "The two missions therefore become identical|Vì thế hai sứ mệnh trở nên giống nhau",
        "Lower cost proves that vulnerable clients had better access|Chi phí thấp hơn chứng minh nhóm dễ tổn thương tiếp cận tốt hơn",
        "Both should stop measuring service outcomes|Cả hai nên ngừng đo kết quả phục vụ",
      ),
    ],
    meanings: [
      [
        "A fixed deadline measured from a validated request|Hạn cố định tính từ lúc yêu cầu đã hợp lệ",
        "Operational service standard|Chuẩn phục vụ tác nghiệp",
      ],
      [
        "A routing system puts an accepted file into the review team's queue.|Hệ thống chuyển hồ sơ đã chấp nhận vào hàng chờ của phòng thẩm định.",
        "Handoff between roles|Bàn giao giữa các vai trò",
      ],
      [
        "A distinct authorized resupply instruction|Chỉ thị bổ sung hàng riêng đã được duyệt",
        "Transaction record|Bản ghi giao dịch",
      ],
      [
        "A regional summary used to decide where staff are needed|Báo cáo theo vùng dùng để quyết định nơi cần thêm người",
        "Management information|Thông tin quản lý",
      ],
      [
        "Licensed inspection staff report to the inspection department.|Nhân viên có chứng chỉ kiểm tra trực thuộc phòng kiểm tra.",
        "Functional structure|Cơ cấu theo chức năng",
      ],
      [
        "The team exists to keep essential facilities usable.|Đội tồn tại để duy trì cơ sở thiết yếu có thể sử dụng.",
        "Mission|Sứ mệnh",
      ],
    ],
    fixes: [
      [
        "Wait time begins at invoice receipt even though the service starts at request acceptance.|Thời gian chờ tính từ lúc nhận hóa đơn dù dịch vụ bắt đầu lúc nhận yêu cầu.",
        "Align the start event with the stated process boundary.|Đặt mốc đầu đúng ranh giới quy trình cần đo.",
      ],
      [
        "The department reports faster preparation but the customer collects later.|Phòng báo soạn nhanh hơn nhưng khách nhận muộn hơn.",
        "Measure elapsed time through downstream handoffs.|Đo thời gian từ đầu đến cuối qua các khâu bàn giao.",
      ],
      [
        "The weekly extraction excludes two regions with no transmission.|Tệp trích tuần bỏ hai vùng chưa gửi dữ liệu.",
        "Check source coverage before comparing trends.|Kiểm tra phạm vi nguồn trước khi so xu hướng.",
      ],
      [
        "Several log records cite one completed application.|Nhiều dòng nhật ký tham chiếu một hồ sơ đã hoàn tất.",
        "Count distinct completed application IDs.|Đếm mã hồ sơ hoàn tất không trùng.",
      ],
      [
        "The quality reviewer cannot identify which intake record was sent.|Phòng kiểm tra không biết hồ sơ tiếp nhận nào được chuyển.",
        "Preserve upstream identifiers in the handoff.|Giữ mã hồ sơ gốc trong bước bàn giao.",
      ],
      [
        "No one can explain why open work was excluded from the rate.|Không ai giải thích vì sao việc đang mở không có trong mẫu số.",
        "State eligibility and include due incomplete work when required.|Nêu tiêu chí tính và đưa việc đến hạn chưa xong vào khi quy định yêu cầu.",
      ],
    ],
  },
  enterprise: {
    decisions: [
      decision(
        "A shared menu opens two applications whose return IDs never reconcile. What does the menu prove?|Một thanh menu mở hai phần mềm nhưng mã hàng trả không đối chiếu được. Menu chứng minh gì?",
        "Common navigation, not integrated transaction records|Có điều hướng chung, chưa chứng minh hồ sơ giao dịch tích hợp",
        "Verified inventory integration|Tồn kho đã tích hợp và được xác minh",
        "A correctly posted return liability|Khoản nợ do trả hàng đã ghi đúng",
        "A successful accounting migration|Chuyển đổi kế toán thành công",
      ),
      decision(
        "Plant P40 is shared by several departments. What record type is P40?|Cơ sở P40 được nhiều phòng dùng. P40 thuộc loại dữ liệu nào?",
        "Organizational data|Dữ liệu tổ chức",
        "One posted receipt|Một phiếu nhận đã ghi",
        "One vendor invoice|Một hóa đơn nhà cung cấp",
        "A customer's payment|Một khoản thanh toán của khách",
      ),
      decision(
        "A material's description is translated into Vietnamese with no specification change. What normally stays stable?|Dịch tên vật tư sang tiếng Việt, không đổi quy cách. Thông tin nào thường giữ nguyên?",
        "The material identifier used by existing documents|Mã vật tư mà chứng từ hiện có tham chiếu",
        "The displayed English description|Tên tiếng Anh đang hiển thị",
        "The day the user makes the edit|Ngày người dùng sửa",
        "The number of language versions|Số phiên bản ngôn ngữ",
      ),
      decision(
        "Three rows of one invoice list the same SKU at different prices. What identifies one specific row?|Ba dòng cùng hóa đơn ghi một mã hàng nhưng khác giá. Cần gì để nhận diện một dòng riêng?",
        "Invoice ID and line ID together|Mã hóa đơn cùng mã dòng",
        "SKU alone|Chỉ mã hàng",
        "Company logo|Logo công ty",
        "The first digit of the invoice amount|Chữ số đầu của số tiền hóa đơn",
      ),
      decision(
        "Old and new software both use local supplier ID 002. Their legal identifiers differ. What should happen?|Phần mềm cũ và mới cùng có mã nhà cung cấp nội bộ 002 nhưng mã pháp lý khác. Nên làm gì?",
        "Keep the identities separate until a verified source mapping says otherwise|Giữ hai danh tính riêng nếu chưa có đối chiếu nguồn xác thực cho thấy là một",
        "Merge them because the local ID matches|Gộp vì mã nội bộ giống nhau",
        "Use only the latest address as the identity|Dùng riêng địa chỉ mới nhất làm định danh",
        "Remove posted invoices to avoid the collision|Xóa hóa đơn đã ghi để hết đụng mã",
      ),
      decision(
        "A record is saved in the source but not available to billing. Which acceptance check is missing?|Nguồn báo đã lưu hồ sơ nhưng bên lập hóa đơn không thấy. Còn thiếu phép kiểm nào?",
        "Downstream visibility of the same authorized record and state|Bước sau có thấy đúng hồ sơ và trạng thái hợp lệ hay không",
        "Number of users who can change browser themes|Số người có thể đổi giao diện trình duyệt",
        "Whether source and destination use the same font|Nguồn và đích có cùng phông chữ không",
        "Size of the page's company logo|Kích thước logo trên trang",
      ),
      decision(
        "A team wants an account that can enter, authorize and pay all vendor invoices. How should access be set?|Một nhóm muốn một tài khoản được nhập, duyệt và trả mọi hóa đơn. Nên đặt quyền thế nào?",
        "Grant duties separately and document approved substitution and review|Tách các nhiệm vụ, ghi quy tắc thay thế được duyệt và người rà soát",
        "Allow any shared account to handle all stages|Cho mọi tài khoản dùng chung xử lý mọi bước",
        "Grant payment access to anyone who can print|Ai in được cũng cấp quyền chi tiền",
        "Use a common password so actions move faster|Dùng chung mật khẩu để làm nhanh hơn",
      ),
      decision(
        "A new customer billing address takes effect next month. Which evidence should remain traceable?|Địa chỉ hóa đơn mới của khách có hiệu lực tháng sau. Bằng chứng nào vẫn phải truy được?",
        "The address applicable to last month's posted invoice|Địa chỉ áp dụng cho hóa đơn đã ghi tháng trước",
        "The random order of columns in a report|Thứ tự cột ngẫu nhiên của báo cáo",
        "Only the address loaded most recently|Chỉ địa chỉ tải lên gần nhất",
        "Only the name of the clerk's workstation|Chỉ tên máy của nhân viên",
      ),
      decision(
        "An ERP migration report shows the right count but different amounts. What does it demonstrate?|Báo cáo chuyển ERP có số dòng đúng nhưng số tiền khác. Kết luận nào có căn cứ?",
        "Counts alone do not verify the financial transfer|Chỉ đếm bản ghi chưa xác minh được việc chuyển số tiền",
        "Correct amounts because counts match|Số tiền đúng vì số dòng khớp",
        "Authorization by the finance manager|Đã có phê duyệt của quản lý tài chính",
        "Elimination of all duplicate keys|Đã loại mọi khóa trùng",
      ),
      decision(
        "A small store already reconciles monthly accounts and has no unresolved operational handoffs. What should it check before buying ERP?|Cửa hàng nhỏ đã đối chiếu sổ hàng tháng, không có vướng mắc bàn giao. Trước khi mua ERP nên xem gì?",
        "An unmet process need and expected benefits against cost and risk|Nhu cầu quy trình chưa đáp ứng và lợi ích so với chi phí, rủi ro",
        "Whether a bigger screen is included|Có kèm màn hình lớn hơn không",
        "Whether every firm is obligated to use the same software|Mọi doanh nghiệp có buộc dùng cùng phần mềm không",
        "Whether historical records can all be discarded|Có thể bỏ hết hồ sơ lịch sử không",
      ),
    ],
    meanings: [
      [
        "The company code under which a transaction is posted|Mã công ty nơi ghi giao dịch",
        "Organizational data|Dữ liệu tổ chức",
      ],
      [
        "The reusable approved identity of a product|Danh tính đã duyệt dùng lại của một sản phẩm",
        "Master data|Dữ liệu chủ",
      ],
      [
        "A particular shipment posted against an order line|Một chuyến giao đã ghi theo dòng đơn",
        "Transaction data|Dữ liệu giao dịch",
      ],
      [
        "A user is authorized to release a draft delivery.|Một người dùng có quyền phát hành chuyến giao nháp.",
        "Permission|Quyền thao tác",
      ],
      [
        "Verified mapping from a historical supplier key to an ERP key|Bảng đối chiếu đã xác minh từ mã nhà cung cấp cũ sang mã ERP",
        "Cross-reference|Đối chiếu mã",
      ],
      [
        "The buyer's tax address retained at the original posting date|Địa chỉ thuế của khách được giữ theo ngày ghi sổ gốc",
        "Historical evidence|Bằng chứng lịch sử",
      ],
    ],
    fixes: [
      [
        "One old supplier number resolves to different firms in separate regions.|Một mã nhà cung cấp cũ trỏ đến hai doanh nghiệp ở hai vùng.",
        "Scope the legacy key by its source and verify identity before mapping.|Giới hạn mã cũ theo nguồn rồi xác minh danh tính trước khi đối chiếu.",
      ],
      [
        "Both the warehouse and payment approval use one user login.|Kho và người duyệt thanh toán dùng chung một tài khoản.",
        "Assign distinct permissions and trace each action to its actor.|Tách quyền và truy từng thao tác về đúng người thực hiện.",
      ],
      [
        "The new system changes old contract terms when master data updates.|Hệ thống mới làm điều khoản cũ đổi khi sửa dữ liệu chủ.",
        "Verify an effective-dated or retained document version.|Xác minh phiên bản có ngày hiệu lực hoặc bản chứng từ đã lưu.",
      ],
      [
        "All receipts arrived in a downstream screen but the accepted unit was changed.|Bước sau thấy mọi phiếu nhận nhưng đơn vị đã chấp nhận bị đổi.",
        "Reconcile converted quantities and the recorded unit for each line.|Đối chiếu lượng quy đổi và đơn vị đã lưu trên từng dòng.",
      ],
      [
        "A supplier balance is wrong even though every sheet has the expected row count.|Số dư nhà cung cấp sai dù các bảng có đúng số dòng.",
        "Compare source and target values by document key and currency.|So giá trị nguồn và đích theo mã chứng từ, đồng tiền.",
      ],
      [
        "The purchase reference exists but no specific line is identified.|Có mã đơn mua nhưng chưa xác định dòng cụ thể.",
        "Use document and line IDs before linking the event.|Dùng mã chứng từ và mã dòng trước khi nối sự kiện.",
      ],
    ],
  },
} satisfies Record<string, ExamEvidence>;
