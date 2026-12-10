import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import { canvasHardCases, canvasMediumCases } from "./canvas-review-decisions";
import { fintechCourseId, t } from "./model";

export const canvasReview = analyticsPool(fintechCourseId + "-canvas", {
  easy: [
    {
      key: "recognize-the-canvas-box",
      cases: [
        one(
          t(
            "An exporter bills a wholesaler each time a batch is cleared. Which box should name who pays and when the charge arises?",
            "Đơn vị xuất hàng tính phí nhà bán buôn mỗi khi một lô được xác nhận. Ô nào cần ghi ai trả tiền và khi nào phát sinh phí?",
          ),
          t("Revenue streams", "Dòng doanh thu"),
          t("Customer problems", "Vấn đề của khách"),
          t("Channels", "Kênh tiếp cận"),
          t("Unfair advantage", "Lợi thế khó sao chép"),
        ),
        one(
          t(
            "A finance manager says the monthly review takes 40 minutes because two files use different references. What belongs in the problem box?",
            "Quản lý tài chính nói mỗi lần rà cuối tháng mất 40 phút vì hai tệp dùng mã khác nhau. Nên ghi gì ở ô vấn đề?",
          ),
          t(
            "The current month-end review requires time-consuming reference matching.",
            "Rà cuối tháng mất thời gian ghép các mã khác nhau.",
          ),
          t(
            "The app should include an export button.",
            "Ứng dụng cần có nút xuất tệp.",
          ),
          t(
            "The team will advertise to accountants.",
            "Nhóm sẽ quảng cáo đến kế toán.",
          ),
          t(
            "The proposed subscription fee is already collected.",
            "Đã thu được phí thuê bao dự kiến.",
          ),
        ),
        one(
          t(
            "A webinar invites staff to try a reporting tool; the parent company signs any purchase. What does the webinar represent?",
            "Hội thảo trực tuyến mời nhân viên thử công cụ báo cáo; công ty mẹ ký hợp đồng nếu mua. Hội thảo đóng vai trò gì?",
          ),
          t(
            "A channel for reaching prospective users",
            "Kênh tiếp cận người dùng tiềm năng",
          ),
          t(
            "The organization authorized to sign orders",
            "Tổ chức có quyền ký đơn mua",
          ),
          t("A confirmed revenue stream", "Dòng doanh thu đã được xác nhận"),
          t(
            "An operating metric for successful report production",
            "Chỉ số vận hành đo báo cáo lập thành công",
          ),
        ),
        one(
          t(
            "A merchant says she would pay, but she has not accepted an invoice or sent money. Which label fits the evidence?",
            "Chủ quầy nói sẽ trả tiền nhưng chưa chấp nhận hóa đơn hay chuyển tiền. Nên ghi bằng chứng này thế nào?",
          ),
          t(
            "Stated willingness, not a first payment",
            "Nói sẵn sàng trả, chưa phải lần trả tiền đầu",
          ),
          t("A paid conversion", "Đã chuyển thành khách trả phí"),
          t("A documented renewal", "Đã có bằng chứng gia hạn"),
          t(
            "A contractual charge collected in cash",
            "Đã thực thu khoản phí theo hợp đồng",
          ),
        ),
        one(
          t(
            "Your new product claims to cut hand-off errors. Which observation measures that outcome most directly?",
            "Sản phẩm mới được cho là giảm lỗi khi bàn giao. Quan sát nào đo trực tiếp nhất kết quả này?",
          ),
          t(
            "Cases another clerk resolves correctly using the hand-off record",
            "Các hồ sơ nhân viên tiếp nhận xử lý đúng nhờ ghi chép bàn giao",
          ),
          t("Downloads of the marketing brochure", "Số lượt tải tờ giới thiệu"),
          t(
            "Reminders the new app sends per hour",
            "Số thông báo ứng dụng gửi mỗi giờ",
          ),
          t("Number of data fields added", "Số trường dữ liệu được thêm"),
        ),
        one(
          t(
            "A competitor can license the same template package tomorrow. What does that imply about the package alone?",
            "Ngày mai đối thủ cũng có thể mua quyền dùng bộ mẫu đó. Điều này cho biết gì về riêng bộ mẫu?",
          ),
          t(
            "It can help deliver the product without being a hard-to-copy advantage.",
            "Bộ mẫu có thể giúp cung cấp sản phẩm nhưng không phải lợi thế khó sao chép.",
          ),
          t(
            "It is necessarily the best customer acquisition route.",
            "Chắc chắn đó là kênh tìm khách tốt nhất.",
          ),
          t(
            "Its costs must be exactly zero.",
            "Chi phí của bộ mẫu chắc chắn bằng 0.",
          ),
          t(
            "It proves the product has no customer value.",
            "Điều này chứng minh sản phẩm không có giá trị với khách.",
          ),
        ),
      ],
    },
    {
      key: "read-an-evidence-log",
      cases: [
        one(
          t(
            "An invited store never opens the prototype. The team measures independent completion among starters. How should this store enter the measure?",
            "Một cửa hàng được mời nhưng không mở nguyên mẫu. Nhóm đo tỷ lệ tự xong trong số đã bắt đầu. Xử lý cửa hàng này thế nào?",
          ),
          t(
            "Record it as invited but not started, outside this completion denominator.",
            "Ghi đã mời nhưng chưa bắt đầu, không đưa vào mẫu số hoàn thành này.",
          ),
          t(
            "Record it as an independent completion.",
            "Ghi là đã tự hoàn thành.",
          ),
          t(
            "Remove it from the invitation record too.",
            "Xóa cả khỏi danh sách mời.",
          ),
          t(
            "Count its missing time as the fastest completion.",
            "Tính thời gian bị thiếu là lượt xong nhanh nhất.",
          ),
        ),
        one(
          t(
            "An application must export a usable record within ten minutes, but its provider can only supply timestamps the next day. Which type of assumption is currently unsupported?",
            "Ứng dụng phải xuất hồ sơ dùng được trong mười phút, nhưng nhà cung cấp chỉ cấp giờ giao dịch vào hôm sau. Giả định thuộc nhóm nào hiện chưa có căn cứ?",
          ),
          t(
            "Feasibility of same-session delivery",
            "Khả năng cung cấp ngay trong buổi",
          ),
          t(
            "Whether owners understand the price label",
            "Chủ quầy có hiểu nhãn giá không",
          ),
          t(
            "Whether clients will renew next year",
            "Khách có gia hạn năm sau không",
          ),
          t(
            "Whether buyers would value a faster export",
            "Người mua có thấy tệp ra nhanh hơn hữu ích không",
          ),
        ),
        one(
          t(
            "A demonstrator says every trial used invented data. What claim can this trial not establish on its own?",
            "Người trình diễn nói mọi lượt thử đều dùng dữ liệu tự tạo. Riêng buổi thử này không xác nhận được điều gì?",
          ),
          t(
            "The venture may use real merchant files for the proposed purpose.",
            "Dự án được phép dùng tệp thật của chủ quầy cho mục đích đề xuất.",
          ),
          t(
            "A user successfully opened a synthetic file during the session.",
            "Người dùng đã mở được tệp giả lập trong buổi thử.",
          ),
          t(
            "The demo was timed with a stopwatch.",
            "Buổi trình diễn được bấm giờ.",
          ),
          t(
            "The prototype shows an export screen.",
            "Nguyên mẫu có màn hình xuất tệp.",
          ),
        ),
        one(
          t(
            "A team logs 'paid after the first trial' and wants to measure renewals. Which event must it observe next?",
            "Nhóm ghi ‘đã trả tiền sau lần thử đầu’ và muốn đo gia hạn. Tiếp theo cần quan sát sự kiện nào?",
          ),
          t(
            "An eligible customer from the original group pays for the next service term.",
            "Khách đủ điều kiện thuộc nhóm ban đầu trả tiền cho kỳ dịch vụ tiếp theo.",
          ),
          t(
            "A different customer clicks the pricing tab.",
            "Một khách khác bấm thẻ xem giá.",
          ),
          t(
            "The same customer opens the first trial link again.",
            "Khách đó mở lại liên kết thử lần đầu.",
          ),
          t(
            "Support marks a ticket as closed.",
            "Bộ phận hỗ trợ đánh dấu đã đóng yêu cầu.",
          ),
        ),
        one(
          t(
            "A fallback version has fewer features but lets a clerk finish with the same accuracy. Which statement describes the changed mechanism?",
            "Bản dự phòng ít tính năng hơn nhưng nhân viên làm xong với độ chính xác tương đương. Câu nào mô tả cách thực hiện đã đổi?",
          ),
          t(
            "Replace automatic labels with a searchable checklist.",
            "Thay nhãn tự động bằng bảng kiểm có thể tìm kiếm.",
          ),
          t(
            "Clerks at independent wholesalers are the target.",
            "Khách mục tiêu là nhân viên ở nhà bán buôn độc lập.",
          ),
          t(
            "Owners will pay per branch per month.",
            "Chủ cửa hàng trả tiền mỗi tháng theo chi nhánh.",
          ),
          t(
            "The target is to clear the same errors as before.",
            "Mục tiêu là xử lý đúng các lỗi như trước.",
          ),
        ),
        one(
          t(
            "A tester has a screenshot without the scope or date. What would make it useful in the evidence log?",
            "Người thử có ảnh chụp màn hình nhưng thiếu phạm vi và ngày. Bổ sung gì để đưa ảnh vào sổ bằng chứng?",
          ),
          t(
            "Record which scenario it came from, when it was observed and what rule it helps verify.",
            "Ghi ảnh từ tình huống nào, quan sát ngày nào và giúp kiểm tiêu chí gì.",
          ),
          t(
            "Use the screenshot as proof of all customer segments.",
            "Dùng ảnh để chứng minh kết quả cho mọi nhóm khách.",
          ),
          t(
            "Remove the test rule to keep the record shorter.",
            "Bỏ quy tắc thử để mục ghi ngắn hơn.",
          ),
          t(
            "Assign it the date of the latest product release.",
            "Gán ngày phát hành sản phẩm gần nhất cho ảnh.",
          ),
        ),
        one(
          t(
            "A dashboard shows more visitors without showing what any of them did afterward. Which metric would directly capture verified activation?",
            "Bảng điều khiển cho thấy nhiều khách ghé hơn nhưng không ghi họ làm gì sau đó. Chỉ số nào đo trực tiếp lần dùng có kết quả đã xác minh?",
          ),
          t(
            "Share of eligible starters who complete the defined first useful task.",
            "Tỷ lệ người đủ điều kiện đã bắt đầu và hoàn tất công việc hữu ích đầu tiên theo định nghĩa.",
          ),
          t(
            "Raw visits, including repeat refreshes.",
            "Tổng lượt ghé, gồm cả lượt tải lại trang.",
          ),
          t(
            "Unopened invitation emails sent by the team.",
            "Số thư mời đã gửi nhưng chưa mở.",
          ),
          t(
            "Number of changes in the app's interface.",
            "Số thay đổi giao diện ứng dụng.",
          ),
        ),
      ],
    },
    {
      key: "find-the-relevant-assumption",
      cases: [
        one(
          t(
            "A wholesaler already asks its bank for a next-day report rather than paying staff to make one. How should the canvas record that fact?",
            "Nhà bán buôn hiện xin báo cáo ngày hôm sau từ ngân hàng thay vì thuê người làm. Nên ghi việc này thế nào?",
          ),
          t(
            "The bank report is an existing alternative to the proposed workflow.",
            "Báo cáo ngân hàng là cách thay thế hiện có cho quy trình đề xuất.",
          ),
          t(
            "The bank report is the venture's earned revenue.",
            "Báo cáo ngân hàng là doanh thu của dự án.",
          ),
          t(
            "The bank has bought the new workflow.",
            "Ngân hàng đã mua quy trình mới.",
          ),
          t(
            "Staff costs come only from winning new customers.",
            "Chi phí nhân viên chỉ đến từ tìm khách mới.",
          ),
        ),
        one(
          t(
            "A sponsor pays the fee for every member; the members do the work. Who belongs in the canvas as the paying customer?",
            "Nhà tài trợ trả phí cho từng thành viên; các thành viên trực tiếp làm việc. Nên ghi ai là bên trả tiền trên Lean Canvas?",
          ),
          t(
            "The sponsor, with the member recorded separately as the user.",
            "Nhà tài trợ; ghi riêng thành viên ở vai trò người dùng.",
          ),
          t(
            "Each member, solely because they log in.",
            "Từng thành viên vì họ đăng nhập.",
          ),
          t(
            "The software vendor's bank.",
            "Ngân hàng của nhà cung cấp phần mềm.",
          ),
          t(
            "The persons listed on past receipts, whether or not they buy.",
            "Những người có tên trên biên nhận cũ, bất kể họ có mua không.",
          ),
        ),
        one(
          t(
            "The channel is known, the behavior is measured, and an existing buyer has paid. Which piece of information is a viability input rather than adoption evidence?",
            "Đã biết kênh, đã đo thao tác và có một khách hiện tại trả tiền. Thông tin nào là đầu vào để xét khả năng duy trì kinh doanh, không phải bằng chứng sử dụng?",
          ),
          t(
            "The money needed for support at the observed service volume.",
            "Chi phí hỗ trợ ở khối lượng dịch vụ đã đo.",
          ),
          t(
            "The fact that an owner started the workflow independently.",
            "Việc chủ quầy tự bắt đầu quy trình.",
          ),
          t(
            "Which directory led a buyer to the tool.",
            "Danh mục nào đưa người mua đến công cụ.",
          ),
          t(
            "The time the first buyer opened a trial invitation.",
            "Thời điểm người mua đầu tiên mở thư thử.",
          ),
        ),
        one(
          t(
            "A paid onboarding service is confirmed, but the venture has not sold the subscription. What can it mark as observed under revenue?",
            "Đã thu được phí hướng dẫn ban đầu nhưng chưa bán gói thuê bao. Có thể ghi điều gì đã quan sát ở ô doanh thu?",
          ),
          t(
            "A one-time paid onboarding service.",
            "Dịch vụ hướng dẫn ban đầu đã thu phí một lần.",
          ),
          t(
            "Automatic renewal of the subscription.",
            "Gói thuê bao tự động gia hạn.",
          ),
          t(
            "Monthly recurring revenue from every trial.",
            "Doanh thu tháng định kỳ từ mọi lượt thử.",
          ),
          t(
            "A sustained monthly margin above all fixed costs.",
            "Biên tháng duy trì cao hơn mọi chi phí cố định.",
          ),
        ),
        one(
          t(
            "Which claim best qualifies as a testable value promise for staff reviewing delivery invoices?",
            "Nhận định nào phù hợp nhất với lời hứa giá trị có thể thử cho nhân viên rà hóa đơn giao hàng?",
          ),
          t(
            "Find mismatched invoice totals before approval without increasing audit errors.",
            "Tìm số tổng hóa đơn không khớp trước khi duyệt mà không tăng lỗi kiểm tra.",
          ),
          t(
            "Turn on the blue badge in the navigation.",
            "Bật nhãn màu xanh trên thanh điều hướng.",
          ),
          t(
            "Use the latest library because it is the latest.",
            "Dùng thư viện mới nhất vì nó mới nhất.",
          ),
          t(
            "Hire two developers before asking anyone about the workflow.",
            "Thuê hai lập trình viên trước khi hỏi về quy trình.",
          ),
        ),
        one(
          t(
            "The rule requires no incorrect approvals. Support finds exactly one, although the other metric exceeds target. What goes into the decision log?",
            "Quy tắc không cho phép duyệt sai. Bộ phận hỗ trợ tìm được đúng một trường hợp, dù chỉ số còn lại vượt mục tiêu. Ghi gì vào sổ quyết định?",
          ),
          t(
            "The guardrail did not pass; investigate and retest before expanding.",
            "Không đạt giới hạn an toàn; tìm nguyên nhân và thử lại trước khi mở rộng.",
          ),
          t(
            "The high primary metric cancels out the incorrect approval.",
            "Chỉ số chính cao bù được lần duyệt sai.",
          ),
          t(
            "Record only successful samples because they passed.",
            "Chỉ ghi mẫu thành công vì chúng đạt.",
          ),
          t(
            "Change the original definition of incorrect approval.",
            "Đổi định nghĩa ban đầu về duyệt sai.",
          ),
        ),
        one(
          t(
            "A paid placement doubles website visits for a week; nobody has bought. What does the experiment establish?",
            "Mua vị trí hiển thị làm lượt ghé trang tăng gấp đôi trong một tuần nhưng chưa ai mua. Phép thử xác nhận được gì?",
          ),
          t(
            "The placement reached more visitors in that week; purchase conversion is still unproven.",
            "Vị trí tiếp cận nhiều lượt ghé hơn tuần đó; chưa chứng minh chuyển thành người mua.",
          ),
          t(
            "The customer lifetime value doubled.",
            "Giá trị trọn đời khách đã gấp đôi.",
          ),
          t(
            "The placement is a defensible long-term advantage.",
            "Vị trí là lợi thế lâu dài khó sao chép.",
          ),
          t(
            "The extra visitors all began a paid subscription.",
            "Toàn bộ lượt ghé tăng thêm đã mua thuê bao.",
          ),
        ),
      ],
    },
  ],
  medium: [
    {
      key: "match-measure-to-evidence",
      cases: [
        both(
          t(
            "A pilot reached 30 eligible firms. Twelve started; nine finished within the cap without help. Which two measures answer different questions without changing denominators?",
            "Đợt thử tiếp cận 30 doanh nghiệp đủ điều kiện. Có 12 doanh nghiệp bắt đầu, 9 tự xong trong thời gian cho phép. Hai cách đo nào trả lời hai câu hỏi riêng mà không đổi mẫu số tùy ý?",
          ),
          t(
            "12/30 is the start rate among those reached.",
            "12/30 là tỷ lệ bắt đầu trong số đã tiếp cận.",
          ),
          t(
            "9/12 is qualifying completion among starters.",
            "9/12 là tỷ lệ tự xong đúng hạn trong số đã bắt đầu.",
          ),
          t(
            "9/30 is the completion rate among starters.",
            "9/30 là tỷ lệ hoàn thành trong số đã bắt đầu.",
          ),
          t(
            "12/9 is the pass rate for the invitation channel.",
            "12/9 là tỷ lệ đạt của kênh mời.",
          ),
        ),
        both(
          t(
            "A company charges 200,000 VND per branch-month. It processes 400 items at 300 VND each and incurs 45,000 VND of variable support per branch-month. Which two statements follow under these inputs?",
            "Doanh nghiệp thu 200.000 đồng mỗi chi nhánh mỗi tháng. Trong tháng xử lý 400 dòng, tốn 300 đồng một dòng, và hỗ trợ phát sinh 45.000 đồng/chi nhánh/tháng. Theo các số này, hai nhận định nào đúng?",
          ),
          t(
            "Variable costs are 165,000 VND per branch-month.",
            "Chi phí biến đổi là 165.000 đồng mỗi chi nhánh mỗi tháng.",
          ),
          t(
            "Contribution before fixed costs is 35,000 VND per branch-month.",
            "Biên đóng góp trước chi phí cố định là 35.000 đồng mỗi chi nhánh mỗi tháng.",
          ),
          t(
            "The full monthly profit of the company is known.",
            "Đã biết lợi nhuận cả tháng của toàn doanh nghiệp.",
          ),
          t(
            "The entire 200,000 VND has necessarily already reached the bank.",
            "Chắc chắn toàn bộ 200.000 đồng đã vào tài khoản.",
          ),
        ),
        both(
          t(
            "Two trial groups use the same interface. A maintenance supervisor can buy directly; a district manager needs a signed procurement order. Which two design choices preserve the distinction?",
            "Hai nhóm thử dùng chung giao diện. Giám sát bảo trì có thể tự mua; quản lý cấp huyện phải có đơn mua được ký. Hai cách làm nào giữ được khác biệt này?",
          ),
          t(
            "Ask the supervisor about the last tool bought directly.",
            "Hỏi giám sát về lần mua công cụ trực tiếp gần nhất.",
          ),
          t(
            "Test the district's purchasing approval and procurement timing separately.",
            "Kiểm riêng bước duyệt và thời gian đặt mua của nhóm cấp huyện.",
          ),
          t(
            "Copy the direct conversion rate into the district forecast.",
            "Chép tỷ lệ mua trực tiếp sang dự báo cho nhóm cấp huyện.",
          ),
          t(
            "Rename the UVP to avoid recording who can buy.",
            "Đổi tên lời hứa giá trị để khỏi ghi ai có thể mua.",
          ),
        ),
        both(
          t(
            "A prototype produces a report in four minutes, versus seven under the old process. A clerk cannot check where the final totals came from. Which two items belong in the evidence note?",
            "Nguyên mẫu tạo báo cáo trong bốn phút thay vì bảy phút theo cách cũ. Nhân viên không kiểm được số tổng lấy từ đâu. Hai mục nào nên ghi trong sổ bằng chứng?",
          ),
          t(
            "Observed time was lower on the compared test records.",
            "Thời gian thấp hơn trên các hồ sơ dùng để so.",
          ),
          t(
            "The ability to trace totals still needs work and retesting.",
            "Khả năng truy nguồn số tổng còn phải sửa và thử lại.",
          ),
          t(
            "Every report from now on finishes in four minutes.",
            "Từ giờ mọi báo cáo đều xong trong bốn phút.",
          ),
          t(
            "The result verifies that customers renewed.",
            "Kết quả xác nhận khách đã gia hạn.",
          ),
        ),
        both(
          t(
            "A group gets free access to a partner directory for one month. What two facts would you need before relying on it as the route for next quarter?",
            "Nhóm được vào danh mục của đối tác miễn phí một tháng. Trước khi dựa vào kênh này cho quý sau, cần biết hai điều nào?",
          ),
          t(
            "Whether access continues and on what terms.",
            "Quyền tiếp cận có tiếp tục không, với điều kiện nào.",
          ),
          t(
            "Whether contact through this route produces the target buyer action.",
            "Liên hệ qua kênh đó có dẫn đến hành động cần đo của bên mua không.",
          ),
          t(
            "Whether the landing page accent color matches the partner's logo.",
            "Màu nhấn của trang có giống logo đối tác không.",
          ),
          t(
            "Whether all rivals use the same database engine.",
            "Mọi đối thủ có dùng cùng hệ quản trị cơ sở dữ liệu không.",
          ),
        ),
        both(
          t(
            "The canvas describes a recurring branch subscription, but its only recorded income is a setup fee. Which two entries should remain distinct?",
            "Lean Canvas dự kiến thu phí định kỳ theo chi nhánh, nhưng khoản thực thu duy nhất là phí cài đặt. Hai mục nào phải ghi tách riêng?",
          ),
          t(
            "The one-time setup payment actually observed.",
            "Khoản phí cài đặt một lần đã quan sát.",
          ),
          t(
            "The unverified assumption of recurring subscription revenue.",
            "Giả định doanh thu thuê bao định kỳ chưa kiểm chứng.",
          ),
          t(
            "Both as evidence of monthly renewal.",
            "Cả hai là bằng chứng gia hạn tháng.",
          ),
          t(
            "Both as annual net profit already earned.",
            "Cả hai là lợi nhuận ròng năm đã có.",
          ),
        ),
      ],
    },
    ...canvasMediumCases,
  ],
  hard: [
    {
      key: "make-a-defensible-next-decision",
      cases: [
        both(
          t(
            "A screening rule requires at least 70% of starters to finish independently and no unresolved order marked clear. Ten of 13 starters finish independently. One unresolved order is marked clear. Which two statements support the next decision?",
            "Quy tắc yêu cầu ít nhất 70% người bắt đầu tự xong và không đơn nào còn vướng bị đánh dấu đã đủ điều kiện. Có 10/13 người tự xong nhưng một đơn còn vướng bị đánh dấu sai. Hai nhận định nào giúp ra quyết định tiếp?",
          ),
          t(
            "The completion requirement passes but the guardrail fails.",
            "Tỷ lệ hoàn thành đạt nhưng giới hạn an toàn không đạt.",
          ),
          t(
            "Inspect the incorrectly cleared case and retest before expanding.",
            "Xem lại đơn được xác nhận sai và thử lại trước khi mở rộng.",
          ),
          t(
            "Continue because the two requirements can be averaged.",
            "Tiếp tục vì hai tiêu chí có thể lấy trung bình.",
          ),
          t(
            "Drop the case from the denominator to resolve the false flag.",
            "Bỏ hồ sơ khỏi mẫu số để xử lý cảnh báo sai.",
          ),
        ),
        both(
          t(
            "All eight test customers completed a manually checked report. Staff took 35 minutes per customer, above the 10-minute allowance underlying the price. Which two conclusions are justified?",
            "Cả tám khách thử dùng xong báo cáo do nhân viên rà bằng tay. Nhóm tốn 35 phút mỗi khách, vượt mức 10 phút dùng để tính giá. Hai kết luận nào có căn cứ?",
          ),
          t(
            "Completion is evidence for the manually supported workflow.",
            "Hoàn thành là bằng chứng về quy trình có người hỗ trợ.",
          ),
          t(
            "Recheck delivery cost before claiming the price works at scale.",
            "Kiểm lại chi phí cung cấp trước khi nói mức giá phù hợp ở quy mô lớn.",
          ),
          t(
            "Automation is confirmed at the same error rate.",
            "Đã xác nhận tự động hóa giữ nguyên tỷ lệ lỗi.",
          ),
          t(
            "The pilot proves each additional customer is profitable.",
            "Đợt thử chứng minh mỗi khách thêm đều sinh lời.",
          ),
        ),
        both(
          t(
            "A distributor claims to have exclusive access, but the agreement can end next week. One client signs because of the relationship. Which two checks best support or weaken the long-run advantage claim?",
            "Nhà phân phối nói mình có quyền tiếp cận độc quyền, nhưng thỏa thuận có thể chấm dứt tuần sau. Một khách ký nhờ mối quan hệ đó. Hai phép kiểm nào giúp củng cố hoặc bác bỏ nhận định về lợi thế lâu dài?",
          ),
          t(
            "Verify how the agreement can be terminated or renewed.",
            "Kiểm điều kiện chấm dứt hoặc gia hạn thỏa thuận.",
          ),
          t(
            "Test whether clients have comparable routes to competing tools.",
            "Kiểm xem khách có đường tiếp cận tương đương tới công cụ cạnh tranh không.",
          ),
          t(
            "Count one signature as proof of exclusivity.",
            "Coi một chữ ký là bằng chứng độc quyền.",
          ),
          t(
            "Replace the customer segment with the partner's company name.",
            "Thay phân khúc khách bằng tên công ty đối tác.",
          ),
        ),
        both(
          t(
            "A channel experiment also changes the fee from monthly payment to an upfront annual payment. Signup is lower, and you want to find out whether the channel itself caused it. Which two actions help?",
            "Đợt thử kênh cũng đổi từ trả theo tháng sang trả cả năm trước. Đăng ký giảm và nhóm muốn biết có phải do kênh không. Hai việc nào giúp kiểm tra?",
          ),
          t(
            "Compare channels at the same fee and payment schedule.",
            "So các kênh với cùng mức phí và lịch thanh toán.",
          ),
          t(
            "Use a comparable target audience and the same signup event.",
            "Dùng nhóm khách tương đương và cùng cách ghi lượt đăng ký.",
          ),
          t(
            "Attribute the entire change to the new channel now.",
            "Quy toàn bộ thay đổi cho kênh mới ngay.",
          ),
          t(
            "Compare the annual option to last year's monthly renewal count without matching the audiences.",
            "So lựa chọn năm với số gia hạn tháng năm ngoái mà không xét nhóm khách.",
          ),
        ),
        both(
          t(
            "Buyers repeatedly ask for hourly status. The verified source arrives at 18:00 and cannot currently be used earlier. Which two next steps test the actual constraint?",
            "Bên mua nhiều lần hỏi trạng thái theo giờ. Nguồn đã xác minh chỉ về lúc 18 giờ và hiện không dùng sớm hơn được. Hai việc tiếp theo nào nhắm đúng nút thắt?",
          ),
          t(
            "Check whether an authorized source can reliably deliver at hourly intervals.",
            "Kiểm có nguồn được phép sử dụng và có thể cung cấp theo giờ ổn định không.",
          ),
          t(
            "If not, test whether buyers would act on an end-of-day service.",
            "Nếu không có, thử xem bên mua có dùng dịch vụ cuối ngày không.",
          ),
          t(
            "Assume buyer interest makes hourly delivery possible.",
            "Mặc định vì bên mua quan tâm nên sẽ cung cấp theo giờ được.",
          ),
          t(
            "Advertise hourly results before the delivery method exists.",
            "Quảng cáo kết quả theo giờ trước khi có cách thực hiện.",
          ),
        ),
        both(
          t(
            "Two of six invited users failed to attend an intentionally scheduled trial. The acceptance rule uses all six invited users and requires five independent completions. All four attendees completed. Which two entries preserve the evidence?",
            "Trong sáu người được mời thử theo lịch, hai người vắng. Quy tắc nghiệm thu tính cả sáu người và yêu cầu năm người tự hoàn thành. Cả bốn người có mặt đều xong. Hai mục nào ghi đúng bằng chứng?",
          ),
          t(
            "Four of six meets the data definition but fails the threshold.",
            "Bốn trong sáu đúng mẫu số đã định nhưng không đạt ngưỡng.",
          ),
          t(
            "Four of four describes attendees if explicitly labeled separately.",
            "Bốn trong bốn mô tả người có mặt nếu ghi riêng và ghi rõ.",
          ),
          t(
            "The acceptance rule passes once absences are removed.",
            "Chỉ cần bỏ lượt vắng là quy tắc ban đầu được đáp ứng.",
          ),
          t(
            "Record six completions because all invited users count.",
            "Ghi sáu lượt xong vì mẫu số tính mọi người được mời.",
          ),
        ),
      ],
    },
    ...canvasHardCases,
  ],
  match: [
    [
      t(
        "Small branches spending Mondays tracing missing receipts",
        "Chi nhánh nhỏ mất sáng thứ Hai tìm khoản thu chưa rõ",
      ),
      t("A customer workflow problem", "Vấn đề trong công việc của khách"),
    ],
    [
      t(
        "An accountant and owner who must approve together",
        "Kế toán và chủ cửa hàng phải cùng phê duyệt",
      ),
      t("A customer segment's buying path", "Quy trình mua của một phân khúc"),
    ],
    [
      t(
        "Bring unmatched orders to the clerk's attention before dispatch",
        "Cho nhân viên thấy đơn chưa khớp trước khi xuất hàng",
      ),
      t("A promised customer outcome", "Kết quả hứa mang lại cho khách"),
    ],
    [
      t(
        "Send a checklist through a provider's app directory",
        "Gửi bảng kiểm qua danh mục của nhà cung cấp",
      ),
      t("A route for reaching users", "Kênh tiếp cận người dùng"),
    ],
    [
      t(
        "The provider bills the venture 800 VND per verified order",
        "Nhà cung cấp tính dự án 800 đồng cho mỗi đơn được xác minh",
      ),
      t("A variable service cost", "Chi phí phục vụ biến đổi"),
    ],
    [
      t(
        "A buyer pays for a new branch after a trial",
        "Bên mua trả tiền đăng ký chi nhánh mới sau đợt thử",
      ),
      t("A measured first purchase", "Đã đo được lần mua đầu"),
    ],
  ],
  diagnose: [
    [
      t(
        "Monthly support is used to compare a quarterly fee",
        "Đem chi phí hỗ trợ tháng so với phí quý",
      ),
      t(
        "Convert inputs to the same billing period",
        "Quy các số về cùng kỳ thanh toán",
      ),
    ],
    [
      t(
        "The safety limit was changed only after errors were found",
        "Giới hạn an toàn chỉ đổi sau khi phát hiện lỗi",
      ),
      t(
        "Keep the result under the original rule and record a separate retest",
        "Giữ kết quả theo quy tắc cũ và lập lần thử mới riêng",
      ),
    ],
    [
      t(
        "The advantage relies on a library whose reuse rights are unknown",
        "Lợi thế dựa vào thư viện chưa rõ quyền dùng lại",
      ),
      t(
        "Verify continued access and allowed use before claiming it",
        "Xác minh còn quyền truy cập và được phép dùng trước khi khẳng định",
      ),
    ],
    [
      t(
        "A claim restates the label on the Upload button",
        "Lời hứa chỉ nhắc lại chữ trên nút tải tệp",
      ),
      t(
        "Rewrite it as a verifiable outcome for the user",
        "Viết lại thành kết quả có thể kiểm đối với người dùng",
      ),
    ],
    [
      t(
        "Trial payments from unrelated buyers were counted as renewals",
        "Tiền thử của người mua khác bị tính thành gia hạn",
      ),
      t(
        "Track later payments from the original paid cohort",
        "Theo dõi lần trả sau của đúng nhóm khách trả tiền ban đầu",
      ),
    ],
    [
      t(
        "The data is approved but never arrives before the promised cutoff",
        "Dữ liệu được duyệt nhưng không bao giờ về trước hạn đã hứa",
      ),
      t(
        "Recheck timely delivery or narrow the promise",
        "Kiểm lại khả năng cung cấp đúng giờ hoặc thu hẹp lời hứa",
      ),
    ],
  ],
});
