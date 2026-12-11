import { p } from "../textbook-path/model";

export const policyWorkshop = p(
  `## Decision date: 31 March 2025

The fictional Lotus Scholarship Fund starts with **1,200 million VND**. It must pay 180 million at the end of June; money in the cash bucket is available by then. The committee does not want to rely on selling stocks or bonds for that payment. All assets below are eligible. Compare target weights on the decision date, before withdrawals; the expected-return and stress tests use a separate, simplified one-year scenario with no external flows. Do not infer a probability from the stress case.

| Sleeve | Expected one-year nominal total return | One-year stress return | Policy target A | Proposal B |
| --- | ---: | ---: | ---: | ---: |
| Domestic equity | 9% | −18% | 35% | 55% |
| Domestic bonds | 5% | −4% | 45% | 35% |
| VND cash | 3% | 0% | 20% | 10% |

The hypothetical policy requires **at least 6% expected nominal return before fees**, at least 180 million in cash at the decision date, and a **loss no greater than 10%** under the stated one-year scenario. Expected return is not a guarantee. For the later benchmark measurement, the three sleeve indexes return **8%, 2.5%, and 1%**, respectively, in the same quarter, all as VND total returns. In that quarter the implemented portfolio earns 4.60% before fees, calculated separately. Use the policy weights from A fixed at the start of the quarter; there are no external flows or intra-quarter benchmark trades in the calculation.

1. Convert both cash weights into VND and test the June payment constraint. Compute the expected and stress returns separately. Mark every condition that each proposal passes or fails.
2. Write a decision of no more than five sentences. State which proposal is feasible under these assumptions, which facts must be recorded, and whether either proposal is assured to fund future years.
3. Compute the quarter's policy-benchmark return and the portfolio's gross excess return in percentage points. Explain why that difference is not evidence that the manager will beat the benchmark next quarter.

::reading-answer
| Result | A | B |
| --- | ---: | ---: |
| Cash (million VND) | 240 | 120 |
| Expected return | 6.00% | 7.00% |
| Stress return | −8.10% | −11.30% |

A clears the three tests, with 60 million cash above the June payment. B clears the return target but is 60 million short of the cash requirement and exceeds the modeled loss limit by 1.30 percentage points. Do not approve B without an authorized change to the proposal or mandate. Record the policy date, forecast horizon, cash due date, scenario assumptions and review trigger. This only tests a stated cash date and stress; it does not insure the fund or resolve later payments.

The policy benchmark earns 0.35 × 8% + 0.45 × 2.5% + 0.20 × 1% = **4.125%**. Gross excess return is **+0.475 percentage points** (47.5 basis points). This is one observation, before fees; it does not isolate manager skill or identify the source of the difference.
::end-reading-answer`,
  `## Ngày ra quyết định: 31/3/2025

Quỹ học bổng Hoa Sen là quỹ giả định có **1.200 triệu đồng**. Quỹ phải chi 180 triệu vào cuối tháng 6. Khoản giữ bằng tiền đồng dùng được trước hạn này; hội đồng không muốn phải bán cổ phiếu hay trái phiếu để có tiền chi. Tất cả tài sản dưới đây đều được phép nắm giữ. Hãy so tỷ trọng mục tiêu tại ngày ra quyết định, trước khi rút tiền. Hai phép tính tỷ suất kỳ vọng và khi thị trường xấu dùng giả định riêng cho một năm và không xét tiền góp, rút trong năm. Kịch bản xấu không cho biết xác suất xảy ra.

| Nhóm tài sản | Tỷ suất sinh lời danh nghĩa kỳ vọng trong một năm | Tỷ suất trong kịch bản xấu | Phương án A | Phương án B |
| --- | ---: | ---: | ---: | ---: |
| Cổ phiếu trong nước | 9% | −18% | 35% | 55% |
| Trái phiếu trong nước | 5% | −4% | 45% | 35% |
| Tiền đồng | 3% | 0% | 20% | 10% |

Chính sách giả định yêu cầu **tỷ suất danh nghĩa kỳ vọng ít nhất 6% trước phí**, có sẵn ít nhất 180 triệu đồng tại ngày ra quyết định và **không lỗ quá 10%** trong đúng kịch bản trong bảng. Tỷ suất kỳ vọng không phải lời cam kết. Ở quý dùng để đánh giá kết quả về sau, các chỉ số của ba nhóm tài sản lần lượt sinh lời **8%, 2,5% và 1%**. Tất cả đều là tỷ suất sinh lời toàn phần quy về đồng Việt Nam, gồm cả khoản được chi trả. Danh mục thực tế sinh lời 4,60% trước phí theo phép tính riêng. Dùng tỷ trọng A tại đầu quý để tính danh mục chuẩn; bỏ qua tiền góp, rút và giao dịch cân đối lại chỉ số trong quý.

1. Quy đổi tỷ trọng tiền thành triệu đồng và kiểm tra hạn chi tháng 6. Tính riêng tỷ suất kỳ vọng và tỷ suất trong kịch bản xấu. Đánh dấu từng điều kiện mà mỗi phương án đạt hoặc không đạt.
2. Viết tối đa năm câu kết luận: phương án nào khả thi theo giả định, cần ghi lại những dữ kiện nào, và có thể khẳng định sẽ đủ tiền chi cho các năm sau chưa?
3. Tính tỷ suất của danh mục chuẩn trong quý và mức chênh lệch trước phí của danh mục thực tế, theo điểm phần trăm. Giải thích vì sao chênh lệch đó không chứng minh người quản lý sẽ tiếp tục vượt chuẩn vào quý sau.

::reading-answer
| Kết quả | A | B |
| --- | ---: | ---: |
| Tiền có sẵn (triệu đồng) | 240 | 120 |
| Tỷ suất kỳ vọng | 6,00% | 7,00% |
| Tỷ suất trong kịch bản xấu | −8,10% | −11,30% |

A đạt cả ba điều kiện và dư 60 triệu sau khoản chi tháng 6. B đạt mục tiêu kỳ vọng nhưng thiếu 60 triệu tiền có sẵn và lỗ quá mức cho phép 1,30 điểm phần trăm trong kịch bản đã nêu. Không chọn B nếu chưa sửa phương án hoặc chưa được phê duyệt đổi chính sách. Ghi ngày áp dụng, thời hạn dự báo, hạn chi tiền, giả định kịch bản và điều kiện cần xem lại chính sách. Việc đạt các điều kiện này không bảo đảm quỹ sẽ luôn đủ tiền chi sau đó.

Danh mục chuẩn sinh lời 0,35 × 8% + 0,45 × 2,5% + 0,20 × 1% = **4,125%**. Danh mục thực tế cao hơn **0,475 điểm phần trăm** (47,5 điểm cơ bản), trước phí. Đây chỉ là kết quả của một quý; chưa thể tách được năng lực quản lý hay nguồn gốc của chênh lệch.
::end-reading-answer`,
);

