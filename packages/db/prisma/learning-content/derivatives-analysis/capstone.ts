import { derivativesAnalysisId } from "./textbook";

export const derivativesCapstoneId = `${derivativesAnalysisId}-capstone`;

export const derivativesCapstone = {
  id: derivativesCapstoneId,
  type: "PROJECT" as const,
  title: "Capstone: Defend a hedge under two cash deadlines",
  titleVi: "Bài tổng hợp: Đề xuất phòng hộ với hai hạn thanh toán",
  estimatedMinutes: 120,
  content: `## Decision file: Bình Minh Coffee

At 09:00 on day D a fictional processor expects to sell **140 tonnes** of coffee at 16:00 on D+2. The sales price will be that day's local spot. The committee wants **at least 2,600 million VND of net sales receipts after derivative fees or premium**, including any hedge cash received by 17:00 on D+2, but excluding starting cash and the return of initial margin. Separately, treasury begins with **132 million VND** unrestricted and must keep at least **20 million VND** free after every event. A supplier payment of **2,500 million VND** is due at 16:30 on D+2. It does not count against the sales-receipts target, but must be included in the dated cash ladder. Assume verified inflows only, and no taxes, interest or other fees.

Compare three alternatives separately: no derivative; short futures; or buy the full-volume put. No combination is authorized. Assess both early futures paths and both sale prices; scenario prices are hypothetical, not an instruction to trade.

| Item | Contract or time |
| --- | --- |
| Futures: open | D at 20.15 million VND/t; one lot covers 10 t, no more than physical tonnage |
| Futures: initial margin | 6.50 million VND/lot posted immediately; returned at 17:30 on D+2 |
| Futures: variation and close | Cash VM on D+1 at noon; close at D+2 noon at 18.70 million VND/t and settle final VM then |
| Futures: round-trip fee | 0.25 million VND/lot paid at close, after final VM |
| Put: payoff and cost | European OTC put on local cash price, covers exactly 140 t; K=19.40 million VND/t; premium 0.75 million VND/t paid at D |
| Put: settlement | Cash at 17:00 on D+2, no collateral or margin from the buyer; assume the dealer pays then |
| D+1 futures marks | 21.20 on the stress path; 19.60 on the calmer path |
| D+2 spot | 18.00 base; 17.70 weaker basis; receipt at 16:00 in either case |

VM receipts are usable immediately. All other stated inflows are unavailable before their own timestamps. The stress and calmer futures paths have the same opening and closing prices. The futures scenario and local sale price may be combined independently. There is no borrowing currently authorized.

1. State the objective, sale quantity, relevant basis definition, position signs and unhedged benchmark. Compare net sale receipts by alternative for both local prices. Show futures aggregate P&L separately from its path cash flows and track option premium and payoff separately. Explain what the put covers that the futures do not, and what the put cannot cover under the stated timing.
2. Build signed cash ladders with the operating reserve at D, D+1 noon, and D+2 noon, 16:00, 16:30, 17:00 and 17:30. Mark the first breach in each failing candidate. Compare the authorized exposure limit, the funded lot limit on the stress path, and the least lots that would meet the revenue target at each cash price. Show any cash-short or reserve-short outcome, not just the final balance. A position that cannot meet D+1 is a counterfactual at later dates.
3. If a bridge can instead be verified and approved, find the **smallest additional cash** and the **latest cutoff** needed for an alternative that meets the revenue target at both quoted spot levels while retaining the reserve. Compare a larger futures hedge with the put; state when the bridge can be repaid while preserving reserve. For this sensitivity only, the bridge has no fee and can be drawn before any one cutoff. Explain what changes if the option receipt slips to 17:15: keep the original 17:00 revenue deadline.
4. Deliver a conditional decision or recommend no trade if an approval is missing. Specify who checks amounts and deadlines, the evidence required before execution, two measurable escalation triggers, and one limitation of the supplied scenario set. Do not assume a credit line, sale or collateral ahead of its timestamp.

::reading-answer
Setup check only: the full-volume put premium is **105 million VND** at D. One futures lot needs an initial posting of **6.50 million VND** before any variation payment. These do not establish which alternative is acceptable.
::end-reading-answer

## Submit

Submit two separate PDFs: a **hedge decision memo** (up to two pages) and a **dated hedge and liquidity appendix**. Include signed calculations, explicitly labeled prices, currency and units, times, formulas and all intermediate results. The memo should stand alone; the appendix should allow another person to reproduce the recommendation. No real quotes or trades are required.`,
  contentVi: `## Hồ sơ quyết định: Cà phê Bình Minh

Lúc 09:00 ngày D, doanh nghiệp giả định dự kiến bán **140 tấn** cà phê lúc 16:00 ngày D+2 theo giá giao ngay tại địa phương. Ủy ban muốn **thu ròng ít nhất 2.600 triệu đồng sau phí giao dịch hoặc phí quyền**, tính cả tiền phòng hộ về chậm nhất lúc 17:00 ngày D+2, nhưng không tính tiền sẵn đầu kỳ hay ký quỹ được hoàn. Riêng bộ phận vốn có **132 triệu đồng** dùng ngay và phải còn ít nhất **20 triệu đồng** sau mỗi sự kiện. Hóa đơn nhà cung cấp **2.500 triệu đồng** đến hạn lúc 16:30 ngày D+2. Không trừ hóa đơn khi so mục tiêu tiền bán ròng, nhưng phải đưa vào bảng tiền theo giờ. Chỉ tính nguồn thu đã xác nhận. Bỏ qua thuế, lãi vốn và các phí khác.

So ba phương án riêng: không dùng phái sinh, bán hợp đồng tương lai, hoặc mua quyền bán bảo vệ đủ lượng. Không được kết hợp công cụ. Đánh giá cả hai đường giá tương lai và hai mức giá bán hàng. Đây là số giả định, không phải chỉ dẫn giao dịch.

| Khoản mục | Điều khoản hoặc thời điểm |
| --- | --- |
| Tương lai: mở vị thế | Ngày D, giá 20,15 triệu đồng/tấn; mỗi hợp đồng 10 tấn, không vượt lượng hàng |
| Ký quỹ ban đầu | Nộp ngay 6,50 triệu đồng/hợp đồng; hoàn lúc 17:30 ngày D+2 |
| Thanh toán biến đổi và đóng vị thế | Thanh toán biến đổi (VM) lúc 12:00 ngày D+1. Đóng vị thế lúc 12:00 ngày D+2 ở giá 18,70 triệu đồng/tấn và thanh toán VM lần cuối ngay lúc đó |
| Phí mở và đóng vị thế | Tổng cộng 0,25 triệu đồng/hợp đồng, trả sau lần thanh toán VM cuối |
| Quyền bán: phần nhận và phí | Quyền châu Âu ngoài sở, theo giá bán địa phương, đúng 140 tấn; K=19,40 triệu đồng/tấn; phí 0,75 triệu đồng/tấn trả ngày D |
| Quyền bán: trả tiền | Tiền về 17:00 ngày D+2; người mua không nộp ký quỹ hay tài sản bảo đảm; giả sử đối tác trả đúng giờ |
| Giá tương lai ngày D+1 | 21,20 trong kịch bản căng thẳng; 19,60 trong kịch bản ít căng thẳng hơn |
| Giá giao ngay ngày D+2 | 18,00 trong kịch bản cơ sở; 17,70 khi chênh lệch cơ sở yếu hơn. Cả hai trường hợp đều nhận tiền bán lúc 16:00 |

Khoản VM nhận được có thể dùng ngay. Các khoản thu khác chỉ dùng được từ giờ đã nêu. Hai diễn biến giá tương lai có cùng giá mở và đóng. Xét từng diễn biến với cả hai mức giá bán tại địa phương. Chưa có khoản vay nào được duyệt.

1. Nêu mục tiêu, lượng bán, quy ước chênh lệch cơ sở, chiều vị thế và mốc không phòng hộ. So tiền bán ròng của ba phương án ở hai mức giá. Tách lãi lỗ tổng của hợp đồng tương lai khỏi dòng tiền từng ngày, và tách riêng phí quyền với tiền nhận khi hết hạn. Quyền bán bảo vệ được rủi ro nào mà tương lai không bảo vệ hết? Theo lịch trên, nó còn không giải quyết được việc gì?
2. Lập bảng tiền có dấu và so với dự trữ ở ngày D, 12:00 ngày D+1, cùng các mốc 12:00, 16:00, 16:30, 17:00, 17:30 ngày D+2. Chỉ ra lần vi phạm đầu của từng phương án không đạt. So giới hạn số hợp đồng theo lượng hàng, số đủ tiền trên đường căng thẳng và số tối thiểu đạt mục tiêu thu ở mỗi mức giao ngay. Chỉ rõ khi không đủ tiền trả, khi trả được nhưng thiếu dự trữ; đừng chỉ báo số dư cuối cùng. Nếu thiếu tiền ngày D+1, kết quả các mốc sau của vị thế đó chỉ là giả định.
3. Nếu xác nhận và duyệt được vay cầu nối, tính **số tiền bổ sung tối thiểu** và **hạn muộn nhất** để một phương án đạt mục tiêu thu ở cả hai mức giá và giữ dự trữ. So tăng số hợp đồng tương lai với mua quyền bán; nêu khi nào có thể trả gốc mà vẫn giữ dự trữ. Riêng phép thử này giả sử vay không mất phí và có thể rút trước một mốc cần tiền. Nếu tiền quyền về lúc 17:15 thì thay đổi gì? Giữ nguyên giờ chót 17:00 của mục tiêu thu.
4. Đề xuất có điều kiện hoặc không giao dịch nếu thiếu phê duyệt. Ghi ai kiểm tra số tiền và thời hạn, cần chứng từ gì trước khi đặt lệnh, hai dấu hiệu đo được để báo cáo lại, và một giới hạn của tập kịch bản. Không đưa hạn mức, tiền bán hay ký quỹ vào bảng trước giờ có thật.

::reading-answer
Chỉ kiểm tra cách lập bảng: phí mua quyền đủ lượng là **105 triệu đồng** ngày D. Một hợp đồng tương lai cần nộp **6,50 triệu đồng** ký quỹ ban đầu trước khi có thanh toán biến đổi. Hai số này chưa đủ quyết định công cụ.
::end-reading-answer

## Nộp bài

Nộp hai tệp PDF riêng: **báo cáo quyết định phòng hộ** (tối đa hai trang) và **phụ lục phòng hộ và thanh khoản theo giờ**. Ghi đủ dòng tiền có dấu, giá, đồng tiền, đơn vị, giờ, công thức và kết quả trung gian. Báo cáo có thể đọc riêng; phụ lục phải đủ để người khác kiểm tra lại đề xuất. Không cần dùng báo giá hay lệnh thật.`,
};
