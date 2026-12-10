import { baLesson, t } from "./model";

export const validationSynthesis = [
  baLesson({
    key: "verify-that-a-retry-does-not-create-a-second-business-outcome",
    title: t(
      "Check that a repeated submission does not duplicate the outcome",
      "Kiểm nộp lại không vô tình tạo thêm hồ sơ hay lệnh chi",
    ),
    minutes: 29,
    concept: t(
      "A retry is a new attempt to finish the same intended action after an uncertain response. The service may retain separate attempt evidence while allowing only one durable business outcome. Two identical-looking requests can also be different legitimate cases. The business identity rule must distinguish the two.",
      "Thử lại là làm lại cùng một việc vì chưa biết lần trước có thành công không. Dịch vụ có thể ghi riêng từng lượt nhưng chỉ tạo một kết quả nghiệp vụ bền vững. Hai yêu cầu trông giống nhau cũng có thể là hai hồ sơ hợp lệ khác nhau. Quy tắc nhận diện phải phân biệt được.",
    ),
    method: t(
      "Define the identity of the original request and the allowed repeated action. Test uncertainty after a saved result and before a saved result. Observe both the user message and downstream records. Also test a legitimate second request with its own identity.",
      "Chốt cách nhận diện hồ sơ gốc và thao tác nào được lặp. Thử lúc không rõ kết quả sau khi đã lưu và khi chưa lưu. Xem cả câu báo và bản ghi ở bước sau. Thử thêm một yêu cầu thứ hai hợp lệ có mã riêng.",
    ),
    worked: t(
      "River stores claim Q15 and queues one receipt, but the connection breaks before the claimant sees a confirmation. The claimant retries with the same request reference. The expected result is one claim, one logical receipt, the same receipt reference and two traceable attempts. A separate later claim Q16 for a different trip remains distinct even if it has the same amount.",
      "River lưu hồ sơ Q15 và xếp một thông báo xác nhận vào hàng gửi, nhưng mất kết nối trước lúc người dùng thấy báo. Người dùng gửi lại bằng cùng mã tham chiếu. Kiểm chỉ có một hồ sơ, một xác nhận nghiệp vụ, giữ đúng mã xác nhận và truy được hai lượt. Hồ sơ Q16 cho chuyến khác vẫn là riêng dù số tiền giống nhau.",
    ),
    variation: t(
      "If the first attempt never stored the claim, retry should produce one valid claim rather than none. Separate this scenario from the lost response after a successful save.",
      "Nếu lượt đầu chưa lưu hồ sơ, lượt lại phải tạo đúng một hồ sơ hợp lệ chứ không phải không tạo gì. Tách ca này khỏi mất phản hồi sau khi đã lưu.",
    ),
    practice: [
      t(
        "A retry keeps one claim but queues two payment events. What is the acceptance verdict?",
        "Nộp lại vẫn có một hồ sơ nhưng tạo hai lệnh chi trong hàng. Nghiệm thu thế nào?",
      ),
      t(
        "Fail. The durable side effect duplicated even though the claim table looks correct. Verify one business payment and separately retained attempt evidence after correction.",
        "Không đạt. Tác động nghiệp vụ bị lặp dù bảng hồ sơ nhìn đúng. Sau khi sửa, kiểm chỉ còn một lệnh chi nghiệp vụ và vẫn giữ lịch sử các lượt.",
      ),
    ],
    check: [
      t(
        "What should be counted separately when a request is retried?",
        "Khi gửi lại, cần đếm riêng những gì?",
      ),
      t(
        "Attempts and durable outcomes for the original business request.",
        "Số lượt thử và số kết quả nghiệp vụ của hồ sơ gốc.",
      ),
      t(
        "Every recorded attempt as a new user request.",
        "Mỗi lượt ghi được coi là yêu cầu mới.",
      ),
      t(
        "Only the messages, ignoring financial records.",
        "Chỉ thông báo, bỏ qua sổ chi.",
      ),
    ],
  }),
  baLesson({
    key: "rehearse-a-capstone-decision-with-an-unrelated-sample",
    title: t(
      "Practice a release recommendation without the capstone answers",
      "Tập viết đề xuất phát hành bằng một bộ dữ liệu khác bài cuối khóa",
    ),
    minutes: 38,
    workshop: true,
    concept: t(
      "A defensible recommendation connects evidence, requirements, tests and approval. It distinguishes a missing result from a confirmed breach, and names which evidence can reverse the decision. A passed benefit measure cannot substitute for a mandatory safeguard.",
      "Đề xuất có căn cứ nối bằng chứng, yêu cầu, ca kiểm và phê duyệt. Phải tách thiếu kết quả khỏi vi phạm đã xác nhận, rồi ghi căn cứ nào có thể làm đổi quyết định. Đạt chỉ số lợi ích không thay được điều kiện bắt buộc.",
    ),
    method: t(
      "Start with the applicable policy and the comparison population. Use verified and unknown outcomes to bound the performance rate. Give the decision, accountable role and a focused regression test. Keep all assumptions in a separate sensitivity note.",
      "Bắt đầu từ quy tắc có hiệu lực và nhóm dùng để so. Dùng kết quả đã kiểm và chưa biết để tính khoảng tỷ lệ. Nêu đề xuất, người có quyền quyết và ca hồi quy có mục đích rõ. Ghi giả định trong phần phân tích độ nhạy riêng.",
    ),
    worked: t(
      "A fictional bicycle repair desk requires 75% of 12 due orders to receive a status on time and zero sends of another customer's details. It has eight known on time, two late, two unknown. Its range is 8/12 to 10/12; the target needs nine. One test confirmed an incorrect disclosure. Recommend pausing expansion even if both unknown outcomes become on time. Give the service owner a corrected content requirement, a permission matrix row, and a blocked-view test that also inspects notification history.",
      "Một quầy sửa xe giả lập yêu cầu 75% trong 12 phiếu đến hạn phải nhận báo đúng lúc và không được gửi thông tin của khách khác. Có tám chắc chắn đúng hạn, hai trễ, hai chưa biết. Khoảng 8/12 đến 10/12; cần chín để đạt. Một ca kiểm đã xác nhận lộ sai thông tin. Đề xuất tạm dừng mở rộng dù sau đó hai ca chưa rõ đều đúng hạn. Gửi người phụ trách yêu cầu sửa nội dung, dòng ma trận quyền và ca kiểm bị chặn có xem cả lịch sử thông báo.",
    ),
    variation: t(
      "After correction, the owner verifies that one unknown was on time and the other was late. The metric is now exactly 75%. The owner still needs independent evidence that unauthorized disclosures are blocked before changing the release decision.",
      "Sau sửa, người phụ trách xác minh một ca chưa rõ đúng hạn và ca kia trễ. Chỉ số vừa đúng 75%. Vẫn phải có bằng chứng độc lập đã chặn lộ dữ liệu trái phép trước khi đổi quyết định phát hành.",
    ),
    practice: [
      t(
        "Draft a three-sentence memo giving the present recommendation, one evidence gap and the condition for reconsidering. Then name an ordinary and a negative test.",
        "Viết đề xuất ba câu: nên làm gì hiện tại, còn thiếu bằng chứng nào, khi nào xem lại. Sau đó nêu một ca thường và một ca bị chặn.",
      ),
      t(
        "Hold expansion while the disclosure is unresolved. Recover the unmatched notices and record the complete timing ratio. Ask the owner to reconsider only after the required timing and access tests pass. In the ordinary test an authorized customer sees their own notice; in the negative test an unrelated user sees no restricted data and no incorrect notice is sent.",
        "Tạm dừng mở rộng khi lỗi lộ thông tin chưa được xử lý. Tìm các thông báo chưa ghép và ghi tỷ lệ đúng hạn đủ căn cứ. Xin người có quyền xem lại chỉ khi các ca về thời hạn và quyền truy cập đều đạt. Ca thường cho khách có quyền xem thông báo của mình; ca bị chặn không lộ dữ liệu và không gửi nhầm thông báo.",
      ),
    ],
    check: [
      t(
        "If the timing target later passes, can the unresolved disclosure be ignored?",
        "Nếu sau này đạt thời hạn, có thể bỏ qua lỗi lộ dữ liệu còn mở không?",
      ),
      t(
        "No. The access safeguard requires its own valid evidence.",
        "Không. Điều kiện về quyền truy cập cần bằng chứng đạt riêng.",
      ),
      t("Yes, because one target is enough.", "Có, chỉ cần đạt một chỉ tiêu."),
      t(
        "Yes, if the two unknown cases were on time.",
        "Có, nếu hai ca chưa rõ đều đúng hạn.",
      ),
    ],
  }),
];
