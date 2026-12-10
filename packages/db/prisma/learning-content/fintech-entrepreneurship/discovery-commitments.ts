import { fintechLesson, source, sources, t } from "./model";

export const discoveryCommitments = [
  fintechLesson({
    key: "distinguish-a-price-opinion-from-an-authorized-payment",
    title: t(
      "Distinguish willingness to pay from a payment event",
      "Phân biệt nói sẵn lòng trả với đã trả tiền",
    ),
    concept: t(
      "A price opinion is a stated preference. An accepted quote is stronger evidence for that offer, but it is not collecting cash. A refundable deposit can show commitment even when it is not final subscription revenue. A paid period and a renewal are later distinct events. Each supports a different claim.",
      "Ý kiến về giá là điều khách nói họ thích hoặc chấp nhận. Báo giá được đồng ý là bằng chứng mạnh hơn cho đề nghị đó, nhưng chưa thu tiền. Khoản đặt cọc có thể hoàn cho thấy khách đã cam kết phần nào, chưa phải doanh thu thuê bao cuối cùng. Đã trả cho một kỳ và gia hạn là hai sự kiện về sau; mỗi việc chứng minh khác nhau.",
    ),
    method: t(
      "Write the eligible buyer, exact offer, price, due date, and authority. When testing price, separate what was said from what the buyer did, and use a dated receipt or authorized purchase record. Track refunds and cancellations separately. Do not compare one-time fees with recurring purchases under the same label.",
      "Ghi người mua đủ điều kiện, gói cụ thể, giá, hạn và quyền quyết chi. Khi thử giá, tách điều khách nói khỏi việc họ làm, dùng biên nhận có ngày hoặc chứng từ mua do đúng người duyệt. Theo dõi hoàn và hủy riêng. Đừng gọi chung phí một lần với lượt mua định kỳ.",
    ),
    worked: t(
      "Of 18 owners who see a quote, 11 say the price is acceptable, five accept the actual setup offer, and three pay 120,000 VND each for setup. One refund of 120,000 is then confirmed. The evidence is five accepted offers, three initial payments, 240,000 VND net setup cash after refund, and no observed subscription renewal. None of these counts substitutes for another.",
      "Trong 18 chủ quầy xem báo giá, 11 nói giá chấp nhận được, năm đồng ý gói cài đặt thật và ba người trả mỗi người 120.000 đồng phí cài đặt. Sau đó đã xác minh hoàn một khoản 120.000. Có bằng chứng cho năm đề nghị đã đồng ý, ba lượt trả ban đầu, 240.000 đồng thực thu ròng từ cài đặt và chưa có lượt gia hạn thuê bao quan sát được. Các số không thay thế nhau.",
    ),
    variation: t(
      "If each participant posts a refundable deposit instead, record its conditions and date. To measure actual subscription demand, return later when a distinct approved paid period can be observed.",
      "Nếu mỗi người đặt cọc có thể hoàn, ghi điều kiện và ngày. Muốn đo nhu cầu thuê bao thực tế, theo dõi đến lúc có thể quan sát một kỳ trả riêng đã được người có quyền duyệt.",
    ),
    practice: [
      t(
        "Twenty businesses see a 200,000 VND setup offer. Eight accept it, six authorized buyers pay, and two receive full refunds. No recurring term has yet been offered. Report offers accepted, paid events before refunds and net cash, then state one claim the evidence cannot support.",
        "Hai mươi cơ sở xem đề nghị cài đặt giá 200.000 đồng. Tám cơ sở đồng ý; sáu người có quyền mua trả tiền; hai người được hoàn đủ. Chưa có đề nghị trả định kỳ. Báo số lượt đồng ý, lượt đã trả trước hoàn và tiền thực thu ròng, rồi nêu một nhận định chưa đủ bằng chứng.",
      ),
      t(
        "Eight offers accepted; six initial payments; net cash (6 − 2) × 200,000 = 800,000 VND. No evidence of recurring demand or renewals is available because the offer was setup only.",
        "Tám lượt đồng ý; sáu lượt trả ban đầu; tiền ròng (6 − 2) × 200.000 = 800.000 đồng. Chưa có bằng chứng về nhu cầu định kỳ hay gia hạn vì đề nghị chỉ bán cài đặt.",
      ),
    ],
    check: [
      t(
        "Six buyers pay for a setup service and none has been offered a monthly plan. What is verified?",
        "Sáu người mua trả phí cài đặt và chưa ai được chào gói tháng. Xác minh được gì?",
      ),
      t(
        "Setup purchases only, not demand for the monthly plan.",
        "Chỉ xác minh lượt mua cài đặt, chưa biết nhu cầu gói tháng.",
      ),
      t("Six verified renewals.", "Sáu lượt gia hạn đã xác minh."),
      t(
        "A stable recurring revenue base.",
        "Đã có nguồn doanh thu định kỳ ổn định.",
      ),
    ],
    explanation: t(
      "A priced setup event has different terms and timing from a recurring purchase. Record the event actually offered and completed.",
      "Mua cài đặt khác mua định kỳ về điều kiện và thời điểm. Ghi đúng lần mua đã được chào và thực hiện.",
    ),
    minutes: 22,
  }),
  fintechLesson({
    key: "choose-the-smallest-follow-up-test-that-can-change-the-decision",
    title: t(
      "Choose the next test by the decision it could change",
      "Chọn lần thử tiếp theo theo quyết định nó có thể làm đổi",
    ),
    concept: t(
      "A discovery experiment is a structured way to learn whether a claim survives observable evidence. Its value is not the number of activities completed, but whether its possible results could change a pending decision. An inconclusive result is different from a failed hypothesis: missing permission or missing observations can prevent the intended comparison.",
      "Phép thử khám phá là cách có cấu trúc để xem một nhận định có đứng vững trước quan sát không. Giá trị không nằm ở số việc đã làm, mà ở kết quả có thể làm đổi quyết định đang chờ hay không. Chưa đủ căn cứ khác với giả thuyết không đạt: thiếu quyền hoặc thiếu quan sát có thể làm phép so chưa thực hiện được.",
    ),
    method: t(
      "Write the decision and the assumption that matters most. Define what counts, on whom, by when and how it is verified. Specify the action when results pass, fail, or cannot be verified. Pick the least costly test that can separate those outcomes; do not turn failure to recruit or get permission into evidence of workflow performance.",
      "Ghi quyết định và giả định ảnh hưởng nhiều nhất. Xác định đếm điều gì, trên ai, đến mốc nào và kiểm bằng cách nào. Đặt việc phải làm khi đạt, không đạt hoặc chưa xác minh được. Chọn lần thử ít tốn nhất mà phân biệt được các kết quả đó; không biến việc không tuyển được hay chưa xin quyền thành bằng chứng về hiệu quả thao tác.",
    ),
    worked: t(
      "Before spending two weeks on an import connector, Sổ Quầy wants to know whether independent shops can match a statement without staff. Plan five synthetic tests: proceed to a limited authorized feasibility review if at least four complete correctly; redesign if three or fewer complete in a full verified set; if a session is missing, resolve or repeat that observation under the stated protocol before deciding. This does not claim retention or permission for live data.",
      "Trước khi dành hai tuần làm bộ nhập, Sổ Quầy cần biết quầy độc lập có tự ghép bảng kê được không. Lập năm lượt giả lập: nếu ít nhất bốn lượt tự làm đúng thì chuyển rà tính khả thi trong phạm vi được duyệt; nếu đủ kết quả mà chỉ ba lượt trở xuống làm đúng thì sửa cách làm; nếu thiếu một lượt, xác minh hoặc thử lại theo quy trình đã nêu rồi mới quyết. Chưa nói được gì về dùng lâu dài hay quyền dùng hồ sơ thật.",
    ),
    variation: t(
      "A team can adopt an explicit conservative rule that counts confirmed successes against the initial roster, in which case enough verified successes can pass even without all outcomes. Write which rule applies before inspecting the results.",
      "Nhóm có thể đặt quy tắc thận trọng: lấy số đã kiểm đạt chia danh sách gốc; nếu đã đủ lượt đạt thì vẫn qua dù còn kết quả chưa rõ. Phải ghi rõ dùng quy tắc nào trước khi xem số.",
    ),
    practice: [
      t(
        "A branch workflow works in a demo, but headquarters has never authorized access to actual statements. The team proposes interviewing 20 more clerks. Write a smaller follow-up test that can change the go/no-go decision. Name pass, fail and unresolved outcomes.",
        "Cách làm cho chi nhánh chạy được trong trình diễn, nhưng trụ sở chưa cho phép truy cập bảng kê thật. Nhóm định hỏi thêm 20 nhân viên quầy. Hãy viết lần thử nhỏ hơn có thể làm đổi quyết định tiếp hay dừng. Nêu kết quả đạt, không đạt và chưa rõ.",
      ),
      t(
        "Ask the named authority to review the one necessary dataset, purpose, access roles and time limit; use a synthetic trace meanwhile. A documented approval within the stated scope allows the team to propose a bounded live test. A refusal means redesign without that data. No reviewed decision means live use remains blocked; interview enthusiasm cannot substitute.",
        "Đề nghị người có quyền rà đúng bộ dữ liệu cần, mục đích, vai trò và thời hạn; trong lúc đó dùng hồ sơ giả. Duyệt có văn bản trong đúng phạm vi thì có thể đề xuất thử thật có giới hạn. Nếu từ chối, thiết kế lại không dùng dữ liệu đó. Chưa có quyết định thì chưa thử thật; lời khen khi phỏng vấn không thay được quyền.",
      ),
    ],
    reading: source(
      sources.validation,
      "Running Lean, chapter 6: Validate Your Idea Using 90-Day Cycles",
      t(
        "Compare an evidence-driven decision with activity completed on a schedule.",
        "Phân biệt quyết định dựa vào bằng chứng với việc chỉ làm xong theo lịch.",
      ),
    ),
    check: [
      t(
        "A new interview repeats known opinions but cannot address the only blocked decision. What should the team test first?",
        "Phỏng vấn thêm chỉ lặp ý kiến đã biết, không giải quyết được quyết định đang vướng. Nên kiểm điều gì trước?",
      ),
      t(
        "The missing evidence that could actually change that decision.",
        "Bằng chứng còn thiếu có thể thực sự làm đổi quyết định đó.",
      ),
      t(
        "The number of slides in the product pitch.",
        "Số slide trong bài giới thiệu.",
      ),
      t(
        "The same opinion again so it becomes a verified outcome.",
        "Hỏi lại cùng ý kiến để biến thành kết quả đã xác minh.",
      ),
    ],
    explanation: t(
      "Evidence has practical value when it resolves an uncertainty that matters to the next action.",
      "Bằng chứng có ích cho công việc khi giúp làm rõ điều chưa biết đang ảnh hưởng bước tiếp theo.",
    ),
    minutes: 23,
  }),
];
