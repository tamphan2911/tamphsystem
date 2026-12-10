import {
  one,
  type Choice,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import type { BusinessExam, ExamRow } from "./exam-scenarios";
import { t } from "./model";

type Decision = readonly [
  prompt: Text,
  answer: Text,
  wrong: Text,
  wrong: Text,
  wrong: Text,
];

const decisions = {
  profession: [
    [
      t(
        "A supplier wants to add a large display. What evidence should come first?",
        "Nhà cung cấp đề nghị lắp màn hình lớn. Trước hết nên tìm bằng chứng gì?",
      ),
      t(
        "What people need to know, and what decision they currently cannot make.",
        "Người dùng cần biết gì và hiện chưa thể ra quyết định nào.",
      ),
      t(
        "Which display looks best in the sales brochure.",
        "Màn hình nào đẹp nhất trong tài liệu bán hàng.",
      ),
      t(
        "The supplier's preferred installation date.",
        "Ngày lắp đặt mà nhà cung cấp muốn.",
      ),
      t(
        "A commitment to replace every counter sign.",
        "Cam kết thay mọi bảng tại quầy.",
      ),
    ],
    [
      t(
        "A volunteer knows the workflow well but cannot approve a fee change. How should the analyst involve them?",
        "Tình nguyện viên hiểu rõ quy trình nhưng không được duyệt thay đổi mức phí. Nên mời họ tham gia thế nào?",
      ),
      t(
        "Ask them to explain current practice; take the fee decision to its owner.",
        "Hỏi họ về cách làm hiện tại; đưa việc đổi phí cho người có thẩm quyền.",
      ),
      t(
        "Ask them to sign the fee change because they know the work.",
        "Nhờ họ ký đổi phí vì họ hiểu công việc.",
      ),
      t("Exclude them from evidence collection.", "Không lấy thông tin từ họ."),
      t(
        "Let the analyst approve in their place.",
        "Để người phân tích duyệt thay.",
      ),
    ],
    [
      t(
        "The pilot reduces wait time but raises the number of cases sent without independent review. Which decision follows if independent review is mandatory?",
        "Thí điểm giảm thời gian chờ nhưng nhiều hồ sơ được chuyển đi mà chưa qua xét độc lập. Nếu xét độc lập là bắt buộc, nên quyết thế nào?",
      ),
      t(
        "Do not adopt the route in its current form.",
        "Chưa áp dụng luồng này theo cách đang thử.",
      ),
      t(
        "Adopt it because one benefit improved.",
        "Áp dụng vì đã có một lợi ích được cải thiện.",
      ),
      t(
        "Count the missing reviews as satisfactory because the pilot is small.",
        "Coi lượt thiếu xét là đạt vì đợt thử nhỏ.",
      ),
      t(
        "Remove the mandatory review from the evaluation to make outcomes comparable.",
        "Bỏ bước xét bắt buộc khỏi đánh giá để dễ so kết quả.",
      ),
    ],
    [
      t(
        "A manager proposes 'reduce repeat calls from people who already submitted a request'. What is this statement?",
        "Người quản lý đề xuất ‘giảm số cuộc gọi hỏi lại của người đã nộp hồ sơ’. Câu này nói về điều gì?",
      ),
      t(
        "The desired service outcome, not a named solution.",
        "Kết quả dịch vụ muốn đạt, chưa quy định cách làm.",
      ),
      t(
        "A decision to buy one vendor's system.",
        "Quyết định mua hệ thống của một nhà cung cấp.",
      ),
      t(
        "A restriction on the font size in the notice.",
        "Yêu cầu giới hạn cỡ chữ trong thông báo.",
      ),
      t("An approval record for a release.", "Biên bản duyệt phát hành."),
    ],
    [
      t(
        "Staff say delays happen only after noon; the log shows several morning cases. What is the best next step?",
        "Nhân viên nói chỉ chậm sau buổi trưa, nhưng sổ có vài hồ sơ chậm vào buổi sáng. Nên làm gì tiếp?",
      ),
      t(
        "Keep both accounts and check whether they refer to the same event, period and case types.",
        "Giữ cả hai nguồn, kiểm xem có nói về cùng sự kiện, cùng kỳ và cùng loại hồ sơ không.",
      ),
      t(
        "Delete the morning records without checking.",
        "Xóa các dòng buổi sáng mà không đối chiếu.",
      ),
      t(
        "Publish the staff recollection as a measured rate.",
        "Công bố lời nhớ lại như một tỷ lệ đã đo.",
      ),
      t(
        "Assign fault to the morning team without examining cases.",
        "Quy trách nhiệm cho đội buổi sáng mà chưa xem hồ sơ.",
      ),
    ],
  ],
  elicitation: [
    [
      t(
        "Which question best starts an interview about people abandoning a form?",
        "Nên mở đầu buổi phỏng vấn về việc bỏ dở biểu mẫu bằng câu nào?",
      ),
      t(
        "Walk me through the last time you started the form and did not submit it.",
        "Bạn có thể kể lần gần nhất mình mở biểu mẫu nhưng không nộp không?",
      ),
      t(
        "Was the bad layout the main reason you did not submit?",
        "Có phải bố cục khó dùng khiến bạn không nộp không?",
      ),
      t(
        "Wouldn't a shorter form solve this?",
        "Biểu mẫu ngắn hơn chắc sẽ hết vấn đề, đúng không?",
      ),
      t(
        "Which of these new designs should we launch now?",
        "Ta nên đưa mẫu mới nào vào dùng ngay?",
      ),
    ],
    [
      t(
        "You need to see how a handoff actually happens during a busy shift. What fits the question best?",
        "Cần biết bàn giao thực tế diễn ra thế nào trong ca bận. Cách nào phù hợp nhất?",
      ),
      t(
        "Observe an agreed busy shift and note the handling of individual transfers.",
        "Xin phép quan sát một ca bận và ghi cách từng hồ sơ được chuyển.",
      ),
      t(
        "Ask only the sponsor how work ought to flow.",
        "Chỉ hỏi nhà tài trợ quy trình đáng lẽ phải chạy thế nào.",
      ),
      t(
        "Count only the pages in the procedure manual.",
        "Chỉ đếm số trang của hướng dẫn.",
      ),
      t(
        "Show a polished mock-up and use feedback as proof of current practice.",
        "Cho xem mẫu hoàn chỉnh rồi coi góp ý là bằng chứng về cách làm hiện tại.",
      ),
    ],
    [
      t(
        "A receiving partner disputes the meaning of 'completed'. Which finding is most useful?",
        "Đơn vị nhận hồ sơ không đồng ý về nghĩa của từ ‘đã xong’. Kết quả làm rõ nào hữu ích nhất?",
      ),
      t(
        "A shared definition with one example and a clear case that does not meet it.",
        "Một định nghĩa thống nhất, có một ví dụ đạt và một trường hợp rõ ràng chưa đạt.",
      ),
      t(
        "An average of the two teams' unrelated metrics.",
        "Trung bình của hai chỉ số không cùng nghĩa.",
      ),
      t(
        "A new label used without agreement.",
        "Một nhãn mới chưa được thống nhất.",
      ),
      t(
        "Agreement on the font size of the word.",
        "Thống nhất cỡ chữ của cụm từ.",
      ),
    ],
    [
      t(
        "A survey sent only to successful applicants receives many replies. What is the important limitation?",
        "Khảo sát chỉ gửi người đã nộp thành công và có nhiều phản hồi. Hạn chế quan trọng là gì?",
      ),
      t(
        "The sampling frame excludes people who could not finish the application.",
        "Danh sách khảo sát bỏ sót người không thể hoàn tất hồ sơ.",
      ),
      t(
        "Many replies guarantee that everyone was represented.",
        "Có nhiều phản hồi nên chắc chắn nhóm nào cũng có đại diện.",
      ),
      t(
        "Only the filing format limits this evidence.",
        "Bằng chứng này chỉ bị giới hạn bởi định dạng lưu tệp.",
      ),
      t(
        "Successful applicants can be counted as people who dropped out.",
        "Có thể tính người đã nộp thành công vào nhóm bỏ dở.",
      ),
    ],
    [
      t(
        "A workshop reveals a reason for repeated visits, not how often that reason occurs. What should the analyst record?",
        "Buổi làm việc nêu một lý do khiến người dùng phải quay lại, nhưng không cho biết lý do đó xảy ra thường xuyên thế nào. Nên ghi nhận gì?",
      ),
      t(
        "A possible explanation to check using an appropriate set of records.",
        "Một cách giải thích có thể đúng, cần kiểm qua tập hồ sơ thích hợp.",
      ),
      t(
        "The confirmed percentage of all repeat visits.",
        "Tỷ lệ đã xác nhận cho mọi lượt quay lại.",
      ),
      t(
        "A binding decision to redesign the whole process.",
        "Quyết định bắt buộc thiết kế lại toàn bộ quy trình.",
      ),
      t(
        "Proof that everyone repeats for the same reason.",
        "Bằng chứng mọi người quay lại vì cùng một lý do.",
      ),
    ],
  ],
  prototyping: [
    [
      t(
        "What is a paper mock-up useful for before development?",
        "Trước khi lập trình, mẫu giấy giúp kiểm điều gì?",
      ),
      t(
        "Whether users correctly interpret the proposed status labels.",
        "Người dùng có hiểu đúng các nhãn trạng thái đề xuất không.",
      ),
      t(
        "Whether notices survive a production server restart.",
        "Thông báo có còn sau khi máy chủ vận hành khởi động lại không.",
      ),
      t(
        "Whether automated notices arrive for every scheduled job.",
        "Thông báo tự động có đến sau mọi lượt chạy theo lịch không.",
      ),
      t(
        "The actual measured time for the portal to respond.",
        "Thời gian phản hồi đo trên cổng thật.",
      ),
    ],
    [
      t(
        "You want to know whether participants can find a missing-document notice on their own. Which task is neutral?",
        "Cần biết người tham gia có tự tìm được thông báo thiếu chứng từ không. Câu giao việc nào trung lập?",
      ),
      t(
        "Find out whether anything is missing from your request and what to do next.",
        "Hãy xem hồ sơ của bạn có thiếu gì không và cần làm gì tiếp.",
      ),
      t(
        "Click the red button to see the missing document.",
        "Bấm nút đỏ để xem chứng từ còn thiếu.",
      ),
      t(
        "Open the alert in the upper right corner.",
        "Mở cảnh báo ở góc trên bên phải.",
      ),
      t(
        "Use the new menu because it was designed to be easier.",
        "Dùng trình đơn mới vì nó được thiết kế dễ hơn.",
      ),
    ],
    [
      t(
        "What evidence counts as an assisted success?",
        "Lượt nào được tính là làm xong có trợ giúp?",
      ),
      t(
        "The participant completes the task after a test facilitator tells them what to open.",
        "Người tham gia làm xong sau khi người tổ chức chỉ chỗ cần mở.",
      ),
      t(
        "The participant completes unaided after reading the visible instructions.",
        "Người tham gia tự làm xong sau khi đọc hướng dẫn hiển thị.",
      ),
      t(
        "The participant gives up without seeing the result.",
        "Người tham gia bỏ cuộc trước khi thấy kết quả.",
      ),
      t(
        "The facilitator performs the full task while the participant only watches.",
        "Người tổ chức làm hết, người tham gia chỉ quan sát.",
      ),
    ],
    [
      t(
        "A legacy export and the signed policy show different thresholds. What can the export establish by itself?",
        "Tệp xuất từ hệ thống cũ và quy định đã ký thể hiện hai ngưỡng khác nhau. Tệp xuất tự nó chứng minh được điều gì?",
      ),
      t(
        "What the recorded sample did; it does not by itself authorize the threshold.",
        "Những hồ sơ trong mẫu đã được xử lý thế nào; không chứng minh ngưỡng đó được phép.",
      ),
      t(
        "The threshold that must govern all future cases.",
        "Ngưỡng bắt buộc cho mọi hồ sơ về sau.",
      ),
      t(
        "That the signed rule has automatically been updated.",
        "Quy định đã ký tự động được cập nhật.",
      ),
      t(
        "That there is no need to test the exact boundary.",
        "Không cần thử ở đúng ngưỡng.",
      ),
    ],
    [
      t(
        "Which test can show that an error is usable with just a keyboard?",
        "Ca kiểm nào cho biết người dùng chỉ dùng bàn phím vẫn xử lý được lỗi?",
      ),
      t(
        "On an interactive version, trigger the error, locate it, correct it and submit without a mouse.",
        "Trên bản chạy được, tạo lỗi, tìm chỗ lỗi, sửa và nộp lại mà không dùng chuột.",
      ),
      t(
        "Ask a mouse user whether the error message is red.",
        "Hỏi người dùng chuột thông báo có màu đỏ không.",
      ),
      t(
        "Show a screenshot after somebody else fixes the error.",
        "Cho xem ảnh màn hình sau khi người khác đã sửa lỗi.",
      ),
      t(
        "Measure how long it takes the designer to read the specification.",
        "Đo thời gian người thiết kế đọc đặc tả.",
      ),
    ],
  ],
  validation: [
    [
      t(
        "The live screen behaves exactly as specified, but staff still cannot answer a claimant's basic status question. What needs to be checked again?",
        "Màn hình chạy đúng đặc tả nhưng nhân viên vẫn không trả lời được câu hỏi cơ bản về tình trạng hồ sơ. Cần kiểm lại điều gì?",
      ),
      t(
        "Whether the specified outcome meets the underlying need.",
        "Kết quả đã đặc tả có đáp ứng đúng nhu cầu gốc không.",
      ),
      t(
        "Only whether the screen matches the tested wording.",
        "Chỉ xem màn hình có khớp câu chữ đã kiểm không.",
      ),
      t(
        "Only whether the test execution time was recorded.",
        "Chỉ xem đã ghi giờ chạy thử chưa.",
      ),
      t(
        "Whether more copies of the same report can be filed.",
        "Có thể lưu thêm bản sao của cùng báo cáo không.",
      ),
    ],
    [
      t(
        "A rule changes at and including 300,000 VND. Which case distinguishes the approved rule from a strict 'greater than' implementation?",
        "Quy tắc đổi từ mức 300.000 đồng trở lên. Ca nào phân biệt được quy tắc đó với bản triển khai chỉ xét ‘lớn hơn’?",
      ),
      t(
        "An otherwise eligible claim for exactly 300,000 VND.",
        "Hồ sơ đủ các điều kiện khác, có số tiền đúng 300.000 đồng.",
      ),
      t(
        "An eligible claim far above 300,000 VND.",
        "Hồ sơ đủ điều kiện, có số tiền cao hơn 300.000 đồng nhiều.",
      ),
      t(
        "An unrelated missing-account-number case.",
        "Hồ sơ thiếu số tài khoản ở luồng không liên quan.",
      ),
      t("A visual check of the column title.", "Nhìn xem tiêu đề cột viết gì."),
    ],
    [
      t(
        "A single claim has three independently recorded notice attempts. Which representation preserves enough evidence?",
        "Một hồ sơ có ba lượt thông báo được ghi riêng. Cách lưu nào giữ được đủ bằng chứng?",
      ),
      t(
        "Keep the claim ID and a distinct event ID for each attempt.",
        "Giữ mã hồ sơ và mã sự kiện riêng cho từng lượt.",
      ),
      t(
        "Replace the claim ID each time a notice is retried.",
        "Mỗi lần gửi lại thì thay mã hồ sơ.",
      ),
      t(
        "Keep only the latest notice and discard earlier attempts.",
        "Chỉ giữ lượt mới nhất, bỏ những lượt trước.",
      ),
      t(
        "Turn each notice retry into a different claimant.",
        "Tạo một người nộp mới cho mỗi lượt gửi lại.",
      ),
    ],
    [
      t(
        "A signed decision authorizes testing on five synthetic cases, with no real payments. What may the team do?",
        "Biên bản đã ký cho thử năm hồ sơ giả lập, không chi trả thật. Nhóm được làm gì?",
      ),
      t(
        "Run the defined trial and seek a separate release decision.",
        "Chạy đúng phạm vi thử và xin quyết định riêng trước khi phát hành.",
      ),
      t(
        "Pay the five earliest real claimants.",
        "Chi cho năm người nộp hồ sơ thật sớm nhất.",
      ),
      t(
        "Launch at all locations if the first synthetic case passes.",
        "Mở ở mọi cơ sở nếu ca giả lập đầu tiên đạt.",
      ),
      t(
        "Treat the approval as permission to change the payment policy.",
        "Coi quyết định này là quyền thay đổi quy định chi trả.",
      ),
    ],
    [
      t(
        "A self-approval attempt is refused, but the claimant is sent an 'approved' notice. What is the acceptance result?",
        "Thao tác tự duyệt bị chặn, nhưng người nộp vẫn nhận tin ‘đã duyệt’. Kết luận nghiệm thu là gì?",
      ),
      t(
        "Fail: the prohibited action still caused a success notice.",
        "Không đạt: thao tác bị cấm vẫn làm phát sinh thông báo thành công.",
      ),
      t(
        "Pass: only the on-screen refusal is relevant.",
        "Đạt: chỉ cần màn hình hiện câu từ chối.",
      ),
      t(
        "Pass: a notice is not worth checking if no funds moved.",
        "Đạt: không chi tiền thì không cần kiểm thông báo.",
      ),
      t(
        "Pending until the claimant asks whether the notice is genuine.",
        "Chưa kết luận cho đến khi người nộp hỏi thông báo có thật không.",
      ),
    ],
  ],
} satisfies Record<string, readonly Decision[]>;

const finalDecisions = {
  profession: [
    [
      t(
        "A funder limits a pilot to one location, but stakeholders at three other locations will be affected by any rollout. Who should be consulted before drafting rollout requirements?",
        "Bên cấp kinh phí chỉ cho thử tại một cơ sở, nhưng nếu mở rộng thì ba cơ sở khác cũng chịu ảnh hưởng. Nên hỏi ai trước khi soạn yêu cầu triển khai rộng?",
      ),
      t(
        "Representatives of the affected locations as well as the decision owner.",
        "Đại diện các cơ sở chịu ảnh hưởng và người có thẩm quyền quyết định.",
      ),
      t(
        "Only the supplier, because they own the design.",
        "Chỉ nhà cung cấp vì họ phụ trách thiết kế.",
      ),
      t(
        "Only the pilot team, because other people did not take part.",
        "Chỉ đội thí điểm vì người khác không tham gia đợt thử.",
      ),
      t(
        "Nobody until every approval is signed.",
        "Không hỏi ai cho đến khi mọi phê duyệt đã ký.",
      ),
    ],
    [
      t(
        "Staff want to eliminate counter visits, but some claimants cannot use the online option. What should the analyst do before recommending closure?",
        "Nhân viên muốn bỏ tiếp nhận tại quầy, nhưng một số người không dùng được kênh trực tuyến. Trước khi đề xuất đóng quầy, cần làm gì?",
      ),
      t(
        "Document the access need, measure which users would be affected, and compare viable alternatives.",
        "Ghi nhu cầu tiếp cận, xác định nhóm chịu ảnh hưởng và so các phương án có thể thực hiện.",
      ),
      t(
        "Assume that all current visitors can switch channels.",
        "Coi mọi người đang đến quầy đều chuyển kênh được.",
      ),
      t(
        "Treat the team's preference as already approved policy.",
        "Coi mong muốn của nhóm là quy định đã duyệt.",
      ),
      t(
        "Define savings before checking access and stop the analysis there.",
        "Ước tính khoản tiết kiệm rồi kết thúc phân tích mà không kiểm khả năng tiếp cận.",
      ),
    ],
    [
      t(
        "A second pilot changes the reporting window from two days to one. What must a fair comparison do?",
        "Đợt thử thứ hai đổi kỳ theo dõi từ hai ngày còn một ngày. Muốn so sánh công bằng, cần làm gì?",
      ),
      t(
        "Use the same observation window in both groups or present them as different measures.",
        "Dùng cùng thời gian theo dõi cho hai nhóm hoặc trình bày là hai chỉ số khác nhau.",
      ),
      t(
        "Compare the raw totals and ignore the change in observation.",
        "So tổng số gốc và bỏ qua thay đổi về kỳ theo dõi.",
      ),
      t(
        "Double every value from the new pilot regardless of how repeat visits occur.",
        "Nhân đôi mọi số của đợt mới, bất kể lượt quay lại diễn ra thế nào.",
      ),
      t(
        "Drop the observation period from the report.",
        "Bỏ thông tin về kỳ theo dõi khỏi báo cáo.",
      ),
    ],
  ],
  elicitation: [
    [
      t(
        "How should an analyst use comments from a focus group when a participant asks whether their experience is common?",
        "Khi một người hỏi trải nghiệm của mình có phổ biến không, nên dùng ý kiến trong nhóm thảo luận thế nào?",
      ),
      t(
        "Use the comments to explain possible experiences and collect separate evidence for frequency.",
        "Dùng ý kiến để hiểu những trải nghiệm có thể gặp, rồi thu thập bằng chứng riêng về tần suất.",
      ),
      t(
        "Count each remark as one independent service incident.",
        "Đếm mỗi phát biểu thành một sự cố riêng của dịch vụ.",
      ),
      t(
        "Report only the first person's view because others may agree with it.",
        "Chỉ báo ý kiến người nói đầu vì người sau có thể đồng tình.",
      ),
      t(
        "Take the most repeated phrase as a population rate.",
        "Dùng câu được nhắc nhiều nhất làm tỷ lệ của toàn bộ người dùng.",
      ),
    ],
    [
      t(
        "An exported field is blank for one eligible case. What wording best preserves uncertainty?",
        "Một trường trong tệp xuất bị trống ở hồ sơ đủ điều kiện. Nên ghi thế nào để không kết luận quá mức?",
      ),
      t(
        "No value appears in this export; check the authoritative record before classifying the outcome.",
        "Tệp xuất không có giá trị; cần đối chiếu sổ gốc trước khi phân loại kết quả.",
      ),
      t(
        "No event happened, since the cell is blank.",
        "Không có sự kiện nào vì ô để trống.",
      ),
      t(
        "All eligible cases were affected in the same way.",
        "Mọi hồ sơ đủ điều kiện đều bị ảnh hưởng giống nhau.",
      ),
      t(
        "Estimate the missing event from the next row and record it as observed.",
        "Ước lượng từ dòng kế tiếp rồi ghi như đã quan sát được.",
      ),
    ],
    [
      t(
        "An interview worksheet includes identifiable records that learners do not need. What should be distributed?",
        "Phiếu phỏng vấn có hồ sơ nhận diện được người thật dù người học không cần thông tin đó. Nên phát tài liệu nào?",
      ),
      t(
        "A synthetic extract or an approved minimized copy with only fields required for the exercise.",
        "Bản giả lập hoặc bản đã được phép lược bớt, chỉ giữ trường cần cho bài tập.",
      ),
      t(
        "The full file with a request not to read the names.",
        "Toàn bộ tệp, kèm lời nhắc không đọc tên.",
      ),
      t(
        "Screenshots of every record pasted into the slides.",
        "Ảnh chụp mọi hồ sơ dán vào bài trình chiếu.",
      ),
      t(
        "A public link to the source and a warning not to share it.",
        "Liên kết công khai tới nguồn, kèm lời nhắc không chia sẻ.",
      ),
    ],
  ],
  prototyping: [
    [
      t(
        "Users recognize a cancellation message on paper. What additional evidence is needed before claiming it works with a screen reader?",
        "Người thử nhận ra thông báo hủy trên mẫu giấy. Cần thêm bằng chứng gì trước khi kết luận trình đọc màn hình sử dụng được thông báo đó?",
      ),
      t(
        "Test the same cancellation and message announcement in a working prototype.",
        "Thử lại thao tác hủy và cách thông báo được đọc trên mẫu chạy được.",
      ),
      t(
        "Ask whether the paper message looks large enough.",
        "Hỏi thông báo trên giấy có đủ to không.",
      ),
      t(
        "Print the wording in a different color.",
        "In thông báo bằng màu khác.",
      ),
      t("Count the number of design versions.", "Đếm số phiên bản thiết kế."),
    ],
    [
      t(
        "The same six people test a second version immediately after being shown how to finish the first. Which claim is not supported by faster completion?",
        "Cùng sáu người thử bản hai ngay sau khi được chỉ cách làm xong bản một. Kết quả nhanh hơn chưa đủ để kết luận điều gì?",
      ),
      t(
        "That first-time users will necessarily be faster on the second version.",
        "Người dùng lần đầu chắc chắn làm nhanh hơn trên bản hai.",
      ),
      t(
        "That these six people completed the second trial more quickly.",
        "Sáu người này làm nhanh hơn ở lượt thử thứ hai.",
      ),
      t(
        "That the trial used the same six people.",
        "Lượt thử dùng cùng sáu người.",
      ),
      t(
        "That the first trial occurred before the second.",
        "Lượt thử thứ nhất diễn ra trước lượt thứ hai.",
      ),
    ],
    [
      t(
        "The paper version shows a clear confirmation, but no retry is represented. What is the next test if repeated submissions matter?",
        "Mẫu giấy có xác nhận rõ nhưng không thể hiện lần gửi lại. Nếu cần xử lý người dùng nộp lặp, nên thử gì tiếp?",
      ),
      t(
        "Use a working prototype to repeat the submission and check for duplicates and the resulting message.",
        "Trên mẫu chạy được, nộp lặp để kiểm có phát sinh bản trùng không và nhận được thông báo gì.",
      ),
      t(
        "Use a larger printout of the first confirmation.",
        "In thông báo xác nhận đầu tiên cỡ lớn hơn.",
      ),
      t(
        "Remove the retry from the scope without a decision.",
        "Bỏ ca nộp lặp khỏi phạm vi mà không xin quyết định.",
      ),
      t(
        "Assume repeated submissions work because initial submission looks clear.",
        "Coi nộp lặp đã xử lý đúng vì xác nhận lần đầu dễ hiểu.",
      ),
    ],
  ],
  validation: [
    [
      t(
        "Three independent checks are required by one rule. Only two have a valid result for the current version. Is the rule fully covered?",
        "Một quy tắc cần ba kiểm tra độc lập. Chỉ hai kiểm tra có kết quả hợp lệ cho bản hiện tại. Quy tắc đã được kiểm đủ chưa?",
      ),
      t(
        "No; obtain the result for the third required check on the current version.",
        "Chưa; cần kết quả của kiểm tra bắt buộc thứ ba trên bản hiện tại.",
      ),
      t(
        "Yes, because two checks are a majority.",
        "Đủ, vì hai kiểm tra đã chiếm đa số.",
      ),
      t(
        "Yes, if both checks that ran passed.",
        "Đủ, nếu cả hai lần chạy đều đạt.",
      ),
      t(
        "No, but remove the remaining check to reach full coverage.",
        "Chưa, nhưng có thể bỏ kiểm tra còn lại để đủ độ bao phủ.",
      ),
    ],
    [
      t(
        "The transition rule applies from 08:00 based on the receipt register. One case has no reliable receipt time. What is an appropriate disposition?",
        "Quy tắc chuyển đổi áp dụng từ 08:00 theo sổ tiếp nhận. Một hồ sơ không có giờ nhận đáng tin cậy. Nên xử lý thế nào?",
      ),
      t(
        "Use the agreed hold and reconciliation route rather than inventing a timestamp.",
        "Dùng luồng tạm giữ và đối chiếu đã chốt, không tự điền giờ.",
      ),
      t(
        "Use the time at which the analyst first views the case.",
        "Lấy giờ người phân tích mở hồ sơ lần đầu.",
      ),
      t(
        "Apply the new version to all such cases without authority.",
        "Tự áp bản mới cho mọi hồ sơ như vậy.",
      ),
      t(
        "Delete the case from both the old and the new queue.",
        "Xóa hồ sơ khỏi cả hàng chờ cũ và mới.",
      ),
    ],
    [
      t(
        "An independent reviewer can see totals for a campus but has not been assigned to a specific claim there. What should the analyst infer about approval rights?",
        "Người xét độc lập xem được số liệu tổng hợp của một cơ sở nhưng không được giao hồ sơ cụ thể ở đó. Có thể suy ra gì về quyền duyệt?",
      ),
      t(
        "Nothing from reporting access alone; check the permission rule for the claim.",
        "Không suy được từ quyền xem báo cáo; cần kiểm quy tắc áp cho hồ sơ đó.",
      ),
      t(
        "The reviewer may approve any case in the campus totals.",
        "Người xét được duyệt mọi hồ sơ nằm trong số liệu cơ sở.",
      ),
      t(
        "Reporting access is the same as assignment to each case.",
        "Có quyền xem báo cáo nghĩa là được giao từng hồ sơ.",
      ),
      t(
        "The reviewer can approve if the claim has a high enough value.",
        "Người xét được duyệt nếu giá trị hồ sơ đủ cao.",
      ),
    ],
  ],
} satisfies Record<keyof typeof decisions, readonly Decision[]>;

export function businessEasyDecision(
  section: string,
  kind: BusinessExam,
  row: ExamRow,
  index: number,
): Choice | undefined {
  if (!Object.hasOwn(decisions, section)) return;
  const variants = (kind === "MIDTERM" ? decisions : finalDecisions)[
    section as keyof typeof decisions
  ];
  const [prompt, answer, ...wrong] = variants[index % variants.length]!;
  return one(
    t(
      `Case ${row.id}, ${row.setting[0]}: ${prompt[0]}`,
      `Ca ${row.id}, ${row.setting[1]}: ${prompt[1]}`,
    ),
    answer,
    ...wrong,
  );
}
