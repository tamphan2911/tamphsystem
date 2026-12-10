import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { baCourseId, t } from "./model";
import { prototypeMethodReview } from "./prototype-method-review";

type Judgment = readonly [Text, Text, Text, Text, Text];

const trials: readonly Judgment[] = [
  [
    t(
      "A sponsor wants to learn whether people read ‘cleared’ as money already received.",
      "Người bảo trợ muốn biết người dùng có hiểu ‘đã thông qua’ là tiền đã về không.",
    ),
    t(
      "Use a small label-comprehension task.",
      "Thử đọc hiểu nhãn với đề bài ngắn.",
    ),
    t(
      "Ask participants what they would do next without coaching.",
      "Hỏi người thử sẽ làm gì tiếp mà không gợi ý.",
    ),
    t(
      "Run a network load test as the only evidence.",
      "Chỉ kiểm tải đường truyền.",
    ),
    t(
      "Assume the word is clear because the team wrote it.",
      "Coi từ rõ vì nhóm tự viết.",
    ),
  ],
  [
    t(
      "An analyst needs to know whether the receiving system acknowledges 30 concurrent updates.",
      "Cần biết hệ thống nhận có xác nhận được 30 lượt cập nhật đồng thời không.",
    ),
    t(
      "Use an authorised integration trial with synthetic records.",
      "Thử kết nối được phép với hồ sơ giả định.",
    ),
    t(
      "Predefine the workload, cutoff and acceptable outcomes.",
      "Định trước tải, mốc chốt và kết quả chấp nhận.",
    ),
    t(
      "Ask six people to look at a paper confirmation.",
      "Cho sáu người xem xác nhận trên giấy.",
    ),
    t(
      "Assume status text shows real queue capacity.",
      "Coi chữ trạng thái cho biết công suất thật.",
    ),
  ],
  [
    t(
      "A participant reaches the right page only after the facilitator names the button.",
      "Người thử tới đúng trang sau khi người dẫn nêu tên nút.",
    ),
    t(
      "Record a supported success after assistance.",
      "Ghi đạt sau khi có trợ giúp.",
    ),
    t(
      "Retest discovery without naming the control.",
      "Thử lại khả năng tự tìm mà không nêu điều khiển.",
    ),
    t("Count it as independent success.", "Tính là tự đạt."),
    t(
      "Drop all assisted cases from the report.",
      "Bỏ mọi ca được trợ giúp khỏi báo cáo.",
    ),
  ],
  [
    t(
      "The button can be clicked with a mouse, but keyboard focus skips it.",
      "Bấm chuột được, nhưng thứ tự chọn bằng phím bỏ qua nút.",
    ),
    t(
      "Record a keyboard operability problem for the tested path.",
      "Ghi vấn đề thao tác bằng phím trên tuyến đã thử.",
    ),
    t(
      "Check whether an equivalent task can be completed without a mouse.",
      "Kiểm có tuyến tương đương hoàn thành không cần chuột không.",
    ),
    t(
      "Mark access complete because the button is visible.",
      "Ghi tiếp cận đạt vì thấy nút.",
    ),
    t(
      "Check server round-trip time instead of reaching the control.",
      "Đo độ trễ thay vì kiểm tới được điều khiển.",
    ),
  ],
  [
    t(
      "Entering invalid proof turns its border red but supplies no textual error.",
      "Nhập chứng từ sai chỉ làm đỏ viền, không có chữ giải thích.",
    ),
    t(
      "Identify the input and describe the error in text.",
      "Nêu ô sai và lỗi bằng chữ.",
    ),
    t(
      "Verify correction returns the expected result.",
      "Thử nhập lại rồi xem ra kết quả đúng.",
    ),
    t(
      "Add more red without naming what is wrong.",
      "Tô đỏ thêm mà không nói sai gì.",
    ),
    t(
      "Count any visual change as successful recovery.",
      "Coi đổi hình thức là sửa lỗi thành công.",
    ),
  ],
  [
    t(
      "A participant tries prototype A before B and already knows where the result appears.",
      "Người thử dùng A rồi B nên đã biết kết quả nằm ở đâu.",
    ),
    t(
      "Consider learning and order effects in the comparison.",
      "Tính đến ảnh hưởng học từ lần trước và thứ tự.",
    ),
    t(
      "Rotate order or include new participants for the two versions.",
      "Đổi thứ tự hoặc mời người mới cho hai bản.",
    ),
    t(
      "Credit every improvement to B immediately.",
      "Quy mọi cải thiện ngay cho B.",
    ),
    t(
      "Replace the original task with an easier task only for B.",
      "Đổi sang đề dễ hơn chỉ cho B.",
    ),
  ],
  [
    t(
      "The paper mock-up shows the right result immediately.",
      "Mẫu giấy hiện kết quả đúng ngay.",
    ),
    t(
      "Use the mock-up to test interpretation of the shown result.",
      "Dùng mẫu để kiểm cách hiểu kết quả được hiện.",
    ),
    t(
      "Run a separate test for production response time.",
      "Kiểm độ trễ bản chạy thật riêng.",
    ),
    t(
      "Report response time in the real service as zero.",
      "Báo dịch vụ thật phản hồi trong 0 giây.",
    ),
    t(
      "Certify screen-reader compatibility based on the card.",
      "Xác nhận tương thích trình đọc màn hình từ thẻ giấy.",
    ),
  ],
  [
    t(
      "A rejected record opens a recovery action; a saved draft looks similar on the report.",
      "Hồ sơ bị từ chối mở bước khắc phục; nháp đã lưu trông giống trong báo cáo.",
    ),
    t(
      "Use trace and next-action evidence to distinguish states.",
      "Dùng mốc và việc được làm tiếp để tách trạng thái.",
    ),
    t(
      "Test an attempted recovery from a draft as a blocked transition.",
      "Thử yêu cầu sửa từ nháp như một bước chuyển phải chặn.",
    ),
    t(
      "Treat both as interchangeable because of the label.",
      "Coi hai trạng thái thay được nhau vì cùng nhãn.",
    ),
    t("Keep only a screenshot of the colour.", "Chỉ giữ ảnh màu của nhãn."),
  ],
  [
    t(
      "An old manual allows one approval, but a permitted case trace shows a second approval.",
      "Hướng dẫn cũ cho duyệt một lần, nhưng lượt ghi được phép có lần duyệt hai.",
    ),
    t(
      "Distinguish observed behaviour from approved policy.",
      "Tách cách chạy đã thấy khỏi chính sách có thẩm quyền.",
    ),
    t(
      "Verify the policy version and test the relevant boundary.",
      "Xác định bản quy định rồi thử đúng chỗ ranh giới.",
    ),
    t(
      "Copy the observed control without asking what applies.",
      "Sao lại cách chạy cũ mà không hỏi quy tắc áp dụng.",
    ),
    t(
      "Change the legacy record to agree with the manual.",
      "Sửa bản ghi cũ cho khớp hướng dẫn.",
    ),
  ],
  [
    t(
      "A notice retry generates a second event with the same record key.",
      "Gửi lại thông báo sinh mốc thứ hai cùng mã bản ghi.",
    ),
    t(
      "Separate number of events from number of distinct cases.",
      "Tách số lượt với số hồ sơ không lặp.",
    ),
    t(
      "Check whether the repeat generated a second visible effect.",
      "Kiểm lượt lặp có gây thêm một tác động nhìn thấy không.",
    ),
    t("Count two new claimants.", "Tính thêm hai người nộp mới."),
    t(
      "Delete the first event so no duplicate can be seen.",
      "Xóa mốc đầu để không còn thấy lặp.",
    ),
  ],
];

