import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { baCourseId, t } from "./model";
import { elicitationEvidenceReview } from "./evidence-review";

type Judgment = readonly [Text, Text, Text, Text, Text];
const methods: readonly Judgment[] = [
  [
    t(
      "Find out whether staff really reopen expired library holds during the evening shift.",
      "Tìm xem ca tối ngoài thực tế có mở lại lượt giữ sách đã hết hạn không.",
    ),
    t(
      "Observe real evening cases with permission.",
      "Quan sát ca tối thật khi được phép.",
    ),
    t(
      "Check time-stamped hold and reopen events for the same cases.",
      "Đối chiếu mốc giữ và mở lại của đúng các lượt đó.",
    ),
    t(
      "Ask the installer to demonstrate an ideal flow.",
      "Nhờ bên cài đặt diễn luồng chuẩn.",
    ),
    t(
      "Count favourable survey replies as actual reopens.",
      "Đếm câu trả lời khảo sát thuận thành lượt mở lại thật.",
    ),
  ],
  [
    t(
      "Find the rule that currently determines which applicants may see a reason for rejection.",
      "Tìm quy định đang quyết định người nộp nào được xem lý do từ chối.",
    ),
    t(
      "Read the version effective for those applicants.",
      "Đọc bản hiệu lực cho nhóm người nộp đó.",
    ),
    t(
      "Ask the policy owner to resolve scope and exceptions.",
      "Hỏi người phụ trách về phạm vi và ngoại lệ.",
    ),
    t(
      "Use the oldest template found in the archive.",
      "Dùng mẫu cũ nhất tìm thấy trong kho.",
    ),
    t(
      "Use a popularity vote to establish the legal meaning.",
      "Bình chọn điều được thích để chốt nghĩa pháp lý.",
    ),
  ],
  [
    t(
      "Learn what people mean when they say the account status label feels misleading.",
      "Tìm hiểu người dùng muốn nói gì khi bảo nhãn trạng thái tài khoản dễ gây nhầm.",
    ),
    t(
      "Run a moderated discussion around neutral examples.",
      "Thảo luận có điều phối với ví dụ trung lập.",
    ),
    t(
      "Keep differing interpretations and their contexts.",
      "Giữ các cách hiểu khác nhau cùng bối cảnh.",
    ),
    t(
      "Report the group as representative without a sampling design.",
      "Báo nhóm đại diện dù chưa thiết kế lấy mẫu.",
    ),
    t(
      "Count word occurrences in the technical log as opinions.",
      "Đếm từ trong sổ kỹ thuật rồi coi là ý kiến.",
    ),
  ],
  [
    t(
      "Make several teams agree what counts as an accepted transfer of a service request.",
      "Làm rõ cùng nhiều nhóm thế nào là đã nhận bàn giao yêu cầu dịch vụ.",
    ),
    t(
      "Facilitate a workshop with both sender and receiver.",
      "Tổ chức buổi làm việc có cả bên gửi và bên nhận.",
    ),
    t(
      "Record any open decision with its authorised owner.",
      "Ghi việc chưa chốt và người có quyền.",
    ),
    t(
      "Ask the team with the most people to decide every policy.",
      "Để nhóm đông nhất quyết mọi chính sách.",
    ),
    t(
      "Treat everyone who attends as an approver.",
      "Coi ai dự họp cũng được duyệt.",
    ),
  ],
  [
    t(
      "Generate possible ways of confirming a booking without directing people to one tool.",
      "Tìm các cách xác nhận lịch mà không hướng người tham gia về một công cụ.",
    ),
    t(
      "Use silent idea generation with a need-focused prompt.",
      "Cho nghĩ riêng trước với đề bài nêu nhu cầu.",
    ),
    t(
      "Evaluate ideas against constraints after generation.",
      "So phương án với ràng buộc sau khi đã thu ý.",
    ),
    t(
      "Ask everyone to defend the proposed vendor first.",
      "Yêu cầu mọi người bảo vệ nhà cung cấp đã đề xuất trước.",
    ),
    t(
      "Call every proposed idea an accepted decision.",
      "Gọi mọi ý được nêu là quyết định đã chấp nhận.",
    ),
  ],
  [
    t(
      "Investigate a disputed reason for the last missed community-shuttle pickup.",
      "Tìm nguyên nhân đang tranh cãi của chuyến xe cộng đồng đón hụt gần nhất.",
    ),
    t(
      "Ask a neutral walk-through of that event.",
      "Hỏi trung lập, kể lại từng bước của lần đó.",
    ),
    t(
      "Probe with the specific time and an exception record.",
      "Hỏi tiếp về giờ cụ thể và bản ghi ngoại lệ.",
    ),
    t(
      "Ask whether the new app was definitely to blame.",
      "Hỏi có đúng ứng dụng mới chắc chắn gây lỗi không.",
    ),
    t(
      "Exclude accounts that conflict with your first hypothesis.",
      "Bỏ lời kể trái giả thuyết đầu tiên.",
    ),
  ],
  [
    t(
      "Check what an external export means by account closure.",
      "Kiểm tệp xuất bên ngoài dùng ‘đóng tài khoản’ với nghĩa nào.",
    ),
    t(
      "Ask both interface owners to define the field and trigger.",
      "Hỏi cả hai bên về định nghĩa trường và mốc kích hoạt.",
    ),
    t(
      "Compare a delayed closure example at both boundaries.",
      "So mẫu đóng bị chậm ở hai đầu trao đổi.",
    ),
    t("Assume names equal meanings.", "Mặc định trùng tên là trùng nghĩa."),
    t(
      "Read only the sender's branding template.",
      "Chỉ đọc mẫu nhận diện phía gửi.",
    ),
  ],
  [
    t(
      "Find how many submitted records in an audited period actually received a receipt.",
      "Tìm số hồ sơ đã nộp trong kỳ rà soát thực sự nhận xác nhận.",
    ),
    t(
      "Match submitted IDs to actual delivery evidence.",
      "Ghép mã đã nộp với bằng chứng giao thật.",
    ),
    t(
      "Report missing or unmatched IDs separately.",
      "Báo riêng mã thiếu hoặc chưa ghép được.",
    ),
    t("Use staff guesses as a count.", "Lấy số nhân viên đoán thành số đếm."),
    t(
      "Count approved templates as acknowledgments.",
      "Đếm biểu mẫu đã duyệt thành xác nhận.",
    ),
  ],
  [
    t(
      "Decide whether last year's training instructions still explain the current accepted routing.",
      "Kiểm chỉ dẫn tập huấn năm trước còn mô tả đúng luồng đã duyệt hiện nay không.",
    ),
    t(
      "Compare document versions and effective dates.",
      "So phiên bản tài liệu và mốc hiệu lực.",
    ),
    t(
      "Check sample cases against the current rule.",
      "Đối chiếu hồ sơ mẫu với quy tắc hiện tại.",
    ),
    t(
      "Treat the earlier training as current simply because someone attended.",
      "Coi tập huấn cũ là quy định hiện hành vì có người từng dự.",
    ),
    t(
      "Discard the current rule if old wording is shorter.",
      "Bỏ quy định mới nếu bản cũ viết gọn hơn.",
    ),
  ],
  [
    t(
      "Estimate how common confusion with a campus form is across channels.",
      "Ước xem việc hiểu nhầm biểu mẫu phổ biến thế nào giữa các kênh.",
    ),
    t(
      "Plan a defined measurement sample across channels.",
      "Lập mẫu đo có định nghĩa rõ ở các kênh.",
    ),
    t(
      "Use focus-group themes to design checks, not estimates.",
      "Dùng chủ đề thảo luận để đặt phép kiểm, không lấy làm ước lượng tỷ lệ.",
    ),
    t(
      "Convert six recruited opinions to a campus-wide rate.",
      "Đổi sáu ý kiến được mời thành tỷ lệ toàn trường.",
    ),
    t(
      "Exclude every channel without accessible data and call the result complete.",
      "Bỏ mọi kênh chưa có dữ liệu rồi gọi là đầy đủ.",
    ),
  ],
];

