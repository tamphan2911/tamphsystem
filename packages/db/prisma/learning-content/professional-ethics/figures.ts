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
} satisfies Record<string, ReadingFigure>;
