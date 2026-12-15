import { bi, type LocalText } from "../fields";
import type { Paper } from "./model";

const finance = {
  subject: bi("Finance", "Tài chính"), score: "5.9",
  rank: "https://journalindexes.com/cogent-economics-and-finance-23322039/",
  access: "https://www.tandfonline.com/journals/oaef20/about-this-journal",
};
const computing = {
  subject: bi("Computer science", "Khoa học máy tính"), score: "9.3",
  rank: "https://journalindexes.com/ieee-access-21693536/",
  access: "https://ieeeaccess.ieee.org/about/bibliometrics/",
};
const risks = {
  subject: bi("Economics, econometrics and finance (misc.)","Kinh tế, kinh tế lượng và tài chính (khác)"), score:"4.5",
  rank:"https://www.mdpi.com/journal/risks/stats", access:"https://www.mdpi.com/journal/risks",
};
const innovation = {
  subject: finance.subject, score:"13.7", rank:"https://journalindexes.com/financial-innovation-21994730/",
  access:"https://link.springer.com/journal/40854",
};
const plos = {
  subject: bi("Multidisciplinary","Đa ngành"), score:"", rank:"https://scholar.pusan.ac.kr/journals/20178",
  access:"https://journals.plos.org/plosone/s/licenses-and-copyright",
};
const business = {
  subject: bi("Business, management and accounting (misc.)","Kinh doanh, quản trị và kế toán (khác)"), score:"6.5",
  rank:"https://journalindexes.com/cogent-business-and-management-23311975/",
  access:"https://www.tandfonline.com/journals/oabm20/about-this-journal",
};
type Primary = { paper: Paper; journal: typeof finance; license: "by" | "by-nc-nd"; analysis?: LocalText };
const cogent = (title: string, year: number, doi: string, analysis?: LocalText): Primary => ({
  paper: [title, "Cogent Economics & Finance · " + year, "10.1080/23322039." + doi], journal: finance, license: "by", analysis,
});