const audit: readonly Judgment[] = [
  [
    t(
      "The layout and task prompt both change in version 2. Users improve.",
      "Bản 2 đổi cả bố cục lẫn đề giao; người thử làm tốt hơn.",
    ),
    t(
      "Do not attribute all improvement to the layout.",
      "Không quy toàn bộ cải thiện cho bố cục.",
    ),
    t(
      "Rerun the comparison with the same neutral task.",
      "So lại hai bố cục với cùng đề trung lập.",
    ),
    t("Treat the new prompt as irrelevant.", "Coi đề mới không ảnh hưởng."),
    t(
      "Hide the changed instruction in notes.",
      "Không ghi việc đổi hướng dẫn.",
    ),
  ],
  [
    t(
      "Three of four users reach the action. One was prompted, and one reached the right screen but chose the wrong disposition.",
      "Ba trong bốn người tới bước thao tác. Một được nhắc; một vào đúng trang nhưng chọn sai cách xử lý.",
    ),
    t(
      "Distinguish routing success from the selected outcome.",
      "Tách việc đi đúng chỗ khỏi chọn đúng kết quả.",
    ),
    t(
      "Retain the prompted and incorrect cases as separate categories.",
      "Giữ ca được nhắc và ca sai thành hai nhóm riêng.",
    ),
    t(
      "Count every right screen as full independent success.",
      "Đếm mọi người vào đúng trang là tự hoàn thành.",
    ),
    t(
      "Drop anyone who did not select the intended result.",
      "Bỏ những người không chọn kết quả dự kiến.",
    ),
  ],
  [
    t(
      "Two traces change both the request amount and the channel, and routing changes.",
      "Hai lượt ghi khác cả số tiền lẫn kênh và đi tuyến khác.",
    ),
    t(
      "Treat the cause as underdetermined.",
      "Chưa kết luận được yếu tố nào làm đổi tuyến.",
    ),
    t(
      "Request paired observations changing one factor at a time.",
      "Xin các cặp chỉ đổi một yếu tố mỗi lần.",
    ),
    t(
      "Declare amount the only policy trigger.",
      "Kết luận chỉ số tiền kích hoạt quy tắc.",
    ),
    t(
      "Declare channel the only policy trigger.",
      "Kết luận chỉ kênh kích hoạt quy tắc.",
    ),
  ],
  [
    t(
      "Testers can navigate with Tab but cannot dismiss an error panel with the keyboard.",
      "Người thử dùng Tab đi được nhưng không đóng được bảng báo lỗi bằng phím.",
    ),
    t("Record the failure on the recovery path.", "Ghi lỗi ở tuyến phục hồi."),
    t(
      "Rehearse error, dismissal and continued task without a mouse.",
      "Thử gây lỗi, đóng bảng và làm tiếp mà không dùng chuột.",
    ),
    t(
      "Declare all keyboard behavior passed after initial navigation.",
      "Ghi mọi thao tác phím đạt sau khi vào được lúc đầu.",
    ),
    t(
      "Use a mouse midtest and call it keyboard-only.",
      "Dùng chuột giữa bài rồi ghi chỉ dùng bàn phím.",
    ),
  ],
  [
    t(
      "One legacy flow sends a receipt before the formal submission is recorded.",
      "Luồng cũ gửi phiếu trước khi hồ sơ được ghi đã nộp.",
    ),
    t("Maintain different event definitions.", "Giữ riêng định nghĩa hai mốc."),
    t(
      "Use permitted samples to check which starts the effective clock.",
      "Dùng mẫu được phép để kiểm mốc nào bắt đầu tính hạn.",
    ),
    t(
      "Set both timestamps to the earlier event.",
      "Gán cả hai giờ bằng mốc trước.",
    ),
    t(
      "Assume a sent receipt proves the case is accepted.",
      "Coi gửi phiếu là đã chấp nhận hồ sơ.",
    ),
  ],
  [
    t(
      "A fraud-control guard is omitted from a design sketch to keep it small.",
      "Bản phác mẫu bỏ một bước ngăn gian lận cho đơn giản.",
    ),
    t(
      "State that the guard is outside this prototype.",
      "Ghi bước kiểm nằm ngoài bản mẫu này.",
    ),
    t(
      "Verify the real guard in a separate authorised trial.",
      "Kiểm bước thật trong lần thử riêng được phép.",
    ),
    t(
      "Remove the guard from policy because it was absent in the sketch.",
      "Bỏ quy định kiểm vì bản phác không có.",
    ),
    t(
      "Count prototype approval as release approval.",
      "Coi duyệt mẫu là duyệt phát hành.",
    ),
  ],
  [
    t(
      "The design owner wants to launch after three positive comments but no one attempted the exception.",
      "Người phụ trách muốn mở sau ba lời khen nhưng chưa ai thử ngoại lệ.",
    ),
    t(
      "Report the comments as subjective responses.",
      "Báo lời khen là ý kiến.",
    ),
    t(
      "Run a defined exception scenario before using it as release evidence.",
      "Thử ca ngoại lệ có tiêu chí trước khi dùng làm bằng chứng phát hành.",
    ),
    t(
      "Infer exception recovery from comments alone.",
      "Dựa lời khen để suy khắc phục được ngoại lệ.",
    ),
    t(
      "Call the launch requirement satisfied.",
      "Ghi điều kiện mở dịch vụ đã đạt.",
    ),
  ],
  [
    t(
      "Legacy routing holds unknown eligibility even above the monetary threshold.",
      "Luồng cũ giữ hồ sơ chưa rõ đủ điều kiện dù vượt ngưỡng tiền.",
    ),
    t(
      "Record eligibility as a separate candidate condition.",
      "Ghi đủ điều kiện là yêu cầu xem riêng.",
    ),
    t(
      "Confirm the outcome with comparable known-eligible cases and the owner.",
      "Dùng ca tương đương đủ điều kiện và hỏi người phụ trách để xác minh.",
    ),
    t(
      "Assume every high-value case gets the same result.",
      "Coi mọi hồ sơ giá trị cao đều ra cùng kết quả.",
    ),
    t(
      "Change all unknown values to eligible before analysis.",
      "Đổi mọi giá trị chưa biết thành đủ trước khi phân tích.",
    ),
  ],
  [
    t(
      "Different prototypes show opposite messages after the same recovery event.",
      "Hai mẫu cho thông báo trái nhau sau cùng sự kiện khắc phục.",
    ),
    t(
      "Trace which expected transition is supported by requirements.",
      "Lần xem yêu cầu hỗ trợ bước chuyển mong đợi nào.",
    ),
    t(
      "Use a fixed event and start state in retesting.",
      "Giữ nguyên mốc và trạng thái đầu khi thử lại.",
    ),
    t(
      "Compare only which message looks more attractive.",
      "Chỉ so câu nào trông đẹp hơn.",
    ),
    t(
      "Allow the two states to contradict each other in the same release.",
      "Để hai trạng thái mâu thuẫn trong cùng bản phát hành.",
    ),
  ],
  [
    t(
      "A trial records that someone submitted a corrected form, but no receiving record is available.",
      "Lần thử ghi đã nộp biểu mẫu sửa, nhưng không có bản ghi bên nhận.",
    ),
    t("Confirm the submission event only.", "Chỉ xác nhận mốc nộp."),
    t(
      "Keep downstream receipt unverified unless corroborated.",
      "Để việc đã nhận phía sau ở trạng thái chưa kiểm nếu thiếu đối chứng.",
    ),
    t(
      "Infer successful acceptance from the submit click.",
      "Suy đã nhận thành công từ thao tác bấm nộp.",
    ),
    t(
      "Invent a receipt timestamp based on average delay.",
      "Tự đặt giờ nhận dựa vào thời gian chờ bình quân.",
    ),
  ],
];

