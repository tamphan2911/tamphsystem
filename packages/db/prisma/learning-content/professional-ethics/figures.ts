import { node, p, panel, value, type ReadingFigure } from "../lesson-figures/model";
import { ethicsSessionId } from "./model";

export const ethicsFigures = {
  "ethics-obligations": {
    kind: "matrix", inline: true, target: { id: ethicsSessionId("integrity", "standards") },
    title: p("Three sources of obligations answer different questions", "Ba nhóm căn cứ trả lời các câu hỏi khác nhau"),
    caption: p("Record each source and its scope before applying it. These are categories, not steps.", "Ghi từng căn cứ và phạm vi trước khi áp dụng. Đây là các nhóm để so sánh, không phải các bước nối tiếp."),
    corner: p("Source", "Căn cứ"), columns: [p("Scope", "Phạm vi"), p("Evidence to request", "Bằng chứng cần yêu cầu")],
    rows: [
      { label: p("Law", "Pháp luật"), cells: [p("Activity and jurisdiction", "Hoạt động và địa bàn"), p("Current provision and date", "Điều khoản và ngày hiệu lực")] },
      { label: p("Professional code", "Chuẩn mực nghề"), cells: [p("Profession and covered person", "Nghề và người được điều chỉnh"), p("Standard and coverage", "Chuẩn mực và phạm vi")] },
      { label: p("Company policy", "Quy định nội bộ"), cells: [p("Team or role", "Nhóm hoặc vai trò"), p("Version, approval and exception", "Bản áp dụng, phê duyệt và ngoại lệ")] },
    ],
  },
  "ethics-sharing": {
    kind: "flow", inline: true, target: { id: ethicsSessionId("privacy", "responsible-sharing") },
    title: p("An approved handoff begins with the task, not the file", "Bàn giao đúng bắt đầu từ việc cần làm, không từ tệp"),
    caption: p("Every step produces a checkable result for the next step. A rejected scope is not sent.", "Mỗi bước tạo kết quả kiểm chứng được cho bước sau. Phạm vi bị từ chối thì không gửi."),
    steps: [node(p("Specify", "Xác định"), p("Purpose and required fields", "Mục đích và trường cần dùng")), node(p("Approve", "Phê duyệt"), p("Recipient and authority", "Người nhận và căn cứ")), node(p("Grant and verify", "Cấp rồi xác minh"), p("Time-limited access and revocation log", "Quyền có thời hạn và nhật ký thu hồi"))],
  },
  "ethics-fairness-evidence": {
    kind: "plots", inline: true, target: { id: ethicsSessionId("ai", "measurement") },
    title: p("Equal approvals can conceal different error rates", "Tỷ lệ duyệt bằng nhau có thể che chênh lệch sai"),
    caption: p("Synthetic figures. Both groups have 60 approvals per 100 applicants. Among 50 independently qualified people per group, 10 and 20 were rejected. The panels have the same percent scale but different denominators.", "Số liệu giả định. Mỗi nhóm duyệt 60 trên 100 hồ sơ. Trong 50 người đủ điều kiện đã xác minh của mỗi nhóm, 10 và 20 người bị từ chối. Hai biểu đồ dùng cùng thang phần trăm nhưng khác mẫu số."),
    panels: [
      panel([p("Group", "Nhóm"), p("Approvals (%)", "Tỷ lệ duyệt (%)")], { rects: [[0.75, 1.25, 0, 60, 0], [1.75, 2.25, 0, 60, 1]] }, { xDomain: [0.4, 2.6], yDomain: [0, 100], xTicks: [[1, value("A")], [2, value("B")]] }, p("Selection", "Được duyệt"), "bar-chart"),
      panel([p("Group", "Nhóm"), p("False negatives (%)", "Từ chối nhầm (%)")], { rects: [[0.75, 1.25, 0, 20, 0], [1.75, 2.25, 0, 40, 1]] }, { xDomain: [0.4, 2.6], yDomain: [0, 100], xTicks: [[1, value("A")], [2, value("B")]] }, p("Errors among qualified", "Sai trong nhóm đủ điều kiện"), "bar-chart"),
    ],
  },
  "ethics-incident-streams": {
    kind: "branches", inline: true, target: { id: ethicsSessionId("response", "incident") },
    title: p("An incident can trigger parallel workstreams", "Một sự cố có thể cần nhiều đầu việc song song"),
    caption: p("Containment need not wait for legal classification. Restoration alone does not end the other reviews.", "Không cần chờ phân loại pháp lý mới khoanh vùng. Khôi phục riêng lẻ không đóng các việc rà khác."),
    source: node(p("First recorded detection", "Mốc phát hiện đầu tiên"), p("Capture known facts and assign incident leadership.", "Ghi dữ kiện đã biết và giao người điều phối.")),
    branches: [node(p("Contain and verify", "Khoanh vùng và xác minh"), p("Protect service and evidence.", "Bảo vệ dịch vụ và bằng chứng.")), node(p("Assess reporting", "Rà nghĩa vụ báo cáo"), p("Check exact trigger, actor, authority and clock.", "Rà điều kiện, chủ thể, nơi nhận và thời hạn.")), node(p("Plan redress", "Lập phương án khắc phục"), p("Confirm affected transactions and communicate next steps.", "Xác nhận giao dịch bị ảnh hưởng và báo bước tiếp theo."))],
  },
  "ethics-four-lenses": {
    kind: "matrix", inline: true, target: { id: ethicsSessionId("judgment", "lenses") },
    title: p("Four perspectives on the same decision", "Bốn góc nhìn cho cùng một quyết định"),
    caption: p("The lenses are compared side by side; they are not stages or votes.", "So sánh bốn góc nhìn song song, không coi là các bước hay số phiếu."),
    corner: p("Lens", "Góc nhìn"), columns: [p("Question", "Câu hỏi"), p("A useful record", "Bằng chứng nên lưu")],
    rows: [
      { label: p("Consequences", "Hệ quả"), cells: [p("Who gains or bears harm?", "Ai hưởng lợi, ai chịu thiệt?"), p("Affected groups and harm severity", "Nhóm chịu ảnh hưởng và mức độ thiệt hại")] },
      { label: p("Duty", "Nghĩa vụ"), cells: [p("What must not be traded away?", "Điều gì không thể đem đánh đổi?"), p("Scope and source of obligation", "Căn cứ và phạm vi nghĩa vụ")] },
      { label: p("Justice", "Công bằng"), cells: [p("Who can be heard and who is excluded?", "Ai được trình bày, ai bị gạt ra?"), p("Access and appeal checks", "Kiểm tra quyền tiếp cận và khiếu nại")] },
      { label: p("Character", "Phẩm chất nghề"), cells: [p("Could I defend and repeat this?", "Tôi có thể giải thích và lặp lại cách làm này không?"), p("Reasoned decision and oversight", "Giải trình quyết định và giám sát")] },
    ],
  },
  "ethics-role-map": {
    kind: "matrix", inline: true, target: { id: ethicsSessionId("conduct", "perimeter") },
    title: p("The brand does not establish the responsible party", "Không xác định bên chịu trách nhiệm chỉ qua tên thương hiệu"),
    caption: p("Example of a loan referral; check the actual roles for each product.", "Ví dụ về giới thiệu khoản vay; phải kiểm tra vai trò thực tế của từng sản phẩm."),
    corner: p("Activity", "Hoạt động"), columns: [p("Example owner", "Bên thực hiện trong ví dụ"), p("What to inspect", "Hồ sơ đối chiếu")],
    rows: [
      { label: p("Present the offer", "Hiển thị đề nghị"), cells: [p("Referral platform", "Nền tảng giới thiệu"), p("Dated offer screen", "Màn hình có phiên bản và thời điểm")] },
      { label: p("Approve and issue the loan", "Duyệt và cấp khoản vay"), cells: [p("Lender", "Bên cho vay"), p("Agreement and approval log", "Hợp đồng và nhật ký duyệt")] },
      { label: p("Correct a wrongly posted charge", "Sửa khoản thu ghi sai"), cells: [p("Party that posted it", "Bên đã hạch toán khoản thu"), p("Ledger, complaint and correction record", "Sổ, khiếu nại và hồ sơ sửa")] },
    ],
  },
  "ethics-wallet-break": {
    kind: "plots", inline: true, target: { id: ethicsSessionId("payments", "workshop") },
    title: p("Designated funds across two cutoffs", "Tiền trong tài khoản bảo đảm ở hai giờ chốt"),
    caption: p("Fictional values, million VND. Bars show confirmed bank balances; the horizontal reference is the unchanged VND 510 million owed to customers. The later posting does not erase the first snapshot.", "Số liệu giả định, đơn vị triệu đồng. Cột là số dư ngân hàng đã xác nhận; đường ngang là 510 triệu đồng phải trả khách, giả định không đổi. Khoản ghi có sau không xóa được ảnh chốt trước."),
    panels: [panel([p("Cutoff", "Giờ chốt"), p("Million VND", "Triệu đồng")], {
      rects: [[0.75, 1.25, 0, 494, 0], [1.75, 2.25, 0, 514, 1]],
      lines: [{ points: [[0.5, 510], [2.5, 510]], tone: 2, dashed: true }],
    }, { xDomain: [0.5, 2.5], yDomain: [0, 600], xTicks: [[1, value("17:00")], [2, value("17:08")]] }, p("Confirmed balances", "Số dư đã xác nhận"), "bar-chart")],
  },
} satisfies Record<string, ReadingFigure>;
