import { t } from "./model";

export const lendingFeedback: Readonly<Record<string, ReturnType<typeof t>>> = {
  "theory-debt-equity-and-risk": t(
    "When the company issues new shares, buyers pay the company for those shares. A purchase of existing shares instead pays the selling shareholder. Both transfer ownership rights, but only the new issue raises cash for the company here.",
    "Khi công ty phát hành cổ phần mới, người mua trả tiền cho công ty. Mua lại cổ phần có sẵn thì tiền vào tay cổ đông bán. Cả hai giao dịch đều làm thay đổi quyền sở hữu, nhưng trong hai trường hợp này chỉ phát hành mới mang tiền về cho công ty.",
  ),
  "trace-borrower-and-lender-cash-on-the-same-loan": t(
    "The face amount is the starting contractual balance; the borrower can spend only 97 million after the upfront deduction. To express the cost per unit of cash received, divide by 97 million, even if interest is charged on the full face amount.",
    "Dư nợ gốc ban đầu là số ghi trên hợp đồng. Sau khi trừ phí, bên vay chỉ dùng được 97 triệu. Để tính chi phí trên mỗi đồng thực nhận, chia cho 97 triệu, dù lãi có thể được tính trên toàn bộ dư nợ gốc.",
  ),
  "read-capital-and-servicing-roles-across-finance-providers": t(
    "A platform can arrange transfers and track payments without owning the loan or guaranteeing recovery. To identify who loses money if the borrower defaults, check who supplied the capital, who holds the claim, and what guarantees or risk-sharing terms apply.",
    "Nền tảng có thể thu xếp chuyển tiền và theo dõi khoản trả mà không sở hữu khoản vay hoặc bảo lãnh thu hồi. Muốn biết ai chịu thiệt hại khi bên vay không trả được nợ, hãy xem ai cấp vốn, ai có quyền đòi nợ và có điều khoản bảo lãnh hay chia sẻ rủi ro nào.",
  ),
  "compare-bullet-and-amortizing-loan-cash-flows": t(
    "Interest for each period is the rate times principal outstanding at the start. Paying principal earlier lowers that balance for later periods; the rate itself need not change. In exchange, more cash leaves the borrower earlier.",
    "Tiền lãi mỗi kỳ bằng lãi suất nhân với dư nợ gốc đầu kỳ. Trả gốc sớm làm số dư dùng để tính lãi ở các kỳ sau giảm, không cần đổi lãi suất. Đổi lại, bên vay phải chi tiền sớm hơn.",
  ),
  "allocate-a-partial-installment-without-closing-it": t(
    "Cash received and a fully paid installment are different states. Apply the receipt according to the contract, compare the applied amount with what was due by the deadline, and leave the unpaid amount open rather than marking the installment as paid.",
    "Nhận được tiền và trả đủ một kỳ là hai trạng thái khác nhau. Phân bổ tiền thu theo hợp đồng, so số đã ghi vào kỳ trả với số đến hạn, rồi giữ phần chưa trả ở trạng thái còn nợ thay vì đánh dấu kỳ đó đã tất toán.",
  ),
  "reconcile-an-early-payoff-quote-to-actual-receipts": t(
    "A payoff quote states what would close the loan; it does not prove the borrower paid it. Stop projecting future installments only after the full required receipt is posted and the loan is confirmed closed.",
    "Báo giá tất toán cho biết phải trả bao nhiêu để đóng khoản vay; nó không chứng minh bên vay đã trả. Chỉ bỏ các kỳ sau khỏi dự báo khi đã ghi nhận đủ tiền phải thu và xác nhận khoản vay đã đóng.",
  ),
  "distinguish-interest-waiver-from-capitalized-deferral": t(
    "Unpaid interest affects the next interest calculation only if the terms add it to the interest-bearing balance. A waiver removes the charge; deferral by itself moves the due date, without saying whether interest is added to principal.",
    "Lãi chưa trả chỉ làm tăng căn cứ tính lãi kỳ sau nếu hợp đồng quy định nhập khoản đó vào dư nợ chịu lãi. Miễn lãi là bỏ khoản phải trả. Hoãn trả chỉ dời hạn, chưa nói khoản lãi có được nhập vào gốc hay không.",
  ),
  "separate-interest-rate-from-fee-and-payment-frequency": t(
    "The 96 million is what Offer A actually puts at the borrower's disposal. Using the face amount would include part of the loan withheld as a fee. This denominator applies to the stated six-month cash cost, not an annualized rate.",
    "96 triệu là số bên vay thật sự nhận được theo phương án A. Nếu dùng số tiền ghi trên hợp đồng, mẫu số sẽ tính cả phần bị giữ lại để thu phí. Mẫu số này dùng cho chi phí trong sáu tháng của bài, không phải lãi suất quy đổi theo năm.",
  ),
  "compare-loan-offers-at-the-same-net-cash": t(
    "The borrower receives 60 − 3 = 57 million and pays back 63 million. The cash cost is 63 − 57 = 6 million, so the period cost is 6/57 ≈ 10.53%. Using 60 would count money the borrower never received.",
    "Bên vay nhận 60 − 3 = 57 triệu và trả 63 triệu. Chi phí thực trả là 63 − 57 = 6 triệu, tương ứng 6/57 ≈ 10,53% trong kỳ. Chia cho 60 sẽ tính cả phần tiền bên vay chưa từng nhận.",
  ),
  "compare-cash-for-debt-service-with-installments-by-month": t(
    "A quarter can end with enough money in total even if an earlier installment is due before revenue arrives. Check the running balance and any confirmed, available reserve at each due date before concluding the payment plan works.",
    "Tổng tiền cả quý có thể đủ dù một kỳ trả đến trước khi tiền bán hàng về. Kiểm tra số dư đến từng hạn và nguồn dự phòng đã cam kết, thực sự dùng được đúng ngày, rồi mới kết luận phương án trả nợ khả thi.",
  ),
  "compare-quoted-yield-with-scenario-expected-credit-loss": t(
    "The 10% result applies only when the borrower repays in full. Multiply the cash recovery in each scenario by its probability, sum those receipts, then compare with the initial outlay. Omitting default would treat the favorable scenario as certain.",
    "Mức 10% chỉ đúng khi bên vay trả đủ. Nhân số tiền thu hồi trong từng tình huống với xác suất tương ứng, cộng các khoản thu kỳ vọng rồi so với số tiền đã bỏ ra. Bỏ tình huống vỡ nợ là coi khả năng trả đủ chắc chắn xảy ra.",
  ),
  "distinguish-default-probability-exposure-and-loss-severity": t(
    "The exposure is what would be outstanding if default occurs, including the extra draw specified in the scenario. Default probability measures how often that event occurs, while loss severity is the fraction of that exposure lost if it does.",
    "Dư nợ tại thời điểm vỡ nợ là số còn phải thu nếu vỡ nợ xảy ra, gồm cả phần rút thêm mà bài đã nêu. Xác suất vỡ nợ cho biết khả năng xảy ra; tỷ lệ tổn thất cho biết mất bao nhiêu phần dư nợ khi việc đó xảy ra.",
  ),
  "separate-information-before-lending-from-incentives-after": t(
    "The fee guarantee changed how the servicer worked after the contract was signed: that is moral hazard. Adverse selection would concern which borrowers or contracts entered the loan book when some information was hidden before signing.",
    "Khoản phí được bảo đảm làm bên thu nợ thay đổi cách làm việc sau khi ký hợp đồng. Đó là rủi ro đạo đức. Lựa chọn bất lợi lại liên quan đến ai hoặc khoản vay nào được đưa vào danh mục khi có thông tin chưa được biết trước lúc ký.",
  ),
  "compare-credit-recovery-at-a-common-date": t(
    "A larger gross amount is not necessarily worth more. Subtract the collection costs first and discount each net receipt to the same date before comparing the two paths. The simple 60 versus 48 comparison ignores both adjustments.",
    "Số thu trước chi phí lớn hơn chưa chắc có giá trị cao hơn. Trừ chi phí thu hồi rồi quy từng khoản thu ròng về cùng ngày để so. Chỉ đặt 60 cạnh 48 thì bỏ qua cả chi phí lẫn thời điểm nhận tiền.",
  ),
  "allocate-net-recoveries-under-priority-and-pro-rata-rules": t(
    "Priority and pro rata are two ways to split the same pool. Changing the rule changes what each claimant receives, but it does not add cash to or remove cash from the two claimants' combined distribution under the stated assumptions.",
    "Trả theo thứ tự ưu tiên và chia theo tỷ lệ là hai cách chia cùng một khoản tiền. Đổi quy tắc có thể làm số mỗi bên nhận thay đổi, nhưng theo giả định của bài, tổng tiền chia cho hai bên vẫn như cũ.",
  ),
  "price-the-gap-left-by-a-capped-guarantee": t(
    "First subtract what was recovered from the borrower from the principal at risk. Apply the coverage rate to that remaining loss, then cap the payment at the contract limit. Applying the rate to original principal would ignore recoveries.",
    "Trước hết trừ phần gốc đã thu hồi từ bên vay. Lấy tỷ lệ bảo lãnh nhân với phần gốc còn mất, rồi giới hạn số chi theo mức trần trong hợp đồng. Nhân tỷ lệ với gốc ban đầu sẽ bỏ qua phần đã thu hồi.",
  ),
  "measure-default-with-comparable-loan-age-and-weights": t(
    "Measure each loan for the same three months from its own origination and compare cohorts with adequate follow-up. Looking at a common calendar date alone gives older loans more time to default than newer ones.",
    "Theo dõi mỗi khoản vay trong cùng ba tháng kể từ ngày giải ngân và chỉ so các nhóm đã được theo dõi đủ. Nếu chỉ chốt ở cùng một ngày lịch, khoản vay cũ đã có nhiều thời gian để phát sinh vỡ nợ hơn khoản vay mới.",
  ),
  "separate-overdue-installments-from-exposed-loan-balances": t(
    "Use the overdue threshold to identify which loans belong in the group. Then add the entire unpaid principal on those loans, not just the late installments. That measures exposure on affected loans, rather than the amount past due today.",
    "Dùng ngưỡng quá hạn để xác định khoản vay nào thuộc nhóm cần xét. Sau đó cộng toàn bộ dư nợ gốc của các khoản đó, không chỉ phần trả góp bị trễ. Chỉ tiêu này đo dư nợ của các khoản bị ảnh hưởng, không phải số tiền hiện đã quá hạn.",
  ),
  "separate-liquidity-from-the-value-of-a-credit-claim": t(
    "An estimated value or an unaccepted sale offer cannot pay a bill. A sale contributes usable cash only once it settles by the due date. The claim can have value even when the owner cannot turn it into cash quickly.",
    "Giá ước tính hay đề nghị mua chưa được chấp nhận không trả được hóa đơn. Chỉ tính tiền bán khoản phải thu khi giao dịch đã hoàn tất và tiền dùng được trước hạn. Khoản phải thu vẫn có giá trị dù chưa thể đổi nhanh thành tiền.",
  ),
  "find-shared-exposures-behind-different-borrower-names": t(
    "Distinct borrower names are not proof of independent risks. Several borrowers can rely on one buyer or source of income. The more exposure tied to that common source, the more principal can be affected together in a shock.",
    "Tên bên vay khác nhau không có nghĩa rủi ro độc lập. Nhiều bên vay có thể cùng phụ thuộc vào một khách hàng lớn hoặc nguồn thu. Dư nợ phụ thuộc vào nguồn chung càng lớn, số tiền có thể bị ảnh hưởng đồng thời khi có cú sốc càng cao.",
  ),
  "stress-correlated-credit-losses-at-the-same-mean": t(
    "The shock produces 20 million in combined losses with 15% probability; otherwise the loss is zero. The mean is 0.15 × 20 = 3 million. Only that same shock exceeds 10 million, so the probability is 15%, not twice that.",
    "Khi có cú sốc, tổng lỗ là 20 triệu với xác suất 15%; nếu không có thì lỗ bằng 0. Lỗ kỳ vọng là 0,15 × 20 = 3 triệu. Chỉ cú sốc chung đó làm lỗ vượt 10 triệu, nên xác suất là 15%, không nhân đôi.",
  ),
  "compare-an-equity-stake-with-a-fixed-repayment-claim": t(
    "A drop from 2% to 1.6% shows that the ownership fraction fell. It does not tell you whether the monetary value fell: that also depends on what the company is worth after it receives the new capital.",
    "Từ 2% xuống 1,6% chứng tỏ tỷ lệ sở hữu giảm. Chưa thể suy ra phần vốn đó mất giá bằng tiền; còn phải xét giá trị công ty sau khi nhận vốn mới.",
  ),
  "derive-ownership-from-a-new-share-issue-not-a-marketing-number": t(
    "For a new share issue, the buyer pays the company and the number of shares outstanding increases. For a resale, the buyer pays the old holder and ownership changes hands without putting new funds into the company.",
    "Khi mua cổ phần phát hành mới, người mua trả tiền cho công ty và số cổ phần đang lưu hành tăng. Khi mua lại cổ phần cũ, người mua trả cho cổ đông bán: quyền sở hữu đổi người, công ty không nhận thêm tiền.",
  ),
  "budget-a-follow-on-purchase-to-sustain-ownership-percentage": t(
    "After the issue there are 1,200 + 300 = 1,500 shares. Buying some of the 300 changes how many the investor holds, not how many are issued. The denominator therefore includes every share from the round.",
    "Sau phát hành có 1.200 + 300 = 1.500 cổ phần. Việc nhà đầu tư mua một phần trong 300 cổ phần làm đổi số họ nắm giữ, không làm đổi tổng số phát hành. Mẫu số vẫn gồm toàn bộ cổ phần của đợt này.",
  ),
  "separate-realized-proceeds-from-remaining-investment-value": t(
    "An annualized money-weighted return depends on when cash went out and came back, not just on the total gain. Record the dates and amounts, and include a dated estimate of the position still held rather than treating it as realized cash.",
    "Tỷ suất sinh lời năm có tính đến dòng tiền phụ thuộc vào ngày bỏ tiền và ngày nhận lại, không chỉ tổng lãi. Ghi ngày và số tiền từng lần. Nếu còn nắm giữ khoản đầu tư, thêm giá trị ước tính tại ngày định giá nhưng không coi đó là tiền đã thu.",
  ),
  "stress-test-an-underwriting-payment-calendar": t(
    "Moving a due date can repair the baseline schedule but not necessarily a delayed receipt or other stress. Recheck the cash and usable reserve on every revised date under the stated stress before recommending the loan.",
    "Dời ngày trả có thể làm lịch cơ sở đủ tiền nhưng chưa chắc chịu được việc khoản thu về muộn hoặc tình huống xấu khác. Trước khi đề nghị cho vay, kiểm lại tiền và dự phòng dùng được ở từng hạn mới trong tình huống bất lợi đã nêu.",
  ),
  "build-a-credit-return-and-shared-customer-stress-worksheet": t(
    "Aggregate expected receipts, subtract the entire principal invested, then divide by that principal. Averaging the percentages loan by loan would give small and large loans equal weight even though their contributions to the portfolio differ.",
    "Cộng tiền thu kỳ vọng, trừ toàn bộ vốn gốc đã bỏ ra rồi chia cho số vốn gốc đó. Lấy trung bình đơn giản các tỷ suất riêng sẽ coi khoản vay nhỏ và lớn có trọng số bằng nhau dù chúng chiếm phần vốn khác nhau.",
  ),
  "compare-funding-offers-under-liquidity-and-ownership-constraints": t(
    "Keeping all founder shares satisfies the ownership condition, but the loan-only plan still needs enough cash for every scheduled payment. It falls short at the final installment, which makes it infeasible under the stated cash constraint.",
    "Giữ nguyên cổ phần của người sáng lập thì thỏa điều kiện sở hữu. Tuy nhiên, chỉ vay vẫn phải có đủ tiền ở từng hạn trả. Phương án này thiếu tiền ở kỳ cuối nên không đáp ứng ràng buộc về dòng tiền của bài.",
  ),
};
