import { corporateFinanceId } from "./textbook";

export const financeCapstoneId = `${corporateFinanceId}-capstone`;

export const financeCapstoneCase = {
  machine: 210,
  workingCapital: 20,
  years: 3,
  tax: 0.2,
  rate: 0.1,
  pretaxSavings: 95,
  lostContribution: 12,
  disposalPrice: 30,
  disposalBasis: 0,
  cash: 134,
  reserve: 30,
  equityBeforeIssue: 450,
  equityPrice: 5,
  grossDebt: 135,
  debtFee: 0.04,
  monthlyRate: 0.01,
  grossEquity: 142,
  equityFee: 0.02,
  monthlyCash: [12, 10, 24],
  principal: [0, 18, 0],
  deferredCollection: 25,
  revisedSavings: 89,
} as const;

export const corporateFinanceCapstone = {
  id: financeCapstoneId,
  type: "PROJECT" as const,
  title: "Capstone: Decide whether and how to fund an equipment project",
  titleVi: "Bài tổng hợp: Có nên đầu tư thiết bị và dùng nguồn vốn nào?",
  estimatedMinutes: 120,
  content: `## Decision file: An Phu Packing

A fictional packer can keep its current process or install a machine today. Compare install minus keep. Unless stated otherwise, money is in **millions of VND**; share prices are in thousands of VND and share counts in thousands. Ignore any taxes or fees not stated here. The tax and financing assumptions are for teaching only.

| Ref. | Project evidence | Amount or timing |
| --- | --- | --- |
| P1 | Installed cost; beginning operating working capital | 210 and 20, both today |
| P2 | Cash cost savings before tax; lost contribution on existing orders | 95 and 12, each year |
| P3 | Depreciation and useful life | 70 a year for 3 years; zero remaining tax basis |
| P4 | End of year 3 net working capital recovery and gross sale price | 20 and 30 |
| P5 | Project discount rate; tax rate | 10% and 20% |

Assume P2 cash and operating taxes occur at each year-end. The firm can use the depreciation tax effect when modeled. Tax the disposal gain at P5's tax rate. No operating or exit flows occur after year 3. Use P5 as the given project hurdle before financing and **do not** subtract financing interest or principal in the operating NPV. For the fee-adjusted comparison, treat each stated upfront issue fee as an incremental time-zero cost with no tax effect. Hold the project hurdle fixed in this teaching comparison; the data do not support valuing any additional financing effects.

## Funding and the first three months

The company has **134** of available cash immediately before paying P1 and a minimum cash reserve of **30**, including at time zero. It receives gross proceeds and pays fees immediately. Compare the two mutually exclusive offers; no other funding is available. Existing equity is valued at 450 before the issue, with 90 thousand ordinary shares. Equity subscribers buy at 5 thousand VND per new share; compute ownership using shares issued on gross proceeds, not the net cash after fees.

| Ref. | Financing offer | Terms |
| --- | --- | --- |
| F1 | Bank term debt | Gross 135; upfront fee 4% of gross; monthly interest 1% of opening principal |
| F2 | New common equity | Gross 142; upfront fee 2%; no payments to new owners in the first three months |
| F3 | F1 principal repayment | 18 at the end of month 2 only; remaining debt is due later, outside this cash schedule |

For months 1–3, the existing business generates cash after its other operating needs and prior obligations of **12, 10, and 24** respectively, before interest and principal on F1. None of P2 or P4 is collected within these three months. For this cash schedule assume no incremental interest tax saving is collected within the three months. Interest and principal are paid at month-end after the net cash for that month; the reserve is tested at those dates and at time zero. In a timing stress, move **25** of existing-business receipts from month 2 to month 3. Do not change total receipts, existing-business operating sales, or the project's annual operating cash flows because of this timing change. In a separate economic stress, replace P2's annual savings of 95 with **89**, keeping all else fixed; do not mix this change into the timing test.

## Prepare your recommendation

1. Build the incremental project cash flows. Show each annual EBIT, operating tax and cash flow, and distinguish sale proceeds after tax and working capital recovery from recurring cash. Discount the timeline and show the base and economic-stress NPVs before financing. Explain when the recommendation reverses.
2. For each offer, reconcile gross proceeds, fees and net funding. Calculate time-zero cash after P1 and operating NPV less the offer's upfront fee. For F2, show the new investor ownership share. Explain why the proposal with more time-zero cash does not necessarily add more operating value.
3. Under F1 and F2, roll forward cash and outstanding new debt for months 1–3 in both the base and timing stress. Report the lowest cash, first reserve breach if any, and minimum incremental cash needed at the breach date to meet the reserve. Explain why recovering the collection in month 3 does not cure a month-2 breach in retrospect.
4. Recommend one financing offer or defer. Identify what must be confirmed before authorization, including the risk of an NPV very close to zero after fees. Show which conclusion depends on the annual savings forecast and which depends on collection timing. Do not claim this three-month schedule proves the firm can repay the rest of the loan later.

::reading-answer
After building your own schedules, check these intermediate amounts: P1 uses 230 today, annual depreciation is 70, and cash from the year-3 disposal after tax is 24. F1 draws 135 in principal even though the fee reduces the cash received. F2 issues 28.4 thousand shares. These checks do not give the NPVs or the reserve result.
::end-reading-answer

## Submit

Submit two PDFs: an **investment decision brief** of up to two pages and a **valuation and liquidity appendix**. The brief states the decision, timing and approval conditions. The appendix shows dates, named assumptions, signed cash flows, discount factors and reconciled debt/cash under both collection cases. Calculations may be handwritten or prepared in a spreadsheet; show enough intermediate work to reproduce the answer.`,
  contentVi: `## Hồ sơ quyết định: Cơ sở đóng gói An Phú

Cơ sở giả định có thể giữ quy trình hiện tại hoặc lắp máy hôm nay. Lấy phương án lắp máy trừ phương án giữ nguyên. Nếu không ghi khác, tiền tính bằng **triệu đồng**; giá cổ phiếu tính bằng nghìn đồng, số cổ phiếu tính bằng nghìn cổ phiếu. Bỏ qua thuế và phí không được nêu. Các giả định về thuế và tài trợ chỉ dùng trong bài học.

| Mã | Dữ kiện dự án | Số tiền hoặc thời điểm |
| --- | --- | --- |
| P1 | Chi phí mua và lắp máy; vốn lưu động hoạt động ban đầu | 210 và 20, đều chi hôm nay |
| P2 | Tiết kiệm chi phí bằng tiền trước thuế; phần đóng góp bị mất ở đơn hàng hiện có | 95 và 12 mỗi năm |
| P3 | Khấu hao và thời gian sử dụng | 70 mỗi năm trong 3 năm; giá trị còn lại tính thuế bằng 0 |
| P4 | Vốn lưu động thu hồi và giá bán máy trước thuế cuối năm 3 | 20 và 30 |
| P5 | Tỷ lệ chiết khấu dự án; thuế suất | 10% và 20% |

Giả định các khoản tiền ở P2 và thuế hoạt động phát sinh cuối mỗi năm. Doanh nghiệp sử dụng được phần giảm thuế do khấu hao ngay trong kỳ. Tính thuế trên lãi bán máy theo P5. Sau năm 3 không có dòng tiền hoạt động hay thanh lý. Dùng tỷ lệ chiết khấu dự án ở P5 trước tài trợ, **không** trừ lãi vay hay trả gốc khi tính NPV hoạt động. Để so sau phí, ghi phí huy động tăng thêm một lần tại kỳ 0, không tính ảnh hưởng thuế. Giữ nguyên tỷ lệ chiết khấu trong phép so sánh này vì chưa đủ dữ kiện định giá các tác động tài trợ khác.

## Nguồn vốn và ba tháng đầu

Ngay trước khi chi P1, doanh nghiệp có **134** tiền dùng được, cần giữ dự trữ tối thiểu **30**, kể cả tại kỳ 0. Vốn và phí đều phát sinh ngay. So hai phương án loại trừ nhau; không có nguồn khác. Vốn cổ phần hiện có trị giá 450 trước phát hành, gồm 90 nghìn cổ phiếu thường. Cổ đông mới mua giá 5 nghìn đồng mỗi cổ phiếu; tính tỷ lệ sở hữu từ số cổ phiếu phát hành theo tiền huy động gộp, không lấy tiền ròng sau phí.

| Mã | Phương án tài trợ | Điều khoản |
| --- | --- | --- |
| F1 | Vay có kỳ hạn | Vay gộp 135; phí ban đầu 4% số vay; lãi tháng 1% dư nợ gốc đầu tháng |
| F2 | Phát hành cổ phiếu thường | Huy động gộp 142; phí 2%; không chi trả cho cổ đông mới trong ba tháng đầu |
| F3 | Trả gốc F1 | Trả 18 cuối tháng 2; phần gốc còn lại đến hạn sau giai đoạn dự báo này |

Trong tháng 1–3, hoạt động đang có tạo dòng tiền lần lượt **12, 10 và 24**, đã trừ các nhu cầu vận hành và nghĩa vụ cũ nhưng chưa trả lãi hay gốc F1. Chưa thu được khoản nào từ P2 hoặc P4 trong ba tháng. Không tính tiền giảm thuế do lãi vay trong ba tháng này. Trả lãi và gốc vào cuối tháng sau dòng tiền ròng trong tháng; kiểm tra dự trữ tại mốc đó và kỳ 0. Trong tình huống thu chậm, chuyển **25** tiền thu của hoạt động đang có từ tháng 2 sang tháng 3. Không đổi tổng tiền thu, doanh số đang có hay dòng tiền hoạt động hằng năm của dự án vì thay đổi lịch thu này. Trong một tình huống kinh tế riêng, thay số tiết kiệm hằng năm 95 ở P2 bằng **89** và giữ các yếu tố khác; không gộp thay đổi này vào phép thử thu chậm.

## Lập khuyến nghị

1. Lập dòng tiền tăng thêm của dự án. Trình bày EBIT, thuế hoạt động và dòng tiền từng năm; tách tiền bán sau thuế và vốn lưu động thu hồi khỏi dòng tiền thường xuyên. Chiết khấu và tính NPV trước tài trợ ở phương án cơ sở và tình huống kinh tế xấu hơn. Giải thích khi nào kết luận đổi chiều.
2. Tính số huy động gộp, phí và số thực nhận của mỗi phương án. Tính tiền còn tại kỳ 0 sau P1 và NPV hoạt động trừ phí huy động ban đầu. Với F2, tính tỷ lệ sở hữu của nhà đầu tư mới. Giải thích vì sao còn nhiều tiền hơn ở kỳ 0 không có nghĩa dự án tạo thêm nhiều giá trị hoạt động hơn.
3. Với F1 và F2, lập bảng số dư tiền và dư nợ mới tháng 1–3 cho kịch bản cơ sở và thu chậm. Nêu số dư tiền thấp nhất, mốc đầu tiên không đạt dự trữ nếu có, và phải bổ sung tối thiểu bao nhiêu vào đúng mốc đó. Giải thích vì sao thu bù trong tháng 3 không xóa được việc thiếu dự trữ tháng 2.
4. Đề xuất chọn một phương án tài trợ hoặc hoãn. Nêu việc cần xác nhận trước khi duyệt, kể cả rủi ro khi NPV sau phí xấp xỉ 0. Chỉ ra kết luận nào phụ thuộc dự báo tiết kiệm, kết luận nào phụ thuộc lịch thu. Không dùng lịch ba tháng để khẳng định doanh nghiệp đủ tiền trả phần nợ gốc còn lại về sau.

::reading-answer
Chỉ mở để đối chiếu sau khi tự lập bảng: P1 cần 230 hôm nay, khấu hao 70 mỗi năm, tiền bán máy sau thuế ở năm 3 là 24. Nợ gốc F1 tăng 135 dù phí làm giảm tiền thực nhận. F2 phát hành 28,4 nghìn cổ phiếu. Các mốc này chưa cho biết NPV hay có thiếu dự trữ không.
::end-reading-answer

## Nộp bài

Nộp hai tệp PDF: **báo cáo quyết định đầu tư** (tối đa hai trang) và **phụ lục định giá và thanh khoản**. Báo cáo nêu quyết định, thời điểm và điều kiện phê duyệt. Phụ lục ghi rõ ngày, giả định, dấu của dòng tiền, hệ số chiết khấu và đối chiếu nợ, tiền trong cả hai kịch bản thu tiền. Có thể làm tay hoặc dùng bảng tính; trình bày đủ bước để giảng viên kiểm tra lại.`,
};
