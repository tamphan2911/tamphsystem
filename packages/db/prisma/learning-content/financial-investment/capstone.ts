import { financialInvestmentId } from "./textbook";

export const investmentCapstoneId = `${financialInvestmentId}-capstone`;

export const investmentCapstone = {
  id: investmentCapstoneId,
  type: "PROJECT" as const,
  title: "Capstone: Defend a portfolio and reconcile its results",
  titleVi: "Bài tổng hợp: Đề xuất danh mục và đối chiếu kết quả đầu tư",
  estimatedMinutes: 120,
  content: `## Decision file: Minh An endowment

Prepare a committee memo on day D for a fictional VND portfolio. All inputs are below; no outside quotes or real trade are needed. Use the historical quarter to explain what happened, then make a distinct forward-looking decision with today's **1,000 million VND**. Do not change the prior benchmark to match your recommendation.

| Prior quarter, no flows or interim trading | Actual opening weight | Benchmark opening weight | Actual total return | Benchmark sleeve total return |
| --- | ---: | ---: | ---: | ---: |
| Stocks | 58% | 55% | 6.00% | 5.40% |
| Bonds | 37% | 40% | 2.10% | 1.60% |
| Cash | 5% | 5% | 0.70% | 0.70% |

The prior-quarter management fee was **0.15% of that quarter's starting value**, charged at the end and excluded from sleeve returns. The benchmark did not pay this fee. Use one-period arithmetic Brinson–Fachler with interaction separate. Do not apply the historical fee again to today's proceeds.

| Suggested allocation at D | Stocks | Bonds | Free reserve | One-time implementation cost (million VND) |
| --- | ---: | ---: | ---: | ---: |
| A | 58% | 32% | 10% | 0.6 |
| B | 53% | 32% | 15% | 1.0 |
| C | 47% | 33% | 20% | 1.6 |
| One-year expected sleeve return | 8.50% | 4.70% | 2.50% | |
| Base scenario price shock | −16% | −5.50% | 0% | |
| Adverse scenario price shock | −20% | −9.00% | 0% | |

Weights apply to starting NAV before paying the one-time cost, which comes out of the free reserve immediately. Do not add sale proceeds or unsettled contributions. A confirmed **120 million VND payment is due at noon on D+5**, and at least **20 million VND** must remain afterward. Reserve cash is the only funding available by that cutoff. The committee screens using **at least 6.10% expected one-year return before the specified implementation cost** and **at most 14.00% loss under the adverse price shock before that cost**. Report the cost-inclusive figures separately as sensitivities to paying the stated cost, using starting NAV. For this static comparison, adjust only for the explicit outlay; ignore foregone interest on spent cash. The prospective return screen is a no-flow estimate on opening exposures, not an actual return after the D+5 withdrawal. No other fees or taxes apply.

## Build the evidence before writing the memo

1. Reconcile the historical quarter: absolute contribution by sleeve, portfolio and benchmark total returns, allocation, pure selection and interaction. Bridge relative return before and after the fee. Express gaps in percentage points and preserve the historical benchmark. One quarter cannot establish skill.
2. At D, test each candidate against all three gates. Show expected return, base and adverse loss, fees in points of starting NAV, and reserve at noon after implementation cost and payment. Distinguish screening values before fees from the cost-inclusive estimates. Give numerical reasons for excluding candidates. Explain why cash and risk cannot be inferred from mean return alone.
3. Recheck the preferred candidate if **12 million of its reserve is unexpectedly restricted until D+6**, without changing other assumptions. Quantify additional usable cash required by D+5. Specify a funding verification deadline, risk owner and approval authority. A committee member would receive a placement fee from the proposed reserve provider. Explain how to disclose and handle that incentive independently of the numerical recommendation.
4. Recommend one candidate conditionally, or postpone if verified prerequisites are not met. Give two measurable follow-up triggers and a change in the investor's circumstances that could justify policy review, distinct from fixing a breach. Explain one limitation of the stress or attribution model.

::reading-answer
Open only to check your setup. The payment and required reserve add to **140 million VND**. For the prior quarter, the stock contribution before the management fee is **3.48 percentage points**. Neither check identifies the preferred candidate or gives the full attribution.
::end-reading-answer

## Submit

Submit two separate PDFs: a **portfolio committee memo** (up to two pages) and an **allocation and attribution appendix**. The memo records your decision, owner, timing and evidence that would change it. The appendix labels historical and prospective inputs separately and includes formulas, units and intermediate results so an instructor can reproduce the recommendation. Calculate by hand or in a spreadsheet.`,
  contentVi: `## Hồ sơ quyết định: Quỹ tài trợ Minh An

Bạn lập báo cáo cho ủy ban vào ngày D về một danh mục giả định bằng đồng Việt Nam. Đề đã cho đủ dữ liệu, không cần lấy giá bên ngoài hay giao dịch thật. Trước tiên giải thích kết quả quý trước. Sau đó lập quyết định riêng cho **1.000 triệu đồng** hiện có. Không đổi chuẩn quý trước để phù hợp với phương án mới.

| Quý trước, không có dòng tiền hay giao dịch giữa kỳ | Tỷ trọng thực tế đầu quý | Tỷ trọng chuẩn đầu quý | Tỷ suất toàn phần thực tế | Tỷ suất toàn phần của nhóm trong chuẩn |
| --- | ---: | ---: | ---: | ---: |
| Cổ phiếu | 58% | 55% | 6,00% | 5,40% |
| Trái phiếu | 37% | 40% | 2,10% | 1,60% |
| Tiền mặt | 5% | 5% | 0,70% | 0,70% |

Quý trước, danh mục trả phí quản lý cuối quý bằng **0,15% giá trị đầu quý**. Phí chưa nằm trong tỷ suất từng nhóm; chuẩn không trả phí này. Dùng Brinson–Fachler số học cho một kỳ, tách riêng tương tác. Không trừ lại phí quý trước vào tiền hiện tại.

| Phương án ngày D | Cổ phiếu | Trái phiếu | Tiền dự phòng dùng ngay | Chi phí triển khai một lần (triệu đồng) |
| --- | ---: | ---: | ---: | ---: |
| A | 58% | 32% | 10% | 0,6 |
| B | 53% | 32% | 15% | 1,0 |
| C | 47% | 33% | 20% | 1,6 |
| Tỷ suất kỳ vọng một năm của từng nhóm | 8,50% | 4,70% | 2,50% | |
| Biến động giá trong kịch bản cơ sở | −16% | −5,50% | 0% | |
| Biến động giá trong kịch bản bất lợi | −20% | −9,00% | 0% | |

Áp tỷ trọng lên NAV đầu kỳ trước khi trả chi phí triển khai một lần; khoản này trừ ngay vào tiền dự phòng. Không cộng tiền bán hay khoản nộp chưa về. Khoản phải chi **120 triệu đồng đã xác nhận đến hạn lúc 12 giờ ngày D+5**; sau khi trả phải còn ít nhất **20 triệu đồng**. Chỉ tiền dự phòng dùng được trước hạn. Ủy ban sàng lọc theo **tỷ suất kỳ vọng một năm ít nhất 6,10% trước chi phí triển khai** và **lỗ tối đa 14,00% trong cú sốc bất lợi, cũng trước chi phí đó**. Báo riêng mức thay đổi khi tính chi phí trên NAV đầu kỳ. Trong phép so tĩnh này, chỉ trừ số tiền thực trả, không tính tiền lãi có thể thu nếu chưa chi. Tỷ suất sàng lọc là ước tính theo tỷ trọng đầu kỳ, chưa tính dòng tiền, không phải tỷ suất thực tế sau khoản rút D+5. Không tính phí hay thuế khác.

## Lập bảng và kiểm tra trước khi viết báo cáo

1. Đối chiếu quý trước: đóng góp tuyệt đối của từng nhóm, tỷ suất toàn danh mục và chuẩn, hiệu ứng phân bổ, lựa chọn chưa gộp tương tác và tương tác. Tính chênh lệch trước và sau phí theo điểm phần trăm, giữ nguyên chuẩn cũ. Một quý chưa đủ để kết luận về năng lực.
2. Tại ngày D, kiểm tra từng phương án theo đủ ba điều kiện. Trình bày tỷ suất kỳ vọng, mức lỗ cơ sở và bất lợi, chi phí quy ra điểm trên NAV đầu kỳ, và số tiền còn đúng hạn sau chi phí và khoản chi. Tách kết quả sàng lọc trước phí khỏi số đã tính phí. Dùng số cụ thể để giải thích phương án bị loại. Nêu vì sao không thể suy khả năng chi trả hay mức lỗ chỉ từ tỷ suất kỳ vọng.
3. Kiểm tra phương án ưu tiên nếu **12 triệu tiền dự phòng bất ngờ bị giữ tới ngày D+6**, các giả định khác không đổi. Tính số tiền cần bổ sung trước hạn D+5. Nêu hạn xác minh nguồn, người theo dõi rủi ro và thẩm quyền phê duyệt. Một thành viên được nhà cung cấp phương án dự phòng trả phí giới thiệu. Trình bày cách công bố và xử lý lợi ích đó, tách khỏi khuyến nghị dựa trên số liệu.
4. Khuyến nghị có điều kiện cho một phương án, hoặc hoãn nếu chưa đủ điều kiện đã xác minh. Nêu hai dấu hiệu có thể đo để xem lại quyết định. Nêu thay đổi nào của chủ vốn đáng để rà soát chính sách, khác với việc khắc phục một lần vi phạm. Giải thích một giới hạn của mô hình thử sức chịu đựng hoặc phân tích chênh lệch.

::reading-answer
Chỉ mở để kiểm tra cách lập bảng. Tổng tiền phải trả và giữ lại là **140 triệu đồng**. Ở quý trước, cổ phiếu đóng góp **3,48 điểm phần trăm** vào tỷ suất trước phí quản lý. Hai mốc này chưa cho biết nên chọn phương án nào và chưa phải toàn bộ lời giải.
::end-reading-answer

## Nộp bài

Nộp hai tệp PDF riêng: **báo cáo danh mục cho ủy ban** (tối đa hai trang) và **phụ lục phân bổ và đối chiếu hiệu quả**. Báo cáo ghi quyết định, người phụ trách, thời hạn và bằng chứng có thể làm thay đổi quyết định. Phụ lục tách dữ liệu quá khứ khỏi giả định tương lai, ghi công thức, đơn vị và kết quả trung gian để giảng viên tính lại được. Có thể tính tay hoặc dùng bảng tính.`,
};