// Screening is per study. An author manuscript, an ABDC grade or an SJR quartile is not enough.
export const primaryStudies: Partial<Record<number, Primary>> = {
  1: {
    paper: ["An Investigation of Credit Card Default Prediction in the Imbalanced Datasets","IEEE Access · 2020","10.1109/ACCESS.2020.3033784"],
    journal: computing, license: "by",
    analysis: bi("The IEEE study compares default prediction on several imbalanced credit datasets including Taiwan. Its accuracy measure can reward a majority-class decision. A reliability test instead asks whether a predicted 20% risk corresponds to roughly 20 events per hundred.", "Bài báo IEEE so sánh dự báo vỡ nợ trên nhiều bộ dữ liệu mất cân bằng, trong đó có Đài Loan. Độ chính xác có thể cao chỉ nhờ chọn nhóm đông. Kiểm định hiệu chỉnh lại hỏi: trong một trăm hồ sơ có xác suất dự báo 20%, có khoảng hai mươi trường hợp thực sự không trả được nợ không?"),
  },
  2: {
    paper: ["Specification Disagreement and Forecast-Transfer Discrepancy in Mortgage Credit Risk: Evidence from Behavioural-History Models","Risks · 2026","10.3390/risks14120300"],
    journal: risks, license: "by",
    analysis: bi("The Freddie Mac study contrasts differences among forecasts with the gap between those forecasts and observed distress. Its 250,000 mortgages show why similar fitted counts need not mean accurate forecasts. The comparison changes when boosting is included.", "Nghiên cứu trên 250.000 khoản vay Freddie Mac phân biệt chênh lệch giữa các mô hình với sai lệch so với số khoản khó khăn thực tế. Các mô hình có thể cùng dự báo sai. Khi thêm mô hình tăng cường, mức độ bất đồng cũng thay đổi."),
  },
  3: {
    paper: ["A Multi-State Approach to Modelling Intermediate Events and Multiple Mortgage Loan Outcomes","Risks · 2020","10.3390/risks8020064"],
    journal: risks, license: "by",
    analysis: bi("The multi-state mortgage paper models delinquency, recovery and several exits with Markov transitions. A loan can return to current before terminating. The lab deliberately collapses those paths to two first exits; it cannot estimate recovery probabilities.", "Bài nghiên cứu dùng chuyển trạng thái Markov để theo dõi trễ hạn, phục hồi và nhiều hình thức kết thúc. Khoản vay có thể trở lại đúng hạn. Ứng dụng rút gọn thành hai biến cố đầu tiên nên không ước lượng khả năng phục hồi."),
  },
  4: {
    paper: ["Racial/Ethnic inequality & contemporary disparities in mortgage lending","PLOS ONE · 2025","10.1371/journal.pone.0308121"],
    journal: plos, license: "by",
    analysis: bi("The PLOS One paper uses multilevel analysis of more than 1.4 million applications across 100 US metropolitan areas to study racial and ethnic differences. Here the unit is an application and the audit uses published sex categories instead. This is a methodological transfer, not a reproduction of their estimates.", "Nghiên cứu PLOS One phân tích đa cấp hơn 1,4 triệu hồ sơ ở 100 vùng đô thị Mỹ để xem chênh lệch theo chủng tộc và sắc tộc. Bài tập dùng nhóm giới tính công bố sẵn. Đây là vận dụng cách đặt câu hỏi, không phải tái lập các hệ số của bài báo."),
  },
  5: {
    paper: ["A credit risk assessment model based on SVM for small and medium enterprises in supply chain finance","Financial Innovation · 2015","10.1186/s40854-015-0014-5"],
    journal: innovation, license: "by",
    analysis: bi("The supply-chain finance study uses a support vector machine to separate SME credit risk. Its context includes trading relationships that the public SBA approval file does not identify. A guarantee charge-off is also a different endpoint from a counterparty risk grade.", "Nghiên cứu tài trợ chuỗi cung ứng dùng máy véc-tơ hỗ trợ để phân loại rủi ro doanh nghiệp nhỏ. Hồ sơ SBA không nêu đầy đủ quan hệ giao thương đó. Ghi giảm nợ được bảo lãnh cũng khác xếp hạng rủi ro của đối tác."),
  },
  6: {
    paper: ["Why do banks fail? An investigation via text mining","Cogent Economics & Finance · 2023","10.1080/23322039.2023.2251272"],
    journal: finance, license: "by",
    analysis: bi("The FDIC text-mining study examines 98 retrospective failure reports. It can suggest mechanisms but those reports were unavailable at the forecast date. Use only prior year-end financial statements as inputs and link the failure register solely to construct outcomes.", "Nghiên cứu khai thác văn bản dùng 98 báo cáo về ngân hàng đã đổ vỡ. Những báo cáo này giúp nêu cơ chế nhưng chưa tồn tại tại ngày dự báo. Chỉ lấy báo cáo tài chính năm trước làm đầu vào và dùng danh sách đổ vỡ để xác định kết quả."),
  },
  8: {
    paper: ["Determinants of commercial bank’s non-performing loans in Bangladesh: An empirical evidence","Cogent Economics & Finance · 2023","10.1080/23322039.2023.2194128"],
    journal: finance, license: "by",
    analysis: bi("The Bangladesh study connects nonperforming loans with bank variables including provisions scaled by loans or equity. Those denominators respond differently to balance-sheet growth. Reverse the prediction direction here: test whether current loan quality anticipates the next provision ratio.", "Bài nghiên cứu tại Bangladesh liên hệ nợ xấu với các chỉ tiêu như dự phòng trên dư nợ hoặc trên vốn chủ. Hai mẫu số phản ứng khác nhau khi ngân hàng tăng trưởng. Ở đây đảo chiều dự báo, dùng chất lượng tín dụng hiện tại để dự báo tỷ lệ dự phòng kỳ sau."),
  },
  101: {
    paper: ["Much ado about nothing? Interest and non-interest products and services: Their impact on small banks’ margins","Cogent Economics & Finance · 2017","10.1080/23322039.2017.1339771"],
    journal: finance, license: "by",
    analysis: bi("The small-bank study separates interest and noninterest products when examining margins. An aggregate margin can move when business mix changes even without a rate shock. Use that competing explanation before interpreting rapid recovery as pricing power.", "Bài nghiên cứu ngân hàng nhỏ phân biệt sản phẩm tạo lãi và ngoài lãi khi xem xét biên lãi. Biên lãi có thể đổi do cơ cấu kinh doanh dù không có cú sốc lãi suất. Cần kiểm tra khả năng này trước khi quy phục hồi nhanh cho quyền định giá."),
  },
  102: {
    paper: ["The impact of financial structure on the profitability of Vietnamese joint-stock commercial banks","Cogent Economics & Finance · 2026","10.1080/23322039.2026.2632933"],
    journal: finance, license: "by",
    analysis: bi("Research on Vietnamese joint-stock banks links financial structure to profitability. The prediction here isolates the financing channel rather than profits, which can change through credit losses. The interest expense numerator includes more than retail deposits.", "Nghiên cứu ngân hàng cổ phần Việt Nam xem quan hệ giữa cấu trúc tài chính và khả năng sinh lời. Bài tập tách kênh chi phí vốn vì nợ xấu cũng làm thay đổi lợi nhuận. Tử số chi phí lãi còn gồm cả các nguồn vốn ngoài tiền gửi."),
  },
  103: {
    paper: ["Macroprudential policies and bank risk evidence from Vietnam","Cogent Economics & Finance · 2025","10.1080/23322039.2025.2484653"],
    journal: finance, license: "by",
    analysis: bi("A Vietnamese study builds a macroprudential index and fits a dynamic model to 29 banks over 2009–2023. Common policy changes can move provisions simultaneously. Do not interpret a large bank-specific residual as managerial discretion without checking the sector that year.", "Một nghiên cứu xây chỉ số chính sách an toàn vĩ mô và ước lượng mô hình động cho 29 ngân hàng Việt Nam giai đoạn 2009–2023. Chính sách chung có thể làm dự phòng cùng biến động. Phần dư lớn chưa chứng minh ngân hàng chủ động điều tiết lợi nhuận."),
  },
  104: {
    paper: ["Loan portfolio diversification and bank returns: Do business models and market power matter?","Cogent Economics & Finance · 2021","10.1080/23322039.2021.1891709"],
    journal: finance, license: "by",
    analysis: bi("Vietnamese bank data for 2008–2019 were analysed with dynamic system GMM. Sector diversification was associated with lower returns and the relationship varied by business model. Diversity may sacrifice specialist information; category counts alone do not measure that trade-off.", "Nghiên cứu ngân hàng Việt Nam giai đoạn 2008–2019 dùng GMM hệ thống. Đa dạng ngành đi cùng lợi nhuận thấp hơn và quan hệ khác nhau theo mô hình kinh doanh. Mở rộng ngành có thể làm giảm lợi thế chuyên môn. Chỉ đếm số ngành không đo được sự đánh đổi này."),
  },
  105: {
    paper: ["Interrelationship among Liquidity, Regulatory Capital and Profitability- A Study on Indian Banks","Cogent Economics & Finance · 2019","10.1080/23322039.2019.1664845"],
    journal: finance, license: "by",
    analysis: bi("The Indian bank paper studies liquidity, capital and profitability jointly. A liquid balance may reflect caution rather than safety, so the research outcome is a subsequent decline, not the contemporary ranking. Balance-sheet liquidity is not a regulatory coverage ratio.", "Nghiên cứu tại Ấn Độ xem xét đồng thời thanh khoản, vốn và lợi nhuận. Nắm giữ nhiều tài sản lỏng có thể do thận trọng. Vì vậy biến cần giải thích là mức suy giảm sau đó chứ không phải xếp hạng hiện tại. Chỉ tiêu này không phải tỷ lệ bao phủ thanh khoản theo quy định."),
  },
  106: {
    paper: ["Bank restructuring and bank efficiency—The case of Vietnam","Cogent Economics & Finance · 2018","10.1080/23322039.2018.1520423"],
    journal: finance, license: "by",
    analysis: bi("The Vietnam restructuring study compares DEA and stochastic frontiers for 26 banks in 1999–2015. Efficiency can fall during adjustment. A one-input frontier measures relative resource use; it cannot separate restructuring costs from management quality.", "Nghiên cứu tái cơ cấu dùng DEA và biên ngẫu nhiên cho 26 ngân hàng giai đoạn 1999–2015. Hiệu quả có thể giảm trong thời kỳ chuyển đổi. Biên một đầu vào đo mức sử dụng nguồn lực tương đối, không tách được chi phí chuyển đổi và chất lượng quản lý."),
  },
  107: {
    paper: ["Impact of income diversification on the default risk of Vietnamese commercial banks in the context of the COVID-19 pandemic","Cogent Business & Management · 2022","10.1080/23311975.2022.2119679"],
    journal: business, license: "by",
    analysis: bi("Research on Vietnamese banks during COVID-19 asks whether diversification changes default risk. A lower dependence on interest need not stabilize earnings if both revenue sources decline together. The laboratory measures changes in ROA, not probabilities of failure.", "Nghiên cứu tại Việt Nam trong dịch COVID-19 đặt câu hỏi đa dạng hóa có làm thay đổi rủi ro vỡ nợ không. Giảm phụ thuộc vào lãi chưa chắc giúp lợi nhuận ổn định nếu các nguồn thu cùng giảm. Bài tập đo biến động ROA, không đo xác suất đổ vỡ."),
  },
  108: {
    paper: ["Commercial bank capital and risk in India: Does financial crisis matter?","Cogent Economics & Finance · 2018","10.1080/23322039.2018.1520424"],
    journal: finance, license: "by",
    analysis: bi("The Indian study compares capital and risk around financial crisis conditions. Capital may fall as assets grow even if equity rises. Estimate persistence using book equity over assets, then repeat with risk-weighted regulatory data if the disclosure bases agree.", "Bài nghiên cứu Ấn Độ đối chiếu vốn và rủi ro trong bối cảnh khủng hoảng. Vốn chủ có thể tăng nhưng tỷ lệ vốn giảm nếu tài sản tăng nhanh hơn. Đo tính kéo dài bằng vốn chủ trên tài sản rồi thử với vốn tính theo rủi ro nếu dữ liệu đồng nhất."),
  },
  109: {
    paper: ["Assessing the determinants of non-performing loans under financial crisis and health crisis: evidence from the MENA banks","Cogent Economics & Finance · 2022","10.1080/23322039.2022.2124665"],
    journal: finance, license: "by",
    analysis: bi("A study of MENA banks separates financial and health crises when analysing nonperforming loans. A predictor that worked in one crisis may fail under payment relief. Aggregate NPLs combine entry, cure, sale and write-off, so they cannot identify any one flow.", "Nghiên cứu các ngân hàng Trung Đông và Bắc Phi tách khủng hoảng tài chính và y tế khi phân tích nợ xấu. Quan hệ trong khủng hoảng có thể thay đổi khi giãn nợ. Tồn nợ xấu gộp nợ mới, phục hồi, bán và xử lý nên không xác định riêng từng dòng."),
  },
  110: {
    paper: ["Funding liquidity, bank capital, and lending growth in a developing country","Cogent Economics & Finance · 2022","10.1080/23322039.2022.2122958"],
    journal: finance, license: "by",
    analysis: bi("The funding study estimates links between deposits, capital and loan growth for 35 Vietnamese banks during 2005–2021. Domestic funding can relax a lending constraint, but strong demand can attract both deposits and loans. An out-of-sample forecast cannot resolve simultaneity.", "Nghiên cứu 35 ngân hàng Việt Nam giai đoạn 2005–2021 ước lượng liên hệ giữa tiền gửi, vốn và tăng trưởng cho vay. Nguồn vốn có thể giúp mở rộng tín dụng, nhưng nhu cầu cao cũng có thể cùng đẩy tiền gửi và dư nợ tăng. Dự báo không giải quyết được quan hệ đồng thời."),
  },
  111: {
    paper: ["Bank diversification and the effectiveness of monetary policy transmission: Evidence from the bank lending channel in Vietnam","Cogent Economics & Finance · 2021","10.1080/23322039.2021.1885204"],
    journal: finance, license: "by",
    analysis: bi("The Vietnamese lending-channel paper tests whether diversification modifies monetary transmission. Different loan growth responses motivate an exposure test, not a claim that all maturity mismatches measure repricing risk. Contract maturity and interest reset date may differ.", "Bài nghiên cứu kênh cho vay ở Việt Nam kiểm tra vai trò điều tiết của đa dạng hóa. Phản ứng tín dụng khác nhau gợi ý nên kiểm tra mức phơi nhiễm. Ngày đáo hạn hợp đồng có thể khác ngày điều chỉnh lãi suất."),
  },
  112: {
    paper: ["Geographic expansion, income diversification, and bank stability: Evidence from Vietnam","Cogent Business & Management · 2021","10.1080/23311975.2021.1885149"],
    journal: business, license: "by",
    analysis: bi("The Vietnam paper connects geographic reach, income diversification and stability. Branch expansion can change customer mix and fee opportunities simultaneously. Changes in total noninterest income are a starting point, not an observed series of recurring service fees.", "Bài báo liên hệ mạng lưới, đa dạng thu nhập và ổn định ngân hàng Việt Nam. Mở rộng chi nhánh có thể đồng thời đổi cơ cấu khách hàng và nguồn phí. Biến động tổng thu ngoài lãi chỉ là điểm xuất phát, không phải chuỗi phí dịch vụ thường xuyên."),
  },
  113: {
    paper: ["Clues from networks: quantifying relational risk for credit risk evaluation of SMEs","Financial Innovation · 2022","10.1186/s40854-022-00390-1"],
    journal: innovation, license: "by",
    analysis: bi("The SME network study weights risk events by connection, event type and recency and tests incremental discrimination. The renewal exercise tests a different information channel: turnover disruption known before the decision. Do not present bank transaction aggregates as a reproduction of a network model.", "Nghiên cứu mạng lưới doanh nghiệp gán trọng số theo liên kết, loại sự kiện và độ mới rồi đánh giá khả năng phân biệt rủi ro. Bài gia hạn kiểm tra kênh khác là gián đoạn doanh số trước quyết định. Không coi số tổng hợp giao dịch là tái lập mô hình mạng lưới."),
  },
  114: {
    paper: ["Determinants of European bank risk during financial crisis","Cogent Economics & Finance · 2017","10.1080/23322039.2017.1298420"],
    journal: finance, license: "by",
    analysis: bi("The European crisis study links bank characteristics with risk under stress. The relevant hypothesis is that common exposures cause several loans to deteriorate together. Sector concentration, collateral concentration and borrower dependence are not interchangeable measures.", "Nghiên cứu châu Âu liên hệ đặc điểm ngân hàng với rủi ro khi khủng hoảng. Giả thuyết cần kiểm tra là cùng chịu một loại rủi ro khiến nhiều khoản đồng thời xấu đi. Tập trung ngành, tài sản bảo đảm và khách vay là các khái niệm khác nhau."),
  },
  7: cogent("Determinants of deposits in an emerging banking system: evidence from Mongolia", 2026, "2026.2653330"),
  16: {
    paper: ["Computer Vision-Based Framework for Data Extraction From Heterogeneous Financial Tables: A Comprehensive Approach to Unlocking Financial Insights", "IEEE Access · 2025", "10.1109/ACCESS.2024.3522141"],
    journal: computing, license: "by-nc-nd",
    analysis: bi("This four-module image pipeline preserves row and column relationships rather than stopping at table detection. The authors used augmentation and report 85% extraction accuracy on invoices, not bank statements. Use only real Vietnam filings. Compare structure-aware extraction with text rules on banks excluded from training, stratifying errors by scan quality, changes in reporting templates and unit. The invoice result is not a local accuracy target.",
      "Quy trình bốn mô-đun giữ quan hệ giữa dòng và cột thay vì chỉ khoanh vùng bảng. Tác giả tăng cường dữ liệu và báo độ chính xác trích xuất 85% trên hóa đơn, không phải báo cáo ngân hàng. Đề tài Việt Nam chỉ dùng hồ sơ thật. So cách đọc cấu trúc với quy tắc văn bản ở ngân hàng chưa dùng để học, phân lỗi theo chất lượng quét, thay đổi biểu mẫu và đơn vị. Không lấy 85% làm chuẩn cho báo cáo Việt Nam."),
  },
  27: cogent("A contribution to the study of the German treasury bills market", 2015, "2015.1024927",
    bi("The authors contrast yields that banks require at German bill tenders with yields sought by nonbank investors in secondary trading. Actual tenders let them compare bids with theoretical predictions. Vietnamese government bonds differ in maturity, and public allocations do not reveal bidder valuations. Use the paper to distinguish primary demand from secondary yields; test whether a dated secondary curve adds predictive value across maturities and reopening rounds. Do not claim individual bidding evidence.",
      "Bài báo đối chiếu lợi suất ngân hàng yêu cầu khi đấu thầu tín phiếu Đức với lợi suất nhà đầu tư ngoài ngân hàng đòi hỏi ở thị trường thứ cấp. Tác giả dùng kết quả đấu thầu thực để kiểm tra dự đoán lý thuyết. Trái phiếu Việt Nam khác về kỳ hạn và dữ liệu phân bổ không cho biết định giá riêng của người đấu thầu. Kiểm tra xem đường cong lợi suất thứ cấp có trước phiên có giúp dự báo theo kỳ hạn và đợt phát hành bổ sung không. Không suy ra chiến lược từng thành viên.")),
  31: cogent("Forecasting Ethereum’s volatility: an expansive approach using HAR models and structural breaks", 2024, "2023.2300925",
    bi("The paper compares HAR with variants adding breaks and external volatility measures, including Bitcoin, VIX and the S&P 500. The weekly out-of-sample improvement is marginal. Test whether that signal transfers from Ethereum to a dated universe of liquid coins. Re-estimate breaks using past data only; remove a coin’s own volatility from the external predictors when it becomes the target. Bitcoin is the single-file illustration below.",
      "Bài báo so HAR với các biến thể xét điểm gãy và biến động bên ngoài như Bitcoin, VIX và S&P 500. Mức cải thiện ngoài mẫu ở kỳ hạn tuần khá nhỏ. Hãy kiểm tra tín hiệu này trên nhóm đồng tiền đủ thanh khoản được xác định từng kỳ. Chỉ tìm điểm gãy bằng dữ liệu đã biết; bỏ biến động của chính đồng đang dự báo khỏi nhóm biến bên ngoài. Bitcoin bên dưới chỉ là ví dụ với một tệp.")),
  69: cogent("Ownership concentration, corporate risk-taking and performance: Evidence from Vietnamese listed firms", 2020, "2020.1732640",
    bi("Tran and Le study up to 502 Vietnamese nonfinancial firms. The ROA analysis uses 3,136 firm-years and controls for firm characteristics, industry and year. They find no profitability association with ownership concentration but a nonlinear valuation relationship. This distinction motivates a test of whether similar accounting returns conceal different operating risk. Their ownership data and valuation tests are not reproduced by a DuPont identity. Add point-in-time ownership disclosures before testing governance as a moderator.",
      "Tran và Le nghiên cứu tối đa 502 doanh nghiệp phi tài chính niêm yết ở Việt Nam. Phân tích ROA dùng 3.136 quan sát doanh nghiệp–năm, kiểm soát đặc điểm công ty, ngành và năm. Nhóm tác giả không tìm thấy liên hệ giữa tập trung sở hữu và khả năng sinh lời nhưng thấy quan hệ phi tuyến với định giá. Từ đó có thể hỏi liệu mức sinh lời tương tự có che khuất rủi ro hoạt động khác nhau không. Đẳng thức DuPont không tái lập kiểm định sở hữu và định giá. Phải bổ sung dữ liệu sở hữu đúng thời điểm nếu kiểm tra vai trò điều tiết của quản trị.")),
  75: cogent("Oil and non-energy commodity markets: An empirical analysis of volatility spillovers and hedging effectiveness", 2017, "2017.1324555",
    bi("Bivariate VAR–GARCH models distinguish spillovers across commodity markets. The authors report transmission from oil to metals and the non-energy aggregate but not the same evidence for agriculture. Compare oil pairs against preselected metal and agricultural benchmarks. Estimate conditional covariance on past observations and test variance reduction out of sample. A Brent–WTI chart alone measures a price difference, not hedge effectiveness.",
      "Mô hình VAR–GARCH hai biến giúp phân biệt lan truyền biến động giữa các thị trường hàng hóa. Bài báo ghi nhận ảnh hưởng từ dầu sang kim loại và chỉ số phi năng lượng, nhưng không thấy bằng chứng tương tự với nông sản. So các cặp dầu với nhóm kim loại và nông sản đã chọn trước. Ước lượng hiệp phương sai có điều kiện từ dữ liệu quá khứ rồi kiểm tra mức giảm phương sai ngoài mẫu. Đồ thị Brent–WTI chỉ đo chênh lệch giá.")),
  189: cogent("Financial development, inclusion, credit supply and economic growth: an empirical study of East Africa", 2026, "2025.2609348",
    bi("The paper uses annual observations for seven countries over 1990–2023, principal components and dynamic panels with heterogeneous responses. Credit supply matters in the short run; long-run patterns also involve development and inclusion. Compare Vietnam with eligible ASEAN and income peers, estimating index weights in training years only. Distinguish a drop in GDP from a surge in credit before labelling a divergence. The Vietnam chart is descriptive and does not establish the paper’s long-run relationships.",
      "Bài báo dùng dữ liệu năm của bảy nước giai đoạn 1990–2023, phân tích thành phần chính và mô hình bảng động cho phép phản ứng khác nhau. Trong ngắn hạn, cung tín dụng có vai trò nổi bật; dài hạn còn liên quan đến phát triển và bao trùm tài chính. Đối chiếu Việt Nam với các nước ASEAN và nhóm thu nhập tương đồng đủ dữ liệu. Chỉ ước lượng trọng số chỉ số trên các năm huấn luyện. Tách GDP giảm khỏi tín dụng tăng trước khi gắn nhãn lệch nhịp. Đồ thị Việt Nam không xác nhận quan hệ dài hạn của bài báo.")),
};
