import { fintechLesson, source, sources, t } from "./model";

export const funding = [
  fintechLesson({
    key: "price-a-new-equity-round",
    title: t(
      "Calculate ownership after a new equity round",
      "Tính tỷ lệ sở hữu sau khi phát hành cổ phần mới",
    ),
    concept: t(
      "Pre-money valuation is the agreed value of the existing equity immediately before an investment. In a simple primary equity round, post-money valuation equals pre-money valuation plus the new cash. Dilution is a reduction in an existing shareholder's percentage ownership as new shares are issued. A smaller percentage need not imply a smaller market value, and price does not determine voting or payout rights on its own.",
      "Định giá trước đầu tư là giá trị vốn chủ sở hữu mà các bên thống nhất ngay trước khi rót vốn. Nếu doanh nghiệp chỉ phát hành cổ phần mới để nhận vốn, định giá sau đầu tư bằng định giá trước đầu tư cộng số tiền mới rót. Pha loãng là việc tỷ lệ sở hữu của cổ đông cũ giảm khi có thêm cổ phần. Tỷ lệ nhỏ hơn không nhất thiết đồng nghĩa giá trị phần vốn thấp hơn. Giá cũng không tự quyết định quyền biểu quyết hay quyền nhận tiền khi bán doanh nghiệp.",
    ),
    method: t(
      "For this exercise assume one class of shares, the same price per share, no option pool change, no convertible instruments and no sales by existing shareholders. Divide the cash invested by post-money valuation for the investor's share. Multiply each existing holder's old percentage by the fraction that remains for old holders. Check that all resulting percentages add to 100%.",
      "Trong bài này giả sử chỉ có một loại cổ phần, cùng mức giá mỗi cổ phần, không thay đổi quỹ cổ phần thưởng, không có công cụ chuyển đổi và cổ đông cũ không bán cổ phần. Lấy số tiền đầu tư chia định giá sau đầu tư để tính tỷ lệ của nhà đầu tư. Với mỗi cổ đông cũ, nhân tỷ lệ trước vòng gọi vốn với phần còn lại dành cho toàn bộ cổ đông cũ. Kiểm lại để tổng các tỷ lệ bằng 100%.",
    ),
    worked: t(
      "Two founders own 60% and 40%. An investor contributes 2 billion VND at 8 billion pre-money. Post-money is 10 billion VND, the investor receives 20%, and the old owners retain 80% jointly. The founders now hold 48% (60% × 80%) and 32% (40% × 80%).",
      "Hai nhà sáng lập sở hữu 60% và 40%. Nhà đầu tư rót 2 tỷ đồng khi định giá trước đầu tư là 8 tỷ đồng. Định giá sau đầu tư là 10 tỷ đồng, nhà đầu tư nhận 20% và hai nhà sáng lập còn tổng cộng 80%. Tính riêng, người thứ nhất còn 48% (60% × 80%), người thứ hai còn 32% (40% × 80%).",
    ),
    variation: t(
      "If the same 2 billion VND is paid to a founder for already-issued shares, it does not add 2 billion to the company's bank balance. This is a secondary sale, not the capital injection assumed above. Study any option-pool expansion and voting rights separately before comparing offers.",
      "Nếu nhà đầu tư trả 2 tỷ đồng cho một nhà sáng lập để mua lại cổ phần đã phát hành, tài khoản doanh nghiệp không nhận thêm 2 tỷ. Đây là giao dịch chuyển nhượng cổ phần, khác với rót vốn mới trong ví dụ trên. Khi so sánh đề nghị đầu tư, cần xem riêng việc tăng quỹ cổ phần thưởng và các quyền biểu quyết.",
    ),
    practice: [
      t(
        "Sổ Quầy has two founders owning 75% and 25%. A new investor adds 3 billion VND at 9 billion VND pre-money. Show the post-money valuation and the three ownership percentages. Verify the total explicitly.",
        "Hai nhà sáng lập Sổ Quầy đang sở hữu 75% và 25%. Nhà đầu tư mới rót 3 tỷ đồng khi định giá trước đầu tư là 9 tỷ đồng. Tính định giá sau đầu tư và tỷ lệ sở hữu của ba bên, rồi kiểm tra tổng.",
      ),
      t(
        "Post-money is 12 billion VND. The investor owns 3/12 = 25%; founders retain 75% jointly, or 56.25% and 18.75% individually. The check is 56.25% + 18.75% + 25% = 100%.",
        "Định giá sau đầu tư là 12 tỷ đồng. Nhà đầu tư sở hữu 3/12 = 25%; hai nhà sáng lập cùng giữ 75%, lần lượt là 56,25% và 18,75%. Kiểm tra: 56,25% + 18,75% + 25% = 100%.",
      ),
    ],
    reading: source(
      sources.finance,
      "OpenStax Entrepreneurship, §9.1: equity and debt",
      t(
        "Use the equity-versus-debt comparison to explain why the worked example changes ownership instead of scheduling interest payments.",
        "Dựa vào phần so sánh vốn cổ phần với nợ vay để giải thích vì sao ví dụ làm đổi tỷ lệ sở hữu thay vì lập lịch trả lãi.",
      ),
    ),
    check: [
      t(
        "A new investor puts 1.5 billion VND into a company at 4.5 billion VND pre-money, on the assumptions above. What percentage goes to the investor?",
        "Nhà đầu tư mới rót 1,5 tỷ đồng vào doanh nghiệp được định giá trước đầu tư 4,5 tỷ đồng, theo các giả định trong bài. Nhà đầu tư nhận tỷ lệ sở hữu bao nhiêu?",
      ),
      t("25%", "25%"),
      t("33.33%", "33,33%"),
      t("75%", "75%"),
    ],
    explanation: t(
      "New cash is 1.5 billion VND and post-money value is 6 billion VND. The investor's fraction is 1.5 ÷ 6 = 25%; dividing by the pre-money value would use the wrong denominator.",
      "Vốn mới là 1,5 tỷ đồng, định giá sau đầu tư là 6 tỷ đồng. Tỷ lệ của nhà đầu tư bằng 1,5 ÷ 6 = 25%. Nếu chia cho định giá trước đầu tư thì sai mẫu số.",
    ),
    minutes: 16,
  }),
];
