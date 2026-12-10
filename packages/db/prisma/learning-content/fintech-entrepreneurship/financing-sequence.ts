import { fintechLesson, source, sources, t } from "./model";

export const financingSequence = [
  fintechLesson({
    key: "separate-signed-terms-from-spendable-cash",
    title: t(
      "From an offer to money the team can spend",
      "Từ đề nghị cấp vốn đến tiền doanh nghiệp có thể dùng",
    ),
    concept: t(
      "An indicated amount is not yet committed. A signed agreement may still make release conditional on documents or an accepted milestone. Even a payment sent by the funder is not necessarily usable by the company: it may not have cleared, or its use may be restricted. Track the stage and the permitted use separately. A tranche is one installment of a larger financing, not proof that later installments are available.",
      "Số tiền nêu trong đề nghị chưa chắc đã được cam kết. Văn bản đã ký vẫn có thể yêu cầu bổ sung hồ sơ hoặc nghiệm thu cột mốc trước khi giải ngân. Ngay cả khi bên cấp vốn đã chuyển tiền, doanh nghiệp chưa chắc dùng được: giao dịch có thể chưa hoàn tất hoặc khoản tiền chỉ được dùng đúng mục đích. Theo dõi riêng tình trạng khoản tiền và mục đích được phép chi. Một đợt giải ngân chỉ là một phần của khoản cấp vốn, không chứng minh những đợt sau đã sẵn sàng.",
    ),
    method: t(
      "For each installment, record the amount, earliest receipt date, release condition, who confirms it and permitted expenses. Use a confirmed-only schedule for decisions that cannot be deferred and keep unconfirmed receipts visible in a separate scenario. Reconcile to the bank before authorizing a payment against the receipt. Keep restricted cash separate from the general reserve.",
      "Với từng đợt, ghi số tiền, ngày có thể nhận sớm nhất, điều kiện giải ngân, người xác nhận và khoản chi được phép. Khi quyết định một khoản không thể hoãn, dùng lịch chỉ tính dòng tiền đã xác nhận; để khoản chưa chắc chắn ở một kịch bản riêng. Trước khi duyệt chi dựa vào khoản thu, đối chiếu với giao dịch ngân hàng. Không gộp tiền bị giới hạn mục đích với dự phòng chung.",
    ),
    worked: t(
      "A program has paid 35 million VND into Sổ Quầy's account, but 20 million is restricted to a permitted equipment purchase. Another 25 million appears in the signed schedule; it is payable only after the reviewer accepts the pilot report, and acceptance has not occurred. At this point only 15 million from the program can go toward general expenses. Do not include the 25 million in the confirmed schedule or move the restricted 20 million into the general reserve.",
      "Một chương trình đã chuyển 35 triệu đồng vào tài khoản Sổ Quầy, nhưng 20 triệu chỉ được dùng để mua thiết bị đã duyệt. Lịch đã ký còn ghi 25 triệu nữa, chỉ giải ngân sau khi người phụ trách nghiệm thu báo cáo thử nghiệm; hiện chưa nghiệm thu. Như vậy, chỉ 15 triệu từ chương trình có thể dùng cho chi phí chung. Không tính 25 triệu vào lịch đã xác nhận và không đưa 20 triệu dành mua thiết bị vào dự phòng chung.",
    ),
    variation: t(
      "The reviewer accepts the report on Tuesday, but settlement is expected Friday. Acceptance changes the funding status; it does not put cash in the account on Tuesday. Move the receipt into an updated forecast on its expected date, then confirm actual availability before drawing against it.",
      "Báo cáo được nghiệm thu thứ Ba nhưng dự kiến thứ Sáu tiền mới về. Nghiệm thu làm thay đổi tình trạng khoản vốn, không làm tiền có trong tài khoản từ thứ Ba. Cập nhật dự báo theo ngày dự kiến nhận, rồi kiểm tiền thực sự dùng được trước khi duyệt chi.",
    ),
    practice: [
      t(
        "The team has 18 million VND in unrestricted cash and must pay 13 million for payroll Thursday while keeping 10 million in reserve. It has also received 9 million restricted to security equipment. An unrestricted 12 million tranche is expected the following Monday after acceptance. Assume there are no other flows. Calculate the Thursday gap, then write one sentence for the cash forecast and one action before payroll.",
        "Nhóm có 18 triệu đồng được dùng cho mọi khoản chi, phải trả lương 13 triệu vào thứ Năm và giữ 10 triệu dự phòng. Nhóm đã nhận thêm 9 triệu chỉ được mua thiết bị bảo mật. Một đợt 12 triệu không hạn chế mục đích dự kiến về thứ Hai tuần sau nếu đã nghiệm thu. Giả sử không có thu chi khác. Tính số thiếu vào thứ Năm, viết một câu để ghi vào dự báo và nêu một việc cần làm trước ngày trả lương.",
      ),
      t(
        "Thursday's general balance is 18 − 13 = 5 million VND, so the gap is 5 million. Keep the restricted 9 million out of the payroll balance and put the 12 million in a separate scenario on its expected date. Arrange at least 5 million of permitted, confirmed cash in time or find another lawful funding solution before making a commitment that relies on the reserve.",
        "Tiền dùng chung sau khi trả lương thứ Năm còn 18 − 13 = 5 triệu đồng, thiếu 5 triệu so với dự phòng. Không cộng 9 triệu dành mua thiết bị vào tiền trả lương; ghi 12 triệu vào kịch bản riêng tại ngày dự kiến nhận. Thu xếp ít nhất 5 triệu đã xác nhận, được phép dùng và về đúng hạn, hoặc tìm phương án huy động phù hợp khác trước khi cam kết dựa trên mức dự phòng đó.",
      ),
    ],
    check: [
      t(
        "A milestone is accepted, but the money clears two days after a supplier invoice is due. Can the team count that money as available on the invoice date?",
        "Cột mốc đã được nghiệm thu nhưng tiền về sau ngày đến hạn hóa đơn nhà cung cấp hai ngày. Có thể tính tiền đó vào số dư dùng được tại ngày đến hạn không?",
      ),
      t(
        "No; acceptance and usable cash occur at different dates.",
        "Không; ngày nghiệm thu khác ngày tiền dùng được.",
      ),
      t(
        "Yes; signing or acceptance is the same event as settlement.",
        "Có; ký hoặc nghiệm thu cũng chính là lúc tiền về.",
      ),
      t(
        "Yes, as long as the two dates are in the same month.",
        "Có, miễn hai mốc nằm trong cùng một tháng.",
      ),
    ],
    explanation: t(
      "The earlier payment needs funds at its actual due date, regardless of a later receipt in the same reporting period.",
      "Khoản chi sớm hơn cần có tiền đúng ngày đến hạn, dù sau đó tiền về trong cùng kỳ báo cáo.",
    ),
    minutes: 20,
  }),
  fintechLesson({
    key: "reconcile-net-proceeds-and-the-debt-service-schedule",
    title: t(
      "Compare net proceeds and future repayments",
      "So tiền thực nhận và lịch trả nợ",
    ),
    concept: t(
      "Gross principal is the contracted loan amount; net proceeds are the cash the borrower actually receives after deductions made at disbursement. Debt service is the scheduled cash paid back, including principal and interest. A fee withheld upfront reduces the receipt but does not automatically reduce the principal owed. Paying principal uses cash; it is not the same as recording interest expense.",
      "Tiền gốc theo hợp đồng là số tiền vay ghi trong thỏa thuận. Tiền thực nhận là số vào tài khoản sau các khoản khấu trừ khi giải ngân. Dòng tiền trả nợ gồm cả gốc lẫn lãi theo lịch. Phí bị trừ trước làm giảm tiền nhận nhưng không tự làm giảm số gốc phải trả. Trả gốc làm giảm tiền mặt, không đồng nghĩa với ghi chi phí lãi vay.",
    ),
    method: t(
      "Put the gross loan, withheld fee and resulting bank receipt on one line so the fee is deducted once. Put each required payment on its own date. Compare the minimum spendable balance after financing with the reserve, and list scheduled payments after the forecast horizon. Do not compare total cash cost across offers of different sizes and terms as though it were an annualized rate.",
      "Đặt số tiền vay, phí khấu trừ và tiền vào tài khoản trên cùng một dòng để không trừ phí hai lần. Đặt mỗi khoản phải trả vào đúng ngày. So số dư thấp nhất sau khi có vốn với mức dự phòng, rồi liệt kê các khoản trả nằm sau kỳ dự báo. Không dùng tổng chi bằng tiền để so như lãi suất năm khi các đề nghị khác số tiền và kỳ hạn.",
    ),
    worked: t(
      "A 60 million VND loan with a 3 million fee withheld adds 57 million at closing. The fictional schedule requires three payments of 22 million, so it returns 66 million in total. The difference between total payments and net cash received is 9 million over the loan's life. If 21 million would otherwise be available before the first payment, the 22 million due puts the balance at −1 million.",
      "Khoản vay 60 triệu đồng bị khấu trừ 3 triệu phí nên khi giải ngân chỉ nhận 57 triệu. Lịch giả định yêu cầu trả ba kỳ, mỗi kỳ 22 triệu, tổng 66 triệu. Tổng tiền trả cao hơn tiền đã nhận 9 triệu trong suốt kỳ vay. Nếu ngay trước kỳ trả đầu chỉ còn 21 triệu thì trả 22 triệu sẽ làm số dư xuống −1 triệu.",
    ),
    variation: t(
      "If the 3 million fee is paid separately a week after closing instead, receipt day shows the full 60 million and the fee appears once on its due date. Total cash cost is unchanged here, but the week in which the team sees the outflow changes.",
      "Nếu phí 3 triệu được trả riêng một tuần sau giải ngân, ngày nhận ghi đủ 60 triệu và phí xuất hiện một lần vào ngày trả phí. Tổng chi phí bằng tiền trong bài không đổi, nhưng tuần phát sinh dòng tiền ra thay đổi.",
    ),
    practice: [
      t(
        "A loan states 84 million VND, a 4 million fee withheld and four payments of 23 million. Two payments fall after the eight-week pilot. Record the actual receipt, payments within the pilot, payments after the pilot and the undiscounted cash cost over the full loan. What obligation would a pilot-only chart miss?",
        "Khoản vay ghi 84 triệu đồng, trừ trước 4 triệu phí và trả bốn kỳ, mỗi kỳ 23 triệu. Hai kỳ nằm sau đợt thử tám tuần. Ghi tiền thực nhận, tổng tiền trả trong đợt thử, tổng tiền trả sau đợt thử và chi phí bằng tiền của cả khoản vay (không chiết khấu). Biểu đồ chỉ vẽ đợt thử sẽ bỏ sót nghĩa vụ nào?",
      ),
      t(
        "Net receipt is 80 million VND; 46 million is paid within the pilot and 46 million afterward. Full payments sum to 92 million, so cash cost is 92 − 80 = 12 million. A pilot-only chart misses the 46 million still due after week eight.",
        "Thực nhận 80 triệu đồng; trả 46 triệu trong đợt thử và 46 triệu sau đó. Tổng phải trả 92 triệu, nên chi phí bằng tiền là 92 − 80 = 12 triệu. Biểu đồ chỉ vẽ đợt thử bỏ sót 46 triệu vẫn đến hạn sau tuần tám.",
      ),
    ],
    reading: source(
      sources.finance,
      "OpenStax Entrepreneurship, section 9.1: Types of Financing — Debt Financing",
      t(
        "Find the repayment terms that belong on a dated cash schedule. Use the exercise's fictional fee rules for the numbers.",
        "Tìm các điều kiện trả nợ cần đưa vào lịch thu chi. Khi tính số, dùng quy định về phí giả định của bài.",
      ),
    ),
    check: [
      t(
        "An 80 million VND loan pays 76 million into the bank after a 4 million fee. What is the closing-day cash inflow if nothing else moves?",
        "Khoản vay 80 triệu đồng chuyển 76 triệu vào tài khoản sau khi trừ phí 4 triệu. Nếu không có giao dịch khác, dòng tiền vào ngày giải ngân là bao nhiêu?",
      ),
      t("76 million VND.", "76 triệu đồng."),
      t(
        "72 million VND after deducting the same fee again.",
        "72 triệu đồng vì trừ phí đó thêm lần nữa.",
      ),
      t(
        "80 million VND because the contract says so.",
        "80 triệu đồng vì hợp đồng ghi như vậy.",
      ),
    ],
    explanation: t(
      "The withheld fee is already reflected in the actual bank receipt; subtracting it again understates cash.",
      "Phí khấu trừ đã nằm trong chênh lệch giữa số vay và tiền vào tài khoản; trừ thêm lần nữa làm số tiền bị ghi thấp.",
    ),
    minutes: 22,
  }),
  fintechLesson({
    key: "read-ownership-over-two-financing-rounds",
    title: t(
      "Track dilution through two rounds",
      "Theo dõi tỷ lệ sở hữu qua hai vòng gọi vốn",
    ),
    concept: t(
      "In a primary issuance, the company receives cash and adds shares to the denominator. If existing owners do not participate, each keeps its share count but owns a smaller percentage. Successive rounds multiply the retained percentages rather than subtracting the new stakes. Maintaining a stake requires buying the relevant fraction of new shares when allowed; it does not happen merely because an owner took part in the first round.",
      "Khi phát hành cổ phần mới, doanh nghiệp nhận tiền và tổng số cổ phần tăng. Người đang sở hữu mà không mua thêm vẫn giữ nguyên số cổ phần, nhưng tỷ lệ sở hữu giảm. Qua nhiều vòng, nhân các phần tỷ lệ còn giữ lại, không lấy tỷ lệ ban đầu trừ từng tỷ lệ bán ra. Muốn giữ nguyên tỷ lệ, cổ đông phải mua đúng phần trong lượng cổ phần mới nếu được phép; đã tham gia vòng đầu không đồng nghĩa sẽ tự giữ được tỷ lệ.",
    ),
    method: t(
      "Start with actual share counts. For each round, add total new shares, allocate them to buyers, then recompute all percentages from that round's total. For an existing owner with fraction p, buying p times the fixed number of newly issued shares preserves its fraction, assuming the same share class and no other changes. Check that the totals sum to 100% before rounding.",
      "Bắt đầu từ số cổ phần thực có. Ở mỗi vòng, cộng tổng cổ phần mới, phân cho người mua rồi tính lại mọi tỷ lệ theo tổng của vòng đó. Cổ đông đang giữ tỷ lệ p mua p nhân với số cổ phần phát hành mới đã ấn định thì giữ được tỷ lệ nếu cùng loại cổ phần và không có thay đổi khác. Kiểm tổng tỷ lệ bằng 100% trước khi làm tròn.",
    ),
    worked: t(
      "Founders start with 800,000 shares. Seed investors buy 200,000 new shares and own 20% of 1 million. A later round issues 250,000 new shares. Without participating, founders now own 800,000/1,250,000 = 64%, seed investors own 16%, and the new buyer owns 20%. Subtracting two stakes of 20 percentage points from 100% would give the wrong founder stake of 60%.",
      "Nhóm sáng lập có 800.000 cổ phần. Nhà đầu tư hạt giống mua 200.000 cổ phần mới, nắm 20% trên tổng một triệu. Vòng sau phát hành thêm 250.000 cổ phần. Không mua thêm thì nhóm sáng lập còn 800.000/1.250.000 = 64%, nhà đầu tư hạt giống còn 16%, người mua mới nắm 20%. Lấy 100% trừ hai lần 20 điểm phần trăm sẽ ra 60%, không đúng.",
    ),
    variation: t(
      "With a fixed issue of 250,000 shares, the seed investors would buy 50,000 to stay at 20%; new investors would buy the other 200,000. If their purchase expands the total offering rather than replacing other purchases, recalculate the denominator before promising a percentage.",
      "Nếu vẫn phát hành đúng 250.000 cổ phần, nhà đầu tư hạt giống mua 50.000 để giữ 20%; người mua mới lấy 200.000 còn lại. Nếu phần mua thêm làm tăng tổng phát hành thay vì thay cho phần mua của người khác, tính lại mẫu số trước khi cam kết tỷ lệ.",
    ),
    practice: [
      t(
        "Two founders hold 540,000 and 360,000 shares. A first investor buys 100,000 new shares. A second round issues a fixed 250,000 shares, with the first investor allowed to buy enough to retain its stake. With no option pool or other instruments, calculate how many shares the first investor must buy, the shares left for the newcomer, and all four post-round percentages.",
        "Hai nhà sáng lập lần lượt có 540.000 và 360.000 cổ phần. Nhà đầu tư đầu tiên mua 100.000 cổ phần mới. Vòng hai phát hành đúng 250.000 cổ phần; người đầu được mua đủ để giữ tỷ lệ. Không có quỹ quyền chọn hay công cụ khác. Tính số người đầu phải mua, số còn lại cho người mới và bốn tỷ lệ sau vòng hai.",
      ),
      t(
        "The first investor has 10% after round one and buys 25,000 of the new shares; the newcomer buys 225,000. At a total of 1,250,000, the founders have 43.2% and 28.8%, the first investor 10%, and the newcomer 18%. The company issues 250,000 in round two, not 250,000 plus the first investor's purchase.",
        "Sau vòng một, nhà đầu tư đầu có 10% nên mua 25.000 cổ phần mới; người mới mua 225.000. Trên tổng 1.250.000, hai nhà sáng lập giữ 43,2% và 28,8%, nhà đầu tư đầu giữ 10%, người mới giữ 18%. Vòng hai chỉ phát hành 250.000, không cộng thêm lần nữa phần người đầu mua.",
      ),
    ],
    check: [
      t(
        "An early investor owns 30% before a new primary issue and buys none of the new shares. The new buyer owns 25% afterward. What is the early investor's new stake under these assumptions?",
        "Nhà đầu tư sớm nắm 30% trước đợt phát hành mới và không mua thêm. Người mới nắm 25% sau đợt phát hành. Theo giả định này, người đầu còn bao nhiêu phần trăm?",
      ),
      t(
        "22.5%, because previous owners now split 75%.",
        "22,5%, vì các cổ đông cũ chỉ còn chia nhau 75%.",
      ),
      t(
        "5%, because 25 points should be subtracted directly.",
        "5%, vì trừ thẳng 25 điểm phần trăm.",
      ),
      t(
        "30%, because its number of shares stays the same.",
        "30%, vì số cổ phần của người đầu không đổi.",
      ),
    ],
    explanation: t(
      "Its share count is unchanged but represents 30% of the old block, which is 75% of the new total. Multiply 0.30 by 0.75.",
      "Số cổ phần không đổi nhưng chỉ bằng 30% phần của nhóm cũ, mà nhóm cũ nay chiếm 75% tổng mới. Nhân 0,30 với 0,75.",
    ),
    minutes: 23,
    workshop: true,
  }),
];
