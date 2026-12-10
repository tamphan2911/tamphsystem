import { chapterPractice, p, webLesson, webPractice } from "./model";

const owasp = "https://cheatsheetseries.owasp.org/cheatsheets/";
export const defenseSources = {
  access: owasp + "Authorization_Cheat_Sheet.html",
  output: owasp + "Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
  logging: owasp + "Logging_Cheat_Sheet.html",
  inventory: "https://www.ntia.gov/page/software-bill-materials",
  recovery: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
};

export const defensiveLessons = [
  webLesson({
    key: "identify-what-needs-protection",
    title: p(
      "Assets, roles and risks in a web directory",
      "Tài sản, vai trò và rủi ro của danh mục web",
    ),
    theory: [
      p(
        "An asset is something the service must protect. Confidentiality limits disclosure, integrity concerns trustworthy values, and availability concerns being able to use a service when needed. One problem can affect more than one of these goals.",
        "Tài sản là thứ dịch vụ cần bảo vệ. Tính bí mật giới hạn việc tiết lộ; tính toàn vẹn liên quan đến độ đúng tin cậy của dữ liệu; tính sẵn sàng là khả năng dùng dịch vụ lúc cần. Một sự cố có thể ảnh hưởng nhiều mục tiêu cùng lúc.",
      ),
      p(
        "Inventory data and actions first. The public timetable is meant to be read, but drafts and approval records have a different audience. Identify the actor, action and resource before selecting a control. Classify risks such as an unauthorized change, an accidental publication, and an unavailable page separately.",
        "Trước hết liệt kê dữ liệu và thao tác. Bảng giờ công khai để mọi người đọc, còn bản nháp và hồ sơ duyệt dành cho nhóm khác. Xác định người thực hiện, thao tác và tài nguyên trước khi chọn biện pháp. Tách các rủi ro như thay đổi không được phép, công bố nhầm và trang không dùng được.",
      ),
      p(
        "A symptom does not identify a cause by itself. A missing row can result from a packaging mistake without any intrusion. Record what is observed and apply the verification that distinguishes plausible causes.",
        "Chỉ dấu hiệu chưa xác định được nguyên nhân. Thiếu một hàng có thể do lỗi đóng gói mà không có xâm nhập. Ghi điều quan sát được rồi chọn phép kiểm giúp phân biệt các nguyên nhân khả dĩ.",
      ),
    ],
    source: [
      defenseSources.recovery,
      p(
        "Read the publication overview to see how preparation supports response and recovery.",
        "Đọc giới thiệu tài liệu để xem chuẩn bị hỗ trợ ứng phó và phục hồi ra sao.",
      ),
    ],
    worked: p(
      "In a directory, mistaken changes to hours threaten integrity even though the hours are public. If the service page cannot be reached, that is additionally an availability problem.",
      "Trong danh mục, sửa nhầm giờ làm giảm tính toàn vẹn dù giờ đã công khai. Nếu không mở được trang dịch vụ thì còn có vấn đề về tính sẵn sàng.",
    ),
    contrast: p(
      "A timetable is public by design. Its release approval record does not become public simply because it relates to that timetable.",
      "Bảng giờ công khai theo thiết kế. Hồ sơ duyệt phát hành không tự công khai chỉ vì liên quan đến bảng đó.",
    ),
    practice: [
      p(
        "Classify a lost approved notice, an exposed internal note, and a page unavailable during opening hours. Name the affected asset each time.",
        "Phân loại trường hợp mất thông báo đã duyệt, lộ ghi chú nội bộ và trang không mở được trong giờ làm việc. Nêu tài sản bị ảnh hưởng ở mỗi trường hợp.",
      ),
      p(
        "The approved catalog may have lost integrity; the note lost confidentiality; the page lost availability. Check actual impact before assigning a cause.",
        "Danh mục đã duyệt có thể mất tính toàn vẹn; ghi chú mất tính bí mật; trang mất tính sẵn sàng. Kiểm tác động thực tế trước khi kết luận nguyên nhân.",
      ),
    ],
    check: [
      p(
        "Which property concerns an unauthorized change to a public timetable?",
        "Thuộc tính nào liên quan đến việc sửa bảng giờ công khai khi chưa được phép?",
      ),
      p("Integrity.", "Tính toàn vẹn."),
      p("Only confidentiality.", "Chỉ tính bí mật."),
      p("The page's visual style.", "Kiểu trình bày của trang."),
    ],
    explanation: p(
      "Public information can still require protection against incorrect modification.",
      "Thông tin công khai vẫn cần được bảo vệ khỏi thay đổi sai.",
    ),
  }),
  webLesson({
    key: "review-access-by-actor-action-and-resource",
    title: p(
      "Authentication, authorization and role reviews",
      "Xác thực, phân quyền và rà soát vai trò",
    ),
    theory: [
      p(
        "Authentication establishes who the application recognizes. Authorization decides whether that actor may do a particular operation on a particular resource. A successful sign-in is not a general approval.",
        "Xác thực xác định ứng dụng nhận người dùng là ai. Phân quyền quyết định người đó có được thực hiện một thao tác trên tài nguyên cụ thể không. Đăng nhập thành công không đồng nghĩa được phép làm mọi việc.",
      ),
      p(
        "Use a role table that identifies allowed operations explicitly. In the exercise, readers read published content, editors edit drafts, and publishers approve releases. Deny operations without permission; keep the decision in the receiving application, not just in visible menus.",
        "Dùng bảng vai trò ghi rõ thao tác được phép. Trong bài, người đọc xem nội dung công khai, người biên tập sửa bản nháp và người phát hành duyệt bản đưa lên. Từ chối thao tác không có quyền; ứng dụng nhận yêu cầu phải quyết định, không chỉ dựa vào menu nhìn thấy.",
      ),
      p(
        "A role title does not necessarily imply access to every record. Review resource scope and whether permission is still needed after a person changes responsibilities. Use only the fictional roles in this exercise.",
        "Tên vai trò không nhất thiết cho quyền trên mọi bản ghi. Kiểm phạm vi tài nguyên và xem có còn cần quyền khi người dùng đổi nhiệm vụ không. Bài chỉ dùng vai trò giả lập.",
      ),
    ],
    source: [
      defenseSources.access,
      p(
        "Read least privilege, deny by default, and checking permissions on each request.",
        "Đọc nguyên tắc quyền tối thiểu, từ chối mặc định và kiểm quyền cho từng yêu cầu.",
      ),
    ],
    worked: p(
      "The synthetic log shows a reader's edit-draft request was denied. That decision agrees with the role table; it does not by itself establish why the reader requested editing or prove all other decisions are correct.",
      "Nhật ký giả lập ghi yêu cầu sửa nháp của người đọc bị từ chối. Kết quả đúng với bảng quyền; riêng dòng đó không cho biết vì sao họ yêu cầu sửa hay mọi quyết định khác có đúng không.",
    ),
    contrast: p(
      "Removing an Edit button can improve usability, but permission still must be decided where the action is received.",
      "Ẩn nút Sửa có thể làm giao diện dễ dùng hơn, nhưng quyền vẫn phải được quyết định tại nơi tiếp nhận thao tác.",
    ),
    practice: [
      p(
        "Fill a three-role table for view published, edit draft, and approve release. State which operation the editor may perform and which release operation needs a publisher.",
        "Lập bảng ba vai trò cho xem bản công khai, sửa nháp và duyệt phát hành. Nêu người biên tập được làm gì và thao tác phát hành nào cần người có quyền phát hành.",
      ),
      p(
        "The stated explicit grants are reader/view published, editor/edit draft, and publisher/approve release. Distinct additional grants, if needed, must be documented rather than assumed.",
        "Các quyền được nêu là người đọc xem bản công khai, người biên tập sửa nháp và người phát hành duyệt. Nếu cần quyền khác, phải ghi rõ thay vì suy ra.",
      ),
    ],
    check: [
      p(
        "Does a recognized editor automatically have publishing rights?",
        "Người biên tập đã xác thực có tự được quyền phát hành không?",
      ),
      p(
        "No; check the specific approval grant.",
        "Không; kiểm quyền duyệt cụ thể.",
      ),
      p(
        "Yes; sign-in establishes all rights.",
        "Có; đăng nhập thiết lập mọi quyền.",
      ),
      p("Yes if the editor sees a menu.", "Có nếu người đó thấy menu."),
    ],
    explanation: p(
      "Identity and permission are separate decisions.",
      "Xác định danh tính và quyết định quyền là hai việc khác nhau.",
    ),
  }),
  webLesson({
    key: "keep-data-out-of-output-structure",
    title: p(
      "Output contexts and intentionally rendered text",
      "Ngữ cảnh đầu ra và dữ liệu hiển thị dưới dạng chữ",
    ),
    theory: [
      p(
        "The browser interprets output according to where it appears. Text in a notice, an attribute value and a URL are not the same context. The application should decide which fields may affect structure or navigation.",
        "Trình duyệt hiểu đầu ra theo vị trí sử dụng. Chữ thông báo, giá trị thuộc tính và URL không cùng ngữ cảnh. Ứng dụng cần chỉ rõ trường nào được ảnh hưởng đến cấu trúc hoặc điều hướng.",
      ),
      p(
        "Use the API appropriate to the intended output. In the notices lab, construct each list element and assign its label with textContent. A legitimate link should instead be built explicitly from an allowed destination and a separate label.",
        "Dùng API phù hợp với đầu ra mong muốn. Trong bài thông báo, tự tạo mục danh sách rồi gán nhãn bằng textContent. Nếu cần liên kết, tạo liên kết tường minh từ đích được phép và nhãn riêng.",
      ),
      p(
        "Valid JSON alone does not decide how text should be displayed. Keep parsing, application checks and rendering separate. Test what is displayed using ordinary fixture labels and verify that the number and roles of elements stay as intended.",
        "JSON đúng cú pháp không quyết định chữ nên hiện thế nào. Tách bước đọc, kiểm dữ liệu và hiển thị. Dùng nhãn thông thường trong tệp thử để kiểm chữ hiện đúng và số lượng, vai trò phần tử không đổi ngoài dự kiến.",
      ),
    ],
    source: [
      defenseSources.output,
      p(
        "Read the section on safe sinks and distinguish a text output from other contexts.",
        "Đọc phần API đầu ra an toàn và phân biệt đầu ra chữ với ngữ cảnh khác.",
      ),
    ],
    worked: p(
      "The directory creates one li for each notice and writes the room and label as text. The record cannot choose the element type. In the same locale, equivalent JSON and XML render identical text.",
      "Danh mục tạo một li cho mỗi thông báo rồi ghi phòng và nhãn dưới dạng chữ. Bản ghi không chọn được loại phần tử. Ở cùng ngôn ngữ, JSON và XML tương đương hiện chữ giống nhau.",
    ),
    contrast: p(
      "A design that expects a link to the directory should not repurpose a free-text notice as the link destination.",
      "Nếu cần liên kết đến danh mục, không nên lấy thông báo tự do làm địa chỉ đích.",
    ),
    practice: [
      p(
        "Trace ID, label, and room through the notice renderer. Identify which source fields become visible and which should not determine the element's type.",
        "Lần theo mã, nhãn và phòng trong bước hiển thị. Nêu trường nào xuất hiện và trường nào không quyết định loại phần tử.",
      ),
      p(
        "The room and localized label become text. The program selects li. The displayed source values do not control the DOM structure.",
        "Phòng và nhãn theo ngôn ngữ trở thành chữ. Chương trình chọn li. Giá trị hiển thị không quyết định cấu trúc DOM.",
      ),
    ],
    check: [
      p(
        "Which operation matches a user-facing label that should remain ordinary text?",
        "Thao tác nào phù hợp với nhãn cần giữ là văn bản thông thường?",
      ),
      p(
        "Assign it as textContent in an element the application created.",
        "Gán qua textContent trong phần tử do ứng dụng tạo.",
      ),
      p(
        "Treat it as a destination URL by default.",
        "Mặc định dùng làm URL đích.",
      ),
      p(
        "Infer a new element type from the label.",
        "Suy ra loại phần tử mới từ nhãn.",
      ),
    ],
    explanation: p(
      "An explicit text API preserves the intended role of the value.",
      "API dành cho chữ giữ đúng vai trò mong muốn của giá trị.",
    ),
  }),
  webLesson({
    key: "keep-a-dependency-and-release-inventory",
    title: p(
      "Dependency inventory and verified updates",
      "Danh mục phụ thuộc và cập nhật có kiểm chứng",
    ),
    theory: [
      p(
        "A dependency inventory records the components a release relies on, their versions and where they came from. Include dependencies brought in indirectly when they are part of the deployed build.",
        "Danh mục phụ thuộc ghi các thành phần bản phát hành cần, phiên bản và nguồn của chúng. Tính cả thành phần được đưa vào gián tiếp nếu có mặt trong bản triển khai.",
      ),
      p(
        "When an update is proposed, identify the affected release, responsible reviewer, and verified replacement. Test representative behavior and a rollback path in a local or designated staging environment before approving it.",
        "Khi đề xuất cập nhật, xác định bản phát hành bị ảnh hưởng, người duyệt và bản thay thế đã kiểm. Thử hành vi đại diện và cách quay lại trong môi trường cục bộ hoặc thử nghiệm được chỉ định trước khi phê duyệt.",
      ),
      p(
        "An inventory is evidence of what is present, not an assurance that every component is acceptable. A successful install is not proof the new build behaves correctly. Separate the build-time tool from what is shipped to users.",
        "Danh mục chứng minh có những gì, không bảo đảm mọi thành phần đều phù hợp. Cài thành công không chứng minh bản dựng mới hoạt động đúng. Tách công cụ dựng bản với thành phần thực sự gửi đến người dùng.",
      ),
    ],
    source: [
      defenseSources.inventory,
      p(
        "Read what an inventory of software components is intended to show.",
        "Đọc danh mục thành phần phần mềm dùng để cho biết điều gì.",
      ),
    ],
    worked: p(
      "A review record lists the directory bundle, its source revision, and the runtime used to check it. A candidate must still pass the timetable, form and keyboard checks before being approved.",
      "Hồ sơ rà soát ghi gói danh mục, phiên bản nguồn và môi trường dùng để kiểm. Bản dự kiến vẫn phải qua kiểm bảng giờ, biểu mẫu và bàn phím trước khi được duyệt.",
    ),
    contrast: p(
      "Removing an unused legacy library also requires verifying that no remaining screen depends on it.",
      "Bỏ thư viện cũ tưởng không dùng cũng cần kiểm không còn màn hình nào phụ thuộc vào nó.",
    ),
    practice: [
      p(
        "Write a three-line inventory for the previous workshops, distinguishing authored files from local runtime tools. Name one check before switching versions.",
        "Viết danh mục ba dòng cho các bài trước, phân biệt tệp tự viết với công cụ chạy trên máy. Nêu một phép kiểm trước khi đổi phiên bản.",
      ),
      p(
        "List the HTML/CSS, JavaScript modules and local runtimes used for tests. Check the same opening and closing intervals, then verify that the HTML fallback still loads.",
        "Liệt kê HTML/CSS, các mô-đun JavaScript và môi trường dùng để kiểm. Thử đúng các mốc mở và đóng rồi kiểm phần HTML dự phòng vẫn hoạt động.",
      ),
    ],
    check: [
      p(
        "What does a successful dependency install establish?",
        "Cài phụ thuộc thành công xác nhận được điều gì?",
      ),
      p(
        "It installed; behavior and rollback still need testing.",
        "Đã cài được; vẫn cần kiểm hành vi và phương án quay lại.",
      ),
      p(
        "The candidate is automatically approved.",
        "Bản dự kiến tự được duyệt.",
      ),
      p("No inventory is needed.", "Không cần danh mục phụ thuộc."),
    ],
    explanation: p(
      "The installation result is distinct from acceptance or recovery evidence.",
      "Kết quả cài đặt khác với bằng chứng chấp nhận hay phục hồi.",
    ),
  }),
  webLesson({
    key: "interpret-an-audit-log-without-guessing-the-cause",
    title: p(
      "Audit events, evidence and escalation",
      "Sự kiện nhật ký, bằng chứng và chuyển cấp",
    ),
    theory: [
      p(
        "An audit event records an observed action and outcome. Useful fields include time, a reference, the role, the action and result. An alert is a prompt to investigate, not proof of a cause or a person's intent.",
        "Sự kiện nhật ký ghi thao tác và kết quả quan sát được. Trường hữu ích gồm thời điểm, mã tham chiếu, vai trò, hành động và kết quả. Cảnh báo là lý do để kiểm tra, không chứng minh nguyên nhân hay ý định của ai.",
      ),
      p(
        "Find the affected record and time window. Keep approved logs accessible only to designated people and record the evidence reference in a short handoff. Avoid recording passwords, tokens and unnecessary personal information.",
        "Xác định bản ghi bị ảnh hưởng và khoảng thời gian. Chỉ cho người được giao truy cập nhật ký đã duyệt, rồi ghi mã bằng chứng trong bản bàn giao ngắn. Không ghi mật khẩu, mã phiên hay thông tin cá nhân không cần thiết.",
      ),
      p(
        "Two nearby events may be unrelated. Distinguish a denied edit from a missing row in a candidate export. Escalate with observed impact, what remains unknown, and who should make the next decision.",
        "Hai sự kiện gần nhau có thể không liên quan. Phân biệt lần sửa bị từ chối với hàng thiếu trong bản xuất dự kiến. Khi chuyển cấp, nêu tác động đã thấy, phần chưa rõ và người cần quyết định tiếp.",
      ),
    ],
    source: [
      defenseSources.logging,
      p(
        "Read the recommended event fields and what should be excluded.",
        "Đọc các trường sự kiện nên ghi và dữ liệu cần loại bỏ.",
      ),
    ],
    worked: p(
      "At 09:02 the log records a denied draft edit, reference edit-18. At 09:04 build-43 shows one of two expected services. Record both events and check the candidate content; do not infer that the denied edit produced the missing row.",
      "09:02 nhật ký ghi một lần sửa nháp bị từ chối, mã edit-18. 09:04 build-43 chỉ có một trong hai dịch vụ. Ghi cả hai rồi kiểm nội dung bản dự kiến, không suy ra lần sửa bị từ chối làm mất hàng.",
    ),
    contrast: p(
      "A missing row verifies a content problem in the checked build, not successful unauthorized access.",
      "Thiếu hàng xác nhận vấn đề nội dung trong bản đã kiểm, không chứng minh có truy cập trái phép thành công.",
    ),
    practice: [
      p(
        "Using the workshop record, write two factual sentences and one open question for the publisher.",
        "Dùng hồ sơ bài thực hành, viết hai câu nêu sự kiện và một câu hỏi còn mở gửi người phát hành.",
      ),
      p(
        "The reader edit was denied. Candidate build-43 had one of two services and was held. Which source change caused the incomplete candidate is still unknown.",
        "Lần sửa của người đọc bị từ chối. Bản build-43 có một trong hai dịch vụ và đã bị dừng. Chưa rõ thay đổi ở nguồn nào làm bản dự kiến thiếu dữ liệu.",
      ),
    ],
    check: [
      p(
        "Which claim is supported by the denied audit event alone?",
        "Chỉ từ dòng nhật ký từ chối, kết luận nào có căn cứ?",
      ),
      p(
        "The logged decision for that request was denial.",
        "Quyết định được ghi cho yêu cầu đó là từ chối.",
      ),
      p(
        "The request successfully modified the directory.",
        "Yêu cầu đã sửa được danh mục.",
      ),
      p(
        "The request caused every later error.",
        "Yêu cầu gây ra mọi lỗi sau đó.",
      ),
    ],
    explanation: p(
      "The recorded outcome does not establish other effects or intentions.",
      "Kết quả đã ghi không xác nhận tác động khác hay ý định.",
    ),
  }),
  webLesson({
    key: "verify-backup-restoration-and-decide-who-signs-off",
    title: p(
      "Backup verification, recovery and release decisions",
      "Kiểm bản sao lưu, phục hồi và quyết định phát hành",
    ),
    theory: [
      p(
        "A backup is a saved copy. Restoration reconstructs a usable copy of the service or its data. Recovery verifies the reconstructed copy, identifies remaining impact, and obtains authorization before users depend on it again.",
        "Bản sao lưu là bản lưu dữ liệu. Khôi phục tái tạo bản có thể dùng của dịch vụ hay dữ liệu. Phục hồi kiểm lại bản tái tạo, xác định tác động còn lại và xin duyệt trước khi người dùng dựa vào nó trở lại.",
      ),
      p(
        "Restore to a separate local copy first. Compare revision and stable IDs, then verify values and acceptance behavior rather than a count alone. Report results as an approval input, not permission granted by the checker itself.",
        "Trước hết khôi phục thành bản cục bộ riêng. So phiên bản và mã ổn định, rồi kiểm giá trị và hành vi chấp nhận thay vì chỉ đếm. Báo kết quả để người phụ trách quyết định; công cụ kiểm không tự cấp quyền phát hành.",
      ),
      p(
        "A recent copy can still be incomplete. A hold is appropriate when expected content is absent or a repaired copy has not been checked. Preserve the available evidence, avoid editing the approved baseline, and record who can authorize a further change.",
        "Bản gần nhất vẫn có thể thiếu dữ liệu. Nên tạm dừng khi thiếu nội dung cần có hoặc bản sửa chưa được kiểm. Giữ bằng chứng hiện có, tránh sửa bản nền đã duyệt và ghi người có quyền quyết định thay đổi tiếp.",
      ),
    ],
    source: [
      defenseSources.recovery,
      p(
        "Review the recovery and communication guidance in the publication.",
        "Xem phần hướng dẫn phục hồi và trao đổi thông tin trong tài liệu.",
      ),
    ],
    worked: p(
      "The candidate has one of two expected service IDs and the wrong release revision. Restore the approved copy into another file, then compare both rooms and hours to the approval snapshot. The authorized publisher decides whether the verified result is sufficient.",
      "Bản dự kiến có một trong hai mã và sai phiên bản phát hành. Khôi phục bản đã duyệt sang tệp khác rồi so phòng, giờ với hồ sơ duyệt. Người có quyền phát hành quyết định bằng chứng đã đủ chưa.",
    ),
    contrast: p(
      "Two rows are not enough: an altered room with the same IDs and count is still a mismatch.",
      "Có hai hàng chưa đủ: phòng đổi dù mã và số hàng giữ nguyên vẫn là sai lệch.",
    ),
    practice: [
      p(
        "Name one thing to preserve, one to check, and one decision owner in a failed local release.",
        "Nêu một thứ cần giữ, một việc cần kiểm và một người quyết định khi phát hành cục bộ thất bại.",
      ),
      p(
        "Preserve approval evidence. Check content in a separate restored copy. Assign the release decision to the publisher.",
        "Giữ hồ sơ duyệt. Kiểm nội dung trong bản phục hồi riêng. Giao quyết định phát hành cho người có quyền phát hành.",
      ),
    ],
    check: [
      p(
        "Does the presence of a backup file prove recovery?",
        "Có tệp sao lưu đã chứng minh phục hồi chưa?",
      ),
      p(
        "No; verify the restored copy against expected content and behavior.",
        "Chưa; cần đối chiếu bản phục hồi với nội dung và hành vi mong đợi.",
      ),
      p(
        "Yes, as long as the name contains backup.",
        "Có nếu tên tệp có chữ backup.",
      ),
      p(
        "Yes if the error message disappears.",
        "Có nếu thông báo lỗi biến mất.",
      ),
    ],
    explanation: p(
      "Availability of a file is not evidence that its contents can restore the expected service.",
      "Có tệp không chứng minh nội dung khôi phục được dịch vụ mong đợi.",
    ),
  }),
];

