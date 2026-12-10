import { fintechLesson, source, sources, t } from "./model";

export const canvasDesign = [
  fintechLesson({
    key: "split-canvases-when-the-adoption-path-differs",
    title: t(
      "When one Lean Canvas should become two",
      "Khi nào nên tách một Lean Canvas thành hai?",
    ),
    concept: t(
      "A Lean Canvas describes a business model for a particular customer segment, not the entire market. Fill the customer and problem boxes before proposing a solution. A segment is useful when its members have a similar job, rely on similar alternatives and can adopt through a similar decision process. Two segments may use the same feature and still need different canvases if the buyer, approval or distribution changes.",
      "Lean Canvas mô tả cách kinh doanh với một nhóm khách cụ thể, không phải với cả thị trường. Xác định khách hàng và vấn đề trước khi đề xuất giải pháp. Một phân khúc hữu ích gồm những người có công việc cần làm, cách thay thế và quy trình quyết định sử dụng tương tự nhau. Hai nhóm có thể dùng chung một tính năng nhưng vẫn cần hai bản nếu người mua, bước phê duyệt hoặc cách tiếp cận khác nhau.",
    ),
    method: t(
      "Write the problem as a difficulty in an actual workflow, including when it happens and what it costs now. Record the current alternative beside it, including manual work or doing nothing. For two prospective segments, compare who uses, approves and pays; then compare how they discover, try and renew. Split the canvas where evidence from one segment cannot answer the same question for the other.",
      "Viết vấn đề thành một trở ngại trong công việc thật: xảy ra lúc nào và hiện gây tốn gì. Ghi cách khách đang xử lý, kể cả làm thủ công hoặc bỏ qua. Với hai nhóm tiềm năng, so ai sử dụng, ai duyệt, ai trả tiền; rồi so cách họ biết đến, dùng thử và gia hạn. Tách bản nếu bằng chứng từ nhóm này không trả lời được cùng một câu hỏi cho nhóm kia.",
    ),
    worked: t(
      "An independent stall owner closes the books and pays for tools personally. They record uncertain payouts in a paper notebook and call the payment provider the next morning. A chain's branch staff export the same type of payout, but headquarters owns the vendor contract and compares files across branches. The first canvas can test whether an owner would use a verified exception list at closing. The second must test whether headquarters will approve access and whether branch staff can use it consistently. Ten self-serve owners paying tell us little about headquarters approval.",
      "Chủ quầy độc lập tự chốt sổ và tự trả tiền công cụ. Khi chưa rõ khoản nào đã về, họ ghi vào sổ giấy rồi gọi nhà cung cấp vào sáng hôm sau. Nhân viên chi nhánh cũng xuất loại bảng kê đó, nhưng trụ sở giữ hợp đồng và so tệp giữa các chi nhánh. Bản thứ nhất có thể thử xem chủ quầy có dùng danh sách sai lệch đã xác minh lúc chốt sổ không. Bản thứ hai phải thử xem trụ sở có duyệt quyền truy cập và nhân viên các chi nhánh có dùng nhất quán không. Mười chủ quầy tự đăng ký trả tiền không nói được nhiều về phê duyệt của trụ sở.",
    ),
    variation: t(
      "Two neighboring markets may have the same owner-led purchasing path. Location alone does not justify a split. Separate the canvases only if a difference changes the problem, the economics, or the route by which the customer adopts.",
      "Hai chợ gần nhau có thể cùng một cách mua do chủ quầy quyết định. Chỉ khác địa điểm chưa đủ lý do để tách. Hãy tách khi khác biệt làm đổi vấn đề, hiệu quả kinh tế hoặc cách khách đưa sản phẩm vào dùng.",
    ),
    practice: [
      t(
        "A merchant association invites individual owners to try a payout checklist, but each owner decides whether to buy. A co-op instead wants one annual contract and requires its accountant to approve access before any shop can try. Write the segment, current alternative and one interview question for each. Decide whether the same canvas is enough. If an alternative is unknown, write it as a question, not a fact.",
        "Một hiệp hội mời từng chủ quầy thử bảng kiểm tiền về, nhưng mỗi chủ tự quyết có mua không. Một hợp tác xã lại muốn ký chung một hợp đồng năm và yêu cầu kế toán duyệt quyền trước khi bất kỳ quầy nào dùng thử. Viết phân khúc, cách đang làm và một câu hỏi phỏng vấn cho mỗi nhóm. Quyết định có dùng chung một bản được không. Nếu chưa biết họ đang làm cách nào, hãy ghi thành câu hỏi, đừng ghi như sự thật.",
      ),
      t(
        "Use two canvases. Start with owners who can buy independently; ask, 'At your last closing, how did you find which amounts still needed checking?' Start the second with co-ops that purchase centrally; ask the accountant to walk through the last request for access to financial records. The association is a channel in the first canvas, not the buyer. The facts give neither group's actual alternative; leave it unverified until observed.",
        "Dùng hai bản. Bản đầu dành cho chủ quầy tự quyết mua; hỏi: ‘Lần chốt sổ gần nhất, anh/chị tìm các khoản còn phải kiểm bằng cách nào?’ Bản sau dành cho hợp tác xã mua tập trung; nhờ kế toán kể lại lần gần nhất họ xử lý yêu cầu truy cập hồ sơ tài chính. Trong bản đầu, hiệp hội là kênh tiếp cận, không phải người mua. Đề chưa cho cách làm hiện tại của nhóm nào; để là chưa xác minh đến khi quan sát được.",
      ),
    ],
    reading: source(
      sources.canvas,
      "Running Lean, chapter 1: Customer Segments, Problem, and When to Split Your Lean Canvas",
      t(
        "Mark which difference changes the route to a first purchase in the two examples.",
        "Đánh dấu khác biệt làm thay đổi đường đi đến lần mua đầu tiên trong hai ví dụ.",
      ),
    ),
    check: [
      t(
        "Two shops use identical exports. One can adopt through its owner; the other requires a regional purchasing approval. What does the shared export prove about the business model?",
        "Hai cửa hàng dùng cùng một loại tệp xuất. Một nơi chủ cửa hàng tự duyệt, nơi kia phải qua mua sắm cấp vùng. Tệp giống nhau chứng minh được gì về mô hình kinh doanh?",
      ),
      t(
        "It suggests a common data input, not a common path to adoption.",
        "Có thể dùng chung đầu vào, nhưng chưa thể kết luận cách đưa vào dùng giống nhau.",
      ),
      t(
        "A single trial with the owner validates purchasing for both shops.",
        "Thử với một chủ quầy là xác minh được cách mua của cả hai nơi.",
      ),
      t(
        "The two workflows must have different technical input formats.",
        "Hai quy trình bắt buộc phải dùng định dạng đầu vào khác nhau.",
      ),
    ],
    explanation: t(
      "The input is one part of the proposed solution. The adoption path depends on who can approve and purchase, so it needs evidence for each segment.",
      "Tệp đầu vào chỉ là một phần giải pháp. Ai có quyền duyệt và mua mới quyết định cách đưa vào dùng, nên phải tìm bằng chứng riêng cho từng nhóm.",
    ),
    minutes: 18,
  }),
  fintechLesson({
    key: "distinguish-the-promise-from-the-feature",
    title: t(
      "Separate the value promise from the feature",
      "Phân biệt lời hứa về giá trị với tính năng",
    ),
    concept: t(
      "The unique value proposition (UVP) says what gets better for a defined customer compared with a realistic alternative. The solution describes how the venture aims to deliver it. A feature can be new without making the outcome better, and a useful outcome is not yet a moat. A value proposition is a claim to test, not a guarantee the venture may advertise without evidence.",
      "Giá trị khác biệt (UVP) nói rõ khách nào sẽ được lợi gì so với cách họ có thể dùng hiện nay. Giải pháp nói dự án định mang lại lợi ích ấy bằng cách nào. Một tính năng có thể mới mà không giúp công việc tốt hơn; một lợi ích có thật cũng chưa chắc khó bị đối thủ sao chép. Lời hứa về giá trị là điều phải kiểm chứng, không phải cam kết được phép quảng cáo khi chưa có bằng chứng.",
    ),
    method: t(
      "Name the user, their task, the current alternative and the proposed improvement. Pick one observable outcome and one condition that cannot get worse. Compare the old and new workflow on records with similar complexity and at comparable times. Test the result instead of asking whether people like a feature name. Keep the claim within the settings actually tested.",
      "Nêu ai dùng, họ làm việc gì, hiện dùng cách nào và muốn cải thiện điểm nào. Chọn một kết quả quan sát được và một điều không được xấu đi. So cách cũ và cách mới trên bộ hồ sơ có độ phức tạp tương đương, vào thời điểm tương tự. Đo kết quả công việc thay vì chỉ hỏi có thích tên tính năng không. Chỉ phát biểu trong phạm vi đã thử.",
    ),
    worked: t(
      "For owner-run stores, the proposition is to spot amounts requiring follow-up before closing, without increasing incorrect flags. The proposed solution pairs a payout export with a bank export and lists unmatched entries. In a small comparable trial, time falls from 18 to 11 minutes, but two clean entries are incorrectly flagged. The faster result addresses one part of the promise; it does not establish the full claim. Examine the flagged rows before deciding what to change.",
      "Với quầy chủ tự quản, lời hứa là nhận ra khoản cần kiểm tra tiếp trước khi chốt sổ, không làm tăng số cảnh báo sai. Giải pháp là ghép bảng kê tiền về với sao kê ngân hàng và liệt kê dòng chưa khớp. Trong một lần thử nhỏ có điều kiện tương đương, thời gian giảm từ 18 xuống 11 phút nhưng hai dòng đúng bị báo sai. Làm nhanh hơn mới đáp ứng một phần lời hứa. Hãy xem các dòng bị báo sai trước khi quyết định sửa gì.",
    ),
    variation: t(
      "A chain's finance team may value traceable hand-offs more than a shorter closing. Keep the matching capability if it works, but test whether another staff member can resolve an exception from the saved record. That is a different UVP and outcome measure.",
      "Nhóm tài chính của chuỗi có thể cần bàn giao rõ ràng hơn là chốt sổ nhanh hơn. Giữ tính năng ghép nếu phù hợp, nhưng thử xem nhân viên khác có thể dựa vào hồ sơ lưu để xử lý một khoản lệch không. Đó là lời hứa về giá trị khác và cần thước đo khác.",
    ),
    practice: [
      t(
        "A team writes 'bank matching with automatic reminders' as its UVP. Its target is small wholesalers who need to catch unmatched receipts before releasing orders. Current practice is an end-of-day manual review. Rewrite the UVP as a testable promise, name the solution separately, and choose an outcome and a guardrail. Do not invent a performance claim.",
        "Nhóm ghi ‘ghép giao dịch ngân hàng kèm nhắc tự động’ ở ô giá trị khác biệt. Nhóm phục vụ nhà bán buôn nhỏ cần phát hiện khoản thu chưa khớp trước khi xuất hàng. Hiện họ rà bằng tay vào cuối ngày. Viết lại lời hứa sao cho kiểm được, tách riêng giải pháp, rồi chọn một kết quả và một giới hạn an toàn. Không tự đặt thành tích chưa đo.",
      ),
      t(
        "Example promise: 'Help small wholesalers identify receipts that still need checking before they release orders, with no increase in incorrect clearance.' The solution is bank matching plus reminders. Measure the share of truly unmatched orders found before release; audit the share of unresolved orders wrongly marked clear. Use comparable orders under both workflows. Do not claim that the two rates improved until measured.",
        "Ví dụ lời hứa: ‘Giúp nhà bán buôn nhỏ nhận ra khoản thu còn phải kiểm trước khi xuất hàng, không làm tăng số đơn được xác nhận sai.’ Giải pháp là ghép giao dịch ngân hàng và nhắc việc. Đo tỷ lệ đơn thực sự chưa khớp được phát hiện trước khi xuất; kiểm tỷ lệ đơn còn vướng nhưng bị đánh dấu đã đủ điều kiện. Dùng đơn tương đương cho hai cách làm. Chưa đo thì chưa được nói các tỷ lệ đã cải thiện.",
      ),
    ],
    reading: source(
      sources.alternatives,
      "Running Lean, chapter 2: Existing Alternatives and UVP",
      t(
        "Identify the old workflow the promise must improve on.",
        "Xác định cách làm cũ mà lời hứa phải cải thiện.",
      ),
    ),
    check: [
      t(
        "Which statement belongs in the value proposition rather than the solution box?",
        "Câu nào thuộc ô giá trị khác biệt, không phải ô giải pháp?",
      ),
      t(
        "Help owners identify unresolved payouts before closing without more false flags.",
        "Giúp chủ quầy thấy khoản tiền về chưa rõ trước khi chốt sổ mà không tăng cảnh báo sai.",
      ),
      t(
        "Add a separate tab for each provider's export.",
        "Thêm một thẻ riêng cho tệp xuất của mỗi nhà cung cấp.",
      ),
      t(
        "Send an email when a new export is uploaded.",
        "Gửi thư khi có tệp bảng kê mới được tải lên.",
      ),
    ],
    explanation: t(
      "The correct statement describes a customer result and the condition that matters. The tab and email are mechanisms that could help deliver it.",
      "Câu đúng nêu kết quả cho khách và điều kiện cần giữ. Thẻ và thư là cách có thể dùng để mang lại kết quả đó.",
    ),
    minutes: 20,
  }),
  fintechLesson({
    key: "map-revenue-costs-and-measures-to-the-same-unit",
    title: t(
      "Align revenue, costs and metrics in the canvas",
      "Đặt doanh thu, chi phí và chỉ số trên cùng một đơn vị",
    ),
    concept: t(
      "A revenue stream states who pays, what they pay for and what triggers the charge. The cost structure states which resources the business must pay for, and what causes those costs to change. A key metric records observable movement in the model. User activity, earned revenue and cash receipt are different events. Express revenue and costs on the same unit and time window before deciding whether one supports the other.",
      "Một dòng doanh thu nêu ai trả, trả cho việc gì và lúc nào phát sinh khoản tính tiền. Cơ cấu chi phí nêu dự án phải trả tiền cho nguồn lực nào và vì sao khoản đó thay đổi. Chỉ số chính ghi lại sự thay đổi có thể quan sát trong mô hình. Lượt dùng, doanh thu ghi nhận và tiền thực nhận là ba việc khác nhau. Đưa doanh thu và chi phí về cùng đơn vị và cùng kỳ trước khi xem khoản này có bù khoản kia không.",
    ),
    method: t(
      "Sketch the path from reach to first useful result to first payment and renewal. State which role owns each step. For a subscription, distinguish the paid merchant-month from transactions processed. Count per-transaction service costs with realistic volume; convert acquisition cost to a separate measure per new buyer, not a repeat cost per existing account. Write each metric with an event, denominator and period.",
      "Vẽ đường đi từ tiếp cận đến kết quả hữu ích đầu tiên, lần thanh toán đầu rồi gia hạn. Ghi ai chịu trách nhiệm ở từng bước. Với gói thuê bao, tách đơn vị một quầy trả tiền trong một tháng khỏi số giao dịch xử lý. Ước tính chi phí trên mỗi giao dịch với lượng dùng thực tế; chi phí tìm khách nên tính theo người mua mới, không lặp lại mỗi tháng cho mọi tài khoản. Mỗi chỉ số cần có sự kiện, mẫu số và kỳ đo.",
    ),
    worked: t(
      "A 120,000 VND monthly fee covers one shop. Processing costs the venture 400 VND per record and support costs 24,000 VND per active shop-month. At 150 records the modeled variable cost is 84,000 VND and contribution is 36,000 VND per shop-month before fixed costs. At 260 records, variable cost is 128,000 VND, above the fee. Higher use improves an activity metric while worsening contribution under these assumptions.",
      "Một quầy trả 120.000 đồng mỗi tháng. Dự án tốn 400 đồng xử lý một dòng và 24.000 đồng hỗ trợ một quầy đang dùng trong tháng. Với 150 dòng, chi phí biến đổi dự kiến là 84.000 đồng, còn 36.000 đồng đóng góp trước chi phí cố định. Với 260 dòng, chi phí biến đổi là 128.000 đồng, cao hơn giá gói. Theo giả định này, chỉ số sử dụng tăng nhưng biên đóng góp giảm.",
    ),
    variation: t(
      "If processing costs are billed in prepaid blocks, an extra record may not change current cash costs until the next block is required. Record this capacity threshold instead of assuming perfectly linear cost. Separate it from when the merchant pays.",
      "Nếu doanh nghiệp trả trước chi phí xử lý theo từng gói lượt, thêm một dòng chưa làm chi thêm tiền cho đến lúc phải mua gói mới. Ghi ngưỡng công suất đó thay vì mặc định chi phí tăng đều. Đây là việc khác với thời điểm chủ quầy trả tiền.",
    ),
    practice: [
      t(
        "A paid shop-month brings 160,000 VND in earned subscription revenue. Support varies at 30,000 VND per active shop-month. Processing costs 500 VND per record. Compare 160 and 280 records for the same month. Compute contribution before fixed costs and propose one metric that would reveal whether a growing share of shops reaches the higher volume.",
        "Doanh thu ghi nhận là 160.000 đồng cho một quầy trả phí trong một tháng. Hỗ trợ phát sinh 30.000 đồng mỗi quầy đang dùng trong tháng. Xử lý một dòng tốn 500 đồng. So hai mức 160 và 280 dòng trong cùng một tháng. Tính biên đóng góp trước chi phí cố định, rồi đề xuất một chỉ số cho thấy tỷ lệ quầy chạm mức dùng cao có đang tăng không.",
      ),
      t(
        "At 160 records the contribution is 160,000 − 30,000 − 80,000 = 50,000 VND. At 280 records it is 160,000 − 30,000 − 140,000 = −10,000 VND. Track the share of paid active shops processing at least 280 records in each completed billing month. Keep this separate from renewal and cash collection.",
        "Ở mức 160 dòng, biên đóng góp là 160.000 − 30.000 − 80.000 = 50.000 đồng. Ở mức 280 dòng, kết quả là 160.000 − 30.000 − 140.000 = −10.000 đồng. Sau mỗi kỳ tháng, theo dõi tỷ lệ quầy trả phí đang dùng có từ 280 dòng trở lên. Đo riêng tỷ lệ gia hạn và tiền thực thu.",
      ),
    ],
    reading: source(
      sources.canvas,
      "Running Lean, chapter 1: Revenue Streams and Cost Structure; Key Metrics",
      t(
        "Put the monthly fee, cost per record and high-volume usage share in their corresponding boxes.",
        "Xếp phí tháng, chi phí mỗi dòng và tỷ lệ quầy dùng nhiều vào các ô tương ứng.",
      ),
    ),
    check: [
      t(
        "A plan has a fixed monthly fee and variable processing cost per record. Which measure helps check whether growth is increasing the cost of serving each paying shop?",
        "Một gói thu phí tháng cố định và tốn chi phí xử lý theo từng dòng. Chỉ số nào giúp kiểm tăng trưởng có làm mỗi quầy trả phí tốn thêm chi phí phục vụ không?",
      ),
      t(
        "Record volume per paying shop-month.",
        "Số dòng trên mỗi quầy trả phí trong một tháng.",
      ),
      t(
        "All-time page views across unregistered visitors.",
        "Tổng lượt xem trang từ trước tới nay của người chưa đăng ký.",
      ),
      t(
        "Count of announcements published in the release notes.",
        "Số thông báo đăng trong ghi chú phát hành.",
      ),
    ],
    explanation: t(
      "Costs vary with record volume, but the fee is earned per shop-month. Express volume on that same unit. Total reach cannot explain the processing cost of each paying shop.",
      "Chi phí thay đổi theo số dòng, còn phí tính theo quầy trong tháng. Đo lượng dòng trên cùng đơn vị đó. Tổng lượt tiếp cận không cho biết mỗi quầy trả phí làm phát sinh bao nhiêu chi phí xử lý.",
    ),
    minutes: 21,
    workshop: true,
  }),
  fintechLesson({
    key: "distinguish-an-acquisition-channel-from-a-durable-advantage",
    title: t(
      "A promising channel is not a durable advantage",
      "Kênh tiếp cận tốt chưa chắc là lợi thế khó sao chép",
    ),
    concept: t(
      "A channel is the route through which customers learn about, try or obtain a product. An unfair advantage in Lean Canvas is a useful advantage competitors cannot easily copy or buy. A channel can contribute to such an advantage, but having access to a channel that rivals can also buy is not enough. Leave the advantage unproven when the evidence does not support it.",
      "Kênh là con đường để khách biết đến, thử hoặc mua sản phẩm. Trong Lean Canvas, lợi thế khó sao chép là lợi thế có ích mà đối thủ khó bắt chước hoặc mua được. Một kênh có thể tạo nên lợi thế như vậy, nhưng nếu đối thủ cũng dễ mua quyền tiếp cận thì chỉ có kênh chưa đủ. Chưa có bằng chứng thì để ô lợi thế ở trạng thái chưa xác minh.",
    ),
    method: t(
      "Trace a channel from the first contact to one verified action. State what the venture controls, what a partner controls, and what alternatives remain if access ends. To evaluate advantage, ask whether the resource improves a result customers value, whether another team could reproduce it, and how long that would take. Verify any rights before relying on a claim of exclusivity. Compare the cost of the whole route, including staff support.",
      "Theo dõi kênh từ lần liên hệ đầu đến một hành động đã xác minh. Ghi phần dự án kiểm soát, phần do đối tác quyết định và còn lựa chọn nào nếu mất quyền tiếp cận. Khi đánh giá lợi thế, hỏi nguồn lực có cải thiện kết quả khách cần không, nhóm khác có làm lại được không và mất bao lâu. Kiểm quyền sử dụng trước khi tin là độc quyền. So chi phí cả quá trình, kể cả công hỗ trợ.",
    ),
    worked: t(
      "A payment partner lists Sổ Quầy in an app directory and lists two rival tools beside it. The listing sends four owners to a trial and one pays. That is evidence of one purchase through a channel, not exclusive access or a reliable purchase rate. Sổ Quầy also has a tested set of validation cases accumulated over several rollout cycles, with rights to reuse the cases. Those cases might be harder to replace if they measurably improve the workflow. Before calling this an advantage, compare time and error rates with and without the cases, and ask how quickly rivals could build equivalent coverage.",
      "Một đối tác thanh toán đưa Sổ Quầy lên danh mục ứng dụng cùng hai công cụ cạnh tranh. Nhờ danh mục có bốn chủ quầy dùng thử và một người trả tiền. Đó là một lần mua qua kênh, chưa chứng minh quyền tiếp cận độc quyền hay tỷ lệ mua ổn định. Sổ Quầy còn có bộ tình huống kiểm tra đã dùng qua nhiều đợt triển khai và có quyền dùng lại. Bộ đó có thể khó thay thế nếu giúp quy trình tốt hơn rõ rệt. Trước khi gọi đây là lợi thế, hãy so thời gian và lỗi khi có và không có bộ kiểm, rồi xem đối thủ cần bao lâu để làm bộ tương đương.",
    ),
    variation: t(
      "A dataset that cannot be reused for this purpose is not a usable advantage, even if it took years to assemble. Document permission and retention boundaries. Test a lawful, reproducible alternative instead of assuming that collecting more records makes the venture defensible.",
      "Một bộ dữ liệu không được phép dùng lại cho mục đích này không phải lợi thế có thể khai thác, dù đã mất nhiều năm thu thập. Ghi rõ quyền sử dụng và giới hạn lưu giữ. Hãy thử một cách thay thế có quyền sử dụng và có thể lặp lại, đừng mặc định cứ gom thêm hồ sơ là khó bị cạnh tranh.",
    ),
    practice: [
      t(
        "For a tool that reconciles wholesale receipts, classify three claims: it buys a directory placement also open to competitors; its templates can be recreated in a day from public instructions; and staff have tuned a licensed collection of synthetic cases over 18 months, but the team has never measured whether it improves results. Say which belongs in Channels, which is not a strong advantage, and what evidence might move the third from a candidate to a supported advantage.",
        "Với công cụ đối soát khoản thu bán buôn, phân loại ba nhận định: công cụ mua chỗ trên danh mục mà đối thủ cũng mua được; mẫu thao tác có thể làm lại trong một ngày từ hướng dẫn công khai; và nhóm đã dành 18 tháng chỉnh bộ tình huống giả lập có quyền sử dụng, nhưng chưa đo xem có giúp kết quả tốt hơn không. Chỉ ra điều thuộc ô Kênh, điều không phải lợi thế mạnh và bằng chứng nào có thể giúp kiểm chứng nhận định thứ ba.",
      ),
      t(
        "The directory is a channel; buying it does not give protected access. The public templates are a feature readily reproduced. The case collection is a potential advantage, not an established one. Demonstrate a meaningful reduction in errors or time on unseen records with the collection and check how readily another team could achieve the same result. Document continued reuse rights.",
        "Danh mục là một kênh; mua chỗ không cho quyền tiếp cận riêng. Mẫu công khai là tính năng dễ làm lại. Bộ tình huống mới là lợi thế tiềm năng. Hãy đo xem bộ này có giảm lỗi hoặc thời gian đáng kể trên hồ sơ chưa từng thử không, và kiểm nhóm khác có dễ đạt kết quả tương đương không. Ghi lại quyền tiếp tục sử dụng.",
      ),
    ],
    reading: source(
      sources.canvas,
      "Running Lean, chapter 1: Channels and Unfair Advantage",
      t(
        "Separate the directory placement from the candidate advantage before updating the two boxes.",
        "Tách chỗ trên danh mục khỏi lợi thế tiềm năng trước khi sửa hai ô.",
      ),
    ),
    check: [
      t(
        "Which fact would best support the claim that a partner channel gives a durable advantage?",
        "Thông tin nào có sức thuyết phục nhất rằng kênh đối tác tạo lợi thế khó sao chép?",
      ),
      t(
        "The partnership consistently reaches paying customers, and rivals cannot obtain a comparable route on similar terms.",
        "Hợp tác đều đặn tiếp cận được khách trả tiền, và đối thủ không có đường tiếp cận tương đương với điều kiện tương tự.",
      ),
      t(
        "A rival pays the same fee to be in the same listing.",
        "Đối thủ trả cùng mức phí để có mặt trong cùng danh mục.",
      ),
      t(
        "The first listing generated three page views from an unknown audience.",
        "Lần đăng đầu tạo ba lượt xem, không rõ từ nhóm khách nào.",
      ),
    ],
    explanation: t(
      "An advantage needs value and some protection against imitation. The first fact addresses both. Access shared on the same terms can still be a useful channel.",
      "Lợi thế cần có ích và khó sao chép. Thông tin đầu tiên cho thấy cả hai. Quyền tiếp cận dùng chung vẫn có thể là kênh tốt.",
    ),
    minutes: 20,
  }),
  fintechLesson({
    key: "test-the-current-constraint-and-keep-an-evidence-log",
    title: t(
      "Test the assumption that blocks the next decision",
      "Kiểm giả định đang cản quyết định tiếp theo",
    ),
    concept: t(
      "Desirability asks whether the customer values the result enough to act. Feasibility asks whether the team can deliver the result within relevant constraints. Viability asks whether the business can sustain delivery and capture enough value. The current limiting constraint is the condition preventing the next meaningful step. After evidence arrives, the limiting condition may change.",
      "Mức độ khách cần hỏi kết quả có đủ giá trị để khách hành động không. Khả năng thực hiện hỏi nhóm có cung cấp được kết quả trong các điều kiện hiện có không. Khả năng duy trì kinh doanh hỏi doanh thu và nguồn lực có đủ để tiếp tục cung cấp dịch vụ không. Nút thắt hiện tại là điều kiện chưa đáp ứng khiến nhóm chưa thể tiến đến bước có ý nghĩa tiếp theo. Có bằng chứng mới thì nút thắt có thể đổi.",
    ),
    method: t(
      "Name the next reversible decision. List which claims must hold for that decision, including any permission or safety dependency. Identify the first missing condition that would make downstream evidence unusable. Log the claim, fixed test rule, source, date, result and next step. Keep the old entry: a failed experiment should remain visible even if the next design changes the rule.",
      "Nêu quyết định tiếp theo mà nhóm có thể đảo ngược. Liệt kê điều kiện phải đúng, kể cả quyền sử dụng hay yêu cầu an toàn. Tìm điều kiện còn thiếu đầu tiên mà nếu không đáp ứng thì kết quả thử ở bước sau không còn ý nghĩa. Ghi giả định, quy tắc thử đã chốt, nguồn, ngày, kết quả và việc tiếp theo. Giữ mục cũ: phép thử không đạt vẫn phải thấy được, dù lần sau dùng thiết kế và quy tắc khác.",
    ),
    worked: t(
      "Six of eight shop owners ask to repeat a trial using manually prepared synthetic reports. A proposed live pilot needs a permitted export by 17:00, but the current partner can only supply it the following morning. Testing ads will not establish that a same-day pilot is feasible. First obtain an approved source and verify that the file arrives before the cutoff with the required fields. If that fails, stop the live plan or test a narrower next-day promise. Keep manual-trial interest as evidence limited to that format.",
      "Sáu trong tám chủ quầy muốn thử lại báo cáo giả lập do nhóm làm thủ công. Muốn thử bằng dữ liệu thật cần có tệp được phép dùng trước 17 giờ, nhưng đối tác hiện chỉ gửi được sáng hôm sau. Thử quảng cáo không chứng minh được mô hình trả kết quả trong ngày có thể vận hành. Trước tiên tìm nguồn được duyệt, rồi kiểm tệp có về kịp và đủ trường cần dùng không. Nếu không đạt, dừng kế hoạch dùng dữ liệu thật hoặc thử lời hứa hẹp hơn là báo cáo ngày hôm sau. Giữ kết quả quan tâm của buổi thử nhưng chỉ kết luận trong phạm vi báo cáo thủ công.",
    ),
    variation: t(
      "Once timely exports are verified, the constraint might shift to the cost of manual review or to a buyer's refusal to commit. Re-run prioritization with the latest evidence rather than continuing to improve a condition that is no longer limiting.",
      "Khi đã kiểm được tệp về đúng hạn, nút thắt có thể chuyển sang chi phí rà soát thủ công hoặc việc bên mua chưa chịu cam kết. Xếp lại thứ tự ưu tiên theo bằng chứng mới thay vì tiếp tục hoàn thiện điều kiện không còn cản trở.",
    ),
    practice: [
      t(
        "For a seven-day pilot, signed access is in place. The team required a permitted file by 17:00 on all five scheduled weekdays and no ad hoc staff transfer. Four files arrived by the cutoff; the fifth arrived at 19:00 via a staff member. The weekend marketing team wants to report 100% receipt. Write the result under the original rule, the appropriate next decision, and the evidence you would retain.",
        "Trong đợt thử bảy ngày đã có thỏa thuận truy cập. Nhóm yêu cầu tệp được phép dùng phải đến trước hoặc đúng 17 giờ cả năm ngày làm việc đã lên lịch, không nhờ nhân viên chuyển thủ công ngoài quy trình. Bốn tệp đến đúng hạn; tệp thứ năm do nhân viên chuyển lúc 19 giờ. Nhóm tiếp thị muốn báo đã nhận đủ 100%. Ghi kết quả theo quy tắc ban đầu, quyết định tiếp theo và bằng chứng cần giữ.",
      ),
      t(
        "The schedule passes on four of five days; the fifth fails the time and no-manual-transfer conditions. Do not expand the same-day pilot. Verify the source schedule or set up a separate trial of a later promise. Keep the five dates, timestamps, transfer method, agreed rule and the decision. 'Five files eventually received' can be logged separately, not substituted for passing.",
        "Có bốn trong năm ngày đạt. Ngày thứ năm vi phạm cả hạn giờ và điều kiện không chuyển thủ công. Chưa mở rộng đợt thử trong ngày. Kiểm lại lịch của nguồn hoặc lập phép thử riêng cho cam kết giờ muộn hơn. Giữ năm ngày, giờ nhận, cách chuyển, quy tắc đã chốt và quyết định. Có thể ghi riêng ‘cuối cùng nhận đủ năm tệp’, không dùng thay kết quả đạt.",
      ),
    ],
    reading: source(
      sources.validation,
      "Running Lean, chapter 6: Declare Expected Outcomes; Time-Box Experiments",
      t(
        "Identify which entries in the evidence log make it possible to check the decision after the trial.",
        "Xác định mục nào trong sổ bằng chứng giúp kiểm lại quyết định sau đợt thử.",
      ),
    ),
    check: [
      t(
        "The team has credible evidence that buyers want a daily report. The only approved source produces a weekly file. What should it test or change first?",
        "Nhóm có bằng chứng khá rõ bên mua cần báo cáo hằng ngày. Nguồn duy nhất được duyệt chỉ có tệp hằng tuần. Cần thử hoặc đổi điều gì trước?",
      ),
      t(
        "Verify a permitted daily source, or revise and retest the promise for weekly reporting.",
        "Xác minh nguồn hằng ngày được phép dùng, hoặc đổi lời hứa rồi thử lại báo cáo hằng tuần.",
      ),
      t(
        "Increase advertising before checking whether the report can be delivered.",
        "Tăng quảng cáo trước khi kiểm có cung cấp được báo cáo không.",
      ),
      t(
        "Count buyer interest as proof that the data arrives daily.",
        "Dùng sự quan tâm của bên mua làm bằng chứng tệp về hằng ngày.",
      ),
    ],
    explanation: t(
      "Interest supports desirability. A timely approved source is still the feasibility constraint on the stated promise. Extra demand does not remove it.",
      "Sự quan tâm là bằng chứng khách có nhu cầu. Nguồn được duyệt và về đúng hạn vẫn là nút thắt khi thực hiện lời hứa. Có thêm người quan tâm không giải quyết được việc này.",
    ),
    minutes: 21,
  }),
];
