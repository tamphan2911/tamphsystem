import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Choice,
} from "../large-scale-data-analytics/review-builder";
import {
  processCorrections,
  processDecisions,
  processObservations,
} from "./enterprise-review-cases";
import { baCourseId, t } from "./model";
import { enterpriseOperationsReview } from "./enterprise-operations-review";

const decisionChecks = processDecisions.map((c) =>
  one(
    t(
      c.case[0] + " What conclusion is supported?",
      c.case[1] + " Nhận định nào có căn cứ?",
    ),
    c.reading,
    c.wrongReading,
    c.wrongAction,
    t(
      "The case provides evidence that the current target is always met.",
      "Tình huống chứng minh mục tiêu luôn được đáp ứng.",
    ),
  ),
);

// Each row describes a distinct observation window or operating constraint.
export const enterpriseQuantitativeChecks = [
  {
    id: "withdrawals",
    expected: 18,
    unit: t("claims", "hồ sơ"),
    prompt: t(
      "Opening queue 11; 24 arrive, 14 are reviewed and three are withdrawn. What is the expected closing queue?",
      "Tồn đầu 11; nhận 24, xét xong 14, rút ba hồ sơ. Tồn cuối dự kiến bao nhiêu?",
    ),
    wrong: [21, 7, 35],
  },
  {
    id: "queue-discrepancy",
    expected: 4,
    unit: t("tickets", "phiếu"),
    prompt: t(
      "A queue opens at 8, adds 21 and removes 17. A snapshot shows 16. By how many does the snapshot exceed the reconstructed total?",
      "Tồn đầu 8, thêm 21, ra 17. Bản chụp cuối kỳ ghi 16. Bản chụp cao hơn số tính lại bao nhiêu?",
    ),
    wrong: [12, 8, 5],
  },
  {
    id: "parallel",
    expected: 16,
    unit: t("minutes", "phút"),
    prompt: t(
      "Two required activities start at the same time and last 9 and 16 minutes. At what minute can the join release the case if both pass?",
      "Hai bước bắt buộc bắt đầu cùng lúc, kéo dài 9 và 16 phút. Nếu cả hai đạt, hồ sơ qua điểm nhập nhánh ở phút nào?",
    ),
    wrong: [9, 25, 7],
  },
  {
    id: "wait",
    expected: 27,
    unit: t("minutes", "phút"),
    prompt: t(
      "A case takes 51 minutes from arrival to decision: 10 minutes of active intake, 14 of active review, and no overlap. How many minutes were spent waiting?",
      "Một hồ sơ mất 51 phút: tiếp nhận làm 10 phút, xét làm 14 phút, không chồng nhau. Tổng thời gian chờ bao nhiêu?",
    ),
    wrong: [24, 41, 37],
  },
  {
    id: "matured",
    expected: 12,
    unit: t("claims", "hồ sơ"),
    prompt: t(
      "Report on-time outcomes among already-due claims. Nine were timely, one completed late and two are open and overdue. Four are not yet due. What is the denominator?",
      "Báo đúng hạn trên các hồ sơ đã đến hạn: chín đúng hạn, một xong trễ, hai còn mở đã quá hạn. Bốn hồ sơ chưa đến hạn. Mẫu số là bao nhiêu?",
    ),
    wrong: [10, 16, 9],
  },
  {
    id: "retries",
    expected: 3,
    unit: t("claims", "hồ sơ"),
    prompt: t(
      "A1, A1, A3, A4, A3 are the claim IDs in five trace events. How many cases appear?",
      "Năm lượt ghi có mã A1, A1, A3, A4, A3. Có bao nhiêu hồ sơ khác nhau?",
    ),
    wrong: [5, 2, 4],
  },
  {
    id: "end-to-end-limit",
    expected: 18,
    unit: t("minutes", "phút"),
    prompt: t(
      "A 35-minute service must retain 8 minutes of intake and 9 minutes of review, in sequence. What maximum wait is allowed?",
      "Dịch vụ phải kết thúc trong 35 phút, gồm 8 phút tiếp nhận rồi 9 phút xét. Được chờ tối đa bao nhiêu phút?",
    ),
    wrong: [17, 27, 26],
  },
  {
    id: "unmatched-receipts",
    expected: 2,
    unit: t("claims", "hồ sơ"),
    prompt: t(
      "Sender has B1, B2, B3, B4. Receiver has B2, B3, B5. How many of the sent claims have no matched receipt?",
      "Bên gửi có B1, B2, B3, B4. Bên nhận có B2, B3, B5. Có mấy hồ sơ đã chuyển nhưng không khớp xác nhận?",
    ),
    wrong: [1, 3, 4],
  },
  {
    id: "common-mix",
    expected: 60,
    unit: t("%", "%"),
    prompt: t(
      "The on-time rates in two stable groups are 80% and 40%. What is the combined rate at a fixed 50/50 mix?",
      "Hai nhóm có tỷ lệ đúng hạn 80% và 40%. Tỷ lệ chung theo cơ cấu cố định 50/50 là bao nhiêu?",
    ),
    wrong: [50, 70, 120],
  },
  {
    id: "missing-check",
    expected: 6,
    unit: t("claims", "hồ sơ"),
    prompt: t(
      "Sixteen eligible claims are due, and six have been decided. A check-recorded guardrail applies to decisions made. What is its denominator?",
      "Có 16 hồ sơ đủ điều kiện đã đến hạn và sáu hồ sơ đã ra quyết định. Điều kiện lưu bằng chứng kiểm chỉ áp dụng cho hồ sơ đã quyết. Mẫu số là bao nhiêu?",
    ),
    wrong: [16, 10, 22],
  },
] as const;

