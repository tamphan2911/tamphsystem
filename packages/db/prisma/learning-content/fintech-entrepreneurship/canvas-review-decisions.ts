import { both } from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

export const canvasMediumCases = [
  {
    key: "identify-a-valid-observation",
    cases: [
      both(
        t(
          "A warehouse pilot logged 20 first-time eligible users, including six who returned the next day. Four other users were new on day two. Which two statements are supported?",
          "Đợt thử kho ghi 20 người đủ điều kiện dùng lần đầu, trong đó sáu người quay lại hôm sau. Có bốn người khác mới dùng vào ngày thứ hai. Hai nhận định nào có căn cứ?",
        ),
        t(
          "The original group's confirmed day-two return rate is 6/20.",
          "Tỷ lệ quay lại ngày thứ hai đã xác nhận của nhóm ban đầu là 6/20.",
        ),
        t(
          "New users on day two do not count as returns.",
          "Người mới ngày thứ hai không tính là quay lại.",
        ),
        t(
          "The original group's return rate is 10/20.",
          "Tỷ lệ quay lại của nhóm ban đầu là 10/20.",
        ),
        t(
          "Twelve-month renewal follows from one return.",
          "Quay lại một lần cho biết sẽ gia hạn sau mười hai tháng.",
        ),
      ),
      both(
        t(
          "A team charges per completed report, not per account. What two pieces of information are needed to compare earned revenue by account this month?",
          "Nhóm tính phí theo báo cáo hoàn tất, không tính theo tài khoản. Cần hai thông tin nào để so doanh thu ghi nhận theo tài khoản trong tháng này?",
        ),
        t("The charge per billable report.", "Giá mỗi báo cáo được tính phí."),
        t(
          "The count of reports that met the billing rule for each account this month.",
          "Số báo cáo đáp ứng quy tắc tính phí của từng tài khoản trong tháng.",
        ),
        t(
          "The number of competitor logos on a website.",
          "Số logo đối thủ trên trang web.",
        ),
        t(
          "The total visits across both buyers and nonbuyers.",
          "Tổng lượt ghé của cả người mua và không mua.",
        ),
      ),
      both(
        t(
          "A pilot pairs ten batches using synthetic records. The product team wants an evidence note someone else can verify. Which two details should the note retain?",
          "Đợt thử ghép mười lô bằng hồ sơ giả lập. Nhóm muốn người khác kiểm được ghi chú kết quả. Cần giữ hai chi tiết nào?",
        ),
        t(
          "The exact batch set or version used.",
          "Đúng bộ lô hoặc phiên bản đã dùng.",
        ),
        t(
          "The criterion for a correct pair and the results checked under it.",
          "Tiêu chí ghép đúng và kết quả kiểm theo tiêu chí đó.",
        ),
        t(
          "A claim that production never has errors.",
          "Nhận định rằng khi vận hành thật sẽ không bao giờ lỗi.",
        ),
        t(
          "The names of firms that did not participate.",
          "Tên doanh nghiệp không tham gia.",
        ),
      ),
      both(
        t(
          "A buyer likes a trial but says its annual budget has already been allocated. Which two records distinguish the value evidence from the buying obstacle?",
          "Bên mua thích buổi thử nhưng nói ngân sách năm đã phân bổ hết. Hai ghi nhận nào tách bằng chứng về giá trị khỏi trở ngại khi mua?",
        ),
        t(
          "What useful task the buyer actually performed in the trial.",
          "Việc hữu ích nào bên mua đã thực hiện trong buổi thử.",
        ),
        t(
          "The next budget decision date and who can authorize spending then.",
          "Ngày quyết định ngân sách tiếp theo và ai có quyền duyệt chi khi đó.",
        ),
        t(
          "An assumed sale booked at the list price.",
          "Một giao dịch bán giả định theo giá niêm yết.",
        ),
        t(
          "Approval recorded without anyone authorizing funds.",
          "Ghi đã duyệt trong khi chưa ai cho phép chi.",
        ),
      ),
      both(
        t(
          "For one calendar month, a directory sends 60 eligible visitors and 12 start a trial. A conference sends 20 eligible visitors and six start. Which two observations are accurate?",
          "Trong cùng tháng, danh mục đưa đến 60 khách đủ điều kiện, 12 bắt đầu thử. Hội nghị đưa đến 20 khách đủ điều kiện, sáu bắt đầu. Hai quan sát nào đúng?",
        ),
        t(
          "The directory generated more trial starts in absolute terms.",
          "Danh mục tạo nhiều lượt bắt đầu hơn về số tuyệt đối.",
        ),
        t(
          "The conference had the higher start rate among eligible visitors.",
          "Hội nghị có tỷ lệ bắt đầu cao hơn trong số khách đủ điều kiện.",
        ),
        t(
          "The directory also had the higher start rate.",
          "Danh mục cũng có tỷ lệ bắt đầu cao hơn.",
        ),
        t(
          "The evidence identifies the channel with the lowest cost per paying customer.",
          "Đã xác định được kênh có chi phí thấp nhất mỗi khách trả tiền.",
        ),
      ),
      both(
        t(
          "A new process removes one screen but adds a mandatory supervisor check. Which two measures capture whether the claim 'faster to resolve' holds?",
          "Quy trình mới bỏ một màn hình nhưng thêm bước giám sát bắt buộc. Hai cách đo nào giúp kiểm lời hứa ‘xử lý nhanh hơn’?",
        ),
        t(
          "Measure elapsed time from the same start event to correct resolution.",
          "Đo thời gian từ cùng điểm bắt đầu đến khi xử lý đúng.",
        ),
        t(
          "Include time waiting for the supervisor in the new workflow.",
          "Tính thời gian chờ giám sát trong quy trình mới.",
        ),
        t(
          "Count only seconds spent interacting with screens.",
          "Chỉ đếm số giây thao tác trên màn hình.",
        ),
        t(
          "Use a vendor's social media following as the outcome.",
          "Dùng số người theo dõi nhà cung cấp làm kết quả.",
        ),
      ),
      both(
        t(
          "Two owners paid 90,000 VND each for a one-off clinic. The proposed product costs 140,000 VND per month. Which two statements are supported?",
          "Hai chủ quầy trả 90.000 đồng mỗi người cho một buổi hướng dẫn. Sản phẩm dự kiến giá 140.000 đồng mỗi tháng. Hai nhận định nào có căn cứ?",
        ),
        t(
          "Observed receipts for the clinic total 180,000 VND.",
          "Tiền thực thu của buổi hướng dẫn là 180.000 đồng.",
        ),
        t(
          "Willingness to pay 140,000 VND monthly remains untested.",
          "Mức sẵn lòng trả 140.000 đồng mỗi tháng chưa được thử.",
        ),
        t(
          "Both owners renewed the monthly product.",
          "Cả hai chủ quầy đã gia hạn sản phẩm tháng.",
        ),
        t(
          "The clinic price demonstrates the cost of monthly support.",
          "Giá buổi hướng dẫn chứng minh chi phí hỗ trợ tháng.",
        ),
      ),
    ],
  },
  {
    key: "separate-canvas-claims",
    cases: [
      both(
        t(
          "A mobile shop can purchase instantly; a franchise needs system compatibility and a shared legal review. Which two entries distinguish their models?",
          "Một quầy lưu động có thể mua ngay; đơn vị nhượng quyền phải kiểm tương thích hệ thống và rà hợp đồng chung. Hai mục nào phân biệt hai mô hình?",
        ),
        t(
          "How each buyer is allowed to accept the offer.",
          "Cách mỗi bên mua được phép chấp nhận đề nghị.",
        ),
        t(
          "Which approval must happen before each group can try it.",
          "Bước phê duyệt nào phải xong trước khi mỗi nhóm dùng thử.",
        ),
        t(
          "The same proof of adoption for both groups based on one instant purchase.",
          "Dùng một lần mua ngay làm bằng chứng sử dụng cho cả hai nhóm.",
        ),
        t(
          "One shared purchase lead time regardless of process.",
          "Dùng chung một thời gian mua bất kể quy trình.",
        ),
      ),
      both(
        t(
          "Switching to a provider marketplace removes in-person sales visits but adds a per-sale commission. Which two costs should the team compare before choosing?",
          "Chuyển sang chợ ứng dụng của nhà cung cấp giúp bỏ lượt bán trực tiếp nhưng phát sinh hoa hồng mỗi lần bán. Nên so hai chi phí nào trước khi chọn?",
        ),
        t(
          "The travel and staff costs avoided under the new channel.",
          "Chi phí đi lại và nhân sự không còn phát sinh ở kênh mới.",
        ),
        t(
          "The commission incurred on comparable paid sales.",
          "Hoa hồng phải trả trên các lượt bán có trả tiền tương đương.",
        ),
        t(
          "A future goodwill value assumed identical to travel spending.",
          "Giá trị danh tiếng tương lai giả định bằng tiền đi lại.",
        ),
        t(
          "The number of steps in the checkout icon animation.",
          "Số bước trong hoạt ảnh biểu tượng thanh toán.",
        ),
      ),
      both(
        t(
          "An existing process is slow but provides a traceable trail. Which two criteria belong in a comparison with a proposed replacement?",
          "Cách cũ chậm nhưng có dấu vết kiểm tra. Hai tiêu chí nào nên dùng khi so với cách thay thế đề xuất?",
        ),
        t(
          "Time to complete comparable cases.",
          "Thời gian hoàn tất hồ sơ tương đương.",
        ),
        t(
          "Whether a reviewer can trace the resulting decision.",
          "Người rà có truy được căn cứ của quyết định không.",
        ),
        t(
          "Number of people who recognize the new brand.",
          "Số người nhận ra thương hiệu mới.",
        ),
        t(
          "The replacement's number of untested features.",
          "Số tính năng chưa kiểm của cách thay thế.",
        ),
      ),
      both(
        t(
          "A service charges 240,000 VND per paid account per quarter. It incurs 35,000 VND of variable support monthly for that account and no other variable costs. Which two calculations use compatible periods?",
          "Dịch vụ thu 240.000 đồng mỗi quý trên một tài khoản trả phí. Mỗi tháng tốn 35.000 đồng hỗ trợ tài khoản đó, không có chi phí biến đổi khác. Hai phép tính nào đưa về cùng kỳ?",
        ),
        t(
          "Quarterly variable support is 105,000 VND.",
          "Chi phí hỗ trợ biến đổi cả quý là 105.000 đồng.",
        ),
        t(
          "Quarterly contribution before fixed costs is 135,000 VND.",
          "Biên đóng góp cả quý trước chi phí cố định là 135.000 đồng.",
        ),
        t(
          "Quarterly contribution is 205,000 VND.",
          "Biên đóng góp cả quý là 205.000 đồng.",
        ),
        t(
          "Monthly fee revenue is 240,000 VND.",
          "Doanh thu phí mỗi tháng là 240.000 đồng.",
        ),
      ),
      both(
        t(
          "An accounting club endorses a tool but its members can buy freely from anyone. What two statements avoid overstating the endorsement?",
          "Một câu lạc bộ kế toán giới thiệu công cụ nhưng thành viên có thể mua tự do từ bất cứ bên nào. Hai câu nào không nói quá vai trò của lời giới thiệu?",
        ),
        t(
          "It could be a way to reach potential customers.",
          "Đó có thể là cách tiếp cận khách tiềm năng.",
        ),
        t(
          "The endorsement does not establish sales or protected access.",
          "Lời giới thiệu chưa xác nhận có doanh số hay quyền tiếp cận riêng.",
        ),
        t(
          "All members now generate recurring revenue.",
          "Mọi thành viên đã tạo doanh thu định kỳ.",
        ),
        t(
          "Competitors are unable to talk to club members.",
          "Đối thủ không thể tiếp cận thành viên.",
        ),
      ),
      both(
        t(
          "A trial records four support requests, but one shop submitted three of them. Which two metrics use separate units?",
          "Đợt thử có bốn yêu cầu hỗ trợ, trong đó một quầy gửi ba. Hai chỉ số nào tách rõ đơn vị đo?",
        ),
        t(
          "Count of distinct shops needing support.",
          "Số quầy khác nhau cần hỗ trợ.",
        ),
        t("Total number of support requests.", "Tổng số yêu cầu hỗ trợ."),
        t(
          "Treat four requests as four unique shops.",
          "Coi bốn yêu cầu là bốn quầy khác nhau.",
        ),
        t(
          "Count a second request as a second renewal.",
          "Coi gửi lần hai là gia hạn lần hai.",
        ),
      ),
      both(
        t(
          "A workshop tries two price labels using the same fee and time slot. Which two records help determine whether the label was understood?",
          "Buổi thử dùng hai cách ghi giá nhưng cùng số tiền và khung giờ. Hai ghi nhận nào giúp biết người thử có hiểu cách ghi không?",
        ),
        t(
          "Whether users correctly state what they would pay and when.",
          "Người dùng có nói đúng phải trả bao nhiêu và khi nào không.",
        ),
        t(
          "Which price label each participant saw.",
          "Mỗi người đã xem cách ghi giá nào.",
        ),
        t(
          "Predicted annual company profit without purchases.",
          "Lợi nhuận năm dự đoán khi chưa có giao dịch mua.",
        ),
        t(
          "The resale cost of every device at the venue.",
          "Giá bán lại mọi thiết bị trong phòng.",
        ),
      ),
    ],
  },
];