const domain = [
  t("training", "tập huấn"),
  t("equipment", "thiết bị"),
  t("library", "thư viện"),
  t("permits", "giấy phép"),
  t("benefits", "trợ cấp"),
  t("campus shuttle", "đưa đón"),
  t("grant", "hỗ trợ"),
  t("reserve room", "đặt phòng"),
  t("housing", "chỗ ở"),
  t("visitor entry", "khách ra vào"),
];
const trialsByCount = domain.map(([en, vi], i) => {
  const independent = 2 + (i % 4);
  const helped = 1 + (i % 3);
  const bad = 2 + (i % 2);
  const total = independent + helped + bad;
  const ratio = (num: number, den: number) =>
    t(`${num}/${den}`, `${num}/${den}`);
  return one(
    t(
      `In the ${en} prototype, ${independent} participants completed without help, ${helped} after a prompt and ${bad} did not complete. What is the unassisted completion share of all attempts?`,
      `Trong mẫu về ${vi}, ${independent} người tự làm xong, ${helped} xong sau khi nhắc, ${bad} không xong. Tỷ lệ tự hoàn thành trên mọi lượt thử là bao nhiêu?`,
    ),
    ratio(independent, total),
    ratio(independent + helped, total),
    ratio(independent, total - bad),
    ratio(helped, total + 1),
  );
});

