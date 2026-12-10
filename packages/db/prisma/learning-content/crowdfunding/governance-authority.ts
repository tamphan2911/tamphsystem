import { crowdLesson, t } from "./model";

export const readingApprovalRevision = crowdLesson({
  key: "bind-a-payout-approval-to-the-reviewed-revision",
  title: t(
    "Check that approval covers the request about to be paid",
    "Kiểm tra phê duyệt có đúng với yêu cầu sắp chi",
  ),
  concept: t(
    "Approval applies to the details a reviewer saw. If a material field changes after review, the approval is still part of the audit record, but it no longer permits the new payment.",
    "Phê duyệt chỉ có giá trị với nội dung người duyệt đã xem. Nếu một thông tin quan trọng đổi sau khi duyệt, bản duyệt cũ vẫn phải lưu, nhưng không dùng để chi theo nội dung mới.",
  ),
  method: t(
    "For the fictional Foundry policy, treat campaign, destination and amount as material. Give each request revision its own number. Compare the current revision with the approval before authorizing an outgoing payment. A new review is required after any material change, even if an edit reduces the amount.",
    "Theo quy chế giả định của Foundry, mã chiến dịch, tài khoản nhận và số tiền là thông tin quan trọng. Đánh số từng phiên bản yêu cầu. Trước khi lệnh chi được phép thực hiện, so phiên bản hiện tại với phiên bản đã duyệt. Thay đổi một mục quan trọng thì phải duyệt lại, kể cả sửa theo hướng giảm tiền.",
  ),
  worked: t(
    "At 10:00, the reviewer clears revision 4: VND 36 million to the workshop's verified account ending 074. At 10:12, the organizer reduces the request to 31 million. It becomes revision 5. The account check still relates to the same destination, but the payout approval belongs to revision 4. At 10:15 record 31 as requested, zero as authorized for revision 5, and retain the prior approval. At 11:00 a new independent review authorizes revision 5; now 31 can be queued if all other controls pass.",
    "Lúc 10 giờ, người duyệt chấp nhận bản 4: chuyển 36 triệu đồng vào tài khoản đã xác minh của xưởng, có ba số cuối là 074. Lúc 10:12, bên tổ chức giảm yêu cầu xuống 31 triệu, thành bản 5. Xác minh tài khoản vẫn đúng với nơi nhận đó, nhưng phê duyệt chi thuộc bản 4. Lúc 10:15, ghi bản 5 xin 31 triệu, chưa được phép chi đồng nào, đồng thời lưu phê duyệt cũ. Lúc 11 giờ có người độc lập duyệt bản 5; khi đó mới được đưa 31 triệu vào hàng chờ nếu các kiểm tra khác đều đạt.",
  ),
  variationTitle: t(
    "Not every edit changes the payment instruction",
    "Không phải sửa chỗ nào cũng làm đổi yêu cầu chi",
  ),
  variation: t(
    "A support worker fixes a typo in an internal case note, without changing the instructions or evidence. Under this exercise's rule, keep the note history but do not invalidate the instruction approval. If an edit changes a material fact or the evidence used to approve it, send the case back for review.",
    "Nhân viên hỗ trợ sửa lỗi gõ trong ghi chú nội bộ nhưng không đổi nội dung lệnh hoặc chứng từ. Theo quy tắc bài này, lưu lịch sử ghi chú nhưng không hủy hiệu lực bản duyệt lệnh chi. Nếu sửa thông tin quan trọng hoặc chứng từ làm căn cứ duyệt thì chuyển hồ sơ về xét lại.",
  ),
  practice: [
    t(
      "A ledger shows 24 approved for revision 7 and 18 requested on revision 8. The destination is unchanged and there has been no outgoing payment. Report the requested, authorized and paid amounts for revision 8.",
      "Sổ ghi 24 đã duyệt cho bản 7 và 18 đang xin ở bản 8. Tài khoản nhận giữ nguyên, chưa chuyển khoản nào. Báo số xin chi, số được phép chi và số đã chi của bản 8.",
    ),
    t(
      "Requested is 18; authorized is zero for revision 8; paid is zero. Leave revision 7 visible as an earlier decision, not a second claim on cash.",
      "Số xin chi là 18; bản 8 chưa có khoản được phép chi và chưa có khoản thực chi. Giữ bản 7 để tra lại quyết định cũ, không tính thành một yêu cầu chi song song.",
    ),
  ],
  check: [
    t(
      "Does a lower amount automatically inherit prior approval in this exercise?",
      "Trong bài này, giảm số tiền có làm phê duyệt cũ tự động còn hiệu lực không?",
    ),
    t(
      "No. The reviewer must approve the current material revision.",
      "Không. Người duyệt phải xét phiên bản hiện hành đã đổi thông tin quan trọng.",
    ),
    t(
      "Yes, if the campaign has spare cash.",
      "Có, miễn chiến dịch còn dư tiền.",
    ),
    t(
      "Yes, because only destination changes are material.",
      "Có, vì chỉ đổi tài khoản nhận mới quan trọng.",
    ),
  ],
  minutes: 24,
});