const confirmations: readonly Judgment[] = [
  [
    t(
      "A notice log proves sending at 09:10; a participant reports seeing it at 14:00.",
      "Sổ cho thấy gửi lúc 09:10; người nhận kể xem lúc 14:00.",
    ),
    t(
      "Treat times as different events until matched.",
      "Coi đây là hai mốc khác nhau đến khi đối chiếu.",
    ),
    t(
      "Find delivery evidence for the same notice ID.",
      "Tìm bằng chứng giao của đúng mã thông báo.",
    ),
    t(
      "Call the participant wrong because the send time was earlier.",
      "Nói người nhận sai vì giờ gửi sớm hơn.",
    ),
    t(
      "Replace the send record with the recalled viewing time.",
      "Thay giờ gửi bằng giờ xem được nhớ lại.",
    ),
  ],
  [
    t(
      "Two departments present the same dashboard sourced from one missing extract.",
      "Hai phòng đưa cùng chỉ số lấy từ một tệp xuất đang thiếu.",
    ),
    t("Record the shared source.", "Ghi hai bên dùng chung nguồn."),
    t(
      "Seek independent evidence for confirmation.",
      "Tìm nguồn độc lập để xác nhận.",
    ),
    t(
      "Count each copy as a new reason to trust the value.",
      "Coi mỗi bản chép là thêm một căn cứ tin số.",
    ),
    t(
      "Ignore the missing extract because the slides match.",
      "Bỏ qua nguồn thiếu vì hai trang trình bày giống nhau.",
    ),
  ],
  [
    t(
      "A customer interview says the field is always blank; the field is filled in an older period only.",
      "Khách nói trường luôn trống; chỉ thấy có nội dung ở kỳ trước.",
    ),
    t(
      "Check current cases using the effective version.",
      "Kiểm hồ sơ hiện tại theo bản có hiệu lực.",
    ),
    t(
      "State which period each claim covers.",
      "Ghi nhận định nào áp dụng cho kỳ nào.",
    ),
    t(
      "Pool both periods and assume no change.",
      "Gộp hai kỳ rồi mặc định không đổi.",
    ),
    t(
      "Change the production rule without confirming the period.",
      "Sửa quy tắc đang chạy khi chưa xác nhận kỳ.",
    ),
  ],
  [
    t(
      "A transfer bundle shows a blank approval note in the export but a signed original is available.",
      "Gói bàn giao có dòng xác nhận trống trong tệp xuất nhưng còn bản gốc đã ký.",
    ),
    t(
      "Distinguish missing export evidence from no original approval.",
      "Tách thiếu bằng chứng trong tệp với chưa duyệt ở bản gốc.",
    ),
    t(
      "Trace how the field was mapped before making a finding.",
      "Lần cách ghép trường trước khi ghi kết luận.",
    ),
    t(
      "Delete the original because the export is blank.",
      "Xóa bản gốc vì tệp xuất trống.",
    ),
    t(
      "Assume all other blanks must have valid originals too.",
      "Mặc định mọi dòng trống khác đều có bản gốc hợp lệ.",
    ),
  ],
  [
    t(
      "Five invitations went to one channel; only two people volunteered and both report that the process is easy.",
      "Mời năm người ở một kênh; chỉ hai người tự tham gia, đều nói dễ.",
    ),
    t(
      "Describe the volunteer sample and its limit.",
      "Nêu mẫu tự nguyện và giới hạn.",
    ),
    t(
      "Include people from underrepresented channels before generalizing.",
      "Bổ sung tiếng nói ở các kênh chưa có trước khi kết luận chung.",
    ),
    t("Report 100% of all customers find it easy.", "Báo 100% khách thấy dễ."),
    t(
      "Record the three nonresponses as agreement.",
      "Tính ba người không trả lời là đồng ý.",
    ),
  ],
  [
    t(
      "The new template distinguishes submitted from saved, but only the design team has seen it.",
      "Mẫu mới tách đã nộp và đã lưu, nhưng chỉ nhóm thiết kế đã xem.",
    ),
    t(
      "Record a design claim, not proven user comprehension.",
      "Ghi ý đồ thiết kế, chưa coi người dùng đã hiểu.",
    ),
    t(
      "Test both states with representative users and neutral tasks.",
      "Thử hai trạng thái với người dùng phù hợp và đề bài trung lập.",
    ),
    t(
      "Approve because the labels differ on screen.",
      "Duyệt vì hai nhãn nhìn khác nhau.",
    ),
    t(
      "Remove draft status from the test set.",
      "Bỏ trạng thái nháp khỏi bộ kiểm.",
    ),
  ],
  [
    t(
      "Interviewees disagree about why appeal cases wait, but records show the same handoff in both accounts.",
      "Người được hỏi nói khác nhau về lý do khiếu nại chờ, nhưng sổ cho thấy cùng một bàn giao.",
    ),
    t(
      "Confirm the shared handoff as far as the source supports it.",
      "Xác nhận mốc chung trong phạm vi nguồn hỗ trợ.",
    ),
    t(
      "Keep both causal hypotheses until another check discriminates them.",
      "Giữ hai giả thuyết nguyên nhân đến khi có cách phân biệt.",
    ),
    t(
      "Choose the more senior person's explanation automatically.",
      "Tự chọn cách giải thích của người chức cao hơn.",
    ),
    t(
      "Report the cause as settled solely by the shared event.",
      "Coi nguyên nhân đã rõ chỉ vì có cùng mốc.",
    ),
  ],
  [
    t(
      "A candidate requires notifications on resubmission; the need was documented, but authority has not accepted the candidate.",
      "Đề xuất yêu cầu gửi báo khi nộp lại; nhu cầu đã ghi nhưng người có quyền chưa duyệt đề xuất.",
    ),
    t(
      "Link the candidate to the documented need.",
      "Nối đề xuất với nhu cầu đã ghi.",
    ),
    t(
      "Keep the candidate proposed until a decision is recorded.",
      "Giữ trạng thái đề xuất đến khi ghi quyết định.",
    ),
    t(
      "Treat evidence of need as a signature.",
      "Coi bằng chứng nhu cầu là chữ ký.",
    ),
    t(
      "Erase the need once a screen has been sketched.",
      "Xóa nhu cầu khi đã vẽ màn hình.",
    ),
  ],
  [
    t(
      "The finance interface accepts amounts but treats one unit as another.",
      "Kết nối tài chính nhận số tiền nhưng hiểu sai đơn vị.",
    ),
    t(
      "Add an explicit unit clause to the interface proposal.",
      "Nêu đơn vị rõ trong đề xuất kết nối.",
    ),
    t(
      "Reconcile one known amount in both systems.",
      "Đối chiếu một số tiền đã biết ở hai hệ thống.",
    ),
    t(
      "Change display text only and assume storage agrees.",
      "Chỉ sửa chữ hiển thị rồi coi dữ liệu lưu đã đúng.",
    ),
    t(
      "Infer correctness because both sides show numbers.",
      "Suy là đúng vì hai phía đều hiển thị số.",
    ),
  ],
  [
    t(
      "The workshop accepted a factual map but did not agree who may override a rejection.",
      "Buổi làm việc chấp nhận sơ đồ hiện trạng nhưng chưa chốt ai được đổi quyết định từ chối.",
    ),
    t(
      "Record the map as confirmed for the observed scope.",
      "Ghi sơ đồ đã xác nhận trong phạm vi quan sát.",
    ),
    t(
      "Assign the unresolved permission to the appropriate authority.",
      "Chuyển quyền còn chưa rõ tới người có thẩm quyền.",
    ),
    t(
      "Treat the factual map as approval of override rights.",
      "Coi duyệt sơ đồ là duyệt quyền đổi quyết định.",
    ),
    t(
      "Delete the disputed path to make the record look complete.",
      "Xóa nhánh đang tranh cãi cho sổ trông đã xong.",
    ),
  ],
];

