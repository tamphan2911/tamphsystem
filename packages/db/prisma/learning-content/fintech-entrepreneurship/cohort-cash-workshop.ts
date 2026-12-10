import { fintechLesson, fintechPractice, t } from "./model";

export const cohortCashWorkshop = fintechLesson({
  key: "compare-cohort-payback-and-cash-floor-on-the-same-roster",
  title: t(
    "Workshop: A cohort can pay back and still strain cash",
    "Thực hành: Đã thu hồi theo đóng góp nhưng vẫn căng tiền mặt",
  ),
  concept: t(
    "A cohort can deliver enough contribution to cover acquisition spending before the venture has actually collected enough cash. A cash floor tests the entire timing path, not whether closing cash is positive eventually. Making both schedules traceable helps the team ask for a specific collection or capacity change rather than simply picking the larger margin.",
    "Một nhóm có thể tạo đủ đóng góp bù chi tìm khách trước khi doanh nghiệp thực thu đủ tiền. Mức dự phòng dùng để kiểm cả lịch thu chi, không chỉ việc sau cùng số dư có dương. Lập được hai lịch để đối chiếu lại sẽ giúp nhóm yêu cầu thay đổi cụ thể về thu tiền hoặc công suất, thay vì chỉ chọn biên lớn hơn.",
  ),
  method: t(
    "Keep the original acquired customer group isolated. For each month calculate earned net service revenue, subtract the related delivery cost, and accumulate contribution from month zero. Separately accumulate receipts minus refunds actually paid and delivery and acquisition cash outlays. Add a stated opening cash balance only when checking the reserve. Exclude earlier customer groups and investment proceeds.",
    "Chỉ theo dõi nhóm khách mới của chính đợt này. Mỗi tháng, tính doanh thu dịch vụ thuần đã tạo ra, trừ chi phục vụ liên quan rồi cộng dồn từ tháng 0. Tính riêng tiền thực thu trừ hoàn đã chi, chi phục vụ và tiền tìm khách. Chỉ cộng số dư đầu kỳ đã nêu khi kiểm dự phòng. Không đưa nhóm khách trước hoặc tiền rót vốn vào phép tính.",
  ),
  worked: t(
    "In a small example, opening cash is 3 million VND and the minimum is 2 million. Acquisition initially uses 600,000. Month one earns 900,000 before 500,000 of delivery costs, but the invoice does not clear that month. Cash closes at 1.9 million, below the floor. When the 900,000 arrives next month, the month-one breach remains part of the history.",
    "Ví dụ nhỏ có 3 triệu đồng đầu kỳ, cần giữ ít nhất 2 triệu. Chi tìm khách ngay 600.000. Tháng một tạo doanh thu 900.000 trước 500.000 chi phục vụ, nhưng khách chưa trả tháng đó. Số dư chỉ 1,9 triệu, dưới dự phòng. Khi 900.000 vào tháng sau, vẫn phải giữ việc đã thiếu tại tháng một trong ghi chép.",
  ),
  variation: t(
    "If the customer prepays part of a scheduled invoice, move the cash receipt to its confirmed date without also counting it on the original date. Under these assumptions that does not change when service is earned. Check refund terms separately.",
    "Nếu khách trả trước một phần hóa đơn, chuyển khoản thu sang ngày đã xác nhận và không tính lại ở ngày cũ. Theo giả định bài, việc đó không làm đổi kỳ tạo doanh thu dịch vụ. Kiểm riêng điều kiện hoàn.",
  ),
  practice: [
    t(
      `Open [two synthetic cohort ledgers](${fintechPractice}/cohort-cash.csv). Treat the two plans as independent choices with starting unrestricted cash of 2,500,000 VND each and a minimum of 1,000,000 at every month-end, including month 0. All columns ending in \`_vnd\` use VND. Month 0 records acquisition paid before serving; month 4 records any remaining collection, with no new service. In this exercise delivered active accounts produce earned revenue even with later invoiced payment; the month-1 active roster is the initial billable cohort for each plan. Net earned revenue = active × list price − discounts − earned refunds; direct delivery cost is also paid in that service month. Collections are gross of cash refunds shown separately. For each plan, show monthly contribution and cash closings, the first month cumulative contribution covers acquisition, and the first month cumulative net cohort cash including acquisition is nonnegative. Keep opening cash out of the payback test. Find each lowest cash balance. Then test a confirmed 300,000 VND partial collection shifted from invoice month 2 to month 1, with no other changes; what does it fix and what does it leave unchanged?`,
      `Mở [hai sổ theo nhóm khách giả lập](${fintechPractice}/cohort-cash.csv). Xét hai gói riêng, mỗi gói có đầu kỳ 2.500.000 đồng dùng được và phải giữ ít nhất 1.000.000 cuối mọi tháng, kể cả tháng 0. Các cột kết thúc bằng \`_vnd\` tính bằng đồng. Tháng 0 ghi chi tìm khách trước khi phục vụ; tháng 4 chỉ ghi tiền còn thu, không phục vụ thêm. Trong bài, tài khoản đang dùng được phục vụ làm phát sinh doanh thu dù tiền hóa đơn về sau; số đang dùng tháng 1 là nhóm ban đầu được tính tiền của từng gói. Doanh thu đã tạo ra sau giảm và hoàn = số đang dùng × giá niêm yết − giảm giá − khoản hoàn của kỳ dịch vụ; chi trực tiếp được trả ngay trong tháng phục vụ. Tiền thực thu ghi trước khi trừ khoản hoàn đã chi ở cột riêng. Với mỗi gói, lập đóng góp và số dư từng tháng, tìm tháng đầu đóng góp lũy kế đủ bù chi tìm khách, và tháng đầu tiền ròng lũy kế của nhóm sau chi tìm khách không âm. Không cộng số dư đầu vào phép thử thu hồi. Tìm số dư thấp nhất. Sau đó chuyển 300.000 đồng tiền hóa đơn đã xác nhận từ tháng 2 về tháng 1, không đổi gì khác. Việc đó sửa được gì và không đổi gì?`,
    ),
    t(
      "Direct contribution in months 1–3: 1,100,000; 760,000; 720,000 VND. Invoice contribution: 1,080,000; 705,000; 810,000. Direct contribution payback is month 2; invoice is month 1. Cash payback including acquisition is month 2 for direct and month 3 for invoice. Direct closings for months 0–4: 1,300,000; 2,400,000; 3,160,000; 3,880,000; 3,880,000. The minimum is 1,300,000 in month 0. Invoice closings: 1,600,000; 760,000; 1,945,000; 2,755,000; 4,195,000. It misses the reserve by 240,000 in month 1. Moving the 300,000 forward raises month 1 to 1,060,000; month 2 onward and both payback months for the invoice plan stay unchanged. The original invoice plan is not viable on the stated monthly reserve without a verified timing fix. Even the revised schedule needs the exact due dates checked inside the month.",
      "Đóng góp gói thu trực tiếp tháng 1–3: 1.100.000; 760.000; 720.000 đồng. Gói hóa đơn: 1.080.000; 705.000; 810.000. Theo đóng góp, gói trực tiếp thu hồi tháng 2, gói hóa đơn tháng 1. Theo tiền ròng đã trừ chi tìm khách, gói trực tiếp thu hồi tháng 2, gói hóa đơn tháng 3. Số dư gói trực tiếp tháng 0–4: 1.300.000; 2.400.000; 3.160.000; 3.880.000; 3.880.000. Thấp nhất 1.300.000 ở tháng 0. Gói hóa đơn: 1.600.000; 760.000; 1.945.000; 2.755.000; 4.195.000. Tháng 1 thiếu dự phòng 240.000. Chuyển 300.000 về sớm làm tháng 1 lên 1.060.000; từ tháng 2 trở đi và hai mốc thu hồi của gói hóa đơn không đổi. Lịch hóa đơn ban đầu không đạt dự phòng cuối tháng nếu chưa xác minh được cách dời tiền. Cả lịch đã sửa cũng cần kiểm ngày đến hạn trong tháng.",
    ),
  ],
  check: [
    t(
      "One plan recovers acquisition on an earned basis in month one but misses its month-one cash reserve. What should the team do?",
      "Một gói bù được chi tìm khách theo đóng góp ở tháng một nhưng thiếu dự phòng tiền trong tháng đó. Nhóm nên làm gì?",
    ),
    t(
      "Report both outcomes and verify a timing change before relying on the plan.",
      "Báo cả hai kết quả và xác minh việc đổi lịch thu chi trước khi dựa vào gói.",
    ),
    t(
      "Treat the reserve as met because the earned payback occurred.",
      "Coi dự phòng đã đủ vì thu hồi theo đóng góp đã xảy ra.",
    ),
    t(
      "Count the same later receipt twice to fund the early gap.",
      "Tính cùng khoản thu về sau hai lần để bù thiếu sớm.",
    ),
  ],
  explanation: t(
    "The cash path determines whether the reserve holds. An earned-margin result cannot make money available at an earlier date.",
    "Lịch tiền quyết định có đủ dự phòng không. Biên đóng góp đã tạo ra không làm tiền có sẵn ở ngày sớm hơn.",
  ),
  minutes: 37,
  workshop: true,
});
