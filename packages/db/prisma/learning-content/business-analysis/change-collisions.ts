import { baLesson, chapter, t } from "./model";

export const changeCollisions = [
  baLesson({
    key: "compare-two-proposals-to-the-effective-baseline",
    title: t(
      "Find conflicting changes before either becomes effective",
      "Phát hiện hai đề xuất xung đột trước khi áp dụng",
    ),
    minutes: 28,
    concept: t(
      "A direct conflict changes the same rule in incompatible ways. An indirect conflict changes separate rules that share an outcome, resource or test. Compare each proposed change with the same effective baseline so the difference is not caused by comparing two different versions.",
      "Xung đột trực tiếp là hai đề xuất sửa cùng một quy tắc theo hai cách không thể đồng thời áp dụng. Xung đột gián tiếp xảy ra khi chúng sửa các quy tắc khác nhau nhưng dùng chung đầu ra, nguồn lực hoặc ca kiểm. Hãy so từng đề xuất với cùng bản hiện hành để khỏi nhầm khác biệt giữa hai phiên bản với xung đột thật.",
    ),
    method: t(
      "Write a comparison with baseline, proposal A, proposal B, and combined effect. Use a case both proposals can affect. Record alternatives and ask the authorized owner to pick one. Do not merge policy by choosing the newest file.",
      "Lập bảng gồm bản hiện hành, đề xuất A, đề xuất B và tác động nếu làm cả hai. Dùng một hồ sơ có thể chịu cả hai thay đổi. Ghi các phương án rồi xin người có thẩm quyền chốt, không lấy tệp mới hơn làm quy tắc mặc định.",
    ),
    reading: chapter(
      12,
      "Managing requirements",
      t(
        "Read for impacts beyond the words that were edited.",
        "Đọc để tìm tác động ngoài chỗ vừa sửa câu chữ.",
      ),
      [
        40,
        "Assess Requirement and Design Changes",
        t(
          "List the people and evidence that could show a conflict across workflows.",
          "Liệt kê những người và nguồn bằng chứng có thể chỉ ra xung đột giữa hai luồng xử lý.",
        ),
      ],
    ),
    worked: t(
      "The current baseline starts a two-working-day clock when review is complete. A reduces the time to one working day for telephone claims. B keeps two working days but starts at receipt for every channel. A telephone claim received Tuesday and reviewed Thursday is due Friday under A and Thursday under B, assuming these are all working days. Ask the owner whether one rule takes precedence or whether the service needs different channel rules. If receipt becomes the starting event, check whether zero time remains after a late review.",
      "Bản hiện hành hạn gửi báo là hai ngày làm việc kể từ khi xét xong. A rút còn một ngày làm việc cho hồ sơ qua điện thoại. B giữ hai ngày làm việc nhưng tính từ lúc nhận, áp cho mọi kênh. Hồ sơ điện thoại nhận thứ Ba, xét xong thứ Năm sẽ đến hạn thứ Sáu theo A và thứ Năm theo B, nếu đều là ngày làm việc. Hỏi người có quyền cần ưu tiên quy tắc nào hay tách theo kênh. Nếu tính từ lúc nhận, kiểm xem xét xong muộn có làm hết thời gian gửi báo không.",
    ),
    variation: t(
      "If the owner specifies precedence, test cases covered by both rules, by each rule alone, and by neither. Approval without an overlap case leaves the intended conflict resolution untested.",
      "Nếu người có quyền quy định thứ tự ưu tiên, thử hồ sơ thuộc cả hai, chỉ thuộc từng bên và không thuộc bên nào. Duyệt mà không thử ca chồng lấn thì chưa kiểm được cách xử lý xung đột.",
    ),
    practice: [
      t(
        "A asks to send receipts immediately for express claims; B requires every receipt to wait for document review. A claim is express and awaiting review. State the conflict and what must be decided.",
        "A muốn gửi xác nhận ngay cho hồ sơ ưu tiên; B yêu cầu mọi xác nhận phải đợi xét chứng từ. Một hồ sơ vừa ưu tiên vừa chờ xét. Hãy nêu mâu thuẫn và câu cần xin quyết định.",
      ),
      t(
        "A requires immediate confirmation while B prohibits it until review. Ask whether express claims are an exception, whether distinct notices serve distinct purposes, or whether one proposal should be withdrawn.",
        "A yêu cầu xác nhận ngay, còn B cấm gửi trước khi xét. Xin chốt hồ sơ ưu tiên có phải ngoại lệ không, có cần hai loại thông báo phục vụ hai mục đích khác nhau không, hay phải rút một đề xuất.",
      ),
    ],
    check: [
      t(
        "What proves that two apparently separate requests conflict?",
        "Dấu hiệu nào chứng tỏ hai đề xuất tưởng như riêng lại xung đột?",
      ),
      t(
        "One case falls under both and gets incompatible required results.",
        "Cùng một hồ sơ thuộc cả hai nhưng hai bên đòi kết quả không thể đồng thời đáp ứng.",
      ),
      t(
        "The requests came from different people.",
        "Hai đề xuất do hai người khác nhau gửi.",
      ),
      t("One document has more pages.", "Một tài liệu có nhiều trang hơn."),
    ],
  }),
  baLesson({
    key: "refresh-the-change-analysis-after-a-baseline-update",
    title: t(
      "Reassess a pending request when its baseline changes",
      "Đánh giá lại đề xuất đang chờ khi bản hiện hành thay đổi",
    ),
    minutes: 27,
    concept: t(
      "A change assessment depends on the requirements and operating assumptions in force when it was prepared. If that baseline moves before approval, an estimate or test against the old version may no longer describe the actual difference. The remaining change is what still separates the newly effective version from the desired outcome.",
      "Đánh giá tác động dựa trên bộ yêu cầu và giả định tại lúc đánh giá. Nếu bản hiện hành đổi trước khi duyệt, ước tính hoặc ca kiểm cũ có thể không còn phản ánh đúng phần cần sửa. Phần thay đổi còn lại là khoảng cách giữa bản vừa có hiệu lực với kết quả muốn đạt.",
    ),
    method: t(
      "Keep the original assessment. Compare the original version, new effective version, and proposed outcome. Classify each part as already satisfied, still needed or conflicting. Revisit the effort and test scope, and submit the updated recommendation to the decision owner.",
      "Giữ phiếu đánh giá gốc. Đặt cạnh nhau bản cũ, bản vừa có hiệu lực và kết quả đề xuất. Xếp từng phần vào nhóm đã đáp ứng, còn cần làm hoặc đang xung đột. Xem lại giờ công và các ca cần thử rồi chuyển đề xuất mới cho người có thẩm quyền.",
    ),
    worked: t(
      "C-24 was written against v2 and asks for bilingual receipt text and a ten-minute guarantee. The old estimate was four hours for translation and six for timing. Released v3 already provides the approved bilingual text but guarantees only 20 minutes. Drop the four hours of translation from the remaining scope, keep a language regression check, and re-estimate timing against v3 rather than assuming the earlier six hours still hold.",
      "C-24 lập theo v2, đề nghị xác nhận song ngữ và cam kết gửi trong mười phút. Ước tính cũ là bốn giờ dịch, sáu giờ xử lý thời hạn. Bản v3 đã có nội dung song ngữ được chấp thuận nhưng chỉ cam kết 20 phút. Bỏ bốn giờ dịch khỏi phạm vi còn lại, giữ ca kiểm hai ngôn ngữ và ước tính lại phần thời hạn theo v3, không mặc định vẫn cần đúng sáu giờ.",
    ),
    variation: t(
      "If v3 already promises ten minutes but for a different intake channel, the visible match in wording is insufficient. Compare the population and starting event before closing the work.",
      "Nếu v3 cũng cam kết mười phút nhưng ở kênh tiếp nhận khác, câu chữ giống chưa đủ để đóng việc. So nhóm hồ sơ và mốc bắt đầu trước khi kết luận.",
    ),
    practice: [
      t(
        "A request asks for a separate late-case queue and a weekly count excluding canceled cases. The new version has the separate queue but counts canceled cases. Which work remains?",
        "Đề xuất muốn tách hàng chờ quá hạn và báo tổng theo tuần, không tính hồ sơ hủy. Bản mới đã tách hàng nhưng vẫn đếm hồ sơ hủy. Việc nào còn lại?",
      ),
      t(
        "Keep a regression check for separation; define and estimate the change to weekly reporting. Record which part was already satisfied rather than closing all work.",
        "Giữ ca kiểm hàng chờ vẫn tách; xác định và ước tính việc sửa báo cáo tuần. Ghi phần đã đáp ứng, không đóng toàn bộ đề xuất.",
      ),
    ],
    check: [
      t(
        "Which version should support the revised recommendation?",
        "Đề xuất cập nhật nên dựa vào bản nào?",
      ),
      t(
        "The effective version, with a link to the original assessment.",
        "Bản đang có hiệu lực, kèm liên kết về phiếu đánh giá ban đầu.",
      ),
      t(
        "The oldest draft to avoid redoing the estimate.",
        "Nháp cũ nhất để khỏi tính lại.",
      ),
      t(
        "The version named in the newest filename, even if unapproved.",
        "Bản có tên tệp mới nhất, dù chưa duyệt.",
      ),
    ],
  }),
  baLesson({
    key: "distinguish-a-deployment-rollback-from-business-reversal",
    title: t(
      "Plan what a rollback does and does not undo",
      "Quay về bản trước mà không tự hủy quyết định đã có",
    ),
    minutes: 31,
    concept: t(
      "A deployment rollback restores earlier operating behavior. A business reversal changes an individual outcome such as an approval or payment. These are separate decisions. A stop rule specifies the evidence, threshold and authority that trigger a pause.",
      "Quay về phiên bản trước là khôi phục cách vận hành cũ. Đảo quyết định nghiệp vụ là thay một kết quả đã phát sinh, chẳng hạn quyết định duyệt hay khoản chi. Hai việc cần quyết riêng. Quy tắc dừng nêu chứng cứ, ngưỡng và người có quyền tạm dừng.",
    ),
    method: t(
      "Define who pauses new intake and which fallback handles new cases. Split existing cases into confirmed outcomes, unresolved cases and suspected errors. Preserve identifiers and event history, reconcile each group, and send proposed reversals to the business authority. Verify recovery does not create duplicates.",
      "Chốt ai dừng tiếp nhận và quy trình nào xử lý hồ sơ mới khi quay lại. Tách hồ sơ hiện có thành nhóm đã xác nhận kết quả, chưa xử lý xong và nghi bị sai. Giữ mã cùng lịch sử, đối chiếu từng nhóm và gửi đề nghị đảo quyết định cho người có thẩm quyền. Kiểm khôi phục không sinh thêm bản ghi trùng.",
    ),
    worked: t(
      "After one suspected payout without mandatory review, the owner pauses a 50-case pilot. Twelve payments are confirmed valid, one needs reconciliation, and 37 claims remain unresolved. Keep all 50 IDs and histories. Send only new intake to the approved fallback, leave the 12 valid payments alone, refer the suspicious payment separately, and classify the 37 unresolved claims before resuming them.",
      "Sau một khoản chi nghi chưa qua xét bắt buộc, người phụ trách tạm dừng đợt thử 50 hồ sơ. Có 12 khoản đã xác nhận hợp lệ, một khoản phải đối chiếu và 37 hồ sơ chưa xong. Giữ đủ 50 mã và lịch sử. Hồ sơ mới vào luồng dự phòng đã duyệt; không đụng 12 khoản hợp lệ, xử lý khoản nghi sai riêng và phân loại 37 hồ sơ mở trước khi tiếp tục.",
    ),
    variation: t(
      "A limited pause may be possible when rules allow it and evidence confines the risk to one cohort. Do not infer that other locations are unaffected without checking.",
      "Có thể chỉ dừng một nhóm nếu quy tắc cho phép và bằng chứng khoanh được rủi ro. Không tự kết luận cơ sở khác không bị ảnh hưởng khi chưa kiểm.",
    ),
    practice: [
      t(
        "Twenty cases include four valid payments, one suspected duplicate and fifteen open claims. What is the first action on the suspected duplicate?",
        "Hai mươi hồ sơ gồm bốn khoản chi hợp lệ, một khoản nghi trùng và mười lăm hồ sơ mở. Trước hết làm gì với khoản nghi trùng?",
      ),
      t(
        "Preserve the original record and compare it with the permitted payment ledger. An authorized owner, not the software rollback, decides any recovery.",
        "Giữ bản ghi gốc và đối chiếu với sổ chi được phép dùng. Người có thẩm quyền quyết thu hồi nếu cần; quay lại bản phần mềm không làm việc đó.",
      ),
    ],
    check: [
      t(
        "Does switching to the old workflow automatically reverse prior payments?",
        "Đổi về luồng cũ có tự hủy khoản đã chi không?",
      ),
      t(
        "No. The payments need a separate reconciliation and decision where warranted.",
        "Không. Các khoản chi phải được đối chiếu và quyết riêng nếu cần.",
      ),
      t(
        "Yes, if the old system has no fields for the new records.",
        "Có, nếu hệ thống cũ không có trường lưu bản ghi mới.",
      ),
      t(
        "Yes, if the pilot is marked paused.",
        "Có, nếu đợt thử được đánh dấu tạm dừng.",
      ),
    ],
  }),
];