const domains = [
  t("equipment reservation", "đặt thiết bị"),
  t("access card", "thẻ ra vào"),
  t("library loan", "mượn sách"),
  t("study grant", "hỗ trợ học tập"),
  t("visitor request", "đăng ký khách"),
  t("motor-pool booking", "đặt xe dùng chung"),
  t("community event", "sự kiện cộng đồng"),
  t("travel advance", "tạm ứng công tác"),
  t("studio booking", "đặt phòng thu"),
  t("parking request", "xin chỗ đỗ xe"),
];
const paired = [
  [4, 16, 8, 26],
  [2, 11, 12, 26],
  [10, 28, 13, 21],
  [1, 12, 19, 26],
  [7, 25, 31, 47],
  [17, 29, 4, 12],
  [13, 30, 19, 31],
  [9, 13, 2, 18],
  [20, 27, 25, 44],
  [6, 26, 35, 47],
] as const;
const numeric = paired.map(([ax, ay, bx, by], i) => {
  const a = ay - ax;
  const b = by - bx;
  const mean = (a + b) / 2;
  const val = (n: number) =>
    t(`${n} minutes.`, `${String(n).replace(".", ",")} phút.`);
  return one(
    t(
      `In a ${domains[i]![0]} audit, two matched cases were sent and received at minutes ${ax}→${ay} and ${bx}→${by}. A third has no receipt. What is the mean confirmed wait?`,
      `Khi rà ${domains[i]![1]}, hai hồ sơ ghép được có phút gửi→nhận là ${ax}→${ay} và ${bx}→${by}. Hồ sơ thứ ba thiếu mốc nhận. Chờ trung bình đã xác nhận bao nhiêu?`,
    ),
    val(mean),
    val(Number(((a + b) / 3).toFixed(2))),
    val(a + b),
    val(a),
  );
});