const boundaries = domain.map(([en, vi], i) => {
  const n = 200_000 + 50_000 * i;
  return both(
    t(
      `The ${en} service documents ‘above ${n} VND’ for escalation; an eligible case at exactly ${n} was escalated. Select the defensible interpretation and next step.`,
      `Dịch vụ ${vi} ghi ‘trên ${n.toLocaleString("vi-VN")} đồng’ mới chuyển cấp; hồ sơ đủ điều kiện đúng ngưỡng lại được chuyển. Chọn nhận định và việc tiếp theo có căn cứ.`,
    ),
    t(
      "Document a difference at the exact boundary.",
      "Ghi chỗ không khớp ở đúng ngưỡng.",
    ),
    t(
      "Verify the applicable rule and retest nearby amounts under the same conditions.",
      "Xác minh quy tắc có hiệu lực rồi thử các mức lân cận với điều kiện giống nhau.",
    ),
    t(
      "Declare the system compliant because threshold wording does not matter.",
      "Kết luận hệ thống đúng vì từ ngữ về ngưỡng không quan trọng.",
    ),
    t(
      "Discard eligibility information from all retests.",
      "Bỏ thông tin đủ điều kiện khỏi mọi lượt thử lại.",
    ),
  );
});

const findings = trials.map(([p, a, , c, d]) =>
  one(
    t(
      `${p[0]} What should the analyst record first?`,
      `${p[1]} Trước hết nên ghi gì?`,
    ),
    a,
    c,
    d,
    t(
      "No evidence or test is worth recording.",
      "Không có bằng chứng hay ca kiểm nào cần ghi.",
    ),
  ),
);
const choose = (items: readonly Judgment[]) =>
  items.map(([p, a, b, c, d]) =>
    both(
      t(
        `${p[0]} Choose two defensible actions or conclusions.`,
        `${p[1]} Chọn hai nhận định hoặc việc làm có căn cứ.`,
      ),
      a,
      b,
      c,
      d,
    ),
  );