export const policyPractice = p(
  `## An updated grant schedule

The fictional Cedar Education Fund has **1,000 million VND** and must hold **140 million** in VND cash for a fixed grant deadline. Its loss limit in the chosen stress case is 10%. Expected annual total returns for equity, bonds, and cash are **10%, 5%, 2%**. In the stress case they are **−20%, −5%, 0%**. All weights are decision-date weights. Forecasts use a one-year horizon with no external flows; test grant cash separately. A policy choice must also reach at least **6.30% expected return before fees**.

| Proposal | Equity | Bonds | Cash |
| --- | ---: | ---: | ---: |
| K | 45% | 35% | 20% |
| L | 35% | 55% | 10% |
| M | 35% | 45% | 20% |

1. Compute cash, expected return and the stress result. Can the committee approve K, L or M under **all** three conditions?
2. If every other assumption remains unchanged, what is the smallest reduction of the 6.30% expected-return threshold that would make M pass? Why can't the investment manager do that by changing the benchmark?
3. Separately, suppose a new grant notice requires **220 million** in cash on the same date. What is the additional cash M needs? Is being able to sell a bond next month enough to meet a decision-date cash rule today?

::reading-answer
| Proposal | Cash (million VND) | Expected return | Stress return |
| --- | ---: | ---: | ---: |
| K | 200 | 6.65% | −10.75% |
| L | 100 | 6.45% | −9.75% |
| M | 200 | 6.15% | −9.25% |

None meets all three original requirements. K fails the stress test, L fails the cash test, and M meets cash and stress limits but falls **0.15 percentage points** short of the return threshold. If the decision owner approved changing only that threshold, 6.15% would be sufficient for M. Changing the benchmark changes neither the objective nor M's expected return. Under the new notice M also needs **20 million** of additional cash. A future bond sale cannot satisfy today's cash rule. Document the new notice, test alternative allocations and obtain approval before changing the mandate.
::end-reading-answer`,
  `## Khi lịch chi tài trợ thay đổi

Quỹ giáo dục Bách Tùng là quỹ giả định có **1.000 triệu đồng**, phải giữ sẵn **140 triệu đồng** để chi tài trợ đúng hạn. Trong kịch bản xấu đã chọn, quỹ không được lỗ quá 10%. Tỷ suất sinh lời toàn phần kỳ vọng trong một năm của cổ phiếu, trái phiếu và tiền lần lượt là **10%, 5%, 2%**. Trong kịch bản xấu, các tỷ suất là **−20%, −5%, 0%**. Dùng tỷ trọng tại ngày ra quyết định. Hai phép tính theo tỷ suất không xét góp hoặc rút tiền trong năm; kiểm tra riêng tiền giữ để chi tài trợ. Phương án cũng phải có **tỷ suất kỳ vọng ít nhất 6,30% trước phí**.

| Phương án | Cổ phiếu | Trái phiếu | Tiền đồng |
| --- | ---: | ---: | ---: |
| K | 45% | 35% | 20% |
| L | 35% | 55% | 10% |
| M | 35% | 45% | 20% |

1. Tính tiền có sẵn, tỷ suất kỳ vọng và tỷ suất khi thị trường xấu. Hội đồng có thể chọn K, L hay M nếu phải đạt **đủ ba** điều kiện?
2. Nếu mọi giả định khác giữ nguyên, cần giảm ngưỡng tỷ suất kỳ vọng 6,30% ít nhất bao nhiêu để M đạt? Vì sao người quản lý không giải quyết được bằng cách đổi danh mục chuẩn?
3. Xét riêng một thông báo mới yêu cầu giữ **220 triệu đồng** để chi vào cùng ngày. Phương án M cần thêm bao nhiêu tiền? Có thể bán trái phiếu vào tháng tới thì đã đủ đáp ứng yêu cầu giữ tiền tại ngày hôm nay chưa?

::reading-answer
| Phương án | Tiền có sẵn (triệu đồng) | Tỷ suất kỳ vọng | Tỷ suất trong kịch bản xấu |
| --- | ---: | ---: | ---: |
| K | 200 | 6,65% | −10,75% |
| L | 100 | 6,45% | −9,75% |
| M | 200 | 6,15% | −9,25% |

Không phương án nào đạt đủ ba điều kiện ban đầu. K lỗ quá giới hạn trong kịch bản xấu; L không đủ tiền; M đạt cả hai điều kiện đó nhưng còn thiếu **0,15 điểm phần trăm** so với ngưỡng tỷ suất. Nếu người có thẩm quyền chỉ điều chỉnh ngưỡng này, 6,15% là đủ để M đạt. Đổi danh mục chuẩn không làm thay đổi mục tiêu hay tỷ suất kỳ vọng của M. Theo thông báo mới, M còn phải bổ sung **20 triệu đồng**. Bán trái phiếu trong tương lai không đáp ứng điều kiện phải giữ tiền hôm nay. Ghi lại thông báo, kiểm tra phương án khác và xin phê duyệt nếu cần đổi chính sách.
::end-reading-answer`,
);
