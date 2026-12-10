import { baLesson, chapter, t } from "./model";

export const planningHandover = [
  baLesson({
    key: "use-calibrated-review-samples-without-dropping-critical-checks",
    title: t(
      "Budget review time without skipping high-consequence cases",
      "Xếp giờ rà soát mà không bỏ ca có hậu quả lớn",
    ),
    minutes: 28,
    concept: t(
      "A review plan allocates effort to the artifacts and risks that need an independent look. Sampling can make routine review feasible but cannot replace exhaustive checks where they are mandatory. A review budget should state what can be checked, what remains uncovered and who accepts residual risk.",
      "Kế hoạch rà soát phân công thời gian cho tài liệu và rủi ro cần người độc lập xem. Kiểm theo mẫu giúp phần thông thường vừa giờ công, nhưng không thay được kiểm đủ nếu điều đó bắt buộc. Kế hoạch phải nói kiểm được gì, phần nào còn bỏ ngỏ và ai có quyền chấp nhận rủi ro còn lại.",
    ),
    method: t(
      "Separate mandatory checks from lower-risk sampling. Estimate minutes using a small representative review rather than assuming the fastest item is typical. Reserve time for disputed findings. If capacity is short, ask to defer work or arrange authorized coverage; do not change the criteria in the status report.",
      "Tách kiểm bắt buộc khỏi phần rủi ro thấp có thể lấy mẫu. Ước phút từ một nhóm việc đại diện, không dùng việc nhanh nhất làm chuẩn. Chừa thời gian xử lý kết quả còn tranh cãi. Thiếu công thì xin dời phạm vi hay bổ sung người được phép; không tự đổi tiêu chí khi báo tiến độ.",
    ),
    worked: t(
      "River has 110 minutes for review. There are four mandatory approval rules at 15 minutes each, eight ordinary notice rules at five minutes each, and 20 minutes reserved for resolving disagreements. Checking everything needs 120 minutes. With the reserve intact, all four mandatory checks plus six of the eight ordinary checks fit. If all eight ordinary checks are required in the current scope, ask for ten more minutes or a reviewed schedule change.",
      "River có 110 phút để rà. Bốn quy tắc duyệt bắt buộc cần 15 phút mỗi quy tắc, tám quy tắc thông báo thường cần năm phút mỗi quy tắc và chừa 20 phút xử lý bất đồng. Xem hết cần 120 phút. Giữ dự phòng thì đủ kiểm bốn mục bắt buộc và sáu trong tám mục thường. Nếu phạm vi hiện tại bắt buộc xem cả tám mục thường, xin thêm mười phút hoặc dời lịch theo quyết định đã duyệt.",
    ),
    variation: t(
      "If the first sampled ordinary requirement fails a shared template rule, do not assume the remainder is routine. Expand the review to other requirements using the same template, then re-estimate.",
      "Nếu mục thường được lấy mẫu đầu tiên sai một quy tắc mẫu dùng chung, không coi phần còn lại vẫn đơn giản. Mở rộng sang các yêu cầu dùng cùng mẫu rồi ước lại công.",
    ),
    practice: [
      t(
        "There are three mandatory reviews at 18 minutes each, six routine items at six minutes each and a 12-minute reserve. Calculate the shortage under an 84-minute budget if all items are required.",
        "Có ba mục bắt buộc, mỗi mục 18 phút; sáu mục thường, mỗi mục sáu phút; dự phòng 12 phút. Với 84 phút, thiếu bao nhiêu nếu phải kiểm hết?",
      ),
      t(
        "Required effort is 54 + 36 + 12 = 102 minutes; 18 minutes short. If no routine items may be postponed, request more capacity or a later authorized review slot.",
        "Cần 54 + 36 + 12 = 102 phút, thiếu 18. Nếu không được hoãn mục thường, xin thêm người hoặc một lịch duyệt muộn hơn đã chốt.",
      ),
    ],
    check: [
      t(
        "Which action is sound when there is too little time for an agreed mandatory check?",
        "Khi không đủ thời gian cho một bước kiểm bắt buộc đã chốt, nên làm gì?",
      ),
      t(
        "Keep it mandatory and escalate the capacity or schedule problem.",
        "Giữ yêu cầu bắt buộc và báo vấn đề về giờ công hoặc lịch.",
      ),
      t(
        "Mark it reviewed and sample a different optional check.",
        "Đánh dấu đã xem rồi lấy mẫu một kiểm tra khác không bắt buộc.",
      ),
      t(
        "Remove it quietly from the approved plan.",
        "Tự bỏ khỏi kế hoạch đã duyệt.",
      ),
    ],
  }),
  baLesson({
    key: "plan-who-owns-evidence-after-a-handoff",
    title: t(
      "Specify who accepts the work and maintains its evidence",
      "Chốt ai nhận việc và giữ bằng chứng sau bàn giao",
    ),
    minutes: 29,
    concept: t(
      "A handover transfers responsibility for an agreed piece of work. Sending a file is not a handover by itself: the receiving role needs access, context and permission to act. A transition plan makes the point of transfer, exceptions and evidence obligations visible.",
      "Bàn giao là chuyển trách nhiệm đối với phần việc đã thống nhất. Gửi tệp chưa phải bàn giao: bên nhận cần quyền mở, đủ bối cảnh và thẩm quyền làm tiếp. Kế hoạch chuyển giao ghi rõ lúc đổi người chịu trách nhiệm, ngoại lệ và trách nhiệm giữ bằng chứng.",
    ),
    method: t(
      "Name the sending and receiving roles, the artifact version, acceptance conditions and the temporary owner if acceptance is delayed. Give the incoming owner access and document its duration. Rehearse one ordinary and one unresolved case before treating the transfer as complete.",
      "Ghi vai trò gửi và nhận, phiên bản tài liệu, điều kiện chấp nhận và ai tạm chịu trách nhiệm nếu bên nhận chưa xác nhận. Cấp quyền cho người mới và ghi thời hạn quyền. Diễn thử một ca thường và một ca còn vướng trước khi coi đã bàn giao xong.",
    ),
    reading: chapter(
      13,
      "Roles in delivering requirements",
      t(
        "Identify what the receiving role must be able to do with the requirement package.",
        "Xác định bên nhận phải làm được gì với bộ yêu cầu.",
      ),
      [
        30,
        "Plan Business Analysis Information Management",
        t(
          "Check why approved access and ownership must remain useful after the transfer.",
          "Xem vì sao quyền dùng và người chịu trách nhiệm phải rõ cả sau bàn giao.",
        ),
      ],
    ),
    worked: t(
      "Intake transfers the v3 requirements register to Service Operations after pilot approval. Operations can view the public packet but not the signed change log. Acceptance requires opening both and linking open questions to an owner. Until access is corrected, Intake remains responsible for routing new questions. Sending the packet twice would not fix the inaccessible evidence.",
      "Tiếp nhận bàn giao sổ yêu cầu v3 cho vận hành sau khi duyệt thí điểm. Vận hành mở được bộ tài liệu chung nhưng không mở được nhật ký thay đổi đã ký. Điều kiện nhận là mở được cả hai và gắn các câu còn mở với người phụ trách. Khi chưa sửa quyền, tiếp nhận vẫn chịu trách nhiệm chuyển câu hỏi mới. Gửi lại bộ tài liệu không làm phần bằng chứng thiếu quyền tự mở được.",
    ),
    variation: t(
      "If a contractor maintains a subset, limit access to that subset and keep the responsible service owner named separately. Working access is not authority to revise a policy.",
      "Nếu nhà thầu duy trì một phần, chỉ cấp quyền phần đó và vẫn ghi riêng người phụ trách dịch vụ. Có quyền làm việc với tài liệu không đồng nghĩa được đổi quy định.",
    ),
    practice: [
      t(
        "The receiving team can open the current requirements but not the incident history for a blocking rule. Define a safe interim owner and the evidence that completes the handover.",
        "Bên nhận mở được yêu cầu hiện hành nhưng không mở được lịch sử sự cố của một quy tắc bắt buộc. Nêu ai tạm chịu trách nhiệm và cần bằng chứng gì để hoàn tất bàn giao.",
      ),
      t(
        "Keep the outgoing owner responsible or name an approved backup. Grant the required access, verify the receiving team can trace one relevant incident and obtain recorded acceptance.",
        "Giữ bên giao chịu trách nhiệm hoặc chỉ định người thay đã được chấp thuận. Cấp đúng quyền, kiểm bên nhận truy được một sự cố liên quan và ghi xác nhận đã nhận.",
      ),
    ],
    check: [
      t("What makes a handover complete?", "Khi nào bàn giao mới hoàn tất?"),
      t(
        "The authorized recipient can use the required evidence and accepts responsibility.",
        "Bên nhận có quyền dùng đủ bằng chứng và xác nhận nhận trách nhiệm.",
      ),
      t("The outgoing owner sent an email.", "Bên giao đã gửi email."),
      t(
        "The new team is mentioned in the filename.",
        "Tên nhóm mới có trong tên tệp.",
      ),
    ],
  }),
  baLesson({
    key: "plan-a-deferral-with-an-owner-evidence-and-trigger",
    title: t(
      "Defer a requirement without losing it or breaking the release",
      "Hoãn yêu cầu mà không làm mất đầu việc hay hỏng bản phát hành",
    ),
    minutes: 27,
    concept: t(
      "Deferral changes when a requirement will be considered, not whether it exists. A deferral is defensible if affected dependencies and obligations are understood, the owner agrees to the risk, and an observable trigger brings the item back for review. Not all requirements can be deferred merely to meet a deadline.",
      "Hoãn yêu cầu là đổi lúc xem xét, không phải xóa yêu cầu khỏi kế hoạch. Chỉ nên hoãn khi biết phần phụ thuộc và nghĩa vụ bị tác động, người có quyền chấp nhận rủi ro, và có mốc rõ để đưa việc trở lại. Không phải cứ gần hạn là hoãn được mọi yêu cầu.",
    ),
    method: t(
      "Check mandatory status, supporting dependencies, and populations affected. Define what remains in the release, how users will be served meanwhile, and who monitors any harm. Record the review date or trigger and the evidence needed to revisit the item.",
      "Kiểm mục có bắt buộc không, những gì phụ thuộc và nhóm chịu ảnh hưởng. Ghi phần vẫn đưa vào bản này, cách phục vụ trong thời gian chờ và người theo dõi tác hại. Ghi ngày hoặc điều kiện xem lại, cùng loại bằng chứng cần ở lần sau.",
    ),
    worked: t(
      "River can defer a second reporting filter without affecting routine decisions if the existing channel breakdown remains available. It cannot defer the independent-review requirement and still release approvals that depend on it. The sponsor agrees to revisit the filter after two reporting cycles or three documented requests, whichever comes first. The reporting owner tracks those requests by channel.",
      "River có thể hoãn thêm bộ lọc báo cáo nếu cách tách kênh hiện tại vẫn dùng được và không ảnh hưởng quyết định thường ngày. Không thể hoãn xét độc lập mà vẫn mở các lượt duyệt cần bước này. Người bảo trợ chốt xem lại bộ lọc sau hai kỳ báo cáo hoặc khi có ba đề nghị đã ghi, tùy mốc nào đến trước. Người phụ trách báo cáo đếm đề nghị theo kênh.",
    ),
    variation: t(
      "A convenience feature may become a dependency for another approved workflow. Re-evaluate the deferral when the scope changes instead of assuming the old choice still holds.",
      "Tính năng phụ có thể trở thành đầu vào cần thiết của luồng khác đã duyệt. Nếu phạm vi đổi, kiểm lại việc hoãn, không coi quyết định cũ mặc nhiên vẫn đúng.",
    ),
    practice: [
      t(
        "A new notification language might be deferred, but an affected group cannot use the existing version. What must the analyst check before proposing a later date?",
        "Có thể lùi thêm ngôn ngữ thông báo, nhưng một nhóm không dùng được bản hiện tại. Trước khi đề xuất lùi, cần kiểm gì?",
      ),
      t(
        "Check any mandatory access requirement and whether a usable authorized alternative exists for that group. If not, restrict the release scope or defer the whole dependent change rather than declaring the language optional.",
        "Kiểm yêu cầu tiếp cận bắt buộc và phương án thay được phép dùng cho nhóm đó. Nếu không có cách thay, thu hẹp phạm vi phát hành hoặc hoãn cả thay đổi phụ thuộc, không tự gọi ngôn ngữ là tùy chọn.",
      ),
    ],
    check: [
      t(
        "What keeps a deferred requirement from disappearing?",
        "Điều gì giúp yêu cầu đã hoãn không bị bỏ quên?",
      ),
      t(
        "A named owner, observable trigger and a recorded decision about dependencies.",
        "Có người phụ trách, mốc có thể kiểm và quyết định đã ghi về phần phụ thuộc.",
      ),
      t(
        "A note saying ‘maybe later’ without context.",
        "Dòng ghi ‘có thể làm sau’ không kèm gì.",
      ),
      t("Deleting it from the requirements register.", "Xóa khỏi sổ yêu cầu."),
    ],
  }),
];
