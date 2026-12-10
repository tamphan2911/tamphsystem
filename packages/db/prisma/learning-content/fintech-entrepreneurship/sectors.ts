import { fintechLesson, source, t } from "./model";

export const sectors = [
  fintechLesson({
    key: "read-the-contract-behind-a-fintech-offer",
    title: t(
      "Classify a financial offer by its contract",
      "Phân loại sản phẩm tài chính theo hợp đồng",
    ),
    concept: t(
      "A lender advances funds against a repayment obligation. An insurer promises a payment if a defined covered event occurs, subject to terms such as exclusions and limits. An equity investor buys an ownership claim and is not promised the return of a fixed principal. An investment adviser or distributor may help a customer choose or acquire an asset without becoming its issuer. Classification depends on the actual contract, not the button that presents it.",
      "Bên cho vay cấp tiền và khách có nghĩa vụ trả. Bên bảo hiểm cam kết chi trả khi xảy ra sự kiện thuộc phạm vi bảo hiểm, theo điều khoản như trường hợp loại trừ hay mức chi trả tối đa. Người mua cổ phần nhận quyền sở hữu, không được hứa hoàn lại một khoản gốc cố định. Đơn vị tư vấn hoặc phân phối có thể giúp khách chọn và mua tài sản mà không phải là bên phát hành. Phân loại theo hợp đồng thực tế, không theo nút trên ứng dụng.",
    ),
    method: t(
      "For each offer draw three columns: money paid now, event or obligation that triggers later money, and party bearing the risk if the outcome is unfavorable. If you lack the actual terms, mark the claim unresolved. For a marketplace, identify who made the promise before assuming the platform has the obligation.",
      "Với mỗi đề nghị, lập ba cột: tiền trả ngay, sự kiện hoặc nghĩa vụ làm phát sinh khoản sau này, và bên chịu rủi ro khi kết quả bất lợi. Chưa có điều khoản thì ghi ‘chưa xác định’. Với nền tảng kết nối, hãy tìm ai đưa ra cam kết trước khi mặc định nền tảng có nghĩa vụ thực hiện.",
    ),
    worked: t(
      "Three food shops see the same 'protect cash flow' tile. Offer A advances 4 million VND with repayment due on a date. B takes a 100,000 VND premium and pays up to a stated amount if an eligible freezer breakdown occurs. C accepts money for an ownership share with no promised repayment date. A is credit, B is insurance and C is equity funding. The name describes a common objective but not a common obligation.",
      "Ba chủ quầy đều thấy mục ‘bảo vệ dòng tiền’. A ứng 4 triệu đồng kèm hạn trả. B thu phí bảo hiểm 100.000 đồng và chi trả đến mức quy định nếu tủ đông hỏng theo điều kiện bảo hiểm. C nhận vốn đổi lấy cổ phần, không cam kết ngày hoàn trả. A là tín dụng, B là bảo hiểm, C là gọi vốn cổ phần. Tên mục chỉ nói mục đích chung, không làm ba nghĩa vụ giống nhau.",
    ),
    variation: t(
      "A dashboard that compares several investment funds is a research tool as described. If it later accepts orders, trace execution, custody and ownership records separately. A research ranking does not itself show that the user bought or owns an investment.",
      "Bảng thông tin so nhiều quỹ đầu tư, như mô tả, là công cụ nghiên cứu. Nếu sau này nhận lệnh, hãy truy riêng hồ sơ thực hiện lệnh, lưu ký và quyền sở hữu. Xếp hạng nghiên cứu không chứng minh người dùng đã mua hoặc đang sở hữu khoản đầu tư.",
    ),
    practice: [
      t(
        "A marketplace shows (1) a loan made by a partner, (2) an insurance policy issued by another firm, and (3) two retail-fund rankings. In a three-row table, name each product type and one record needed before saying the customer has accepted an obligation or acquired a right.",
        "Nền tảng giới thiệu (1) khoản vay do đối tác cấp, (2) hợp đồng bảo hiểm do công ty khác phát hành và (3) xếp hạng hai quỹ cho nhà đầu tư cá nhân. Lập bảng ba dòng: ghi loại sản phẩm và một chứng từ cần có trước khi kết luận khách đã nhận nghĩa vụ hoặc có quyền lợi.",
      ),
      t(
        "Loan: check the signed credit agreement and who owes repayment. Insurance: check an issued policy and the effective period. Rankings: there is no acquired fund holding from browsing; verify a separate executed purchase or ownership record before counting it. Provider and marketplace can have different duties.",
        "Khoản vay: xem hợp đồng đã ký và ai phải trả. Bảo hiểm: xem hợp đồng đã phát hành và kỳ hiệu lực. Xếp hạng: chỉ xem thông tin chưa tạo phần sở hữu quỹ; phải có chứng từ mua đã thực hiện hoặc ghi nhận sở hữu. Đơn vị cung cấp và nền tảng có thể chịu trách nhiệm khác nhau.",
      ),
    ],
    check: [
      t(
        "An offer pays only if an eligible event occurs during a stated period. The user pays a nonrefundable premium for that promise. Which category fits the facts?",
        "Sản phẩm chỉ chi trả nếu sự kiện đủ điều kiện xảy ra trong kỳ đã nêu. Khách trả một khoản phí không hoàn lại để có cam kết đó. Đây là loại gì?",
      ),
      t("Insurance.", "Bảo hiểm."),
      t(
        "A loan with repayment expected from the customer.",
        "Khoản vay mà khách phải hoàn trả.",
      ),
      t(
        "A share bought in the provider.",
        "Cổ phần mua trong công ty cung cấp.",
      ),
    ],
    explanation: t(
      "The payment trigger is a covered event, not repayment of borrowed money or a claim to business ownership.",
      "Khoản tiền phát sinh khi có sự kiện thuộc phạm vi bảo hiểm, không phải để trả nợ hay do nắm quyền sở hữu doanh nghiệp.",
    ),
    minutes: 19,
  }),
  fintechLesson({
    key: "compare-remittance-on-equal-sender-outlay",
    title: t(
      "Compare remittance quotes on the same sender budget",
      "So các báo giá chuyển tiền với cùng số tiền người gửi chi",
    ),
    concept: t(
      "A cross-border remittance may involve a sender fee, a currency conversion, a receiver fee and a delivery delay. A zero fee does not imply a zero cost if the exchange rate is less favorable. Fix either the sender's total outlay or the recipient's net amount when comparing offers. A comparison can be misleading if one quote uses a different corridor, payout method or timing.",
      "Chuyển tiền qua biên giới có thể phát sinh phí bên gửi, đổi tiền, phí bên nhận và thời gian chờ. Phí bằng 0 không có nghĩa miễn chi phí nếu tỷ giá kém hơn. Khi so báo giá, hãy cố định tổng số tiền người gửi chi hoặc số tiền ròng người nhận cần nhận. Nếu khác tuyến chuyển, cách nhận tiền hoặc thời hạn, kết quả so có thể gây hiểu lầm.",
    ),
    method: t(
      "For a fixed outlay, subtract fees charged in the sender currency before conversion if the contract specifies that order. Multiply the converted principal by the quoted rate in recipient currency per unit of sender currency, then subtract recipient-currency charges. Check whether both quotes meet the same delivery deadline. All rates in this exercise are synthetic, not current market quotes.",
      "Khi cố định số tiền người gửi chi, trừ phí tính theo tiền bên gửi trước khi đổi nếu điều khoản quy định như vậy. Nhân số tiền đem đổi với tỷ giá, đọc theo đơn vị tiền bên nhận trên mỗi đơn vị tiền bên gửi, rồi trừ phí tính bằng tiền bên nhận. Kiểm tra cả hai báo giá có đáp ứng cùng hạn giao không. Tỷ giá trong bài là giả lập, không phải báo giá thị trường.",
    ),
    worked: t(
      "A sender can spend 200 USD. Quote X charges 2 USD from that budget, converts at 25,000 VND/USD and charges 10,000 VND on receipt: (200 − 2) × 25,000 − 10,000 = 4,940,000 VND. Quote Y charges no explicit fees and uses 24,600 VND/USD: 200 × 24,600 = 4,920,000 VND. With the same delivery conditions, X delivers 20,000 VND more despite its fees.",
      "Người gửi được chi 200 USD. X trừ phí 2 USD trong hạn mức đó, đổi với tỷ giá 25.000 đồng/USD và trừ 10.000 đồng khi nhận: (200 − 2) × 25.000 − 10.000 = 4.940.000 đồng. Y không thu phí riêng và dùng tỷ giá 24.600 đồng/USD: 200 × 24.600 = 4.920.000 đồng. Cùng điều kiện giao tiền, X chuyển đến người nhận nhiều hơn 20.000 đồng dù có phí.",
    ),
    variation: t(
      "If X arrives tomorrow but the recipient must pay an invoice today, compare only offers that can meet today's hard deadline. Do not treat the nominally larger amount as providing the same service. If timing is flexible, state the trade-off instead of silently ranking on price.",
      "Nếu X đến ngày mai nhưng người nhận phải trả hóa đơn hôm nay, hãy so trong số phương án giao kịp hôm nay. Không coi khoản tiền lớn hơn là dịch vụ tương đương nếu đến muộn. Nếu thời hạn linh hoạt, nêu đánh đổi thay vì ngầm xếp hạng chỉ theo số tiền.",
    ),
    practice: [
      t(
        "The budget is 150 USD. A deducts 3 USD, converts at 25,100 VND/USD and charges no receiver fee. B has no sender fee, converts at 24,800 VND/USD and deducts 15,000 VND on receipt. Delivery conditions match. Compute both net amounts and identify the larger one and the difference.",
        "Người gửi chi tối đa 150 USD. A trừ phí 3 USD, đổi 25.100 đồng/USD và không trừ phí bên nhận. B không tính phí bên gửi, đổi 24.800 đồng/USD rồi trừ 15.000 đồng khi nhận. Điều kiện giao tiền như nhau. Tính số thực nhận theo từng phương án, chọn số cao hơn và nêu chênh lệch.",
      ),
      t(
        "A delivers 147 × 25,100 = 3,689,700 VND. B delivers 150 × 24,800 − 15,000 = 3,705,000 VND. B delivers 15,300 VND more. This time the higher quoted rate does not overcome the 3 USD fee.",
        "A chuyển 147 × 25.100 = 3.689.700 đồng. B chuyển 150 × 24.800 − 15.000 = 3.705.000 đồng. B cao hơn 15.300 đồng. Lần này tỷ giá cao hơn của A không bù được phí 3 USD.",
      ),
    ],
    reading: source(
      "https://remittanceprices.worldbank.org/methodology",
      "World Bank: Remittance Prices Worldwide methodology",
      t(
        "Identify the fee and exchange-rate components that cannot be inferred from a zero sender fee.",
        "Chỉ ra những thành phần phí và tỷ giá mà nhãn ‘miễn phí bên gửi’ không cho biết.",
      ),
    ),
    check: [
      t(
        "Two quotes show the same delivery date and sender outlay. One has a zero sender fee. What figures are needed to rank them by the amount received?",
        "Hai báo giá cùng ngày nhận và cùng tổng tiền người gửi chi. Một bên miễn phí gửi. Cần số liệu gì để xếp theo khoản người nhận thực nhận?",
      ),
      t(
        "The amount actually converted, the quoted rate, and charges deducted from the recipient.",
        "Số tiền thực đem đổi, tỷ giá áp dụng và phí trừ bên nhận.",
      ),
      t(
        "Only the sender fee printed in the offer.",
        "Chỉ phí bên gửi in trên báo giá.",
      ),
      t(
        "Only the provider's stated transfer speed.",
        "Chỉ tốc độ chuyển tiền nhà cung cấp công bố.",
      ),
    ],
    explanation: t(
      "Net receipts depend on the conversion base and rate plus any charges after conversion. No single headline fee identifies the best quote.",
      "Số thực nhận phụ thuộc tiền đem đổi, tỷ giá và khoản trừ sau khi đổi. Chỉ nhìn một mức phí công bố không chọn được báo giá tốt nhất.",
    ),
    minutes: 21,
    workshop: true,
  }),
];
