import { baIntroduction, baLesson, chapter, t } from "./model";
import { changeTrace } from "./change-trace";
import { changeImpact } from "./change-impact";
import { changeWorkshop } from "./change-workshop";
import { changeCollisions } from "./change-collisions";
import { changeDecisions } from "./change-decisions";
import { changeCutoverWorkshop } from "./change-cutover-workshop";
import { changeAdoption } from "./change-adoption";

export const businessChangeControl = {
  key: "change-control",
  title: t(
    "Requirements scope and change control",
    "Phạm vi yêu cầu và kiểm soát thay đổi",
  ),
  lessons: [
    baIntroduction(
      t(
        "When is a requested change actually approved?",
        "Khi nào đề nghị thay đổi thực sự được duyệt?",
      ),
      [
        t(
          "Define what is in scope, deferred, excluded or unresolved.",
          "Xác định phần thuộc phạm vi, phần lùi lại, phần loại và phần còn chưa rõ.",
        ),
        t(
          "Keep stable identifiers and distinguish draft from accepted versions.",
          "Giữ mã ổn định và phân biệt bản nháp với bản đã chấp nhận.",
        ),
        t(
          "Trace effects upstream and downstream before accepting a change.",
          "Lần ngược về căn cứ và lần xuôi đến các phần chịu tác động trước khi duyệt đổi.",
        ),
        t(
          "Record priority, approval authority and effective release.",
          "Ghi ưu tiên, người có quyền duyệt và bản bắt đầu áp dụng.",
        ),
      ],
      t(
        "The River Campus pilot has an approved scope. A department asks to handle claims from a second campus, a supervisor wants to change document checks, and developers discover a mismatch in the test set. The team must distinguish a correction from a new commitment.",
        "Đợt thử ở River đã duyệt phạm vi. Một phòng đề nghị nhận thêm hồ sơ từ cơ sở khác, một quản lý muốn đổi bước kiểm chứng từ, nhóm triển khai lại thấy bộ kiểm thử không khớp. Cần phân biệt sửa cho đúng với việc cam kết làm thêm.",
      ),
      t(
        "Produce a traceable change decision that says exactly what can move to the next version, what stays unaffected, and what still needs verification.",
        "Lập quyết định thay đổi có thể truy lại, ghi chính xác phần nào chuyển sang bản sau, phần nào giữ nguyên và phần nào còn phải kiểm.",
      ),
    ),
    baLesson({
      key: "name-the-scope-and-treatment-of-edge-cases",
      title: t(
        "Write a scope boundary that answers concrete cases",
        "Viết ranh giới phạm vi để xử lý được ca cụ thể",
      ),
      minutes: 26,
      concept: t(
        "Scope defines which actors, outputs, events and scenarios an agreed change covers. In scope is not the same as mandatory for the first release. Deferred means valid but scheduled later; excluded means outside this initiative; unresolved means the team still owes a decision. Explicit boundaries prevent both silent expansion and silent dismissal.",
        "Phạm vi nói rõ thay đổi đã thống nhất bao gồm ai, đầu ra nào, mốc nào và trường hợp nào. Thuộc phạm vi không có nghĩa buộc đưa vào bản đầu. Hoãn là có thể làm nhưng xếp sau; loại là không thuộc việc này; chưa chốt là còn phải ra quyết định. Ranh giới rõ giúp tránh tự thêm cũng như tự gạt bỏ.",
      ),
      method: t(
        "Write the population, start and end events and operating period. Add one included example, one excluded example, and who may decide on an uncertain case. Make exceptions explicit and give each deferred item a next review date or condition.",
        "Ghi nhóm đối tượng, mốc đầu, mốc cuối và thời kỳ áp dụng. Thêm một ví dụ thuộc, một ví dụ ngoài và người có quyền xử lý trường hợp chưa rõ. Ghi ngoại lệ thành dòng riêng; mục hoãn cần có ngày hoặc điều kiện xem lại.",
      ),
      worked: t(
        "Pilot scope: new individual reimbursement requests at the River counter from receipt through the recorded decision notice. Travel advances are outside the pilot; River email intake is valid future scope but deferred until the channel sample is reviewed. Cases already open at cutover are unresolved: the service owner must choose a migration approach before the pilot accepts them. Moving approved payments into the bank ledger is another process, not automatically part of this pilot.",
        "Phạm vi thử: hồ sơ đề nghị hoàn tiền cá nhân mới tại quầy River, từ lúc nhận đến lúc ghi thông báo quyết định. Tạm ứng công tác nằm ngoài. Kênh email River có thể làm sau, hoãn tới khi xem mẫu của kênh này. Hồ sơ còn mở lúc chuyển đổi chưa chốt: người phụ trách dịch vụ phải chọn cách chuyển trước khi nhận vào đợt thử. Chuyển khoản đã duyệt vào sổ ngân hàng là quy trình khác, không tự thuộc đợt thử.",
      ),
      variation: t(
        "A request that arrives at the counter using evidence originally sent by email may still be a counter case if the agreement classifies by first accepted intake event. Record the rule and apply it consistently instead of choosing the result you prefer.",
        "Hồ sơ nộp ở quầy, dùng chứng từ từng gửi email, vẫn có thể là hồ sơ quầy nếu quy tắc xếp theo mốc tiếp nhận hợp lệ đầu tiên. Ghi cách xếp và dùng nhất quán, không chọn theo kết quả mình muốn.",
      ),
      practice: [
        t(
          "The plan covers new weekday appointments at one clinic, from booking to confirmation. Classify requests to move old appointments, add weekend booking after a capacity review, and include billing.",
          "Kế hoạch áp dụng cho lượt đặt mới trong tuần tại một phòng khám, từ đặt đến xác nhận. Xếp loại ba đề nghị: dời lịch cũ, thêm cuối tuần sau khi kiểm công suất, và đưa thanh toán vào.",
        ),
        t(
          "Old appointments are outside the stated new-booking scope unless a migration change is approved. Weekend booking can be recorded as deferred with a capacity gate if the sponsor agrees. Billing lies beyond the decision endpoint and should be considered separately.",
          "Lịch cũ ngoài phạm vi lượt đặt mới trừ khi có duyệt chuyển dữ liệu. Có thể ghi đặt cuối tuần là hoãn chờ kiểm công suất nếu người bảo trợ đồng ý. Thanh toán sau mốc xác nhận nên xem như phạm vi riêng.",
        ),
      ],
      check: [
        t(
          "What is the right state when the team has not decided whether carry-over cases belong?",
          "Nhóm chưa quyết hồ sơ chuyển tiếp có thuộc phạm vi không. Ghi trạng thái nào?",
        ),
        t(
          "Unresolved, with a decision owner and checkpoint.",
          "Chưa chốt, kèm người có quyền và mốc quyết.",
        ),
        t("Approved by default.", "Mặc định đã duyệt."),
        t(
          "Permanently excluded without review.",
          "Loại vĩnh viễn không cần xem.",
        ),
      ],
    }),
    baLesson({
      key: "create-a-baseline-with-stable-requirement-ids",
      title: t(
        "Keep an approved requirements baseline and revision history",
        "Giữ mốc yêu cầu đã duyệt và lịch sử sửa",
      ),
      minutes: 27,
      concept: t(
        "A requirements baseline is an agreed snapshot used for comparison and delivery decisions. A stable identifier tells which requirement is being discussed; a version tells which content was reviewed. Approval of version 1 does not approve an important change in version 2. Baselines are useful in incremental work as well as in linear projects.",
        "Mốc yêu cầu là bộ nội dung đã thống nhất để đối chiếu và triển khai. Mã ổn định cho biết đang nói về yêu cầu nào; phiên bản cho biết nội dung nào đã được xem. Duyệt bản 1 không tự áp dụng cho thay đổi đáng kể ở bản 2. Cả triển khai dần lẫn tuần tự đều có thể dùng mốc.",
      ),
      method: t(
        "Record each requirement's identifier, statement, source, rationale, owner, status, release and acceptance reference. Baseline a dated revision set with an authorized decision. For later edits keep the previous version and the change record. Different descriptions should not share a version label.",
        "Mỗi yêu cầu ghi mã, nội dung, nguồn, lý do, người phụ trách, trạng thái, bản phát hành và mã tiêu chí chấp nhận. Chốt bộ phiên bản theo ngày, có quyết định đúng quyền. Lần sửa sau giữ bản cũ và dòng thay đổi. Nội dung khác thì không dùng chung nhãn phiên bản.",
      ),
      reading: chapter(
        12,
        "Managing requirements",
        t(
          "Compare approval and maintenance in the example.",
          "Phân biệt việc duyệt với việc cập nhật trong ví dụ.",
        ),
        [
          38,
          "Maintain Requirements and Designs",
          t(
            "Identify which requirement properties need to stay traceable after revision.",
            "Chỉ ra thông tin nào của yêu cầu phải truy lại được sau khi sửa.",
          ),
        ],
      ),
      worked: t(
        "`REQ-12 v1.0` requires a notice within one working day of decision and is approved for pilot 1. A draft `v1.1` adds notices if a claim is resubmitted, changing both events and tests. Keep v1.0 as the effective baseline until the authorized owner decides when v1.1 may replace it. In the delivery record, point to the exact accepted version so testers do not silently use a newer draft.",
        "`REQ-12 v1.0` yêu cầu thông báo trong một ngày làm việc từ khi ra quyết định, đã duyệt cho đợt thử 1. Bản nháp `v1.1` thêm thông báo lúc nộp lại, làm đổi mốc sự kiện và ca kiểm. Giữ v1.0 là bản hiệu lực cho tới khi người có quyền quyết bao giờ dùng v1.1. Hồ sơ triển khai phải dẫn đúng bản đã chấp nhận để người kiểm không vô tình dùng nháp mới.",
      ),
      variation: t(
        "A spelling correction to a publicly displayed label may still merit a revision record, but the governing rules can permit a lighter approval. Verify that meaning did not change.",
        "Sửa chính tả trên nhãn có thể vẫn cần ghi phiên bản, nhưng quy trình quản lý có thể cho phép duyệt gọn hơn. Phải kiểm nghĩa không bị đổi.",
      ),
      practice: [
        t(
          "Baseline REQ-17 says 'three working days'. An author changes it to 'three calendar days' but keeps the filename. What must change in the record?",
          "REQ-17 đã chốt ghi ‘ba ngày làm việc’. Người soạn đổi thành ‘ba ngày theo lịch’ nhưng giữ tên tệp. Phải cập nhật gì?",
        ),
        t(
          "Keep REQ-17 but create a new proposed version and change entry. Show the effect on weekends, tests and feasibility. Do not mark the original approval as covering the revised rule.",
          "Giữ mã REQ-17 nhưng tạo bản dự thảo mới và dòng đề nghị thay đổi. Nêu ảnh hưởng cuối tuần, ca kiểm và khả thi. Không lấy lần duyệt cũ cho quy tắc mới.",
        ),
      ],
      check: [
        t(
          "What distinguishes two different approved statements about the same requirement?",
          "Điều gì phân biệt hai nội dung khác đã được duyệt của cùng yêu cầu?",
        ),
        t(
          "Their version and associated decision or effective release.",
          "Phiên bản và quyết định hoặc bản áp dụng tương ứng.",
        ),
        t("The stable identifier alone.", "Chỉ riêng mã ổn định."),
        t("The name of the folder housing both.", "Tên thư mục chứa cả hai."),
      ],
    }),
    ...changeTrace,
    ...changeImpact,
    ...changeCollisions,
    ...changeDecisions,
    ...changeWorkshop,
    changeCutoverWorkshop,
    ...changeAdoption,
  ],
} as const;
