import { crowdLesson, t } from "./model";

export const equitySource =
  "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_5";

export const readingLendingEquity = crowdLesson({
  key: "compare-an-equity-stake-with-a-fixed-repayment-claim",
  title: t(
    "Compare ownership dilution with a loan repayment",
    "So phần sở hữu bị pha loãng với khoản phải trả theo hợp đồng vay",
  ),
  concept: t(
    "A loan gives a contractual repayment claim. Ordinary shares give an ownership interest, not a fixed promise to pay. When new shares are issued, an unchanged number of existing shares can represent a smaller percentage. A quoted company value is not money received by shareholders.",
    "Khoản vay cho bên cho vay quyền yêu cầu hoàn trả theo hợp đồng. Cổ phần phổ thông là phần sở hữu, không phải lời hứa trả một số tiền cố định. Khi phát hành thêm, số cổ phần đang nắm giữ có thể không đổi nhưng tỷ lệ sở hữu giảm. Định giá doanh nghiệp không phải tiền cổ đông đã nhận.",
  ),
  method: t(
    "A fictional workshop has 800 equal ordinary shares outstanding. It issues 200 new shares for 200 million VND in a crowd round; one investor buys 20 for 20 million. Later it issues 250 more shares, and that investor does not buy any. Assume there are no special voting or distribution rights. For comparison, a loan offer would take 200 million now and promise 224 million from the workshop after a year if paid.",
    "Một xưởng giả định có 800 cổ phần phổ thông cùng quyền. Xưởng phát hành thêm 200 cổ phần, huy động 200 triệu đồng; một người mua 20 cổ phần với giá 20 triệu. Sau đó xưởng phát hành thêm 250 cổ phần, người này không mua thêm. Giả sử không có quyền biểu quyết hay phân chia đặc biệt. Để so, phương án vay là nhận 200 triệu bây giờ và cam kết trả 224 triệu sau một năm nếu trả đủ.",
  ),
  worked: t(
    "After the first issue, 20/1,000 = 2% of the shares belong to the investor. After the second, 20/1,250 = 1.6%. This is percentage dilution; it is not proof that the investment fell in value. If the workshop later distributes 50 million pro rata to that class, the investor's share is 0.8 million. If it distributes nothing and the investor cannot sell, realized cash could be zero. The loan promise instead specifies the contractual dues, though actual payment is not guaranteed.",
    "Sau đợt đầu, người mua nắm 20/1.000 = 2% cổ phần. Sau đợt hai, còn 20/1.250 = 1,6%. Đây là giảm tỷ lệ sở hữu, không chứng minh khoản đầu tư giảm giá trị. Nếu sau đó xưởng chia 50 triệu theo tỷ lệ cho cùng loại cổ phần, người này nhận 0,8 triệu. Nếu không chia và không bán được thì tiền thực nhận có thể bằng 0. Phương án vay quy định số tiền phải trả, nhưng vẫn có thể không thu đủ.",
  ),
  variationTitle: t(
    "Evidence of interest is not evidence of an exit",
    "Nhiều người quan tâm chưa chứng minh có thể bán lại",
  ),
  variation: t(
    "A heavily subscribed offering can reveal demand for the issue without establishing a liquid resale market. Before estimating an exit, check restrictions, buyers and transactions. Popularity or a prominent backer is not a substitute for reviewing financial records and rights.",
    "Đợt chào bán có nhiều người đăng ký cho thấy có người muốn mua đợt đó, nhưng chưa chứng minh dễ bán lại. Trước khi ước tính khả năng thoái vốn, kiểm tra điều kiện chuyển nhượng, người mua và các giao dịch thực. Không dùng độ hấp dẫn hay tên người góp nổi bật để thay việc xem báo cáo và quyền đi kèm cổ phần.",
  ),
  practice: [
    t(
      "After the second issue, suppose the workshop distributes 125 million to the ordinary-share class. Compute the investor's cash receipt. Is it an annual return of that many percent?",
      "Sau đợt hai, giả sử xưởng chia 125 triệu cho nhóm cổ phần phổ thông. Tính tiền người này nhận. Có thể gọi ngay là tỷ suất năm bằng con số phần trăm đó không?",
    ),
    t(
      "The receipt is 125 × 1.6% = 2 million. It equals 10% of original purchase cost, but the period and any resale value or other cash flows are not specified, so do not call it a total annual return.",
      "Số nhận là 125 × 1,6% = 2 triệu, bằng 10% giá mua ban đầu. Chưa biết khoảng thời gian, giá bán lại hay dòng tiền khác, nên không gọi đó là tổng tỷ suất năm.",
    ),
  ],
  check: [
    t(
      "What can you conclude solely from 2% becoming 1.6% after a new share issue?",
      "Chỉ từ việc tỷ lệ giảm từ 2% còn 1,6% sau phát hành thêm, có thể kết luận gì?",
    ),
    t(
      "The investor owns a smaller percentage of outstanding shares.",
      "Người này nắm tỷ lệ thấp hơn trong tổng cổ phần hiện có.",
    ),
    t(
      "The investor has realized a cash loss of 0.4 million.",
      "Người này đã thực lỗ 0,4 triệu tiền mặt.",
    ),
    t(
      "The workshop must redeem the shares after one year.",
      "Xưởng phải mua lại cổ phần sau một năm.",
    ),
  ],
  further: t(
    "[Source](" +
      equitySource +
      "): Read the conclusion of Chapter 5 on returns and share liquidity. Identify which information the ownership calculation cannot provide.",
    "[Source](" +
      equitySource +
      "): Đọc phần kết luận Chương 5 về lợi nhuận và khả năng bán cổ phần (tiếng Anh). Chỉ ra điều mà phép tính tỷ lệ sở hữu không cho biết.",
  ),
  minutes: 36,
});
