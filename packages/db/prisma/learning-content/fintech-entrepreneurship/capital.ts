import { fintechLesson, source, sources, t } from "./model";

export const capital = [
  fintechLesson({
    key: "match-the-source-of-capital-to-the-next-milestone",
    title: t(
      "Match financing to the next testable milestone",
      "Chọn nguồn vốn theo cột mốc cần kiểm chứng",
    ),
    concept: t(
      "Bootstrapping uses founders' available resources and early customer cash. Debt creates scheduled repayment obligations, usually including interest, without necessarily issuing shares. Equity exchanges ownership for capital and may give investors decision rights; it does not ordinarily require the fixed principal repayments of a loan. Seed describes a stage or purpose, not a contract: an angel, venture fund or accelerator can offer different terms at the same stage.",
      "Tự xoay vốn là dùng nguồn lực sẵn có của nhóm sáng lập và tiền thực thu từ khách đầu tiên. Vay nợ tạo nghĩa vụ trả theo lịch, thường có cả lãi, nhưng không nhất thiết phát hành cổ phần. Gọi vốn cổ phần đổi một phần sở hữu lấy tiền và có thể trao quyền tham gia quyết định cho nhà đầu tư; thường không phải trả gốc theo lịch như khoản vay. ‘Vốn hạt giống’ nói về giai đoạn hoặc mục đích, không cho biết điều khoản: nhà đầu tư thiên thần, quỹ đầu tư mạo hiểm và chương trình tăng tốc có thể đưa ra những đề nghị rất khác nhau.",
    ),
    method: t(
      "Define the next decision and the evidence needed to make it. Schedule spending and expected cash receipts. Test cash after each required payment under a downside scenario before comparing interest, dilution, control or mentoring. Check whether upfront customer payments must be refunded or used for delivery. Identify a decision to delay if none of the offers finances the milestone safely.",
      "Nêu quyết định sắp tới và bằng chứng cần có để ra quyết định. Lập lịch chi và ngày dự kiến nhận tiền. Trước khi so lãi, pha loãng, quyền quyết định hay hỗ trợ cố vấn, hãy kiểm số dư sau mỗi khoản bắt buộc phải trả trong kịch bản bất lợi. Nếu khách trả trước, kiểm khi nào phải hoàn tiền hoặc dành số tiền ấy để giao dịch vụ. Nếu không đề nghị nào đủ an toàn để đạt mốc, xác định việc có thể hoãn.",
    ),
    worked: t(
      "Sổ Quầy has 90 million VND it can spend and needs 170 million to finish a pilot, with no operating receipts before then. The reserve is 20 million. Offer D sends 120 million now but requires a 30 million principal-and-interest payment before the pilot ends: closing cash is 10 million. Offer E sends 110 million now for 15% ownership with no payment due during the pilot: closing cash is 30 million. D sends more upfront but fails the cash test. E clears the closing reserve, but the actual schedule and voting rights still matter.",
      "Sổ Quầy có 90 triệu đồng được phép sử dụng, cần chi 170 triệu để hoàn tất đợt thử và không có khoản thu hoạt động trước mốc đó. Mức dự phòng là 20 triệu. Đề nghị D giải ngân ngay 120 triệu nhưng phải trả 30 triệu cả gốc lẫn lãi trước khi hết đợt thử: cuối kỳ còn 10 triệu. Đề nghị E rót ngay 110 triệu để lấy 15% cổ phần, không phải chi trả trong đợt thử: cuối kỳ còn 30 triệu. D chuyển nhiều tiền hơn nhưng không đạt yêu cầu tiền mặt. E đủ dự phòng cuối đợt; vẫn phải kiểm lịch thu chi thực tế và quyền biểu quyết.",
    ),
    variation: t(
      "An accelerator promises introductions and a grant reimbursed after the team submits evidence. Its support may be useful, but the reimbursement does not fund bills due before it arrives. Check the disbursement condition separately from the award amount, and ask which introductions the program actually commits to make.",
      "Một chương trình tăng tốc hứa giới thiệu đối tác và chỉ hoàn khoản tài trợ sau khi nộp chứng từ. Hỗ trợ đó có thể hữu ích, nhưng tiền hoàn không dùng được cho khoản chi đến hạn trước khi nhận. Kiểm điều kiện giải ngân riêng với số tiền được cấp, và hỏi chương trình cam kết giới thiệu những đối tác nào.",
    ),
    practice: [
      t(
        "A new pilot opens with 65 million VND, needs to spend 115 million before its outcome is known and has no other receipts. The minimum closing reserve is 15 million. D adds 80 million now with 19 million of scheduled repayment before the end. E adds 70 million now for 12% ownership with no scheduled payment in the period. Calculate both closing balances. If the team can defer a 5 million VND task without affecting the evidence, does D then meet the closing reserve? Name one other term to check for each offer.",
        "Một đợt thử có 65 triệu đồng đầu kỳ. Trước khi biết kết quả phải chi 115 triệu và không có khoản thu khác. Dự phòng cuối kỳ tối thiểu 15 triệu. D giải ngân ngay 80 triệu và đến hạn trả 19 triệu trước khi đợt thử kết thúc. E rót ngay 70 triệu để nhận 12% cổ phần, không có khoản trả theo lịch trong kỳ. Tính số dư cuối với từng đề nghị. Nếu hoãn được một việc tốn 5 triệu mà không ảnh hưởng bằng chứng, D có đạt mức dự phòng cuối kỳ không? Nêu thêm mỗi đề nghị một điều khoản cần kiểm.",
      ),
      t(
        "D closes at 65 + 80 − 115 − 19 = 11 million VND; E closes at 65 + 70 − 115 = 20 million. Deferring the 5 million task puts D at 16 million, assuming no additional cost or lost evidence. Put D's repayment and fee dates on a calendar. Review E's voting or approval rights. An ending balance alone does not tell whether payments earlier in the pilot were affordable.",
        "D còn 65 + 80 − 115 − 19 = 11 triệu đồng; E còn 65 + 70 − 115 = 20 triệu. Hoãn việc 5 triệu thì D còn 16 triệu cuối kỳ, nếu không phát sinh chi phí hay mất bằng chứng cần thu. Đưa ngày trả nợ và trả phí của D vào lịch. Xem quyền biểu quyết hoặc phê duyệt của E. Chỉ nhìn số dư cuối kỳ chưa biết các khoản đến hạn trước đó có đủ tiền trả không.",
      ),
    ],
    reading: source(
      sources.finance,
      "OpenStax Entrepreneurship, §9.1: financing across stages; debt and equity",
      t(
        "Make a two-column comparison of repayment obligations and ownership changes for D and E.",
        "Lập hai cột để so nghĩa vụ trả tiền và thay đổi sở hữu của D và E.",
      ),
    ),
    check: [
      t(
        "An equity offer wires money only after a pilot. A loan pays before the pilot and requires repayment two months later. What must the team record before choosing?",
        "Đề nghị đầu tư cổ phần chỉ chuyển tiền khi đợt thử đã xong. Khoản vay giải ngân trước đợt thử, hai tháng sau phải trả. Trước khi chọn, nhóm cần ghi rõ điểm khác nào?",
      ),
      t(
        "Equity does not pay bills before funds arrive; the loan supplies cash earlier but adds a dated repayment.",
        "Vốn cổ phần chưa dùng trả hóa đơn trước ngày tiền về; khoản vay có tiền sớm nhưng phát sinh hạn trả.",
      ),
      t(
        "The promised equity can be spent before it arrives because it has no installments.",
        "Có thể chi tiền vốn cổ phần trước khi tiền về vì không phải trả góp.",
      ),
      t(
        "Because the loan does not issue shares, repayment need not appear in the cash forecast.",
        "Khoản vay không phát hành cổ phần nên không cần đưa phần trả nợ vào dự báo.",
      ),
    ],
    explanation: t(
      "Test the date money is disbursed against the actual payment dates. Include required repayments as cash outflows and assess ownership and control separately.",
      "So ngày tiền về với các ngày cần chi thật. Đưa khoản trả nợ vào dòng tiền ra, rồi đánh giá quyền sở hữu và quyền quyết định riêng.",
    ),
    minutes: 21,
  }),
];
