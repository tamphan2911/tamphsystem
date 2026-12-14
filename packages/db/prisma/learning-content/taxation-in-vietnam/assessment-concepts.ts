import { p, type Text } from "./sources";

type Item = readonly [statement: Text, truth: boolean];
const yes = (en: string, vi: string): Item => [p(en, vi), true];
const no = (en: string, vi: string): Item => [p(en, vi), false];
export const concepts: Record<string, readonly Item[]> = {
  foundations: [
    yes(
      "The legal remitter can differ from the customer or seller who bears the economic burden.",
      "Bên nộp theo luật có thể khác bên mua hoặc bên bán chịu gánh nặng kinh tế.",
    ),
    no(
      "A reduced VAT rate applies whenever the seller and customer agree to it.",
      "Chỉ cần bên bán và khách hàng đồng ý là được áp thuế suất GTGT giảm.",
    ),
    yes(
      "An applicable legal provision has to be matched to the taxable event and its period.",
      "Phải đối chiếu quy định với sự kiện phát sinh thuế và kỳ tính thuế.",
    ),
    no(
      "The date on a consolidated text makes all its provisions effective on the same day.",
      "Ngày trên văn bản hợp nhất là ngày mọi điều khoản trong đó có hiệu lực.",
    ),
    yes(
      "A fixed amount per physical unit and a percentage of value measure different tax bases.",
      "Thuế theo mức tiền trên đơn vị hiện vật và thuế theo phần trăm giá trị có hai căn cứ khác nhau.",
    ),
    no(
      "A higher marginal rate always means the taxpayer pays that rate on the whole base.",
      "Thuế suất biên cao hơn luôn áp lên toàn bộ căn cứ tính thuế.",
    ),
    yes(
      "An arrear from 2025 is a separate issue from the end of new business licence fee collection in 2026.",
      "Nợ lệ phí môn bài năm 2025 là vấn đề riêng với việc chấm dứt thu mới từ năm 2026.",
    ),
    no(
      "An English commentary takes priority over the Vietnamese official legal text.",
      "Bình luận bằng tiếng Anh có giá trị ưu tiên hơn văn bản pháp luật tiếng Việt.",
    ),
    yes(
      "A tax can influence behaviour as well as finance public spending.",
      "Thuế có thể tác động đến hành vi, ngoài vai trò tạo nguồn chi ngân sách.",
    ),
    no(
      "A seller who remits the tax necessarily bears the whole economic burden.",
      "Bên bán nộp thuế thì nhất thiết chịu toàn bộ gánh nặng kinh tế.",
    ),
  ],
  customs: [
    yes(
      "The place of shipment and the legal origin of goods are separate facts.",
      "Nơi gửi hàng và xuất xứ theo quy định là hai dữ kiện khác nhau.",
    ),
    no(
      "A commercial invoice always establishes customs value without any further valuation review.",
      "Hóa đơn thương mại luôn đủ để xác định trị giá hải quan mà không cần xem xét thêm.",
    ),
    yes(
      "A specific duty is based on a quantity and a legally specified amount per unit.",
      "Thuế tuyệt đối tính theo số lượng và mức tiền trên một đơn vị do pháp luật quy định.",
    ),
    no(
      "Zero import duty is sufficient evidence that import VAT is also zero.",
      "Thuế nhập khẩu bằng 0 đủ để kết luận GTGT khâu nhập cũng bằng 0.",
    ),
    yes(
      "Classification evidence helps choose the tariff row independently of valuation.",
      "Căn cứ phân loại giúp chọn dòng biểu thuế, độc lập với việc xác định trị giá.",
    ),
    no(
      "Incoterms alone determine the legal import duty rate.",
      "Chỉ cần Incoterms là xác định được thuế suất nhập khẩu theo luật.",
    ),
    yes(
      "An applicable positive import duty can increase the import VAT base.",
      "Thuế nhập khẩu phải nộp có thể làm tăng giá tính GTGT nhập khẩu.",
    ),
    no(
      "Preferential origin evidence establishes that all conditions for an import VAT credit have been met.",
      "Chứng từ xuất xứ ưu đãi xác nhận đã đủ mọi điều kiện khấu trừ GTGT nhập khẩu.",
    ),
    yes(
      "Payment and customs documents are relevant to later verification of an import VAT credit.",
      "Chứng từ nộp tiền và hồ sơ hải quan cần được xem khi xác minh khấu trừ GTGT nhập khẩu.",
    ),
    no(
      "A rate explicitly supplied for a classroom example is a defensible tariff lookup for any real product.",
      "Thuế suất giả định trong bài học có thể dùng làm kết quả tra biểu thuế cho mọi mặt hàng thật.",
    ),
  ],
  excise: [
    yes(
      "Special consumption tax applies selectively to listed goods and services.",
      "Thuế TTĐB áp có chọn lọc với hàng hóa, dịch vụ được liệt kê.",
    ),
    no(
      "VAT-exclusive price necessarily means excise-exclusive price.",
      "Giá chưa GTGT nhất thiết cũng chưa có TTĐB.",
    ),
    yes(
      "An excise schedule may combine a percentage rate and a specific amount.",
      "Biểu TTĐB có thể kết hợp tỷ lệ phần trăm với mức thuế tuyệt đối.",
    ),
    no(
      "An ordinary licensed dance hall and a karaoke venue have the same excise rate in the 2026 cases.",
      "Vũ trường và karaoke được cấp phép có cùng mức TTĐB trong các ví dụ 2026.",
    ),
    yes(
      "Accompanying food can be included in revenue used to determine the karaoke tax base.",
      "Tiền đồ ăn đi kèm có thể nằm trong doanh thu xác định giá tính thuế karaoke.",
    ),
    no(
      "It is correct to multiply a tax-inclusive karaoke price directly by 30% to isolate the embedded excise.",
      "Nhân thẳng giá karaoke đã gồm TTĐB với 30% sẽ tách đúng phần thuế trong giá.",
    ),
    yes(
      "Rate schedules may distinguish years even if the product description is unchanged.",
      "Biểu thuế có thể đổi theo năm dù mô tả mặt hàng không đổi.",
    ),
    no(
      "The general temporary reduction to 8% VAT applies to the ordinary karaoke example.",
      "Ví dụ karaoke thông thường được giảm GTGT phổ biến xuống 8%.",
    ),
    yes(
      "On the same covered service, VAT and excise can be distinct liabilities.",
      "Với cùng dịch vụ chịu thuế, GTGT và TTĐB vẫn là hai khoản khác nhau.",
    ),
    no(
      "The simple domestic karaoke price formula is the only valuation rule for all excise imports.",
      "Công thức giá karaoke trong nước là cách xác định giá tính duy nhất cho mọi hàng nhập chịu TTĐB.",
    ),
  ],
  vat: [
    yes(
      "A zero-rated taxable supply is not identical to a non-taxable supply.",
      "Giao dịch chịu thuế suất 0% không giống giao dịch không chịu thuế.",
    ),
    no(
      "In December 2026 every supply normally rated 10% is charged 8%.",
      "Tháng 12/2026, mọi hàng hóa, dịch vụ thường chịu 10% đều áp 8%.",
    ),
    yes(
      "Output VAT can be reconciled line by line using separate rates for separate sale categories.",
      "Có thể đối chiếu GTGT đầu ra theo dòng với thuế suất riêng cho từng nhóm hàng bán.",
    ),
    no(
      "A purchase ledger entry, by itself, proves the VAT can be deducted.",
      "Chỉ cần có dòng ghi sổ mua hàng là được khấu trừ GTGT.",
    ),
    yes(
      "Payment evidence can change eligible input VAT without changing output VAT in a case.",
      "Chứng từ thanh toán có thể làm đổi đầu vào được trừ mà không làm đổi GTGT đầu ra.",
    ),
    no(
      "An input balance is necessarily an immediate cash VAT refund.",
      "Cứ có số thuế đầu vào chưa khấu trừ hết là được hoàn tiền ngay.",
    ),
    yes(
      "Ordinary small purchases from one seller in one day may have to be tested together for payment evidence.",
      "Các lần mua nhỏ cùng người bán, cùng ngày có thể phải cộng lại để kiểm tra chứng từ thanh toán.",
    ),
    no(
      "The direct method always deducts input VAT using the same formula as the credit method.",
      "Phương pháp trực tiếp luôn trừ GTGT đầu vào theo đúng công thức phương pháp khấu trừ.",
    ),
    yes(
      "Separate the applicable time window for temporary VAT relief from the underlying rate classification.",
      "Cần tách thời hạn giảm GTGT với việc xác định thuế suất theo nhóm hàng, dịch vụ.",
    ),
    no(
      "If VAT is not deducted, the purchase invoice should be deleted from the reconciliation records.",
      "Nếu GTGT không được khấu trừ thì nên xóa hóa đơn mua khỏi hồ sơ đối chiếu.",
    ),
  ],
  cit: [
    yes(
      "An administrative fine booked as an expense may need an add-back to taxable profit.",
      "Tiền phạt hành chính đã ghi chi phí cần được xem xét cộng lại khi tính thuế.",
    ),
    no(
      "Revenue is the same amount as taxable profit.",
      "Doanh thu bằng thu nhập tính thuế.",
    ),
    yes(
      "An eligible carried-forward tax loss must be checked before it is deducted.",
      "Phải xác minh số lỗ còn đủ điều kiện chuyển trước khi trừ.",
    ),
    no(
      "The corporate 15% and 17% rates are marginal bands on slices of accounting profit.",
      "Thuế suất TNDN 15% và 17% là các bậc lũy tiến đánh vào từng phần lợi nhuận kế toán.",
    ),
    yes(
      "A current-year temporary relief test and a previous-period rate test can use different revenue periods.",
      "Điều kiện giảm thuế của năm hiện tại và điều kiện chọn thuế suất kỳ trước có thể xét doanh thu hai kỳ khác nhau.",
    ),
    no(
      "A 30% reduction in tax payable means subtracting 30 percentage points from the selected rate.",
      "Giảm 30% số thuế phải nộp nghĩa là trừ 30 điểm phần trăm khỏi thuế suất.",
    ),
    yes(
      "Provisional payments are reconciled with liability after calculating tax and relief.",
      "Số tạm nộp được đối chiếu sau khi tính thuế và khoản giảm.",
    ),
    no(
      "Positive tax remaining at final settlement proves a late-payment charge is due.",
      "Quyết toán còn số thuế phải nộp là đủ để kết luận có tiền chậm nộp.",
    ),
    yes(
      "The accounts can retain a legitimate accounting expense that is not deductible for tax.",
      "Sổ kế toán vẫn có thể ghi đúng một khoản chi mà luật thuế không cho trừ.",
    ),
    no(
      "One invoice is always enough evidence to prove any business cost is deductible.",
      "Chỉ một hóa đơn luôn đủ chứng minh mọi chi phí kinh doanh được trừ.",
    ),
  ],
  pit: [
    yes(
      "Nationality alone does not establish tax residency.",
      "Không xác định tình trạng cư trú thuế chỉ dựa vào quốc tịch.",
    ),
    no(
      "A family deduction is subtracted directly from tax already calculated.",
      "Giảm trừ gia cảnh trừ thẳng vào số tiền thuế đã tính.",
    ),
    yes(
      "Resident wage rules of Law 109 apply from the 2026 tax period, despite the general July effective date.",
      "Quy định tiền lương của cá nhân cư trú theo Luật 109 áp từ kỳ tính thuế 2026 dù ngày hiệu lực chung vào tháng 7.",
    ),
    no(
      "A resident at a 31 million monthly taxable base pays 20% on all 31 million.",
      "Cá nhân cư trú có thu nhập tính thuế tháng 31 triệu chịu 20% trên cả 31 triệu.",
    ),
    yes(
      "The annual settlement compares annual liability with verified withholding.",
      "Quyết toán năm đối chiếu số thuế phải nộp cả năm với số đã khấu trừ có căn cứ.",
    ),
    no(
      "The course applies the temporary business-income relief directly to the resident's wages.",
      "Khóa học áp giảm thuế thu nhập kinh doanh trực tiếp lên tiền lương người cư trú.",
    ),
    yes(
      "In the 2026 example an eligible dependent must satisfy the required conditions for the relevant period.",
      "Trong ví dụ năm 2026, người phụ thuộc phải đủ điều kiện trong kỳ đang xét.",
    ),
    no(
      "A 10% top marginal rate implies a 10% average rate on the resident's entire positive taxable base above 10 million.",
      "Mức thuế biên cao nhất 10% đồng nghĩa thuế suất bình quân 10% đối với toàn bộ thu nhập tính thuế trên 10 triệu.",
    ),
    yes(
      "An uneven wage pattern can make an annual computation differ from summing standalone monthly tax calculations.",
      "Lương không đều có thể làm phép tính cả năm khác tổng số thuế tính riêng từng tháng.",
    ),
    no(
      "Gross receipts and taxable wages are interchangeable in a payroll calculation.",
      "Có thể dùng tổng tiền nhận và thu nhập chịu thuế từ lương thay cho nhau khi tính thuế.",
    ),
  ],
  administration: [
    yes(
      "For the ordinary December goods sale described, ownership transfer can precede cash receipt and still trigger the invoice.",
      "Với giao dịch bán hàng thông thường của bài tháng 12, chuyển quyền sở hữu trước khi thu tiền vẫn làm phát sinh nghĩa vụ lập hóa đơn.",
    ),
    no(
      "A return acknowledgement is proof that the tax amount has been paid.",
      "Thông báo tiếp nhận tờ khai chứng minh đã nộp tiền thuế.",
    ),
    yes(
      "The new administration law has transition rules; an older slide does not settle a late-2026 case.",
      "Luật Quản lý thuế mới có quy định chuyển tiếp; không thể dùng slide cũ để kết luận cho cuối năm 2026.",
    ),
    no(
      "A routine service completed with no advance must always be invoiced on the later cash receipt date.",
      "Dịch vụ thông thường đã hoàn thành, không thu trước, luôn phải lập hóa đơn khi thu tiền sau đó.",
    ),
    yes(
      "A correction to the e-invoice and a review of the filed return are separate steps.",
      "Xử lý hóa đơn điện tử và xem lại tờ khai đã nộp là hai bước riêng.",
    ),
    no(
      "A spreadsheet edit by itself legally corrects the electronic invoice already issued.",
      "Chỉ sửa bảng tính là đã xử lý hợp lệ hóa đơn điện tử phát hành trước đó.",
    ),
    yes(
      "Partial payment can change the principal for the later part of a late-payment calculation.",
      "Nộp một phần có thể làm đổi nợ gốc làm căn cứ tính tiền chậm nộp cho khoảng sau.",
    ),
    no(
      "A late-payment amount is always the same as a fine for a late return.",
      "Tiền chậm nộp luôn là tiền phạt nộp tờ khai trễ.",
    ),
    yes(
      "A supplementary return can require checking inspection status and scope.",
      "Trước khi khai bổ sung có thể phải kiểm tra tình trạng và phạm vi thanh tra, kiểm tra.",
    ),
    no(
      "Every calendar difference counts as chargeable days without checking the legal dates or exceptions.",
      "Mọi chênh lệch ngày trên lịch đều là ngày bị tính tiền chậm nộp, không cần xem hạn hay ngoại lệ.",
    ),
  ],
  reconciliation: [
    yes(
      "A single import VAT amount can be traced to two records but credited only once.",
      "Một khoản GTGT khâu nhập có thể truy từ hai hồ sơ nhưng chỉ khấu trừ một lần.",
    ),
    no(
      "Employee withholding automatically reduces the employer's own corporate income tax.",
      "Thuế đã khấu trừ của nhân viên tự động làm giảm thuế TNDN của công ty.",
    ),
    yes(
      "Missing input VAT evidence can affect the VAT return without changing tax already paid at customs.",
      "Thiếu chứng từ đầu vào có thể làm đổi tờ khai GTGT mà không đổi số thuế đã nộp ở hải quan.",
    ),
    no(
      "A monthly VAT return and an annual corporate reconciliation can be compared without labeling periods.",
      "Có thể đối chiếu tờ khai GTGT tháng và bảng TNDN năm mà không ghi rõ kỳ.",
    ),
    yes(
      "A correction should keep a record of the original result and the reason for the change.",
      "Khi điều chỉnh cần lưu kết quả cũ và lý do thay đổi.",
    ),
    no(
      "In a reconciliation, missing documentation should be replaced by an unsupported estimate to make totals match.",
      "Khi đối chiếu, nên thay chứng từ thiếu bằng số ước không có căn cứ để khớp tổng.",
    ),
    yes(
      "The customs, VAT, corporate and payroll records need separate subtotals.",
      "Hồ sơ hải quan, GTGT, TNDN và tiền lương cần có tổng riêng.",
    ),
    no(
      "A new tariff can never affect another tax calculation in the same import.",
      "Thuế suất nhập khẩu mới không bao giờ ảnh hưởng đến phép tính thuế khác của cùng lô hàng.",
    ),
    yes(
      "A payroll withholding difference is not by itself a finding about the employee's yearly tax.",
      "Chênh lệch khấu trừ tiền lương chưa đủ để kết luận về thuế cả năm của cá nhân.",
    ),
    no(
      "Once the VAT total balances, there is no need to identify a duplicated source document.",
      "Nếu tổng GTGT khớp thì không cần tìm chứng từ nguồn bị ghi trùng.",
    ),
  ],
};
