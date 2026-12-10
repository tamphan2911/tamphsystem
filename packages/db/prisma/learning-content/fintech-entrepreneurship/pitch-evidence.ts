import { fintechLesson, fintechPractice, source, sources, t } from "./model";

export const pitchEvidence = [
  fintechLesson({
    key: "size-the-raise-to-a-decision-not-a-round-label",
    title: t(
      "Size the raise to a milestone and a cash reserve",
      "Tính số vốn cần gọi theo cột mốc và mức dự phòng",
    ),
    concept: t(
      "Use of funds links spending to evidence that makes a future decision possible. A milestone is an observable result with a date, not an activity such as hiring two people. The size of a raise depends on how much cash is already available, the path of receipts and payments, and the required reserve. The lowest projected balance can occur before the final month.",
      "Kế hoạch sử dụng vốn nối khoản chi với bằng chứng cần có để ra quyết định sau này. Cột mốc là kết quả có thể quan sát kèm thời hạn, không chỉ là việc tuyển hai người. Cần gọi bao nhiêu vốn phụ thuộc tiền đang có, lịch thu chi và mức dự phòng. Số dư thấp nhất có thể xuất hiện trước tháng cuối.",
    ),
    method: t(
      "For each proposed cost, write what evidence it buys, when it must be paid and what you could postpone. Starting from spendable cash, take receipts minus costs through each date without the raise. If funding arrives at day zero and there are no fees, the minimum is the greatest positive gap between the required reserve and any projected balance, including day zero. Test a downside and distinguish changes in the work plan from changes in the accounting. Do not count an uncommitted second tranche.",
      "Với mỗi khoản chi, ghi khoản đó giúp thu bằng chứng gì, khi nào phải trả và có thể hoãn phần nào. Bắt đầu từ tiền được dùng, cộng thu trừ chi tới từng mốc khi chưa có vốn mới. Nếu nhận vốn ngay đầu kỳ và không mất phí, số tối thiểu là khoản thiếu lớn nhất so với dự phòng tại bất kỳ mốc nào, kể cả đầu kỳ. Thử kịch bản bất lợi, phân biệt thay đổi việc sẽ làm với thay đổi cách ghi số. Không tính đợt giải ngân sau nếu chưa có cam kết.",
    ),
    worked: t(
      "A team starts with 40 million VND it can spend and must keep 15 million. Two monthly net outflows of 25 million and 30 million produce balances of 15 million and −15 million without funding. Another month brings net cash of 8 million, leaving −7 million. At least 30 million must arrive at day zero to hold the reserve, even though the last month alone suggests 22 million. The milestone is to reproduce a matching workflow across two approved sources, supported by a dated error report, rather than simply to finish building a connector.",
      "Nhóm bắt đầu với 40 triệu đồng được dùng, phải giữ ít nhất 15 triệu. Hai tháng đầu chi ròng 25 triệu rồi 30 triệu, nên nếu chưa gọi vốn số dư lần lượt là 15 triệu và −15 triệu. Tháng nữa thu ròng 8 triệu, còn −7 triệu. Cần ít nhất 30 triệu ngay đầu kỳ để giữ dự phòng, dù nhìn riêng tháng cuối chỉ thấy thiếu 22 triệu. Cột mốc là lặp lại được quy trình ghép trên hai nguồn đã duyệt và có báo cáo lỗi ghi ngày, không chỉ là xây xong bộ kết nối.",
    ),
    variation: t(
      "If the same 30 million arrives after month two, it does not address the earlier shortfall. Show the release date of a tranche alongside its conditions. Confirm weekly or daily obligations when the table is monthly.",
      "Nếu 30 triệu đó về sau tháng hai, không bù được khoản thiếu trước đó. Ghi ngày giải ngân từng đợt cùng điều kiện nhận tiền. Nếu bảng theo tháng, vẫn phải kiểm khoản đến hạn theo tuần hoặc ngày.",
    ),
    practice: [
      t(
        `Open [the four-month funding inputs](${fintechPractice}/raise-milestones.csv) in a spreadsheet. Begin with 75 million VND available, and maintain at least 20 million at each month end. Use VND throughout. Ignore fees and assume funds arrive before month 1. Compare three schedules: base receipts with all costs; downside receipts with all costs; downside receipts with all deferrable costs removed. Committed costs fund a live pilot with permitted records from two providers. Deferrable costs expand to a third provider and are not needed for the two-provider decision. For each schedule, list month-end balances before funding and compute the smallest raise. Then write a measurable milestone and explain what the smallest case no longer promises.`,
        `Mở [dữ liệu gọi vốn bốn tháng](${fintechPractice}/raise-milestones.csv) bằng bảng tính. Đầu kỳ có 75 triệu đồng được dùng, cuối mỗi tháng phải giữ ít nhất 20 triệu. Tính mọi số bằng đồng. Bỏ qua phí và giả sử vốn về trước tháng 1. So ba lịch: khoản thu cơ sở và đủ chi phí; khoản thu bất lợi và đủ chi phí; khoản thu bất lợi nhưng hoãn toàn bộ phần có thể hoãn. Khoản chi đã cam kết dùng cho thử nghiệm với hồ sơ được phép từ hai nhà cung cấp. Phần có thể hoãn mở rộng sang nguồn thứ ba, không cần để quyết định ở phạm vi hai nguồn. Với từng lịch, ghi số dư cuối tháng khi chưa gọi vốn rồi tính số vốn tối thiểu. Sau đó viết một cột mốc đo được và nói rõ phương án gọi ít nhất không còn cam kết điều gì.`,
      ),
      t(
        "In million VND, base with full costs is 29, −25, −73, −88, so the minimum raise is 108 million. Downside with full costs is 27, −32, −89, −114, so it needs 134 million. Downside with all deferrable work removed is 35, −12, −49, −74, so it needs 94 million. Example milestone: by end of month 4, complete a verified reconciliation on both agreed sources and report known errors and unresolved balances. The smaller raise does not cover trying the third source. Confirm cash dates within each month before relying on any of the three minima.",
        "Theo triệu đồng, cơ sở chi đủ còn 29, −25, −73, −88 nên cần gọi ít nhất 108 triệu. Bất lợi chi đủ còn 27, −32, −89, −114 nên cần 134 triệu. Bất lợi và hoãn toàn bộ phần có thể hoãn còn 35, −12, −49, −74 nên cần 94 triệu. Ví dụ cột mốc: cuối tháng 4, đối soát đã xác minh trên cả hai nguồn đã thống nhất, báo lỗi phát hiện và các khoản chưa khớp. Số vốn nhỏ hơn không bao gồm thử nguồn thứ ba. Trước khi dùng mức vốn tối thiểu, kiểm lại ngày thu chi trong từng tháng.",
      ),
    ],
    reading: source(
      sources.feasibility,
      "Running Lean, chapter 4: the Now–Next–Later rollout plan",
      t(
        "Identify which work belongs before the next evidence gate and what should wait.",
        "Xác định phần việc nào phải làm trước mốc kiểm chứng tiếp theo và phần nào nên để sau.",
      ),
    ),
    check: [
      t(
        "A no-funding schedule reaches a low of −42 million VND in August and ends at −20 million in September. A 10 million reserve is required at every month end. Ignoring fees, how much must arrive before August at minimum if all prior balances exceed the reserve?",
        "Lịch chưa có vốn mới xuống thấp nhất −42 triệu đồng cuối tháng 8, cuối tháng 9 còn −20 triệu. Dự phòng cuối mỗi tháng là 10 triệu. Bỏ qua phí, cần nhận ít nhất bao nhiêu trước tháng 8 nếu trước đó luôn đủ dự phòng?",
      ),
      t("52 million VND.", "52 triệu đồng."),
      t(
        "30 million VND based on the September balance.",
        "30 triệu đồng, tính theo số dư tháng 9.",
      ),
      t(
        "42 million VND to get to zero in August.",
        "42 triệu đồng để tháng 8 về 0.",
      ),
    ],
    explanation: t(
      "At the lowest month, 10 − (−42) = 52 million. Neither the recovery in September nor reaching zero meets the reserve at the low point.",
      "Ở tháng thấp nhất, 10 − (−42) = 52 triệu. Hồi lại vào tháng 9 hay chỉ về 0 vào tháng 8 đều không đáp ứng dự phòng tại điểm thấp nhất.",
    ),
    minutes: 26,
    workshop: true,
  }),
  fintechLesson({
    key: "turn-a-traction-claim-into-an-auditable-pitch",
    title: t(
      "Make pitch claims an investor can check",
      "Đưa vào bài gọi vốn những nhận định có thể kiểm tra",
    ),
    concept: t(
      "An investor pitch connects a customer problem, operating evidence, risks and a request for funding. Traction is observed customer behavior at a meaningful stage, such as repeat use or payment, not the total number of people reached. A forecast depends on assumptions about future behavior. A target is what the team aims to reach. Label these three classes separately so an audience can judge the current evidence.",
      "Bài gọi vốn nối vấn đề của khách, bằng chứng vận hành, rủi ro và đề nghị rót vốn. Sức hút thực tế là hành vi khách đã làm ở một bước có ý nghĩa, chẳng hạn dùng lại hay trả tiền, không phải tổng số người đã tiếp cận. Dự báo phụ thuộc giả định về hành vi tương lai. Mục tiêu là điều nhóm muốn đạt. Ghi riêng ba loại để người nghe đánh giá được bằng chứng hiện có.",
    ),
    method: t(
      "For a metrics slide, give the group, dates, exact event, numerator, denominator and source that a reviewer can verify. Identify anything missing or unresolved. For the ask, give the amount, spending plan, next evidence checkpoint and a stop or revision decision if a material assumption fails. Keep the source in an appropriate access-controlled review space; the pitch can use aggregates and should not reveal individual merchant records.",
      "Với slide chỉ số, ghi nhóm được đo, thời gian, sự kiện cụ thể, tử số, mẫu số và nguồn người rà có thể kiểm. Chỉ ra thông tin còn thiếu hoặc chưa rõ. Với đề nghị gọi vốn, ghi số tiền, kế hoạch chi, mốc kiểm bằng chứng và khi nào dừng hay sửa nếu giả định quan trọng không đạt. Để chứng từ ở nơi rà soát có quyền truy cập phù hợp; bài trình bày dùng số tổng hợp và không lộ hồ sơ từng chủ quầy.",
    ),
    worked: t(
      "Sổ Quầy reports '80% retention' because 8 of 10 invited shops returned after one week. The denominator is invitations, not paid accounts that have reached a renewal date. A checkable slide instead says '8 of 10 invited shops performed a second verified match within 7 days, in a staff-assisted pilot.' It separately shows that only two shops paid once, no account has reached a renewal date, and sources were timestamps and a receipt summary. The ask funds a defined two-provider trial; it does not claim a stable subscription base.",
      "Sổ Quầy ghi ‘giữ chân 80%’ vì 8 trong 10 quầy được mời quay lại trong một tuần. Mẫu số là số được mời, không phải tài khoản trả tiền đã đến kỳ gia hạn. Câu kiểm được là ‘8/10 quầy được mời hoàn tất lượt ghép thứ hai đã xác minh trong 7 ngày, ở đợt thử có nhân viên hỗ trợ’. Ghi riêng chỉ hai quầy trả một lần, chưa ai đến kỳ gia hạn, nguồn là nhật ký thời gian và bảng tổng hợp tiền thu. Khoản gọi vốn dùng cho thử nghiệm hai nguồn đã xác định, không khẳng định đã có khách thuê bao ổn định.",
    ),
    variation: t(
      "Suppose one trial paid for onboarding only. The receipt still matters, but charging for onboarding and charging recurring fees are separate revenue hypotheses. Keep each event with the condition and dates that make it auditable.",
      "Giả sử một quầy chỉ trả phí hướng dẫn ban đầu. Khoản thu vẫn có ý nghĩa, nhưng thu phí hướng dẫn và thu phí định kỳ là hai giả định doanh thu khác nhau. Ghi từng lần cùng điều kiện và ngày để kiểm được.",
    ),
    practice: [
      t(
        "A slide says '62.5% pay and our technology is proven.' The log shows 24 independent shops contacted, 16 opted into a demonstration, 10 completed a second assisted session, and four paid a one-time 100,000 VND setup fee. Live use has not been approved. Draft a three-line investor update: an observed trial behavior, cash evidence and one request tied to a testable milestone. Name the source for each observed claim and what your wording does not prove.",
        "Slide ghi ‘62,5% trả tiền và công nghệ đã được chứng minh’. Sổ thử ghi đã liên hệ 24 quầy độc lập, 16 đăng ký xem trình diễn, 10 hoàn tất buổi thứ hai có hỗ trợ và bốn quầy trả phí cài đặt một lần 100.000 đồng. Chưa được duyệt dùng hồ sơ thật. Viết cập nhật ba dòng cho nhà đầu tư: một hành vi đã quan sát, bằng chứng tiền thu và một đề nghị gắn với cột mốc có thể kiểm. Nêu nguồn cho mỗi nhận định đã quan sát và nói rõ chưa chứng minh điều gì.",
      ),
      t(
        "Example: '10/16 enrolled in the demonstration completed a second staff-assisted session; see the attendance log for this pilot.' '4/16 paid a one-time setup fee, totaling 400,000 VND; see the receipt summary. That is not a subscription renewal rate.' 'Fund a limited trial on one permitted live source; check two consecutive batches against approved records and report all errors before deciding whether to add a source.' Do not promise permission, automation accuracy or recurring revenue from the demo data.",
        "Ví dụ: ‘10/16 quầy đăng ký trình diễn đã hoàn tất buổi thứ hai có nhân viên hỗ trợ; xem danh sách tham gia đợt thử.’ ‘4/16 quầy trả phí cài đặt một lần, tổng 400.000 đồng; xem bảng tổng hợp tiền thu. Đây không phải tỷ lệ gia hạn.’ ‘Cấp vốn cho đợt thử giới hạn trên một nguồn thật được duyệt; so hai lô liên tiếp với hồ sơ đã duyệt và báo mọi lỗi trước khi quyết định thêm nguồn.’ Dữ liệu trình diễn chưa chứng minh đã có quyền dùng hồ sơ thật, tự động hóa chính xác hay có doanh thu định kỳ.",
      ),
    ],
    reading: source(
      sources.pitch,
      "Running Lean, chapter 5: The Investor Worldview and Delivering Your Business Model Pitch",
      t(
        "Compare what a pitch must show about the business model with what a customer demo must show about the task.",
        "So thông tin mô hình cần có trong bài gọi vốn với thao tác cần trình diễn cho khách.",
      ),
    ),
    check: [
      t(
        "The team has 12 paid setup receipts and no observed subscription renewal. Which pitch line matches the evidence?",
        "Nhóm có 12 biên nhận phí cài đặt và chưa quan sát lượt gia hạn thuê bao nào. Câu nào đúng bằng chứng?",
      ),
      t(
        "Twelve one-time setup payments were recorded; subscription renewal is still unobserved.",
        "Đã ghi nhận 12 khoản phí cài đặt một lần; chưa có dữ liệu gia hạn thuê bao.",
      ),
      t(
        "Twelve subscriptions renew every month.",
        "Có 12 thuê bao gia hạn mỗi tháng.",
      ),
      t(
        "The twelve receipts prove the annual retention rate will be 100%.",
        "Mười hai biên nhận chứng minh tỷ lệ giữ chân năm sẽ là 100%.",
      ),
    ],
    explanation: t(
      "Receipts prove the recorded event: payment for setup. Renewal is a later and different event and needs its own evidence.",
      "Biên nhận chứng minh đúng lần trả tiền cài đặt được ghi. Gia hạn là việc khác, xảy ra sau và cần bằng chứng riêng.",
    ),
    minutes: 23,
  }),
];
