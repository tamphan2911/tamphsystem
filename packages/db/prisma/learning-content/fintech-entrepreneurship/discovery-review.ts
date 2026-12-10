import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import { fintechCourseId, t } from "./model";

const workflows = [
  t("confirm a provider payout", "xác nhận khoản tiền nhà cung cấp chuyển về"),
  t(
    "check a deposit before releasing a wholesale order",
    "kiểm tiền đặt cọc trước khi xuất đơn bán buôn",
  ),
  t("hand off a disputed invoice", "bàn giao hồ sơ hóa đơn còn tranh chấp"),
  t(
    "match a refund to the original payment",
    "ghép khoản hoàn với giao dịch thanh toán gốc",
  ),
  t(
    "close a merchant's records at the end of a shift",
    "chốt sổ của quầy khi hết ca",
  ),
] as const;
const routes = [
  [15, 9, 5, 1, 4],
  [18, 12, 8, 2, 7],
  [22, 14, 6, 3, 5],
  [16, 8, 3, 2, 2],
  [20, 11, 4, 2, 6],
] as const;

export const discoveryReview = analyticsPool(fintechCourseId + "-discovery", {
  easy: [
    {
      key: "ask-about-the-real-episode",
      cases: workflows.map(([en, vi]) =>
        one(
          t(
            `You want to learn how a customer tries to ${en}. Which opening question is least leading?`,
            `Bạn muốn tìm hiểu khách làm thế nào để ${vi}. Câu mở đầu nào ít dẫn dắt nhất?`,
          ),
          t(
            "Can you describe the most recent time you did that and what happened next?",
            "Anh/chị kể lần gần nhất làm việc đó và việc xảy ra tiếp theo được không?",
          ),
          t(
            "Our tool would make that much easier, wouldn't it?",
            "Công cụ bên em sẽ giúp việc đó dễ hơn nhiều, đúng không?",
          ),
          t(
            "You would buy if we offered automatic alerts, right?",
            "Nếu có cảnh báo tự động thì anh/chị sẽ mua, đúng không?",
          ),
          t(
            "Would you prefer a blue button or a green one to finish the task?",
            "Anh/chị thích bấm nút xanh dương hay xanh lá để làm xong?",
          ),
        ),
      ),
    },
    {
      key: "keep-recruitment-denominators",
      cases: routes.map(([invited, attended, , , booked]) =>
        one(
          t(
            `A route invited ${invited} eligible shops. ${attended} attended and ${booked} booked a follow-up. Which ratio is booking among the original invitees?`,
            `Một kênh mời ${invited} quầy đủ điều kiện. Có ${attended} quầy tham gia và ${booked} đặt lịch tiếp. Tỷ lệ đặt lịch trong danh sách mời ban đầu tính bằng phép chia nào?`,
          ),
          t(`${booked}/${invited}`, `${booked}/${invited}`),
          t(`${booked}/${attended}`, `${booked}/${attended}`),
          t(`${attended}/${invited}`, `${attended}/${invited}`),
          t(`${attended}/${booked}`, `${attended}/${booked}`),
        ),
      ),
    },
    {
      key: "name-the-evidence",
      cases: [
        one(
          t(
            "A manager sends a written request for a later demonstration but does not buy. What was observed?",
            "Quản lý gửi yêu cầu bằng văn bản để xem trình diễn sau nhưng không mua. Quan sát được gì?",
          ),
          t("A request for a demonstration.", "Một yêu cầu xem trình diễn."),
          t("A verified renewal.", "Đã xác minh một lần gia hạn."),
          t("A paid order.", "Đơn đã trả tiền."),
          t("Permission to use every live file.", "Quyền dùng mọi tệp thật."),
        ),
        one(
          t(
            "An owner estimates an old process took 40 minutes but has no timestamps. What kind of evidence is 40 minutes?",
            "Chủ quầy ước cách cũ mất 40 phút nhưng không có thời gian ghi lại. Số 40 phút là loại bằng chứng nào?",
          ),
          t("A self-reported estimate.", "Số ước lượng theo lời kể."),
          t(
            "A verified duration from the real workflow.",
            "Thời lượng quy trình thật đã xác minh.",
          ),
          t(
            "A prototype's measured accuracy.",
            "Độ chính xác nguyên mẫu đã đo.",
          ),
          t("A cash receipt.", "Một khoản tiền thực thu."),
        ),
        one(
          t(
            "A clerk reconstructs a dispute using invented order numbers. What does the demonstration directly show?",
            "Nhân viên dựng lại việc tranh chấp bằng mã đơn giả. Buổi trình diễn trực tiếp cho thấy gì?",
          ),
          t(
            "The steps shown in that reconstruction.",
            "Các bước thể hiện trong lần dựng lại.",
          ),
          t(
            "The exact amount of a real customer's dispute.",
            "Số tiền chính xác của tranh chấp thật.",
          ),
          t(
            "A signed contract for the new tool.",
            "Hợp đồng đã ký mua công cụ mới.",
          ),
          t(
            "The total number of disputes in the market.",
            "Tổng số tranh chấp trên thị trường.",
          ),
        ),
        one(
          t(
            "A co-op votes on purchases centrally, but members do the task. Whose action confirms the purchase decision?",
            "Hợp tác xã quyết mua tập trung còn thành viên làm việc. Hành động của ai xác nhận quyết định mua?",
          ),
          t(
            "The authorized central buyer.",
            "Bên mua tập trung có thẩm quyền.",
          ),
          t("Any member who opens a demo.", "Thành viên bất kỳ mở bản thử."),
          t("A merchant outside the co-op.", "Chủ quầy ngoài hợp tác xã."),
          t(
            "A designer who proposed the button.",
            "Người thiết kế đã đề xuất nút.",
          ),
        ),
        one(
          t(
            "One participant cannot recall whether the last batch was late. How should the interview code record it?",
            "Một người không nhớ lô trước có trễ không. Nên mã hóa câu trả lời thế nào?",
          ),
          t("Unknown for that event.", "Chưa rõ đối với sự kiện đó."),
          t("Definitely on time.", "Chắc chắn đúng giờ."),
          t("Definitely late by one day.", "Chắc chắn trễ một ngày."),
          t("Verified from a bank statement.", "Đã xác minh từ sao kê."),
        ),
      ],
    },
    {
      key: "identify-next-step",
      cases: [
        one(
          t(
            "The interview pool contains only customers who opened a positive marketing email. Which type of evidence is especially missing?",
            "Nhóm phỏng vấn chỉ gồm khách mở thư giới thiệu tích cực. Đặc biệt còn thiếu loại bằng chứng nào?",
          ),
          t(
            "Cases from comparable people who did not engage or chose an alternative.",
            "Trường hợp từ người tương đương không tương tác hoặc chọn cách khác.",
          ),
          t("A list of marketing colors.", "Danh sách màu quảng cáo."),
          t(
            "More feedback only from the same openers.",
            "Thêm ý kiến chỉ từ người đã mở thư.",
          ),
          t("A competitor's headcount.", "Số nhân viên của đối thủ."),
        ),
        one(
          t(
            "A prospect puts down a refundable deposit. What is the most precise label?",
            "Khách tiềm năng đặt cọc có thể hoàn. Ghi thế nào chính xác nhất?",
          ),
          t(
            "A recorded deposit subject to refund terms.",
            "Khoản cọc đã ghi nhận, kèm điều kiện hoàn.",
          ),
          t(
            "Confirmed monthly recurring revenue.",
            "Đã xác nhận doanh thu thuê bao tháng.",
          ),
          t(
            "A permanent purchase with no conditions.",
            "Đã mua vĩnh viễn không điều kiện.",
          ),
          t(
            "Proof that all users will eventually pay.",
            "Bằng chứng mọi người dùng sau cùng sẽ trả tiền.",
          ),
        ),
        one(
          t(
            "A cashier cannot identify which of two similar receipts matches an order. What is the job to measure?",
            "Thu ngân không phân biệt được biên nhận nào trong hai biên nhận gần giống khớp đơn. Nên đo kết quả công việc gì?",
          ),
          t(
            "Correctly identify the match or flag the ambiguous case for follow-up.",
            "Ghép đúng hoặc đưa trường hợp chưa rõ vào danh sách theo dõi.",
          ),
          t("Make the export button larger.", "Làm nút xuất tệp to hơn."),
          t("Count advertising clicks.", "Đếm lượt bấm quảng cáo."),
          t(
            "Count every downloaded file as a paid order.",
            "Tính mọi tệp đã tải là đơn trả tiền.",
          ),
        ),
        one(
          t(
            "A training-free rollout is proposed after a staff-assisted demo. What has not yet been tested?",
            "Nhóm muốn triển khai không cần hướng dẫn sau buổi thử có nhân viên hỗ trợ. Điều gì chưa được thử?",
          ),
          t(
            "Completion with only the support actually planned for rollout.",
            "Khả năng hoàn thành với đúng mức hỗ trợ dự kiến triển khai.",
          ),
          t(
            "Whether the assisted session occurred.",
            "Buổi có hỗ trợ có diễn ra không.",
          ),
          t("Whether the room had enough seats.", "Phòng có đủ ghế không."),
          t(
            "Whether the logs belong to a synthetic case.",
            "Nhật ký có thuộc tình huống giả lập không.",
          ),
        ),
        one(
          t(
            "A tester wants to submit a raw account statement to illustrate a problem in discovery. Which immediate alternative still lets the interviewer examine steps?",
            "Người thử muốn gửi sao kê thật để minh họa vấn đề. Phương án nào vẫn giúp người hỏi xem các bước ngay?",
          ),
          t(
            "Use a blank or synthetic example and ask the tester to reconstruct the workflow.",
            "Dùng mẫu trống hoặc giả lập và nhờ người thử dựng lại cách làm.",
          ),
          t(
            "Upload the statement to an open public folder.",
            "Tải sao kê vào thư mục công khai.",
          ),
          t(
            "Treat the consent to interview as approval to retain the file indefinitely.",
            "Coi đồng ý phỏng vấn là cho giữ tệp mãi.",
          ),
          t(
            "Skip the workflow and count the offered file as a payment.",
            "Bỏ qua quy trình và tính việc đưa tệp là trả tiền.",
          ),
        ),
      ],
    },
  ],
  medium: [
    {
      key: "report-positive-and-unknown-separately",
      cases: routes.map(([invited, attended, yes, unknown]) =>
        both(
          t(
            `Of ${invited} eligible invitations, ${attended} attended, ${yes} reported a recent target episode and ${unknown} gave unresolved answers. Which two statements accurately describe the roster?`,
            `Có ${invited} lượt mời đủ điều kiện, ${attended} người đến, ${yes} người kể đúng tình huống gần đây và ${unknown} người chưa rõ. Hai câu nào mô tả đúng danh sách?`,
          ),
          t(
            `Attendance is ${attended}/${invited} among invitees.`,
            `Tỷ lệ đến là ${attended}/${invited} trong số mời.`,
          ),
          t(
            `The positive report share is ${yes}/${attended} among attendees, with ${unknown} unresolved noted separately.`,
            `Tỷ lệ có lời kể là ${yes}/${attended} trong số đến, ghi riêng ${unknown} người chưa rõ.`,
          ),
          t(
            `${yes}/${invited} proves the prevalence of actual episodes in the market.`,
            `${yes}/${invited} chứng minh tỷ lệ có sự kiện thật trong thị trường.`,
          ),
          t(
            "Every unverified episode should be counted as a verified negative.",
            "Mọi trường hợp chưa xác minh đều tính là đã xác minh không có.",
          ),
        ),
      ),
    },
    {
      key: "choose-the-comparison-evidence",
      cases: workflows.map(([en, vi]) =>
        both(
          t(
            `A prospect says a new tool could help them ${en}. Which two pieces of evidence belong to a first workflow investigation?`,
            `Khách nói công cụ mới có thể giúp họ ${vi}. Hai bằng chứng nào nên tìm trong lần tìm hiểu quy trình đầu tiên?`,
          ),
          t(
            "A recent concrete case and what triggered the work.",
            "Một tình huống gần đây và điều làm việc đó bắt đầu.",
          ),
          t(
            "Which steps they actually took and how they knew when to stop.",
            "Các bước họ thực sự làm và cách biết khi nào đã xong.",
          ),
          t(
            "A long-term paid renewal assumed from the compliment.",
            "Gia hạn dài hạn suy từ lời khen.",
          ),
          t(
            "Evidence of the entire market's behavior based only on this one person.",
            "Bằng chứng hành vi toàn thị trường chỉ từ một người.",
          ),
        ),
      ),
    },
    {
      key: "keep-buyer-and-user-paths-distinct",
      cases: [
        [
          t("a multi-branch retailer", "một chuỗi bán lẻ"),
          t("headquarters purchasing", "bộ phận mua sắm trụ sở"),
        ],
        [
          t("a workshop co-op", "một hợp tác xã xưởng"),
          t("its governing committee", "ban quản trị của hợp tác xã"),
        ],
        [
          t("a clinic network", "một mạng lưới phòng khám"),
          t("its contract manager", "quản lý hợp đồng"),
        ],
        [
          t("a wholesale group", "một nhóm bán buôn"),
          t("its finance director", "giám đốc tài chính"),
        ],
        [
          t("a franchise network", "một mạng lưới nhượng quyền"),
          t("its regional purchasing lead", "người phụ trách mua sắm khu vực"),
        ],
      ].map(([[en, vi], [buyer, nguoiMua]]) =>
        both(
          t(
            `Staff in ${en} successfully try an export workflow, but ${buyer} controls orders. Which two statements help plan the next round?`,
            `Nhân viên ở ${vi} thử thành công quy trình xuất tệp nhưng ${nguoiMua} mới quyết định đặt mua. Hai nhận định nào giúp lập đợt thử tiếp?`,
          ),
          t(
            "Record staff completion as evidence about use with the tested conditions.",
            "Ghi việc nhân viên làm xong là bằng chứng dùng trong đúng điều kiện đã thử.",
          ),
          t(
            "Ask for the authorized buyer's purchasing steps, dates and decision separately.",
            "Hỏi riêng về bước mua, thời hạn và quyết định của bên được phép mua.",
          ),
          t(
            "Use completion as confirmed purchasing approval.",
            "Coi làm xong là đã duyệt mua.",
          ),
          t(
            "Record all branches as paid based on one trial.",
            "Ghi mọi chi nhánh đã trả tiền từ một buổi thử.",
          ),
        ),
      ),
    },
    {
      key: "identify-source-and-claim",
      cases: [
        [18, 11, 24],
        [21, 14, 31],
        [25, 19, 33],
        [16, 12, 20],
        [31, 22, 42],
      ].map(([old = 0, prototype = 0, estimated = 0]) =>
        both(
          t(
            `With the same synthetic case, a timed old workflow takes ${old} minutes and a timed prototype takes ${prototype}. A participant estimates that the real task typically takes ${estimated} minutes. Which two statements keep the evidence straight?`,
            `Trên cùng hồ sơ giả lập có bấm giờ, cách cũ mất ${old} phút và nguyên mẫu mất ${prototype}. Một người ước công việc thật thường mất ${estimated} phút. Hai câu nào dùng đúng bằng chứng?`,
          ),
          t(
            `The measured difference on the synthetic task is ${old - prototype} minutes.`,
            `Chênh lệch đo trên hồ sơ giả lập là ${old - prototype} phút.`,
          ),
          t(
            "The participant's estimate is not a measured baseline for live work.",
            "Số người tham gia ước không phải thời gian cơ sở đã đo của công việc thật.",
          ),
          t(
            `The measured improvement on live work is ${estimated - prototype} minutes.`,
            `Cải thiện đã đo trên việc thật là ${estimated - prototype} phút.`,
          ),
          t(
            "The measurement proves that people will pay the intended price.",
            "Kết quả đo chứng minh khách sẽ trả mức giá dự kiến.",
          ),
        ),
      ),
    },
  ],
  hard: [
    {
      key: "test-adoption-under-the-original-rule",
      cases: [
        [12, 9, 6, 7],
        [16, 12, 8, 10],
        [18, 15, 9, 10],
        [14, 11, 8, 9],
        [20, 16, 12, 14],
      ].map(([invited = 0, attended = 0, switched = 0, floor = 0]) =>
        both(
          t(
            `A prespecified trial requires ${floor} of ${invited} eligible invitees to use a replacement on a synthetic task. ${attended} attend and ${switched} use it. Which two statements preserve the original decision?`,
            `Quy tắc đã chốt cần ${floor} trong ${invited} người đủ điều kiện được mời dùng cách thay thế trên hồ sơ giả. Có ${attended} người đến và ${switched} dùng. Hai câu nào giữ đúng quyết định ban đầu?`,
          ),
          t(
            `The primary result is ${switched}/${invited}, below the required count.`,
            `Kết quả chính là ${switched}/${invited}, thấp hơn số yêu cầu.`,
          ),
          t(
            `${switched}/${attended} may be reported as a separate attendee-only rate.`,
            `Có thể báo riêng ${switched}/${attended} là tỷ lệ trong số có mặt.`,
          ),
          t(
            "Remove absences after the session and apply the old threshold to the new denominator.",
            "Bỏ lượt vắng sau buổi thử rồi áp ngưỡng cũ lên mẫu số mới.",
          ),
          t(
            "The result verifies all live data permissions.",
            "Kết quả xác minh mọi quyền dùng dữ liệu thật.",
          ),
        ),
      ),
    },
    {
      key: "separate-switching-blockers",
      cases: [
        [
          t("branch clerks", "nhân viên chi nhánh"),
          t("an annual purchasing approval", "phê duyệt mua sắm năm"),
        ],
        [
          t("market vendors", "chủ quầy trong chợ"),
          t("a late payout export", "tệp tiền về đến muộn"),
        ],
        [
          t(
            "restaurant franchise staff",
            "nhân viên chuỗi nhượng quyền ăn uống",
          ),
          t("rights to load customer files", "quyền nhập tệp khách"),
        ],
        [
          t("wholesale order staff", "nhân viên xử lý đơn bán buôn"),
          t("ability to return to paper records", "khả năng quay lại sổ giấy"),
        ],
        [
          t("supplier accountants", "kế toán nhà cung cấp"),
          t(
            "training time before monthly close",
            "thời gian học trước lúc chốt tháng",
          ),
        ],
      ].map(([[en, vi], [blocker, chan]]) =>
        both(
          t(
            `A team sees repeat use by ${en} under a supervised trial. In normal work, switching still depends on ${blocker}. Which two follow-ups could justify the next move?`,
            `Nhóm thấy ${vi} dùng lại trong buổi có giám sát. Khi làm thật, việc đổi cách vẫn phụ thuộc ${chan}. Hai bước nào có thể giúp quyết định tiếp?`,
          ),
          t(
            `Verify ${blocker} under the intended real workflow.`,
            `Kiểm ${chan} trong đúng quy trình dự kiến áp dụng.`,
          ),
          t(
            "Run a narrowly scoped trial with the support and fallback the rollout can actually offer.",
            "Thử phạm vi hẹp với mức hỗ trợ và phương án quay lại thực tế có thể cung cấp.",
          ),
          t(
            "Launch the full product because assisted use already proves every prerequisite.",
            "Triển khai toàn bộ vì dùng có giám sát đã chứng minh đủ mọi điều kiện.",
          ),
          t(
            "Replace the constraint with a larger marketing audience.",
            "Thay việc kiểm nút thắt bằng cách mở rộng nhóm tiếp thị.",
          ),
        ),
      ),
    },
    {
      key: "separate-counts-from-multigroup-claims",
      cases: [
        [10, 7, 14, 3],
        [12, 8, 18, 5],
        [8, 6, 13, 4],
        [15, 10, 20, 6],
        [9, 5, 16, 4],
      ].map(([a = 0, yesA = 0, b = 0, yesB = 0]) =>
        both(
          t(
            `An enthusiast referral route has ${a} interviews with ${yesA} reports of a problem. A co-op list has ${b} interviews with ${yesB} such reports. Both are purposive samples. Which two conclusions can guide follow-up?`,
            `Kênh giới thiệu từ người hào hứng có ${a} cuộc phỏng vấn, ${yesA} lời kể về vấn đề. Danh sách hợp tác xã có ${b} cuộc, ${yesB} lời kể. Cả hai chọn mẫu có chủ đích. Hai kết luận nào có thể dùng để chọn bước tiếp?`,
          ),
          t(
            "The share of positive reports is higher among referral attendees in these records.",
            "Tỷ lệ có lời kể cao hơn trong nhóm tham gia qua giới thiệu ở dữ liệu này.",
          ),
          t(
            "Investigate differences in workflows, alternatives and response before generalizing.",
            "Kiểm sự khác biệt về cách làm, lựa chọn thay thế và phản hồi trước khi khái quát.",
          ),
          t(
            "The results establish that the referral channel caused the problem.",
            "Kết quả xác nhận chính kênh giới thiệu gây ra vấn đề.",
          ),
          t(
            `The pooled ${yesA + yesB}/${a + b} equals market prevalence.`,
            `Gộp ${yesA + yesB}/${a + b} là ra tỷ lệ thật của thị trường.`,
          ),
        ),
      ),
    },
    {
      key: "contrast-interest-with-commitment",
      cases: [
        [14, 9, 4],
        [17, 11, 3],
        [21, 15, 7],
        [12, 8, 3],
        [18, 14, 6],
      ].map(([invited = 0, booked = 0, paid = 0]) =>
        both(
          t(
            `Of ${invited} invitees, ${booked} book a demo and ${paid} pay a one-time deposit refundable up to the first live session. No recurring plan was offered. Which two lines can go in the evidence note?`,
            `Trong ${invited} người được mời, ${booked} đặt lịch và ${paid} đặt cọc một lần, được hoàn đến trước buổi dùng hồ sơ thật đầu tiên. Chưa chào gói định kỳ. Hai dòng nào nên ghi vào sổ bằng chứng?`,
          ),
          t(
            `${booked}/${invited} booked a demonstration.`,
            `${booked}/${invited} đã đặt lịch trình diễn.`,
          ),
          t(
            `${paid} deposits were recorded with refundable terms; recurring payment is untested.`,
            `Ghi nhận ${paid} khoản cọc có điều kiện hoàn; chưa thử trả tiền định kỳ.`,
          ),
          t(
            `${booked} accounts paid for a recurring plan.`,
            `${booked} tài khoản đã trả phí định kỳ.`,
          ),
          t(
            "Every depositor approved production data use.",
            "Mọi người đặt cọc đều duyệt dùng dữ liệu thật.",
          ),
        ),
      ),
    },
  ],
  match: [
    [
      t(
        "Says an old task usually takes half an hour",
        "Kể việc cũ thường mất nửa giờ",
      ),
      t("Self-reported effort", "Công sức theo lời kể"),
    ],
    [
      t("Demonstrates a blank paper register", "Trình diễn bằng sổ giấy trống"),
      t("An observed reconstruction", "Một lần dựng lại có quan sát"),
    ],
    [
      t(
        "Finance opens a formal purchasing request",
        "Tài chính mở yêu cầu mua chính thức",
      ),
      t(
        "A step toward purchase, not yet payment",
        "Bước tiến tới mua, chưa trả tiền",
      ),
    ],
    [
      t(
        "Uses the tool again at the next scheduled mock close",
        "Dùng công cụ lại ở buổi chốt giả lập kế tiếp",
      ),
      t(
        "Repeat use under the tested conditions",
        "Dùng lại trong đúng điều kiện thử",
      ),
    ],
    [
      t(
        "Keeps a bank alert because it already resolves the case",
        "Giữ thông báo ngân hàng vì đã xử lý được việc",
      ),
      t(
        "An existing alternative that solves the job",
        "Cách hiện tại đã đáp ứng công việc",
      ),
    ],
    [
      t(
        "Will not share any production source without written approval",
        "Chưa gửi nguồn thật nếu chưa có duyệt bằng văn bản",
      ),
      t(
        "A permission boundary for any live pilot",
        "Giới hạn quyền cần giữ khi thử thật",
      ),
    ],
  ],
  diagnose: [
    [
      t(
        "All prospects are selected by a single enthusiastic client",
        "Một khách hào hứng chọn hết người để mời",
      ),
      t(
        "Recruit relevant contrasts through an independent route",
        "Mời trường hợp đối lập phù hợp qua kênh độc lập",
      ),
    ],
    [
      t(
        "Runs are compared after silently editing the event window",
        "So hai đợt sau khi âm thầm đổi khoảng thời gian",
      ),
      t(
        "Document the change and compare under consistent rules",
        "Ghi thay đổi và so theo quy tắc nhất quán",
      ),
    ],
    [
      t(
        "A booking is recorded as a signed purchase",
        "Đặt lịch bị ghi là đã ký mua",
      ),
      t(
        "Keep the appointment and the buyer's approval as separate events",
        "Tách lịch hẹn khỏi quyết định phê duyệt mua",
      ),
    ],
    [
      t(
        "Unknown episodes are marked as no without review",
        "Tình huống chưa rõ bị ghi không mà chưa rà",
      ),
      t(
        "Report missing responses distinctly beside the denominator",
        "Báo riêng số chưa rõ cùng mẫu số",
      ),
    ],
    [
      t(
        "The cause is assumed from a request for a new button",
        "Từ yêu cầu thêm nút nhóm tự suy ra nguyên nhân",
      ),
      t(
        "Observe when the task fails and distinguish competing explanations",
        "Quan sát lúc công việc trục trặc để phân biệt các cách giải thích",
      ),
    ],
    [
      t(
        "A production claim relies on time from an assisted demo",
        "Nhận định vận hành thật dựa vào thời gian thử có người hỗ trợ",
      ),
      t(
        "Measure comparable real or realistic work under the intended support rules",
        "Đo việc tương đương, thật hoặc mô phỏng sát, với mức hỗ trợ dự kiến",
      ),
    ],
  ],
});
