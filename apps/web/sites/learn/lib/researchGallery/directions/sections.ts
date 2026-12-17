import type { LocalText, ResearchField } from "../fields";
import type { frames } from "./frames";

export type Direction = {
  slug: string;
  frame: keyof typeof frames;
  question: LocalText;
  records: LocalText;
  contribution: LocalText;
  design: LocalText;
  references: number[];
};

type Section = {
  slug: string;
  field: ResearchField;
  label: LocalText;
  ideas: Direction[];
};

export const sections: Section[] = [
  {
    slug: "bank-efficiency", field: "finance-banking",
    label: ["Bank productivity and efficiency","Năng suất và hiệu quả ngân hàng"],
    ideas: [
      {
        slug: "frontiers", frame: "banks", references: [47,48,49,50,54,55,59,63,86,90],
        records: ["Staff costs, deposits, fixed assets, loan balances and arrears by bank-year.","Chi phí nhân sự, tiền gửi, tài sản cố định, dư nợ và nợ quá hạn theo ngân hàng và năm."],
        question: ["Which Vietnamese banks remain efficient when the definition of output changes?","Ngân hàng nào ở Việt Nam vẫn hoạt động hiệu quả khi thay đổi cách đo đầu ra?"],
        contribution: ["Separate persistent operating skill from an advantage created by counting risky loans as output.","Phân biệt năng lực vận hành bền vững với lợi thế do tính cả các khoản vay rủi ro vào đầu ra."],
        design: ["Use labor, deposits and fixed assets to estimate efficiency frontiers with total then performing loans. Bootstrap ranks by bank and compare with a stochastic frontier. If ranks move mainly with loan quality, publish rank intervals rather than a league table.","Dùng lao động, tiền gửi và tài sản cố định làm đầu vào. Lần lượt lấy tổng dư nợ và dư nợ đang trả đúng hạn làm đầu ra. Lấy mẫu lại theo ngân hàng, đối chiếu với biên ngẫu nhiên. Nếu thứ hạng chủ yếu thay đổi theo chất lượng nợ, hãy báo cáo khoảng thứ hạng."],
      },
      {
        slug: "mergers", frame: "banks", references: [51,62,64,65,78],
        records: ["Merger dates, predecessor accounts, branch closures, write-offs and costs.","Ngày sáp nhập, báo cáo từng bên trước sáp nhập, chi nhánh đóng cửa, nợ xóa và chi phí."],
        question: ["Do bank mergers eliminate duplicated costs or just move loans off the books?","Sáp nhập ngân hàng giúp giảm chi phí trùng lặp hay chỉ làm thay đổi cách ghi nhận dư nợ?"],
        contribution: ["Test whether branch overlap predicts genuine savings after following the same combined balance sheet through a merger.","Kiểm tra xem mức độ trùng lặp mạng lưới có dự báo khoản tiết kiệm thật khi theo dõi cùng phạm vi tài sản trước và sau sáp nhập."],
        design: ["Reconstruct both predecessor banks as one entity before the deal. Compare cost per performing loan with matched nonmergers in event time. Separate write-offs and branch closures; reject savings if the difference predates consolidation.","Cộng gộp số liệu hai ngân hàng trước sáp nhập. So chi phí trên một đồng dư nợ tốt với các ngân hàng tương đồng không sáp nhập theo từng năm quanh giao dịch. Tách xóa nợ khỏi đóng chi nhánh và kiểm tra chênh lệch đã có từ trước chưa."],
      },
      {
        slug: "disruptions", frame: "banks", references: [53,58,166,167,169],
        records: ["Quarterly payment fees, trading gains, insurance commissions and operating profit.","Phí thanh toán, lãi kinh doanh, hoa hồng bảo hiểm và lợi nhuận hoạt động từng quý."],
        question: ["Which sources of bank income continue to pay during a disruption?","Nguồn thu nào của ngân hàng vẫn duy trì được khi hoạt động kinh tế gián đoạn?"],
        contribution: ["Distinguish recurring payment fees from trading windfalls in the apparent protection offered by diversification.","Tách phí thanh toán định kỳ khỏi lãi kinh doanh bất thường để xác định nguồn thu nào thực sự giúp ngân hàng chống chịu."],
        design: ["Freeze income shares before each shock. Interact them with disruption dates in a bank and quarter fixed-effects model of operating profit. Exclude securities gains, test earlier placebo dates and compare recovery time, not just the initial fall.","Cố định cơ cấu thu trước mỗi cú sốc. Ước lượng lợi nhuận hoạt động với hiệu ứng cố định ngân hàng và quý, cho tỷ trọng thu tương tác với thời điểm gián đoạn. Bỏ lãi chứng khoán, thử mốc giả trước sự kiện và so thời gian phục hồi."],
      },
    ],
  },
  {
    slug: "risk", field: "finance-banking",
    label: ["Capital, credit and stability","Vốn, tín dụng và ổn định ngân hàng"],
    ideas: [
      {
        slug: "liquidity", frame: "banks", references: [72,85,87,102],
        records: ["Issue dates, capital movements and the maturity structure of loans and deposits.","Ngày phát hành, biến động vốn, cơ cấu kỳ hạn cho vay và tiền gửi."],
        question: ["Does new bank capital support liquidity creation more than retained earnings?","Tăng vốn bằng phát hành cổ phần có giúp ngân hàng tạo thanh khoản tốt hơn giữ lại lợi nhuận?"],
        contribution: ["A higher capital ratio can reflect shrinking assets. Trace the source of the change before interpreting a lending response.","Tỷ lệ vốn tăng có thể do tài sản thu hẹp. Cần xác định nguồn thay đổi trước khi giải thích phản ứng cho vay."],
        design: ["Split paid-in capital, retained earnings and asset contraction. Estimate local projections of liquid liabilities funding illiquid assets over eight quarters. Compare banks with similar earlier deposit trends; a response before issuance signals selection.","Tách vốn góp, lợi nhuận giữ lại và phần giảm tài sản. Dùng phép chiếu cục bộ để theo dõi nguồn vốn có tính thanh khoản cao tài trợ tài sản khó bán trong tám quý. Ghép ngân hàng có xu hướng tiền gửi gần nhau. Nếu phản ứng xuất hiện trước phát hành, cần xét sai lệch chọn mẫu."],
      },
      {
        slug: "buffers", frame: "banks", references: [77,81,83,93,96,113],
        records: ["Applicable capital minima by date, risk-weighted assets, equity and new lending.","Mức vốn tối thiểu áp dụng từng kỳ, tài sản có rủi ro, vốn chủ sở hữu và giải ngân mới."],
        question: ["When do capital buffers protect lending during losses?","Khi nào phần vốn dự phòng giúp ngân hàng duy trì cho vay lúc chịu lỗ?"],
        contribution: ["Test whether resilience comes from usable equity or from shifting loans into less risky accounting categories.","Kiểm tra sức chống chịu đến từ vốn chủ sở hữu thực có hay việc chuyển tài sản sang nhóm có trọng số rủi ro thấp hơn."],
        design: ["Measure capital headroom before a loss episode. Estimate a threshold panel for subsequent credit growth by ownership. Compare simple equity over assets with risk-weighted ratios and verify thresholds in later years. An unstable cutoff is not a policy target.","Đo phần vốn vượt yêu cầu trước đợt thua lỗ. Ước lượng mô hình bảng có ngưỡng cho tăng trưởng tín dụng sau đó theo nhóm sở hữu. Đối chiếu tỷ lệ vốn trên tài sản với tỷ lệ tính theo trọng số rủi ro, kiểm tra lại ngưỡng ở các năm sau."],
      },
      {
        slug: "cycles", frame: "banks", references: [73,80,84,108,118,320,401],
        records: ["Provision flows, overdue balances, restructurings and subsequent loan write-offs.","Chi phí dự phòng, dư nợ quá hạn, cơ cấu nợ và nợ xóa các kỳ sau."],
        question: ["Do provisions anticipate credit losses or follow the earnings cycle?","Ngân hàng trích lập trước khi nợ xấu tăng hay điều chỉnh theo chu kỳ lợi nhuận?"],
        contribution: ["Separate changes in the timing of loss recognition from changes in underlying borrower quality.","Tách thay đổi thời điểm ghi nhận tổn thất khỏi thay đổi khả năng trả nợ của khách hàng."],
        design: ["Regress future write-offs at one to three years on provisions beyond those explained by current arrears. Compare downturn and expansion cohorts out of time. Repeat excluding restructuring years; a relation only with current profit weakens the warning claim.","Tách phần dự phòng chưa giải thích được bằng nợ quá hạn hiện tại. Dùng phần này dự báo nợ xóa sau một đến ba năm, kiểm tra riêng giai đoạn suy giảm và phục hồi trên các năm chưa dùng để ước lượng. Loại năm cơ cấu nợ; nếu chỉ liên hệ với lợi nhuận hiện tại thì tín hiệu cảnh báo yếu."],
      },
      {
        slug: "discipline", frame: "banks", references: [79,182,304,305,306,309,310],
        records: ["Maturity-specific rate sheets, deposit notes and dated risk announcements.","Biểu lãi suất từng kỳ hạn, thuyết minh tiền gửi và ngày công bố thông tin rủi ro."],
        question: ["Do risky banks retain depositors by raising rates rather than losing balances?","Ngân hàng rủi ro có giữ được tiền gửi nhờ tăng lãi suất không?"],
        contribution: ["A quantity-only test misses the price paid to retain funding. Distinguish repricing from withdrawals around dated disclosures.","Chỉ nhìn số dư sẽ bỏ qua chi phí giữ chân người gửi. Tách điều chỉnh lãi suất khỏi rút tiền quanh ngày công bố thông tin."],
        design: ["Require archived rates at the same maturity and customer deposit balances, excluding issued securities. Compare matched banks before and after adverse disclosures, checking earlier rate changes. Without a long common history, stop before inferring depositor behavior.","Cần lịch sử lãi suất cùng kỳ hạn và tiền gửi khách hàng, không gộp giấy tờ có giá. Ghép ngân hàng tương đồng trước và sau tin bất lợi; kiểm tra lãi suất có tăng trước tin không. Nếu thời gian quan sát chung quá ngắn, không suy luận hành vi người gửi tiền."],
      },
      {
        slug: "microfinance", frame: "private", references: [392],
        records: ["Branch arrears, borrower repayment histories, applications and decisions.","Nợ quá hạn từng chi nhánh, lịch sử trả nợ, hồ sơ vay và quyết định duyệt."],
        question: ["Does a rise in overdue microloans restrict repeat access for reliable borrowers?","Nợ quá hạn tăng có khiến người vay tài chính vi mô trả đúng hạn khó vay lại?"],
        contribution: ["Distinguish institutional sustainability from rationing that shifts costs to otherwise reliable clients.","Phân biệt việc tổ chức duy trì khả năng hoạt động với việc đẩy chi phí sang khách hàng vốn trả nợ đúng hạn."],
        design: ["Link anonymized repayment cohorts to branch-level balances overdue over 30 days. Estimate time to renewal with competing exits and branch effects. Separate rejected applications from people who never reapply; without applications, report renewals only.","Ghép lịch sử trả nợ đã ẩn danh với tỷ lệ dư nợ quá hạn trên 30 ngày theo chi nhánh. Ước lượng thời gian đến lần vay lại, phân biệt các lý do rời mẫu. Tách hồ sơ bị từ chối khỏi trường hợp không nộp lại; nếu thiếu hồ sơ chỉ báo cáo tỷ lệ vay lại."],
      },
    ],
  },
  {
    slug: "competition", field: "finance-banking",
    label: ["Bank strategy and competition","Chiến lược và cạnh tranh ngân hàng"],
    ideas: [
      {
        slug: "geography", frame: "banks", references: [173,174,176,177,179,189],
        records: ["Branch registers, loan geography, provincial jobs and local industry shocks.","Danh bạ chi nhánh, địa bàn cho vay, lao động từng tỉnh và cú sốc ngành địa phương."],
        question: ["When does branch expansion concentrate rather than diversify credit risk?","Khi nào mở rộng mạng lưới lại khiến rủi ro tín dụng tập trung hơn?"],
        contribution: ["Two provinces can share the same industry shock. Measure common exposure instead of counting locations.","Hai tỉnh có thể cùng chịu một cú sốc ngành. Đo mức độ rủi ro chung thay vì chỉ đếm địa bàn."],
        design: ["Link dated branch locations to provincial employment by industry. Build a correlation-weighted exposure index before each shock and compare its ability to predict arrears with branch counts. Validate against geographic loan notes; locations alone cannot establish lending exposure.","Ghép địa chỉ chi nhánh theo năm với lao động từng ngành ở mỗi tỉnh. Lập chỉ số phơi nhiễm có tính tương quan trước cú sốc, so khả năng dự báo nợ quá hạn với số chi nhánh. Dùng thuyết minh dư nợ theo vùng để kiểm tra vì địa chỉ không cho biết nơi thực sự cho vay."],
      },
      {
        slug: "fee-income", frame: "banks", references: [168,170,178,180,181,183,384,390],
        records: ["Recurring and upfront commissions, average earning assets and interest income.","Hoa hồng định kỳ và nhận trước, tài sản sinh lãi bình quân và thu nhập lãi."],
        question: ["Are fees a hedge against declining interest margins or another bet on the same borrowers?","Phí dịch vụ có bù được biên lãi giảm hay vẫn phụ thuộc vào cùng nhóm người vay?"],
        contribution: ["Test whether the apparent hedge survives removing credit-linked fees and one-off commissions.","Kiểm tra khả năng bù đắp sau khi loại phí gắn với khoản vay và hoa hồng bất thường."],
        design: ["Measure covariance between changes in margin and recurring fee income within banks. Estimate downside dependence at low margins and stratify by ownership. Compare next-year cash earnings with and without upfront insurance fees.","Đo hiệp phương sai giữa biến động biên lãi và phí thường xuyên trong từng ngân hàng. Ước lượng mức phụ thuộc khi biên lãi xuống thấp, tách theo sở hữu. Đối chiếu lợi nhuận bằng tiền năm sau khi tính và không tính phí bảo hiểm nhận trước."],
      },
      {
        slug: "market-power", frame: "banks", references: [61,76,175,185,387,389],
        records: ["Opening dates, regional loan rates, funding costs and arrears by origination year.","Ngày mở điểm giao dịch, lãi suất vùng, chi phí vốn và nợ quá hạn theo năm giải ngân."],
        question: ["Does stronger competition improve loan pricing without weakening underwriting?","Cạnh tranh mạnh hơn có giúp giảm giá vốn vay mà vẫn giữ chất lượng thẩm định?"],
        contribution: ["Measure borrower price and subsequent losses together to separate cost discipline from underpricing risk.","Xét đồng thời chi phí vay và tổn thất sau đó để phân biệt tiết giảm chi phí với định giá rủi ro quá thấp."],
        design: ["Match local entry dates to pre-entry branch networks. Compare spreads and subsequent delinquency in exposed and similar unexposed regions, plotting event leads. Require regional outcomes; national accounts alone support only a bank-level exposure test.","Ghép thời điểm đối thủ gia nhập với mạng lưới sẵn có. So chênh lệch lãi suất và nợ quá hạn sau đó giữa các vùng tương đồng, vẽ xu hướng trước sự kiện. Nếu chỉ có báo cáo toàn ngân hàng, giới hạn kết luận ở mức độ tiếp xúc cạnh tranh."],
      },
      {
        slug: "human-capital", frame: "banks", references: [99,349,350,351,352],
        records: ["Training records, employee counts, compensation and loan quality by vintage.","Hồ sơ đào tạo, số nhân viên, thù lao và chất lượng nợ theo lứa giải ngân."],
        question: ["Do investments in bank staff reduce later credit losses or just reflect current profits?","Đầu tư vào nhân sự ngân hàng giúp giảm tổn thất tín dụng về sau hay chỉ phản ánh lợi nhuận hiện tại?"],
        contribution: ["Distinguish capability building from bonuses and accounting ratios that include the profit being explained.","Tách chi phí nâng năng lực khỏi tiền thưởng và các chỉ số chứa chính lợi nhuận cần giải thích."],
        design: ["Extract training hours, headcount and pay per employee. Fit distributed lags for impaired loans, controlling for size and earlier income mix. Compare with a value-added index excluding current profits. Test whether future training predicts past losses.","Thu thập giờ đào tạo, số nhân viên và chi phí bình quân. Ước lượng độ trễ phân phối cho nợ suy giảm chất lượng, kiểm soát quy mô và cơ cấu thu trước đó. So với chỉ số giá trị gia tăng loại lợi nhuận hiện tại; thử dùng đào tạo tương lai để giải thích tổn thất quá khứ."],
      },
    ],
  },
  {
    slug: "corporate", field: "finance-banking",
    label: ["Corporate funding and liquidity","Tài trợ doanh nghiệp và thanh khoản"],
    ideas: [
      {
        slug: "maturity", frame: "listed", references: [104,105,106,112,395,397],
        records: ["Original debt schedules, amendments, capital spending and forward orders.","Lịch trả nợ gốc, phụ lục sửa đổi, chi đầu tư và đơn hàng đã nhận."],
        question: ["Which firms cut investment when long-term funding becomes scarce?","Doanh nghiệp nào cắt đầu tư khi nguồn vốn dài hạn khan hiếm?"],
        contribution: ["Separate refinancing pressure from a decline in demand by using debt due dates fixed before credit conditions tighten.","Dùng lịch trả nợ đã xác lập từ trước khi tín dụng thắt chặt để tách áp lực đảo nợ khỏi suy giảm nhu cầu."],
        design: ["Collect maturity ladders, capital expenditure and order growth. Compare investment around credit contractions by predetermined debt due, with firm and industry-year effects. Exclude renegotiated maturities and test leads before interpreting the gap.","Lấy lịch đáo hạn, chi đầu tư và tăng trưởng đơn hàng. So đầu tư quanh đợt thắt chặt theo dư nợ đến hạn đã biết, dùng hiệu ứng doanh nghiệp và ngành theo năm. Loại khoản đã đàm phán lại và kiểm tra xu hướng trước sự kiện."],
      },
      {
        slug: "supplier-credit", frame: "listed", references: [290,296,297,298,299],
        records: ["Loan renewals, credit terms, buyer–supplier links and overdue invoices.","Gia hạn tín dụng, điều khoản bán chịu, liên kết mua bán và hóa đơn quá hạn."],
        question: ["Do suppliers replace lost bank credit or inherit their buyers’ distress?","Nhà cung cấp bù đắp tín dụng ngân hàng bị mất hay phải gánh khó khăn của người mua?"],
        contribution: ["Distinguish an agreed extension of payment terms from involuntary arrears that propagate distress.","Phân biệt gia hạn thanh toán theo thỏa thuận với nợ quá hạn làm khó khăn lan sang nhà cung cấp."],
        design: ["Compare changes in payables after exposure to lender tightening against receivable aging, cash and supplier write-offs. Estimate nonlinear effects by prior constraints. Require linked counterparties before claiming transmission and test whether sales collapsed first.","Đối chiếu biến động phải trả khi ngân hàng siết cho vay với tuổi nợ phải thu, tiền mặt và nợ xóa của bên bán. Ước lượng quan hệ phi tuyến theo mức hạn chế vốn ban đầu. Cần nối đúng đối tác và kiểm tra doanh thu có giảm trước không."],
      },
      {
        slug: "receivables", frame: "listed", references: [124,266,291,292,293,294,295],
        records: ["Receivable days, customer overlap, sales, ownership and industry codes.","Số ngày phải thu, khách hàng trùng nhau, doanh thu, sở hữu và mã ngành."],
        question: ["Do firms copy peers’ credit terms or respond to a common buyer shock?","Doanh nghiệp bắt chước chính sách bán chịu của đối thủ hay cùng chịu cú sốc từ người mua?"],
        contribution: ["Test imitation against shared demand using firms with similar products but different customer networks.","Đối chiếu hành vi bắt chước với biến động cầu chung giữa các doanh nghiệp cùng sản phẩm nhưng khác mạng lưới khách hàng."],
        design: ["Estimate adjustment in receivable days toward lagged peer medians excluding the firm. Compare overlapping and independent customer groups by ownership. Reassign peers within industries; an equally strong placebo undermines imitation.","Ước lượng tốc độ điều chỉnh số ngày phải thu về trung vị trễ của nhóm cùng ngành, loại chính doanh nghiệp. So nhóm chung và khác khách hàng theo sở hữu. Hoán đổi nhóm đối chứng trong ngành; nếu kết quả tương tự thì khó kết luận có bắt chước."],
      },
      {
        slug: "cash", frame: "listed", references: [132,134,137,378,380,393],
        records: ["Restricted balances, accruals, plant locations, air monitoring and investment.","Tiền hạn chế sử dụng, dồn tích, vị trí nhà máy, quan trắc không khí và đầu tư."],
        question: ["Does cash accumulated under uncertainty fund investment when the shock ends?","Tiền tích lũy trong giai đoạn bất định có được dùng đầu tư khi cú sốc qua đi?"],
        contribution: ["Separate precautionary balances from apparent liquidity created by reporting choices or restricted deposits.","Phân biệt tiền dự phòng với thanh khoản chỉ có trên sổ sách do cách ghi nhận hoặc tiền gửi bị hạn chế sử dụng."],
        design: ["Rebuild unrestricted cash from notes. Track its use after local pollution shocks or financing disruptions using exposure measured beforehand. Compare high and low accrual quality, control for seasonal inventories and repeat on operating cash flow.","Dựng lại tiền được tự do sử dụng từ thuyết minh. Theo dõi sử dụng tiền sau cú sốc ô nhiễm địa phương hoặc gián đoạn vốn, đo mức tiếp xúc từ trước. So nhóm chất lượng dồn tích khác nhau, kiểm soát mùa vụ tồn kho và kiểm tra bằng dòng tiền kinh doanh."],
      },
    ],
  },
  {
    slug: "asset-pricing", field: "finance-banking",
    label: ["Markets and sustainable investment","Thị trường và đầu tư bền vững"],
    ideas: [
      {
        slug: "crashes", frame: "listed", references: [257,261,263,264,396],
        records: ["Timestamped ESG disclosures, assurance statements, corporate actions and weekly quotes.","Ngày công bố ESG, xác nhận độc lập, sự kiện doanh nghiệp và giá tuần."],
        question: ["Is a sustainability disclosure useful before a stock price crash?","Công bố thông tin bền vững có giúp nhận diện nguy cơ giá cổ phiếu sụt mạnh?"],
        contribution: ["Compare independently verified metrics with generic statements to test whether disclosure reduces hidden bad news.","So số liệu có xác nhận độc lập với cam kết chung để kiểm tra khả năng giảm tích tụ tin xấu."],
        design: ["Timestamp reports and estimate downside skew and crash incidence from market-adjusted weekly returns over the next year. Compare changes within firms, controlling for illiquidity. Repeat with executable prices after limit days and prior-year returns as placebo.","Ghi ngày công bố, tính độ lệch về phía giảm và số lần sụt mạnh từ lợi suất tuần đã loại ảnh hưởng thị trường trong năm kế tiếp. So trong từng doanh nghiệp, kiểm soát thanh khoản. Thử giá giao dịch sau ngày chạm sàn và dùng lợi suất năm trước làm phép thử giả."],
      },
      {
        slug: "contagion", frame: "market", references: [367,379],
        records: ["Domestic and international quotes with time zones, market closures and exchange rates.","Giá trong và ngoài nước kèm múi giờ, ngày nghỉ giao dịch và tỷ giá."],
        question: ["Which international shocks reach Vietnam after controlling for nonoverlapping trading hours?","Cú sốc quốc tế nào còn lan tới Việt Nam sau khi điều chỉnh giờ giao dịch lệch nhau?"],
        contribution: ["Separate synchronization artifacts and common volatility from transmission that survives the next local opening.","Tách tương quan do lệch múi giờ và biến động chung khỏi ảnh hưởng còn tồn tại lúc mở cửa phiên Việt Nam."],
        design: ["Align closes to the first tradable Vietnamese session. Fit dynamic conditional correlation models to filtered returns and compare crisis changes with matched volatile weeks. Shift dates by a session and exclude holidays to test clock sensitivity.","Ghép giá đóng cửa nước ngoài với phiên Việt Nam đầu tiên có thể giao dịch. Ước lượng tương quan có điều kiện động trên lợi suất đã lọc, đối chiếu tuần khủng hoảng với tuần biến động tương tự. Dịch một phiên và loại ngày nghỉ để kiểm tra ảnh hưởng thời gian."],
      },
      {
        slug: "esg-frontier", frame: "market", references: [208,249],
        records: ["Historical carbon and governance metrics, benchmark weights and transaction costs.","Chỉ tiêu phát thải và quản trị theo kỳ, tỷ trọng danh mục chuẩn và chi phí giao dịch."],
        question: ["Does the cost of a greener portfolio survive disagreement over ESG scores?","Chi phí xây dựng danh mục xanh hơn có thay đổi khi các cách chấm điểm ESG bất đồng?"],
        contribution: ["Distinguish a genuine risk and sustainability trade-off from constraints imposed by missing ratings and sector weights.","Tách đánh đổi thật giữa rủi ro và bền vững khỏi ảnh hưởng của điểm bị thiếu và tỷ trọng ngành."],
        design: ["Construct carbon and governance scores from reports available on each rebalance date. Trace attainable net Sharpe ratios for successive sustainability constraints. Block-bootstrap returns and compare sector-neutral portfolios under alternative missing-score rules.","Lập điểm phát thải và quản trị từ báo cáo đã công bố tại ngày tái cân bằng. Vẽ đường biên Sharpe sau chi phí khi tăng dần ràng buộc bền vững. Lấy mẫu lại lợi suất theo khối, giữ trung lập ngành và thay quy tắc xử lý thiếu điểm."],
      },
      {
        slug: "climate-loans", frame: "banks", references: [241,243,245,247,267],
        records: ["Green loan taxonomy, regional arrears, flood maps and portfolio exposures.","Tiêu chí tín dụng xanh, nợ quá hạn theo vùng, bản đồ lũ và cơ cấu danh mục."],
        question: ["Does green lending protect loan quality after extreme weather?","Cho vay xanh có giúp duy trì chất lượng tín dụng sau thời tiết cực đoan?"],
        contribution: ["Separate portfolio selection from loss protection by comparing banks with similar prior borrower geography.","So ngân hàng có địa bàn khách hàng tương đồng từ trước để tách lựa chọn danh mục khỏi khả năng hạn chế tổn thất."],
        design: ["Map disclosed sector and province exposures to flood intensity and lagged green loan shares. Estimate event-time changes in arrears relative to less exposed banks. Require consistent green definitions and test unaffected locations and pre-flood years.","Ghép dư nợ theo ngành và tỉnh với mức độ ngập và tỷ trọng tín dụng xanh kỳ trước. Ước lượng nợ quá hạn quanh sự kiện so với ngân hàng ít chịu ảnh hưởng. Chuẩn hóa tiêu chí xanh, thử địa bàn không ngập và các năm trước lũ."],
      },
    ],
  },
  {
    slug: "digital-banks", field: "fintech",
    label: ["Digital banking and competition","Ngân hàng số và cạnh tranh"],
    ideas: [
      {
        slug: "technology", frame: "banks", references: [46,56,75,198,391],
        records: ["Dated launch passages, comparable active-user counts, costs and transaction volumes.","Đoạn báo cáo ghi ngày vận hành, số người dùng cùng định nghĩa, chi phí và lượng giao dịch."],
        question: ["Which digital investments reduce the cost of serving an active bank customer?","Khoản đầu tư số nào giúp giảm chi phí phục vụ một khách hàng đang hoạt động?"],
        contribution: ["Measure deployment rather than announcements and distinguish migration of existing transactions from expansion of access.","Đo thời điểm vận hành thay vì thông báo, phân biệt chuyển giao dịch cũ sang kênh số với mở rộng tiếp cận."],
        design: ["Train a bilingual sentence classifier on dated launch evidence with bank-held-out validation. Audit precision by year, then compare cost per active customer around verified launches. Reestimate using transaction volume; sparse reports cannot establish productivity.","Huấn luyện bộ phân loại câu song ngữ từ bằng chứng triển khai có ngày, kiểm tra trên ngân hàng chưa dùng để học. Đánh giá độ chính xác theo năm rồi so chi phí mỗi khách hàng hoạt động quanh ngày vận hành. Đổi mẫu số sang số giao dịch; không kết luận nếu báo cáo quá thưa."],
      },
      {
        slug: "partnerships", frame: "banks", references: [199,200,205,207,238],
        records: ["Partnership announcements, live integration dates, partner IDs and loan originations.","Thông báo hợp tác, ngày kết nối thực tế, mã đối tác và hồ sơ giải ngân."],
        question: ["Do bank–FinTech alliances expand credit or redirect existing loans?","Hợp tác ngân hàng và FinTech mở rộng tín dụng hay chỉ chuyển kênh cho khoản vay cũ?"],
        contribution: ["Trace changes through the partner network, including effects on competitors sharing a platform.","Theo dõi thay đổi trên mạng lưới đối tác, kể cả đối thủ cùng sử dụng một nền tảng."],
        design: ["Build a dated bank–platform graph of live integrations. Cluster networks using only prior links, then estimate changes in new-to-bank lending around launches. Match on prior growth and compare signed but inactive partnerships. Without origination data restrict claims to loan mix.","Dựng mạng lưới ngân hàng và nền tảng theo ngày kết nối thực tế. Phân cụm từ liên kết đã có, đo thay đổi cho vay khách hàng mới quanh thời điểm ra mắt. Ghép theo tăng trưởng trước đó, so với hợp tác đã ký nhưng chưa triển khai. Thiếu hồ sơ giải ngân thì chỉ xét cơ cấu dư nợ."],
      },
      {
        slug: "platform-credit", frame: "global", references: [206,211,214,218,219,226,307],
        records: ["Platform loans by origin, reporting mandates and household credit shares.","Khoản vay nền tảng theo nguồn, yêu cầu báo cáo và tỷ trọng tín dụng hộ gia đình."],
        question: ["When does platform lending amplify a household credit boom?","Khi nào cho vay qua nền tảng làm khuếch đại bùng nổ tín dụng hộ gia đình?"],
        contribution: ["Test whether credit registries moderate expansion or simply make previously unrecorded lending visible.","Kiểm tra hệ thống thông tin tín dụng giúp kiềm chế tăng trưởng hay chỉ làm các khoản vay trước đây chưa được ghi nhận xuất hiện trong dữ liệu."],
        design: ["Join platform originations, reporting start dates and household credit shares. Train boosted trees on earlier years and test on omitted economies against a linear benchmark. Remove first reporting years and compare domestic with external lending. Verify Vietnam coverage separately.","Ghép giải ngân qua nền tảng, ngày bắt đầu báo cáo và tỷ trọng tín dụng hộ gia đình. Huấn luyện cây tăng cường trên năm trước, kiểm tra ở quốc gia để riêng và so với hồi quy tuyến tính. Loại năm đầu báo cáo, tách khoản vay trong và ngoài nước. Kiểm tra riêng độ phủ Việt Nam."],
      },
      {
        slug: "inclusion", frame: "province", references: [210,235,236,237,332,334],
        records: ["Agent opening dates, active accounts, branch distance and district population.","Ngày mở đại lý, tài khoản hoạt động, khoảng cách tới chi nhánh và dân số cấp huyện."],
        question: ["Which regions gain active payment users when mobile money reaches new districts?","Vùng nào có thêm người dùng thanh toán thường xuyên khi tiền di động mở rộng địa bàn?"],
        contribution: ["Distinguish new access from extra accounts held by existing users. Treat mobile money and central bank currency as separate policy instruments.","Tách người dùng mới khỏi tài khoản mở thêm của người dùng cũ. Phân biệt tiền di động với tiền kỹ thuật số của ngân hàng trung ương."],
        design: ["Use district rollout dates, agent density and anonymized active accounts. Estimate staggered adoption effects by prior branch distance and use causal forests to explore heterogeneity on a separate fold. Check pretrends; do not infer new users from registration counts.","Ghép ngày triển khai theo huyện, mật độ điểm dịch vụ và tài khoản hoạt động đã ẩn danh. Ước lượng theo từng đợt triển khai và khoảng cách tới chi nhánh, dùng rừng nhân quả trên mẫu riêng để khảo sát khác biệt. Kiểm tra xu hướng trước can thiệp; không đếm đăng ký như người dùng mới."],
      },
    ],
  },
  {
    slug: "early-warning", field: "fintech",
    label: ["Financial prediction and model risk","Dự báo tài chính và rủi ro mô hình"],
    ideas: [
      {
        slug: "failure", frame: "banks", references: [88,201,361,363,386],
        records: ["Original filings, bank crosswalks, dated distress outcomes and prior ratio histories.","Báo cáo gốc, bảng đối chiếu mã, ngày xảy ra khó khăn và lịch sử chỉ số tài chính."],
        question: ["Can a warning model detect emerging bank stress before a published loss?","Mô hình cảnh báo có nhận diện căng thẳng ngân hàng trước khi công bố lỗ?"],
        contribution: ["Distinguish an early signal from a classifier that simply reads revised statements or memorizes weak institutions.","Phân biệt tín hiệu sớm với việc mô hình chỉ đọc số liệu điều chỉnh hoặc ghi nhớ ngân hàng yếu."],
        design: ["Date statements by release, reconcile bank identifiers across databases and define stress independently of the predictors. Compare a boosted survival model with CAMELS ratios using forward splits and unseen banks. Report precision at a fixed alert budget and months of lead time; do not label every merger a failure.","Dùng ngày phát hành báo cáo, nối mã ngân hàng giữa các nguồn và định nghĩa căng thẳng độc lập với biến dự báo. So mô hình thời gian đến sự kiện dùng cây tăng cường với chỉ số CAMELS trên kỳ sau và ngân hàng chưa học. Báo tỷ lệ cảnh báo đúng tại cùng số lượt cảnh báo và số tháng báo trước; không coi mọi vụ sáp nhập là thất bại."],
      },
      {
        slug: "trading", frame: "market", references: [204],
        records: ["Adjusted prices, quote timestamps, volumes, price limits, suspensions and fees.","Giá điều chỉnh, thời điểm báo giá, khối lượng, biên độ, tạm ngừng và phí."],
        question: ["Which return signals survive the first price an investor could actually trade?","Tín hiệu lợi suất nào còn giá trị ở mức giá đầu tiên thực sự giao dịch được?"],
        contribution: ["Measure how execution constraints change the ranking of strategies, not simply which backtest earns the most.","Đo mức thay đổi thứ hạng chiến lược khi xét khả năng khớp lệnh thay vì chọn mức lãi kiểm định cao nhất."],
        design: ["Train a regularized ranker and boosted trees on lagged prices and turnover. Freeze each monthly selection before observing quotes. Evaluate rank correlation and net returns against equal weights at the next available quote. Bound fills on limit days and preserve delistings. Without order records report bounds, not realized fills.","Huấn luyện mô hình xếp hạng có phạt và cây tăng cường từ giá và vòng quay quá khứ. Chốt danh sách tháng trước khi xem báo giá. So tương quan thứ hạng và lợi suất sau phí với danh mục đều tại báo giá kế tiếp. Giữ cổ phiếu hủy niêm yết, lập khoảng khớp lệnh ngày chạm biên. Thiếu sổ lệnh thì không khẳng định đã khớp."],
      },
      {
        slug: "text-risk", frame: "listed", references: [142,143,250,269,286],
        records: ["Vietnamese report text, revision histories, human labels and subsequent target updates.","Văn bản tiếng Việt, lịch sử sửa đổi, nhãn do người đọc gán và báo cáo tiến độ sau đó."],
        question: ["Can Vietnamese report language distinguish measurable climate commitments from boilerplate?","Ngôn ngữ báo cáo tiếng Việt có phân biệt được cam kết khí hậu đo được với câu chữ khuôn mẫu?"],
        contribution: ["Test whether new, verifiable commitments predict later reporting gaps beyond document length or readability.","Kiểm tra cam kết mới có thể xác minh có dự báo việc thiếu báo cáo tiến độ tốt hơn độ dài hoặc độ dễ đọc không."],
        design: ["Double-label targets with a base year, quantity and deadline. Compare a Vietnamese text encoder with keyword rules on later firms, excluding copied passages. Audit false positives and trace outcomes in subsequent reports. Missing follow-up is not proof of a failed target.","Hai người độc lập đánh dấu chỉ tiêu có năm gốc, đại lượng và thời hạn. So bộ mã hóa tiếng Việt với quy tắc từ khóa trên doanh nghiệp để riêng ở kỳ sau, loại đoạn sao chép. Kiểm tra dương tính giả và dò tiến độ ở báo cáo sau. Không công bố tiếp chưa có nghĩa là không đạt."],
      },
      {
        slug: "msme", frame: "private", references: [212,213],
        records: ["Firm inputs, sales, region, loan applications, approval and repayment outcomes.","Đầu vào, doanh thu, vùng, hồ sơ vay, kết quả xét duyệt và trả nợ."],
        question: ["Can efficiency scores predict small-business repayment outside the training region?","Điểm hiệu quả có dự báo được khả năng trả nợ của doanh nghiệp nhỏ ngoài vùng huấn luyện?"],
        contribution: ["Separate transferable operating information from local credit selection and leakage through the estimated production frontier.","Tách thông tin vận hành có thể áp dụng ở nơi khác khỏi chọn lọc tín dụng địa phương và rò rỉ dữ liệu khi ước lượng đường biên."],
        design: ["Read the correction with the original study. Estimate efficiency from inputs and sales inside each training fold. Add it to a repayment classifier and compare calibration and recall at fixed approval rates on other provinces. Restrict conclusions to funded firms unless rejected applicants have observable outcomes.","Đọc bản đính chính kèm bài gốc. Ước lượng hiệu quả từ đầu vào và doanh thu chỉ trên từng mẫu học. Thêm điểm vào mô hình dự báo trả nợ, so độ hiệu chỉnh xác suất và tỷ lệ phát hiện ở cùng tỷ lệ phê duyệt tại tỉnh khác. Chỉ kết luận cho nhóm được vay nếu thiếu kết quả của hồ sơ bị từ chối."],
      },
    ],
  },
  {
    slug: "audit", field: "business",
    label: ["Accounting and audit","Kế toán và kiểm toán"],
    ideas: [
      {
        slug: "opinion", frame: "listed", references: [115,126,127,148,157],
        records: ["Filing deadlines, extensions, signed opinions and new loan contract dates and rates.","Hạn nộp, gia hạn, ý kiến đã ký, ngày và lãi suất hợp đồng vay mới."],
        question: ["Do lenders react to audit delay or to the opinion released later?","Bên cho vay phản ứng với việc chậm kiểm toán hay với ý kiến được công bố sau đó?"],
        contribution: ["Separate the timing signal observable at the deadline from bad news revealed only at filing.","Tách tín hiệu chậm hạn đã quan sát được khỏi tin xấu chỉ xuất hiện khi nộp báo cáo."],
        design: ["Reconstruct applicable deadlines, extensions and publication dates. Compare borrowing costs on new contracts before and after each date, stratifying by auditor size and prior opinion. With annual interest expenses only, estimate a slower association and do not claim immediate repricing.","Dựng lại hạn nộp, gia hạn và ngày công bố. So chi phí khoản vay mới trước và sau mỗi mốc theo quy mô đơn vị kiểm toán và ý kiến kỳ trước. Nếu chỉ có chi phí lãi năm, nghiên cứu quan hệ dài hơn, không kết luận lãi suất đổi ngay."],
      },
      {
        slug: "accruals", frame: "listed", references: [101,125,128,131,135,136,399],
        records: ["Debt maturities, sales to related parties, inventory, production costs and cash flows.","Nợ đến hạn, doanh thu bên liên quan, tồn kho, chi phí sản xuất và dòng tiền."],
        question: ["Does debt rollover pressure shift earnings management from accruals to operations?","Áp lực đảo nợ có làm doanh nghiệp chuyển từ điều chỉnh dồn tích sang thay đổi hoạt động thực?"],
        contribution: ["Test substitution between two reporting channels instead of interpreting a lower accrual score as better reporting.","Kiểm tra sự thay thế giữa hai cách điều chỉnh, tránh coi chỉ số dồn tích giảm là chất lượng báo cáo tăng."],
        design: ["Estimate abnormal accruals and cash flows by industry-year. Compare both around predetermined debt maturity peaks and isolate related-party sales. Check subsequent cash reversals and production costs. A common sales collapse can move both proxies without manipulation.","Ước lượng dồn tích và dòng tiền bất thường theo ngành và năm. So cả hai quanh năm đáo hạn lớn đã định trước, tách doanh thu bên liên quan. Kiểm tra dòng tiền đảo chiều và chi phí sản xuất kỳ sau. Sụt giảm doanh thu cũng có thể làm cả hai chỉ số thay đổi."],
      },
      {
        slug: "comparability", frame: "listed", references: [129,130,139,152,153,262,265],
        records: ["Historical earnings, returns, accounting policies and investment by firm-year.","Lợi nhuận, lợi suất, chính sách kế toán và đầu tư từng doanh nghiệp qua các năm."],
        question: ["Does comparable reporting help investors distinguish persistent earnings from temporary gains?","Báo cáo dễ so sánh có giúp phân biệt lợi nhuận bền vững với lãi tạm thời?"],
        contribution: ["Distinguish a shared accounting process from shared industry demand and mechanical agreement in profits.","Tách sự tương đồng trong cách ghi nhận kế toán khỏi biến động cầu chung và sự trùng hợp về lợi nhuận."],
        design: ["Form peer pairs from prior reporting histories. Estimate next-year earnings persistence and investment errors across life-cycle stages, holding industry shocks fixed. Compare with peers matched on sales but different accounting policies; avoid constructing comparability from the target year.","Ghép cặp theo lịch sử báo cáo. Ước lượng độ bền lợi nhuận năm sau và sai lệch đầu tư theo giai đoạn vòng đời, giữ cố định cú sốc ngành. So với doanh nghiệp có doanh thu tương tự nhưng khác chính sách kế toán. Không dùng năm cần dự báo để tính độ so sánh."],
      },
      {
        slug: "internal-audit", frame: "private", references: [145,271,403],
        records: ["Anonymized audit issues, team assignments, severity, close dates and reopenings.","Lỗi kiểm toán ẩn danh, phân công nhân sự, mức nghiêm trọng, ngày đóng và mở lại."],
        question: ["When does risk-based internal audit shorten the time to fix a control failure?","Khi nào kiểm toán nội bộ theo rủi ro giúp rút ngắn thời gian khắc phục sai sót?"],
        contribution: ["Distinguish faster administrative closure from a durable fix by following repeated findings.","Theo dõi lỗi tái diễn để phân biệt đóng hồ sơ nhanh với khắc phục thực chất."],
        design: ["Link anonymized audit logs to team changes, severity, deadlines and reopenings. Fit competing-risk models of remediation versus administrative closure. Compare units before and after changes in review procedures and check whether fewer inspections simply hide recurrence.","Ghép nhật ký kiểm toán ẩn danh với thay đổi nhân sự, mức độ lỗi, thời hạn và lần mở lại. Ước lượng rủi ro cạnh tranh giữa khắc phục và đóng hành chính. So bộ phận trước và sau đổi quy trình, kiểm tra lỗi tái diễn có bị che khuất do ít kiểm tra hơn không."],
      },
    ],
  },
  {
    slug: "governance", field: "business",
    label: ["Boards and decision-making","Hội đồng quản trị và ra quyết định"],
    ideas: [
      {
        slug: "boards", frame: "listed", references: [116,117,121,123,140,150,151,160,338,348],
        records: ["Director terms, committee roles, project budgets and subsequent spending cuts.","Nhiệm kỳ thành viên, vai trò tiểu ban, ngân sách dự án và phần chi bị cắt giảm."],
        question: ["Does board diversity change which investments survive a downturn?","Hội đồng quản trị đa dạng có làm thay đổi dự án được giữ lại khi suy giảm không?"],
        contribution: ["Distinguish access to decision-making committees from representation in the board roster.","Phân biệt quyền tham gia tiểu ban ra quyết định với sự hiện diện trên danh sách hội đồng."],
        design: ["Track appointments, expertise and committee roles before capital spending cuts. Compare changes in innovation and maintenance spending with matched firms, separating family control and financial distress. Check appointment leads and do not infer preferences from demographic attributes.","Theo dõi bổ nhiệm, chuyên môn và vai trò tiểu ban trước đợt giảm đầu tư. Ghép doanh nghiệp tương đồng để so chi đổi mới và bảo trì, tách sở hữu gia đình và kiệt quệ tài chính. Kiểm tra xu hướng trước bổ nhiệm, không suy diễn sở thích từ đặc điểm cá nhân."],
      },
      {
        slug: "leadership", frame: "listed", references: [256,270,336,337,340],
        records: ["Succession notices, original targets, amendments and delivery dates.","Thông báo kế nhiệm, mục tiêu ban đầu, điều chỉnh và thời điểm hoàn thành."],
        question: ["Do corporate commitments survive a change in chief executive?","Cam kết của doanh nghiệp có được duy trì sau khi thay tổng giám đốc?"],
        contribution: ["Identify organizational continuity through observable decisions rather than inferring personality from signatures.","Đo sự nhất quán của tổ chức qua quyết định thực tế thay vì suy đoán tính cách từ chữ ký."],
        design: ["Follow dated investment and emissions targets through leadership transitions. Match scheduled successions with comparable firms and separate forced departures. Compare delivery and restatement rates before and after the change. Test whether commitments were already being abandoned.","Theo dõi mục tiêu đầu tư và phát thải có thời hạn qua các lần đổi lãnh đạo. Ghép trường hợp kế nhiệm định trước với doanh nghiệp tương đồng, tách thay thế bắt buộc. So tỷ lệ thực hiện và sửa mục tiêu; kiểm tra dấu hiệu từ bỏ trước khi đổi người."],
      },
      {
        slug: "ownership", frame: "listed", references: [141,144,272,279,409],
        records: ["Voting stakes, transfer dates, related-party receivables and inventory turnover.","Tỷ lệ biểu quyết, ngày chuyển nhượng, phải thu bên liên quan và vòng quay tồn kho."],
        question: ["Does a transfer of voting control alter the use of working capital?","Chuyển quyền biểu quyết có làm thay đổi cách sử dụng vốn lưu động?"],
        contribution: ["Separate a change in effective control from a formal change in the state ownership percentage.","Tách thay đổi quyền kiểm soát thực tế khỏi thay đổi tỷ lệ vốn nhà nước trên giấy tờ."],
        design: ["Identify voting blocks, board turnover and related-party balances. Estimate event paths for cash conversion and connected transactions around control transfers. Compare minority sales without a control change and exclude restructuring years in a second specification.","Xác định nhóm nắm quyền biểu quyết, thay đổi hội đồng và số dư bên liên quan. Theo dõi chu kỳ tiền mặt và giao dịch liên quan quanh chuyển quyền. So với bán cổ phần thiểu số không đổi kiểm soát và ước lượng lại sau khi loại năm tái cấu trúc."],
      },
    ],
  },
  {
    slug: "sustainability", field: "business",
    label: ["Sustainability and disclosure","Phát triển bền vững và công bố thông tin"],
    ideas: [
      {
        slug: "greenwashing", frame: "listed", references: [240,242,253,259,273,275,276,277,414],
        records: ["Assurance scope, energy use, production units and cost statements.","Phạm vi xác nhận độc lập, năng lượng tiêu thụ, sản lượng và báo cáo chi phí."],
        question: ["When does ESG reporting predict operating improvement rather than a larger reporting budget?","Khi nào báo cáo ESG dự báo cải thiện vận hành thay vì chỉ phản ánh ngân sách công bố lớn hơn?"],
        contribution: ["Distinguish verifiable action from more polished language by linking promised changes to later physical outcomes.","Đối chiếu cam kết với kết quả vật chất về sau để tách hành động kiểm chứng được khỏi cải thiện hình thức trình bày."],
        design: ["Code assured targets and compare subsequent energy per unit, margins and capital efficiency within industries. Match on prior profitability and reporting capacity. Test whether adding pages with no targets predicts the same improvement, and treat newly reporting firms separately.","Mã hóa chỉ tiêu có bảo đảm độc lập. So mức tiêu hao năng lượng mỗi đơn vị, biên lợi nhuận và hiệu quả vốn về sau trong ngành. Ghép theo lợi nhuận và khả năng lập báo cáo trước đó. Thử với số trang không có chỉ tiêu và tách nhóm mới công bố."],
      },
      {
        slug: "water", frame: "listed", references: [260],
        records: ["Plant coordinates, watershed drought indices and metered withdrawals.","Tọa độ nhà máy, chỉ số hạn theo lưu vực và lượng nước khai thác đo được."],
        question: ["Does water disclosure matter more when local water becomes scarce?","Công bố sử dụng nước có giá trị hơn khi địa phương khan hiếm nước không?"],
        contribution: ["Test whether local physical exposure explains the value of disclosure beyond an industry’s environmental reputation.","Kiểm tra mức phơi nhiễm thực tế tại địa phương có giải thích giá trị thông tin ngoài danh tiếng môi trường của ngành không."],
        design: ["Geocode plants to river basins and distinguish withdrawal, consumption and recycling. Estimate differences in margin resilience and valuation during droughts by prior metering quality. Replace plant locations with headquarters as a falsification; unmatched plants stay explicitly unclassified.","Nối nhà máy với lưu vực, phân biệt nước khai thác, tiêu thụ và tái sử dụng. So biên lợi nhuận và định giá khi hạn hán theo chất lượng đo đếm từ trước. Thử thay địa chỉ nhà máy bằng trụ sở. Không tự gán mức phơi nhiễm cho cơ sở chưa xác định được vị trí."],
      },
      {
        slug: "taxes", frame: "listed", references: [138,268],
        records: ["Cash tax payments, deferred taxes, incentive periods and loss schedules.","Thuế thực nộp, thuế hoãn lại, thời gian ưu đãi và lịch chuyển lỗ."],
        question: ["Does a lower cash tax rate at responsible firms reflect timing or persistent savings?","Thuế suất thực nộp thấp ở doanh nghiệp chú trọng trách nhiệm xã hội là do thời điểm hay tiết kiệm dài hạn?"],
        contribution: ["Separate deferral, statutory incentives and changes in the income denominator before interpreting a tax gap.","Tách hoãn thuế, ưu đãi theo quy định và biến động lợi nhuận ở mẫu số trước khi giải thích chênh lệch thuế."],
        design: ["Reconcile cash taxes, current expense, deferred tax and loss carryforwards. Compare annual ratios with five-year sums around first measurable commitments. Report loss firms separately and test reversals after incentives expire. Avoid assigning intent from a low ratio.","Đối chiếu thuế đã nộp, chi phí hiện hành, thuế hoãn lại và lỗ chuyển kỳ. So tỷ lệ năm với tỷ lệ tính từ tổng năm năm quanh lần đầu có cam kết đo được. Báo riêng doanh nghiệp lỗ, kiểm tra đảo chiều sau hết ưu đãi. Không suy diễn động cơ từ tỷ lệ thấp."],
      },
    ],
  },
  {
    slug: "digital-commerce", field: "business",
    label: ["E-commerce and digital services","Thương mại điện tử và dịch vụ số"],
    ideas: [
      {
        slug: "wallets", frame: "private", references: [229,398],
        records: ["Consented purchase histories, payment channel, incentive thresholds and refunds.","Lịch sử mua được phép sử dụng, kênh thanh toán, ngưỡng ưu đãi và hoàn tiền."],
        question: ["Which payment habits remain after a wallet incentive ends?","Thói quen thanh toán nào còn duy trì sau khi hết ưu đãi ví điện tử?"],
        contribution: ["Replace intention with actual repeat purchases and test whether incentives shift channels rather than increase usage.","Thay ý định bằng giao dịch lặp lại thực tế, kiểm tra ưu đãi chỉ làm đổi kênh hay làm tăng sử dụng."],
        design: ["Use anonymized merchant cohorts with promotion eligibility and linked payment channels. Estimate time to a second unsubsidized purchase, accounting for churn. Compare stores near eligibility cutoffs and verify that total spending, rather than only wallet share, changes.","Dùng nhóm khách hàng ẩn danh có thông tin đủ điều kiện khuyến mãi và các kênh thanh toán. Ước lượng thời gian đến lần mua thứ hai không trợ giá, xét khách rời nền tảng. So cửa hàng gần ngưỡng áp dụng; kiểm tra tổng chi chứ không chỉ tỷ trọng ví."],
      },
      {
        slug: "service", frame: "private", references: [228,413],
        records: ["Redacted ticket text, routing history, delivery problems and refunds.","Nội dung yêu cầu đã ẩn danh, lịch sử chuyển xử lý, lỗi giao hàng và hoàn tiền."],
        question: ["When should a Vietnamese marketplace escalate an automated complaint to a person?","Khi nào sàn thương mại điện tử nên chuyển khiếu nại từ hệ thống tự động cho nhân viên?"],
        contribution: ["Test the cost of apparently fast resolutions that trigger repeat complaints or returns. Use real service outcomes, not synthetic customers.","Đo chi phí của trường hợp xử lý có vẻ nhanh nhưng dẫn đến khiếu nại lại hoặc trả hàng. Chỉ dùng kết quả phục vụ khách hàng thật."],
        design: ["Link redacted tickets to delivery, return and repeat-contact dates. Compare policy changes across teams with similar case severity. Evaluate reopened cases, time and refunds jointly on later months. Audit misclassified Vietnamese messages and exclude post-resolution features.","Nối yêu cầu đã loại thông tin nhận dạng với ngày giao, trả hàng và liên hệ lại. So thay đổi quy trình giữa nhóm có độ khó tương đồng. Kiểm tra đồng thời tỷ lệ mở lại, thời gian và hoàn tiền trên các tháng sau. Rà lỗi phân loại tiếng Việt, bỏ dữ liệu chỉ có sau khi xử lý."],
      },
      {
        slug: "operations", frame: "private", references: [69,404,405],
        records: ["Product-store inventory logs, system go-live dates and unfilled order lines.","Nhật ký tồn kho theo sản phẩm và cửa hàng, ngày vận hành hệ thống và dòng đơn thiếu hàng."],
        question: ["Do integrated accounting and inventory alerts prevent repeated stockouts?","Cảnh báo tích hợp kế toán và tồn kho có ngăn hết hàng lặp lại không?"],
        contribution: ["Distinguish faster detection from actual replenishment and compare conditions under which either matters.","Phân biệt phát hiện thiếu hàng sớm với bổ sung hàng thực tế và xác định khi nào từng khâu có tác dụng."],
        design: ["Link system rollout logs, stock movements and unfilled orders for stable product-store pairs. Use a staggered event study against stores waiting for rollout. Compare days unavailable with reporting delays. Check substitutions and discontinued products before claiming improved availability.","Ghép lịch triển khai, luân chuyển kho và đơn chưa đáp ứng theo cặp sản phẩm và cửa hàng ổn định. So từng đợt với cửa hàng chưa triển khai. Đối chiếu số ngày thiếu hàng với độ trễ ghi nhận, kiểm tra sản phẩm thay thế và ngừng bán trước khi kết luận."],
      },
    ],
  },
  {
    slug: "strategy", field: "business",
    label: ["Innovation, production and exports","Đổi mới, sản xuất và xuất khẩu"],
    ideas: [
      {
        slug: "contracts", frame: "private", references: [300,345,346,388],
        records: ["Contract dates, buyer shares, product changes and sales outside the contract.","Ngày hợp đồng, tỷ trọng từng bên mua, thay đổi sản phẩm và doanh thu ngoài hợp đồng."],
        question: ["Do longer buyer contracts encourage supplier innovation or lock suppliers into one customer?","Hợp đồng dài hạn thúc đẩy nhà cung cấp đổi mới hay khiến họ lệ thuộc một khách hàng?"],
        contribution: ["Separate investments that can serve multiple buyers from customization specific to one contract.","Tách đầu tư dùng được cho nhiều khách hàng khỏi điều chỉnh dành riêng cho một hợp đồng."],
        design: ["Link renewal dates, customer concentration, product launches and sales to other buyers. Compare suppliers before and after contract extensions against similar short contracts. Check whether innovation was already promised before extension and track sales after contract expiry.","Ghép kỳ gia hạn, mức tập trung khách hàng, sản phẩm mới và doanh thu từ bên mua khác. So nhà cung cấp trước và sau gia hạn với hợp đồng ngắn tương đồng. Kiểm tra cam kết đổi mới có trước gia hạn không và theo dõi doanh thu sau hết hạn."],
      },
      {
        slug: "exports", frame: "private", references: [370,371],
        records: ["Shipment histories by destination, tariff codes, program rules and eligibility records.","Lịch sử xuất hàng theo thị trường, mã thuế, quy định chương trình và hồ sơ đủ điều kiện."],
        question: ["Which Vietnamese exporters keep new destinations after support ends?","Nhà xuất khẩu Việt Nam nào giữ được thị trường mới sau khi hết hỗ trợ?"],
        contribution: ["Distinguish temporary shipment subsidies from durable access by following destination survival and port distance.","Theo dõi thời gian duy trì điểm đến và khoảng cách tới cảng để tách trợ cấp lô hàng ngắn hạn khỏi khả năng tiếp cận lâu dài."],
        design: ["Link customs declarations to program eligibility, tariff schedules and plant location. Estimate destination exit hazards after support expires relative to similar untreated firms. Separate first entry from re-entry and test whether earlier export experience explains selection.","Ghép tờ khai hải quan với điều kiện hỗ trợ, biểu thuế và địa chỉ nhà máy. Ước lượng nguy cơ rời thị trường sau hết hỗ trợ so với doanh nghiệp tương đồng. Tách lần đầu và tái gia nhập, kiểm tra vai trò kinh nghiệm xuất khẩu trong việc được chọn."],
      },
      {
        slug: "aviation", frame: "private", references: [45,373],
        records: ["Route capacity, suspensions, realized fare bands, booking windows and fuel costs.","Sức chở theo tuyến, lịch ngừng bay, khoảng giá vé thực, thời gian đặt trước và chi phí nhiên liệu."],
        question: ["Did route reopening restore affordability or only airline utilization?","Mở lại đường bay giúp vé dễ mua hơn hay chỉ tăng hiệu suất sử dụng máy bay?"],
        contribution: ["Measure the gap between operational recovery and passenger access using comparable fares and schedules.","Đo chênh lệch giữa phục hồi vận hành và khả năng tiếp cận của hành khách bằng giá vé và lịch bay tương đồng."],
        design: ["Build Vietnamese route-month histories of capacity, load factors and fares at fixed booking horizons. Compare reopening cohorts by prior competition. Adjust for fuel, holidays and baggage fees; retain suspended routes in the denominator to avoid survival bias.","Lập dữ liệu tháng theo đường bay Việt Nam gồm số ghế, hệ số sử dụng và giá vé với cùng khoảng đặt trước. So các đợt mở lại theo cạnh tranh ban đầu. Điều chỉnh nhiên liệu, lễ và phí hành lý; giữ tuyến tạm ngừng trong mẫu gốc."],
      },
    ],
  },
  {
    slug: "macro", field: "economics",
    label: ["Inflation and output forecasts","Dự báo lạm phát và sản lượng"],
    ideas: [
      {
        slug: "prices", frame: "macro", references: [202,216,368,369],
        records: ["Item price releases, CPI weights and observed purchase frequencies.","Giá từng mặt hàng theo lần công bố, trọng số CPI và tần suất mua thực tế."],
        question: ["Can frequent purchases explain gaps between household inflation signals and headline CPI?","Tần suất mua hàng có giải thích chênh lệch giữa tín hiệu giá hộ gia đình và CPI chung không?"],
        contribution: ["Separate a frequency-weighted price index from measured beliefs, then test whether it adds real-time forecasting value.","Phân biệt chỉ số giá theo tần suất mua với cảm nhận được đo trực tiếp, rồi kiểm tra giá trị dự báo tại thời điểm thực tế."],
        design: ["Use dated item prices and observed purchase frequencies to build a fixed basket. Compare seasonal autoregression, boosting and neural forecasts at one and three months with rolling origins. Report absolute errors around food shocks and benchmark against unchanged CPI weights.","Dùng giá từng mặt hàng và tần suất mua quan sát được để lập rổ cố định. So tự hồi quy mùa vụ, cây tăng cường và mạng nơ-ron ở kỳ một và ba tháng theo mốc dự báo cuốn chiếu. Báo sai số tuyệt đối quanh cú sốc thực phẩm và so với trọng số CPI gốc."],
      },
      {
        slug: "nowcast", frame: "macro", references: [209,410],
        records: ["First GDP releases and revisions, dated industrial, trade and credit bulletins.","GDP lần đầu và điều chỉnh, bản tin công nghiệp, thương mại và tín dụng có ngày."],
        question: ["Which financial indicators improve Vietnam’s GDP nowcast before the first release?","Chỉ tiêu tài chính nào giúp ước tính GDP Việt Nam trước lần công bố đầu tiên?"],
        contribution: ["Distinguish predictive information available at the time from gains caused by later revisions.","Tách thông tin đã biết tại ngày dự báo khỏi lợi thế do dùng số liệu được điều chỉnh sau đó."],
        design: ["Recreate each monthly information set from release calendars for credit, industrial output and trade. Compare a mixed-frequency factor model and trees with quarterly autoregression. Score first-release and revised GDP separately. Without vintages label results retrospective.","Dựng lại tập thông tin từng tháng từ lịch công bố tín dụng, sản xuất công nghiệp và thương mại. So mô hình nhân tố tần suất hỗn hợp và cây dự báo với tự hồi quy quý. Chấm riêng GDP công bố lần đầu và GDP điều chỉnh. Thiếu bản công bố gốc thì gọi đây là phân tích hồi cứu."],
      },
    ],
  },
  {
    slug: "public-finance", field: "economics",
    label: ["Public investment and taxation","Đầu tư công và thuế"],
    ideas: [
      {
        slug: "investment", frame: "province", references: [402],
        records: ["Project disbursements, completion dates, private investment and plant registrations.","Giải ngân dự án, ngày hoàn thành, đầu tư tư nhân và hồ sơ đăng ký cơ sở sản xuất."],
        question: ["Does faster public investment attract private projects or shift them from neighboring provinces?","Giải ngân đầu tư công nhanh thu hút dự án tư nhân hay chỉ dịch chuyển từ tỉnh lân cận?"],
        contribution: ["Estimate net creation by comparing local gains with losses in connected labor and transport markets.","Đo phần đầu tư tăng ròng bằng cách đối chiếu mức tăng tại chỗ với phần giảm ở địa bàn liên kết giao thông và lao động."],
        design: ["Distinguish allocations from actual disbursement and completion dates. Estimate spatial event paths for private capital formation and first plant registrations. Test pretrends and sum responses across adjacent provinces. Exclude projects already committed before funding.","Tách vốn được giao khỏi giải ngân và ngày hoàn thành. Ước lượng diễn biến đầu tư tư nhân và đăng ký nhà máy mới theo khoảng cách tới dự án. Kiểm tra xu hướng trước đó, cộng phản ứng của các tỉnh liền kề và loại dự án đã cam kết từ trước."],
      },
      {
        slug: "property", frame: "province", references: [408],
        records: ["Valuation schedules, transaction values, household ownership links and tax receipts.","Bảng giá, giá giao dịch, liên kết hộ với tài sản sở hữu và chứng từ thuế."],
        question: ["Which households would bear the transition to a different property tax base?","Nhóm hộ nào chịu tác động lớn nếu thay đổi căn cứ tính thuế bất động sản?"],
        contribution: ["Separate differences in assessed values from actual ability to pay and distinguish statutory exposure from realized incidence.","Tách chênh lệch giá tính thuế khỏi khả năng chi trả, phân biệt nghĩa vụ theo quy định với gánh nặng thực tế."],
        design: ["Join dated valuation schedules to observed transaction bands, ownership and income groups. Decompose burdens by base and exemption rules using observed records. Validate with collections where available and report missing ownership links. Do not infer rent pass-through without leases.","Ghép bảng giá từng thời kỳ với khoảng giá giao dịch thực, sở hữu và nhóm thu nhập. Phân rã nghĩa vụ theo căn cứ và điều kiện miễn trên hồ sơ quan sát được. Đối chiếu số thu, nêu tỷ lệ thiếu liên kết chủ sở hữu. Không suy diễn chuyển thuế vào tiền thuê nếu thiếu hợp đồng."],
      },
    ],
  },
  {
    slug: "institutions", field: "economics",
    label: ["Institutions and development","Thể chế và phát triển"],
    ideas: [
      {
        slug: "registries", frame: "global", references: [314,319,321,331],
        records: ["Registry coverage changes, reporting rules, loan growth, write-offs and arrears.","Thay đổi độ phủ thông tin tín dụng, quy định báo cáo, tăng trưởng dư nợ, nợ xóa và quá hạn."],
        question: ["Do credit registries prevent bad lending or reveal previously hidden defaults?","Hệ thống thông tin tín dụng ngăn cho vay kém chất lượng hay làm lộ nợ xấu đã tồn tại?"],
        contribution: ["Contrast the immediate measurement effect of broader reporting with later changes in loan quality.","Đối chiếu tác động ghi nhận ngay khi mở rộng báo cáo với chất lượng khoản vay thay đổi về sau."],
        design: ["Date mandatory reporting expansions across countries. Estimate cohort-specific effects on recorded delinquency, loan growth and subsequent losses. Match on earlier cycles and institutional indicators. Test for simultaneous definition changes and trace Vietnam’s reporting timeline separately.","Xác định mốc mở rộng báo cáo bắt buộc ở từng nước. Ước lượng theo đợt tác động đến nợ quá hạn ghi nhận, tăng trưởng cho vay và tổn thất sau đó. Ghép theo chu kỳ trước và thể chế. Kiểm tra thay đổi định nghĩa cùng lúc, dựng riêng dòng thời gian Việt Nam."],
      },
      {
        slug: "informal", frame: "global", references: [52,74,246,322,333,382],
        records: ["Business registrations, energy use, nighttime lights, employment and GDP revisions.","Đăng ký kinh doanh, tiêu thụ điện, ánh sáng ban đêm, việc làm và điều chỉnh GDP."],
        question: ["Does formalization raise measured growth without a comparable increase in production?","Chính thức hóa có làm tăng trưởng ghi nhận cao hơn mức tăng sản xuất thực tế không?"],
        contribution: ["Treat unrecorded activity as a measurement problem. Contrast changes in recorded output with independent activity indicators and credit quality.","Xem hoạt động chưa ghi nhận là vấn đề đo lường. Đối chiếu thay đổi sản lượng thống kê với chỉ báo hoạt động độc lập và chất lượng tín dụng."],
        design: ["Compare registration reforms against electricity, nighttime lights and employment trends in matched economies. Estimate a latent activity factor excluding GDP. Test breaks in the GDP gap around statistical rebasing and avoid interpreting residuals as direct estimates of illicit production.","Đối chiếu cải cách đăng ký với điện tiêu thụ, ánh sáng ban đêm và việc làm ở các nền kinh tế tương đồng. Ước lượng nhân tố hoạt động không dùng GDP. Kiểm tra đứt gãy khi đổi năm gốc và không coi phần dư là giá trị hoạt động bất hợp pháp."],
      },
      {
        slug: "trade", frame: "global", references: [71,372],
        records: ["Bilateral exports by product, partner demand, inward FDI and real output.","Xuất khẩu song phương từng sản phẩm, cầu đối tác, FDI vào và sản lượng thực."],
        question: ["Does diversification of export destinations cushion investment during external shocks?","Đa dạng hóa thị trường xuất khẩu có giúp duy trì đầu tư khi có cú sốc bên ngoài?"],
        contribution: ["Separate trade openness from concentration in buyers whose demand moves together.","Tách độ mở thương mại khỏi mức tập trung vào các bên mua có nhu cầu biến động cùng chiều."],
        design: ["Build annual exposure to partner demand using lagged bilateral trade shares. Estimate local projections of inward investment and output at one to three years. Compare economies with similar openness and different destination dependence. Recompute excluding the largest partner and Vietnam in turn.","Tính mức tiếp xúc cầu đối tác từ tỷ trọng thương mại song phương kỳ trước. Dùng phép chiếu cục bộ cho đầu tư vào và sản lượng sau một đến ba năm. So nền kinh tế cùng độ mở nhưng khác phụ thuộc điểm đến. Lần lượt loại đối tác lớn nhất và Việt Nam để kiểm tra."],
      },
    ],
  },
  {
    slug: "green-growth", field: "economics",
    label: ["Climate, energy and agriculture","Khí hậu, năng lượng và nông nghiệp"],
    ideas: [
      {
        slug: "transition", frame: "global", references: [244,248,385],
        records: ["Electricity mix, industry output, energy use and trade-adjusted carbon accounts.","Cơ cấu điện, sản lượng ngành, tiêu thụ năng lượng và phát thải điều chỉnh theo thương mại."],
        question: ["Does renewable expansion improve energy productivity or move emissions abroad?","Mở rộng năng lượng tái tạo nâng năng suất năng lượng hay chuyển phát thải ra nước ngoài?"],
        contribution: ["Contrast production-based progress with emissions embedded in trade and separate structural change from within-industry gains.","Đối chiếu cải thiện tại nơi sản xuất với phát thải hàm chứa trong thương mại, tách chuyển dịch cơ cấu khỏi tiến bộ nội ngành."],
        design: ["Match generation mix, value added, energy use and embodied carbon. Decompose intensity changes and estimate productivity frontiers with emissions as an undesirable output. Recheck with consumption-based emissions and pre-transition trends; adoption timing is not automatically exogenous.","Ghép cơ cấu phát điện, giá trị gia tăng, tiêu thụ năng lượng và carbon hàm chứa. Phân rã cường độ và ước lượng biên năng suất với phát thải là đầu ra không mong muốn. Thử lại theo tiêu dùng và xu hướng trước chuyển đổi. Không mặc nhiên coi thời điểm áp dụng là ngoại sinh."],
      },
      {
        slug: "patents", frame: "global", references: [254,255],
        records: ["Geocoded patent families and citations, sectoral FDI and digital credit series.","Họ sáng chế và trích dẫn có địa chỉ, FDI theo ngành và chuỗi tín dụng số."],
        question: ["When does access to digital credit help local firms absorb green technology from FDI?","Khi nào tín dụng số giúp doanh nghiệp nội địa tiếp thu công nghệ xanh từ FDI?"],
        contribution: ["Distinguish innovation by domestic inventors from foreign-owned patents merely registered in the host country.","Tách sáng chế do người trong nước thực hiện khỏi bằng nước ngoài chỉ đăng ký tại nước tiếp nhận."],
        design: ["Match patent families by inventor residence, clean technology class and priority year. Compare domestic follow-on citations after sectoral FDI across levels of pre-existing digital credit. Test non-green patents, reporting lags and geopolitical shocks. Require a long overlapping series before inference.","Nối các bằng cùng họ theo nơi cư trú của nhà sáng chế, nhóm công nghệ sạch và năm ưu tiên. So trích dẫn tiếp nối trong nước sau FDI ngành theo tín dụng số có sẵn. Thử với bằng ngoài nhóm xanh, xét trễ công bố và cú sốc địa chính trị. Chỉ suy luận khi có chuỗi chung đủ dài."],
      },
      {
        slug: "rice", frame: "province", references: [252],
        records: ["District yields by crop, sowing dates, extension activity, irrigation and temperature.","Năng suất theo huyện và vụ, ngày gieo, hoạt động khuyến nông, tưới và nhiệt độ."],
        question: ["Does knowledge transfer make rice yields less sensitive to heat and water stress?","Chuyển giao kiến thức có giúp năng suất lúa ít nhạy cảm hơn với nắng nóng và thiếu nước?"],
        contribution: ["Distinguish a yield gain in normal years from reduced losses in extreme seasons.","Phân biệt lợi ích tăng năng suất năm bình thường với giảm tổn thất trong vụ thời tiết cực đoan."],
        design: ["Match crop calendars, extension coverage, weather and irrigation at district-season level. Estimate yield response curves before and after training expansion. Compare untreated districts with similar prior trends and test heat outside growing months. Separate multiple crops per year.","Ghép lịch mùa vụ, phạm vi khuyến nông, thời tiết và tưới tiêu theo huyện và vụ. Ước lượng đường phản ứng năng suất trước và sau mở rộng tập huấn. So huyện có xu hướng trước đó tương đồng, thử nắng nóng ngoài mùa sinh trưởng và tách các vụ trong năm."],
      },
      {
        slug: "spices", frame: "trade", references: [412],
        records: ["Shipment unit values, quality grades, certificates, destination and contract size.","Đơn giá lô hàng, phẩm cấp, chứng nhận, điểm đến và quy mô hợp đồng."],
        question: ["Do verified product characteristics change the export premium for Vietnamese spices?","Đặc tính sản phẩm được kiểm chứng có làm thay đổi mức giá xuất khẩu gia vị Việt Nam không?"],
        contribution: ["The chemistry paper suggests a measurement question only. Test whether documented quality commands a premium after separating grades and destinations. It offers no evidence on trade or health benefits here.","Bài hóa học chỉ gợi mở câu hỏi đo lường. Kiểm tra chất lượng có chứng nhận có được trả giá cao hơn sau khi tách phẩm cấp và thị trường. Không dùng bài này làm bằng chứng về thương mại hay công dụng sức khỏe."],
        design: ["Link Vietnamese spice shipments to actual test certificates and stable product codes. Compare unit values within exporter, grade and destination around first certification. Check changes in packaging and contract size. If only aggregate trade data exist, limit conclusions to product composition.","Ghép lô hàng gia vị Việt Nam với chứng nhận kiểm nghiệm thực và mã hàng ổn định. So đơn giá trong cùng nhà xuất khẩu, phẩm cấp và thị trường quanh lần đầu chứng nhận. Kiểm tra bao bì và quy mô hợp đồng. Nếu chỉ có số liệu thương mại tổng hợp thì giới hạn kết luận ở cơ cấu sản phẩm."],
      },
    ],
  },
];
