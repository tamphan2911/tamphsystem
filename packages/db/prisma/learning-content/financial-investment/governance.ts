import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { committeePractice, liquidityWorkshop } from "./governance-workshops";
import {
  investmentGovernanceId,
  investmentGovernanceReadings as r,
} from "./textbook";

const introKey = "introduction";
const concept = (
  key: string,
  title: Concept["title"],
  passage: Concept["passage"],
  focus: Concept["focus"],
  theory: Concept["theory"],
): Concept => ({
  key,
  after: introKey,
  title,
  passage,
  focus,
  theory,
  passageHeading: p("Assigned reading", "Tài liệu đọc"),
});

const section: TextbookSection = {
  moduleId: investmentGovernanceId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Bodie, Kane, and Marcus, Investments, 11th ed.: §§28.1–28.4 (from pp. 932, 937, 939 and 943) for objectives, constraints, written policy and allocation. Compare the investor and pension cases in §§28.5–28.6 (from pp. 945 and 951), then revisit Chapter 24 on benchmark evaluation. The liquidity worksheet and conflict controls are original extensions.",
    "Bodie, Kane và Marcus, Investments, ấn bản 11: mục 28.1–28.4 (lần lượt từ tr. 932, 937, 939 và 943) về mục tiêu, ràng buộc, chính sách bằng văn bản và phân bổ tài sản. So sánh trường hợp nhà đầu tư cá nhân và quỹ hưu trí ở mục 28.5–28.6 (từ tr. 945 và 951), rồi xem lại cách đánh giá so với chuẩn ở Chương 24. Bảng theo dõi tiền và các biện pháp xử lý xung đột do khóa học biên soạn.",
  ),
  map: p(
    "Apply the policy from Unit 1 and distinguish the execution and reporting problems from Units 6–7. Define who checks what, then learn to assess cash by cutoff, verify risky inputs, and document decisions. The two fictional VND cases need no market feed or programming.",
    "Vận dụng chính sách ở Chương 1, đồng thời phân biệt vấn đề thực hiện lệnh và báo cáo ở Chương 6–7. Trước hết xác định ai kiểm tra việc gì, sau đó tính tiền có thể dùng trước hạn, rà dữ liệu có vấn đề và ghi lại quyết định. Hai tình huống giả định bằng đồng Việt Nam không cần dữ liệu trực tiếp hay lập trình.",
  ),
  concepts: [
    concept(
      "monitoring-and-escalation",
      p(
        "Monitoring reports, warning levels and hard limits",
        "Báo cáo theo dõi, ngưỡng cảnh báo và giới hạn bắt buộc",
      ),
      r.monitoring,
      p(
        "Read the Benchmarking and Portability sections. Name a measure, how often it is checked, and who owns the response.",
        "Đọc phần về chuẩn so sánh và bàn giao chính sách. Nêu một chỉ tiêu, tần suất kiểm tra và người chịu trách nhiệm xử lý.",
      ),
      [
        [
          p(
            "Monitoring turns policy into observable checks",
            "Chuyển chính sách thành các tiêu chí có thể kiểm tra",
          ),
          p(
            "Monitoring is a repeatable comparison of observed holdings, exposures, liquidity and performance against named policy rules and benchmarks. Record the observation time, source, metric and unit, threshold, status, action owner and next review. Decide the checking frequency by how quickly the exposure or obligation can change. For example, readiness for tomorrow's payment calls for more frequent checks than the long-run return objective. Assign a backup owner and a way to escalate on a missed deadline.",
            "Theo dõi là việc định kỳ đối chiếu vị thế, mức chịu rủi ro, thanh khoản và kết quả đầu tư với quy định và chuẩn đã nêu. Ghi thời điểm quan sát, nguồn, chỉ tiêu và đơn vị, ngưỡng, trạng thái, người xử lý và lần rà soát kế tiếp. Chọn tần suất dựa vào tốc độ thay đổi của rủi ro hoặc nghĩa vụ. Chẳng hạn, khoản phải trả ngày mai cần kiểm tra thường xuyên hơn mục tiêu sinh lời dài hạn. Chỉ định người thay thế và cách báo cấp có thẩm quyền nếu lỡ hạn.",
          ),
        ],
        [
          p(
            "Warnings, confirmed breaches and missing evidence call for different responses",
            "Cảnh báo, vi phạm đã xác nhận và thiếu dữ liệu cần xử lý khác nhau",
          ),
          p(
            "A warning requests verification or closer monitoring; a confirmed breach requires the remedy the policy defines. For example, a warning starts at 58% stocks and the inclusive hard ceiling is 60%. At 59% verify the positions and check sooner; at 60% the hard limit still holds; an independently confirmed 60.2% is a breach. If a failed feed leaves the true figure unknown, report that explicitly, act under the approved fallback, and verify before closing the incident. Log the first breach, updates, authority and evidence of recovery; a later compliant number does not erase the event.",
            "Cảnh báo đòi hỏi xác minh hoặc theo dõi sát hơn; khi đã xác nhận vượt giới hạn, phải xử lý theo chính sách. Ví dụ, cảnh báo từ 58% cổ phiếu, trần cứng 60% và chấp nhận đúng 60%. Ở 59%, kiểm lại vị thế và rút ngắn khoảng theo dõi; đúng 60% vẫn chưa vượt; 60,2% đã đối chiếu độc lập là vượt trần. Nếu lỗi nguồn dữ liệu khiến chưa biết số thật, ghi rõ chưa xác minh, dùng biện pháp dự phòng đã duyệt và xác nhận lại trước khi đóng sự việc. Lưu thời điểm vượt giới hạn lần đầu, các cập nhật, người phê duyệt và bằng chứng đã xử lý; số liệu hợp lệ về sau không xóa sự việc cũ.",
          ),
        ],
      ],
    ),
    concept(
      "policy-changes-and-exceptions",
      p(
        "Corrective action, exceptions and policy revisions",
        "Khắc phục vi phạm, phê duyệt ngoại lệ và sửa chính sách",
      ),
      r.policy,
      p(
        "Find the distinction between periodic rebalancing, a special strategic review and a short-term tactical shift.",
        "Tìm phần phân biệt tái cân bằng định kỳ, rà soát chiến lược khi có thay đổi và điều chỉnh chiến thuật ngắn hạn.",
      ),
      [
        [
          p(
            "Restore compliance without rewriting history",
            "Đưa danh mục về đúng giới hạn mà không sửa lại lịch sử",
          ),
          p(
            "Price drift under unchanged objectives generally calls for a rebalance, not a new investment policy statement (IPS). A permitted, time-limited exception can change how a breach is handled when normal execution is infeasible, but only through the named authority. Record scope, reason, interim safeguards, expiration, who monitors it and the path back. An exception request is not approval, and it does not remove a pre-existing breach from the record.",
            "Nếu tỷ trọng lệch do giá còn mục tiêu không đổi, thông thường cần tái cân bằng, không cần viết lại văn bản chính sách đầu tư (IPS). Khi cách xử lý thường lệ không thực hiện được, có thể xin ngoại lệ có thời hạn nếu quy định cho phép, nhưng chỉ người được giao quyền mới có thể duyệt. Ghi phạm vi, lý do, biện pháp bảo vệ tạm thời, ngày hết hạn, người theo dõi và cách đưa danh mục về giới hạn. Đề nghị ngoại lệ chưa phải phê duyệt và không làm mất sự việc đã ghi nhận.",
          ),
        ],
        [
          p(
            "Revisit policy when the investor's circumstances change",
            "Rà lại chính sách khi hoàn cảnh của chủ vốn thay đổi",
          ),
          p(
            "A verified new liability, shorter horizon or durable change in risk capacity can justify a formal review. Identify what changed, compare feasible alternatives after costs and stress, and obtain sign-off with an effective date. Keep the previous version and benchmark record. One weak period can warrant process review, but changing the old comparator after seeing returns would give a misleading picture. If a revised mandate needs a new benchmark, document the reason and apply it prospectively with an explicit reporting transition.",
            "Nghĩa vụ chi mới đã xác nhận, thời hạn đầu tư ngắn hơn hoặc khả năng chịu lỗ thay đổi lâu dài có thể là lý do rà soát chính thức. Xác định điều đã thay đổi, so các phương án khả thi sau khi tính phí và thử sức chịu đựng, rồi xin phê duyệt kèm ngày hiệu lực. Giữ phiên bản cũ và lịch sử so chuẩn. Kết quả yếu một kỳ có thể là lý do kiểm tra quy trình, nhưng thay chuẩn của kỳ cũ sau khi biết tỷ suất sẽ làm báo cáo sai lệch. Nếu nhiệm vụ mới cần chuẩn mới, ghi lý do và dùng từ ngày quy định, nêu rõ cách chuyển tiếp khi báo cáo.",
          ),
        ],
      ],
    ),
    concept(
      "liquidity-by-cutoff",
      p(
        "Cash ladders, settlement cutoffs and liquidity stress",
        "Lịch thu chi, hạn thanh toán và thử sức chịu đựng thanh khoản",
      ),
      r.liquidity,
      p(
        "Read §§2.1–2.2 of the Bank of England report on margin calls and responses. Identify why firms had to raise cash immediately, then compare those needs with later actions to restore buffers. This is a UK scenario, not a statement of Vietnamese law.",
        "Đọc mục 2.1–2.2 của báo cáo Ngân hàng Trung ương Anh về gọi ký quỹ và cách ứng phó. Tìm lý do các tổ chức cần tiền ngay, rồi phân biệt nhu cầu đó với việc bổ sung dự phòng sau đó. Đây là kịch bản ở Anh, không phải quy định pháp luật Việt Nam.",
      ),
      [
        [
          p(
            "Cash must be usable at the time and in the currency needed",
            "Tiền phải dùng được đúng giờ và đúng đồng tiền",
          ),
          p(
            "A cash ladder orders inflows and outflows by settlement timestamp. Start with unrestricted settled cash; add only cash that is expected to be usable by the cutoff under the scenario and subtract obligations as they fall due. Record conditional funding separately until its conditions, draw authority and release time are verified. Exclude encumbered assets unless timely release is confirmed. Do not count the same collateral as sale proceeds and as a source of secured borrowing. A tradable position is not the same as settled cash.",
            "Lập lịch thu chi theo thời điểm tiền thực sự về hoặc phải trả. Bắt đầu với tiền đã thanh toán và không bị hạn chế sử dụng; chỉ cộng khoản dự kiến dùng được trước hạn theo đúng kịch bản, rồi trừ từng nghĩa vụ đến hạn. Ghi riêng nguồn vốn có điều kiện cho tới khi xác minh điều kiện, quyền rút và lúc tiền về. Không tính tài sản bị ràng buộc nếu chưa xác nhận giải chấp kịp. Không tính cùng một tài sản vừa là tiền bán vừa là nguồn bảo đảm cho khoản vay. Tài sản bán được chưa đồng nghĩa có tiền dùng ngay.",
          ),
        ],
        [
          p(
            "Separate a missed payment from a missed buffer",
            "Phân biệt không đủ tiền trả với không đạt mức dự phòng",
          ),
          p(
            "At each deadline report the resulting free-cash surplus or gap and the distance from any required buffer. If a due payment would take projected cash below zero, it needs a funding response. A positive balance below policy buffer is a different problem. Stress settlement delays, less executable volume, wider spreads and extra collateral calls together when plausible. After a proposed remedy, recheck future payments, residual asset mix and borrowing restrictions. A positive end-of-day balance cannot cure a noon shortfall retrospectively.",
            "Tại từng hạn, báo phần tiền còn dư hoặc thiếu và mức chênh so với tiền dự phòng phải giữ. Nếu trả khoản đến hạn làm số dư dự kiến âm, cần tìm nguồn bù. Số dư vẫn dương nhưng thấp hơn dự phòng chính sách là vấn đề khác. Khi có thể xảy ra đồng thời, thử cả tiền về chậm, khối lượng bán được giảm, chênh lệch mua bán rộng hơn và yêu cầu ký quỹ tăng. Sau khi đề xuất biện pháp, kiểm lại các khoản trả sau đó, cơ cấu tài sản còn lại và giới hạn vay. Có tiền cuối ngày không sửa được việc thiếu tiền lúc giữa trưa.",
          ),
        ],
      ],
    ),
    concept(
      "model-and-data-risk",
      p(
        "Model uncertainty, data checks and scenario limits",
        "Bất định của mô hình, kiểm tra dữ liệu và giới hạn kịch bản",
      ),
      r.model,
      p(
        "Compare sensitivities and hypothetical scenarios in the summary. State what a scenario loss does not establish.",
        "So sánh hệ số nhạy cảm và kịch bản giả định trong phần tóm tắt. Nêu điều mức lỗ theo kịch bản không chứng minh được.",
      ),
      [
        [
          p(
            "Exposure, sensitivity and scenario loss are different",
            "Mức nắm giữ, độ nhạy và lỗ theo kịch bản là ba đại lượng khác nhau",
          ),
          p(
            "Exposure describes what is at risk. A sensitivity such as duration estimates the response to a small specified change. A scenario loss is conditional on an explicit set of moves and modeling choices. A 7% loss under a stated rates-and-spread shock is not the worst possible loss or a 7% probability. Reprice or vary assumptions for large or nonlinear moves; combine rate, currency and liquidity shocks where relevant rather than treating past correlations as fixed.",
            "Mức nắm giữ cho biết phần nào có thể chịu rủi ro. Một hệ số như duration ước tính phản ứng trước một thay đổi nhỏ, xác định rõ. Mức lỗ theo kịch bản chỉ đúng với tập biến động và giả định đã nêu. Lỗ 7% dưới cú sốc lãi suất và chênh lệch tín dụng không phải lỗ lớn nhất có thể, cũng không phải xác suất 7%. Với biến động lớn hoặc tác động phi tuyến, hãy định giá lại hoặc thay giả định để thử; khi phù hợp, xét cú sốc lãi suất, tỷ giá và thanh khoản đồng thời thay vì coi tương quan lịch sử là cố định.",
          ),
        ],
        [
          p(
            "Check provenance before interpreting a precise number",
            "Kiểm tra nguồn trước khi tin con số có nhiều chữ số",
          ),
          p(
            "First reconcile quantities, prices, timestamps, currency and benchmark versions against independent sources. Flag stale or missing inputs and distinguish the last reliable result from today's estimated range. Then record the model version, shocks, omitted effects and the owner of independent review. Test at least one alternative assumption that could reverse the decision. If uncertainty crosses a hard threshold, apply the stated fallback and escalate; neither rounding nor substituting a favorable input resolves the uncertainty.",
            "Trước hết đối chiếu số lượng, giá, thời điểm, đồng tiền và phiên bản chuẩn với nguồn độc lập. Đánh dấu đầu vào cũ hoặc thiếu, tách kết quả đáng tin gần nhất khỏi khoảng ước tính hôm nay. Sau đó lưu phiên bản mô hình, cú sốc, tác động chưa tính và người kiểm tra độc lập. Thử ít nhất một giả định khác có thể làm kết luận đảo chiều. Nếu khoảng bất định nằm cả hai phía giới hạn cứng, áp dụng cách xử lý dự phòng và báo người có thẩm quyền; làm tròn hoặc thay bằng đầu vào thuận lợi không loại bỏ bất định.",
          ),
        ],
      ],
    ),
    concept(
      "conflicts-and-decision-record",
      p(
        "Conflicts of interest and an auditable decision record",
        "Xung đột lợi ích và hồ sơ có thể kiểm tra lại",
      ),
      r.conflicts,
      p(
        "In the CFA Institute guidance for members and candidates, compare avoiding a conflict, clear disclosure, and steps to mitigate an unavoidable conflict.",
        "Trong hướng dẫn dành cho hội viên và ứng viên CFA Institute, phân biệt tránh xung đột, công bố rõ và giảm ảnh hưởng khi không thể tránh.",
      ),
      [
        [
          p(
            "Disclose the incentive, then change how the decision is made",
            "Nêu rõ lợi ích liên quan, rồi điều chỉnh cách ra quyết định",
          ),
          p(
            "A conflict exists when an interest may impair independent judgment, for example a payment linked to placing client money in one vehicle. Avoid it where possible. When it cannot be avoided, clearly tell the relevant parties who benefits, how and under what conditions, then follow the applicable policy. Independent comparison, separating recommendation from approval, or recusal can reduce the risk of influence. Disclosure alone does not prove suitability or authorize a prohibited trade.",
            "Xung đột xuất hiện khi một lợi ích có thể làm mất tính độc lập của phán đoán, ví dụ được trả tiền nếu đưa vốn khách hàng vào một quỹ nhất định. Nên tránh khi có thể. Nếu không thể tránh, nói rõ cho các bên liên quan ai hưởng lợi, hưởng bằng cách nào và với điều kiện gì, rồi làm theo chính sách áp dụng. So sánh độc lập, tách người đề xuất khỏi người phê duyệt hoặc không tham gia biểu quyết giúp giảm ảnh hưởng. Chỉ công bố chưa chứng minh phương án phù hợp và không cho phép giao dịch vốn bị cấm.",
          ),
        ],
        [
          p(
            "A decision record should allow a later reviewer to reproduce the reasoning",
            "Hồ sơ cần đủ để người khác xem lại căn cứ quyết định",
          ),
          p(
            "Record verified facts, open questions, feasible choices, expected costs, risks, any conflicts and why alternatives were rejected. Name the person responsible for execution, approval and verification, and give deadlines and conditions for revisiting the decision. Keep the contemporaneous benchmark and data, including unfavorable results. Risk and treasury can escalate urgent cash issues independently of the longer investment review; nobody should delay funding solely to wait for the next regular committee meeting.",
            "Lưu sự kiện đã kiểm tra, điểm chưa rõ, phương án khả thi, chi phí dự kiến, rủi ro, xung đột và lý do loại các phương án khác. Ghi ai thực hiện, ai phê duyệt, ai xác nhận, thời hạn và điều kiện xem lại. Giữ chuẩn và dữ liệu tại thời điểm quyết định, kể cả kết quả bất lợi. Bộ phận rủi ro và ngân quỹ có thể báo vấn đề tiền khẩn cấp riêng với đợt rà soát đầu tư dài hơn; không nên trì hoãn thu xếp tiền chỉ để chờ phiên họp định kỳ.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Stocks are 59% against a 58% warning and a 60% inclusive ceiling. Is it a hard breach?",
        "Cổ phiếu 59%, cảnh báo từ 58%, trần 60% có tính đầu mút. Đã vượt giới hạn cứng chưa?",
      ),
      p(
        "No. Follow the warning response and document the observation.",
        "Chưa. Thực hiện bước xử lý cảnh báo và ghi lại số quan sát.",
      ),
    ],
    [
      p(
        "Prices moved; the client's objectives and constraints did not. Does a breach justify rewriting the target?",
        "Giá đổi nhưng mục tiêu và ràng buộc không đổi. Vượt biên có phải lý do viết lại mục tiêu không?",
      ),
      p(
        "No. Follow the corrective rule or request a permitted exception.",
        "Không. Làm theo quy tắc khắc phục hoặc xin ngoại lệ theo thẩm quyền.",
      ),
    ],
    [
      p(
        "Can proceeds that settle at 15:00 fund a 12:00 payment?",
        "Tiền bán về lúc 15 giờ có trả được khoản đến hạn lúc 12 giờ không?",
      ),
      p(
        "Not without a separate available source or an authorized change to the payment deadline.",
        "Không, trừ khi có nguồn khác dùng được hoặc được phép đổi hạn trả.",
      ),
    ],
    [
      p(
        "Opening free cash is 80, payment is 65, and the required buffer is 20. What fails?",
        "Tiền tự do đầu kỳ 80, khoản trả 65, dự phòng bắt buộc 20. Điều gì không đạt?",
      ),
      p(
        "The payment is covered; 15 remains, so the buffer is short by 5.",
        "Đủ trả. Còn 15, tức thiếu 5 so với mức dự phòng.",
      ),
    ],
    [
      p(
        "Does one stressed loss measure the probability of that scenario?",
        "Mức lỗ trong một kịch bản có cho biết xác suất xảy ra kịch bản ấy không?",
      ),
      p(
        "No. It describes what the model estimates conditional on the specified shocks.",
        "Không. Con số là mức lỗ ước tính nếu các cú sốc đã nêu xảy ra.",
      ),
    ],
    [
      p(
        "What report status is appropriate when a stale mark makes the hard-limit result uncertain?",
        "Dùng trạng thái nào khi giá cũ khiến chưa biết có vượt giới hạn cứng không?",
      ),
      p(
        "Unverified; record the affected input, apply the fallback, and confirm from an independent source.",
        "Chưa xác minh. Ghi rõ đầu vào bị ảnh hưởng, áp dụng biện pháp dự phòng và kiểm tra lại từ nguồn độc lập.",
      ),
    ],
    [
      p(
        "Is disclosing a referral fee enough to demonstrate that the proposed fund is suitable?",
        "Công bố phí giới thiệu có đủ để chứng minh quỹ đề xuất phù hợp không?",
      ),
      p(
        "No. Assess suitability independently, follow conflict controls, and decline a trade that still fails policy.",
        "Không. Cần đánh giá độc lập, tuân thủ kiểm soát xung đột và không thực hiện nếu phương án vẫn trái chính sách.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "If you have the book, continue with Chapter 28's end material on policy and investor constraints. Use these original checks and the two following scenarios without needing the textbook or any live portfolio.",
    "Nếu có giáo trình, làm thêm bài cuối Chương 28 về chính sách và ràng buộc của chủ vốn. Bảy câu trên và hai tình huống thực hành có đủ dữ liệu, không cần giáo trình hay danh mục thật.",
  ),
};

const { texts, review } = lessonRows(section);
const liquidityLesson = section.concepts.find(
  ({ key }) => key === "liquidity-by-cutoff",
)!;
const previousLiquidityLesson = {
  ...liquidityLesson,
  passage: [
    "UK Financial Conduct Authority: Liquidity Management Multi-Firm Review",
    "https://www.fca.org.uk/publications/multi-firm-reviews/liquidity-management-multi-firm-review",
  ] as const,
  focus: p(
    "Read the UK review's examples of escalation and liquidity stress testing. Use it as a source of practice examples, not a statement of Vietnamese law.",
    "Đọc các ví dụ về báo cấp có thẩm quyền và thử sức chịu đựng thanh khoản trong báo cáo của Anh. Đây là ví dụ nghiệp vụ, không phải quy định pháp luật Việt Nam.",
  ),
};
export const investmentLiquidityReadingUpdate = {
  previous: lessonRows({ ...section, concepts: [previousLiquidityLesson] })
    .texts[0]!,
  current: texts.find(({ key }) => key === "textbook-liquidity-by-cutoff-v1")!,
};
const title = p(
  "Portfolio monitoring and governance",
  "Theo dõi và quản trị danh mục",
);
export const investmentGovernance = {
  id: investmentGovernanceId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: introKey,
      title: title[0],
      titleVi: title[1],
      content: textbookMap(section, 0),
      contentVi: textbookMap(section, 1),
      estimatedMinutes: 8,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...lesson }) => ({
      ...lesson,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "dated-liquidity-workshop",
      title: "Workshop: Test cash coverage by payment cutoff",
      titleVi: "Ví dụ có hướng dẫn: Kiểm tra tiền trước từng hạn trả",
      content: liquidityWorkshop[0],
      contentVi: liquidityWorkshop[1],
      estimatedMinutes: 29,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "committee-decision-practice",
      title: "Independent practice: Write a defensible committee decision",
      titleVi: "Tự luyện: Lập quyết định có căn cứ cho ủy ban",
      content: committeePractice[0],
      contentVi: committeePractice[1],
      estimatedMinutes: 34,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
