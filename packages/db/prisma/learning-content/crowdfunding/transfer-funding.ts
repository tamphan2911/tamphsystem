import { t } from "./model";
import { passage, transfer } from "./transfer";

export const fundingTransfer = [
  transfer({
    key: "separate-donor-restrictions-from-platform-disbursement",
    title: t(
      "Read what a donor restricted, not just who paid",
      "Đọc điều kiện sử dụng tiền quyên góp, không chỉ xem ai chuyển",
    ),
    minutes: 22,
    concept: t(
      "A donation normally does not buy repayment, ownership, or a product. A donor restriction can still limit what the recipient may spend on. This is a different boundary from a platform hold: release from payment processing does not change the stated purpose. An earmark gives donors clarity, but it reduces the recipient's flexibility.",
      "Quyên góp thường không đổi lấy quyền đòi nợ, cổ phần hay sản phẩm. Tuy nhiên, người góp vẫn có thể quy định tiền được dùng vào việc gì. Điều kiện đó khác với việc nền tảng tạm giữ tiền: chuyển tiền xong không làm thay đổi mục đích đã cam kết. Chỉ định mục đích giúp người góp biết tiền dùng vào đâu, nhưng làm bên nhận ít linh hoạt hơn.",
    ),
    method: t(
      "Keep a separate ledger balance for each permitted use. For a restricted pool, subtract eligible payments from cleared receipts; move money to another purpose only if the governing terms allow it and the approval is recorded. Compare available unrestricted cash with unrestricted bills.",
      "Theo dõi số dư riêng cho từng mục đích. Với khoản có điều kiện, lấy tiền đã thực thu trừ các khoản chi đúng mục đích. Chỉ chuyển sang mục đích khác nếu điều khoản cho phép và có lưu phê duyệt. So tiền được dùng tự do với các hóa đơn cần nguồn tiền đó.",
    ),
    assignedReading: passage(
      7,
      "Introduction",
      t(
        "Distinguish a donation from a contribution made in exchange for a material reward.",
        "Phân biệt khoản quyên góp với khoản đóng góp để nhận một phần thưởng vật chất.",
      ),
    ),
    worked: t(
      "Amounts are in million VND. A campaign has 38 restricted to school kits and 12 unrestricted. It spends 30 on eligible kits. It owes 15 for venue hire, which is not an eligible kit expense. The kit balance is 8; only 12 is available for the venue, leaving 3 unfunded. Total cash of 20 is not the venue budget.",
      "Đơn vị: triệu đồng. Chiến dịch thực thu 38 chỉ để mua bộ dụng cụ học tập và 12 không giới hạn mục đích. Đã chi 30 đúng điều kiện. Tiền thuê địa điểm là 15 và không thuộc chi phí bộ dụng cụ. Quỹ dụng cụ còn 8, nhưng chỉ có 12 để trả tiền thuê nên thiếu 3. Tổng tiền mặt 20 không phải ngân sách thuê địa điểm.",
    ),
    variationTitle: t(
      "A documented release changes spendability",
      "Có chấp thuận thì phần tiền được phép dùng mới thay đổi",
    ),
    variation: t(
      "If the stated terms allow a donor to release 4 of the restriction and the donor confirms it, unrestricted cash becomes 16. Paying 15 now leaves 1 unrestricted and 4 restricted. The total before paying the venue did not change.",
      "Nếu điều khoản cho phép và người góp chấp thuận bỏ điều kiện đối với 4 triệu, tiền được dùng tự do tăng lên 16. Trả 15 tiền thuê xong còn 1 triệu dùng tự do và 4 triệu dành cho dụng cụ. Trước khi trả tiền thuê, tổng tiền vẫn như cũ.",
    ),
    practice: [
      t(
        "Of 25 million restricted to books, 19 has been spent. Cash with no earmark is 9; a separate 11 million bill falls due. A donor only agrees to release 1 million. What is still unfunded?",
        "Quỹ dành riêng cho sách có 25 triệu, đã chi 19. Tiền không giới hạn mục đích là 9 triệu; một hóa đơn riêng 11 triệu đến hạn. Người góp chỉ đồng ý bỏ điều kiện cho 1 triệu. Còn thiếu bao nhiêu?",
      ),
      t(
        "The flexible balance becomes 10, leaving a 1 million gap; 5 million remains reserved for books.",
        "Tiền dùng tự do tăng lên 10 triệu, còn thiếu 1 triệu. Quỹ sách vẫn giữ riêng 5 triệu.",
      ),
    ],
    check: [
      t(
        "All amounts are million VND. A venue bill is 10, free cash is 7 and restricted cash is 6. The processor sends the restricted 6, with no change to its permitted use. How much can go to the bill?",
        "Đơn vị: triệu đồng. Tiền thuê là 10, tiền được dùng tự do là 7 và tiền dành riêng là 6. Đơn vị thanh toán chuyển đủ 6, nhưng mục đích sử dụng không đổi. Có thể dùng bao nhiêu để trả tiền thuê?",
      ),
      t(
        "7; the restricted 6 still cannot fund the bill.",
        "7 triệu; khoản dành riêng 6 triệu vẫn không được dùng cho tiền thuê.",
      ),
      t(
        "10; payment release removed the restriction.",
        "10 triệu; chuyển được tiền là đã bỏ điều kiện.",
      ),
      t(
        "13; the balance equals spendable money for this bill.",
        "13 triệu; có bao nhiêu tiền trong tài khoản thì dùng hết được.",
      ),
    ],
  }),
  transfer({
    key: "put-a-price-on-the-campaigns-cancellation-option",
    title: t(
      "Compare cancellation value with the cost of keeping it",
      "So giá trị của quyền hủy đơn với chi phí để giữ quyền đó",
    ),
    minutes: 25,
    concept: t(
      "A cancellation option is a contractual right to stop before a stated date on stated terms. It limits downside at the cost of a higher price, a reservation fee, or tighter deadlines. Compare cash that actually changes in each scenario; a refundable deposit is not the same as a nonrefundable fee.",
      "Quyền hủy cho phép dừng đơn trước một hạn theo điều kiện đã thỏa thuận. Quyền này hạn chế thiệt hại, nhưng có thể phải trả giá cao hơn, mất phí giữ chỗ hoặc quyết định sớm hơn. Hãy so các khoản tiền thực sự thay đổi trong từng trường hợp. Tiền cọc được hoàn không giống phí không được hoàn.",
    ),
    method: t(
      "Use two outcomes: proceed or cancel. Multiply each future cost by its assumed probability and add. Check that both offers would deliver the same quantity and quality when proceeding. Also compare the worst cash outflow: a lower expected cost does not ensure enough cash on the payment date.",
      "Xét hai trường hợp: tiếp tục và hủy. Nhân chi phí tương lai của mỗi trường hợp với xác suất giả định rồi cộng lại. Kiểm tra hai phương án có cùng số lượng và chất lượng nếu tiếp tục. So cả khoản phải chi lớn nhất: chi phí kỳ vọng thấp hơn không bảo đảm có đủ tiền đúng ngày trả.",
    ),
    worked: t(
      "A fixed order costs 42 million VND whether the campaign proceeds or cancels. A flexible order costs 48 if it proceeds or 6 if it cancels. At a 25% chance of canceling, expected flexible cost is 0.75 × 48 + 0.25 × 6 = 37.5 million. It saves 4.5 in expectation, but needs 6 more if the campaign proceeds.",
      "Đơn không hủy được tốn 42 triệu đồng dù chiến dịch tiếp tục hay dừng. Đơn linh hoạt tốn 48 triệu nếu tiếp tục và 6 triệu nếu hủy. Với xác suất hủy 25%, chi phí kỳ vọng của đơn linh hoạt là 0,75 × 48 + 0,25 × 6 = 37,5 triệu. Bình quân theo xác suất thì tiết kiệm 4,5 triệu, nhưng nếu tiếp tục sẽ phải trả thêm 6 triệu.",
    ),
    variationTitle: t(
      "Find the switching point",
      "Tìm xác suất làm hai phương án ngang nhau",
    ),
    variation: t(
      "The flexible offer costs 48 − 42p in expectation. It equals 42 at p = 1/7, about 14.3%. Treat a probability estimate below and above that point separately, rather than presenting a forecast as a certainty.",
      "Chi phí kỳ vọng của đơn linh hoạt là 48 − 42p. Hai bên ngang nhau khi p = 1/7, khoảng 14,3%. Hãy xét cả phương án xác suất thấp hơn và cao hơn mốc đó, không coi ước lượng là điều chắc chắn.",
    ),
    practice: [
      t(
        "Fixed cost is 30 million VND in either outcome. Flexible cost is 36 on success, 4 on cancellation. Calculate the break-even chance of cancellation and compare at 25%.",
        "Đơn cố định tốn 30 triệu đồng trong cả hai trường hợp. Đơn linh hoạt tốn 36 triệu nếu tiếp tục và 4 triệu nếu hủy. Tìm xác suất hủy làm hai chi phí ngang nhau rồi so tại 25%.",
      ),
      t(
        "Set 36 − 32p = 30, so p = 18.75%. At 25% the flexible expected cost is 28 million, two less than fixed. Check separately that the campaign can pay 36 if it continues.",
        "Giải 36 − 32p = 30 được p = 18,75%. Tại 25%, chi phí kỳ vọng của đơn linh hoạt là 28 triệu, ít hơn 2 triệu. Vẫn cần kiểm tra khả năng trả 36 triệu nếu tiếp tục.",
      ),
    ],
    check: [
      t(
        "In million VND: fixed costs 26; flexible costs 34 if the project continues and 2 if it cancels. Cancellation chance is 25%. Which assessment is correct?",
        "Đơn vị: triệu đồng. Đơn cố định tốn 26; đơn linh hoạt tốn 34 nếu tiếp tục và 2 nếu hủy. Xác suất hủy 25%. Nhận định nào đúng?",
      ),
      t(
        "Both have expected cost 26, but continuing needs more cash under flexible terms.",
        "Cùng có chi phí kỳ vọng 26 triệu, nhưng đơn linh hoạt cần nhiều tiền hơn nếu tiếp tục.",
      ),
      t(
        "The flexible expected cost is 2, the cancellation payment.",
        "Chi phí kỳ vọng của đơn linh hoạt là 2 triệu, bằng phí hủy.",
      ),
      t(
        "The fixed cost becomes payable only if the project continues.",
        "Chỉ phải trả 26 triệu của đơn cố định nếu tiếp tục.",
      ),
    ],
  }),
  transfer({
    key: "judge-a-prelaunch-signal-without-counting-a-sale",
    title: t(
      "Distinguish willingness to pay from attention",
      "Phân biệt mức sẵn lòng trả với sự quan tâm",
    ),
    minutes: 24,
    concept: t(
      "A signal is informative when it costs something that differs across interested and uninterested people. A refundable reservation may screen more than a click but less than a settled payment. Participation in a voluntary test is selective: its conversion rate is not necessarily the conversion rate for the whole audience.",
      "Một tín hiệu giúp phân biệt người thực sự quan tâm khi hành động đó đòi hỏi một khoản chi hoặc công sức mà không phải ai cũng sẵn lòng bỏ ra. Đặt chỗ có thể hoàn tiền thường cho biết nhiều hơn lượt nhấp, nhưng chưa bằng khoản đã thanh toán. Người tự chọn tham gia thử nghiệm có thể khác số đông, nên tỷ lệ mua của họ chưa chắc áp dụng được cho toàn bộ người xem.",
    ),
    method: t(
      "Write a funnel with distinct eligible people, reservations and settled orders. State the denominator for each ratio and report it at a fixed cutoff. Treat conversion and audience reach as different indicators: recruiting additional low-intent visitors may raise orders while lowering conversion.",
      "Lập phễu gồm số người thuộc phạm vi, số người giữ chỗ và số đơn đã thanh toán, không đếm trùng. Ghi mẫu số cho từng tỷ lệ tại cùng mốc chốt. Đừng đánh đồng tỷ lệ chuyển đổi với lượng người tiếp cận: thêm người chỉ xem qua có thể làm số đơn tăng mà tỷ lệ mua giảm.",
    ),
    worked: t(
      "Of 120 invited people, 40 reserve and 18 pay for one unit each. Reservation is 40/120; conversion among reservations is 18/40 = 45%; conversion per invite is 18/120 = 15%. Budget for 18 settled sales, not 40. Another cohort with 200 invites and 22 payers adds sales but converts only 11% of invites.",
      "Trong 120 người được mời, 40 giữ chỗ và 18 người thanh toán, mỗi người một bộ. Tỷ lệ giữ chỗ là 40/120; tỷ lệ thanh toán trong nhóm giữ chỗ là 18/40 = 45%; trên số người được mời là 18/120 = 15%. Lập ngân sách từ 18 đơn đã thu, không phải 40 lượt giữ chỗ. Nhóm khác có 200 người được mời và 22 người mua: số đơn cao hơn nhưng tỷ lệ chỉ 11%.",
    ),
    variationTitle: t(
      "Changing a commitment changes the test",
      "Đổi điều kiện đặt chỗ là đã đổi phép thử",
    ),
    variation: t(
      "If reservations become nonrefundable in the second test, lower participation could reflect greater commitment, different visitors, or both. Randomly offer the two terms to comparable visitors if the question is about the effect of the terms.",
      "Nếu lần thử thứ hai không hoàn tiền giữ chỗ, số người tham gia ít hơn có thể do cam kết cao hơn, nhóm người xem khác đi, hoặc cả hai. Nếu muốn đo tác động của điều khoản, hãy phân ngẫu nhiên hai điều khoản cho những người xem tương đương.",
    ),
    practice: [
      t(
        "An A/B test randomly invites 100 people in each group. A has 50 reservations and 20 paid; B has 30 reservations and 18 paid. Which group is higher on payment per invite and on payment per reservation?",
        "Thử nghiệm phân ngẫu nhiên 100 người vào mỗi nhóm. A có 50 giữ chỗ, 20 thanh toán; B có 30 giữ chỗ, 18 thanh toán. Nhóm nào có tỷ lệ thanh toán trên người được mời cao hơn? Nhóm nào cao hơn trên người giữ chỗ?",
      ),
      t(
        "A is higher per invitation (20% vs 18%), B per reservation (60% vs 40%). The randomized comparison uses invites, not the selected group that reserved.",
        "A cao hơn trên số người được mời (20% so với 18%); B cao hơn trên số người giữ chỗ (60% so với 40%). So tác động theo phân nhóm ban đầu, không chỉ so những người đã tự chọn giữ chỗ.",
      ),
    ],
    check: [
      t(
        "There are 80 invitees, 24 refundable reservations, and 12 paid orders. Which number measures payment per invite?",
        "Có 80 người được mời, 24 lượt giữ chỗ được hoàn tiền và 12 đơn đã trả. Tỷ lệ thanh toán trên số người được mời là bao nhiêu?",
      ),
      t("12/80 = 15%.", "12/80 = 15%."),
      t("12/24 = 50%.", "12/24 = 50%."),
      t("24/80 = 30%.", "24/80 = 30%."),
    ],
  }),
];
