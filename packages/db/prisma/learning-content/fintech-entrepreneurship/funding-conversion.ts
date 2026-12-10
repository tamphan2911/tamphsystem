import { fintechLesson, source, t } from "./model";

export const fundingConversion = [
  fintechLesson({
    key: "separate-convertible-cash-from-the-later-share-issue",
    title: t(
      "Cash today and shares later are different events",
      "Nhận tiền hôm nay và phát hành cổ phần sau là hai việc khác nhau",
    ),
    concept: t(
      "A future-equity agreement can bring in cash before shares are issued. A convertible note is debt under the fictional terms here; it can accrue interest and has a maturity date. An agreement such as a SAFE typically has different terms. Do not assume either instrument grants immediate voting rights or that the same conversion formula applies to every agreement.",
      "Thỏa thuận nhận cổ phần trong tương lai có thể mang tiền về trước khi phát hành. Khoản vay chuyển đổi là nợ theo điều khoản giả định trong bài; có thể tính lãi và có ngày đáo hạn. Thỏa thuận như SAFE thường có điều kiện khác. Đừng mặc định bên nào có quyền biểu quyết ngay hoặc mọi hợp đồng đều dùng cùng công thức chuyển đổi.",
    ),
    method: t(
      "Make three dated rows: cash received, amounts or conditions that change before conversion, and the event that determines new shares or repayment. For the stated discount-only classroom note, accumulate simple interest and divide the amount to convert by the discounted price in the new round. Record the new cash from the priced round separately from converting old principal and interest.",
      "Ghi ba dòng có ngày: tiền đã nhận, số tiền hoặc điều kiện thay đổi trước chuyển đổi, và sự kiện quyết định số cổ phần mới hoặc việc trả nợ. Với khoản vay trong bài chỉ có chiết khấu giá, tính lãi đơn rồi lấy số chuyển đổi chia giá đã giảm ở vòng mới. Tách tiền mới của vòng định giá khỏi việc đổi gốc và lãi cũ thành cổ phần.",
    ),
    worked: t(
      "A fictional note brings in 120 million VND at signing. After one year at simple interest of 10%, 132 million converts at a 20% discount to the 12,500 VND price of the new round: 132 million / 10,000 = 13,200 shares. The conversion itself is not a new 132 million cash receipt; the company previously received 120 million, and the terms specify that interest converts too.",
      "Khoản vay giả định mang về 120 triệu đồng lúc ký. Sau một năm lãi đơn 10%, 132 triệu được chuyển đổi với giá thấp hơn 20% so với giá 12.500 đồng vòng mới: 132 triệu / 10.000 = 13.200 cổ phần. Lúc chuyển đổi không thu thêm 132 triệu tiền mặt; trước đó doanh nghiệp đã nhận 120 triệu và theo bài, lãi cũng đổi thành cổ phần.",
    ),
    variation: t(
      "If the planned priced round never happens, read the maturity, repayment, and other event provisions. The example's share calculation cannot be applied until its stated conversion event occurs. Consult qualified review for an actual instrument.",
      "Nếu vòng định giá dự kiến không xảy ra, đọc quy định về đáo hạn, trả nợ và các sự kiện khác. Chưa đến sự kiện chuyển đổi thì chưa dùng phép tính số cổ phần trong ví dụ. Với hợp đồng thật, cần người có chuyên môn rà riêng.",
    ),
    practice: [
      t(
        "A fictional note pays 88 million VND to the company. At one year, simple interest is 5%, and both principal and interest convert at 10% below a new issue price of 11,000 VND. Ignore fractions of a share when presenting the answer; no other instrument changes. Calculate the amount to convert, share price and approximate shares. What enters the bank statement on conversion if no cash changes hands then?",
        "Khoản vay giả định chuyển 88 triệu đồng cho doanh nghiệp. Sau một năm, lãi đơn 5%; cả gốc và lãi đổi thành cổ phần ở giá thấp hơn 10% so với giá phát hành mới 11.000 đồng. Khi trình bày, bỏ phần lẻ cổ phần; không có công cụ khác thay đổi. Tính số tiền chuyển đổi, giá và số cổ phần xấp xỉ. Nếu không ai chuyển thêm tiền lúc đổi, sao kê ghi gì?",
      ),
      t(
        "Amount is 92.4 million VND, the conversion price is 9,900, and 92,400,000 / 9,900 ≈ 9,333.33, or about 9,333 shares. No new bank receipt comes from the conversion. Fraction treatment in a real agreement depends on its terms.",
        "Số chuyển là 92,4 triệu đồng, giá 9.900; lấy 92.400.000 / 9.900 ≈ 9.333,33, tức khoảng 9.333 cổ phần. Việc đổi không làm phát sinh khoản thu mới trên sao kê. Xử lý phần lẻ ở hợp đồng thật tùy điều khoản.",
      ),
    ],
    reading: source(
      "https://www.ycombinator.com/safe",
      "Y Combinator: SAFE vs. Convertible Note vs. Priced Round",
      t(
        "Identify one difference in timing or obligations. The example uses a fictional note and is not a recommendation for any jurisdiction.",
        "Tìm một khác biệt về thời điểm hoặc nghĩa vụ. Ví dụ dùng khoản vay giả định, không đề xuất áp dụng ở khu vực pháp lý cụ thể.",
      ),
    ),
    check: [
      t(
        "An old note converts into new shares at a priced round. Ignoring the new buyers, what does that conversion establish about today's cash?",
        "Khoản vay cũ đổi thành cổ phần trong vòng định giá. Chưa xét người mua mới, việc đổi cho biết gì về tiền mặt hôm nay?",
      ),
      t(
        "The old instrument changed form; any cash receipt today must have its own evidence.",
        "Công cụ cũ đổi hình thức; nếu hôm nay có tiền vào thì phải có chứng từ riêng.",
      ),
      t(
        "Every share issued necessarily produces a new bank deposit.",
        "Mỗi cổ phần phát hành chắc chắn tạo khoản gửi mới vào ngân hàng.",
      ),
      t(
        "The conversion amount equals an operating sale.",
        "Số tiền chuyển đổi chính là doanh thu bán hàng.",
      ),
    ],
    explanation: t(
      "A conversion changes claims on the company. It does not repeat the original cash receipt.",
      "Chuyển đổi làm thay đổi quyền đối với doanh nghiệp, không làm tiền đã nhận trước đó về lần nữa.",
    ),
    minutes: 26,
  }),
  fintechLesson({
    key: "reconcile-pool-size-before-and-after-a-priced-round",
    title: t(
      "Ask which share count the option-pool target uses",
      "Hỏi tỷ lệ quỹ quyền chọn tính trên tổng cổ phần nào",
    ),
    concept: t(
      "An option reserve sets aside potential shares for future grants; it does not mean they have been granted. A target may be stated as a share of pre-round or post-round fully diluted ownership. An investor can quote a percentage based on one denominator while the founder hears another. The timing of the top-up determines whose percentage is diluted under the stated model.",
      "Quỹ quyền chọn dành chỗ cho cổ phần có thể cấp sau, không có nghĩa đã cấp. Mục tiêu có thể tính theo tổng pha loãng toàn phần trước hoặc sau vòng gọi vốn. Nhà đầu tư có thể dùng một mẫu số trong khi người sáng lập hiểu theo mẫu số khác. Thời điểm bổ sung quỹ quyết định tỷ lệ của ai giảm trong mô hình đã nêu.",
    ),
    method: t(
      "Make one ownership table immediately before the new investment and one after it. If the investor will own 20% after the round and no other new securities exist, pre-round holders as a block will own 80%. A pool intended to be 8% afterward must therefore be 8% ÷ 80% = 10% of the fully diluted pre-round count. State whether existing unused reserves are included and compare the final totals.",
      "Lập bảng sở hữu ngay trước và ngay sau khi nhận vốn mới. Nếu nhà đầu tư nắm 20% sau vòng và không phát hành công cụ nào khác, nhóm có trước vòng còn 80%. Quỹ muốn chiếm 8% sau vòng thì phải chiếm 8% ÷ 80% = 10% tổng pha loãng trước vòng. Ghi rõ có tính phần dự trữ chưa cấp đã tồn tại không rồi so tổng sau cùng.",
    ),
    worked: t(
      "With 900,000 existing shares and no pool, a financing wants the top-up included before pricing. The investor will hold 20% afterward and the new pool should hold 8%. Reserve 100,000: the pre-round total is 1,000,000 and the pool is 10%. Issuing 250,000 to the investor gives 1,250,000 afterward: founders 72%, pool 8%, investor 20%.",
      "Có 900.000 cổ phần cũ và chưa có quỹ. Đề nghị tính phần bổ sung quỹ vào trước khi định giá. Sau vòng, nhà đầu tư nắm 20%, quỹ mới cần 8%. Dành 100.000: tổng trước vòng là 1.000.000, quỹ chiếm 10%. Phát hành 250.000 cho nhà đầu tư thì tổng sau vòng 1.250.000: nhóm sáng lập 72%, quỹ 8%, nhà đầu tư 20%.",
    ),
    variation: t(
      "If the same reserve is created only after pricing, the investor may share the dilution in the fictional terms. Check whether the contract separately adjusts the share count to maintain the quoted investor percentage before making a comparison.",
      "Nếu lập quỹ đúng số đó nhưng sau khi định giá, theo điều kiện giả định, nhà đầu tư cũng có thể chịu giảm tỷ lệ. Trước khi so, kiểm thỏa thuận có chỉnh số cổ phần riêng để giữ tỷ lệ đã báo của nhà đầu tư không.",
    ),
    practice: [
      t(
        "Founders hold 800,000 shares. The financing keeps a new reserve in the share count before pricing and leaves a new investor 20% after issuance. The reserve should be 16% of the after-issuance total. With no other instruments, calculate reserve shares, new investor shares and the founders' final fraction.",
        "Nhóm sáng lập có 800.000 cổ phần. Đề nghị tính quỹ mới vào số trước khi định giá; nhà đầu tư mới nắm 20% sau phát hành. Quỹ cần chiếm 16% tổng sau phát hành. Không có công cụ khác, tính số cổ phần dành cho quỹ, số bán cho nhà đầu tư và tỷ lệ cuối của nhóm sáng lập.",
      ),
      t(
        "The reserve needs 16% ÷ 80% = 20% of the pre-round total. So 800,000 is 80% of that total: 1,000,000 pre-round, including a 200,000 reserve. Issue 250,000 to the investor. Founders hold 800,000/1,250,000 = 64%; the reserve is 16% and the investor is 20%.",
        "Quỹ cần 16% ÷ 80% = 20% tổng trước vòng. Vậy 800.000 là 80% của tổng đó: trước vòng có 1.000.000, gồm 200.000 dành quỹ. Phát hành 250.000 cho nhà đầu tư. Nhóm sáng lập nắm 800.000/1.250.000 = 64%; quỹ 16%, nhà đầu tư 20%.",
      ),
    ],
    reading: source(
      "https://nvca.org/model-legal-documents/",
      "NVCA model documents: Term Sheet index",
      t(
        "Identify which ownership assumptions should be written into an offer comparison. The allocation rules here are fictional.",
        "Xác định giả định sở hữu nào phải ghi rõ khi so đề nghị. Phân bổ trong bài là giả định.",
      ),
    ),
    check: [
      t(
        "Two offers both say '10% pool' but use different denominators. What should the comparison do first?",
        "Hai đề nghị cùng ghi ‘quỹ 10%’ nhưng mẫu số khác. Bảng so cần làm gì trước?",
      ),
      t(
        "Reconcile each to actual share counts and a common post-round basis.",
        "Tính về số cổ phần thực tế và quy về cùng cơ sở sau vòng.",
      ),
      t(
        "Treat them as identical because they use the same percentage.",
        "Coi như nhau vì cùng ghi một tỷ lệ.",
      ),
      t(
        "Count reserved options as already exercised by employees.",
        "Tính phần dành cho quyền chọn như thể nhân viên đã thực hiện quyền.",
      ),
    ],
    explanation: t(
      "A percentage only has meaning relative to its denominator and timing.",
      "Tỷ lệ chỉ có nghĩa khi biết chia cho tổng nào và ở thời điểm nào.",
    ),
    minutes: 24,
  }),
];