export const restoreFiles = (lang: "en" | "vi") =>
  [
    "directory-restore-evidence.json",
    "directory-candidate.json",
    "directory-snapshot.json",
    `check-directory-restore${lang === "vi" ? "-vi" : ""}.mjs.txt`,
  ] as const;
const links = (lang: "en" | "vi") =>
  restoreFiles(lang)
    .map((name) => `[${name}](${webPractice}/${name})`)
    .join(" · ");

export const restoreWorkshop = webLesson({
  key: "verify-a-local-directory-restore",
  title: p(
    "Workshop: Verify a restored directory and write a handoff",
    "Thực hành: kiểm bản phục hồi danh mục và viết bàn giao",
  ),
  workshop: true,
  theory: [
    p(
      "Verification compares a specific candidate with independent approved evidence. A matching count is not sufficient when individual service IDs and values matter.",
      "Phép kiểm so một bản dự kiến cụ thể với bằng chứng duyệt độc lập. Số hàng bằng nhau chưa đủ khi từng mã và giá trị dịch vụ đều quan trọng.",
    ),
    p(
      "Run the same checker against the held candidate and a separately restored copy. Record the decision and evidence fields. Deliberately change one ordinary room value in the practice copy to test that the checker is sensitive to content, not only counts.",
      "Chạy cùng bộ kiểm trên bản đang dừng và bản khôi phục riêng. Ghi quyết định và các trường bằng chứng. Thử đổi một mã phòng bình thường trong bản thực hành để kiểm công cụ phát hiện thay đổi nội dung chứ không chỉ đếm.",
    ),
    p(
      "All files are synthetic and local. The checker reads files and reports evidence; it does not deploy, modify logs, change permissions, or approve a release.",
      "Mọi tệp đều là giả lập trên máy. Công cụ chỉ đọc tệp và báo bằng chứng, không triển khai, sửa nhật ký, đổi quyền hay duyệt phát hành.",
    ),
  ],
  source: [
    defenseSources.recovery,
    p(
      "Read how recovery verification informs a release decision.",
      "Đọc cách kết quả kiểm phục hồi hỗ trợ quyết định phát hành.",
    ),
  ],
  worked: p(
    `${links("en")}\n\n1. Put all four files in one local folder and rename the script check-directory-restore.mjs. Run node check-directory-restore.mjs directory-restore-evidence.json directory-candidate.json. Expect HOLD, revisionMatches=false and missingOrChanged containing help-desk.\n2. Make a separate copy of directory-snapshot.json named restored-directory.json; leave the snapshot unchanged. Run the same command with restored-directory.json in place of directory-candidate.json. Expect PASS and empty mismatch lists.\n3. Read the events in the approval file. Record the denied draft edit independently from the incomplete build and identify the release decision owner.`,
    `${links("vi")}\n\n1. Đặt bốn tệp vào cùng thư mục trên máy và đổi tên mã thành check-directory-restore.mjs. Chạy node check-directory-restore.mjs directory-restore-evidence.json directory-candidate.json. Kết quả là HOLD, revisionMatches=false và missingOrChanged có help-desk.\n2. Sao chép directory-snapshot.json thành restored-directory.json riêng và giữ nguyên bản sao lưu. Chạy cùng lệnh, thay directory-candidate.json bằng restored-directory.json. Cần thấy PASS và các danh sách sai lệch rỗng.\n3. Đọc sự kiện trong tệp hồ sơ duyệt. Ghi lần sửa nháp bị từ chối riêng với bản dự kiến thiếu dữ liệu rồi xác định người quyết định phát hành.`,
  ),
  contrast: p(
    "The checker uses the approved revision and the specific service facts; it does not consider a copy correct simply because the JSON file opens.",
    "Công cụ xét phiên bản đã duyệt và thông tin từng dịch vụ; không coi bản sao là đúng chỉ vì mở được JSON.",
  ),
  practice: [
    p(
      'In the separate restored copy only, change the help-desk room from "A2" to "B7". Keep the revision and both rows. Run the checker and explain the result. Restore A2 and verify PASS again. Write a short release handoff with the observed impact, what is unknown, checker output, and the publisher as the decision owner.',
      'Chỉ trong bản phục hồi riêng, đổi phòng quầy hỗ trợ từ "A2" thành "B7". Giữ phiên bản và cả hai hàng. Chạy công cụ rồi giải thích kết quả. Đổi lại A2 và kiểm PASS. Viết bàn giao ngắn gồm tác động quan sát được, phần chưa rõ, kết quả kiểm và người phát hành là người quyết định.',
    ),
    p(
      "The changed copy has revisionMatches=true but is held because help-desk appears in missingOrChanged. Returning to A2 clears the check. The log's denied edit does not establish the cause of the incomplete candidate. The publisher decides after reviewing the evidence.",
      "Bản đã đổi giữ revisionMatches=true nhưng bị dừng vì help-desk có trong missingOrChanged. Trả lại A2 thì phép kiểm đạt. Dòng từ chối sửa không xác định nguyên nhân bản dự kiến bị thiếu. Người phát hành quyết định sau khi xem bằng chứng.",
    ),
  ],
  check: [
    p(
      "What should happen when the restored revision and row count match but a room differs?",
      "Nếu đúng phiên bản và số hàng nhưng lệch phòng thì làm gì?",
    ),
    p(
      "Hold it and identify the changed record.",
      "Tạm dừng và nêu bản ghi đã đổi.",
    ),
    p("Publish it based on the count.", "Phát hành dựa vào số hàng."),
    p(
      "Rewrite the approval to match the altered room.",
      "Sửa hồ sơ duyệt cho khớp phòng đã đổi.",
    ),
  ],
  explanation: p(
    "Matching metadata does not excuse a mismatch in the service users need.",
    "Trùng thông tin chung không bù được sai lệch ở dữ liệu người dùng cần.",
  ),
});