const decision: Pair[] = trials.slice(0, 6).map(([p, a]) => [p, a]);
const remedy: Pair[] = audit.slice(4).map(([p, , b]) => [p, b]);

export function prototypeReview() {
  const id = baCourseId + "-prototyping";
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          { key: "finding", cases: findings },
          { key: "evidence-count", cases: trialsByCount },
        ],
        medium: [
          { key: "next-test", cases: choose(trials) },
          { key: "threshold", cases: boundaries },
        ],
        hard: [
          { key: "audit", cases: choose(audit) },
          { key: "release-decisions", cases: choose(releaseCases) },
          { key: "controlled-trials", cases: prototypeMethodReview },
        ],
        match: decision,
        diagnose: remedy,
      }),
    ],
    "SECTION_REVIEW",
  );
}

const releaseCases: readonly Judgment[] = [
  [
    t(
      "With two parcel pickup designs, each group completes the second design faster, whichever one it is.",
      "Với hai mẫu nhận bưu kiện, nhóm nào cũng làm nhanh hơn ở mẫu thử sau, bất kể đó là mẫu nào.",
    ),
    t(
      "Treat practice as a plausible explanation.",
      "Xem việc đã quen thao tác là một cách giải thích có thể đúng.",
    ),
    t(
      "Compare first exposures on equivalent tasks before making a design claim.",
      "So các lượt đầu với đề tương đương trước khi kết luận về thiết kế.",
    ),
    t(
      "Select the design with the lower time in the first group only.",
      "Chọn mẫu nhanh hơn chỉ dựa vào nhóm đầu tiên.",
    ),
    t(
      "Claim the two designs are identical for every user.",
      "Kết luận hai mẫu giống hệt về kết quả với mọi người dùng.",
    ),
  ],
  [
    t(
      "In a locker trial, one visitor has three successes, a second fails once then succeeds, and a third succeeds on their only attempt.",
      "Trong đợt thử tủ gửi đồ, người thứ nhất làm được cả ba lượt, người thứ hai trượt rồi làm được, người thứ ba làm được ở lượt duy nhất.",
    ),
    t(
      "Report five successes across six attempts.",
      "Báo năm lượt đạt trên sáu lượt thử.",
    ),
    t(
      "Report two successes across three first exposures.",
      "Báo hai người đạt trên ba lượt tiếp xúc đầu.",
    ),
    t(
      "Treat five successful attempts as five different visitors.",
      "Coi năm lượt đạt là năm khách khác nhau.",
    ),
    t(
      "Count the recovered second attempt as first exposure.",
      "Tính lượt làm lại thành công là lượt đầu.",
    ),
  ],
  [
    t(
      "A museum mock-up meets its comprehension threshold, but one visitor sees a restricted record on a repeat attempt.",
      "Mẫu của bảo tàng đạt mục tiêu đọc hiểu, nhưng một khách thấy hồ sơ hạn chế ở lượt thử lại.",
    ),
    t(
      "Keep the first-exposure rate separate from the disclosure finding.",
      "Báo tỷ lệ lần đầu riêng với phát hiện lộ thông tin.",
    ),
    t(
      "Correct disclosure before moving forward if the privacy condition is mandatory.",
      "Sửa lỗi lộ thông tin trước khi chuyển bước nếu bảo vệ dữ liệu là điều kiện bắt buộc.",
    ),
    t(
      "Ignore disclosure because it occurred on a retry.",
      "Bỏ qua vì lộ ở lượt thử lại.",
    ),
    t(
      "Use the passed comprehension threshold as production approval.",
      "Dùng kết quả đọc hiểu đạt làm quyết định đưa vào vận hành.",
    ),
  ],
  [
    t(
      "A prototype communicated one screen state well, but the required integration check is pending.",
      "Mẫu giải thích tốt một trạng thái, nhưng kiểm kết nối bắt buộc còn chờ.",
    ),
    t(
      "Treat comprehension as supported only within the tested task.",
      "Coi đã có căn cứ hiểu đúng trong bài đã thử.",
    ),
    t(
      "Hold claims of integration readiness until its own check.",
      "Chưa tuyên bố sẵn sàng kết nối trước khi kiểm riêng.",
    ),
    t(
      "Use the screen result as proof of an inter-system receipt.",
      "Lấy kết quả màn hình làm bằng chứng đã giao giữa hệ thống.",
    ),
    t(
      "Approve every dependency due to positive comments.",
      "Duyệt mọi phụ thuộc vì có phản hồi tốt.",
    ),
  ],
  [
    t(
      "An interface lets a draft be reopened after an expiry event; an interactive test cannot reproduce whether the saved state persists.",
      "Giao diện cho mở nháp lại sau mốc hết hạn, nhưng bài tương tác chưa tái hiện việc trạng thái có được lưu không.",
    ),
    t(
      "Record the tested navigation separately from persistence.",
      "Ghi việc vào lại đã thử riêng với lưu trạng thái.",
    ),
    t(
      "Plan a reopen test after a new session with the same synthetic case ID.",
      "Lập ca mở lại trong phiên mới với cùng mã hồ sơ giả định.",
    ),
    t(
      "Infer persistence solely because navigation worked.",
      "Suy đã lưu vì điều hướng chạy.",
    ),
    t(
      "Replace the expiry rule based on the click alone.",
      "Đổi quy tắc hết hạn chỉ vì bấm được.",
    ),
  ],
  [
    t(
      "One prototype group used only phones; the other used paper cards.",
      "Một nhóm chỉ dùng điện thoại; nhóm kia dùng thẻ giấy.",
    ),
    t(
      "Report the test-medium difference as a limitation.",
      "Ghi khác biệt phương tiện thử là giới hạn.",
    ),
    t(
      "Compare on equivalent tasks and media before attributing the effect to wording.",
      "So cùng đề và phương tiện trước khi quy khác biệt cho câu chữ.",
    ),
    t(
      "Declare the phone wording better because its group finished more often.",
      "Kết luận chữ trên điện thoại tốt hơn vì nhóm đó xong nhiều.",
    ),
    t(
      "Assume task environment cannot affect an outcome.",
      "Coi môi trường thử không thể ảnh hưởng.",
    ),
  ],
  [
    t(
      "The application announces an error in text, but a screen reader user never hears it.",
      "Ứng dụng hiện lỗi bằng chữ nhưng người dùng trình đọc màn hình không nghe thấy.",
    ),
    t(
      "Record visual error identification separately.",
      "Ghi kết quả nhận diện lỗi bằng mắt riêng.",
    ),
    t(
      "Test announcement and focus with the assistive technology.",
      "Kiểm cách đọc thông báo và vị trí đang chọn bằng công cụ hỗ trợ.",
    ),
    t(
      "Report full accessibility because text exists.",
      "Báo đạt toàn bộ khả năng tiếp cận vì đã có chữ.",
    ),
    t(
      "Reduce the text because keyboard navigation worked.",
      "Bớt chữ vì đi bằng phím đã được.",
    ),
  ],
  [
    t(
      "A user resubmits because the visible state says ‘received’ even after correction is requested.",
      "Người dùng nộp lại vì trạng thái vẫn ghi ‘đã nhận’ sau khi có yêu cầu sửa.",
    ),
    t(
      "Trace the actual correction event and the display rule separately.",
      "Lần riêng mốc yêu cầu sửa và quy tắc hiển thị.",
    ),
    t(
      "Test the next action with users starting from the returned case.",
      "Thử việc tiếp theo khi người dùng bắt đầu ở hồ sơ bị trả.",
    ),
    t(
      "Use the old label as the sole truth for workflow state.",
      "Lấy nhãn cũ làm căn cứ duy nhất về trạng thái.",
    ),
    t(
      "Replace all observed event IDs with new ones.",
      "Thay mọi mã sự kiện quan sát bằng mã mới.",
    ),
  ],
  [
    t(
      "A paper form indicates two signatures, but all approved traces have only one because of a temporary exception.",
      "Mẫu giấy nêu hai chữ ký, nhưng mọi bản ghi được phép chỉ có một do ngoại lệ tạm.",
    ),
    t(
      "Check the effective dates and authority for the exception.",
      "Kiểm ngày hiệu lực và thẩm quyền ngoại lệ.",
    ),
    t(
      "Design separate regular and exception tests before copying the behaviour.",
      "Lập ca thường và ngoại lệ riêng trước khi sao cách chạy.",
    ),
    t("Declare the temporary rule permanent.", "Coi quy tắc tạm là vĩnh viễn."),
    t(
      "Apply two signatures retroactively to all observations.",
      "Áp hai chữ ký hồi tố vào số đã quan sát.",
    ),
  ],
  [
    t(
      "The requester's primary concern is getting a record; the team only tests delivery to an internal queue.",
      "Người yêu cầu cần nhận bản ghi; nhóm chỉ thử chuyển đến hàng chờ nội bộ.",
    ),
    t(
      "Distinguish handoff evidence from external receipt.",
      "Tách bằng chứng bàn giao khỏi việc giao tới bên ngoài.",
    ),
    t(
      "Add a scenario ending in usable receipt by the requester.",
      "Thêm tình huống kết thúc khi người yêu cầu nhận được bản dùng được.",
    ),
    t(
      "Treat any internal handoff as completion of the need.",
      "Coi bàn giao trong nội bộ là đã đáp ứng nhu cầu.",
    ),
    t(
      "Report requester reach without observing the endpoint.",
      "Báo đã tới người yêu cầu dù chưa kiểm mốc cuối.",
    ),
  ],
  [
    t(
      "A valid lookup is fast in the trial, but duplicate claim IDs return different records.",
      "Tra mã hợp lệ nhanh trong thử nghiệm, nhưng mã trùng trả các hồ sơ khác.",
    ),
    t(
      "Record a correctness issue independently from speed.",
      "Ghi lỗi đúng sai riêng với tốc độ.",
    ),
    t(
      "Rehearse deterministic handling of a duplicated key under the approved rule.",
      "Thử xử lý ổn định khi trùng mã theo quy tắc đã duyệt.",
    ),
    t(
      "Allow lookup because the fast result outweighs wrong records.",
      "Cho tra vì nhanh bù được việc trả nhầm hồ sơ.",
    ),
    t(
      "Drop duplicate cases from all verification.",
      "Bỏ ca trùng khỏi mọi kiểm tra.",
    ),
  ],
  [
    t(
      "A prototype user is told to choose a named tab during a discoverability test.",
      "Người thử được chỉ tên thẻ trong bài đo tự tìm.",
    ),
    t(
      "Treat the result as guided navigation.",
      "Coi kết quả là điều hướng có hướng dẫn.",
    ),
    t(
      "Rerun with a goal-oriented task that does not name the tab.",
      "Thử lại với đề nêu mục tiêu, không nêu tên thẻ.",
    ),
    t(
      "Count the result as independent discovery.",
      "Tính người dùng đã tự tìm ra.",
    ),
    t(
      "Use only participants who designed the tab.",
      "Chỉ mời người đã thiết kế thẻ.",
    ),
  ],
  [
    t(
      "A corrected proof upload succeeds in a mock, but the draft record is shown as a finalized request.",
      "Tải chứng từ sửa thành công trên mẫu nhưng nháp lại hiện như hồ sơ đã nộp xong.",
    ),
    t(
      "Separate file receipt from a valid submission transition.",
      "Tách đã nhận tệp khỏi mốc nộp hồ sơ hợp lệ.",
    ),
    t(
      "Verify the saved-only and confirmed-submit paths separately.",
      "Kiểm riêng tuyến chỉ lưu và tuyến đã xác nhận nộp.",
    ),
    t(
      "Require no further tests because file upload succeeded.",
      "Không kiểm thêm vì tải tệp được.",
    ),
    t(
      "Report every attachment as a new submitted claim.",
      "Tính mỗi tệp đính kèm là hồ sơ đã nộp mới.",
    ),
  ],
];
