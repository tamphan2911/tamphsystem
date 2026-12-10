import { sources, t } from "./model";

export const fintechChapters = {
  ecosystem: {
    source: sources.alternatives,
    locator: "Running Lean, Ch. 2",
    focus: t(
      "Identify the customer's existing alternative and then map where money and information travel.",
      "Xác định cách khách đang dùng trước, rồi lần theo đường đi của tiền và thông tin.",
    ),
    practice: [
      [
        t(
          "Which role confirms whether a customer payment settled, and which role merely shows it on screen?",
          "Ai xác nhận tiền đã quyết toán, và ai chỉ hiển thị giao dịch?",
        ),
        t(
          "Use the provider and matched bank records for settlement; a display interface can only show the supplied status.",
          "Dùng hồ sơ nhà cung cấp đã khớp với sao kê để xác nhận tiền về; giao diện chỉ hiển thị trạng thái nhận được.",
        ),
      ],
      [
        t(
          "Why does a higher registration rate not necessarily mean more customers finished the intended task?",
          "Vì sao nhiều người đăng ký hơn chưa chắc có nhiều người hoàn thành việc cần làm hơn?",
        ),
        t(
          "Registration and task completion occur at different stages. Follow the same eligible cohort through both stages with separate denominators.",
          "Đăng ký và hoàn thành là hai bước khác nhau. Theo dõi cùng nhóm đủ điều kiện qua từng bước với mẫu số riêng.",
        ),
      ],
      [
        t(
          "A merchant sees an invoice and an equal payout. What else must you check before counting a match?",
          "Chủ quầy thấy một hóa đơn và khoản tiền về bằng nhau. Cần kiểm gì nữa trước khi ghi đã khớp?",
        ),
        t(
          "Verify identifiers, account, amount after fees, and dates. Two unrelated records can have the same amount.",
          "Kiểm mã đối chiếu, tài khoản, số tiền sau phí và ngày. Hai giao dịch khác nhau có thể trùng số tiền.",
        ),
      ],
    ],
  },
  competition: {
    source: sources.feasibility,
    locator: "Running Lean, Ch. 4",
    focus: t(
      "Separate whether a dependency can work from whether the venture can authorize and operate it.",
      "Tách việc một dịch vụ có chạy được hay không khỏi việc được phép và đủ khả năng vận hành.",
    ),
    practice: [
      [
        t(
          "Can two providers offer genuine redundancy if both depend on the same settlement service?",
          "Hai nhà cung cấp có tạo được dự phòng thực sự nếu cùng dựa vào một hệ thống quyết toán không?",
        ),
        t(
          "Not for failure of that shared service. Test the underlying dependency, not just the provider brands.",
          "Không khi hệ thống chung gặp lỗi. Kiểm phụ thuộc bên dưới, không chỉ tên nhà cung cấp.",
        ),
      ],
      [
        t(
          "Why can the cheaper monthly quote cost more over a pilot?",
          "Vì sao báo giá hằng tháng rẻ hơn có thể làm cả đợt thử tốn hơn?",
        ),
        t(
          "Setup, usage tiers, migration or exit obligations can outweigh monthly savings. Compare the same usage and duration.",
          "Phí cài đặt, bậc sử dụng, chuyển đổi hoặc rút khỏi hợp đồng có thể lớn hơn phần tiết kiệm. So cùng khối lượng và thời gian.",
        ),
      ],
      [
        t(
          "Which evidence is needed before switching processing to another vendor?",
          "Trước khi chuyển xử lý sang nhà cung cấp khác, cần những bằng chứng nào?",
        ),
        t(
          "Test recovery and accessible records; verify separate authorization, data access and responsibility for unresolved cases.",
          "Thử phục hồi và kiểm hồ sơ truy cập được; xác minh riêng thẩm quyền, quyền dùng dữ liệu và ai xử lý trường hợp tồn.",
        ),
      ],
    ],
  },
  discovery: {
    source: sources.alternatives,
    locator: "Running Lean, Ch. 2",
    focus: t(
      "Use past behavior and existing workflows to identify a verifiable problem.",
      "Dùng hành vi trước đây và quy trình hiện có để xác định vấn đề kiểm chứng được.",
    ),
    practice: [
      [
        t(
          "How does a report of past rework differ from a willingness-to-buy claim?",
          "Việc từng phải làm lại khác lời nói sẵn sàng mua ở điểm nào?",
        ),
        t(
          "Past rework is evidence of a problem if substantiated. It does not establish budget, authority or actual payment.",
          "Việc làm lại là căn cứ có vấn đề nếu kiểm được, nhưng chưa chứng minh có ngân sách, quyền mua hay đã thanh toán.",
        ),
      ],
      [
        t(
          "How can you compare task time if only successful demonstrations were timed?",
          "Nếu chỉ bấm giờ các lượt làm xong thì nên so thời gian thế nào?",
        ),
        t(
          "Label it as time among completions and also report completion and incorrect outcomes on the same eligible base.",
          "Ghi đó là thời gian trong số làm xong và báo thêm tỷ lệ hoàn thành, tỷ lệ sai trên cùng nhóm đủ điều kiện.",
        ),
      ],
      [
        t(
          "An operator requests a feature but headquarters controls purchase. Who belongs in the next test?",
          "Nhân viên muốn thêm tính năng nhưng trụ sở quyết định mua. Đợt thử sau cần có ai?",
        ),
        t(
          "Test use with the operator and verify buying authority and purchase evidence with headquarters separately.",
          "Thử thao tác với nhân viên, đồng thời xác minh quyền mua và bằng chứng mua với trụ sở riêng.",
        ),
      ],
    ],
  },
  canvas: {
    source: sources.canvas,
    locator: "Running Lean, Ch. 1",
    focus: t(
      "Connect one uncertain box to a measurable experiment; hold the other assumptions visible.",
      "Nối một ô còn bất định với phép thử đo được, đồng thời ghi rõ các giả định khác.",
    ),
    practice: [
      [
        t(
          "Which two Canvas boxes should change together when you change the target buyer?",
          "Khi đổi đối tượng mua, cần xem lại ngay những ô nào trong Lean Canvas?",
        ),
        t(
          "Recheck the buyer segment and its problem/value proposition; do not reuse evidence about a different buyer without testing it.",
          "Kiểm lại phân khúc và vấn đề hoặc giá trị dành cho họ; không dùng lại bằng chứng của nhóm mua khác mà chưa thử.",
        ),
      ],
      [
        t(
          "A trial is faster but misses a required accuracy rule. What should the team conclude?",
          "Đợt thử nhanh hơn nhưng không đạt điều kiện bắt buộc về độ chính xác. Nên kết luận gì?",
        ),
        t(
          "Report the speed gain and failed accuracy separately. Do not approve expansion if accuracy is a gate.",
          "Báo riêng nhanh hơn và không đạt độ chính xác. Nếu độ chính xác là điều kiện bắt buộc thì chưa mở rộng.",
        ),
      ],
      [
        t(
          "Why should a channel comparison count unique buyers?",
          "Vì sao so kênh cần đếm người mua không trùng?",
        ),
        t(
          "One customer can encounter multiple channels. Preserve the attribution rule and do not add overlapping buyers across channels.",
          "Một khách có thể tiếp xúc nhiều kênh. Giữ quy tắc gán nguồn và không cộng trùng người mua.",
        ),
      ],
    ],
  },
  economics: {
    source: sources.viability,
    locator: "Running Lean, Ch. 3",
    focus: t(
      "Link volume and unit contribution to viability; check when earnings actually become cash.",
      "Nối khối lượng và phần đóng góp mỗi đơn vị với khả năng duy trì; kiểm khi nào thu nhập thành tiền.",
    ),
    practice: [
      [
        t(
          "Does positive contribution per order prove the business breaks even?",
          "Biên đóng góp mỗi đơn dương có chứng minh doanh nghiệp hòa vốn không?",
        ),
        t(
          "No. Total contribution must also cover fixed expenses and any capacity steps at the volume tested.",
          "Không. Tổng đóng góp còn phải bù chi phí cố định và phần chi tăng theo nấc công suất ở khối lượng đó.",
        ),
      ],
      [
        t(
          "What happens to the funding need if a receipt moves past the minimum-balance date?",
          "Nếu một khoản thu về sau ngày số dư thấp nhất, nhu cầu vốn có thể thay đổi thế nào?",
        ),
        t(
          "The earlier cash shortfall may widen even when total revenue and total collections over the full plan are unchanged.",
          "Phần thiếu trước đó có thể tăng dù doanh thu và tổng tiền thu cả kế hoạch không đổi.",
        ),
      ],
      [
        t(
          "Why use a finite range of retention outcomes in a young cohort?",
          "Vì sao nên dùng nhiều kịch bản duy trì có giới hạn cho nhóm khách còn mới?",
        ),
        t(
          "A short observed history does not justify extending one renewal rate indefinitely. Compare plausible durations and label assumptions.",
          "Lịch sử ngắn chưa đủ để kéo một tỷ lệ gia hạn mãi. So các thời hạn hợp lý và ghi rõ giả định.",
        ),
      ],
    ],
  },
  funding: {
    source: sources.pitch,
    locator: "Running Lean, Ch. 5",
    focus: t(
      "Separate observed traction and milestones from forecasts and proposed terms.",
      "Tách kết quả thực tế và cột mốc khỏi dự báo và điều khoản đề xuất.",
    ),
    practice: [
      [
        t(
          "Can cash conditional on a later review cover a bill due earlier?",
          "Vốn chỉ được nhận nếu đạt buổi rà soát sau có trả được hóa đơn đến hạn trước không?",
        ),
        t(
          "Not unless another verified bridge is available at the earlier date. Separate committed, conditional and received amounts.",
          "Không trừ khi có nguồn bù khác đã xác minh vào ngày trước. Tách vốn đã cam kết, vốn có điều kiện và tiền đã nhận.",
        ),
      ],
      [
        t(
          "Does the headline cash offer determine voting rights or the exit payout?",
          "Số tiền gọi vốn ghi trên đề nghị có quyết định quyền biểu quyết hay khoản nhận khi thoái vốn không?",
        ),
        t(
          "No. Obtain the class, consent and distribution terms; compare these independently of amount and ownership.",
          "Không. Phải đọc loại cổ phần, quyền đồng ý và thứ tự chia tiền, rồi so riêng với số vốn và tỷ lệ sở hữu.",
        ),
      ],
      [
        t(
          "Three merchants made one setup payment. What can you tell investors?",
          "Ba chủ quầy trả phí cài đặt một lần. Có thể nói gì với nhà đầu tư?",
        ),
        t(
          "Report the three verified setup payments and the eligible group. They are not yet repeat purchases or renewals.",
          "Báo ba khoản cài đặt đã xác minh và nhóm đủ điều kiện. Đây chưa phải mua lặp lại hay gia hạn.",
        ),
      ],
    ],
  },
  underwriting: {
    source: sources.credit,
    locator: "Basel CRI10, §§10.23–10.45",
    focus: t(
      "Review the credit-granting process as a bank benchmark, not as startup authorization.",
      "Ôn quy trình cấp tín dụng như tài liệu tham khảo dành cho ngân hàng, không hiểu là cấp phép cho startup.",
    ),
    practice: [
      [
        t(
          "How can a loan pass a period coverage ratio and still miss a payment?",
          "Vì sao khoản vay có thể đạt hệ số cả kỳ mà vẫn không trả được đúng ngày?",
        ),
        t(
          "Verified income may come after the due date. Check the running balance and any reserve requirement.",
          "Tiền thu có thể về sau ngày đến hạn. Kiểm số dư theo thời điểm và mức dự trữ phải giữ.",
        ),
      ],
      [
        t(
          "If a verified pledge is valuable, can it replace evidence of primary repayment?",
          "Tài sản bảo đảm giá trị cao đã kiểm có thay được chứng từ về nguồn trả chính không?",
        ),
        t(
          "No. It may reduce loss after nonpayment, but scheduled payments need an evidenced source and dates.",
          "Không. Tài sản có thể giảm tổn thất sau khi khách không trả, còn các kỳ nợ cần nguồn và thời điểm có chứng từ.",
        ),
      ],
      [
        t(
          "What distinguishes a passed screen from an authorized disbursement?",
          "Điểm khác nhau giữa đạt sàng lọc và được giải ngân là gì?",
        ),
        t(
          "The latter needs authorized approval, cleared conditions and release controls; a screen is only an input.",
          "Giải ngân cần phê duyệt đúng thẩm quyền, đạt các điều kiện và qua kiểm soát chi tiền; sàng lọc chỉ là đầu vào.",
        ),
      ],
    ],
  },
  risk: {
    source: sources.credit,
    locator: "Basel CRI10, §§10.46–10.83",
    focus: t(
      "Review administration, monitoring, independent controls and remedial decisions separately.",
      "Ôn riêng quản lý hồ sơ, giám sát, kiểm soát độc lập và xử lý khoản gặp khó khăn.",
    ),
    practice: [
      [
        t(
          "When are an observed late rate and a full-cohort rate equal by construction?",
          "Khi nào tỷ lệ chậm quan sát và tỷ lệ chậm của cả nhóm bằng nhau theo cách tính?",
        ),
        t(
          "When every outcome in the same cohort and at the same age is verified, so the denominators coincide.",
          "Khi đã xác minh mọi kết quả của cùng nhóm tại cùng tuổi khoản vay, nên hai mẫu số trùng nhau.",
        ),
      ],
      [
        t(
          "Why can concentration rise after a good repayment outside the monitored group?",
          "Vì sao thu nợ tốt ở ngoài nhóm đang xét lại có thể làm tỷ trọng nhóm tăng?",
        ),
        t(
          "The total shrinks without reducing linked exposure. The increase is in relative share, not necessarily in absolute risk.",
          "Tổng dư nợ giảm còn số tiền trong nhóm không giảm. Tăng về tỷ trọng, không nhất thiết tăng số tiền chịu rủi ro.",
        ),
      ],
      [
        t(
          "All three restart metrics pass but the sign-off remains pending. What may continue?",
          "Ba chỉ tiêu mở lại đều đạt nhưng còn chờ ký duyệt. Việc nào được tiếp tục?",
        ),
        t(
          "Continue servicing existing customers and retain records. Do not resume new commitments until authorized.",
          "Tiếp tục phục vụ khách cũ và lưu hồ sơ. Chưa nhận cam kết mới đến khi được phép.",
        ),
      ],
    ],
  },
} as const;
export type FintechChapter = keyof typeof fintechChapters;

export function fintechChapterPractice(key: FintechChapter) {
  const row = fintechChapters[key];
  return ([0, 1] as const).map((lang) =>
    [
      lang
        ? "Bộ luyện tập này không tính điểm. Hãy tự trả lời trước khi mở từng lời giải."
        : "This practice is ungraded. Answer each question before opening its solution.",
      ...row.practice.flatMap(([question, solution], index) => [
        `### ${index + 1}. ${question[lang]}`,
        "::reading-answer",
        solution[lang],
        "::end-reading-answer",
      ]),
      `**${lang ? "Đọc đối chiếu" : "Compare with the reading"}:** ${row.locator}${lang ? " (tiếng Anh)" : ""} ([Source](${row.source})). ${row.focus[lang]}`,
    ].join("\n\n"),
  ) as [string, string];
}