export const defensePractice = chapterPractice(
  "defense-chapter-practice",
  p(
    "Chapter practice: Read defensive evidence",
    "Luyện tập cuối chương: đọc bằng chứng phòng thủ",
  ),
  [
    [
      p(
        "Distinguish the sign-in result from the decision on publishing.",
        "Phân biệt kết quả đăng nhập với quyết định phát hành.",
      ),
      p(
        "Sign-in establishes identity; publishing requires an explicit grant for that action and resource.",
        "Đăng nhập xác định danh tính; phát hành cần quyền rõ cho thao tác và tài nguyên đó.",
      ),
    ],
    [
      p(
        "What can a denied edit followed by a missing row prove?",
        "Một lần sửa bị từ chối và một hàng bị thiếu sau đó chứng minh được gì?",
      ),
      p(
        "They establish two observations, not a causal link. Check the affected candidate separately.",
        "Đó là hai quan sát, chưa có quan hệ nhân quả. Kiểm riêng bản dự kiến bị ảnh hưởng.",
      ),
    ],
    [
      p(
        "Why restore into a separate file before approval?",
        "Vì sao khôi phục sang tệp riêng trước khi duyệt?",
      ),
      p(
        "It preserves the baseline and lets the team verify current content without replacing the reference.",
        "Làm vậy giữ bản nền và cho phép kiểm nội dung hiện tại mà không thay bản tham chiếu.",
      ),
    ],
  ],
  [
    defenseSources.recovery,
    p(
      "Revisit recovery and verified communication",
      "Ôn phục hồi và trao đổi thông tin đã kiểm",
    ),
  ],
);
