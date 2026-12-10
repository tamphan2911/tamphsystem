import { crowdLesson, crowdPractice, t } from "./model";

export const authorityWorkshopFile =
  crowdPractice + "/payout-authority-and-reserves.csv";

export const readingAuthorityWorkshop = crowdLesson({
  key: "review-payout-requests-against-cash-and-remaining-authority",
  title: t(
    "Decide what can go into the next payout batch",
    "Quyết định khoản nào đủ điều kiện vào đợt chi tiếp theo",
  ),
  concept: t(
    "A case can have plenty of cash and still lack authority. Another can have valid approval but need extra cash reserved for a dispute. A useful payout report shows the failing condition and the evidence needed to correct it. It does not silently reduce a request to a ceiling.",
    "Hồ sơ có thể đủ tiền mà chưa đủ thẩm quyền chi. Hồ sơ khác có phê duyệt đúng nhưng phải giữ thêm tiền cho tranh chấp. Báo cáo chi tiền phải ghi điều kiện nào chưa đạt và cần chứng từ gì để xử lý. Không tự giảm số xin chi xuống mức tối đa rồi chuyển.",
  ),
  method: t(
    "Open the original [payout authority CSV](" +
      authorityWorkshopFile +
      "). Each line is an independent campaign at 16:00; there is no transfer between campaigns. Amounts are million VND. B is available cash at the cutoff after earlier payouts and amounts already queued for transfer; F–H are the obligation cap, earlier completed payments and active commitments. The cash in B already excludes those committed amounts, so H is used for the authority calculation only. C and D are two unpaid reserve lists, E their verified overlap. I contains the new request, J and K the current and approved revisions, and L whether routine checks pass (1 means pass). The exercise does not permit partial transfers of the current request. An operator still needs to send any case that passes; none has been paid.",
    "Mở [CSV hạn mức và khoản phải giữ](" +
      authorityWorkshopFile +
      "). Mỗi dòng là một chiến dịch riêng lúc 16:00; không lấy tiền chiến dịch này bù cho chiến dịch khác. Đơn vị: triệu đồng. B là tiền còn dùng được tại giờ chốt, đã trừ các khoản trả trước đó và số đang dành cho lệnh chờ chuyển. F–H là mức chi được duyệt cho nghĩa vụ, số đã trả xong và số cam kết còn hiệu lực chưa trả xong. B đã loại số đang cam kết đó nên H chỉ dùng để tính hạn mức. C và D là hai danh sách cần giữ tiền chưa trả; E là phần trùng đã xác minh. I là số xin chi mới; J và K là bản hiện hành và bản đã duyệt; L cho biết các kiểm tra thường lệ đạt hay chưa (1 là đạt). Bài này không cho chuyển một phần yêu cầu hiện hành. Hồ sơ đạt vẫn phải được gửi qua bước chuyển tiền; chưa hồ sơ nào đã chi.",
  ),
  worked: t(
    "With the header in row 1, calculate combined reserve in M2 with =C2+D2-E2, cash ceiling in N2 with =MAX(0,B2-M2), and authority remaining in O2 with =MAX(0,F2-G2-H2). Check the inputs first: overlap must be no more than either reserve, and approved payments must not already exceed the cap. In P2 use =IF(AND(I2<=N2,I2<=O2,J2=K2,L2=1),I2,0) for the amount eligible for the next batch. Copy down and add a note for each failed check, not just the first one. Mesa reserves 26, has a cash ceiling of 68 and authority remaining of 31. Its current revision is approved, routine checks pass, and the full 30 can go into the proposed batch.",
    "Với dòng 1 làm tiêu đề, ở M2 tính tổng còn phải giữ bằng =C2+D2-E2, ở N2 tính mức tiền tối đa có thể dùng bằng =MAX(0,B2-M2) và ở O2 tính hạn mức còn lại bằng =MAX(0,F2-G2-H2). Kiểm tra đầu vào trước: phần trùng không được lớn hơn bất kỳ danh sách dự trù nào; các khoản đã duyệt không được vượt hạn mức. Ở P2 dùng =IF(AND(I2<=N2,I2<=O2,J2=K2,L2=1),I2,0) để xác định số đủ điều kiện vào đợt tới. Sao chép công thức xuống và ghi từng lý do không đạt, không chỉ lý do đầu. Mesa phải giữ 26, còn tối đa 68 tiền có thể dùng và còn 31 hạn mức. Bản hiện hành đã duyệt, kiểm tra thường lệ đạt, nên có thể đưa cả 30 vào đợt đề xuất.",
  ),
  variationTitle: t(
    "New evidence changes one constraint at a time",
    "Chứng từ mới làm thay đổi từng điều kiện cụ thể",
  ),
  variation: t(
    "Suppose Pine proves a further 5 of overlap, increasing its verified overlap from 6 to 11. Its reserve falls from 26 to 21, and the cash ceiling rises from 30 to 35. This now fits its full request of 35, so the batch would rise to 65. As a separate change from the original data, suppose Loom's 12 commitment is canceled before transfer, with the funds still at Foundry and approval for the underlying obligation remaining valid. B rises from 75 to 87 and H falls from 12 to 0. Cash ceiling rises to 63 and remaining authority to 33. Its 25 can now join Mesa's 30, for a batch of 55 in that separate scenario.",
    "Giả sử Pine xác minh thêm 5 trùng nhau, nâng phần trùng đã có chứng từ từ 6 lên 11. Số cần giữ giảm từ 26 xuống 21, nên mức tiền có thể dùng tăng từ 30 lên 35. Đã đủ cho yêu cầu 35, tổng đợt sẽ tăng lên 65. Thử riêng từ dữ liệu gốc: lệnh 12 của Loom được xác nhận hủy trước khi chuyển, tiền vẫn ở Foundry và phê duyệt cho nghĩa vụ gốc còn hiệu lực. B tăng từ 75 lên 87, H giảm từ 12 về 0. Mức tiền có thể dùng tăng lên 63, hạn mức còn lại lên 33. Khi đó 25 của Loom có thể đi cùng 30 của Mesa, tổng 55 trong kịch bản riêng này.",
  ),
  practice: [
    t(
      "Apply the original data. For Pine, Loom, Clay and Reed, show reserve, cash ceiling, authority remaining and the exact failed condition. Recommend one specific item of evidence or follow-up for each. Report the batch as eligible, not paid.",
      "Dùng dữ liệu ban đầu. Với Pine, Loom, Clay và Reed, ghi số cần giữ, mức tiền có thể dùng, hạn mức còn lại và đúng điều kiện chưa đạt. Nêu một chứng từ hoặc bước xử lý cụ thể cho mỗi hồ sơ. Báo số đủ điều kiện đưa vào đợt, không báo là đã trả.",
    ),
    t(
      "Pine has 26 / 30 / 70: cash is 5 below the 35 request, so verify the reserve records. Loom has 24 / 51 / 21: authority is 4 below the 25 request, so check the active commitment or obtain revised authority. Clay has 17 / 61 / 42: revision 7 does not match approved revision 6; obtain a new decision. Reed has 13 / 54 / 42: routine checks are not complete; inspect which item is outstanding and verify it. Only Mesa is eligible, for 30 total. Preserve all four holds and their reasons.",
      "Pine có 26 / 30 / 70: tiền còn dùng thấp hơn yêu cầu 35 đúng 5 triệu, cần kiểm tra chứng từ các khoản phải giữ. Loom có 24 / 51 / 21: hạn mức thấp hơn yêu cầu 25 đúng 4 triệu, cần xác minh lệnh còn hiệu lực hoặc xin duyệt lại hạn mức. Clay có 17 / 61 / 42: bản 7 khác bản 6 đã duyệt, cần duyệt bản mới. Reed có 13 / 54 / 42: chưa đạt kiểm tra thường lệ, cần tìm bước còn thiếu rồi xác minh. Chỉ Mesa đủ điều kiện, tổng 30. Giữ cả bốn hồ sơ đang dừng cùng lý do.",
    ),
  ],
  check: [
    t(
      "Why is Clay held even though its amount fits cash and remaining authority?",
      "Vì sao Clay vẫn bị giữ dù số tiền nằm trong cả hạn mức và số dư dùng được?",
    ),
    t(
      "The current revision does not match the approved revision.",
      "Bản hiện hành không trùng bản đã duyệt.",
    ),
    t(
      "A negative balance prevents the payment.",
      "Số dư âm nên không thể chi.",
    ),
    t(
      "The current request automatically releases any dispute reserve.",
      "Yêu cầu hiện hành tự động giải phóng tiền đang giữ vì tranh chấp.",
    ),
  ],
  minutes: 49,
  workshop: true,
});