const limits = domains.map((domain, i) => {
  const supposed = 7 + i;
  const actual = 5 + i;
  return both(
    t(
      `In ${domain[0]}, a guide says to confirm within ${supposed} minutes. The only valid matched case took ${actual} minutes; a second case is missing its confirmation time. Select the supported interpretation and next check.`,
      `Với ${domain[1]}, hướng dẫn ghi xác nhận trong ${supposed} phút. Cặp mốc hợp lệ duy nhất chờ ${actual} phút; hồ sơ thứ hai thiếu mốc nhận. Chọn nhận định có căn cứ và bước kiểm tiếp.`,
    ),
    t(
      "Only the matched case demonstrates its observed wait.",
      "Chỉ hồ sơ ghép được cho biết thời gian chờ quan sát.",
    ),
    t(
      "Verify the missing event by original request ID.",
      "Tìm mốc còn thiếu bằng mã yêu cầu gốc.",
    ),
    t(
      "Use the policy target to fill the missing actual event.",
      "Lấy mục tiêu trong hướng dẫn điền vào mốc thực tế thiếu.",
    ),
    t(
      "Treat the missing case as a confirmed zero-minute wait.",
      "Coi hồ sơ thiếu là chờ 0 phút đã được xác nhận.",
    ),
  );
});
const subjectQuestions = methods.map(([p, a, , c, d]) =>
  one(
    t(
      `${p[0]} What is the best starting method?`,
      `${p[1]} Nên bắt đầu bằng cách nào?`,
    ),
    a,
    c,
    d,
    t(
      "Skip evidence and adopt the first proposal.",
      "Bỏ thu bằng chứng và áp dụng đề xuất đầu.",
    ),
  ),
);
const choose = (items: readonly Judgment[]) =>
  items.map(([p, a, b, c, d]) =>
    both(
      t(
        `${p[0]} Select the two defensible actions.`,
        `${p[1]} Chọn hai việc có căn cứ.`,
      ),
      a,
      b,
      c,
      d,
    ),
  );
