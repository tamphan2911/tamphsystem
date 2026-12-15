# Storefront Systems and Digital Payments / Hệ thống gian hàng và thanh toán số

Draft for author review. Main text: Gitman et al., [Introduction to Business](https://openstax.org/details/books/introduction-business), 2018, Ch. 13, chiefly §§13.1 and 13.3; add §13.5 in the separate defensive-controls section. For Vietnamese checkout obligations use [Law 122/2025/QH15](https://congbao.chinhphu.vn/van-ban/luat-so-122-2025-qh15-468683/61714.htm), Arts. 11–13, effective 1 July 2026, and the applicable implementation text. No real payment processing or customer records.

## Opening Lesson (EN): One checkout, three records

A storefront represents the offer, accepts an order, and makes the terms recoverable. It connects to a separate payment provider and may connect to a fulfillment system. These are not one ledger. The order contains the commercial promise and the frozen line prices, charges and policy version. A payment attempt records that a provider was asked to process funds; depending on the rail, authorization may reserve funds, capture requests the transfer, and settlement is the later movement into the merchant's payout balance or bank. A shipment records what physically happened to the parcel. Multiple attempts and parcels can belong to one order, and a payout may aggregate many captures and subtract fees or refunds. Acknowledging one event does not prove the others.

The order total visible before submission should match the version later used to answer disputes. Article 12(1) sets key pre-order disclosures, including the payable amount broken into components; Article 12(2) concerns the ability to review and change the specified items before ordering, and Article 12(3) concerns continued access after ordering. The design implication is versioned evidence: if shipping changes from VND 25,000 to VND 35,000, retain the terms the buyer accepted, not only today's catalog. Treat delayed or duplicate status notifications as facts to reconcile against an authoritative provider record. A duplicate message with the same payment reference does not justify issuing a second shipment or refund.

| Record | Key | What it proves | What it does not prove |
| --- | --- | --- | --- |
| Accepted order | Order ID and version | Agreed charge and items | Cash in the bank |
| Provider event | Provider payment ID and event ID | Provider's state on that event | Handed over to carrier |
| Settlement detail | Payout ID and line reference | Provider included matched net amount | Receipt before checking the bank |
| Shipment | Tracking or shipment ID | Documented logistics state | Payment captured |

**Worked example.** In a fictional Hue store, order A is captured for VND 400,000, with VND 12,000 deducted and no reversals. The provider's payout line is VND 388,000. A second message for the same capture has identical event ID and amount; it does not create VND 776,000. Only when the deposit agrees with the matched payout group and the timing is consistent do we mark the payout reconciled. An order active in a fulfillment queue is not enough evidence to update payment state.

**Practice.** A single payout includes two fully captured orders of VND 280,000 and VND 320,000. The provider withheld VND 18,000 total fees and processed a VND 50,000 partial refund. The bank statement shows VND 482,000. The first order also received the same capture event twice. Calculate the expected payout and quantify the exception. Which records should you retrieve before marking it reconciled?

<details><summary>Check the solution</summary>

Expected payout = 280,000 + 320,000 − 18,000 − 50,000 = VND 532,000. Actual cash is lower by VND 50,000. Do not deduct the same refund again just because the difference looks familiar. Match capture IDs, verify the repeated event ID is a duplicate, check refund reference and posting date, and compare provider payout lines with the bank settlement date and reference. Hold the exception until the provider's evidence explains whether a separate line, a different batch or an additional adjustment caused it.

</details>

## Bài Mở Đầu (VI): Một lượt đặt hàng, ba nhóm hồ sơ

Gian hàng trình bày chào bán, nhận đơn và giữ điều khoản để khách và người phụ trách có thể tra lại. Gian hàng kết nối với đơn vị thanh toán và có thể kết nối với đơn vị giao nhận. Ba nhóm hồ sơ này không phải một sổ duy nhất. Hồ sơ đơn chứa cam kết bán hàng và bản chốt của từng dòng giá, phí và điều khoản. Hồ sơ thanh toán ghi từng lần hệ thống yêu cầu xử lý tiền. Tùy phương thức, bước chấp thuận có thể giữ chỗ số tiền, bước thu tiền là yêu cầu chuyển số tiền đã được chấp thuận, còn quyết toán là tiền được ghi vào đợt chi trả hoặc chuyển về ngân hàng người bán. Hồ sơ giao nhận ghi sự kiện thực tế của kiện hàng. Một đơn có thể có nhiều lần thanh toán và nhiều kiện. Một đợt chi trả có thể gom nhiều khoản thu rồi trừ phí, tiền hoàn. Biết một sự kiện không chứng minh những việc còn lại đã xong.

Tổng tiền trước khi gửi đơn cần khớp với bản được dùng khi giải quyết tranh chấp. Khoản 1 Điều 12 quy định nội dung trước khi đặt, gồm khoản phải trả tách theo từng mục; khoản 2 yêu cầu có cơ chế rà và sửa các nội dung được nêu tại khoản này; khoản 3 nói về khả năng tiếp tục xem điều khoản sau khi đặt. Vì thế cần lưu theo phiên bản: nếu phí giao đổi từ 25.000 lên 35.000 đồng thì phải giữ căn cứ khách đã chấp nhận, không chỉ nhìn danh mục hiện tại. Thông báo trạng thái đến chậm hoặc lặp lại phải được đối chiếu với hồ sơ gốc của đơn vị thanh toán. Một thông báo trùng mã không phải lý do giao hoặc hoàn hai lần.

| Hồ sơ | Mã đối chiếu | Chứng minh gì? | Chưa chứng minh gì? |
| --- | --- | --- | --- |
| Đơn đã nhận | Mã đơn và phiên bản | Khoản tiền và hàng đã thống nhất | Tiền đã về ngân hàng |
| Sự kiện thanh toán | Mã thanh toán và mã sự kiện | Trạng thái do đơn vị thanh toán báo | Đã bàn giao hãng vận chuyển |
| Chi tiết chi trả | Mã đợt và tham chiếu từng dòng | Khoản thuần có trong đợt nào | Đã nhận tiền nếu chưa xem sao kê |
| Giao nhận | Mã theo dõi hoặc mã kiện | Trạng thái logistics có ghi nhận | Đã thu được tiền |

**Ví dụ.** Một cửa hàng giả định ở Huế thu 400.000 đồng cho đơn A, bị trừ 12.000 đồng phí và không có khoản đảo. Dòng chi trả là 388.000 đồng. Thông báo thứ hai trùng cả mã thu và số tiền không làm khoản chi trả thành 776.000 đồng. Chỉ đánh dấu đối soát xong khi tiền ngân hàng khớp đợt đã ghép và không vướng ngày hạch toán. Đơn đang chờ đóng gói không đủ bằng chứng để cập nhật đã thu tiền.

**Bài tập.** Một đợt chi trả gồm hai đơn đã thu đủ, 280.000 và 320.000 đồng. Đơn vị thanh toán giữ 18.000 đồng tổng phí và xử lý hoàn một phần 50.000 đồng. Sao kê báo nhận 482.000 đồng. Sự kiện thu đơn đầu được gửi hai lần cùng mã. Tính khoản dự kiến, mức chênh lệch và nêu hồ sơ phải tra trước khi đánh dấu đã khớp.

<details><summary>Mở lời giải để đối chiếu</summary>

Dự kiến nhận 280.000 + 320.000 − 18.000 − 50.000 = 532.000 đồng. Tiền thực nhận thấp hơn 50.000 đồng. Không được tự trừ lại tiền hoàn chỉ vì chênh lệch bằng đúng số đó. Ghép mã từng khoản thu, kiểm tra sự kiện gửi lại đúng là bản trùng, đối chiếu mã và ngày ghi khoản hoàn, rồi ghép từng dòng chi trả với tham chiếu và ngày trên sao kê. Giữ trạng thái ngoại lệ đến khi biết nguyên nhân do dòng khác, đợt khác hay điều chỉnh bổ sung.

</details>