export const readingApprovalHeadroom = crowdLesson({
  key: "calculate-authority-across-all-payments-on-one-obligation",
  title: t(
    "Apply an approval cap to the whole obligation",
    "Áp hạn mức phê duyệt trên toàn bộ nghĩa vụ chi",
  ),
  concept: t(
    "A limit can apply to a supplier obligation, not to each payment independently. Count all approved amounts against the same obligation, including orders in flight. Otherwise several valid-looking rows can add up to more than the authorized amount.",
    "Hạn mức có thể áp cho cả nghĩa vụ trả nhà cung cấp, không áp riêng từng lần chuyển. Cộng mọi khoản đã được duyệt cho cùng nghĩa vụ, kể cả khoản chưa chuyển xong. Nếu xem riêng từng dòng thì mỗi dòng có vẻ hợp lệ nhưng cộng lại có thể vượt số được phép.",
  ),
  method: t(
    "In this exercise, one review authorizes up to a fixed amount per supplier obligation. Subtract completed payments plus active approved but not completed payments. Count an item only once. A confirmed cancellation frees its amount only if the underlying obligation and approval are still valid.",
    "Trong bài, một lần duyệt cho phép chi tối đa một số tiền cho mỗi nghĩa vụ với nhà cung cấp. Trừ khoản đã trả xong và khoản đã duyệt còn hiệu lực nhưng chưa trả xong. Mỗi khoản chỉ tính một lần. Khoản hủy đã xác nhận chỉ trả lại hạn mức nếu nghĩa vụ và phê duyệt gốc vẫn còn hiệu lực.",
  ),
  worked: t(
    "One delivery has authority for 90 million VND. It has already used 32 paid and 24 queued under the same approval. Headroom is 90 - 32 - 24 = 34. A new request for 40 cannot be authorized in full; it exceeds headroom by 6. When the queued 24 settles, completed becomes 56 and queued becomes zero. Headroom stays 34 because the payment moved between categories without changing the total committed.",
    "Một đợt giao hàng được duyệt tối đa 90 triệu đồng. Đã trả 32 và có 24 đang chờ chuyển theo cùng phê duyệt. Hạn mức còn lại là 90 - 32 - 24 = 34. Không thể duyệt chi đủ yêu cầu mới 40 vì vượt 6. Khi khoản 24 chuyển xong, số đã trả thành 56, số chờ về 0. Hạn mức còn lại vẫn là 34 vì khoản tiền chỉ đổi nhóm chứ tổng đã cam kết không đổi.",
  ),
  variationTitle: t(
    "Canceled is different from not yet completed",
    "Đã hủy khác với chưa chuyển xong",
  ),
  variation: t(
    "Instead suppose the 24 instruction is confirmed canceled before sending and no replacement is pending. With approval otherwise still valid, headroom rises to 58. If it is merely delayed, the 24 continues to use headroom.",
    "Thay vào đó, giả sử đã xác nhận hủy lệnh 24 trước khi chuyển và chưa có lệnh thay thế. Nếu phê duyệt vẫn còn hiệu lực, hạn mức còn lại tăng lên 58. Nếu chỉ chậm chuyển thì 24 vẫn chiếm hạn mức.",
  ),
  practice: [
    t(
      "An obligation has an authorized amount of 72. It shows 35 paid, 11 awaiting transfer and a 9 instruction already canceled. A new 28 request also relates to the same obligation. How much headroom is there and what must be escalated?",
      "Một nghĩa vụ được duyệt chi 72. Sổ có 35 đã trả, 11 đang chờ chuyển và một lệnh 9 đã hủy. Yêu cầu mới 28 cũng thuộc nghĩa vụ đó. Còn hạn mức bao nhiêu và điều gì cần đưa lên cấp duyệt?",
    ),
    t(
      "Headroom is 72 - 35 - 11 = 26. The new request exceeds it by 2. Seek revised authority for the full request or return it for revision under policy; do not treat the canceled 9 as another payment.",
      "Hạn mức còn 72 - 35 - 11 = 26. Đề nghị mới vượt 2. Xin xét lại thẩm quyền nếu cần chi đủ, hoặc trả hồ sơ để sửa theo quy chế; không tính lệnh 9 đã hủy như khoản chi khác.",
    ),
  ],
  check: [
    t(
      "Should clearing a previously queued payment increase available authority?",
      "Một khoản đang chờ vừa chuyển xong có làm tăng hạn mức còn lại không?",
    ),
    t(
      "No. It was already included as an active approved commitment.",
      "Không. Khoản đó đã chiếm hạn mức từ khi được duyệt và đang chờ.",
    ),
    t(
      "Yes. Every completed payment frees its full amount.",
      "Có. Chuyển xong khoản nào thì được dùng lại toàn bộ hạn mức khoản đó.",
    ),
    t(
      "Yes, but only if the supplier issues another invoice.",
      "Có, nhưng chỉ khi nhà cung cấp gửi thêm hóa đơn.",
    ),
  ],
  minutes: 27,
});

