import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { baCourseId, t } from "./model";
import { planningCapacityReview } from "./capacity-review";

type PlanningDecision = readonly [Text, Text, Text, Text, Text];
const decisions: readonly PlanningDecision[] = [
  [
    t(
      "The analyst writes a refund rule, but the policy owner has not reviewed it.",
      "Người phân tích viết quy tắc hoàn tiền, nhưng người phụ trách chính sách chưa xem.",
    ),
    t(
      "Keep the rule draft pending approval.",
      "Giữ trạng thái dự thảo chờ duyệt.",
    ),
    t(
      "Name the policy owner as accountable for the decision.",
      "Ghi người phụ trách chính sách là người chốt.",
    ),
    t(
      "Treat the file author as the final approver.",
      "Coi người soạn là người duyệt cuối.",
    ),
    t(
      "Release a draft because no one objected.",
      "Đưa bản nháp vào dùng vì chưa ai phản đối.",
    ),
  ],
  [
    t(
      "Weekend staff cannot attend a session used to define late returns.",
      "Ca cuối tuần không dự được buổi định nghĩa trường hợp trả trễ.",
    ),
    t(
      "Record that weekend evidence is still missing.",
      "Ghi chưa có bằng chứng từ ca cuối tuần.",
    ),
    t(
      "Arrange observed samples or a comparable authorized source for that shift.",
      "Bố trí quan sát mẫu hoặc nguồn tương đương được phép của ca đó.",
    ),
    t(
      "Assume the weekday account represents all shifts.",
      "Coi lời kể ca trong tuần đại diện mọi ca.",
    ),
    t(
      "Declare the missing shift outside scope without a decision.",
      "Tự bỏ ca chưa gặp khỏi phạm vi.",
    ),
  ],
  [
    t(
      "Two departments need to make separate, binding approvals.",
      "Hai phòng phải ra hai quyết định duyệt độc lập, đều có hiệu lực.",
    ),
    t(
      "Represent the approvals as separate decision rows.",
      "Ghi hai lượt duyệt thành hai dòng.",
    ),
    t(
      "Set one accountable role and evidence requirements for each.",
      "Ghi một vai trò chốt và bằng chứng cần cho từng dòng.",
    ),
    t(
      "Leave both approvals as one row with no named authority.",
      "Gộp hai lượt thành một dòng không ghi thẩm quyền.",
    ),
    t(
      "Treat the first department's signature as covering both.",
      "Coi chữ ký phòng đầu thay được cả hai.",
    ),
  ],
  [
    t(
      "A prototype label is easy to change; the retention rule has serious consequences.",
      "Nhãn trên mẫu dễ sửa; quy tắc lưu hồ sơ có hậu quả lớn.",
    ),
    t(
      "Set different review depths based on the decision risk.",
      "Đặt mức xem khác nhau theo rủi ro quyết định.",
    ),
    t(
      "Require traceable authority and exception evidence for retention.",
      "Yêu cầu truy được quyền duyệt và bằng chứng ngoại lệ cho việc lưu.",
    ),
    t(
      "Give both changes the wording workshop only.",
      "Cho cả hai thay đổi qua mỗi buổi xem câu chữ.",
    ),
    t(
      "Avoid any approval because the work is iterative.",
      "Bỏ duyệt vì dự án làm theo vòng lặp.",
    ),
  ],
  [
    t(
      "A grant analyst can see summaries but not raw records with personal identifiers.",
      "Người phân tích khoản hỗ trợ được xem tổng hợp nhưng không được xem dữ liệu nhận dạng.",
    ),
    t(
      "Keep raw notes in restricted storage.",
      "Giữ ghi chép gốc ở nơi hạn chế truy cập.",
    ),
    t(
      "Share a permitted summary with stable source references.",
      "Chia sẻ bản tổng hợp được phép, có mã nguồn ổn định.",
    ),
    t(
      "Copy names into the general decision sheet.",
      "Chép tên thật vào bảng quyết định dùng chung.",
    ),
    t(
      "Send the raw file and ask recipients not to open it.",
      "Gửi tệp gốc rồi nhờ người nhận đừng mở.",
    ),
  ],
  [
    t(
      "A team is asked to 'build a new intake app' before the source of delay is known.",
      "Nhóm được giao 'làm ứng dụng tiếp nhận mới' khi chưa rõ vì sao chậm.",
    ),
    t(
      "Define a work package with evidence on the delay.",
      "Đặt gói việc thu bằng chứng về chỗ chậm.",
    ),
    t(
      "Keep the proposed feature separate from the decision about the need.",
      "Tách chức năng đề xuất khỏi quyết định về nhu cầu.",
    ),
    t(
      "Treat naming an app as evidence the need was verified.",
      "Coi đặt tên ứng dụng là đã kiểm được nhu cầu.",
    ),
    t(
      "Authorize procurement before measuring the bottleneck.",
      "Duyệt mua trước khi đo điểm nghẽn.",
    ),
  ],
  [
    t(
      "An external service owner signs the field contract Tuesday after its last scheduled review.",
      "Người phụ trách dịch vụ ngoài chỉ ký đặc tả trường sau giờ xem cuối đã xếp thứ Ba.",
    ),
    t(
      "Record the external commitment as a dependency.",
      "Ghi cam kết từ bên ngoài là một phụ thuộc.",
    ),
    t(
      "Move the downstream decision or book an authorized later review.",
      "Dời quyết định phụ thuộc hoặc đặt thêm lịch xem có thẩm quyền.",
    ),
    t(
      "Mark the old review complete before the evidence existed.",
      "Ghi buổi cũ đã chốt trước khi có bằng chứng.",
    ),
    t(
      "Keep the date by skipping the required check.",
      "Giữ ngày bằng cách bỏ bước kiểm bắt buộc.",
    ),
  ],
  [
    t(
      "The team spent eight hours; a new request would add a separate observation workshop.",
      "Nhóm đã dùng tám giờ; đề nghị mới sẽ thêm một buổi quan sát.",
    ),
    t(
      "Retain actual effort and estimate approved remaining work separately.",
      "Giữ công đã dùng và tính phần còn lại trong phạm vi đã duyệt.",
    ),
    t(
      "Show the new workshop as a conditional scope and effort change.",
      "Báo buổi mới là đổi phạm vi và công có điều kiện.",
    ),
    t(
      "Change the hours already spent to include an unrun workshop.",
      "Sửa công đã dùng để cộng buổi chưa thực hiện.",
    ),
    t(
      "Erase the baseline to make the variance disappear.",
      "Xóa mốc ban đầu để khỏi thấy chênh.",
    ),
  ],
  [
    t(
      "Two analysts plan independent tasks at the same time, but both require the same subject expert.",
      "Hai người định làm hai việc độc lập cùng lúc, nhưng cả hai cần đúng một chuyên gia.",
    ),
    t(
      "Treat expert capacity as a shared schedule constraint.",
      "Coi thời gian của chuyên gia là ràng buộc dùng chung.",
    ),
    t(
      "Reserve or stagger the expert's time before promising finish dates.",
      "Đặt lịch hoặc xếp xen giờ chuyên gia trước khi hứa mốc xong.",
    ),
    t(
      "Assume independent tasks also have unlimited capacity.",
      "Coi việc độc lập là có nguồn lực không giới hạn.",
    ),
    t(
      "Count the same expert hour twice as available capacity.",
      "Tính cùng một giờ chuyên gia thành hai giờ có sẵn.",
    ),
  ],
  [
    t(
      "An iteration ends with feedback and a revised mock-up, but no working release.",
      "Hết một vòng có phản hồi và bản mẫu sửa, nhưng chưa có bản hoạt động bàn giao.",
    ),
    t(
      "Record an iteration without claiming a delivered increment.",
      "Ghi đã làm một vòng, không nói đã bàn giao một phần dùng được.",
    ),
    t(
      "Schedule a separate acceptance gate for the eventual deliverable.",
      "Lập mốc chấp nhận riêng cho đầu ra sẽ bàn giao.",
    ),
    t(
      "Treat every iteration as a live release.",
      "Coi mọi vòng lặp là đã phát hành thật.",
    ),
    t(
      "Discard the feedback because no code shipped.",
      "Bỏ phản hồi vì chưa ra mã chạy.",
    ),
  ],
];

