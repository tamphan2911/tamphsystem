import { t } from "./model";
import { passage, reference, transfer } from "./transfer";

export const lendingTransfer = [
  transfer({
    key: "compare-loan-offers-at-the-same-net-cash",
    title: t(
      "Compare credit offers on the same net proceeds",
      "So chi phí vay trên cùng số tiền thực nhận",
    ),
    minutes: 25,
    concept: t(
      "The face amount is recorded as debt; net proceeds are what reaches the borrower. An upfront fee can make a smaller stated rate cost more. Compare cash flows at matching dates. A one-period cost percentage is not an annualized rate and cannot compare different maturities without putting timing on a common basis.",
      "Số tiền ghi trên hợp đồng là khoản nợ; thực nhận là số tiền người vay có thể dùng. Phí trừ trước có thể làm khoản vay có lãi suất thấp hơn lại tốn hơn. Cần so dòng tiền ở cùng mốc. Tỷ lệ chi phí trong một kỳ không phải lãi suất năm và không thể đem so giữa các kỳ hạn khác nhau nếu chưa quy về cùng thời gian.",
    ),
    method: t(
      "For one repayment on a common date, calculate (repayment − net proceeds) / net proceeds. First match the net amount needed by the borrower. With several payments compare dated flows; do not add annual rates and one-time fee percentages directly.",
      "Nếu chỉ trả một lần vào cùng ngày, lấy (tiền trả − tiền thực nhận) chia cho tiền thực nhận. Trước hết, bảo đảm hai phương án cho cùng số tiền người vay cần dùng. Nếu trả nhiều lần, so dòng tiền theo lịch; đừng cộng thẳng lãi suất năm với tỷ lệ phí thu một lần.",
    ),
    worked: t(
      "For a six-month bridge, A records 100 million VND, deducts a fee of 5 now and collects 104 at six months. B pays out 95 with no upfront deduction and collects 102 at six months. Both provide 95 now. A costs 9/95 ≈ 9.47% for the six months; B costs 7/95 ≈ 7.37%. Compare the schedule as well: the final repayment must be covered in either case.",
      "Vay bắc cầu sáu tháng: A ghi nợ 100 triệu đồng, trừ phí 5 ngay lúc giải ngân và thu 104 khi đáo hạn. B chuyển 95, không trừ phí trước và thu 102 khi đáo hạn. Cả hai đều cho dùng 95 ngay. Chi phí sáu tháng của A là 9/95 ≈ 9,47%; của B là 7/95 ≈ 7,37%. Vẫn cần xem đến hạn có đủ tiền trả hay không.",
    ),
    variationTitle: t(
      "A fee due later changes the cash profile",
      "Dời ngày thu phí làm đổi dòng tiền",
    ),
    variation: t(
      "If A advances all 100 and instead charges the 5 at the repayment date, proceeds are 100 and repayment is 109. The six-month ratio becomes 9%, but this is no longer the original equal-funding comparison.",
      "Nếu A giải ngân đủ 100 và thu phí 5 vào ngày trả, thực nhận là 100 và trả 109. Tỷ lệ sáu tháng còn 9%, nhưng không còn là phép so hai khoản vay cùng thực nhận như ban đầu.",
    ),
    practice: [
      t(
        "A gives 72 net and collects 82 in three months. B gives 72 and collects 80 on the same date. State the cost of each and the difference in VND.",
        "A chuyển thực 72 triệu và thu 82 triệu sau ba tháng. B chuyển thực 72 triệu và thu 80 triệu cùng ngày. Tính tỷ lệ chi phí của mỗi bên và chênh lệch bằng đồng.",
      ),
      t(
        "A costs 10/72 ≈ 13.89%; B costs 8/72 ≈ 11.11%. B costs 2 million less over the common term.",
        "A tốn 10/72 ≈ 13,89%; B tốn 8/72 ≈ 11,11%. Trong cùng kỳ, B ít hơn 2 triệu đồng.",
      ),
    ],
    check: [
      t(
        "A loan with a 60 million VND face amount deducts a 3 million fee now and requires 63 million at the common maturity. What is its period cost relative to proceeds?",
        "Khoản vay ghi 60 triệu đồng, trừ phí 3 triệu lúc giải ngân và thu 63 triệu vào ngày đáo hạn chung. Chi phí của cả kỳ trên số thực nhận là bao nhiêu?",
      ),
      t("6/57 ≈ 10.53%.", "6/57 ≈ 10,53%."),
      t("3/60 = 5%.", "3/60 = 5%."),
      t("6/60 = 10%.", "6/60 = 10%."),
    ],
  }),
  transfer({
    key: "stress-correlated-credit-losses-at-the-same-mean",
    title: t(
      "Distinguish average loss from simultaneous defaults",
      "Phân biệt tổn thất bình quân với việc nhiều khoản cùng vỡ nợ",
    ),
    minutes: 28,
    concept: t(
      "Diversification reduces exposure to any one borrower, but it need not protect against a shock shared across borrowers. Expected loss sums across loans even when defaults are dependent. The probability of several losses at once depends on that dependence. A cash reserve or loss limit responds to the tail, not just the average.",
      "Chia vốn cho nhiều người vay giúp giảm mức phụ thuộc vào từng người, nhưng không nhất thiết bảo vệ khỏi cú sốc chung. Tổn thất kỳ vọng vẫn cộng được giữa các khoản, kể cả khi vỡ nợ có liên quan với nhau. Điều thay đổi là xác suất nhiều khoản cùng lỗ. Dự phòng tiền mặt hoặc giới hạn chịu lỗ phải xét cả tình huống xấu, không chỉ mức bình quân.",
    ),
    method: t(
      "Compare two two-loan portfolios with the same per-loan loss and default probability. Under independence multiply the probabilities of two defaults. Under a single shared shock, both default in the shock state. Compare expected dollars lost and the chance of crossing a fixed loss limit.",
      "So hai danh mục, mỗi danh mục có hai khoản với cùng xác suất vỡ nợ và số tiền mất trên mỗi khoản. Nếu độc lập, nhân hai xác suất để tính khả năng cùng vỡ nợ. Nếu cùng phụ thuộc một cú sốc, cả hai vỡ nợ trong trạng thái đó. So số tiền mất kỳ vọng và xác suất vượt cùng một giới hạn chịu lỗ.",
    ),
    worked: t(
      "Each loan loses 20 million VND on default with probability 10%. Expected loss is 4 million under either model. A strict loss limit above 30 is crossed only when both default: 1% independently, 10% when driven by the same 10% shock. The second model has the same mean but a much heavier joint loss scenario.",
      "Mỗi khoản mất 20 triệu đồng nếu vỡ nợ, với xác suất 10%. Tổng tổn thất kỳ vọng đều là 4 triệu. Chỉ khi cả hai vỡ nợ mới lỗ trên 30 triệu: xác suất 1% nếu độc lập, 10% nếu cùng phụ thuộc một cú sốc có xác suất 10%. Bình quân giống nhau nhưng tình huống lỗ đồng thời ở mô hình thứ hai dễ xảy ra hơn nhiều.",
    ),
    variationTitle: t(
      "The threshold changes the question",
      "Đổi ngưỡng là đổi câu hỏi",
    ),
    variation: t(
      "A strict limit above 10 is crossed by any default. Under independence its chance is 1 − 0.9² = 19%; under the shared shock it is 10%. Dependence does not raise every probability, which is why the loss threshold must be stated.",
      "Nếu xét lỗ trên 10 triệu, chỉ cần một khoản vỡ nợ. Xác suất là 1 − 0,9² = 19% khi độc lập, và 10% khi cùng chịu một cú sốc. Sự phụ thuộc không làm mọi xác suất đều tăng; cần nêu rõ ngưỡng đang xét.",
    ),
    practice: [
      t(
        "Each of two loans loses 15 million on default and defaults with probability 20%. Find expected loss and the chance of losses exceeding 20 million under independence and under the same shock.",
        "Mỗi khoản trong hai khoản vay mất 15 triệu nếu vỡ nợ, xác suất 20%. Tính tổng tổn thất kỳ vọng và xác suất lỗ trên 20 triệu khi độc lập và khi cùng chịu một cú sốc.",
      ),
      t(
        "The expected loss is 6 million under either model. The threshold needs two defaults, with chance 0.2² = 4% or 20%, respectively.",
        "Tổn thất kỳ vọng là 6 triệu ở cả hai mô hình. Muốn vượt ngưỡng thì cả hai phải vỡ nợ; xác suất lần lượt là 0,2² = 4% và 20%.",
      ),
    ],
    check: [
      t(
        "Two 10 million VND losses occur together in a 15% shock state and never otherwise. What are expected combined loss and the chance it exceeds 10 million?",
        "Hai khoản, mỗi khoản lỗ 10 triệu, cùng phát sinh khi có cú sốc xác suất 15% và không phát sinh nếu không có cú sốc. Tổng tổn thất kỳ vọng và xác suất lỗ trên 10 triệu là bao nhiêu?",
      ),
      t("3 million / 15%.", "3 triệu / 15%."),
      t("3 million / 2.25%.", "3 triệu / 2,25%."),
      t("1.5 million / 15%.", "1,5 triệu / 15%."),
    ],
  }),
  transfer({
    key: "separate-information-before-lending-from-incentives-after",
    title: t(
      "Distinguish adverse selection from moral hazard",
      "Phân biệt lựa chọn bất lợi với rủi ro đạo đức",
    ),
    minutes: 25,
    concept: t(
      "Adverse selection arises when hidden borrower characteristics affect who seeks or accepts an offer. Moral hazard concerns hidden actions after a contract changes incentives. The distinction points to different tools: evidence collected before approval can improve screening; monitoring or retained risk can change incentives after approval. Both may coexist.",
      "Lựa chọn bất lợi xảy ra khi đặc điểm người vay mà bên cấp vốn không quan sát được ảnh hưởng đến việc ai xin vay hoặc nhận đề nghị vay. Rủi ro đạo đức liên quan đến hành động khó quan sát sau khi hợp đồng làm thay đổi động cơ. Hai vấn đề gợi ý hai cách xử lý: kiểm tra hồ sơ trước khi duyệt để sàng lọc tốt hơn, và theo dõi hoặc giữ lại một phần rủi ro để điều chỉnh động cơ sau khi duyệt. Cả hai có thể xảy ra cùng lúc.",
    ),
    method: t(
      "Write down when the evidence is available and whether it describes a person already selected or an action they can choose later. Compare the applicant mix separately from changes among comparable borrowers after disbursement. A changed overall default rate cannot separate the mechanisms by itself.",
      "Ghi bằng chứng có từ khi nào và mô tả đặc điểm sẵn có của người vay hay hành động họ có thể chọn sau này. So thành phần người nộp hồ sơ riêng với thay đổi hành vi sau giải ngân trong các nhóm tương đương. Chỉ nhìn tỷ lệ vỡ nợ chung không tách được hai cơ chế.",
    ),
    assignedReading: reference(
      "https://openstax.org/books/principles-microeconomics-3e/pages/16-1-the-problem-of-imperfect-information-and-asymmetric-information",
      "OpenStax Microeconomics 3e, §16.1",
      t(
        "Read how a seller's information advantage can change which products reach the market. Apply that reasoning to loan applicants.",
        "Đọc ví dụ người bán biết nhiều hơn người mua, ảnh hưởng đến hàng nào được đưa ra bán. Dùng cùng cách lập luận cho nhóm xin vay.",
      ),
    ),
    worked: t(
      "An offer initially attracts 40 applicants in a 5%-risk group and 10 in a 25%-risk group. After a uniform fee increase, counts become 20 and 10, while the assumed within-group risks do not change. Expected default shares rise from 4.5/50 = 9% to 3.5/30 ≈ 11.7%. This is a mix change, not evidence that existing borrowers changed behavior.",
      "Ban đầu đề nghị vay thu hút 40 hồ sơ ở nhóm rủi ro 5% và 10 ở nhóm 25%. Sau khi tăng phí đồng loạt, còn 20 và 10 hồ sơ; rủi ro giả định trong từng nhóm không đổi. Tỷ lệ vỡ nợ kỳ vọng tăng từ 4,5/50 = 9% lên 3,5/30 ≈ 11,7%. Thành phần hồ sơ đã đổi; chưa có bằng chứng người vay cũ đổi hành vi.",
    ),
    variationTitle: t(
      "A guarantee may change effort after approval",
      "Bảo lãnh có thể làm thay đổi nỗ lực sau khi duyệt",
    ),
    variation: t(
      "If a lender becomes fully protected and collects less diligently on an unchanged book, that is a possible post-contract incentive problem. A partial guarantee can retain some exposure, but assess collection quality and what protections are actually enforceable.",
      "Nếu bên cho vay được bảo vệ toàn bộ rồi giảm nỗ lực thu nợ trên cùng danh mục, đó có thể là vấn đề động cơ sau hợp đồng. Bảo lãnh một phần có thể giữ lại động lực chịu trách nhiệm, nhưng cần xem công tác thu nợ và quyền bảo vệ nào thực sự thi hành được.",
    ),
    practice: [
      t(
        "Classify two observations: new anonymous terms attract borrowers with unverifiable cash flow; a servicer ignores overdue accounts after it is paid entirely upfront. Name one relevant response to each.",
        "Phân loại hai quan sát: điều khoản mới không yêu cầu xác minh thu hút người vay có dòng tiền khó kiểm tra; bên thu nợ bỏ qua hồ sơ quá hạn sau khi đã nhận toàn bộ phí từ đầu. Nêu một cách xử lý phù hợp cho mỗi trường hợp.",
      ),
      t(
        "Possible selection: verify comparable cash-flow records before approval. Possible moral hazard: link part of compensation to verified servicing quality, without rewarding unsupported collection counts.",
        "Có thể có lựa chọn bất lợi: kiểm tra chứng từ dòng tiền cùng chuẩn trước khi duyệt. Có thể có rủi ro đạo đức: gắn một phần phí với chất lượng thu nợ được kiểm chứng, không thưởng cho số lượt thu không có bằng chứng.",
      ),
    ],
    check: [
      t(
        "On the same loan book, a servicer reduces collection effort after being guaranteed its entire fee. Which mechanism is most directly supported?",
        "Trên cùng danh mục, bên thu nợ giảm nỗ lực sau khi được bảo đảm nhận đủ phí. Cơ chế nào phù hợp nhất với quan sát này?",
      ),
      t(
        "Moral hazard: an incentive changes an action after the contract.",
        "Rủi ro đạo đức: động cơ làm thay đổi hành động sau khi ký hợp đồng.",
      ),
      t(
        "Adverse selection: the applicant mix changed before approval.",
        "Lựa chọn bất lợi: thành phần hồ sơ đã đổi trước lúc duyệt.",
      ),
      t(
        "Diversification: the number of borrowers increased.",
        "Đa dạng hóa: số lượng người vay đã tăng.",
      ),
    ],
  }),
];