export const readingReserveOverlap = crowdLesson({
  key: "link-overlapping-claims-before-reserving-campaign-cash",
  title: t(
    "Avoid holding the same refund money twice",
    "Tránh giữ tiền hai lần cho cùng một khoản hoàn",
  ),
  concept: t(
    "Two records can refer to the same possible cash payment. A buyer complaint and an accepted refund may overlap. When they do, count the shared amount once. When the overlap is not verified, keep it visible as an open issue rather than assuming that the two items match.",
    "Hai hồ sơ có thể cùng nói đến một khoản có thể phải chi. Khiếu nại của người mua và khoản hoàn đã được chấp nhận có thể trùng một phần. Phần trùng chỉ giữ tiền một lần. Nếu chưa xác minh được có trùng không, ghi rõ còn phải đối chiếu, không tự coi chúng là một.",
  ),
  method: t(
    "Read the order ID, component and amount on each record. In the exercise, compute a combined reserve as dispute reserve plus refund reserve minus the amount demonstrated to be the same obligation. Use one cutoff and do not include refunds already posted in the starting cash.",
    "So mã đơn, khoản mục và số tiền trên từng hồ sơ. Trong bài, tổng phải giữ bằng tiền giữ cho tranh chấp cộng tiền dự trù hoàn rồi trừ phần có bằng chứng là cùng một nghĩa vụ. Dùng cùng giờ chốt và không tính khoản hoàn đã ghi giảm trong số tiền ban đầu.",
  ),
  worked: t(
    "A campaign has 74 million VND. The dispute list totals 21 and the unpaid refund list totals 13. Order evidence proves that 8 of the refund amount is already within the disputes. The combined reserve is 21 + 13 - 8 = 26. The cash ceiling before other checks is 48. Reserving 34 would unnecessarily hold 8 extra; reserving only the bigger list, 21, would fail to keep 5 for separate refunds.",
    "Chiến dịch có 74 triệu đồng. Danh sách tranh chấp cần giữ 21 và danh sách hoàn chưa trả cần giữ 13. Chứng từ theo đơn cho thấy 8 trong khoản hoàn đã nằm trong phần tranh chấp. Tổng cần giữ là 21 + 13 - 8 = 26. Trước các bước kiểm tra khác, mức có thể xét chi là 48. Giữ 34 thì giữ thừa 8; chỉ giữ theo danh sách lớn hơn là 21 thì lại thiếu 5 dành cho các khoản hoàn riêng.",
  ),
  variationTitle: t(
    "An unconfirmed match cannot justify extra cash release",
    "Chưa xác minh trùng thì không được lấy đó làm căn cứ chi thêm",
  ),
  variation: t(
    "If only 5 of the suspected overlap is verified, Foundry's conservative exercise policy subtracts 5, not 8. Reserve 29 and cap consideration at 45. Reopen the calculation when the remaining 3 is proven, not just because a deadline is approaching.",
    "Nếu mới xác minh được 5 trong phần nghi trùng thì theo quy tắc thận trọng của bài chỉ trừ 5, không trừ 8. Giữ 29 và chỉ xét chi tối đa 45. Tính lại khi xác minh được 3 còn lại, không phải chỉ vì sắp đến hạn chuyển.",
  ),
  practice: [
    t(
      "A campaign holds 96. Unposted refunds total 16 and open disputes total 18. A file identifies 6 as the same required payment across the lists. Find the combined reserve and the cash ceiling. What would happen if no overlap was proven?",
      "Chiến dịch còn 96. Khoản hoàn chưa ghi giảm là 16, tranh chấp chưa xử lý là 18. Hồ sơ xác nhận có 6 cùng chỉ một khoản phải chi ở cả hai danh sách. Tính số cần giữ và mức tiền tối đa có thể xét chi. Nếu chưa chứng minh trùng đồng nào thì sao?",
    ),
    t(
      "Reserve 28, leaving a ceiling of 68. Without documented overlap, the reserve would be 34 and the ceiling 62. A ceiling does not mean approval.",
      "Giữ 28, còn tối đa 68 để xét chi. Nếu chưa có chứng từ xác nhận trùng thì giữ 34, còn tối đa 62. Mức tối đa chưa phải phê duyệt.",
    ),
  ],
  check: [
    t(
      "What justifies subtracting an amount included in both lists?",
      "Căn cứ nào cho phép trừ một số tiền xuất hiện trong cả hai danh sách?",
    ),
    t(
      "Evidence that it is the same unpaid obligation, up to the shared amount.",
      "Chứng từ cho thấy đó là cùng một khoản chưa trả, và chỉ trừ đúng phần trùng.",
    ),
    t(
      "Both reports have the same total number of rows.",
      "Hai báo cáo có cùng số dòng.",
    ),
    t(
      "The borrower says the overall cash figure looks too low.",
      "Bên vay nói nhìn chung tiền dùng được có vẻ quá thấp.",
    ),
  ],
  minutes: 29,
});