export const canvasHardCases = [
  {
    key: "check-economics-and-execution",
    cases: [
      both(
        t(
          "The model charges 180,000 VND per active unit. Variable costs rise from 110,000 to 195,000 VND at higher usage. Which two conclusions are valid before forecasting expansion?",
          "Mô hình thu 180.000 đồng mỗi đơn vị đang dùng. Khi dùng nhiều hơn, chi phí biến đổi tăng từ 110.000 lên 195.000 đồng. Trước khi dự báo mở rộng, hai kết luận nào đúng?",
        ),
        t(
          "Contribution moves from positive 70,000 VND to negative 15,000 VND.",
          "Biên đóng góp chuyển từ dương 70.000 sang âm 15.000 đồng.",
        ),
        t(
          "Estimate the mix of low- and high-usage units before forecasting.",
          "Ước tính cơ cấu các đơn vị dùng ít và dùng nhiều trước khi dự báo.",
        ),
        t(
          "More usage guarantees a higher contribution at the same fee.",
          "Dùng nhiều hơn chắc chắn làm biên đóng góp cao hơn ở cùng mức phí.",
        ),
        t(
          "Ignore processing cost once customer retention is measured.",
          "Khi đã đo giữ chân thì bỏ qua chi phí xử lý.",
        ),
      ),
      both(
        t(
          "The monthly plan bills in advance, and the team is considering billing at the end of the service month for the same fee. Some suppliers require payment before service starts. Which two issues matter?",
          "Gói tháng thu trước; nhóm định chuyển sang thu cuối tháng dịch vụ với cùng mức phí. Một số nhà cung cấp đòi trả trước khi bắt đầu dịch vụ. Hai vấn đề nào cần kiểm?",
        ),
        t(
          "Whether cash can cover suppliers before customer receipts move later.",
          "Tiền hiện có đủ trả nhà cung cấp trước khi khoản thu của khách về muộn hơn không.",
        ),
        t(
          "Whether adoption and collections change under the new timing.",
          "Khả năng mua và thu tiền có đổi theo lịch mới không.",
        ),
        t(
          "Assume earned price and cash dates always move together.",
          "Mặc định giá ghi nhận và ngày thu luôn đổi cùng nhau.",
        ),
        t(
          "Treat later customer receipts as cash available to pay earlier bills.",
          "Dùng khoản thu về sau để coi đã có tiền trả hóa đơn trước đó.",
        ),
      ),
      both(
        t(
          "A partner supplied a demo feed for free, but makes no commitment to provide the live feed. Fifteen users complete the trial. Which two next steps address the live claim?",
          "Đối tác cho nguồn dữ liệu trình diễn miễn phí nhưng không cam kết cấp nguồn thật. Mười lăm người làm xong buổi thử. Hai việc tiếp theo nào giúp kiểm lời hứa khi vận hành thật?",
        ),
        t(
          "Verify a permitted live source with terms, frequency and coverage.",
          "Xác minh nguồn thật được phép dùng, có điều kiện, tần suất và độ phủ rõ ràng.",
        ),
        t(
          "Test the workflow on the available formats and actual cutoff.",
          "Thử quy trình với định dạng có thể nhận và mốc giờ thật.",
        ),
        t(
          "Treat synthetic completion as a binding data-access agreement.",
          "Coi việc hoàn thành với dữ liệu giả lập như thỏa thuận truy cập có hiệu lực.",
        ),
        t(
          "Assume the live feed will be free and reliable without checking.",
          "Mặc định dữ liệu thật miễn phí và ổn định mà không kiểm.",
        ),
      ),
      both(
        t(
          "A tested group matched invoices, but the second site's files use a different identifier and buy on different terms. Which two claims need independent tests before using the same forecast?",
          "Nhóm đã thử ghép được hóa đơn, nhưng điểm thứ hai dùng mã khác và mua theo điều kiện khác. Hai giả định nào cần thử riêng trước khi dùng cùng dự báo?",
        ),
        t(
          "Whether the workflow matches the second site's identifiers correctly.",
          "Quy trình có ghép đúng mã của điểm thứ hai không.",
        ),
        t(
          "Whether the buyer at the second site acts on the offered terms.",
          "Bên mua ở điểm thứ hai có chấp nhận điều kiện đề nghị không.",
        ),
        t(
          "The first site's results apply by definition.",
          "Kết quả điểm đầu tự áp dụng theo định nghĩa.",
        ),
        t(
          "Within the first site, how many colors could the dashboard display?",
          "Tại điểm đầu, bảng điều khiển hiện được mấy màu?",
        ),
      ),
      both(
        t(
          "A trial succeeds when clerks use a paid connector, but the intended subscription cannot cover its fees at current volumes. Which two revisions can test the constraint honestly?",
          "Đợt thử đạt khi nhân viên dùng bộ kết nối tính phí, nhưng giá thuê bao dự kiến không đủ bù phí ở mức dùng hiện tại. Hai cách sửa nào giúp kiểm đúng nút thắt?",
        ),
        t(
          "Test a cheaper permitted route with the same quality guardrail.",
          "Thử một nguồn hợp lệ rẻ hơn, giữ nguyên giới hạn chất lượng.",
        ),
        t(
          "Test willingness to pay for a higher price that includes connector costs.",
          "Thử xem khách có chấp nhận giá cao hơn đã tính phí kết nối không.",
        ),
        t(
          "Keep the old price and delete connector fees from the estimate.",
          "Giữ giá cũ và xóa phí kết nối khỏi ước tính.",
        ),
        t(
          "Claim profitability because trial throughput was high.",
          "Nói đã có lời vì đợt thử xử lý được nhiều.",
        ),
      ),
      both(
        t(
          "A dashboard reports about 87% independent completion after excluding five of 20 starters who did not finish. The stated rule uses all starters. Which two actions allow an honest audit?",
          "Bảng điều khiển báo khoảng 87% tự hoàn thành sau khi bỏ năm trong 20 người bắt đầu nhưng chưa làm xong. Quy tắc tính tất cả người bắt đầu. Hai việc nào giúp kiểm đúng?",
        ),
        t(
          "Recover the actual count of qualifying completions.",
          "Lấy lại số lượt thực sự hoàn thành đúng điều kiện.",
        ),
        t(
          "Divide that count by the original 20 starters and keep the exclusion note.",
          "Chia số đó cho 20 lượt bắt đầu ban đầu và giữ ghi chú về việc loại lượt.",
        ),
        t(
          "Multiply the reported percentage by 20 and round up to infer the original successes.",
          "Nhân tỷ lệ đã báo với 20 rồi làm tròn lên để suy số lượt đạt ban đầu.",
        ),
        t(
          "Change the registered denominator to the number who completed.",
          "Đổi mẫu số đã chốt thành số đã hoàn thành.",
        ),
      ),
      both(
        t(
          "Users finish reliably in the supervised setup, but the rollout would remove supervision. Which two decisions specifically address uncertainty from this change?",
          "Người dùng làm xong ổn định khi có giám sát, nhưng triển khai sẽ bỏ giám sát. Hai quyết định nào nhắm đúng điều chưa biết do thay đổi này?",
        ),
        t(
          "Test unsupervised use with the actual support limits.",
          "Thử khi không giám sát, dùng mức hỗ trợ thực tế sẽ có.",
        ),
        t(
          "Record completion and safety outcomes under both modes separately.",
          "Ghi riêng tỷ lệ hoàn thành và kết quả an toàn theo từng cách.",
        ),
        t(
          "Keep only the better result and label it 'rollout'.",
          "Chỉ giữ kết quả tốt hơn rồi gọi là ‘triển khai’.",
        ),
        t(
          "Use the supervision cost alone to conclude all users succeed.",
          "Chỉ dùng chi phí giám sát để kết luận mọi người làm được.",
        ),
      ),
    ],
  },
  {
    key: "respond-to-mixed-evidence",
    cases: [
      both(
        t(
          "A free workshop brings 24 eligible visitors; six request a sales call and none have paid. The team bids for an exclusive distribution contract. Which two evidence gaps matter most?",
          "Buổi hướng dẫn miễn phí kéo 24 khách đủ điều kiện, sáu người yêu cầu tư vấn mua và chưa ai trả tiền. Nhóm muốn ký hợp đồng phân phối độc quyền. Hai khoảng trống bằng chứng nào cần xem nhất?",
        ),
        t(
          "Whether the leads convert to paid customers on proposed terms.",
          "Người để lại yêu cầu có mua theo điều kiện đề xuất không.",
        ),
        t(
          "What the exclusivity costs and whether the contract can sustain access.",
          "Chi phí độc quyền và khả năng duy trì quyền tiếp cận theo hợp đồng.",
        ),
        t(
          "Whether workshops used the vendor's accent color.",
          "Buổi hướng dẫn có dùng màu nhấn của nhà cung cấp không.",
        ),
        t(
          "Treating 24 visitors as the baseline for contracted sales.",
          "Coi 24 lượt ghé là số bán đã ký hợp đồng.",
        ),
      ),
      both(
        t(
          "An analyst knows the marketing link but not the buyer responsible for approval. The experiment's aim is to learn whether the buyer will approve a paid pilot. Which two changes help?",
          "Nhóm biết khách đến từ liên kết tiếp thị nhưng chưa biết ai chịu trách nhiệm duyệt. Phép thử cần biết bên mua có duyệt đợt thử trả phí không. Hai thay đổi nào hữu ích?",
        ),
        t(
          "Find who can authorize the payment and when.",
          "Tìm ai có quyền duyệt chi và quyết định khi nào.",
        ),
        t(
          "Observe an actual approval decision for the defined paid offer.",
          "Quan sát quyết định duyệt thật đối với đề nghị trả phí đã xác định.",
        ),
        t(
          "Raise page traffic without capturing approvals.",
          "Tăng lượt truy cập mà không ghi việc phê duyệt.",
        ),
        t(
          "Count clicks by staff as contract approvals.",
          "Tính lượt bấm của nhân viên là duyệt hợp đồng.",
        ),
      ),
      both(
        t(
          "A branch said faster exception review is valuable. A follow-up test is twice as fast but lets some incorrect approvals proceed. Which two statements belong in the report?",
          "Chi nhánh nói rà sai lệch nhanh hơn rất có ích. Đợt thử tiếp theo nhanh gấp đôi nhưng để lọt một số lượt duyệt sai. Hai nhận định nào nên ghi vào báo cáo?",
        ),
        t(
          "Time improved under the observed conditions.",
          "Thời gian cải thiện trong điều kiện đã đo.",
        ),
        t(
          "Accuracy deteriorated, so the full promise has not been delivered.",
          "Độ chính xác giảm nên chưa thực hiện trọn lời hứa.",
        ),
        t(
          "The buyer must prefer this because time improved.",
          "Bên mua chắc chắn thích hơn vì làm nhanh hơn.",
        ),
        t(
          "The approvals can be left out because they affect only safety.",
          "Có thể bỏ qua lượt duyệt vì chỉ liên quan an toàn.",
        ),
      ),
      both(
        t(
          "A new default makes 20 trials start rather than 10, but it also routes a broader group into the test than before. Which two checks help interpret the change?",
          "Cài đặt mặc định mới làm số lượt thử bắt đầu tăng từ 10 lên 20, nhưng cũng đưa nhóm rộng hơn vào phép thử. Hai việc nào giúp hiểu thay đổi?",
        ),
        t(
          "Measure comparable start rates by eligibility group.",
          "Đo tỷ lệ bắt đầu có thể so được theo từng nhóm đủ điều kiện.",
        ),
        t(
          "Compare workflows with equivalent audiences before assigning the whole change to the default.",
          "So hai quy trình trên nhóm tương đương trước khi quy toàn bộ thay đổi cho cài đặt mặc định.",
        ),
        t(
          "Assume the new default exactly doubled each person's chance of starting.",
          "Mặc định cài đặt mới làm xác suất bắt đầu của mỗi người tăng đúng gấp đôi.",
        ),
        t(
          "Remove eligibility data because absolute starts increased.",
          "Bỏ thông tin đủ điều kiện vì số bắt đầu tuyệt đối tăng.",
        ),
      ),
      both(
        t(
          "A limited live pilot passed its error guardrail, but the agreement allows only the test branch to participate. Which two actions are justified?",
          "Đợt thử dữ liệu thật đạt giới hạn lỗi, nhưng thỏa thuận chỉ cho phép chi nhánh thử tham gia. Hai việc nào có căn cứ?",
        ),
        t(
          "Record evidence about the branch and cases actually tested.",
          "Ghi bằng chứng về đúng chi nhánh và hồ sơ đã thử.",
        ),
        t(
          "Check authorization and local workflow before adding another branch.",
          "Kiểm quyền và cách làm tại chỗ trước khi thêm chi nhánh khác.",
        ),
        t(
          "Launch to all branches based on the pilot approval.",
          "Dựa vào phê duyệt thử để triển khai mọi chi nhánh.",
        ),
        t(
          "Commercialize without checking whether other formats are supported.",
          "Bán đại trà mà không kiểm hỗ trợ định dạng khác.",
        ),
      ),
      both(
        t(
          "Eleven clients pay one deposit each before the pilot. The revenue spreadsheet labels all as renewable yearly customers. Which two edits bring the model back to the evidence?",
          "Mười một khách mỗi người đặt một khoản trước đợt thử. Bảng dự báo ghi tất cả là khách sẽ gia hạn hằng năm. Hai cách sửa nào đưa mô hình về đúng bằng chứng?",
        ),
        t(
          "Label confirmed cash as deposits and document the refund terms.",
          "Ghi khoản đã nhận là tiền cọc và ghi điều kiện hoàn cọc.",
        ),
        t(
          "Mark annual renewal as a hypothesis to observe at the relevant decision point.",
          "Ghi gia hạn năm là giả định cần quan sát khi tới kỳ quyết định.",
        ),
        t(
          "Recognize lifetime revenue using all eleven deposits.",
          "Ghi nhận doanh thu trọn đời từ cả mười một khoản cọc.",
        ),
        t(
          "Remove the pilot timing and treat payments as annual subscriptions.",
          "Bỏ mốc thử và coi các khoản là thuê bao năm.",
        ),
      ),
      both(
        t(
          "One feature appears hard to reproduce but no customer uses it. A simple help guide appears easy to copy but cuts repeated mistakes. Which two statements can guide investment?",
          "Một tính năng có vẻ khó làm lại nhưng không khách nào dùng. Hướng dẫn đơn giản dễ sao chép nhưng giảm lỗi lặp. Hai nhận định nào giúp quyết định đầu tư?",
        ),
        t(
          "The first feature needs evidence of value before being treated as an advantage.",
          "Tính năng đầu cần bằng chứng có ích trước khi coi là lợi thế.",
        ),
        t(
          "The guide may improve outcomes without being hard to imitate.",
          "Hướng dẫn có thể cải thiện kết quả mà không khó sao chép.",
        ),
        t(
          "Difficulty of copying alone establishes market value.",
          "Chỉ cần khó sao chép là có giá trị với khách.",
        ),
        t(
          "An easy-to-copy improvement should never be shipped.",
          "Cải tiến dễ làm lại thì không bao giờ nên cung cấp.",
        ),
      ),
    ],
  },
];
