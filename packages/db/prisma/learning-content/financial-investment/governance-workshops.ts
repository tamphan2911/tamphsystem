import { p } from "../textbook-path/model";

export const liquidityWorkshop = p(
  `## Check each deadline before counting afternoon cash

At 09:00 on a fictional payment day, Treasury monitors this VND portfolio. The policy requires at least **20 million VND of free cash after each scheduled payment** as well as paying every amount on time. The reserve condition holds through the first 15:00 review. Compute projected balances even if they go below zero; a negative balance represents missing funding, not permission to overdraw. All amounts are **million VND**.

| Item | Base case | Joint settlement and collateral stress |
| --- | --- | --- |
| Unrestricted, settled cash at 09:00 | 90 | 90 |
| Separate pledged cash not released today | 20 | 20 |
| Net bond-sale proceeds, after fees | +60 at 11:00 | +54 at 15:00 |
| Scheduled payment at 12:00 | −95 | −95 |
| Collateral call at 14:00 | −25 | −35 |

An authorized standby facility can send up to **65 million** of net cash at **11:30** if Treasury obtains signed approval and submits the draw before **10:30**. Amounts can be drawn in whole millions. The facility uses separate security, so the bond sale does not compete for its collateral. Ignore facility costs for this same-day projection; repayment and cost still need a separate approval check. An indicative offer from another lender has no verified availability; do not count it.

1. Prepare a cash ladder for both scenarios at 11:00, 12:00, 14:00 and 15:00, before any facility draw. Mark the earliest modeled payment shortfall and compare each post-payment balance with the buffer.
2. In stress, find the smallest draw that covers the noon payment alone, then the smallest draw that maintains the buffer after both payments. Show the new balances and whether the facility has enough capacity under the given assumptions.
3. Write the decision record: who checks settlement and draw terms, who verifies the stress, when approval must occur, and what to recheck prior to closing the incident. Explain why a positive balance at 15:00 before the draw does not solve the earlier shortfall.

::reading-answer
Do not add the 20 pledged to opening free cash or count the unverified lender. Carry the missed cash requirement forward when computing the no-draw stress column.

| Cutoff | Base free cash | Stress free cash, no draw | Stress with a 60 draw |
| --- | ---: | ---: | ---: |
| 11:00 | 150 | 90 | 90 |
| 12:00 after payment | 55 | −5 | 55 |
| 14:00 after call | 30 | −40 | 20 |
| 15:00 review | 30 | 14 | 74 |

Base meets both payments and the buffer. Stress first needs **5 million** at noon to make that payment alone. To keep the buffer, noon requires 20−(−5)=25 million and 14:00 requires 20−(−40)=**60 million**. The largest requirement determines the one draw, which leaves **5 million** of unused capacity. At 15:00, the original stress projection is positive but has neither paid on time without funding nor maintained the buffer.

Treasury should confirm the line's collateral separation, draw and repayment terms and same-day funding; Risk should independently recompute the ladder and check the reserve. Obtain authorized approval and submit before **10:30**, then verify the money at 11:30. If funding is not confirmed, escalate before noon for an authorized alternative rather than assuming an overdraft. Record payments, remaining buffer, actual proceeds and subsequent repayment or costs. Keep the original stress and the verified outcome in the incident record.
::end-reading-answer`,
  `## Kiểm tra từng hạn trả trước khi tính tiền về buổi chiều

Lúc 9 giờ trong một ngày thanh toán giả định, bộ phận ngân quỹ theo dõi danh mục bằng đồng Việt Nam. Chính sách yêu cầu trả đúng hạn và còn ít nhất **20 triệu đồng tiền có thể dùng ngay sau mỗi khoản trả**. Mức dự phòng tiếp tục áp dụng đến lần kiểm tra lúc 15 giờ. Cứ tính số dư dự kiến dù âm; số âm là khoản thiếu nguồn chứ không phải được phép chi vượt. Mọi số tiền đều tính bằng **triệu đồng**.

| Khoản mục | Kịch bản cơ sở | Căng thẳng đồng thời về thanh toán và ký quỹ |
| --- | --- | --- |
| Tiền đã về, không bị hạn chế lúc 9 giờ | 90 | 90 |
| Tiền đã cầm cố riêng, hôm nay không giải chấp | 20 | 20 |
| Tiền bán trái phiếu thu ròng sau phí | +60 lúc 11 giờ | +54 lúc 15 giờ |
| Khoản phải trả lúc 12 giờ | −95 | −95 |
| Khoản gọi ký quỹ lúc 14 giờ | −25 | −35 |

Hạn mức dự phòng đã được cho phép có thể giải ngân ròng tối đa **65 triệu lúc 11 giờ 30**, nếu ngân quỹ nhận phê duyệt có chữ ký và gửi yêu cầu trước **10 giờ 30**. Chỉ rút theo số nguyên triệu đồng. Hạn mức dùng tài sản bảo đảm riêng, không trùng với trái phiếu bán. Bỏ qua chi phí vay khi tính dòng tiền trong ngày; vẫn cần kiểm tra chi phí và kế hoạch trả nợ để phê duyệt. Một bên cho vay khác chỉ báo giá tham khảo, chưa xác nhận cấp tiền; không tính nguồn đó.

1. Lập bảng thu chi của hai kịch bản tại 11 giờ, 12 giờ, 14 giờ và 15 giờ khi chưa rút hạn mức. Xác định mốc đầu tiên dự kiến thiếu tiền trả, rồi so số dư sau mỗi khoản trả với mức dự phòng.
2. Trong kịch bản căng thẳng, tìm số rút tối thiểu để chỉ trả được khoản lúc 12 giờ, rồi tìm số rút tối thiểu để còn đủ dự phòng sau cả hai khoản trả. Tính số dư mới và kiểm tra hạn mức có đủ theo giả định không.
3. Viết biên bản quyết định: ai kiểm tra tiền bán về và điều kiện rút vốn, ai kiểm tra phép tính căng thẳng, khi nào phải được duyệt và cần kiểm lại gì trước khi kết thúc xử lý. Vì sao số dư dương lúc 15 giờ trước khi rút vốn không bù được việc thiếu tiền sớm hơn?

::reading-answer
Không cộng 20 triệu đã cầm cố vào tiền đầu kỳ, cũng không tính nguồn vay chưa xác minh. Trong cột căng thẳng chưa rút vốn, giữ phần thiếu từ mốc trước để tính tiếp.

| Mốc kiểm tra | Tiền tự do cơ sở | Tiền tự do khi căng thẳng, chưa rút | Tiền khi căng thẳng, rút 60 |
| --- | ---: | ---: | ---: |
| 11 giờ | 150 | 90 | 90 |
| 12 giờ, sau khoản thanh toán | 55 | −5 | 55 |
| 14 giờ, sau khoản ký quỹ | 30 | −40 | 20 |
| 15 giờ, lần kiểm tra cuối | 30 | 14 | 74 |

Kịch bản cơ sở trả đủ hai khoản và vẫn đạt dự phòng. Trong căng thẳng, cần thêm **5 triệu** để chỉ trả được khoản lúc 12 giờ. Để giữ dự phòng, mốc 12 giờ cần 20−(−5)=25 triệu; mốc 14 giờ cần 20−(−40)=**60 triệu**. Chọn số lớn hơn cho một lần rút, còn **5 triệu** hạn mức chưa dùng. Lúc 15 giờ, dự báo căng thẳng ban đầu dương nhưng không có nguồn bù thì đã không thể trả đúng hạn và không đạt dự phòng.

Ngân quỹ cần xác nhận tài sản bảo đảm không trùng, điều kiện rút và trả nợ, cùng khả năng giải ngân đúng ngày. Bộ phận rủi ro kiểm lại bảng và mức dự phòng một cách độc lập. Xin người có thẩm quyền duyệt và gửi yêu cầu trước **10 giờ 30**, rồi xác nhận tiền về lúc 11 giờ 30. Nếu chưa xác nhận được, báo cấp có thẩm quyền chọn phương án khác trước 12 giờ, không giả định được chi vượt. Ghi số tiền đã trả, dự phòng còn lại, tiền bán thực nhận và kế hoạch trả nợ hoặc chi phí sau đó. Lưu cả kịch bản ban đầu và kết quả đã kiểm tra.
::end-reading-answer`,
);

