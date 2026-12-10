import { baLesson, baPractice, t } from "./model";

export const changeWorkshop = [
  baLesson({
    key: "reconcile-parallel-edits-and-avoid-stale-approval",
    title: t(
      "Reconcile concurrent edits against the accepted version",
      "Đối chiếu các bản sửa song song với bản đã chấp nhận",
    ),
    minutes: 25,
    concept: t(
      "Two proposals can start from the same baseline but affect interacting requirements. Approving each in isolation may create a contradiction when they are combined. Rebase on the accepted version before a second decision, review interactions, and keep the provenance of both proposals.",
      "Hai đề nghị có thể dựa vào cùng mốc nhưng sửa các yêu cầu tác động qua lại. Duyệt từng bản riêng có thể làm bộ tổng hợp mâu thuẫn. Trước quyết định thứ hai, lấy bản đang được chấp nhận làm mốc mới, xem các phần tương tác và giữ nguồn của cả hai đề nghị.",
    ),
    method: t(
      "Record the starting revision for each proposal. Check what was already approved before composing a new candidate. Show changed meaning, not just changed lines. Test shared scenarios and obtain approval for the merged version when combined behavior changes.",
      "Ghi mỗi đề nghị bắt đầu từ bản nào. Kiểm phần đã duyệt trước khi ghép bản mới. Nêu ý nghĩa đã đổi, không chỉ dòng chữ đã sửa. Thử ca đi qua cả hai phần và xin duyệt bản ghép nếu hành vi chung thay đổi.",
    ),
    worked: t(
      "Change A moves the notice deadline from three working days to two. Change B makes a notice due only after a different supervisor records receipt. Both came from v1.0; A becomes v1.1 first. Applying B's old wording could inadvertently restore three days. Preserve v1.1, draft a combined rule with a clear start event, and test a delayed receipt and a holiday together before recording any new approval.",
      "A rút hạn thông báo từ ba còn hai ngày làm việc. B đổi mốc bắt đầu thành lúc một quản lý khác ghi đã nhận. Cả hai dựa trên v1.0; A được chốt thành v1.1 trước. Dùng nguyên bản chữ cũ của B có thể vô tình trả lại hạn ba ngày. Giữ v1.1, viết chung quy tắc với mốc đầu rõ, rồi thử trường hợp nhận trễ gặp ngày nghỉ trước khi ghi phê duyệt mới.",
    ),
    variation: t(
      "One proposal only changes a screen title and truly does not affect the policy rule. The governance process may allow it to proceed independently once the reviewer confirms there is no shared meaning or dependency.",
      "Một đề nghị chỉ đổi tiêu đề màn hình và thật sự không chạm quy tắc chính sách. Có thể xử lý riêng theo quy trình quản lý sau khi xác nhận không có nghĩa hoặc phụ thuộc chung.",
    ),
    practice: [
      t(
        "After v2.0 limits refunds to active members, an older pending draft adds a new refund channel and uses 'any member'. What must reviewers resolve?",
        "Sau khi v2.0 chỉ cho hội viên đang hoạt động hoàn tiền, bản nháp cũ còn chờ lại thêm kênh mới với chữ ‘mọi hội viên’. Người xem phải làm rõ gì?",
      ),
      t(
        "Keep v2.0 effective. Compare the eligibility wording in the old draft with that baseline, decide whether the channel should obey the active-member rule, and run accepted and inactive cases before approving a combined revision.",
        "Giữ v2.0 hiệu lực. So điều kiện của bản nháp cũ với mốc này, quyết kênh mới có theo quy tắc hội viên đang hoạt động không, rồi thử cả đối tượng hợp lệ và hết hiệu lực trước khi duyệt bản ghép.",
      ),
    ],
    check: [
      t(
        "What should you compare a pending draft against when another change was accepted in the meantime?",
        "Khi đã duyệt một thay đổi khác, đối chiếu bản nháp còn chờ với bản nào?",
      ),
      t(
        "The current accepted baseline, with both proposals and their dependencies visible.",
        "Mốc đang được chấp nhận, có cả hai đề nghị và phụ thuộc liên quan.",
      ),
      t(
        "Only the outdated draft from the day it was written.",
        "Chỉ bản nháp cũ lúc mới viết.",
      ),
      t(
        "Only the newest filename without checking its contents.",
        "Chỉ tên tệp mới nhất, không cần xem nội dung.",
      ),
    ],
  }),
  baLesson({
    key: "trace-and-triage-a-proposal-in-the-register",
    title: t(
      "Audit a proposed change in a requirements register",
      "Rà một đề nghị thay đổi bằng sổ yêu cầu",
    ),
    minutes: 38,
    workshop: true,
    concept: t(
      "A change review uses the currently effective requirement set to identify affected artifacts, then checks whether the proposal has authority and relevant verification evidence. A downstream trace is a candidate impact, not proof that an artifact must change. Unaffected controls still need to be preserved.",
      "Khi xét thay đổi, dùng bộ yêu cầu đang hiệu lực để tìm đầu mục có thể bị ảnh hưởng, rồi kiểm thẩm quyền và bằng chứng cần thiết của bản đề nghị. Thấy một liên kết phía sau nghĩa là cần xem, chưa chứng minh phải sửa mục đó. Điều kiện không liên quan vẫn phải giữ.",
    ),
    method: t(
      "Download [the synthetic register](" +
        baPractice +
        "/requirement-impact-register.csv). Use one row per ID/version; filter to accepted needs and effective artifacts before tracing. `depends_on` names the predecessor. Find direct descendants of R-11, then follow each to its descendants. Keep unrelated N-02 and R-12 visible as controls. Decide what evidence is still needed for the proposed version.",
      "Tải [sổ yêu cầu giả định](" +
        baPractice +
        "/requirement-impact-register.csv). Mỗi dòng là một mã và phiên bản; lọc nhu cầu đã chấp nhận và đầu mục đang hiệu lực trước khi lần. `depends_on` ghi mục đứng trước. Tìm mục phụ thuộc trực tiếp R-11 rồi lần tiếp từ mỗi mục đó. Giữ N-02 và R-12 trong danh sách điều kiện cần bảo toàn dù không phụ thuộc R-11. Quyết còn cần bằng chứng gì cho bản đề nghị.",
    ),
    worked: t(
      "For R-11, direct candidates are R-13, D-09 and T-11. R-13 leads to D-10 and T-13; D-10 leads to T-14. That gives six downstream items to inspect. N-01 is upstream and justifies the notice; T-12 verifies independent approval R-12 and is not a descendant. R-11 v2 is still proposed. The service owner needs holiday and integration results and realistic operating capacity before setting an effective date. Update only the version chosen after sign-off.",
      "Với R-11, các mục trực tiếp cần xem là R-13, D-09 và T-11. Từ R-13 lần đến D-10 và T-13; từ D-10 đến T-14. Có sáu mục phía sau cần xem. N-01 đứng trước và là căn cứ gửi báo. T-12 kiểm duyệt độc lập R-12, không nằm phía sau R-11. R-11 bản 2 vẫn là đề nghị. Người phụ trách cần kết quả qua ngày nghỉ, qua kết nối và công suất thực tế trước khi đặt ngày áp dụng. Chỉ cập nhật phiên bản được chốt.",
    ),
    variation: t(
      "If the integrated calendar already uses a configurable period, T-14 still needs to verify the proposed setting. D-10 might not need a code change. Record ‘checked; no change’ instead of silently dropping that line.",
      "Nếu lịch kết nối đã có cấu hình kỳ hạn, T-14 vẫn phải thử cấu hình đề nghị. Có thể D-10 không phải đổi mã. Ghi ‘đã kiểm, không cần sửa’ thay vì tự bỏ dòng.",
    ),
    practice: [
      t(
        "A different request now proposes removing R-12. State its upstream need and direct test, say whether R-11 is affected on the evidence available, and name the decision owner.",
        "Một đề nghị khác muốn bỏ R-12. Nêu nhu cầu đầu nguồn và ca kiểm trực tiếp, cho biết bằng chứng hiện có có cho thấy ảnh hưởng R-11 không, và ghi người có quyền chốt.",
      ),
      t(
        "R-12 supports N-02, and T-12 verifies it. There is no direct or indirect link to R-11 in this register. Check for undocumented operational dependencies separately. Finance owner must review the control change; do not mark an approval or remove T-12 based on the request alone.",
        "R-12 đáp ứng N-02; T-12 kiểm R-12. Trong sổ không thấy liên kết trực tiếp hay gián tiếp tới R-11. Kiểm riêng nếu còn phụ thuộc nghiệp vụ chưa ghi. Người phụ trách tài chính phải xét đổi điều kiện; chưa đánh dấu duyệt hay xóa T-12 chỉ vì có đề nghị.",
      ),
    ],
    check: [
      t(
        "Who may set the effective version for the notice rule in the worksheet?",
        "Trong bảng, ai có quyền chốt bản quy tắc thông báo có hiệu lực?",
      ),
      t(
        "The service owner after reviewing the impact and evidence.",
        "Người phụ trách dịch vụ sau khi xem tác động và bằng chứng.",
      ),
      t(
        "Whoever names the spreadsheet last.",
        "Ai đặt tên bảng tính sau cùng.",
      ),
      t(
        "The test lead alone, because tests depend on the rule.",
        "Chỉ người phụ trách kiểm thử, vì ca kiểm dùng quy tắc.",
      ),
    ],
  }),
];