const withUnit = (n: number, units: readonly [string, string]) =>
  t(`${n} ${units[0]}`, `${n} ${units[1]}`);
const quantitative: Choice[] = enterpriseQuantitativeChecks.map(
  ({ prompt, expected, unit, wrong }) =>
    one(
      prompt,
      withUnit(expected, unit),
      ...wrong.map((n) => withUnit(n, unit)),
    ),
);

const apply = processDecisions.map((c) =>
  both(
    t(
      `${c.case[0]} Select the accurate diagnosis and the follow-up that tests it.`,
      `${c.case[1]} Chọn nhận định đúng và bước kiểm tra phù hợp.`,
    ),
    c.reading,
    c.evidence,
    c.wrongReading,
    c.wrongAction,
  ),
);

const transfers: readonly [Choice[], Choice[], Choice[]] = [
  [
    both(
      t(
        "Online booking saves time at reception while the confirmation queue doubles. Select two conditions for a fair evaluation.",
        "Đặt lịch trực tuyến giảm công ở quầy nhưng hàng chờ xác nhận tăng gấp đôi. Chọn hai điều kiện để đánh giá công bằng.",
      ),
      t(
        "Measure booking-to-confirmation time.",
        "Đo từ lúc đặt đến khi xác nhận.",
      ),
      t(
        "Use comparable arrival windows.",
        "Dùng khung hồ sơ đến có thể so được.",
      ),
      t("Measure only the reception click count.", "Chỉ đếm lượt bấm ở quầy."),
      t(
        "Compare a busy pilot with a quiet baseline without segmenting.",
        "So đợt thử đông với đợt cũ vắng mà không chia nhóm.",
      ),
    ),
    both(
      t(
        "A permit office records 'sent' and 'opened' in separate systems. Select two items needed to measure handoff receipt.",
        "Nơi cấp giấy phép ghi 'đã gửi' và 'đã mở' ở hai hệ thống. Chọn hai thứ cần để đo việc nhận hồ sơ.",
      ),
      t("A common permit ID.", "Mã giấy phép dùng chung."),
      t(
        "An open or receipt event recorded by the receiver.",
        "Mốc mở hoặc xác nhận do bên nhận ghi.",
      ),
      t("Only the sender's display name.", "Chỉ tên hiển thị của người gửi."),
      t(
        "A list of systems with no recorded events.",
        "Danh sách hệ thống không có mốc sự kiện.",
      ),
    ),
    both(
      t(
        "Two independent checks can run together. Select both conditions for approving the request.",
        "Hai bước kiểm độc lập có thể chạy cùng lúc. Chọn hai điều kiện để phê duyệt.",
      ),
      t("Both recorded results are available.", "Có đủ hai kết quả đã ghi."),
      t(
        "Each result satisfies its own acceptance rule.",
        "Từng kết quả đạt quy tắc chấp nhận tương ứng.",
      ),
      t("The faster check returned first.", "Bước nhanh trả kết quả trước."),
      t("The two test names are similar.", "Hai bước kiểm có tên gần giống."),
    ),
    both(
      t(
        "There are ten due cases, of which six completed on time; two of the other cases remain open. Select two correct statements.",
        "Có mười hồ sơ đã đến hạn; sáu xong đúng, trong số còn lại có hai hồ sơ vẫn mở. Chọn hai câu đúng.",
      ),
      t("The on-time rate is 60%.", "Tỷ lệ đúng hạn là 60%."),
      t(
        "The overdue open cases count as misses.",
        "Hồ sơ mở quá hạn được tính là trễ.",
      ),
      t(
        "Use 6/8 because only closures matter.",
        "Dùng 6/8 vì chỉ hồ sơ đóng mới đáng tính.",
      ),
      t(
        "All open cases must be not yet due.",
        "Hồ sơ còn mở đều chưa đến hạn.",
      ),
    ),
    both(
      t(
        "The transfer inbox contains three retries for a single claim; all needed staff action. Select two correct denominators for the respective measures.",
        "Hộp thư có ba lượt gửi lại cho cùng một hồ sơ, cả ba đều tốn công. Chọn hai cách đếm đúng cho từng chỉ số.",
      ),
      t(
        "Count one claim for case coverage.",
        "Đếm một hồ sơ khi đo độ bao phủ.",
      ),
      t(
        "Count three events for retry workload.",
        "Đếm ba lượt khi đo công xử lý gửi lại.",
      ),
      t(
        "Count three new claims for coverage.",
        "Đếm ba hồ sơ mới khi đo độ bao phủ.",
      ),
      t(
        "Deduplicate legitimate retries from the workload log.",
        "Loại các lượt gửi lại thực sự tốn công khỏi sổ công.",
      ),
    ),
    both(
      t(
        "The pilot average improves but a safety-critical check was omitted. Select two defensible actions.",
        "Trung bình đợt thử tốt hơn nhưng bỏ một bước kiểm bắt buộc. Chọn hai việc có căn cứ.",
      ),
      t(
        "Record the guardrail breach separately.",
        "Ghi riêng trường hợp vi phạm điều kiện bắt buộc.",
      ),
      t(
        "Trace why the check was omitted before expanding.",
        "Tìm vì sao thiếu bước kiểm trước khi mở rộng.",
      ),
      t(
        "Declare that the better average compensates.",
        "Kết luận trung bình tốt hơn đủ bù.",
      ),
      t(
        "Remove the affected record from the audit.",
        "Loại hồ sơ vi phạm khỏi kiểm tra.",
      ),
    ),
    both(
      t(
        "A document arrives after a cutoff. Select two fields that distinguish this case in service and workload records.",
        "Chứng từ đến sau mốc chốt. Chọn hai trường giúp phân biệt trường hợp này trong số liệu dịch vụ và khối lượng.",
      ),
      t("Actual document receipt time.", "Giờ thực nhận chứng từ."),
      t(
        "Original claim ID tying the event to the case.",
        "Mã hồ sơ gốc để nối lượt nhận với hồ sơ.",
      ),
      t("The font used in the notice.", "Kiểu chữ của thông báo."),
      t(
        "A new claim ID for each late document.",
        "Mã hồ sơ mới cho mỗi chứng từ đến muộn.",
      ),
    ),
    both(
      t(
        "A written policy delegates approval to a backup, but the actual workflow routes around the backup. Select two checks.",
        "Quy định có ủy quyền người thay, nhưng quy trình thực tế không chuyển qua người đó. Chọn hai việc cần kiểm.",
      ),
      t(
        "Compare the approved delegation with recorded assignments.",
        "So văn bản ủy quyền với các lượt phân công đã ghi.",
      ),
      t(
        "Test an absent-primary case from receipt to approval.",
        "Thử một hồ sơ từ lúc nhận đến lúc duyệt khi người chính vắng.",
      ),
      t(
        "Assume publication alone means adoption.",
        "Coi ban hành văn bản là đã áp dụng.",
      ),
      t(
        "Measure speed only while the primary is present.",
        "Chỉ đo tốc độ lúc người chính có mặt.",
      ),
    ),
    both(
      t(
        "A stable population's overall rate changes only because more cases arrive in the high-performing group. Select two reporting steps.",
        "Tỷ lệ chung đổi chỉ vì nhóm vốn làm tốt nhận thêm hồ sơ. Chọn hai bước báo cáo.",
      ),
      t(
        "Show observed headline alongside group denominators.",
        "Báo tỷ lệ chung quan sát được cùng mẫu số từng nhóm.",
      ),
      t(
        "Hold mix fixed when comparing group performance across periods.",
        "Giữ cơ cấu cố định khi đối chiếu kết quả qua các đợt.",
      ),
      t(
        "Say every group's own performance changed.",
        "Nói kết quả của từng nhóm đã đổi.",
      ),
      t(
        "Hide the mix when it explains the movement.",
        "Giấu cơ cấu nếu nó giải thích biến động.",
      ),
    ),
    both(
      t(
        "The new intake tool repeats a transfer after a timeout. Select two properties an exception rehearsal should verify.",
        "Công cụ tiếp nhận mới tự chuyển lại khi hết thời gian chờ. Chọn hai điều nên kiểm khi diễn tập ngoại lệ.",
      ),
      t(
        "Multiple send events still refer to one claim.",
        "Nhiều lượt gửi vẫn gắn với cùng một hồ sơ.",
      ),
      t(
        "The receiver issues at most one effective next-step instruction per claim.",
        "Bên nhận chỉ phát tối đa một chỉ thị có hiệu lực cho mỗi hồ sơ.",
      ),
      t(
        "Each retry must create a new claim.",
        "Mỗi lượt gửi lại phải tạo hồ sơ mới.",
      ),
      t(
        "A routine one-attempt path is enough evidence.",
        "Chạy một lượt bình thường là đủ bằng chứng.",
      ),
    ),
  ],
  [
    both(
      t(
        "A reviewer signs before the packet arrives. Select two corrections before measuring review time.",
        "Người xét ký trước khi nhận hồ sơ. Chọn hai việc cần làm trước khi đo thời gian xét.",
      ),
      t(
        "Verify the event timestamps against the original case.",
        "Đối chiếu giờ sự kiện với hồ sơ gốc.",
      ),
      t(
        "Quarantine the inconsistent case from that time calculation until reconciled.",
        "Tạm tách hồ sơ có mốc không nhất quán khỏi phép tính cho đến khi đối chiếu xong.",
      ),
      t(
        "Replace the negative duration with zero without investigation.",
        "Tự thay thời lượng âm bằng 0.",
      ),
      t(
        "Move every receipt one day earlier.",
        "Lùi toàn bộ mốc nhận một ngày.",
      ),
    ),
    both(
      t(
        "The team proposes stopping the clock during any wait. Select two changes that protect the service measure.",
        "Nhóm muốn dừng đồng hồ trong mọi lúc chờ. Chọn hai cách giữ ý nghĩa chỉ số dịch vụ.",
      ),
      t(
        "Only pause for reasons explicitly allowed in the service rule.",
        "Chỉ dừng với lý do quy định dịch vụ cho phép.",
      ),
      t(
        "Record start, end and reason for each allowed pause.",
        "Ghi mốc đầu, cuối và lý do của mỗi khoảng dừng hợp lệ.",
      ),
      t(
        "Pause whenever internal work is inconvenient.",
        "Dừng bất cứ khi nào nội bộ khó bố trí xử lý.",
      ),
      t("Do not record any pause event.", "Không ghi mốc dừng nào."),
    ),
    both(
      t(
        "The dashboard shows five fewer files. Staff claim productivity rose, but arrivals were eight lower. Select two responses.",
        "Bảng theo dõi bớt năm hồ sơ. Nhân viên nói năng suất tăng nhưng số đến giảm tám. Chọn hai cách phản hồi.",
      ),
      t(
        "Reconcile opening, arrivals and all exits.",
        "Đối chiếu tồn đầu, số đến và mọi lượt ra.",
      ),
      t(
        "Compare output per staffed work period under a similar mix.",
        "So số xử lý theo thời gian làm việc có người trực, với cơ cấu tương đương.",
      ),
      t(
        "Interpret the stock decrease as a productivity gain without checking.",
        "Coi tồn giảm là năng suất tăng mà không kiểm.",
      ),
      t(
        "Ignore withdrawals because they are not resolved.",
        "Bỏ lượt rút vì chưa xét xong.",
      ),
    ),
    both(
      t(
        "An interface hides cases with missing claim IDs although intake received them. Select two actions for reconciliation.",
        "Giao diện ẩn hồ sơ thiếu mã dù quầy đã tiếp nhận. Chọn hai việc để đối chiếu.",
      ),
      t(
        "Keep the unlinked intake evidence for repair.",
        "Giữ bằng chứng tiếp nhận chưa ghép được để sửa.",
      ),
      t(
        "Keep a separate unmatched count until valid IDs are established.",
        "Đếm riêng hồ sơ chưa khớp đến khi xác định mã hợp lệ.",
      ),
      t(
        "Assign the nearest-looking claim ID with no other evidence.",
        "Gán mã trông gần giống nhất dù không có bằng chứng khác.",
      ),
      t(
        "Treat hidden items as nonexistent.",
        "Coi mục bị ẩn là không tồn tại.",
      ),
    ),
    both(
      t(
        "At two sites the review step takes equal active time, but one site holds complete claims overnight. Select two inputs needed to choose an intervention.",
        "Hai nơi xét mất cùng thời gian làm trực tiếp, nhưng một nơi để hồ sơ đủ qua đêm. Chọn hai đầu vào để chọn cách cải thiện.",
      ),
      t(
        "Start and receipt events at both sites on comparable clocks.",
        "Mốc chuyển và nhận ở hai nơi đo theo cách giống nhau.",
      ),
      t(
        "Staffing and release rules governing the overnight handoff.",
        "Lịch trực và quy tắc chuyển chi phối bước bàn giao qua đêm.",
      ),
      t("A comparison of review text colours.", "So màu chữ ở bước xét."),
      t(
        "Assume the longer total must be slower active review.",
        "Coi tổng lâu hơn chắc chắn là do người xét làm chậm hơn.",
      ),
    ),
    both(
      t(
        "A design substitutes an auto-reply for authorised sign-off. Select two criteria for assessing the substitution.",
        "Thiết kế thay xác nhận của người có quyền bằng thư tự động. Chọn hai tiêu chí đánh giá.",
      ),
      t(
        "Check exactly what decision the auto-reply attests to.",
        "Kiểm thư tự động xác nhận chính xác điều gì.",
      ),
      t(
        "Require evidence that the authorized decision remains intact.",
        "Yêu cầu bằng chứng quyết định có thẩm quyền vẫn được giữ.",
      ),
      t(
        "Assume any outgoing message proves authorized review.",
        "Coi thư đi bất kỳ là bằng chứng đã được duyệt đúng quyền.",
      ),
      t("Compare only transmission speed.", "Chỉ so tốc độ gửi."),
    ),
    both(
      t(
        "Same-day files receive short checks; high-value files require two approvals. A new report uses one combined median. Select two review actions.",
        "Hồ sơ trong ngày được kiểm nhanh; hồ sơ giá trị lớn cần hai lượt duyệt. Báo cáo mới chỉ có một trung vị chung. Chọn hai việc nên làm.",
      ),
      t(
        "Report timing by approval path as well as overall.",
        "Báo thời gian theo từng tuyến duyệt bên cạnh số chung.",
      ),
      t(
        "Test that both required approvals stay visible on high-value files.",
        "Kiểm cả hai lượt duyệt bắt buộc còn truy được trên hồ sơ giá trị lớn.",
      ),
      t(
        "Use the median to infer compliance for every file.",
        "Dùng trung vị để suy mọi hồ sơ đều tuân thủ.",
      ),
      t(
        "Remove high-value files without saying so.",
        "Bỏ hồ sơ giá trị lớn mà không ghi rõ.",
      ),
    ),
    both(
      t(
        "One team reports 'complete' at authorization and another at receipt by the claimant. Select two changes for a valid comparison.",
        "Một nơi báo 'xong' khi duyệt, nơi kia báo 'xong' khi người nộp nhận thông báo. Chọn hai thay đổi để so đúng.",
      ),
      t(
        "Agree on one observable end event for the shared outcome.",
        "Thống nhất một mốc cuối quan sát được cho chỉ số chung.",
      ),
      t(
        "Recompute both metrics from that event where evidence exists.",
        "Tính lại hai chỉ số theo mốc đó ở nơi có bằng chứng.",
      ),
      t(
        "Average the two metrics as reported.",
        "Lấy trung bình hai số như báo cáo hiện tại.",
      ),
      t(
        "Treat their labels as proof of identical definitions.",
        "Coi tên giống nhau là đủ chứng minh định nghĩa giống nhau.",
      ),
    ),
    both(
      t(
        "A target flow has a path for eligible and ineligible cases but none for missing proof. Select two additions.",
        "Luồng mục tiêu có nhánh đủ và không đủ điều kiện nhưng thiếu nhánh chưa có chứng từ. Chọn hai phần cần bổ sung.",
      ),
      t(
        "Add a waiting-for-proof state with an owner.",
        "Thêm trạng thái chờ chứng từ và người phụ trách.",
      ),
      t(
        "Specify the event that returns a case to verification.",
        "Ghi mốc đưa hồ sơ trở lại bước kiểm.",
      ),
      t(
        "Route undocumented cases to payment.",
        "Chuyển hồ sơ chưa có chứng từ sang chi tiền.",
      ),
      t(
        "Treat missing proof as automatic permanent denial in all cases.",
        "Luôn coi thiếu chứng từ là từ chối vĩnh viễn.",
      ),
    ),
    both(
      t(
        "A reviewer asks whether a twenty-minute saved interval represents twenty minutes of saved worker effort. Two four-minute tasks overlap for two minutes. Select two truths.",
        "Người xét hỏi rút 20 phút đầu–cuối có nghĩa tiết kiệm 20 phút công không. Hai việc, mỗi việc bốn phút, chồng hai phút. Chọn hai câu đúng.",
      ),
      t(
        "The tasks represent eight person-minutes of direct work if done by different people.",
        "Nếu hai người làm riêng thì có tám phút công trực tiếp.",
      ),
      t(
        "Reduced elapsed time may come from reduced waiting instead of reduced effort.",
        "Thời gian đầu–cuối giảm có thể do bớt chờ chứ không giảm công.",
      ),
      t(
        "An overlapping interval must always be counted twice in elapsed time.",
        "Khoảng chồng lên nhau luôn phải đếm hai lần vào thời gian đầu–cuối.",
      ),
      t(
        "Eight person-minutes prove the whole case lasted eight minutes.",
        "Tám phút công chứng minh cả hồ sơ kéo dài tám phút.",
      ),
    ),
  ],
  [
    both(
      t(
        "A counter shortens review while a downstream supervisor must now repair records. Choose both pieces of evidence needed before roll-out.",
        "Quầy rút ngắn xét, nhưng giám sát ở khâu sau phải sửa hồ sơ. Chọn hai bằng chứng cần trước khi mở rộng.",
      ),
      t(
        "Time from entry to usable decision.",
        "Thời gian từ nhận đến quyết định dùng được.",
      ),
      t(
        "Frequency and effort of downstream repair.",
        "Số lượt và công sửa ở khâu sau.",
      ),
      t(
        "Only the time on the redesigned screen.",
        "Chỉ thời gian trên màn hình mới.",
      ),
      t(
        "A faster estimate that assumes no repairs.",
        "Ước lượng nhanh hơn dựa trên giả định không sửa.",
      ),
    ),
    both(
      t(
        "An automated reminder is well received, but completion stays flat. Choose two questions to investigate rather than treating satisfaction as proof of success.",
        "Nhắc tự động được đón nhận nhưng tỷ lệ hoàn tất không đổi. Chọn hai câu hỏi cần kiểm thay vì coi hài lòng là đã thành công.",
      ),
      t(
        "Who got the reminder and when in the process?",
        "Ai nhận nhắc và nhận ở bước nào?",
      ),
      t(
        "Which other dependency still keeps claims open?",
        "Phụ thuộc nào khác khiến hồ sơ còn mở?",
      ),
      t(
        "Can comments substitute for completion data?",
        "Có thể lấy lời khen thay số hoàn thành không?",
      ),
      t(
        "How can noncompleters be omitted from the denominator?",
        "Làm sao bỏ người chưa xong khỏi mẫu số?",
      ),
    ),
    both(
      t(
        "A new process accepts a valid backup sign-off but the records cannot show its source. Select two actions.",
        "Quy trình mới nhận chữ ký thay đúng thẩm quyền nhưng dữ liệu không truy được nguồn. Chọn hai việc.",
      ),
      t(
        "Record the signer's authority and the case key.",
        "Ghi quyền người ký và mã hồ sơ.",
      ),
      t(
        "Rerun the exception and verify the evidence reaches the downstream log.",
        "Thử lại ngoại lệ và kiểm bằng chứng vào sổ khâu sau.",
      ),
      t("Record only the total number signed.", "Chỉ ghi tổng số đã ký."),
      t(
        "Remove source verification until after full adoption.",
        "Bỏ xác minh nguồn đến sau khi triển khai toàn bộ.",
      ),
    ),
    both(
      t(
        "A case hit its time target but a duplicate retry created two instructions and only one went downstream. Choose two defensible statements.",
        "Hồ sơ đúng hạn nhưng gửi lại sinh hai lệnh, chỉ một lệnh đi tiếp. Chọn hai câu có căn cứ.",
      ),
      t(
        "The case passes timeliness but exposes a duplicate-creation defect.",
        "Hồ sơ đạt đúng hạn nhưng lộ lỗi sinh lệnh trùng.",
      ),
      t(
        "Stress-test retries and verify which instruction is effective.",
        "Thử tải các lượt gửi lại và kiểm lệnh nào có hiệu lực.",
      ),
      t(
        "No action is needed because execution happened once.",
        "Không cần xử lý vì thực tế mới thực hiện một lần.",
      ),
      t(
        "Count two timely cases from the two instructions.",
        "Tính hai hồ sơ đúng hạn từ hai lệnh.",
      ),
    ),
    both(
      t(
        "An exception owner is named, but the catch-up plan gives that person no capacity and deadlines continue to pass. Select two actions.",
        "Đã ghi người phụ trách ngoại lệ nhưng kế hoạch không chừa thời gian cho người đó và hồ sơ tiếp tục quá hạn. Chọn hai việc.",
      ),
      t(
        "Check actual staffed capacity and queue growth for this segment.",
        "Kiểm giờ có người làm và tăng tồn ở nhóm này.",
      ),
      t(
        "Test the revised allocation before widening the pilot.",
        "Thử lại cách phân bổ người trước khi mở rộng.",
      ),
      t(
        "Treat a name in the chart as equivalent to available capacity.",
        "Coi có tên trên sơ đồ là có đủ thời gian làm.",
      ),
      t(
        "Average these cases into faster routine cases and approve.",
        "Gộp với hồ sơ thường nhanh rồi duyệt.",
      ),
    ),
    both(
      t(
        "A proposed rule passes tests exactly above a threshold, but inspection shows the wording says ‘at least’. Select two actions.",
        "Quy tắc thử chỉ đạt ở mức trên ngưỡng, nhưng văn bản ghi ‘ít nhất’. Chọn hai việc.",
      ),
      t(
        "Test the exact threshold explicitly.",
        "Kiểm riêng giá trị đúng bằng ngưỡng.",
      ),
      t(
        "Agree the intended boundary and record the expected routing.",
        "Chốt ranh giới đúng theo quy định và ghi hồ sơ phải đi nhánh nào.",
      ),
      t(
        "Round away all boundary cases.",
        "Làm tròn để bỏ mọi trường hợp biên.",
      ),
      t(
        "Assume the wording and observed behavior cannot differ.",
        "Cho rằng văn bản không thể khác cách hệ thống chạy.",
      ),
    ),
    both(
      t(
        "A customer can receive a notice before funds, and neither timestamps the other. Choose two decisions for the pilot report.",
        "Người nộp có thể nhận báo trước khi tiền về; hai mốc ghi riêng. Chọn hai quyết định khi báo cáo thử.",
      ),
      t(
        "Keep the notice and funds outcomes separate.",
        "Giữ kết quả nhận thông báo và nhận tiền thành hai chỉ số.",
      ),
      t(
        "Link both events by case ID without claiming they occur together.",
        "Nối hai mốc theo mã hồ sơ, không nói chúng xảy ra đồng thời.",
      ),
      t(
        "Use the notice as confirmation that funds arrived.",
        "Coi báo gửi là xác nhận tiền đã về.",
      ),
      t(
        "Merge both into whichever event is easiest to extract.",
        "Gộp cả hai vào mốc dễ lấy nhất.",
      ),
    ),
    both(
      t(
        "A high-volume ordinary path passes, but its exemption route skips review for cases that are not eligible for the exemption. Select two responses.",
        "Luồng thường nhiều hồ sơ đạt, nhưng nhánh miễn kiểm bỏ xét cả hồ sơ không thuộc diện miễn. Chọn hai việc.",
      ),
      t(
        "Stop extending the exemption until the routing rule is fixed.",
        "Không mở rộng nhánh miễn trước khi sửa điều kiện rẽ.",
      ),
      t(
        "Test one qualifying and one nonqualifying case around the exemption boundary.",
        "Thử một hồ sơ đủ và một hồ sơ không đủ ở sát ranh giới miễn.",
      ),
      t(
        "Rank the path only by how many cases it serves.",
        "Xếp giá trị của luồng chỉ theo số hồ sơ phục vụ.",
      ),
      t(
        "Remove the nonqualifying tests.",
        "Bỏ các ca không đủ điều kiện khỏi bộ kiểm.",
      ),
    ),
    both(
      t(
        "A handoff team records one response per email, but a single email can contain two distinct claims. Choose two ways to avoid a misleading report.",
        "Bên nhận ghi một phản hồi mỗi email, nhưng một email có thể chứa hai hồ sơ. Chọn hai cách tránh báo sai.",
      ),
      t(
        "Measure claim-level coverage using each distinct ID.",
        "Đo độ bao phủ theo từng mã hồ sơ không lặp.",
      ),
      t(
        "Check that the acknowledgement identifies both records.",
        "Kiểm xác nhận nêu cả hai mã.",
      ),
      t(
        "Use the response count to represent claims accepted.",
        "Lấy số thư phản hồi làm số hồ sơ đã nhận.",
      ),
      t(
        "Assume only the first attachment can be relevant.",
        "Mặc định chỉ tệp đầu có liên quan.",
      ),
    ),
    both(
      t(
        "The pilot took fewer days than the baseline and the team wants one overall comparison. Select two steps that make its decision credible.",
        "Đợt thử ngắn ngày hơn đợt trước và nhóm muốn so bằng một số chung. Chọn hai bước để đề xuất có căn cứ.",
      ),
      t(
        "Set a shared follow-up horizon before classifying on-time outcomes.",
        "Đặt cùng khoảng theo dõi trước khi phân loại đúng hạn.",
      ),
      t(
        "Show immature cases separately so the shorter period does not hide misses.",
        "Báo riêng hồ sơ chưa đến hạn để kỳ ngắn không làm mất dấu ca trễ.",
      ),
      t(
        "Use different clocks to fit each observed result.",
        "Tùy kết quả để dùng cách tính giờ khác nhau.",
      ),
      t(
        "Discard ongoing cases without reporting them.",
        "Bỏ hồ sơ đang xử lý mà không báo.",
      ),
    ),
  ],
];

export function enterpriseReview() {
  const id = baCourseId + "-enterprise";
  const pool = analyticsPool(id, {
    easy: [
      { key: "interpret", cases: decisionChecks },
      { key: "count", cases: quantitative },
    ],
    medium: [
      { key: "apply", cases: apply },
      { key: "compare", cases: transfers[0] },
    ],
    hard: [
      { key: "reconcile", cases: transfers[1] },
      { key: "decide", cases: transfers[2] },
      { key: "operations-capacity", cases: enterpriseOperationsReview },
    ],
    match: processObservations,
    diagnose: processCorrections,
  });
  return composeAssessment(id + "-review", [pool], "SECTION_REVIEW");
}