export const committeePractice = p(
  `## Write the committee decision without altering the historical benchmark

A fictional endowment committee is meeting on day D. Its approved VND policy uses a 60% inclusive stock ceiling and a **20 million VND free-cash reserve after payments**. Published performance already shows a **1.20-percentage-point quarterly lag** against the approved total-return benchmark. The sponsor confirms an additional contractual payout at the same cutoff as the existing payment on day D+5. A member who would receive a placement fee proposes parking cash in another fund. Its documented redemption timetable means a sale today would not provide cash until day D+8. Meanwhile, one stale equity price means today's plausible stock-weight range is **59.4%–62.1%**; no value in that range is yet confirmed for the policy test.

| D+5 amounts (million VND) | Base projection | Stress projection |
| --- | ---: | ---: |
| Unrestricted, settled cash expected before payment with no new action | 126 | 108 |
| Existing payout | 90 | 90 |
| Confirmed new payout | 45 | 45 |
| Minimum reserve after payment | 20 | 20 |

Today's internal fallback for an unresolved hard-limit observation is to stop new stock orders that would increase exposure, ask Risk for independent marks by close, and notify the chair if the result is still unverified then. Treasury must present verified funding options by D+1; the committee can meet that day. No other funding or exception has been approved.

1. Calculate the original and revised D+5 cash after payments in both scenarios. Distinguish payment gaps from reserve gaps and quantify the minimum additional timely funding under each stress assumption.
2. Write a four-part decision note: the immediate liquidity action, treatment of the weight observation, handling of the member's incentive and fund proposal, and what warrants formal policy review. Assign owners and deadlines in your note. Do not claim that an approved source exists.
3. Say how you would retain the historical performance report, evaluate an eventual revised benchmark and close the incident.

::reading-answer
Use the same cutoff for all entries. No cash from the proposed vehicle at D+8 belongs in the D+5 calculation.

| D+5 result (million VND) | Base | Stress |
| --- | ---: | ---: |
| Original cash after payout of 90 | 36 | 18 |
| Original reserve shortfall | 0 | 2 |
| Revised cash after payout of 135 | −9 | −27 |
| Revised payment gap | 9 | 27 |
| Additional cash to pay and keep 20 reserve | 29 | 47 |

**Decision note.** Treasury must bring executable sources to the committee by D+1, sized to deliver **47 million VND in stress** before D+5 after relevant costs. Check dates, authority, price and any collateral claims; if none suffices, escalate for a permitted funding response rather than treating future money as available. Risk logs the equity reading as unverified, stops orders increasing stock exposure under the fallback, and gets independent marks by close or alerts the chair. If verified over 60%, open the policy cure process; do not call the range itself a confirmed breach.

The member should disclose the placement fee prominently and step out of the decision under the committee's conflict controls. Obtain independent review of cost, suitability and terms; reject the fund as a D+5 solution because it cannot provide proceeds by that cutoff. The new verified payout warrants a review of the liquidity reserve and, if the circumstances persist or change risk capacity, the long-term allocation. It does not itself approve a new target.

Keep the **1.20-point lag** and the original comparator. Investigate its drivers without substituting a more flattering benchmark. If later policy changes require a new comparator, document the justification, approval and effective date and label the transition. Close the incident only after confirming dated funding, actual payments and the required reserve, and verifying or separately tracking resolution of the weight issue. Keep the estimates, decisions and actual outcomes for review.
::end-reading-answer`,
  `## Lập quyết định cho ủy ban mà không thay chuẩn của kỳ đã qua

Ủy ban của một quỹ tài trợ giả định họp ngày D. Chính sách bằng đồng Việt Nam đặt trần cổ phiếu 60%, chấp nhận đúng 60%, và yêu cầu **giữ 20 triệu đồng tiền có thể dùng ngay sau các khoản trả**. Báo cáo đã công bố cho thấy danh mục **kém chuẩn 1,20 điểm phần trăm trong quý** so với chuẩn tỷ suất toàn phần đã duyệt. Bên tài trợ xác nhận thêm một khoản phải chi theo hợp đồng, cùng hạn với khoản cũ vào ngày D+5. Một thành viên sẽ nhận phí nếu đưa vốn vào một quỹ khác đang đề xuất gửi tiền vào đó. Lịch mua lại chứng chỉ quỹ ghi rõ nếu yêu cầu rút trong ngày thì đến D+8 mới nhận tiền. Đồng thời, một giá cổ phiếu cũ làm tỷ trọng hôm nay chỉ ước trong khoảng **59,4%–62,1%**; chưa có con số nào được xác nhận để kiểm tra trần.

| Số tiền trước hạn D+5 (triệu đồng) | Dự báo cơ sở | Dự báo căng thẳng |
| --- | ---: | ---: |
| Tiền dự kiến đã về và không bị hạn chế ngay trước khi trả, nếu không làm gì thêm | 126 | 108 |
| Khoản chi ban đầu | 90 | 90 |
| Khoản chi mới đã xác nhận | 45 | 45 |
| Mức dự phòng tối thiểu sau khi trả | 20 | 20 |

Cách xử lý dự phòng trong ngày khi chưa xác minh được giới hạn cứng là ngừng lệnh mới làm tăng tỷ trọng cổ phiếu, yêu cầu bộ phận rủi ro lấy giá độc lập trước cuối ngày, và báo chủ tịch nếu đến lúc đó vẫn chưa rõ. Bộ phận ngân quỹ phải trình nguồn tiền đã xác minh chậm nhất ngày D+1; ủy ban có thể họp hôm ấy. Chưa phê duyệt thêm nguồn vốn hay ngoại lệ nào.

1. Tính số dư D+5 sau khoản chi ban đầu và sau khi có thêm khoản chi mới, cho cả hai kịch bản. Tách khoản thiếu để trả khỏi khoản thiếu so với dự phòng. Tính số tiền bổ sung tối thiểu phải về đúng hạn trong mỗi kịch bản.
2. Viết biên bản bốn phần: xử lý thanh khoản trước mắt, xử lý tỷ trọng chưa xác minh, xử lý lợi ích của thành viên và đề xuất quỹ, và căn cứ rà soát chính sách. Nêu ai chịu trách nhiệm và khi nào phải làm. Không khẳng định đã có nguồn được phê duyệt.
3. Nêu cách lưu báo cáo kết quả cũ, đánh giá chuẩn mới nếu chính sách sau này thay đổi, và điều kiện kết thúc xử lý.

::reading-answer
Dùng cùng một hạn cho mọi dòng. Không tính tiền dự kiến nhận từ quỹ vào D+8 vào phép tính D+5.

| Kết quả D+5 (triệu đồng) | Cơ sở | Căng thẳng |
| --- | ---: | ---: |
| Số dư sau khoản chi ban đầu 90 | 36 | 18 |
| Phần thiếu so với dự phòng ban đầu | 0 | 2 |
| Số dư sau khi tổng chi tăng lên 135 | −9 | −27 |
| Phần thiếu để trả đủ theo lịch mới | 9 | 27 |
| Tiền cần thêm để trả đủ và còn dự phòng 20 | 29 | 47 |

**Biên bản quyết định.** Ngân quỹ phải trình nguồn có thể thực hiện cho ủy ban chậm nhất D+1, đủ đem về **47 triệu đồng trong căng thẳng** trước hạn D+5 sau khi tính chi phí liên quan. Kiểm tra lịch tiền về, quyền quyết định, giá và ràng buộc bảo đảm. Nếu chưa có nguồn đủ, báo người có thẩm quyền chọn biện pháp được phép, không coi tiền về sau là có sẵn. Bộ phận rủi ro ghi tỷ trọng chưa xác minh, ngừng lệnh làm tăng tỷ trọng theo quy định dự phòng, lấy giá độc lập trước cuối ngày hoặc báo chủ tịch. Nếu xác nhận vượt 60%, bắt đầu xử lý theo chính sách; không coi cả khoảng ước tính là vi phạm đã xác nhận.

Thành viên phải công bố rõ khoản phí được hưởng và rút khỏi việc xét quyết định theo quy định kiểm soát xung đột. Giao cho người độc lập xem phí, điều kiện và mức độ phù hợp; loại quỹ khỏi phương án D+5 vì không nhận được tiền đúng hạn. Khoản chi mới đã xác nhận là căn cứ xem lại dự phòng và, nếu hoàn cảnh thay đổi lâu dài hoặc ảnh hưởng khả năng chịu rủi ro, xem lại cả phân bổ dài hạn. Nó không tự thay mục tiêu đã duyệt.

Giữ nguyên báo cáo **kém chuẩn 1,20 điểm** và chuẩn cũ. Phân tích nguyên nhân, không chọn chuẩn dễ vượt hơn. Nếu chính sách sau này cần chuẩn khác, ghi lý do, phê duyệt và ngày hiệu lực, rồi chú thích giai đoạn chuyển tiếp. Chỉ kết thúc xử lý khi đã xác nhận nguồn về đúng hạn, khoản tiền đã trả và mức dự phòng; kiểm tra xong tỷ trọng hoặc tiếp tục theo dõi riêng cho tới khi xử lý. Lưu bản dự tính, quyết định và thực tế để đối chiếu.
::end-reading-answer`,
);