const understanding = decisions.map(
  ([situation, interpretation, , wrong1, wrong2]) =>
    one(
      t(
        `${situation[0]} Which statement belongs in the planning record?`,
        `${situation[1]} Nên ghi gì vào kế hoạch?`,
      ),
      interpretation,
      wrong1,
      wrong2,
      t(
        "No follow-up or responsible role is needed.",
        "Không cần việc tiếp theo hoặc người phụ trách.",
      ),
    ),
);
const judgments = decisions.map(([situation, a, b, c, d]) =>
  both(
    t(
      `${situation[0]} Choose the right interpretation and a response.`,
      `${situation[1]} Chọn nhận định đúng và cách xử lý.`,
    ),
    a,
    b,
    c,
    d,
  ),
);

const interviews = [
  [2, 3, 30, 20, 60],
  [1, 5, 30, 15, 45],
  [4, 2, 45, 15, 60],
  [2, 6, 30, 15, 90],
  [1, 4, 30, 15, 75],
  [3, 4, 45, 30, 30],
  [2, 2, 60, 15, 75],
  [1, 3, 40, 20, 75],
  [3, 5, 30, 10, 30],
  [2, 4, 35, 25, 55],
] as const;
const minutes = (n: number) => t(`${n} person-minutes`, `${n} phút công`);
const quantify = interviews.map(
  ([setupHours, sessions, meeting, notes, synth]) => {
    const setup = setupHours * 60;
    const actual = setup + sessions * (meeting + notes) + synth;
    return one(
      t(
        `Setup takes ${setup} minutes, ${sessions} interviews take ${meeting} minutes each and notes take ${notes} minutes per interview. Synthesis is another ${synth} minutes. With one analyst, what effort is required?`,
        `Chuẩn bị ${setup} phút, ${sessions} cuộc hỏi mỗi cuộc ${meeting} phút, ghi chép mỗi cuộc ${notes} phút. Tổng hợp thêm ${synth} phút. Một người làm thì cần bao nhiêu công?`,
      ),
      minutes(actual),
      minutes(actual - synth),
      minutes(actual - synth - sessions * notes),
      minutes(actual + setup),
    );
  },
);

