import { crowdLesson, t } from "./model";

export const ethicsSource =
  "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_8";

export const readingGovernanceConflicts = crowdLesson({
  key: "separate-platform-incentives-from-campaign-approval",
  title: t(
    "Separate campaign approval from the incentive to sell",
    "Tách việc duyệt chiến dịch khỏi động cơ bán hàng",
  ),
  concept: t(
    "The platform earns a fee when campaigns collect. That can align the platform with organizers who want to reach backers, but can also make a reviewer reluctant to hold a doubtful payout. A conflict of interest is a reason to change who decides and what evidence is required. It is not by itself proof of misconduct.",
    "Nền tảng thu phí khi chiến dịch thu được tiền. Điều đó có thể giúp họ cùng mục tiêu với bên tổ chức, nhưng cũng dễ khiến người duyệt ngại giữ lại khoản chuyển chưa đủ căn cứ. Xung đột lợi ích là lý do để đổi người quyết định và làm rõ bằng chứng cần có, không tự chứng minh đã có sai phạm.",
  ),
  method: t(
    "Foundry, a fictional platform, gives one team a bonus based on completed payouts. The same team is asked to approve an organizer's revised supplier invoice. One member also knows the organizer and has a financial interest in that supplier. Map the decision, the incentive, and an independent control before discussing whether the documents are valid.",
    "Foundry, nền tảng giả định, thưởng một nhóm theo số khoản đã chuyển xong. Chính nhóm đó lại được yêu cầu duyệt hóa đơn nhà cung cấp đã sửa của bên tổ chức. Một thành viên còn quen bên tổ chức và có lợi ích tài chính ở nhà cung cấp. Trước khi bàn hóa đơn đúng hay sai, hãy ghi rõ ai quyết định, có động cơ gì và bước kiểm tra độc lập nào cần làm.",
  ),
  worked: t(
    "| Decision | Conflict | Control in this exercise |\n| --- | --- | --- |\n| Confirm the revised invoice | A participating reviewer benefits from the supplier | Declare and record the interest; exclude that reviewer |\n| Release the payout | The originating team is rewarded for completing payouts | Send the decision to a reviewer not rewarded for the release |\n| Report the outcome | The same group may describe a pending item as completed | Use the ledger state and require a dated approval record |\n\nA declaration makes the conflict visible. It does not make the person independent. Record the supplier evidence checked, the deciding reviewer, and whether the payout was held or authorized.",
    "| Quyết định | Xung đột | Cách kiểm soát trong bài |\n| --- | --- | --- |\n| Xác nhận hóa đơn đã sửa | Người tham gia xét duyệt có lợi ích ở nhà cung cấp | Công khai và lưu lại lợi ích; người đó không tham gia duyệt |\n| Chuyển tiền | Nhóm lập hồ sơ được thưởng khi chuyển xong | Giao quyết định cho người không hưởng thưởng từ khoản chuyển đó |\n| Báo kết quả | Cùng nhóm có thể báo khoản còn chờ là đã hoàn tất | Dùng trạng thái trong sổ và lưu hồ sơ duyệt có ngày |\n\nKhai báo giúp người khác biết có xung đột, không biến người đó thành độc lập. Ghi bằng chứng đã kiểm tra, người ra quyết định và khoản tiền được giữ hay được phép chuyển.",
  ),
  variationTitle: t(
    "Independence is not the same as adding a signature",
    "Thêm chữ ký chưa có nghĩa là kiểm tra độc lập",
  ),
  variation: t(
    "If both required signatures belong to the team that shares the same payout bonus, the second signature may add little independence. A separate reviewer needs access to the underlying evidence, a clear authority to hold the payment and a reason recorded if the decision is overturned.",
    "Nếu cả hai người ký đều thuộc nhóm hưởng cùng khoản thưởng, chữ ký thứ hai có thể không giúp kiểm tra độc lập hơn. Người duyệt riêng cần xem được bằng chứng gốc, có quyền giữ khoản chuyển và phải lưu lý do nếu quyết định bị thay đổi.",
  ),
  practice: [
    t(
      "An independent reviewer finds the invoice valid. Can the conflicted reviewer sign the approval after disclosing the interest? Explain how you would record the decision.",
      "Người kiểm tra độc lập thấy hóa đơn hợp lệ. Người có lợi ích liên quan đã khai báo thì có nên ký duyệt không? Nêu cách ghi hồ sơ.",
    ),
    t(
      "Under the stated control, keep that person out of approval. The independent reviewer can record the verification and approve if the other checks pass; keep the conflict declaration with the record.",
      "Theo quy tắc của bài, người có xung đột không tham gia duyệt. Người độc lập ghi kết quả đối chiếu và có thể duyệt nếu các bước khác đạt; lưu cả bản khai báo trong hồ sơ.",
    ),
  ],
  check: [
    t(
      "Which control addresses the reviewer conflict rather than merely describing it?",
      "Bước nào xử lý xung đột của người duyệt, thay vì chỉ mô tả nó?",
    ),
    t(
      "Have an independent reviewer decide and record the evidence.",
      "Để người độc lập ra quyết định và lưu bằng chứng.",
    ),
    t(
      "Add the conflicted person's disclosure but leave them as sole decider.",
      "Thêm khai báo nhưng vẫn để người có xung đột quyết định một mình.",
    ),
    t(
      "Delete the revised invoice from the record.",
      "Xóa hóa đơn đã sửa khỏi hồ sơ.",
    ),
  ],
  further: t(
    "[Chapter 8: Ethical Considerations in Crowdfunding](" +
      ethicsSource +
      "): Read the discussion of ethical risks for different stakeholders. Identify one incentive that can conflict with a backer's need for reliable information.",
    "[Chương 8: Các vấn đề đạo đức trong gọi vốn cộng đồng](" +
      ethicsSource +
      "): Đọc phần bàn về rủi ro đạo đức đối với các bên (tiếng Anh). Nêu một động cơ có thể đi ngược nhu cầu có thông tin đáng tin của người góp.",
  ),
  minutes: 32,
});