const observed: Pair[] = methods.slice(0, 6).map(([p, a]) => [p, a]);
const corrections: Pair[] = confirmations.slice(4).map(([p, , b]) => [p, b]);

export function elicitationReview() {
  const id = baCourseId + "-elicitation";
  const pool = analyticsPool(id, {
    easy: [
      { key: "method", cases: subjectQuestions },
      { key: "paired", cases: numeric },
    ],
    medium: [
      { key: "design", cases: choose(methods) },
      { key: "limits", cases: limits },
    ],
    hard: [
      { key: "confirm", cases: choose(confirmations) },
      { key: "contradictions", cases: choose(confirmationCases) },
      { key: "evidence-coverage", cases: elicitationEvidenceReview },
    ],
    match: observed,
    diagnose: corrections,
  });
  return composeAssessment(id + "-review", [pool], "SECTION_REVIEW");
}

const confirmationCases: readonly Judgment[] = [
  [
    t(
      "Survey responders name the freezer as a bottleneck, but logs count items rather than requests.",
      "Người trả lời khảo sát nêu tủ lạnh là chỗ nghẽn, nhưng sổ đếm món chứ không đếm lượt yêu cầu.",
    ),
    t(
      "State the difference in units before comparing evidence.",
      "Nêu khác đơn vị trước khi đối chiếu.",
    ),
    t(
      "Reconstruct a request-level sample or couple the units explicitly.",
      "Dựng lại mẫu theo lượt yêu cầu hoặc ghi rõ cách nối hai đơn vị.",
    ),
    t(
      "Treat one item as one request without checking.",
      "Lấy một món bằng một lượt mà không kiểm.",
    ),
    t(
      "Average the incompatible counts.",
      "Lấy bình quân hai số đếm không cùng đơn vị.",
    ),
  ],
  [
    t(
      "The same customer shares an example in an interview and in a group.",
      "Cùng một khách kể một ví dụ khi phỏng vấn và khi thảo luận.",
    ),
    t("Record the shared origin of the account.", "Ghi hai lời kể cùng nguồn."),
    t(
      "Seek an independently observed case or record.",
      "Tìm ca quan sát hoặc bản ghi độc lập.",
    ),
    t("Double the observed case count.", "Nhân đôi số ca quan sát."),
    t(
      "Treat two ways of hearing it as two independent events.",
      "Coi nghe bằng hai cách là có hai sự kiện độc lập.",
    ),
  ],
  [
    t(
      "The current export only has business-day dates; the analyst wants minute-level delay.",
      "Tệp hiện chỉ có ngày làm việc, người phân tích muốn đo chờ theo phút.",
    ),
    t(
      "Report that the proposed resolution exceeds the source.",
      "Ghi độ chi tiết cần đo vượt dữ liệu nguồn.",
    ),
    t(
      "Seek matched source timestamps before estimating minutes.",
      "Tìm cặp giờ gốc trước khi ước theo phút.",
    ),
    t(
      "Convert dates to midnight and label the result actual.",
      "Chuyển ngày về nửa đêm rồi ghi đó là giờ thật.",
    ),
    t(
      "Use the midpoint of the day for every record and mark it confirmed.",
      "Lấy giữa ngày cho mọi dòng rồi ghi đã xác nhận.",
    ),
  ],
  [
    t(
      "A group agrees that a word is unfamiliar, but proposed replacements mean different actions.",
      "Nhóm đồng ý một từ lạ, nhưng các từ thay thế dẫn hành động khác nhau.",
    ),
    t(
      "Record unfamiliarity without selecting a replacement yet.",
      "Ghi từ khó hiểu, chưa chọn ngay cách thay.",
    ),
    t(
      "Test task behavior with each proposed wording.",
      "Thử hành động thực tế theo từng câu chữ mới.",
    ),
    t("Choose by the longest discussion.", "Chọn theo ý được nói lâu nhất."),
    t(
      "Mark all replacements as identical.",
      "Ghi mọi cách thay đều giống nghĩa.",
    ),
  ],
  [
    t(
      "A liaison says an attachment never arrives; a log shows an upload but no matching delivery event.",
      "Đầu mối nói không nhận được tệp; sổ chỉ có lúc tải lên, chưa thấy giờ giao.",
    ),
    t(
      "Confirm upload separately from delivery.",
      "Xác nhận đã tải riêng với đã giao.",
    ),
    t(
      "Find acceptance or error evidence for the same attachment.",
      "Tìm bằng chứng nhận hoặc lỗi của đúng tệp.",
    ),
    t(
      "Infer delivery because upload completed.",
      "Suy đã giao vì tải lên xong.",
    ),
    t(
      "Erase the upload record because delivery is unknown.",
      "Xóa mốc tải vì chưa rõ giao hay chưa.",
    ),
  ],
  [
    t(
      "Existing documentation states a routine rule and an operator demonstrates an exception.",
      "Tài liệu hiện có ghi quy tắc thường, còn nhân viên diễn một ngoại lệ.",
    ),
    t(
      "Describe the exception with its conditions.",
      "Ghi ngoại lệ cùng điều kiện xuất hiện.",
    ),
    t(
      "Verify whether the exception is allowed or a workaround.",
      "Kiểm ngoại lệ được phép hay là cách xoay xở riêng.",
    ),
    t(
      "Rewrite all routine steps using this one case.",
      "Viết lại mọi bước thường theo một ca.",
    ),
    t(
      "Ignore the exception because a procedure exists.",
      "Bỏ ca ngoại lệ vì đã có quy trình.",
    ),
  ],
  [
    t(
      "An observer was present during low volume; a decision concerns a month-end queue.",
      "Buổi quan sát diễn ra lúc ít hồ sơ; quyết định liên quan hàng chờ cuối tháng.",
    ),
    t(
      "Limit the observed conclusion to the window studied.",
      "Giới hạn kết luận vào kỳ đã xem.",
    ),
    t(
      "Obtain month-end evidence before asserting peak performance.",
      "Thu bằng chứng cuối tháng trước khi nói về cao điểm.",
    ),
    t(
      "Treat sparse activity as proof of peak capacity.",
      "Coi ít việc là bằng chứng đủ công suất cao điểm.",
    ),
    t(
      "Combine a busy-day forecast with observations as if both were actuals.",
      "Gộp dự báo ngày đông với quan sát như thể đều đã xảy ra.",
    ),
  ],
  [
    t(
      "Two offices use ‘received’ for different stages of a paper transfer.",
      "Hai phòng dùng ‘đã nhận’ cho hai bước khác nhau khi bàn giao giấy.",
    ),
    t(
      "Retain both event definitions until reconciled.",
      "Giữ hai định nghĩa sự kiện trước khi đối chiếu.",
    ),
    t(
      "Test a case where the two stages occur at different times.",
      "Kiểm hồ sơ có hai mốc ở hai giờ khác.",
    ),
    t(
      "Overwrite each timestamp with the later value automatically.",
      "Tự ghi đè giờ từng dòng bằng giá trị muộn hơn.",
    ),
    t(
      "Assume the same label implies one event.",
      "Coi cùng nhãn tức là cùng mốc.",
    ),
  ],
  [
    t(
      "A transcript records an analyst's summary but a participant contests what ‘urgent’ means.",
      "Biên bản ghi tóm tắt của người phân tích, nhưng có người phản đối nghĩa của ‘khẩn’.",
    ),
    t(
      "Record the contested wording and its source.",
      "Ghi nguyên điểm tranh cãi và nguồn.",
    ),
    t(
      "Confirm a testable urgency criterion with the appropriate owner.",
      "Chốt tiêu chí khẩn có thể kiểm với người có quyền.",
    ),
    t(
      "Treat the transcript as the final accepted policy.",
      "Coi biên bản là chính sách cuối.",
    ),
    t(
      "Remove the participant's objection from the evidence record.",
      "Xóa ý kiến phản đối khỏi sổ căn cứ.",
    ),
  ],
  [
    t(
      "A matched record is blocked by restricted personal information unrelated to the analysis.",
      "Bản ghi ghép được nhưng có thông tin cá nhân bị hạn chế, không liên quan phân tích.",
    ),
    t(
      "Request only authorised redacted fields needed for the match.",
      "Xin đúng trường được phép, đã bỏ thông tin không cần để ghép.",
    ),
    t(
      "Report an unresolved gap if permitted evidence is insufficient.",
      "Ghi còn thiếu căn cứ nếu nguồn được phép không đủ.",
    ),
    t(
      "Copy every personal field into a public workshop.",
      "Chép mọi trường cá nhân vào buổi làm việc công khai.",
    ),
    t(
      "Invent a replacement case to imply evidence existed.",
      "Tự đặt ca thay để tạo cảm giác có bằng chứng.",
    ),
  ],
];