const windows = [
  [1, 3, 3, 6],
  [2, 4, 4, 7],
  [3, 1, 2, 4],
  [6, 4, 5, 9],
  [4, 6, 5, 8],
  [1, 4, 3, 5],
  [7, 1, 6, 10],
  [3, 5, 5, 6],
  [4, 2, 3, 7],
  [5, 6, 6, 9],
] as const;
const sequence = windows.map(([a, b, early, late]) => {
  const ready = Math.max(a, b);
  const date = (n: number) => t(`Approval: day ${n}.`, `Duyệt: ngày ${n}.`);
  const input = (n: number) =>
    t(`Evidence complete: end of day ${n}.`, `Đủ bằng chứng: cuối ngày ${n}.`);
  return both(
    t(
      `Two required inputs finish at the end of days ${a} and ${b}. The approver meets only at the start of day ${early} or ${late}. Choose the evidence-ready time and earliest feasible approval.`,
      `Hai đầu vào bắt buộc xong cuối ngày ${a} và ${b}. Người duyệt chỉ họp đầu ngày ${early} hoặc ${late}. Chọn mốc đủ bằng chứng và ngày duyệt sớm nhất.`,
    ),
    input(ready),
    date(late),
    input(Math.min(a, b)),
    date(early),
  );
});

const adjustments = [
  [13, 7, 5, 26],
  [8, 6, 3, 16],
  [21, 12, 9, 42],
  [11, 8, 7, 18],
  [16, 3, 5, 27],
  [6, 12, 4, 25],
  [24, 12, 6, 40],
  [9, 5, 6, 16],
  [19, 7, 4, 22],
  [4, 9, 6, 14],
] as const;
const scenarios = adjustments.map(([actual, remaining, extra, original]) => {
  const hours = (n: number, expanded: boolean) =>
    t(
      `${expanded ? "If approved" : "Current scope"}: ${n} hours.`,
      `${expanded ? "Nếu duyệt thêm" : "Phạm vi hiện tại"}: ${n} giờ.`,
    );
  return both(
    t(
      `Baseline was ${original} hours. Actual effort so far is ${actual} and ${remaining} remain in approved scope. A separate request would add ${extra} hours if authorized. Choose both accurate forecasts.`,
      `Mốc cũ ${original} giờ. Đã dùng ${actual}, còn ${remaining} giờ thuộc phạm vi đã duyệt. Đề nghị riêng sẽ thêm ${extra} giờ nếu được phép. Chọn hai dự tính đúng.`,
    ),
    hours(actual + remaining, false),
    hours(actual + remaining + extra, true),
    hours(remaining, false),
    hours(remaining + extra, true),
  );
});
const constraints = [
  [
    t(
      "One course team can observe a morning shift or a busy afternoon shift; operations vary.",
      "Nhóm chỉ quan sát được ca sáng hoặc ca chiều đông; cách làm khác nhau.",
    ),
    t(
      "Sample or verify the less observed shift before generalizing.",
      "Lấy mẫu hoặc kiểm ca ít được xem trước khi kết luận chung.",
    ),
    t(
      "Keep the missing condition open in the review record.",
      "Giữ điều kiện chưa rõ ở trạng thái còn mở.",
    ),
    t(
      "Mark both shifts equivalent without checking.",
      "Coi hai ca giống nhau mà không kiểm.",
    ),
    t(
      "Delete any sample that contradicts the chosen shift.",
      "Xóa mẫu trái với ca đã chọn.",
    ),
  ],
  [
    t(
      "A two-day delay blocks a legal decision, while a draft template can proceed independently.",
      "Trễ hai ngày chặn quyết định quy định, nhưng soạn mẫu không phụ thuộc.",
    ),
    t(
      "Update the legal decision date and affected successors.",
      "Cập nhật ngày chốt quy định và các việc phụ thuộc.",
    ),
    t(
      "Continue the independently reviewable template work.",
      "Tiếp tục phần mẫu có thể xem độc lập.",
    ),
    t(
      "Cancel all work regardless of dependencies.",
      "Hủy mọi việc không xét phụ thuộc.",
    ),
    t(
      "Mark the legal decision complete to preserve the date.",
      "Ghi đã chốt quy định để giữ ngày.",
    ),
  ],
  [
    t(
      "The last workshop filled its slot but yielded contradictory views.",
      "Buổi cuối đã họp đủ giờ nhưng ý kiến còn mâu thuẫn.",
    ),
    t(
      "Separate consumed effort from evidence accepted.",
      "Tách công đã dùng khỏi bằng chứng đã chấp nhận.",
    ),
    t(
      "Plan targeted follow-up for disagreements before sign-off.",
      "Lên lịch làm rõ đúng chỗ bất đồng trước khi duyệt.",
    ),
    t(
      "Assume attending the workshop approved every statement.",
      "Coi dự họp là đã duyệt mọi ý kiến.",
    ),
    t(
      "Suppress one account because the meeting ended.",
      "Bỏ một lời kể vì cuộc họp đã hết.",
    ),
  ],
  [
    t(
      "Only one of three specialists has approval authority and will be away on publication day.",
      "Chỉ một trong ba chuyên gia có quyền duyệt và người đó vắng ngày công bố.",
    ),
    t(
      "Establish a documented substitute or move the approval window.",
      "Chốt người thay có ghi nhận hoặc dời giờ duyệt.",
    ),
    t(
      "Confirm which work needs the authority before release.",
      "Xác định phần nào cần quyền đó trước khi đưa vào dùng.",
    ),
    t(
      "Treat any specialist's reply as approval.",
      "Coi chuyên gia nào trả lời cũng là duyệt.",
    ),
    t(
      "Change the date without informing dependent teams.",
      "Đổi lịch mà không báo nhóm phụ thuộc.",
    ),
  ],
  [
    t(
      "One report redesign is easily reversed but shared payment routing cannot be safely tried without approval.",
      "Sửa báo cáo dễ đổi lại, nhưng luồng chi chung không thể thử an toàn khi chưa duyệt.",
    ),
    t(
      "Use a lighter checkpoint for the reversible report.",
      "Dùng mốc xem gọn hơn cho báo cáo dễ đổi lại.",
    ),
    t(
      "Require explicit authority and exception testing for payment.",
      "Yêu cầu quyền duyệt rõ ràng và thử ngoại lệ cho luồng chi.",
    ),
    t(
      "Use informal feedback as the only payment control.",
      "Chỉ dùng phản hồi không chính thức cho luồng chi.",
    ),
    t(
      "Skip both reviews because they occur in one iteration.",
      "Bỏ cả hai lần xem vì cùng một vòng.",
    ),
  ],
  [
    t(
      "A benefits owner can approve indicators but cannot change the supplier schedule.",
      "Người phụ trách lợi ích được duyệt chỉ số nhưng không được đổi lịch nhà cung cấp.",
    ),
    t(
      "List separate decisions and their authorities.",
      "Liệt kê riêng quyết định và người có quyền.",
    ),
    t(
      "Track supplier schedule as an external dependency.",
      "Theo dõi lịch nhà cung cấp là phụ thuộc bên ngoài.",
    ),
    t(
      "Use one generic approver for everything.",
      "Ghi một người duyệt chung cho mọi việc.",
    ),
    t(
      "Assume agreeing metrics changes supplier commitments.",
      "Coi chốt chỉ số là đã đổi cam kết nhà cung cấp.",
    ),
  ],
  [
    t(
      "The template was marked final, but the signed decision refers to an earlier version.",
      "Mẫu được ghi bản cuối, nhưng quyết định ký dẫn phiên bản trước.",
    ),
    t(
      "Retain the exact accepted version and decision link.",
      "Giữ đúng bản được chấp nhận và liên kết quyết định.",
    ),
    t(
      "Have the revised content checked separately before calling it approved.",
      "Cho xem phần sửa riêng trước khi gọi là đã duyệt.",
    ),
    t(
      "Rename the draft to reuse the earlier signature.",
      "Đổi tên bản nháp để dùng lại chữ ký cũ.",
    ),
    t(
      "Delete accepted versions to simplify access.",
      "Xóa bản đã chấp nhận cho gọn.",
    ),
  ],
  [
    t(
      "One interview's recordings include identifiers but the planning reviewer only needs timing evidence.",
      "Bản ghi phỏng vấn có thông tin nhận dạng nhưng người xem kế hoạch chỉ cần giờ.",
    ),
    t(
      "Share the allowed anonymized timing summary.",
      "Gửi bảng tóm tắt mốc giờ đã bỏ nhận dạng theo quyền.",
    ),
    t(
      "Preserve a controlled reference to the underlying evidence.",
      "Giữ tham chiếu tới bằng chứng gốc có kiểm soát.",
    ),
    t(
      "Send all identifiers because one field is relevant.",
      "Gửi mọi thông tin nhận dạng vì có một trường cần dùng.",
    ),
    t(
      "Delete the entire audit trail automatically.",
      "Tự xóa toàn bộ dấu vết đối chiếu.",
    ),
  ],
  [
    t(
      "A synthesis task was estimated before a large second batch of records arrived.",
      "Phần tổng hợp được ước trước khi có thêm một đợt hồ sơ lớn.",
    ),
    t(
      "Keep actual effort and the previous estimate visible.",
      "Giữ công thực tế và ước lượng trước để đối chiếu.",
    ),
    t(
      "Re-estimate remaining synthesis based on supported record volume.",
      "Ước lại phần tổng hợp dựa trên lượng hồ sơ đã xác nhận.",
    ),
    t(
      "Increase actual hours without doing more work.",
      "Tự tăng giờ thực tế dù chưa làm thêm.",
    ),
    t(
      "Hide the new batch from the forecast.",
      "Giấu đợt hồ sơ mới khỏi dự tính.",
    ),
  ],
  [
    t(
      "The team can show two sketches but does not know whether the requested control is feasible.",
      "Nhóm có hai bản phác nhưng chưa biết điều kiện kiểm đề nghị có thực hiện được không.",
    ),
    t(
      "Plan a test addressing the unresolved control.",
      "Lập kiểm thử đúng vào điều kiện còn chưa rõ.",
    ),
    t(
      "Set a checkpoint for the authorized owner before commitment.",
      "Đặt mốc để người có quyền xem trước khi cam kết.",
    ),
    t(
      "Label mock-up review as verified operational feasibility.",
      "Gọi xem bản vẽ là đã chứng minh vận hành được.",
    ),
    t(
      "Spend the full budget before reviewing the control.",
      "Chi toàn bộ kinh phí trước khi kiểm điều kiện.",
    ),
  ],
] satisfies readonly PlanningDecision[];

const matching: Pair[] = decisions
  .slice(0, 6)
  .map(([situation, outcome]) => [situation, outcome]);
const corrections: Pair[] = constraints
  .slice(4)
  .map(([situation, , fix]) => [situation, fix]);

export function planningReview() {
  const id = baCourseId + "-planning";
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          { key: "records", cases: understanding },
          { key: "estimate", cases: quantify },
        ],
        medium: [
          { key: "judge", cases: judgments },
          { key: "sequence", cases: sequence },
        ],
        hard: [
          { key: "forecast", cases: scenarios },
          { key: "capacity-and-quality", cases: planningCapacityReview },
          {
            key: "constraints",
            cases: constraints.map(([p, a, b, c, d]) =>
              both(
                t(
                  `${p[0]} Select both defensible actions.`,
                  `${p[1]} Chọn hai việc có căn cứ.`,
                ),
                a,
                b,
                c,
                d,
              ),
            ),
          },
        ],
        match: matching,
        diagnose: corrections,
      }),
    ],
    "SECTION_REVIEW",
  );
}
