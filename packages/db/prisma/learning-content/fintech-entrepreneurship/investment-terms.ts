import { fintechLesson, source, sources, t } from "./model";

const documents = "https://nvca.org/model-legal-documents/";

export const investmentTerms = [
  fintechLesson({
    key: "track-an-option-pool-on-the-fully-diluted-cap-table",
    title: t(
      "Check who bears dilution from an option pool",
      "Kiểm ai bị pha loãng khi lập quỹ quyền chọn cổ phần",
    ),
    concept: t(
      "A cap table records the ownership instruments counted in a financing. A fully diluted view counts shares that could be issued under instruments included in the agreed definition, such as reserved option shares in this example. Reserving a pool does not mean staff already own those shares. If the pool is included in the share count used to set the price before new investors buy, the pool primarily dilutes the holders who were there before the round under the simplified terms here.",
      "Bảng cơ cấu sở hữu ghi các công cụ được tính khi gọi vốn. Cách tính pha loãng toàn phần tính cả cổ phần có thể phát hành từ các công cụ mà các bên thống nhất, chẳng hạn số cổ phần dành cho quyền chọn trong bài. Dành quỹ không có nghĩa nhân viên đã sở hữu số đó. Nếu số dành cho quỹ được tính vào mẫu số để định giá một cổ phần trước khi nhà đầu tư mua, theo điều khoản đơn giản trong bài, phần pha loãng do quỹ chủ yếu rơi vào nhóm có vốn trước vòng gọi vốn.",
    ),
    method: t(
      "Start with existing shares, add the reserved pool if the offer places it in the pre-money share count, and divide pre-money valuation by that count. Divide the new cash by that price to find investor shares. Divide each group by the post-money total. Compare with an otherwise identical offer that has no pool. Ignore convertible instruments and use exact arithmetic until the final displayed percentages.",
      "Bắt đầu từ số cổ phần hiện có; cộng số dành cho quỹ nếu đề nghị tính quỹ vào số cổ phần trước đầu tư. Lấy định giá trước đầu tư chia tổng đó để ra giá một cổ phần. Lấy tiền mới chia giá để tìm số cổ phần nhà đầu tư mua. Lấy cổ phần từng nhóm chia tổng sau vòng gọi vốn. So với đề nghị giống hệt nhưng không có quỹ. Bỏ qua công cụ chuyển đổi và chỉ làm tròn khi ghi tỷ lệ cuối.",
    ),
    worked: t(
      "Founders own 800,000 shares. An investor contributes 2 billion VND at an 8 billion VND pre-money valuation. Without a pool the price is 10,000 VND, the investor receives 200,000 shares and founders hold 80% afterward. If an additional 100,000 option shares are reserved in the pre-money denominator, the price becomes 8 billion ÷ 900,000, and the investor receives 225,000 shares. The post-money total counted is 1,125,000: founders hold about 71.11%, the pool accounts for about 8.89% and the investor still holds 20%.",
      "Nhóm sáng lập có 800.000 cổ phần. Nhà đầu tư rót 2 tỷ đồng khi định giá trước đầu tư là 8 tỷ. Không có quỹ thì giá là 10.000 đồng, nhà đầu tư mua 200.000 cổ phần và nhóm sáng lập còn 80%. Nếu dành thêm 100.000 cổ phần cho quyền chọn và tính vào mẫu số trước đầu tư, giá là 8 tỷ ÷ 900.000, nhà đầu tư mua 225.000 cổ phần. Tổng pha loãng sau đầu tư là 1.125.000: nhóm sáng lập còn khoảng 71,11%, quỹ chiếm khoảng 8,89% và nhà đầu tư vẫn có 20%.",
    ),
    variation: t(
      "If the offer creates the same pool after pricing and issuing the new investor shares, everyone already included in the post-round total shares the later dilution. Confirm whether a quoted pool percentage uses the pre-money or post-money count: the two percentages do not use the same denominator.",
      "Nếu lập quỹ với cùng số cổ phần sau khi đã chốt giá và phát hành cho nhà đầu tư, các bên đã có trong bảng sau vòng gọi vốn sẽ cùng chịu phần pha loãng về sau. Kiểm tỷ lệ quỹ ghi trên đề nghị tính theo số trước hay sau đầu tư vì hai cách dùng mẫu số khác nhau.",
    ),
    practice: [
      t(
        "Founders have 600,000 ordinary shares. A new investor pays 3 billion VND at a pre-money value of 9 billion. The deal includes 150,000 reserved option shares in the pre-money count. Assume no other instruments. Compute the price, new shares and all three fully diluted percentages. Compare with the founders' percentage if the pool is omitted entirely.",
        "Nhóm sáng lập có 600.000 cổ phần phổ thông. Nhà đầu tư mới rót 3 tỷ đồng ở mức định giá trước đầu tư 9 tỷ. Đề nghị tính 150.000 cổ phần dành cho quyền chọn vào số trước đầu tư. Giả sử không có công cụ khác. Tính giá, số cổ phần mới và cả ba tỷ lệ pha loãng toàn phần. So với tỷ lệ của nhóm sáng lập nếu bỏ hẳn quỹ.",
      ),
      t(
        "Price is 9 billion ÷ 750,000 = 12,000 VND; the investor receives 250,000 shares. Divide 600,000, 150,000 and 250,000 by the 1,000,000 total: founders 60%, pool 15%, investor 25%. With no pool the founders would have 75%, so the pre-money pool reduces their fully diluted share by 15 percentage points here. The pool is reserved, not proof of grants to particular people.",
        "Giá là 9 tỷ ÷ 750.000 = 12.000 đồng; nhà đầu tư mua 250.000 cổ phần. Chia 600.000, 150.000 và 250.000 cho tổng 1.000.000: nhóm sáng lập 60%, quỹ 15%, nhà đầu tư 25%. Không có quỹ thì nhóm sáng lập còn 75%, nên việc tính quỹ trước đầu tư làm giảm 15 điểm phần trăm trong bài này. Số dành cho quỹ chưa chứng minh đã cấp quyền cho ai.",
      ),
    ],
    reading: source(
      documents,
      "NVCA model documents: Term Sheet index",
      t(
        "Separate the share count used for pricing from the staffing plan used to justify the size of the pool. The cap table here is fictional.",
        "Tách số cổ phần dùng định giá khỏi kế hoạch nhân sự dùng để giải thích quy mô quỹ. Bảng trong bài là giả định.",
      ),
    ),
    check: [
      t(
        "An investor says it will buy at the agreed pre-money value, but the drafts disagree on whether reserved option shares count before pricing. What must you reconcile first?",
        "Nhà đầu tư nói sẽ mua theo định giá trước đầu tư đã thống nhất, nhưng các bản dự thảo khác nhau về việc tính cổ phần dành cho quyền chọn trước khi chốt giá. Cần đối chiếu gì trước?",
      ),
      t(
        "The included share count and resulting price per share in each offer.",
        "Số cổ phần được tính và giá mỗi cổ phần theo từng đề nghị.",
      ),
      t(
        "Only the funding amount, because share count cannot affect the price.",
        "Chỉ số tiền gọi vốn vì số cổ phần không thể ảnh hưởng giá.",
      ),
      t(
        "The number of people interviewed for the pilot.",
        "Số người được phỏng vấn cho đợt thử.",
      ),
    ],
    explanation: t(
      "At the same valuation, a different number of shares in the denominator yields a different price per share and a different post-round cap table.",
      "Cùng định giá nhưng số cổ phần ở mẫu số khác thì giá mỗi cổ phần khác và bảng sở hữu sau vòng gọi vốn cũng đổi.",
    ),
    minutes: 24,
    workshop: true,
  }),
  fintechLesson({
    key: "compare-ownership-votes-and-consent",
    title: t(
      "Ownership, votes, and consent are different rights",
      "Tỷ lệ sở hữu, quyền biểu quyết và quyền chấp thuận là ba việc khác nhau",
    ),
    concept: t(
      "An ownership percentage measures a share of the equity on a specified basis. Voting rights determine how specified decisions are made; a consent right can require a named party or class to approve an action separately. A board seat is not the same as a shareholder vote. An investor can own a minority stake and still block a narrowly defined decision. None of those rights automatically gives the investor power over every operating decision.",
      "Tỷ lệ sở hữu cho biết phần vốn cổ phần của một bên theo cách tính đã nêu. Quyền biểu quyết quy định cách thông qua từng quyết định. Quyền chấp thuận có thể yêu cầu một bên hoặc một nhóm cổ đông đồng ý riêng. Ghế trong hội đồng quản trị không phải là phiếu của cổ đông. Nhà đầu tư nắm phần nhỏ vẫn có thể chặn một quyết định cụ thể, nhưng không vì thế có quyền quyết định mọi việc vận hành.",
    ),
    method: t(
      "Make a table with one row per decision: routine operations, approval of the budget, issuing new shares, or selling the business. For each row, record which body or class decides, how many votes are needed, who must consent, and any exceptions or expiry. Walk through one realistic event before comparing the price or headline percentage. All rights in this exercise are invented; actual authority depends on the applicable agreements and rules.",
      "Lập bảng, mỗi dòng là một quyết định: công việc thường ngày, duyệt ngân sách, phát hành cổ phần mới hoặc bán doanh nghiệp. Với từng dòng, ghi ai quyết, cần bao nhiêu phiếu, ai phải chấp thuận và có ngoại lệ hay thời hạn không. Thử áp dụng vào một việc thực tế trước khi so giá hay tỷ lệ vốn ghi trên đề nghị. Các quyền trong bài là giả định; quyền thực tế còn tùy văn bản và quy định áp dụng.",
    ),
    worked: t(
      "Two fictional offers each buy 20% at the same price. Offer A adds one seat to a three-seat board; the board needs two seats to approve its ordinary business. Offer B has no board seat but requires the investor's separate consent before a new share issue. With both founder-designated directors in agreement, A cannot block an ordinary board decision by its seat alone. B can withhold consent to a share issue even if every director supports it. Neither conclusion tells us who approves a sale: that is a separate row.",
      "Hai đề nghị giả định cùng mua 20% ở một mức giá. A nhận một ghế trong hội đồng ba ghế; việc thông thường của hội đồng cần hai ghế đồng ý. B không có ghế nhưng yêu cầu nhà đầu tư chấp thuận riêng trước khi phát hành cổ phần mới. Nếu hai thành viên do nhóm sáng lập chỉ định đồng ý, chỉ một ghế của A không chặn được việc thông thường. B có thể không chấp thuận phát hành dù cả hội đồng đồng ý. Chưa kết luận được ai duyệt việc bán doanh nghiệp: đó là một dòng khác.",
    ),
    variation: t(
      "Suppose the investor must also approve any spending outside the annual budget above a specified amount. A spending decision below that threshold is not automatically covered by that clause. Check how linked expenses are counted and when approval is needed. The label 'investor veto' conveys too little to make an operating plan.",
      "Giả sử nhà đầu tư còn phải chấp thuận khoản chi ngoài ngân sách năm nếu vượt mức nhất định. Khoản thấp hơn mức đó không mặc nhiên thuộc điều khoản này. Cần kiểm cách tính các khoản liên quan và thời điểm phải xin duyệt. Chỉ ghi ‘quyền phủ quyết của nhà đầu tư’ không đủ để lập kế hoạch vận hành.",
    ),
    practice: [
      t(
        "In a fictional offer, an investor owns 18% and appoints one director to a five-seat board. Ordinary decisions require three board votes. The investor must separately consent to any new share issue. Four directors support a vendor contract within the approved budget. All five directors support a share issue, but the investor as shareholder has not consented. Assume no other conditions. Which decision can proceed under these terms, and what should an investor comparison show in addition to price?",
        "Trong đề nghị giả định, nhà đầu tư sở hữu 18% và chỉ định một thành viên trong hội đồng năm ghế. Việc thông thường cần ba phiếu hội đồng. Phát hành cổ phần mới còn cần nhà đầu tư chấp thuận riêng. Bốn thành viên đồng ý hợp đồng nhà cung cấp nằm trong ngân sách đã duyệt. Cả năm đồng ý phát hành, nhưng nhà đầu tư chưa chấp thuận với tư cách cổ đông. Giả sử không có điều kiện khác. Việc nào được tiến hành theo các điều khoản này? Ngoài giá, bảng so đề nghị cần ghi gì?",
      ),
      t(
        "The vendor contract can proceed on four votes. The share issue cannot proceed until the separate consent is obtained. The board vote and the shareholder's consent are different conditions even if the investor's appointee voted yes. Compare who can approve or block which decision, under what thresholds and for how long.",
        "Hợp đồng được thông qua với bốn phiếu. Chưa phát hành được nếu thiếu chấp thuận riêng. Phiếu hội đồng và chấp thuận của cổ đông là hai điều kiện khác nhau, kể cả khi người do nhà đầu tư chỉ định bỏ phiếu thuận. Khi so đề nghị, ghi ai có thể duyệt hoặc chặn việc nào, với ngưỡng nào và trong bao lâu.",
      ),
    ],
    reading: source(
      documents,
      "NVCA model documents: Term Sheet and Voting Agreement index",
      t(
        "Locate the two document types and explain why a price line cannot answer the voting question. These are US examples, not a template for a Vietnamese transaction.",
        "Tìm hai loại văn bản và giải thích vì sao dòng ghi giá không trả lời được ai có quyền biểu quyết. Đây là ví dụ của Hoa Kỳ, không phải mẫu dùng cho giao dịch tại Việt Nam.",
      ),
    ),
    check: [
      t(
        "An investor owns 12%, but the offer says the company must obtain its consent before taking new debt above a stated limit. What establishes whether that consent is needed?",
        "Nhà đầu tư sở hữu 12%, nhưng đề nghị yêu cầu xin chấp thuận trước khi vay thêm trên mức đã nêu. Dựa vào đâu để biết khoản vay cần chấp thuận?",
      ),
      t(
        "Compare the proposed borrowing with the clause's scope and limits.",
        "Đối chiếu khoản vay với phạm vi và ngưỡng ghi trong điều khoản.",
      ),
      t(
        "A shareholder below 50% cannot have a separate consent right.",
        "Cổ đông dưới 50% không thể có quyền chấp thuận riêng.",
      ),
      t(
        "A shareholder with any stake must approve every operating expense.",
        "Cổ đông có vốn phải duyệt mọi khoản chi vận hành.",
      ),
    ],
    explanation: t(
      "Percentage by itself cannot decide a consent requirement. The relevant terms define the action, threshold and party that must consent.",
      "Không thể dùng riêng tỷ lệ sở hữu để kết luận cần chấp thuận hay không. Điều khoản liên quan quy định hành động, ngưỡng và bên có quyền chấp thuận.",
    ),
    minutes: 19,
  }),
  fintechLesson({
    key: "calculate-how-an-exit-preference-changes-payouts",
    title: t(
      "The same ownership can pay differently at exit",
      "Cùng tỷ lệ sở hữu vẫn có thể nhận tiền khác nhau khi thoái vốn",
    ),
    concept: t(
      "A liquidation preference can give preferred investors a specified claim before common shareholders get proceeds. In this classroom example, a non-participating investor receives either its preference (capped by available proceeds) or its as-converted share, whichever is higher, not both. A participating structure can instead let the investor receive the preference and then share in the remainder under the stated terms. These examples simplify the contracts and start after debts and transaction costs.",
      "Quyền ưu tiên thanh toán có thể cho nhà đầu tư cổ phần ưu đãi nhận một khoản trước cổ đông phổ thông. Trong bài này, nếu không được chia thêm, nhà đầu tư chọn số cao hơn giữa khoản ưu tiên (không vượt số tiền còn để chia) và số nhận theo tỷ lệ khi chuyển thành cổ phần phổ thông; không cộng cả hai. Nếu được chia thêm, nhà đầu tư có thể nhận phần ưu tiên rồi tiếp tục chia số còn lại theo điều khoản. Ví dụ đã giản lược hợp đồng và dùng số tiền còn lại sau nợ và chi phí giao dịch.",
    ),
    method: t(
      "Write the net amount available to shareholders first. For the stated non-participating case, compare the capped preference with the as-converted payout; then subtract the chosen amount from total proceeds. For the stated participating case, subtract the preference first, then apply the ownership percentage to the remainder and add it to the preference. Verify investor and other payouts sum to net proceeds at every exit amount.",
      "Trước hết ghi số tiền ròng còn để chia cho cổ đông. Với quyền không chia thêm trong bài, so khoản ưu tiên đã giới hạn với số nhận nếu chuyển đổi rồi lấy tổng trừ đi số được chọn. Nếu được chia thêm, trừ khoản ưu tiên trước, lấy tỷ lệ sở hữu nhân phần còn lại rồi cộng vào khoản ưu tiên. Với mỗi mức thu, kiểm số nhà đầu tư và các cổ đông khác nhận cộng lại đúng bằng số tiền ròng.",
    ),
    worked: t(
      "A fictional investor puts in 2 billion VND, would own 25% if converted, and has a 1× non-participating preference. At a net exit of 5 billion VND, 25% is 1.25 billion, so the investor takes 2 billion and the others receive 3 billion. At a net exit of 12 billion, conversion pays 3 billion, more than 2 billion, so the investor converts and the others receive 9 billion. At equal payouts of 2 billion, the crossover is 2 ÷ 0.25 = 8 billion VND.",
      "Nhà đầu tư giả định rót 2 tỷ đồng, sở hữu 25% nếu chuyển đổi và có quyền ưu tiên bằng một lần vốn đầu tư, không chia thêm. Nếu còn 5 tỷ đồng để chia, 25% là 1,25 tỷ, nên nhà đầu tư nhận 2 tỷ và các cổ đông khác nhận 3 tỷ. Nếu còn 12 tỷ, chuyển đổi nhận 3 tỷ, cao hơn 2 tỷ, nên nhà đầu tư chọn chuyển đổi và phần còn lại là 9 tỷ. Hai cách cho cùng 2 tỷ khi tổng số tiền để chia là 2 ÷ 0,25 = 8 tỷ đồng.",
    ),
    variation: t(
      "If only 900 million VND remains at exit, the investor cannot collect the full 2 billion from that pool. Under the assumptions in this exercise the investor receives 900 million and the others receive zero. If several preferred classes exist, the order and interaction of their claims must be modeled separately.",
      "Nếu chỉ còn 900 triệu đồng để chia, không thể lấy đủ 2 tỷ từ số tiền đó. Theo giả định của bài, nhà đầu tư nhận 900 triệu và các cổ đông khác không nhận gì. Nếu có nhiều nhóm cổ phần ưu đãi, cần tính riêng thứ tự và quan hệ giữa các quyền nhận tiền.",
    ),
    practice: [
      t(
        "Investor M pays 1.5 billion VND for 20% on an as-converted basis. The exit leaves 5 billion VND for shareholders. Compare a 1× non-participating preference with a 1× uncapped participating preference that also receives 20% of the remaining proceeds. Calculate what M and the other shareholders receive under both offers. Ignore all other rights and preferences.",
        "Nhà đầu tư M rót 1,5 tỷ đồng để có 20% nếu chuyển đổi. Khi thoái vốn còn 5 tỷ đồng để chia cho cổ đông. So hai điều khoản: ưu tiên bằng một lần vốn, không chia thêm; và ưu tiên bằng một lần vốn, sau đó được nhận thêm 20% trên phần còn lại, không có trần. Tính số M và các cổ đông khác nhận ở mỗi đề nghị. Bỏ qua các quyền và ưu tiên khác.",
      ),
      t(
        "Non-participating: M chooses 1.5 billion over 20% × 5 = 1 billion VND; others receive 3.5 billion. Participating: M receives 1.5 + 0.20 × (5 − 1.5) = 2.2 billion; others receive 2.8 billion. Both sum to 5 billion; same ownership does not mean same cash payout.",
        "Không chia thêm: M chọn 1,5 tỷ thay vì 20% × 5 = 1 tỷ đồng; các cổ đông khác nhận 3,5 tỷ. Được chia thêm: M nhận 1,5 + 0,20 × (5 − 1,5) = 2,2 tỷ; bên còn lại nhận 2,8 tỷ. Cả hai cách đều chia đúng 5 tỷ, nhưng cùng tỷ lệ vốn không có nghĩa nhận cùng số tiền.",
      ),
    ],
    reading: source(
      documents,
      "NVCA model documents: Term Sheet and Certificate of Incorporation index",
      t(
        "Identify where to look for proposed economic rights and where to verify the final sequence of claims. Use the fictional payment rules in this lesson for the actual calculations.",
        "Xác định chỗ tìm quyền kinh tế được đề xuất và chỗ rà thứ tự nhận tiền trong văn bản cuối. Khi làm phép tính, dùng đúng quy tắc giả định trong bài.",
      ),
    ),
    check: [
      t(
        "A single investor has a 1 billion VND non-participating preference and would receive 20% on conversion. Only 3 billion VND is distributable. What does the investor receive under the example rules?",
        "Nhà đầu tư duy nhất có quyền ưu tiên 1 tỷ đồng, không chia thêm, và nhận 20% nếu chuyển đổi. Chỉ còn 3 tỷ để chia. Theo quy tắc ví dụ, bên này nhận bao nhiêu?",
      ),
      t(
        "1 billion VND, because it exceeds the 600 million VND conversion payout.",
        "1 tỷ đồng, vì cao hơn 600 triệu đồng nếu chuyển đổi.",
      ),
      t(
        "1.6 billion VND by adding both amounts.",
        "1,6 tỷ đồng vì cộng cả hai khoản.",
      ),
      t(
        "600 million VND because ownership always controls the distribution.",
        "600 triệu đồng vì chia tiền luôn theo tỷ lệ sở hữu.",
      ),
    ],
    explanation: t(
      "For the non-participating preference in this case, choose the better of 1 billion and 0.20 × 3 billion. Do not add the two payouts.",
      "Với quyền ưu tiên không chia thêm trong bài, chọn số lớn hơn giữa 1 tỷ và 0,20 × 3 tỷ. Không cộng hai khoản.",
    ),
    minutes: 23,
    workshop: true,
  }),
];
