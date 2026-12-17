import { bi, type LocalText } from "../fields";
import type { Paper } from "./model";
import { financeStudies } from "./finance-studies";
import { regionalStudies } from "./regional-studies";
import { vietnamStudies } from "./vietnam-studies";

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
  subject: bi("Multidisciplinary","Đa ngành"), score:"", rank:"https://journalcompass.com/en/journals/plos-one-19326203.html",
  access:"https://journals.plos.org/plosone/s/licenses-and-copyright",
};
const business = {
  subject: bi("Business, management and accounting (misc.)","Kinh doanh, quản trị và kế toán (khác)"), score:"6.5",
  rank:"https://journalindexes.com/cogent-business-and-management-23311975/",
  access:"https://www.tandfonline.com/journals/oabm20/about-this-journal",
};
const jrfm = {
  subject: business.subject, score: "5.5",
  rank: "https://www.mdpi.com/journal/jrfm/stats",
  access: "https://www.mdpi.com/journal/jrfm",
};
type Primary = { paper: Paper; journal: typeof finance; license: "by" | "by-nc-nd"; analysis?: LocalText };
const cogent = (title: string, year: number, doi: string, analysis?: LocalText): Primary => ({
  paper: [title, "Cogent Economics & Finance · " + year, "10.1080/23322039." + doi], journal: finance, license: "by", analysis,
});

// Screening is per study. An author manuscript, an ABDC grade or an SJR quartile is not enough.
export const primaryStudies: Partial<Record<number, Primary>> = {
  323:{paper:["Failure prediction of Indian Banks using SMOTE, Lasso regression, bagging and boosting","Cogent Economics & Finance","10.1080/23322039.2020.1729569"],journal:finance,license:"by",analysis:bi("Indian data from 2000–17 motivate comparing imbalance treatments and ensembles. The relevant operating point for an examiner is the top of the ranking, not accuracy dominated by solvent banks. We retain natural frequencies and test on later US cohorts.","Dữ liệu Ấn Độ giai đoạn 2000–2017 đặt ra bài toán mất cân bằng lớp và kết hợp mô hình. Cơ quan giám sát cần xem đầu bảng xếp hạng vì ngân hàng còn hoạt động chiếm đa số. Bài thực hành giữ tần suất thực và kiểm tra trên các lứa ngân hàng Mỹ về sau.")},
  324:{paper:["Cross-stock information and stock price predictability: evidence from ensemble learning","Cogent Economics & Finance","10.1080/23322039.2026.2700108"],journal:finance,license:"by",analysis:bi("The paper combines information from related stocks to forecast the next close of HPG. Its focused design makes spillovers interpretable, but lower price error for one liquid stock need not deliver a tradable ranking across exchanges. This extension changes both horizon and target.","Nghiên cứu kết hợp thông tin từ các cổ phiếu liên quan để dự báo giá đóng cửa phiên tới của HPG. Cách này làm rõ ảnh hưởng chéo, nhưng dự báo tốt một mã thanh khoản cao chưa chắc giúp xếp hạng danh mục trên hai sàn. Bài mở rộng đổi cả kỳ hạn và biến đích.")},
  325:{paper:["Quality, determinants and financial consequences of climate change disclosures: a structured review","Cogent Business & Management","10.1080/23311975.2025.2579663"],journal:business,license:"by",analysis:bi("A review of 134 papers broadens the assessment beyond carbon reporting to disclosure quality and consequences. It helps define what a useful signal should represent but does not supply an investable label. We test a narrow screening task before linking text to finance.","Tổng quan 134 bài mở rộng từ báo cáo carbon sang chất lượng và hệ quả công bố. Đây là cơ sở xác định nội hàm tín hiệu chứ không phải nhãn để đầu tư. Bài này kiểm tra khâu sàng lọc trước khi nối văn bản với tài chính.")},
  326:{paper:["Working capital financing purpose and platform credit risk assessment in peer-to-peer SME lending","Cogent Economics & Finance","10.1080/23322039.2026.2755108"],journal:finance,license:"by",analysis:bi("A partial proportional odds model on 1,075 Malaysian listings tests whether receivable versus payable financing changes how terms relate to platform grades. A grade is not repayment. Our outcome is a subsequent charge-off, and the available context is supported jobs, not financing purpose.","Mô hình thứ bậc với giả định tỷ lệ chênh từng phần trên 1.075 khoản đăng tại Malaysia xét vai trò tài trợ phải thu và phải trả đối với xếp hạng. Hạng tín dụng khác kết quả trả nợ. Bài này dùng khoản bị ghi giảm sau đó và thông tin việc làm, không có mục đích tài trợ.")},
  320:{paper:["Discover how fintech is transforming bank performance: insights from an emerging economy","Cogent Economics & Finance","10.1080/23322039.2025.2477676"],journal:finance,license:"by",analysis:bi("The Turkish study tracks bank alliances over 2013–21 and uses two-step system GMM to account for persistence in performance. Its size comparisons motivate matching here. Internal instruments cannot tell a contract date from actual service deployment; neither can a profitability coefficient identify new lending.","Nghiên cứu tại Thổ Nhĩ Kỳ theo dõi các liên kết giai đoạn 2013–2021, dùng GMM hệ thống hai bước để xét tính dai dẳng của hiệu quả kinh doanh. Kết quả theo quy mô gợi ý cách chọn ngân hàng đối chiếu. Biến công cụ nội sinh không giúp phân biệt ngày ký với ngày triển khai; lợi nhuận cũng không cho biết số tiền cho vay mới.")},
  321:{paper:["Disruptive forces or harmonious partners? Evidence from a global panel study of alternative credit and bank lending","Cogent Economics & Finance","10.1080/23322039.2026.2686521"],journal:finance,license:"by",analysis:bi("The study uses 2SLS across 145 economies in 2013–20 to distinguish substitution from complementarity. Digital infrastructure may also affect ordinary banking directly. Our exercise changes the outcome to household leverage and makes no instrumental-variable claim.","Tác giả dùng bình phương tối thiểu hai giai đoạn cho 145 nền kinh tế giai đoạn 2013–2020 để phân biệt thay thế với bổ trợ. Hạ tầng số có thể tác động trực tiếp tới ngân hàng. Bài này chuyển sang gánh nợ hộ gia đình, không coi hạ tầng là biến công cụ.")},
  319:{paper:["Enhancing digital transformation at Vietnamese commercial banks","Cogent Economics & Finance","10.1080/23322039.2026.2722882"],journal:finance,license:"by",analysis:bi("The study relates a Vietnamese ICT index to bank and market conditions for 25 banks over 2013–24. An index can measure readiness without proving that a service has users. Here we audit report evidence and test whether it adds to a cost benchmark at a bank omitted from training.","Bài nghiên cứu đối chiếu chỉ số ICT với đặc điểm ngân hàng và thị trường ở 25 ngân hàng Việt Nam giai đoạn 2013–2024. Chỉ số có thể phản ánh mức sẵn sàng mà chưa cho thấy dịch vụ đã có người dùng. Ta kiểm tra bằng chứng trong báo cáo rồi đánh giá giá trị dự báo chi phí ở ngân hàng không dùng để huấn luyện.")},
  322:{paper:["Financial inclusion - economic growth nexus: traditional finance versus digital finance in Sub-Saharan Africa","Cogent Economics & Finance","10.1080/23322039.2022.2133356"],journal:finance,license:"by",analysis:bi("The paper compares traditional and digital inclusion across 29 economies in 2012–20. Country-level growth cannot separate frequent transfers by existing users from widening participation. We use only Brazilian settlement records, not household responses or the paper’s national estimates.","Bài báo so sánh tài chính toàn diện qua kênh truyền thống và kênh số ở 29 nền kinh tế giai đoạn 2012–2020. Tăng trưởng cấp quốc gia không tách được việc khách cũ chuyển tiền nhiều hơn khỏi việc mở rộng người dùng. Bài thực hành chỉ dùng số liệu giao dịch đã quyết toán ở Brazil, không dùng câu trả lời khảo sát hay hệ số của bài gốc.")},
  315:{paper:["Can ESG performance mitigate the risk of stock price crash in real estate firms? Empirical evidence from the “moat” mechanism","Cogent Business & Management","10.1080/23311975.2026.2677231"],journal:business,license:"by",analysis:bi("The paper links ESG performance to crash risk in 142 Chinese listed real estate companies during 2012–21 and studies reputation and patient capital. Its sector focus limits transportability. Here the information arriving before a forecast is measured by news tags, not an issuer rating. This is a forecasting extension, not a reproduction of the proposed mediation.","Bài báo xét 142 công ty bất động sản niêm yết Trung Quốc giai đoạn 2012–2021, phân tích vai trò của uy tín và nhà đầu tư dài hạn trong quan hệ giữa ESG và rủi ro sụt giá mạnh. Khó áp nguyên kết quả một ngành sang Việt Nam. Ta kiểm tra thông tin từ nhãn tin tức có trước dự báo, không dùng nhãn thay cho điểm ESG hoặc kết luận về cơ chế trung gian.")},
  316:{paper:["Novel evidence from APEC countries on stock market integration and volatility spillover: A Diebold and Yilmaz approach","Cogent Economics & Finance","10.1080/23322039.2023.2254560"],journal:finance,license:"by",analysis:bi("The authors decompose forecast variance across 19 APEC markets to map directional volatility connections. Pairing nonconcurrent closes can affect measured links. We isolate that sensitivity in two US–Vietnam pairs using dynamic correlations. These correlations do not recover their directional network.","Bài báo phân rã phương sai sai số dự báo giữa 19 thị trường APEC để xác định chiều lan truyền biến động. Cách ghép giá đóng cửa khác giờ có thể ảnh hưởng kết quả. Ta đo độ nhạy này bằng tương quan động cho hai cặp Mỹ và Việt Nam, không suy ra mạng lưới có hướng từ tương quan.")},
  317:{paper:["Where ESG enters the investment process: a systematic review of ESG portfolio research","Cogent Business & Management","10.1080/23311975.2026.2749893"],journal:business,license:"by",analysis:bi("The review classifies 201 articles by how ESG enters portfolio constraints, mechanisms and evaluation. It does not produce a Vietnamese investable frontier. Hold eligibility fixed and change only the weighting signal, then report return, turnover and missing exits separately.","Bài tổng quan phân loại 201 nghiên cứu theo cách đưa ESG vào ràng buộc, cơ chế và đánh giá danh mục. Bài không ước lượng đường biên đầu tư ở Việt Nam. Ta giữ tập đủ điều kiện, thay tín hiệu tính trọng số và báo cáo riêng lợi suất, mức giao dịch và trường hợp thiếu giá cuối kỳ.")},
  318:{paper:["Green credit adoption and bank competitiveness in Vietnam: the role of bank stability and government ownership","Cogent Economics & Finance","10.1080/23322039.2026.2652673"],journal:finance,license:"by",analysis:bi("The authors use an adoption indicator because consistent loan balances are difficult to obtain and relate adoption to competitiveness. A disclosure group is not a measure of green portfolio intensity. We ask whether differences in credit quality vary with independently measured storm tracks, preserving this distinction.","Bài báo dùng biến chỉ báo triển khai tín dụng xanh khi khó thu thập số dư đồng nhất và xét quan hệ với năng lực cạnh tranh. Nhóm công bố không đo tỷ trọng cho vay xanh. Ta kiểm tra chênh lệch chất lượng tín dụng theo hoạt động bão đo từ nguồn độc lập và giữ rõ giới hạn này.")},
  311:{paper:["Debt maturity structure and investment decisions: Evidence of listed companies on Vietnam’s stock market","Cogent Economics & Finance","10.1080/23322039.2021.2024358"],journal:finance,license:"by",analysis:bi("The Vietnamese study uses dynamic panel estimates to relate investment to debt maturity. GMM can accommodate persistence under instrument restrictions. Differences in loan terms still reflect firms’ plans. The replication fixes the debt mix before measuring investment and compares two horizons.","Bài báo dùng mô hình bảng động để liên hệ quyết định đầu tư với kỳ hạn nợ tại Việt Nam. GMM xử lý được tính dai dẳng nếu biến công cụ hợp lệ, nhưng kỳ hạn vay có thể đã phản ánh kế hoạch đầu tư. Ta cố định cơ cấu nợ từ trước rồi đo thay đổi đầu tư ở hai kỳ.")},
  312:{paper:["Short-term debt and trade credit: Evidence on a non-linear relationship","Cogent Economics & Finance","10.1080/23322039.2021.1975412"],journal:finance,license:"by",analysis:bi("The authors investigate nonlinear links between bank debt and trade credit in 622 Vietnamese nonfinancial firms over 2011–19. A nonlinear stock relation does not reveal when bills are settled. We fit different slopes for net repayments and new borrowing and trace operating payables across three years.","Nghiên cứu xét quan hệ phi tuyến giữa nợ ngân hàng và tín dụng thương mại của 622 doanh nghiệp phi tài chính Việt Nam giai đoạn 2011–2019. Quan hệ giữa các số dư chưa cho biết thời điểm thanh toán. Ta tách hai trường hợp trả ròng và vay ròng, theo dõi điều chỉnh phải trả qua ba năm.")},
  313:{paper:["Financial constraints and the speed of adjustment of trade credit extension: the case in an emerging country","Cogent Economics & Finance","10.1080/23322039.2025.2524573"],journal:finance,license:"by",analysis:bi("The authors study adjustment toward target receivables by Vietnamese listed nonfinancial firms over 2010–22, distinguishing financing constraints and the pandemic. Adjustment is consistent with a private target too. Test whether other firms add predictive information once the firm's own trajectory is known.","Bài báo xét tốc độ điều chỉnh về mức phải thu mục tiêu ở doanh nghiệp phi tài chính niêm yết tại Việt Nam giai đoạn 2010–2022, có xét hạn chế tài chính và đại dịch. Mỗi công ty cũng có thể tự đặt mục tiêu. Ta kiểm tra liệu thông tin cùng ngành còn giúp dự báo sau khi đã biết diễn biến của chính công ty.")},
  314:{paper:["To hoard or not to hoard? Political uncertainty and corporate cash holdings in emerging Asian economies","Cogent Economics & Finance","10.1080/23322039.2025.2549933"],journal:finance,license:"by",analysis:bi("The paper aligns corporate cash with elections in eight emerging Asian economies over 1990–2023. Comparing electoral settings is useful for the accumulation motive but is not a Vietnamese release event. Here we test the subsequent allocation of cash, without transplanting election dates.","Bài báo ghép tiền nắm giữ của doanh nghiệp với các kỳ bầu cử ở tám nền kinh tế mới nổi châu Á giai đoạn 1990–2023. So sánh thể chế giúp tìm hiểu động cơ tích lũy, nhưng không xác định lúc doanh nghiệp Việt Nam giải phóng tiền dự phòng. Ta xét việc sử dụng tiền kỳ sau, không áp lịch bầu cử của nước khác.")},
  307:{paper:["Geographic expansion, income diversification, and bank stability: Evidence from Vietnam","Cogent Business & Management","10.1080/23311975.2021.1885149"],journal:business,license:"by",analysis:bi("The authors estimate how expansion and income diversity interact in a dynamic stability model for Vietnamese banks in 2006–15. System GMM addresses persistence under instrument restrictions. It does not establish whether two new locations share a labor shock. We change the outcome to next-year impaired loans and test prediction on unseen years.","Nghiên cứu dùng GMM hệ thống cho giai đoạn 2006–2015, xét liệu tác động của mở rộng mạng lưới đến độ ổn định ngân hàng có thay đổi theo cơ cấu thu nhập. Kết quả phụ thuộc vào tính hợp lệ của biến công cụ và không cho biết hai địa bàn có cùng chịu một cú sốc việc làm hay không. Ở đây ta dự báo tỷ lệ nợ xấu cho những năm chưa dùng để ước lượng.")},
  308:{paper:["Bank diversification and the effectiveness of monetary policy transmission: Evidence from the bank lending channel in Vietnam","Cogent Economics & Finance","10.1080/23322039.2021.1885204"],journal:finance,license:"by",analysis:bi("The paper asks whether the credit response to monetary policy varies with diversification. Its interaction separates banks with different business mixes; loan growth cannot tell us how much lost interest income was actually replaced. We change both the denominator and the unit of the comparison.","Bài báo xem xét liệu các ngân hàng có cơ cấu thu nhập khác nhau có điều chỉnh cho vay giống nhau khi chính sách tiền tệ thay đổi. Hệ số tương tác giúp so sánh các nhóm, nhưng tăng trưởng tín dụng không cho biết nguồn thu nào bù được phần thu lãi sụt giảm. Ta tính riêng khoản bù của từng ngân hàng rồi mới tổng hợp.")},
  309:{paper:["The impact of bank competition on bank stability in Vietnam: The moderating role of shadow banking","Cogent Business & Management","10.1080/23311975.2023.2241208"],journal:business,license:"by",analysis:bi("For 2016–21 the authors relate Lerner market power to composite stability and assess whether shadow banking alters that relationship. The markup depends on estimated cost. Instead of interpreting a low margin as entry, we measure changes in local presence separately and look for risk changes before and after.","Bài báo dùng chỉ số Lerner để đo quyền lực thị trường, đối chiếu với chỉ tiêu ổn định tổng hợp giai đoạn 2016–2021 và xét vai trò của ngân hàng ngầm. Chỉ số Lerner phụ thuộc vào cách ước lượng chi phí. Ta đo riêng thay đổi về mạng lưới và kiểm tra rủi ro trước lẫn sau, tránh coi biên lãi giảm là bằng chứng có đối thủ mới.")},
  310:{paper:["Intellectual capital and bank profitability: New evidence from Vietnam","Cogent Business & Management","10.1080/23311975.2020.1859666"],journal:business,license:"by",analysis:bi("The article separates components of value-added intellectual capital and considers bank ownership when explaining profitability. This makes resource use comparable, but current accounting income enters measures on both sides. Link a cost per employee to a later credit outcome instead, and check the reverse order.","Bài báo tách các thành phần trong hệ số giá trị gia tăng của vốn trí tuệ và xét vai trò của hình thức sở hữu khi giải thích khả năng sinh lời. Cách đo giúp so sánh hiệu quả sử dụng nguồn lực nhưng thu nhập kế toán có thể xuất hiện ở cả hai vế. Ta chuyển sang chi phí nhân sự bình quân và chất lượng tín dụng kỳ sau, rồi kiểm tra chiều ngược lại.")},
  305:{paper:["Market discipline and the regulatory change: Evidence from Vietnam","Cogent Economics & Finance","10.1080/23322039.2020.1757801"],journal:finance,license:"by",analysis:bi(
    "Le studies the relationship between bank risk and funding prices around a regulatory change. The empirical rate divides interest expenses by deposits. This is reproducible in the Vietnamese accounts but includes other funding costs. Pair that rate with deposit growth and ask whether the movements began before the risk signal.",
    "Lê nghiên cứu quan hệ giữa rủi ro ngân hàng và chi phí huy động trong bối cảnh thay đổi quy định. Bài báo lấy chi phí lãi chia cho số dư tiền gửi. Có thể tính lại chỉ tiêu này ở Việt Nam, nhưng tử số còn có chi phí các nguồn vốn khác. Cần đối chiếu với tăng trưởng tiền gửi và kiểm tra xem biến động có xuất hiện từ trước tín hiệu rủi ro không.")},
  306:{paper:["The bidirectional relationship between MFIs’ financial and social performance: Sustainability and outreach perspective","Cogent Economics & Finance","10.1080/23322039.2023.2173123"],journal:finance,license:"by",analysis:bi(
    "A 1999–2018 study of microfinance in the Middle East and North Africa examines how sustainability and outreach can influence each other. Total reach can rise while previous borrowers disappear. Here the analysis asks what annual counts reveal about continuity without assuming that all clients at the end were present at the start.",
    "Nghiên cứu các tổ chức tài chính vi mô ở Trung Đông và Bắc Phi giai đoạn 1999–2018 xem xét tác động hai chiều giữa khả năng tự duy trì và quy mô phục vụ. Số khách hàng có thể tăng dù người vay cũ rời đi. Ta dùng số liệu năm để xác định giới hạn có thể suy ra về việc tiếp tục vay mà không coi mọi khách cuối kỳ đều đã có mặt đầu kỳ.")},
  302:{paper:["Bank capital and bank stability: The mediating role of liquidity creation and moderating role of asset diversification","Cogent Business & Management","10.1080/23311975.2023.2208425"],journal:business,license:"by",analysis:bi(
    "The Vietnamese study asks how liquidity creation mediates the connection between capital and stability. A capital ratio bundles several balance-sheet changes. The exercise below asks which component precedes a lending response. It does not estimate the paper’s mediation model.",
    "Bài báo nghiên cứu vai trò trung gian của tạo thanh khoản trong quan hệ giữa vốn và ổn định ngân hàng tại Việt Nam. Một tỷ lệ vốn có thể thay đổi do nhiều khoản mục. Bài thực hành truy ngược thành phần nào thay đổi trước khi cho vay tăng, không ước lượng lại mô hình trung gian.")},
  303:{paper:["Funding liquidity, bank capital, and lending growth in a developing country","Cogent Economics & Finance","10.1080/23322039.2022.2122958"],journal:finance,license:"by",analysis:bi(
    "Quantile regressions allow the relationship between capital and lending to vary across the loan-growth distribution. A quantile of realized growth is not a capital cutoff known before a loss. This exercise locates candidate breakpoints in earlier capital data and asks whether they improve predictions on new years.",
    "Hồi quy phân vị cho phép quan hệ giữa vốn và tín dụng thay đổi theo các mức tăng trưởng cho vay. Phân vị của mức tăng trưởng đã xảy ra khác ngưỡng vốn có thể biết trước khi phát sinh tổn thất. Ở đây ta chọn ngưỡng bằng dữ liệu vốn quá khứ và đánh giá dự báo ở năm mới.")},
  304:{paper:["Improving the Joint Effectiveness of Unexpected Loss and Expected Loss Standards for U.S. Banking Organizations","Journal of Risk and Financial Management","10.3390/jrfm19100751"],journal:jrfm,license:"by",analysis:bi(
    "The authors examine US holding companies and distinguish reserve levels from cyclical timing. Higher reserves after a rule change did not in itself establish less procyclical reporting. The Learn study uses individual banks and tests a different proposition: does the reported measure add information about a subsequent loss outcome?",
    "Nghiên cứu các công ty mẹ ngân hàng ở Mỹ tách quy mô dự phòng khỏi thời điểm ghi nhận theo chu kỳ. Mức dự phòng tăng sau thay đổi quy định chưa đủ chứng minh tính thuận chu kỳ đã giảm. Bài thực hành dùng từng ngân hàng và hỏi liệu số liệu công bố có thêm thông tin về rủi ro sau đó không.")},
  299:{paper:["Bank restructuring and bank efficiency—The case of Vietnam","Cogent Economics & Finance","10.1080/23322039.2018.1520423"],journal:finance,license:"by",analysis:bi(
    "The authors compare Vietnamese bank efficiency using data envelopment and stochastic frontiers. Comparing estimators addresses assumptions about the technology and the error term. Both can still reward a large balance of troubled loans if the same gross output enters both. Here the first comparison holds the estimator fixed and changes only output.",
    "Bài báo dùng cả phương pháp bao dữ liệu và biên ngẫu nhiên để đánh giá hiệu quả ngân hàng Việt Nam trong quá trình tái cơ cấu. Hai cách ước lượng khác nhau về công nghệ và cách xử lý sai số, nhưng đều có thể đánh giá cao ngân hàng nhiều nợ xấu nếu cùng dùng dư nợ gộp. Vì thế, bước đầu giữ nguyên cách ước lượng và chỉ thay đổi đầu ra.")},
  300:{paper:["The effect of mergers and acquisitions on the efficiency of Vietnam banking system during the restructuring period","Cogent Economics & Finance","10.1080/23322039.2022.2127221"],journal:finance,license:"by",analysis:bi(
    "This study estimates bootstrap DEA scores for 30 Vietnamese banks in 2011–19 under intermediation and operating approaches. Lower measured efficiency following consolidation need not imply that branches became more expensive to run. Absorbing a weaker loan book changes both production and the balance-sheet perimeter. Rebuild the pre-deal institution before testing a cost channel.",
    "Nhóm tác giả dùng DEA kết hợp lấy mẫu lại cho 30 ngân hàng Việt Nam giai đoạn 2011–2019, theo cách tiếp cận trung gian tài chính và hoạt động. Điểm hiệu quả thấp sau sáp nhập chưa cho biết vận hành chi nhánh có tốn kém hơn hay không. Khi nhận thêm một danh mục nợ yếu, cả đầu ra lẫn phạm vi báo cáo đều đổi. Cần dựng lại số liệu trước giao dịch trên cùng phạm vi.")},
  301:{paper:["Impact of income diversification on the default risk of Vietnamese commercial banks in the context of the COVID-19 pandemic","Cogent Business & Management","10.1080/23311975.2022.2119679"],journal:business,license:"by",analysis:bi(
    "The paper tests the association between diversification and default risk in Vietnamese banks around COVID-19. Its broad income category captures multiple businesses. A bank earning recurring fees and one realizing securities gains can have similar diversification measures but very different exposure to a shutdown. Here the outcome is a change in profitability, not a proxy for default.",
    "Bài báo kiểm định mối liên hệ giữa đa dạng hóa thu nhập và rủi ro vỡ nợ của ngân hàng Việt Nam trong thời kỳ COVID-19. Cùng một tỷ trọng thu ngoài lãi có thể đến từ phí dịch vụ đều đặn hoặc lãi giao dịch chứng khoán. Hai ngân hàng đó không nhất thiết chống chịu như nhau khi kinh tế đình trệ. Bài thực hành đo thay đổi khả năng sinh lời, không đo xác suất vỡ nợ.")},
  ...Object.fromEntries(Object.entries(vietnamStudies).map(([id,s]):[string,Primary]=>[
    id,{paper:s!.paper,journal:s!.paper[2].startsWith("10.1080/")?business:jrfm,license:"by",analysis:s!.analysis},
  ])),
  ...Object.fromEntries(Object.entries({...financeStudies,...regionalStudies}).map(([id, study]): [string, Primary] => [
    id, { paper: study.paper, journal: jrfm, license: "by", analysis: study.analysis },
  ])),
  205: {
    paper: ["Optimal Cash Holding Ratio for Non-Financial Firms in Vietnam Stock Exchange Market","Journal of Risk and Financial Management · 2019","10.3390/jrfm12020104"], journal: jrfm, license: "by",
    analysis: ["A threshold regression on 306 Vietnamese nonfinancial firms in 2008–17 finds a weaker positive association between cash and performance beyond a 9.93% cash ratio. Estimating a bend rather than forcing a line is valuable. Its annual threshold is neither a universal optimum nor evidence that firms spend down reserves at Tết.","Bài báo dùng hồi quy ngưỡng trên 306 doanh nghiệp phi tài chính Việt Nam giai đoạn 2008–2017. Khi tỷ lệ tiền vượt 9,93%, quan hệ cùng chiều giữa tiền và hiệu quả hoạt động yếu đi. Mô hình cho phép độ dốc thay đổi thay vì áp một đường thẳng. Ngưỡng tính từ số liệu năm không phải định mức cho mọi công ty và không cho biết doanh nghiệp có rút tiền dự trữ dịp Tết hay không."],
  },
  206: {
    paper: ["The Methodology Matters: What Influences Market Reaction, and Post-Issue Returns in Seasoned Equity Offerings?","Journal of Risk and Financial Management · 2022","10.3390/jrfm15100473"], journal: jrfm, license: "by",
    analysis: ["The US study of 2010–15 seasoned offerings compares regression, principal-component specifications and random forests around announcements and after issuance. Recent profitability matters across methods, but other predictors change. The methodological lesson is sensitivity to the benchmark. An abnormal return cannot tell us whether proceeds financed physical assets.","Bài báo về các đợt phát hành thêm tại Mỹ giai đoạn 2010–2015 so sánh hồi quy, mô hình dùng thành phần chính và rừng ngẫu nhiên để giải thích lợi suất bất thường quanh ngày công bố và sau phát hành. Khả năng sinh lời gần nhất có vai trò khá ổn định, các yếu tố khác thay đổi theo phương pháp. Do đó cần thử nhiều nhóm đối chiếu. Lợi suất bất thường không cho biết vốn có được dùng để mua tài sản hay không."],
  },
  207: {
    paper: ["Ownership–Control Disparity and the Cost of Debt: Evidence from Corporate Bond Yield Spreads in Korea","Journal of Risk and Financial Management · 2026","10.3390/jrfm19080623"], journal: jrfm, license: "by",
    analysis: ["For listed Korean manufacturers in 2011–22 the paper finds lower bond yield spreads where control rights exceed cash-flow rights by more. Bond prices convey creditors’ views, not simply accounting leverage. The association can reflect expected group support. An initial coupon in Vietnam lacks a matched sovereign yield and is not a replication of that spread or governance effect.","Nghiên cứu doanh nghiệp sản xuất niêm yết tại Hàn Quốc giai đoạn 2011–2022 cho thấy chênh lệch lợi suất trái phiếu thấp hơn ở nhóm có quyền kiểm soát vượt xa quyền hưởng dòng tiền. Giá trái phiếu phản ánh cả đánh giá của chủ nợ, có thể bao gồm kỳ vọng được tập đoàn hỗ trợ. Lãi suất kỳ đầu ở Việt Nam chưa trừ lợi suất chính phủ cùng kỳ hạn nên không đo lại được chênh lệch này hay ảnh hưởng của quản trị."],
  },
  208: {
    paper: ["Dynamics of Dividend Payout in Korean Corporations: A Comprehensive Panel Analysis Across Economic Cycles","Journal of Risk and Financial Management · 2024","10.3390/jrfm17120564"], journal: jrfm, license: "by",
    analysis: ["The Korean study estimates a dynamic panel by GMM for listed firms in 1995–2021. Dividend yields persist and adjustment is faster in crises. Modeling lagged policy addresses a static model’s omission, but instrument quality matters. This shorter Vietnamese exercise studies cash paid relative to assets, not yield relative to market price, and estimates a predictive benchmark rather than a structural GMM coefficient.","Nghiên cứu tại Hàn Quốc dùng GMM cho dữ liệu bảng động của doanh nghiệp niêm yết giai đoạn 1995–2021. Tỷ suất cổ tức có tính ổn định qua thời gian và điều chỉnh nhanh hơn khi khủng hoảng. Mô hình xét chính sách kỳ trước, song kết quả phụ thuộc chất lượng biến công cụ. Mẫu Việt Nam ngắn hơn, đo tiền trả trên tài sản thay vì cổ tức trên thị giá và dùng mô hình dự báo đối chiếu, không ước lượng tham số cấu trúc bằng GMM."],
  },
  201: {
    paper: ["Should Vietnamese Banks Need More Equity? Evidence on Risk-Return Trade-Off in Dynamic Models of Banking","Journal of Risk and Financial Management · 2019","10.3390/jrfm12020084"], journal: jrfm, license: "by",
    analysis: ["A dynamic GMM study of Vietnamese banks in 2006–17 links more equity to lower risk but also lower returns. The trade-off makes the funding source economically meaningful. It does not show which liability grew when assets expanded; that requires a balance-sheet bridge.","Nghiên cứu GMM động trên ngân hàng Việt Nam giai đoạn 2006–2017 cho thấy vốn chủ cao hơn gắn với rủi ro thấp hơn nhưng khả năng sinh lời cũng thấp hơn. Đánh đổi này giải thích vì sao cần biết nguồn tài trợ. Muốn biết khoản nào tăng cùng tài sản phải đối chiếu hai bảng cân đối."],
  },
  202: {
    paper: ["Deposit Competition, Interbank Market, and Bank Profit","Journal of Risk and Financial Management · 2022","10.3390/jrfm15050194"], journal: jrfm, license: "by",
    analysis: ["The paper models competition for deposits alongside interbank borrowing, using Chinese bank data to calibrate the market. Its counterfactual relies on structural assumptions. The Vietnam exercise tests the measurable cost difference before attempting to explain pricing behavior.","Bài báo mô hình hóa cạnh tranh tiền gửi cùng vay liên ngân hàng, hiệu chỉnh bằng dữ liệu ngân hàng Trung Quốc. Kết quả phản thực phụ thuộc giả định cấu trúc. Với Việt Nam, trước hết cần đo được chênh lệch chi phí rồi mới giải thích hành vi định giá."],
  },
  203: {
    paper: ["Secondary Market Liquidity and Primary Market Pricing of Corporate Bonds","Journal of Risk and Financial Management · 2019","10.3390/jrfm12020086"], journal: jrfm, license: "by",
    analysis: ["The primary-market study uses underwriting characteristics to proxy expected trading liquidity and finds lower issue spreads when expected liquidity is higher. A coupon gap therefore mixes multiple risks. Our matching holds issuer identity fixed, not future liquidity or duration.","Bài báo dùng đặc điểm tổ hợp bảo lãnh để đại diện thanh khoản dự kiến và thấy chênh lợi suất phát hành thấp hơn khi thanh khoản tốt hơn. Chênh lãi suất vì thế phản ánh nhiều yếu tố. Ghép cùng tổ chức phát hành chưa giữ cố định thanh khoản hoặc thời lượng."],
  },
  204: {
    paper: ["Investigating Factors Affecting Loan Loss Reserves in the US Financial Sector: A Dynamic Panel Regression Analysis with Fixed-Effects Models","Journal of Risk and Financial Management · 2025","10.3390/jrfm18020105"], journal: jrfm, license: "by",
    analysis: ["The US reserve study compares pooled and panel estimates of macroeconomic and bank-level determinants. Its coefficients depend on the reserve definition. Here the first task is an accounting audit: a numerator including margin balances can cover more assets than its denominator.","Nghiên cứu Mỹ so ước lượng gộp và dữ liệu bảng về yếu tố vĩ mô và ngân hàng quyết định dự phòng. Hệ số phụ thuộc định nghĩa dự phòng. Bước đầu ở đây là kiểm tra tử số có bao gồm dự phòng cho vay ký quỹ trong khi mẫu số không có khoản tương ứng hay không."],
  },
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
  17: {
    paper: ["Clarity in Crisis: How UK Firms Communicated Risks during COVID-19","Journal of Risk and Financial Management · 2024","10.3390/jrfm17100449"], journal: jrfm, license: "by",
    analysis: bi("UK non-financial firms in the FTSE All-Share, 2019–21: content analysis links risk disclosure to readability, especially where COVID-19 is discussed. That association does not label a Vietnamese paragraph. A long risk section can be readable and still say little about liquidity.",
      "Nghiên cứu các doanh nghiệp phi tài chính thuộc FTSE All-Share giai đoạn 2019–2021 cho thấy mối liên hệ giữa công bố rủi ro và mức độ dễ đọc rõ hơn khi có thông tin về COVID-19. Đoạn văn dễ đọc chưa chắc đã nói về thanh khoản. Cần tự xây bộ nhãn tiếng Việt."),
  },
  18: {
    paper: ["Textual attributes on integrated reporting quality: Evidence in Asia and Europe","Cogent Business & Management · 2022","10.1080/23311975.2022.2111848"], journal: business, license: "by",
    analysis: bi("The Asian and European study measures the style of integrated reports with multiple readability indices. Style can change when a template changes. Compare corresponding risk passages across years before treating a drop in word overlap as new economic information.",
      "Nghiên cứu tại châu Á và châu Âu dùng nhiều chỉ số đo độ dễ đọc của báo cáo tích hợp. Đổi mẫu trình bày cũng làm thay đổi văn phong. Phải đối chiếu từng đoạn về cùng một rủi ro qua các năm trước khi xem việc thay đổi từ ngữ là thông tin kinh tế mới."),
  },
  19: {
    paper: ["Analysis of the Financial Information Contained in the Texts of Current Reports: A Deep Learning Approach","Journal of Risk and Financial Management · 2021","10.3390/jrfm14120582"], journal: jrfm, license: "by",
    analysis: bi("The authors use neural networks and cumulative abnormal returns to learn sentiment without hand labelling. Returns mix the news with market expectations. Predicting later profitability instead asks whether wording adds information after current profitability is known.",
      "Nhóm tác giả dùng mạng nơ-ron và lợi suất bất thường tích lũy để xác định sắc thái thông tin mà không cần gán nhãn thủ công. Lợi suất còn phụ thuộc vào kỳ vọng. Ở đây cần kiểm tra xem ngôn từ có giúp dự báo khả năng sinh lời sau khi đã biết kết quả hiện tại hay không."),
  },
  20: {
    paper: ["Comparative environmental disclosure practices: evidence from the UK and the USA","Cogent Business & Management · 2025","10.1080/23311975.2025.2534093"], journal: business, license: "by",
    analysis: bi("The UK–US comparison examines how measures of environmental disclosure volume relate to one another. Counting sentences is reproducible but cannot tell a flood loss from a pledge to cut emissions. Relevance here requires a link to the firm’s activities or assets.",
      "Bài báo đối chiếu các thước đo dung lượng thông tin môi trường ở Anh và Mỹ. Đếm câu dễ kiểm tra nhưng không phân biệt thiệt hại do ngập với cam kết giảm phát thải. Chỉ coi đoạn văn là bằng chứng khi xác định được hoạt động hoặc tài sản chịu tác động."),
  },
  21: {
    paper: ["Using Machine Learning to Detect Financial Statement Fraud: A Cross-Country Analysis Applied to Wirecard AG","Journal of Risk and Financial Management · 2025","10.3390/jrfm18110605"], journal: jrfm, license: "by",
    analysis: bi("The cross-country paper combines Altman, Beneish, Montier and Dechow scores and examines Wirecard. It uses commercial accounts. A screen using public receivables and inventory changes is a narrower queue for review, neither the fitted F-score nor a fraud finding.",
      "Nghiên cứu kết hợp bốn thang điểm Altman, Beneish, Montier và Dechow trên dữ liệu thương mại rồi xem xét trường hợp Wirecard. Sàng lọc biến động phải thu và hàng tồn kho từ báo cáo công khai chỉ để xếp thứ tự kiểm tra, không phải F-score hay kết luận gian lận."),
  },
  22: {
    paper: ["Machine-Readable Accountability: eXtensible Business Reporting Language, Artificial Intelligence, and the Institutional Rewriting of Accounting Judgement","Journal of Risk and Financial Management · 2026","10.3390/jrfm19070547"], journal: jrfm, license: "by",
    analysis: bi("The paper analyses who is responsible when software reads structured XBRL facts embedded in a report. Its contribution is conceptual, not a benchmark for question answering. Preserve the filing, period, unit and operands so an analyst can reject even a fluent answer.",
      "Bài báo bàn về trách nhiệm khi phần mềm đọc các chỉ tiêu XBRL gắn trong báo cáo. Đây là khung phân tích, không phải kết quả đo độ chính xác của hệ hỏi đáp. Người kiểm tra phải truy được hồ sơ, kỳ, đơn vị và từng số dùng trong phép tính."),
  },
  23: {
    paper: ["Authentic SEC Data and Regime-Aware Ensemble Learning for Corporate Cash Flow Forecasting","Journal of Risk and Financial Management · 2026","10.3390/jrfm19050333"], journal: jrfm, license: "by",
    analysis: bi("The authors compare estimated cash flows with reported SEC observations for five technology companies. Restated data improve historical coverage but may not have been public at forecast time. Rebuild single quarters from one fiscal year and timestamp each input.",
      "Nhóm tác giả so sánh dòng tiền ước tính với số liệu nộp cho SEC của năm công ty công nghệ. Số điều chỉnh giúp hoàn thiện chuỗi quá khứ nhưng có thể chưa được công bố lúc dự báo. Tách dòng tiền từng quý trong cùng năm tài chính và ghi ngày có từng số liệu."),
  },
  24: {
    paper: ["Flight-to-Liquidity and Excess Stock Return: Empirical Evidence from a Dynamic Panel Model","Journal of Risk and Financial Management · 2023","10.3390/jrfm16120515"], journal: jrfm, license: "by",
    analysis: bi("The paper studies 122 Pakistan-listed firms over 2004–18 with dynamic panel GMM and six measures of illiquidity. It asks about excess returns, not a trading alert. Here, compare whether different definitions actually predict the same low-activity weeks before attributing performance to a model.",
      "Bài báo nghiên cứu 122 doanh nghiệp niêm yết tại Pakistan giai đoạn 2004–2018 bằng GMM trên dữ liệu bảng động với sáu thước đo kém thanh khoản. Biến cần giải thích là lợi suất vượt trội. Khi chuyển sang cảnh báo, phải kiểm tra các định nghĩa có nhận diện cùng tuần giao dịch trầm lắng không."),
  },
  25: {
    paper: ["Multiscale Partial Correlation Clustering of Stock Market Returns","Journal of Risk and Financial Management · 2022","10.3390/jrfm15010024"], journal: jrfm, license: "by",
    analysis: bi("The authors cluster wavelet-based partial correlations across equity sector indices and commodity futures. Groupings depend on horizon. The lab uses simpler weekly correlations; repeating the analysis in two windows is a stability check, not a reproduction of the wavelet decomposition.",
      "Nhóm tác giả phân cụm chỉ số ngành và hợp đồng tương lai hàng hóa theo tương quan riêng phần ở nhiều thang thời gian bằng phép biến đổi sóng con. Nhóm thay đổi theo kỳ hạn. Ứng dụng dùng tương quan tuần; so sánh hai cửa sổ chỉ để kiểm tra độ ổn định, không thay thế phân rã sóng con."),
  },
  26: {
    paper: ["Forecasting the Term Structure of Interest Rates with Dynamic Constrained Smoothing B-Splines","Journal of Risk and Financial Management · 2020","10.3390/jrfm13040065"], journal: jrfm, license: "by",
    analysis: bi("The paper fits constrained dynamic splines on a decade of US Treasury yields and compares them with Nelson–Siegel alternatives. A better in-sample curve need not give a better monthly forecast. The exercise fixes the dates and maturity before any alternative is fitted.",
      "Bài báo dùng đường spline động có ràng buộc trên mười năm lợi suất Kho bạc Mỹ và đối chiếu với họ mô hình Nelson–Siegel. Khớp đường cong tốt hơn trong mẫu chưa chắc dự báo tháng sau tốt hơn. Cần chốt ngày và kỳ hạn trước khi chọn mô hình."),
  },
  28: {
    paper: ["Regime-Switching Factor Investing with Hidden Markov Models","Journal of Risk and Financial Management · 2020","10.3390/jrfm13120311"], journal: jrfm, license: "by",
    analysis: bi("The authors infer US regimes with a hidden Markov model and test switching between factor strategies. That backtest motivates state detection, not a trading promise. Compare a transparent threshold with filtered probabilities before evaluating any changes in factor exposure.",
      "Nhóm tác giả ước lượng trạng thái thị trường Mỹ bằng Markov ẩn và kiểm thử chiến lược luân chuyển nhân tố. Kết quả gợi ý cách nhận diện trạng thái, không bảo đảm lợi nhuận. So sánh ngưỡng đơn giản với xác suất lọc trước khi xem xét thay đổi tỷ trọng nhân tố."),
  },
  30: {
    paper: ["Estimating Value-at-Risk in the EURUSD Currency Cross from Implied Volatilities Using Machine Learning Methods and Quantile Regression","Journal of Risk and Financial Management · 2023","10.3390/jrfm16070312"], journal: jrfm, license: "by",
    analysis: bi("The EUR/USD study uses option-implied volatility and quantile regression for value-at-risk. Public monthly USD/VND fixes do not reproduce that option market or directional loss. The transfer is the quantile objective, applied to absolute changes, with different inputs and horizon.",
      "Nghiên cứu EUR/USD dùng biến động hàm ý từ quyền chọn và hồi quy phân vị để ước lượng giá trị chịu rủi ro. Tỷ giá USD/VND cuối tháng không tái hiện thị trường quyền chọn hay lỗ theo chiều vị thế. Ở đây chỉ kế thừa mục tiêu phân vị, áp dụng cho mức biến động tuyệt đối."),
  },
  115: {
    paper: ["A Machine Learning Approach to Audit Modification Risk Prediction in Financial Reporting: Methods, Data, and Human-Centered Challenges","Journal of Risk and Financial Management · 2026","10.3390/jrfm19030221"], journal: jrfm, license: "by",
    analysis: bi("Logistic regression and tree ensembles predict audit modification from financial features. The outcome is not proof of fraud. This project first extracts the actual signed opinion, a necessary label for that later prediction problem, and keeps emphasis separate.",
      "Bài báo dùng hồi quy logistic và các mô hình cây để dự báo khả năng kiểm toán viên đưa ra ý kiến không phải chấp nhận toàn phần. Đây không phải bằng chứng gian lận. Muốn dự báo, trước hết phải trích đúng ý kiến đã ký và không gộp đoạn nhấn mạnh vào nhãn này."),
  },
  116: {
    paper: ["The association between related party transactions and financial distress: the moderating role of advance pricing agreements, earnings management and ownership concentration","Cogent Business & Management · 2026","10.1080/23311975.2026.2702779"], journal: business, license: "by",
    analysis: bi("The authors examine related-party transactions and distress with ownership concentration and earnings management as moderators. An incorrect company link changes the exposure before any regression is run. Test false mergers of sister companies separately from spelling variants.",
      "Bài báo xem xét giao dịch bên liên quan và khó khăn tài chính, có xét vai trò điều tiết của mức độ tập trung sở hữu và quản trị lợi nhuận. Ghép sai pháp nhân làm sai biến ngay trước khi hồi quy. Cần phân biệt hai công ty cùng tập đoàn với hai cách viết của một tên."),
  },
  117: {
    paper: ["How difficult is to understand the extended audit report?","Cogent Business & Management · 2022","10.1080/23311975.2022.2113494"], journal: business, license: "by",
    analysis: bi("Research on extended audit reports studies language and readability rather than extracting accounting subjects. A paragraph may be hard to read because it combines several matters. Label the heading and note references before splitting it into financial subjects.",
      "Nghiên cứu về báo cáo kiểm toán mở rộng phân tích ngôn ngữ và độ dễ đọc, không trực tiếp trích đối tượng kế toán. Một đoạn có thể khó hiểu vì đề cập nhiều vấn đề. Xác định tiêu đề và số thuyết minh trước khi tách từng nội dung tài chính."),
  },
  118: {
    paper: ["Corporate governance disclosure and annual reports quality: An investigation in Vietnam context","Cogent Economics & Finance · 2023","10.1080/23322039.2023.2173125"], journal: finance, license: "by",
    analysis: bi("The Vietnamese study relates governance disclosure to annual-report quality. A well-governed issuer can still have a table misread by a parser. Measure transcription accuracy separately, comparing extracted totals with components from the same consolidation perimeter.",
      "Bài báo nghiên cứu công bố thông tin quản trị và chất lượng báo cáo thường niên tại Việt Nam. Báo cáo tốt vẫn có thể bị phần mềm đọc sai. Đo riêng sai số nhập liệu, đối chiếu tổng số và các thành phần trong cùng phạm vi hợp nhất."),
  },
  119: {
    paper: ["Factors affecting the quality of financial statements from an audit point of view: A machine learning approach","Cogent Business & Management · 2023","10.1080/23311975.2023.2184225"], journal: business, license: "by",
    analysis: bi("The study compares pre- and post-audit accounts across nine Vietnamese industries in 2014–20. That design motivates pairing two versions, but a comparative in a later annual report is a different event. Record the reason for each change before labelling a restatement.",
      "Bài báo đối chiếu báo cáo trước và sau kiểm toán tại chín ngành ở Việt Nam giai đoạn 2014–2020. Có thể học cách ghép hai phiên bản, nhưng thay đổi số so sánh năm sau là sự kiện khác. Phải đọc lý do trước khi kết luận doanh nghiệp đã điều chỉnh hồi tố."),
  },
  120: {
    paper: ["Religiosity, accounting expertise, and audit report lag: Empirical evidence from the individual level","Cogent Business & Management · 2020","10.1080/23311975.2020.1823587"], journal: business, license: "by",
    analysis: bi("The study relates individual characteristics and accounting expertise to audit report lag. Signing and exchange publication are separate events. With SEC records the observable interval ends on filing day, so a long interval cannot be attributed to the auditor alone.",
      "Bài báo liên hệ đặc điểm cá nhân và chuyên môn kế toán với thời gian hoàn tất báo cáo kiểm toán. Ngày ký khác ngày công bố trên sàn. Dữ liệu SEC chỉ cho biết ngày nộp nên không thể quy toàn bộ khoảng thời gian chờ cho kiểm toán viên."),
  },
  121: {
    paper: ["How Do Firms Manage Their Foreign Exchange Exposure?","Journal of Risk and Financial Management · 2023","10.3390/jrfm16080359"], journal: jrfm, license: "by",
    analysis: bi("The authors construct currency-specific hedge ratios using public exposures before and after hedging. A table of original currency balances recovers only one input. Distinguish an amount denominated in USD from a VND translation, a rate and a derivative notional.",
      "Nhóm tác giả tính tỷ lệ phòng ngừa theo từng đồng tiền từ trạng thái trước và sau phòng ngừa. Bảng nguyên tệ chỉ cung cấp một phần dữ liệu. Cần phân biệt số dư USD với giá trị quy đổi ra đồng, tỷ giá và giá trị danh nghĩa của hợp đồng phái sinh."),
  },
  122: {
    paper: ["Moral Hazard and Management of Debt Collateral in SME Financing: A Focus on Lease Contracts","Journal of Risk and Financial Management · 2026","10.3390/jrfm19050301"], journal: jrfm, license: "by",
    analysis: bi("The Italian credit study links enforcement of collateral to screening and credit rationing. Its leasing evidence explains why contract terms matter but does not establish priority for a Vietnamese bond. Extract security wording for a specific issue, not an investment policy.",
      "Nghiên cứu tại Ý giải thích vì sao khả năng xử lý tài sản ảnh hưởng đến sàng lọc khoản vay và hạn chế tín dụng. Bằng chứng từ hợp đồng thuê không xác lập thứ tự ưu tiên của trái phiếu Việt Nam. Phải tìm điều khoản của từng đợt phát hành, không dùng chính sách đầu tư chung."),
  },
  123: {
    paper: ["How Do Segment Disclosure and Cost of Capital Impact the Investment Efficiency of Listed Firms in Nigeria?","Journal of Risk and Financial Management · 2025","10.3390/jrfm18050258"], journal: jrfm, license: "by",
    analysis: bi("The Nigerian study connects segment disclosure and the cost of capital to investment efficiency. Interpreting a change in revenue mix first requires comparable segment boundaries. Compare a stable reporting axis with a reclassification before explaining economic growth.",
      "Nghiên cứu ở Nigeria xem xét công bố thông tin bộ phận, chi phí vốn và hiệu quả đầu tư. Muốn giải thích thay đổi cơ cấu doanh thu, phải biết phạm vi từng bộ phận có giữ nguyên không. Phân biệt đổi cách phân loại với tăng trưởng thực của hoạt động."),
  },
  124: {
    paper: ["The Different Dividend Signaling Effect under Tax Deduction around Ex-Right Day: Evidence from Taiwan Stock Exchange","Journal of Risk and Financial Management · 2022","10.3390/jrfm15110509"], journal: jrfm, license: "by",
    analysis: bi("The Taiwan event study examines prices around ex-rights dates across changes in dividend taxation. Using a payment date instead shifts the event window. A Vietnamese replication must distinguish cash, shares and other rights and preserve notice revisions.",
      "Nghiên cứu sự kiện tại Đài Loan xem xét giá quanh ngày giao dịch không hưởng quyền qua các đợt đổi chính sách thuế cổ tức. Dùng nhầm ngày thanh toán sẽ làm lệch cửa sổ sự kiện. Tại Việt Nam, cần tách cổ tức tiền mặt, cổ phiếu và quyền khác, đồng thời lưu các thông báo sửa đổi."),
  },
  125: {
    paper: ["Systematic Characterizations of Text Similarity in Full Text Biomedical Publications","PLoS ONE · 2010","10.1371/journal.pone.0012704"], journal: plos, license: "by",
    analysis: bi("The study compares similarity in over 72,000 biomedical articles at document, section and paragraph level. The transferable insight is to choose the comparison unit carefully. Two annual reports may share an entire accounting policy without being duplicate filings.",
      "Nghiên cứu so sánh hơn 72.000 bài báo y sinh ở cấp toàn văn, mục và đoạn. Bài học có thể áp dụng là chọn đúng đơn vị đối chiếu. Hai báo cáo có thể lặp nguyên phần chính sách kế toán nhưng vẫn là hai hồ sơ công bố khác nhau."),
  },
  126: {
    paper: ["Exploring the association of green banking disclosure and corporate sustainable growth: the moderating role of firm size and firm age","Cogent Business & Management · 2024","10.1080/23311975.2024.2312967"], journal: business, license: "by",
    analysis: bi("The authors examine green banking disclosure and sustainable growth in a panel of 45 Indonesian banks. A disclosure index need not identify a dated lending target. Separate past balances, programme ceilings and forward commitments before comparing Vietnamese banks.",
      "Nghiên cứu dùng dữ liệu bảng của 45 ngân hàng Indonesia để xem xét công bố thông tin ngân hàng xanh và tăng trưởng bền vững. Chỉ số công bố chưa cho biết cam kết cho vay có thời hạn. Phải tách dư nợ đã có, hạn mức chương trình và mục tiêu tương lai khi so sánh các ngân hàng."),
  },
  29: {
    paper: ["Systemic risk from investment similarities","PLOS ONE · 2019","10.1371/journal.pone.0217141"], journal: plos, license: "by",
    analysis: bi("Delpini and colleagues link US funds through common investments around the financial crisis. The portfolio network exposes shared risk that a fund count misses. Similar weights alone do not show simultaneous selling or transmission of losses.",
      "Nhóm Delpini nối các quỹ Mỹ qua những tài sản cùng nắm giữ trong giai đoạn khủng hoảng. Đếm số quỹ không cho biết mức độ trùng danh mục. Tuy nhiên, cùng nắm giữ chưa đủ để kết luận các quỹ bán cùng lúc hay gây lỗ cho nhau."),
  },
  127: {
    paper: ["Rational Inattention in Government Bond Auctions: Evidence from Yield Spreads in Armenian Treasury Auctions","Journal of Risk and Financial Management · 2026","10.3390/jrfm19070532"], journal: jrfm, license: "by",
    analysis: bi("The Armenian Treasury study relates primary versus secondary yield spreads to the cost of acquiring information. Conditioning on financing needs is instructive, but the spread alone cannot separate limited attention from a liquidity premium in Vietnam.",
      "Nghiên cứu tại Armenia giải thích chênh lệch lợi suất sơ cấp và thứ cấp qua chi phí thu thập thông tin. Cần kiểm soát nhu cầu huy động vốn. Riêng chênh lệch này chưa tách được sự thiếu chú ý khỏi phần bù thanh khoản ở Việt Nam."),
  },
  128: {
    paper: ["The Use of Principal Component Analysis (PCA) in Building Yield Curve Scenarios and Identifying Relative-Value Trading Opportunities on the Romanian Government Bond Market","Journal of Risk and Financial Management · 2022","10.3390/jrfm15060247"], journal: jrfm, license: "by",
    analysis: bi("Romanian sovereign yield changes are decomposed into principal components, then stressed against pandemic observations. A plausible curve shape need not capture an extreme amplitude. Removing the parallel shift first changes the interpretation of component one.",
      "Bài báo tách biến động lợi suất trái phiếu Chính phủ Romania thành các thành phần chính rồi đối chiếu với cú sốc dịch bệnh. Mô hình có thể mô tả đúng hình dạng nhưng đánh giá thấp biên độ. Sau khi loại dịch chuyển song song, trục thứ nhất mang ý nghĩa khác."),
  },
  129: {
    paper: ["Debt maturity of different types of debt","Cogent Economics & Finance · 2024","10.1080/23322039.2024.2318158"], journal: finance, license: "by",
    analysis: bi("The study separates maturity choices by debt instrument rather than pooling all financing. This protects differences in contractual horizons. Term alone hides reset dates and call rights; the Vietnamese exercise groups contracts rather than estimating a firm’s financing choice.",
      "Tác giả phân biệt kỳ hạn theo từng loại nợ thay vì gộp mọi nguồn vốn. Cách làm này giữ được khác biệt về thời hạn nhưng chưa cho biết ngày điều chỉnh lãi hay quyền mua lại. Bài thực hành phân nhóm hợp đồng, không suy ra quyết định vay của doanh nghiệp."),
  },
  130: {
    paper: ["Holding Companies and Debt Financing: A Comparative Analysis Using Option-Adjusted Spreads","Journal of Risk and Financial Management · 2022","10.3390/jrfm15120569"], journal: jrfm, license: "by",
    analysis: bi("The authors compare option-adjusted spreads across holding and operating companies. Accounting for embedded options makes prices more comparable, but prices do not identify exercise dates. Here the outcome is a documented redemption, not a spread or an inferred issuer call.",
      "Nghiên cứu so sánh chênh lệch lợi suất đã điều chỉnh quyền chọn giữa công ty mẹ và công ty trực tiếp kinh doanh. Điều chỉnh này giúp so giá nhưng không xác định ngày thực hiện quyền. Bài thực hành chỉ ghi nhận mua lại toàn bộ có chứng từ."),
  },
  131: {
    paper: ["Does Corporate Social Responsibility Affect the Timeliness of Audited Financial Information? Evidence from “100 Best Corporate Citizens”","Journal of Risk and Financial Management · 2023","10.3390/jrfm16020060"], journal: jrfm, license: "by",
    analysis: bi("The paper measures audit reporting lag in a selected group of US corporate citizens and relates it to CSR complexity. It gives a measurable start and end for a delay. The audit mechanism and legal deadlines cannot be transferred to Vietnamese bond notices.",
      "Bài báo đo thời gian hoàn tất báo cáo kiểm toán ở nhóm doanh nghiệp Mỹ được chọn và xem xét độ phức tạp của hoạt động trách nhiệm xã hội. Có thể học cách xác định hai mốc thời gian, nhưng không thể áp thời hạn kiểm toán cho việc công bố trái phiếu."),
  },
  132: {
    paper: ["Effects of IPO Offer Price Ranges on Initial Subscription, Initial Turnover and Ownership Structure—Evidence from Indian IPO Market","Journal of Risk and Financial Management · 2020","10.3390/jrfm13110279"], journal: jrfm, license: "by",
    analysis: bi("The Indian IPO study links offer ranges with subscriptions, initial turnover and ownership. It separates demand at issue from later trading. Missing offer prices in this extract rule out measuring IPO discounts, even for securities that are genuinely new.",
      "Nghiên cứu IPO Ấn Độ xét quan hệ giữa khoảng giá chào bán, lượng đăng ký mua, giao dịch ban đầu và cơ cấu sở hữu. Phải phân biệt cầu lúc phát hành với giao dịch sau đó. Không có giá chào bán thì không thể đo mức định giá thấp khi IPO."),
  },
  133: {
    paper: ["Effectiveness of price limits: Evidence from China’s ChiNext market","PLOS ONE · 2023","10.1371/journal.pone.0287548"], journal: plos, license: "by",
    analysis: bi("ChiNext widened its band from 10% to 20% in 2020. Comparing large moves around the reform allows tests of delayed discovery and trading interference. A predictive test on two Vietnamese exchanges lacks that policy counterfactual.",
      "ChiNext mở rộng biên độ từ 10% lên 20% năm 2020. So sánh biến động lớn quanh lần thay đổi này giúp kiểm tra độ trễ phản ánh thông tin vào giá. Dự báo trên hai sàn Việt Nam không có đối chứng tương tự để đo tác động chính sách."),
  },
  134: {
    paper: ["Bayesian analysis of time-varying interactions between stock returns and foreign equity flows","Financial Innovation · 2021","10.1186/s40854-021-00267-9"], journal: innovation, license: "by",
    analysis: bi("A time-varying Bayesian system for Korea models feedback between returns and foreign equity flows. Responses change with market conditions. The local spline estimates conditional associations at a one-session horizon, not structurally identified flow shocks.",
      "Mô hình Bayes với hệ số thay đổi theo thời gian cho phép dòng vốn ngoại và lợi suất tại Hàn Quốc tác động qua lại. Phản ứng tùy trạng thái thị trường. Hàm ghép đoạn ở đây đo liên hệ sau một phiên, không nhận diện cú sốc ngoại sinh."),
  },
  135: {
    paper: ["Volatility Integration in Spot, Futures and Options Markets: A Regulatory Perspective","Journal of Risk and Financial Management · 2019","10.3390/jrfm12020098"], journal: jrfm, license: "by",
    analysis: bi("The paper studies how volatility is integrated across cash, futures and options markets using moment restrictions. Different contracts need not convey identical information. The two Vietnamese maturities isolate a calendar spread, not a spot hedge or a settlement return.",
      "Bài báo dùng điều kiện mômen để xem biến động liên kết ra sao giữa thị trường cơ sở, hợp đồng tương lai và quyền chọn. Các hợp đồng không nhất thiết phản ánh thông tin giống nhau. Hai kỳ hạn VN30 chỉ cho chênh lệch giá đóng cửa, không cho lợi suất tất toán."),
  },
  136: {
    paper: ["Volatility and Depth in Commodity and FX Futures Markets","Journal of Risk and Financial Management · 2021","10.3390/jrfm14110545"], journal: jrfm, license: "by",
    analysis: bi("The study links price volatility to quoted depth in commodity and currency futures. Orders available now differ from positions still open after clearing. It motivates a liquidity control, but an open-interest break is not proof that order-book depth fell.",
      "Bài báo xem xét biến động giá và độ sâu sổ lệnh hợp đồng tương lai hàng hóa và ngoại tệ. Lệnh chờ giao dịch khác với hợp đồng còn mở sau bù trừ. Điểm gãy của số hợp đồng mở chưa chứng minh thanh khoản sổ lệnh giảm."),
  },
  137: {
    paper: ["Positive Liquidity Spillovers from Sovereign Bond-Backed Securities","Journal of Risk and Financial Management · 2019","10.3390/jrfm12020058"], journal: jrfm, license: "by",
    analysis: bi("The European study evaluates hedging individual sovereign positions with tranches of bond-backed securities. Its liquidity channel motivates comparing similar exposures. A matched turnover comparison does not measure hedge effectiveness or establish spillovers.",
      "Bài báo châu Âu xem xét khả năng phòng ngừa rủi ro trái phiếu chính phủ bằng các lớp chứng khoán có tài sản bảo đảm. Gợi ý phù hợp là so các vị thế tương đồng. Đối chiếu doanh số chưa đo được hiệu quả phòng ngừa hay hiệu ứng lan truyền."),
  },
  138: {
    paper: ["Corporate Green Bond Issuances: An International Evidence","Journal of Risk and Financial Management · 2020","10.3390/jrfm13020025"], journal: jrfm, license: "by",
    analysis: bi("The international study relates green issuance to firm performance and investor reactions. An issue label is observable, but it does not establish how proceeds were spent. Reconciling allocations creates a separate, auditable measure of disclosure quality.",
      "Bài báo quốc tế phân tích kết quả doanh nghiệp và phản ứng của nhà đầu tư khi phát hành trái phiếu xanh. Nhãn xanh không chứng minh vốn được dùng vào việc gì. Đối chiếu số vốn phân bổ tạo ra một thước đo riêng có thể kiểm tra lại."),
  },
  139: {
    paper: ["The Unusual Trading Volume and Earnings Surprises in China’s Market","Journal of Risk and Financial Management · 2020","10.3390/jrfm13100244"], journal: jrfm, license: "by",
    analysis: bi("The paper tests how unusual volume relates to earnings surprises in China under short-sale constraints. Normalising by trading history is portable; dividend and meeting notices carry different information and must not be labelled earnings surprises.",
      "Bài báo kiểm tra quan hệ giữa khối lượng bất thường và bất ngờ lợi nhuận ở Trung Quốc khi bán khống bị hạn chế. Có thể kế thừa cách chuẩn hóa theo lịch sử giao dịch, nhưng thông báo cổ tức hay đại hội không phải là tin bất ngờ về lợi nhuận."),
  },
  140: {
    paper: ["Does Chinese-style margin trading promote the high-quality development of listed companies?","PLOS ONE · 2023","10.1371/journal.pone.0284947"], journal: plos, license: "by",
    analysis: bi("The Chinese study uses changes in margin eligibility and a difference-in-differences design to examine listed firms. Eligibility concerns the borrower’s security. Here the unit is a broker balance sheet, so a filtered lending ratio does not identify a reform effect.",
      "Bài báo dùng phương pháp khác biệt kép khi danh sách cổ phiếu được giao dịch ký quỹ ở Trung Quốc thay đổi. Đơn vị ở đây lại là công ty chứng khoán cho vay. Xu hướng tỷ trọng cho vay trên bảng cân đối không đo tác động của cải cách."),
  },
  32: {
    paper: ["Intelligent design: stablecoins (in)stability and collateral during market turbulence","Financial Innovation · 2023","10.1186/s40854-023-00492-4"], journal: innovation, license: "by",
    analysis: ["The paper studies collateral design around TerraUSD’s collapse and models cross-coin volatility. It motivates measuring persistence separately from depth. The March 2023 sample below covers different issuers and a different shock.",
      "Bài báo nghiên cứu cơ chế bảo đảm quanh sự sụp đổ của TerraUSD và mô hình hóa biến động giữa các đồng tiền. Cần phân biệt mức lệch với thời gian lệch. Mẫu tháng 3/2023 bên dưới thuộc một cú sốc và nhóm phát hành khác."],
  },
  33: {
    paper: ["Heterogeneity in the volatility spillover of cryptocurrencies and exchanges","Financial Innovation · 2024","10.1186/s40854-023-00585-0"], journal: innovation, license: "by",
    analysis: ["Using four exchanges and six cryptocurrencies, the authors trace spillovers in time and frequency. The same token can have different roles by venue. Short-lived price disagreement therefore merits investigation, not an automatic arbitrage label.",
      "Tác giả theo dõi lan truyền biến động trên bốn sàn và sáu đồng tiền theo thời gian và tần số. Cùng một tài sản có thể đóng vai trò khác nhau tùy sàn. Chênh giá ngắn chưa đủ để khẳng định có cơ hội kinh doanh chênh lệch."],
  },
  34: {
    paper: ["Relations among Bitcoin Futures, Bitcoin Spot, Investor Attention, and Sentiment","Journal of Risk and Financial Management · 2023","10.3390/jrfm16110474"], journal: jrfm, license: "by",
    analysis: ["Cointegration, error correction and asymmetric lag tests examine price discovery across futures and spot markets. Attention can be informative, but those tests do not identify a warning threshold for perpetual contracts.",
      "Nghiên cứu dùng đồng liên kết, hiệu chỉnh sai số và độ trễ bất đối xứng để xem thị trường cơ sở và tương lai phản ánh thông tin ra sao. Sự chú ý có thể hữu ích nhưng không xác định ngưỡng cảnh báo hợp đồng vĩnh cửu."],
  },
  35: {
    paper: ["Network Activity and Ethereum Gas Prices","Journal of Risk and Financial Management · 2023","10.3390/jrfm16100431"], journal: jrfm, license: "by",
    analysis: ["The Ethereum study relates activity and gas prices with bootstrapped quantile regression. Conditional tails are useful for fee planning. Bitcoin has different block and fee economics, so neither gas units nor coefficients transfer.",
      "Bài báo Ethereum dùng hồi quy phân vị với lấy mẫu lại để liên hệ hoạt động mạng và giá gas. Phân vị cao hữu ích khi dự trù phí. Bitcoin có cơ chế khối và phí khác, không thể chuyển nguyên đơn vị gas hay hệ số ước lượng."],
  },
  36: {
    paper: ["Digital Asset Analytics for DeFi Protocol Valuation: An Explainable Optuna-Tuned Super Learner Ensemble Framework","Journal of Risk and Financial Management · 2026","10.3390/jrfm19010063"], journal: jrfm, license: "by",
    analysis: ["The valuation paper stacks several nonlinear predictors for DeFi protocols. This addresses interactions but makes the source of a fall harder to isolate. The exercise asks whether a simple ETH adjustment removes the apparent shock.",
      "Bài báo kết hợp nhiều mô hình phi tuyến để định giá giao thức DeFi. Cách đó mô tả tương tác nhưng khó truy nguồn một lần giảm. Bài thực hành kiểm tra mức giảm còn lại sau khi điều chỉnh theo ETH."],
  },
  141: {
    paper: ["Portfolio diversification benefits of alternative currency investment in Bitcoin and foreign exchange markets","Financial Innovation · 2021","10.1186/s40854-021-00233-5"], journal: innovation, license: "by",
    analysis: ["The article investigates diversification between Bitcoin and FX through spillovers, asymmetry and frequency connectedness. It highlights horizon dependence. A Vietnamese reporting currency adds a translation component that is distinct from diversification.",
      "Nghiên cứu xét đa dạng hóa giữa Bitcoin và ngoại tệ qua lan truyền, bất đối xứng và liên kết theo tần số. Kết quả phụ thuộc thời hạn. Quy đổi sang đồng Việt Nam tạo thêm tác động tỷ giá khác với lợi ích đa dạng hóa."],
  },
  142: {
    paper: ["Does the Design of Stablecoins Impact Their Volatility?","Journal of Risk and Financial Management · 2021","10.3390/jrfm14020042"], journal: jrfm, license: "by",
    analysis: ["The authors compare volatility across stablecoin designs rather than assuming a common risk profile. A relative premium can arise even with small individual deviations. This comparison holds the quote currency fixed and varies the venue.",
      "Tác giả so biến động giữa cơ chế stablecoin thay vì giả định rủi ro giống nhau. Chênh giá tương đối vẫn có thể xuất hiện khi từng đồng chỉ lệch ít. Bài thực hành cố định đồng tiền yết giá và thay đổi sàn."],
  },
  143: {
    paper: ["Regime-Dependent Predictability of Cryptocurrency Distress: Cross-Sectional Evidence from Two Exchanges","Journal of Risk and Financial Management · 2026","10.3390/jrfm19080599"], journal: jrfm, license: "by",
    analysis: ["A survivorship-inclusive study follows 609 Kraken coins and models persistent price distress across market regimes. It distinguishes predictive conditions from realised drawdowns. End of archive coverage is a different outcome and needs independent confirmation.",
      "Nghiên cứu theo dõi 609 đồng trên Kraken, giữ cả mã rời mẫu để dự báo giảm giá kéo dài qua các trạng thái thị trường. Cần phân biệt điều kiện dự báo với mức giảm thực tế. Kết thúc chuỗi dữ liệu là biến khác, cần xác minh riêng."],
  },
  144: {
    paper: ["On the factors of Bitcoin’s value at risk","Financial Innovation · 2021","10.1186/s40854-021-00297-3"], journal: innovation, license: "by",
    analysis: ["The study extends autoregressive conditional VaR with candidate drivers at two tail levels. Estimates weaken when the evaluation period changes. A Vietnamese study must distinguish variable calendar gaps from a single trading day.",
      "Nghiên cứu mở rộng VaR tự hồi quy có điều kiện với nhiều biến giải thích ở hai mức đuôi. Một số tác động yếu đi khi đổi giai đoạn. Khi định giá bằng VND phải phân biệt khoảng cách nhiều ngày với một phiên."],
  },
  145: {
    paper: ["On the role of stablecoins in cryptoasset pricing dynamics","Financial Innovation · 2022","10.1186/s40854-022-00343-8"], journal: innovation, license: "by",
    analysis: ["Cointegration and nonlinear tests examine whether stablecoins respond to demand or boost crypto rallies. The direction can differ by regime. Pair-level turnover here measures trading activity and does not identify the creation of new stablecoins.",
      "Kiểm định đồng liên kết và phi tuyến xem stablecoin phản ứng với cầu hay thúc đẩy đợt tăng giá. Chiều liên hệ có thể đổi theo trạng thái. Doanh số từng cặp ở đây đo giao dịch, không xác định lượng phát hành mới."],
  },
  146: {
    paper: ["Mega-whale driven decentralized lending protocols","Financial Innovation · 2026","10.1186/s40854-026-00956-3"], journal: innovation, license: "by",
    analysis: ["The lending study identifies very large users from transaction histories across protocols and examines liquidity concentration. Aggregated inventory can reveal recovery shapes, but it does not identify wallet ownership or the behaviour of individual depositors.",
      "Bài báo nhận diện người dùng lớn từ giao dịch trên nhiều giao thức cho vay và xem mức tập trung thanh khoản. Số dư tổng hợp cho thấy quỹ đạo phục hồi nhưng không nhận diện chủ ví hay hành vi từng người gửi."],
  },
  147: {
    paper: ["Segmenting Bitcoin Transactions for Price Movement Prediction","Journal of Risk and Financial Management · 2024","10.3390/jrfm17030128"], journal: jrfm, license: "by",
    analysis: ["The paper segments public Bitcoin transactions to predict price direction with machine learning. Disaggregation preserves information lost in total counts. Our alternative asks whether common network activity tracks volatility, not whether a token will rise.",
      "Bài báo phân đoạn giao dịch Bitcoin công khai để dự báo chiều giá bằng học máy. Phân đoạn giữ thông tin mà tổng số giao dịch bỏ qua. Bài này hỏi hoạt động chung có đi cùng độ biến động hay không, không dự báo chiều tăng."],
  },
  148: {
    paper: ["On the robust drivers of cryptocurrency liquidity: the case of Bitcoin","Financial Innovation · 2024","10.1186/s40854-023-00598-9"], journal: innovation, license: "by",
    analysis: ["The paper builds liquidity measures from hourly Bitcoin highs, lows and opening and closing prices. Robust determinant selection needs comparable observations. Here the first question is whether a bar with positive volume is present at all.",
      "Bài báo xây dựng thước đo thanh khoản từ giá cao, thấp, mở và đóng cửa theo giờ của Bitcoin. Muốn chọn yếu tố giải thích đáng tin cậy cần dữ liệu so sánh được. Bước đầu là kiểm tra có nến với khối lượng dương hay không."],
  },
  51: {
    paper: ["Towards a Consolidation of the Prominent Firm-Related Capital Structure Determinants","Journal of Risk and Financial Management · 2026","10.3390/jrfm19030206"], journal: jrfm, license: "by",
    analysis: ["The review finds that the definition of leverage changes comparisons across studies. Separate short debt, long debt and book equity before asking if mixtures explain more than sector medians. Cash is a buffer, not a fourth financing source.",
      "Bài tổng quan cho thấy cách đo đòn bẩy có thể làm thay đổi kết quả so sánh. Cần tách nợ ngắn hạn, nợ dài hạn và vốn chủ sở hữu trước khi đối chiếu với trung vị ngành. Tiền mặt là khoản dự trữ, không phải nguồn vốn thứ tư."],
  },
  52: {
    paper: ["Impact of the global financial crisis and the COVID-19 pandemic on working capital management: evidence from the Baltic public companies","Cogent Economics &amp; Finance · 2026","10.1080/23322039.2026.2613765"], journal: finance, license: "by",
    analysis: ["The Baltic comparison treats the financial crisis and COVID as different disruptions to working capital. A quarterly sequence can distinguish a late collection cycle from a permanently slow one; a crisis label alone cannot.",
      "Nghiên cứu về doanh nghiệp vùng Baltic tách khủng hoảng tài chính khỏi dịch COVID khi phân tích vốn lưu động. Dãy số theo quý giúp phân biệt thu tiền chậm một quý với việc thường xuyên bị khách hàng chiếm dụng vốn."],
  },
  53: {
    paper: ["Determinants of corporate cash holdings in tranquil and turbulent period: evidence from an emerging economy","Financial Innovation · 2019","10.1186/s40854-018-0116-y"], journal: innovation, license: "by",
    analysis: ["The emerging-market study compares motives for cash holding across turbulent and stable periods. Its conditional comparisons motivate sector-specific neighborhoods. A low-density observation is not evidence of misuse of cash.",
      "Bài báo so sánh động cơ giữ tiền khi thị trường ổn định và khi có biến động. Vì nhu cầu dự trữ thay đổi theo bối cảnh, cần so với doanh nghiệp cùng ngành. Một quan sát khác biệt chưa phải bằng chứng sử dụng tiền sai mục đích."],
  },
  54: {
    paper: ["Financial Leverage and Debt Maturity Targeting: International Evidence","Journal of Risk and Financial Management · 2021","10.3390/jrfm14090437"], journal: jrfm, license: "by",
    analysis: ["The international panel distinguishes debt targets from observed maturities and links crises to shorter horizons. A maturity histogram adds where the debt comes due, but cannot reveal a manager’s preferred target.",
      "Nghiên cứu quốc tế phân biệt kỳ hạn nợ thực tế với kỳ hạn mục tiêu, đồng thời xem xét xu hướng vay ngắn hơn khi khủng hoảng. Lịch đáo hạn cho biết lúc nào cần trả nợ nhưng không cho biết doanh nghiệp muốn vay bao lâu."],
  },
  55: {
    paper: ["A Study of the Abnormal Dividend Decisions of New Zealand Firms during COVID-19","Journal of Risk and Financial Management · 2023","10.3390/jrfm16100418"], journal: jrfm, license: "by",
    analysis: ["The New Zealand event study separates a cancellation after announcement from omission. Both differ from a smaller positive payment. A cash-flow series can screen cuts, but cannot date a board reversal without notices.",
      "Nghiên cứu tại New Zealand phân biệt hủy cổ tức đã công bố với việc không công bố cổ tức. Cả hai đều khác với giảm mức chi trả. Chỉ nhìn dòng tiền không thể xác định ngày hội đồng quản trị thay đổi quyết định."],
  },
  56: {
    paper: ["Beyond the Payout Ratio: A Multidimensional Analysis of Dividend Payment Decisions, Payout Intensity, and Dividend Yield in an Emerging Market—Evidence from Morocco","Journal of Risk and Financial Management · 2026","10.3390/jrfm19090647"], journal: jrfm, license: "by",
    analysis: ["The Moroccan study separates payment, payout intensity and yield. It shows why a single ratio masks policy changes. A transition matrix tracks movements in cash distributions, not investor returns or management intent.",
      "Bài báo về Morocco tách quyết định trả cổ tức, mức chi và tỷ suất cổ tức. Một tỷ số không thể hiện hết thay đổi chính sách. Ma trận chuyển nhóm đo thay đổi dòng tiền chi ra, không đo lợi suất của cổ đông."],
  },
  57: {
    paper: ["Monetary Policy, Cash Flow and Corporate Investment: Empirical Evidence from Vietnam","Journal of Risk and Financial Management · 2019","10.3390/jrfm12010046"], journal: jrfm, license: "by",
    analysis: ["The authors use system GMM for 250 Vietnamese nonfinancial firms to examine cash flow, policy and investment. A forecast of large cuts tests a different question: do current ratios improve warnings beyond a linear decision rule?",
      "Nhóm tác giả dùng GMM hệ thống cho 250 doanh nghiệp phi tài chính Việt Nam để phân tích dòng tiền, chính sách và đầu tư. Dự báo giảm mạnh chi đầu tư là bài toán khác: mô hình có cảnh báo tốt hơn hồi quy tuyến tính theo logit không?"],
  },
  58: {
    paper: ["Bankruptcy Prediction Using Machine Learning Techniques","Journal of Risk and Financial Management · 2022","10.3390/jrfm15010035"], journal: jrfm, license: "by",
    analysis: ["The Belgian SME study compares classifiers using accessible accounting ratios. Its practical advantage is low data cost; bankruptcy definitions do not transfer automatically. The Polish pilot tests ranking, not US filing dates.",
      "Nghiên cứu doanh nghiệp nhỏ và vừa ở Bỉ so sánh các bộ phân loại dùng chỉ số kế toán dễ thu thập. Chi phí dữ liệu thấp nhưng tiêu chí phá sản khác nhau giữa các nước. Mẫu Ba Lan chỉ kiểm tra thứ tự rủi ro, không xác định ngày nộp hồ sơ ở Mỹ."],
  },
  59: {
    paper: ["Financial constraints and the speed of adjustment of trade credit extension: the case in an emerging country","Cogent Economics &amp; Finance · 2025","10.1080/23322039.2025.2524573"], journal: finance, license: "by",
    analysis: ["The paper examines how rapidly constrained firms adjust credit extended to buyers. Supplier finance is the other side of the transaction. Compare payables with inventory and sales growth before treating a long payment period as distress.",
      "Bài báo xét tốc độ điều chỉnh tín dụng mà doanh nghiệp cấp cho khách hàng khi bị hạn chế vốn. Đề tài nhìn từ phía bên mua. Cần đối chiếu phải trả với tồn kho và tăng trưởng doanh thu trước khi coi trả chậm là dấu hiệu khó khăn."],
  },
  60: {
    paper: ["The Diffusion of Artificial Intelligence in Corporate Disclosure: A Decade of S&P 500 10-K Filings, 2015–2025","Journal of Risk and Financial Management · 2026","10.3390/jrfm19070473"], journal: jrfm, license: "by",
    analysis: ["The 10-K study tracks AI language in risk factors and shows how changes over time affect predictability. Its lesson here is to define the document section first. Mentioning a disclosure threshold is not reporting a customer share.",
      "Bài báo theo dõi cách nhắc đến AI trong phần rủi ro của báo cáo 10-K và xem sức dự báo thay đổi theo thời gian. Với khách hàng lớn, trước hết cần xác định đúng mục thuyết minh. Ngưỡng phải công bố không phải tỷ trọng doanh thu thực tế."],
  },
  61: {
    paper: ["How Much Does the Choice of Statutory Rate Change Tax Avoidance Estimates? Evidence from Korea’s Progressive Corporate Tax","Journal of Risk and Financial Management · 2026","10.3390/jrfm19110939"], journal: jrfm, license: "by",
    analysis: ["The Korean tax study varies the statutory benchmark in book–tax gap calculations. A cash ratio avoids assigning the top rate to every company but mixes settlement timing with liability. Neither result establishes tax avoidance.",
      "Bài báo Hàn Quốc thay đổi thuế suất dùng để tính chênh lệch giữa kế toán và thuế. Tỷ lệ thuế thực nộp tránh áp mức thuế cao nhất cho mọi đơn vị nhưng còn phụ thuộc thời điểm nộp. Không thể từ đó kết luận doanh nghiệp tránh thuế."],
  },
  62: {
    paper: ["Earnings Repatriation Tax Cost Risks and Bank Loan Contracting","Journal of Risk and Financial Management · 2026","10.3390/jrfm19030172"], journal: jrfm, license: "by",
    analysis: ["The contracting study asks whether banks price potential repatriation taxes into loan terms. Those terms have economic meaning only together with their measurement dates. Extracting a threshold does not establish a breach or a waiver.",
      "Nghiên cứu xem ngân hàng có tính rủi ro thuế khi chuyển lợi nhuận về nước vào điều khoản vay không. Ngưỡng giới hạn chỉ có ý nghĩa khi biết kỳ đo lường. Trích được con số chưa chứng minh có vi phạm hay được miễn áp dụng."],
  },
  63: {
    paper: ["The Determinants of Financial Flexibility: Evidence from JSE-Listed Non-Financial Firms","Journal of Risk and Financial Management · 2026","10.3390/jrfm19040278"], journal: jrfm, license: "by",
    analysis: ["The Johannesburg study relates financial flexibility to firm attributes and payout policy. A disclosed undrawn amount narrows that broad concept to a verifiable buffer. Changes in the line itself can mimic improved liquidity.",
      "Bài báo về các công ty niêm yết tại Johannesburg liên hệ khả năng linh hoạt tài chính với đặc điểm doanh nghiệp và chính sách cổ tức. Hạn mức còn rút được là một chỉ tiêu kiểm tra được, nhưng tăng hạn mức cũng làm số dư này tăng."],
  },
  64: {
    paper: ["Specification, Heterogeneity and Functional Form in the Determinants of Small-Firm Profitability","Journal of Risk and Financial Management · 2026","10.3390/jrfm19110840"], journal: jrfm, license: "by",
    analysis: ["The profitability paper examines how firm differences and functional form affect estimated relationships. Here a changing level within a firm is the object of interest. Segment boundaries do not identify the shock that caused them.",
      "Bài báo phân tích sự khác biệt giữa doanh nghiệp và ảnh hưởng của dạng hàm đến kết quả ước lượng lợi nhuận. Đề tài xét thay đổi ngay trong từng doanh nghiệp. Điểm gãy không tự cho biết nguyên nhân khiến biên lợi nhuận thay đổi."],
  },
  65: {
    paper: ["Accounting and Macroeconomic Variables Explaining Investment: An Empirical Study with Panel Data in the Portuguese Textile Sector","Journal of Risk and Financial Management · 2024","10.3390/jrfm17080345"], journal: jrfm, license: "by",
    analysis: ["The Portuguese textile panel compares investment theories with accounting and macro variables. A flexible benchmark retains the investment question while asking which firms fall outside normal forecast errors, not whether capital is wasted.",
      "Nghiên cứu ngành dệt Bồ Đào Nha đối chiếu lý thuyết đầu tư với dữ liệu kế toán và vĩ mô. Mô hình linh hoạt giúp tìm mức chi vượt ngoài sai số dự báo thông thường. Vượt khoảng dự báo không có nghĩa là doanh nghiệp lãng phí vốn."],
  },
  66: {
    paper: ["The Impact of Corporate Diversification and Financial Structure on Firm Performance: Evidence from South Asian Countries","Journal of Risk and Financial Management · 2019","10.3390/jrfm12010049"], journal: jrfm, license: "by",
    analysis: ["The South Asian manufacturing panel separates geographic and product diversification in explaining performance. Reportable segments are a third classification: a change in boundaries can shift their shares without any sale or acquisition.",
      "Nghiên cứu doanh nghiệp sản xuất Nam Á phân biệt đa dạng hóa theo địa bàn và theo sản phẩm. Bộ phận báo cáo là cách phân loại khác. Thay đổi phạm vi bộ phận có thể làm tỷ trọng doanh thu biến động dù không có mua bán doanh nghiệp."],
  },
  67: {
    paper: ["Could more innovation output bring better financial performance? The role of financial constraints","Financial Innovation · 2022","10.1186/s40854-021-00309-2"], journal: innovation, license: "by",
    analysis: ["The innovation paper places financing constraints between innovation output and financial returns. Spending is an input, not a patent or payoff. Persistence after a sales decline is therefore evidence about budgeting, not innovation quality.",
      "Bài báo phân tích vai trò của hạn chế tài chính trong quan hệ giữa kết quả đổi mới và hiệu quả kinh doanh. Chi nghiên cứu là đầu vào, không phải bằng sáng chế. Duy trì ngân sách khi doanh thu giảm không chứng minh chất lượng đổi mới."],
  },
  68: {
    paper: ["Debt choice, growth opportunities and corporate investment: evidence from China","Financial Innovation · 2020","10.1186/s40854-020-00194-1"], journal: innovation, license: "by",
    analysis: ["The Chinese panel relates debt choice and growth opportunities to investment discipline. Net borrowing translates this into a directional prediction task, but combines proceeds and repayments and cannot identify the lender or covenant.",
      "Nghiên cứu tại Trung Quốc liên hệ lựa chọn nợ và cơ hội tăng trưởng với kỷ luật đầu tư. Vay ròng giúp dự báo chiều thay đổi nguồn vốn, nhưng đã bù trừ vay mới với trả nợ nên không xác định được bên cho vay hay điều khoản hợp đồng."],
  },
  70: {
    paper: ["Insider Trading before Earnings News: The Role of Executive Pay Disparity","Journal of Risk and Financial Management · 2024","10.3390/jrfm17100453"], journal: jrfm, license: "by",
    analysis: ["The study links executive pay differences to abnormal insider returns before earnings news. Aggregating purchases by issuer and filing week removes the executive dimension. Sparse clusters identify unusual reporting patterns, not misconduct.",
      "Bài báo liên hệ chênh lệch thù lao với lợi suất bất thường trước tin lợi nhuận. Gộp giao dịch theo công ty và tuần nộp hồ sơ không còn phân biệt từng lãnh đạo. Cụm thưa cho biết cách báo cáo ít gặp, không phải bằng chứng sai phạm."],
  },
  149: {
    paper: ["Short-term debt and trade credit: Evidence on a non-linear relationship","Cogent Economics &amp; Finance · 2021","10.1080/23322039.2021.1975412"], journal: finance, license: "by",
    analysis: ["The paper questions whether short borrowing and trade credit have a constant linear relation. An interaction lets the inventory–borrowing slope depend on supplier funding. It does not isolate a change in credit supply.",
      "Bài báo đặt vấn đề quan hệ giữa nợ ngắn hạn và tín dụng thương mại có tuyến tính không. Biến tương tác cho phép mối liên hệ giữa tồn kho và vay nợ thay đổi theo nguồn vốn từ nhà cung cấp, chưa tách được cú sốc cung tín dụng."],
  },
  150: {
    paper: ["Firm Performance of Saudi Manufacturers: Does the Management of Cash Conversion Cycle Components Matter?","Journal of Risk and Financial Management · 2024","10.3390/jrfm17010016"], journal: jrfm, license: "by",
    analysis: ["The Saudi manufacturing study links individual cycle components to performance using firm panels. Monitoring the upper tail instead of the mean asks whether slow cash recovery persists, even when a typical firm appears unchanged.",
      "Nghiên cứu ngành sản xuất Saudi Arabia liên hệ từng cấu phần chu kỳ tiền với hiệu quả kinh doanh. Phân tích phân vị cao giúp xem tình trạng thu hồi tiền chậm có kéo dài dù chu kỳ của doanh nghiệp điển hình ít thay đổi hay không."],
  },
  151: {
    paper: ["Exchange Rate Volatility and Corporate Financial Stability in Eurozone vs. Non-Eurozone Firms","Journal of Risk and Financial Management · 2026","10.3390/jrfm19050352"], journal: jrfm, license: "by",
    analysis: ["The European panel estimates currency volatility with rolling windows and GARCH for 80 listed firms. Its association with leverage does not measure contractual exposure. Match each liability against assets in the same currency before interpreting Vietnam's balance-sheet risk.",
      "Nghiên cứu 80 doanh nghiệp niêm yết châu Âu đo biến động tỷ giá bằng cửa sổ trượt và GARCH. Tương quan với đòn bẩy không cho biết nghĩa vụ theo hợp đồng. Cần đối chiếu tài sản và nợ cùng đồng tiền trước khi diễn giải rủi ro của doanh nghiệp Việt Nam."],
  },
  152: {
    paper: ["Financial Distress Prediction in the Nordics: Early Warnings from Machine Learning Models","Journal of Risk and Financial Management · 2024","10.3390/jrfm17100432"], journal: jrfm, license: "by",
    analysis: ["The Nordic early-warning panel combines quarterly firm data and machine learning to anticipate distress. A coverage crossing is observable earlier but is not default. The sign restrictions encode a hypothesis about costs and earnings.",
      "Nghiên cứu Bắc Âu kết hợp số liệu quý và học máy để cảnh báo khó khăn tài chính. Hệ số trả lãi xuống dưới ngưỡng có thể xuất hiện sớm nhưng không đồng nghĩa vỡ nợ. Ràng buộc chiều tác động thể hiện giả thuyết về chi phí và lợi nhuận."],
  },
  153: {
    paper: ["Leverage and Firm Performance: New Evidence on the Moderating Role of Macroeconomic Conditions","Journal of Risk and Financial Management · 2026","10.3390/jrfm19080600"], journal: jrfm, license: "by",
    analysis: ["The Gulf panel studies whether macro conditions moderate the leverage–performance relation. Before attributing margin differences to the cycle, align borrowing costs: capitalized interest may reach profit only when property is sold.",
      "Nghiên cứu vùng Vịnh xét tác động của điều kiện vĩ mô lên quan hệ giữa đòn bẩy và hiệu quả. Trước khi quy chênh lệch biên lợi nhuận cho chu kỳ, cần thống nhất cách xử lý lãi vay vốn hóa vì khoản này có thể vào giá vốn khi bán nhà."],
  },
  154: {
    paper: ["Maturity Matching in Unlisted Firms: The Within-Firm Evidence","Journal of Risk and Financial Management · 2026","10.3390/jrfm19100814"], journal: jrfm, license: "by",
    analysis: ["The maturity-matching study uses within-firm changes to relate debt maturity to asset composition. Contracted construction spending is a forward schedule, not a realized asset. Comparing additions to promises gives a bound, not a completion rate.",
      "Bài báo xét thay đổi kỳ hạn nợ và cơ cấu tài sản trong cùng doanh nghiệp. Cam kết xây dựng là lịch chi trong tương lai, không phải tài sản đã hình thành. Chi đầu tư thực tế chỉ cho giới hạn trên của phần có thể gắn với cam kết."],
  },
  155: {
    paper: ["Towards an Optimal IPO Mechanism","Journal of Risk and Financial Management · 2020","10.3390/jrfm13060115"], journal: jrfm, license: "by",
    analysis: ["The IPO paper compares allocation and pricing mechanisms. Existing shareholders instead receive a right with a defined ratio. The cum-right quote contains that right, so its discount is neither an IPO return nor a gain from exercising.",
      "Bài về IPO so sánh cơ chế phân bổ và định giá. Cổ đông hiện hữu lại được quyền mua theo tỷ lệ xác định. Giá trước ngày giao dịch không hưởng quyền còn bao gồm quyền này, nên chiết khấu không phải lợi nhuận khi thực hiện quyền."],
  },
  156: {
    paper: ["The Determinants of Implementing and Completing Share Repurchases","Journal of Risk and Financial Management · 2023","10.3390/jrfm16100441"], journal: jrfm, license: "by",
    analysis: ["The authors distinguish starting a buyback from completing it. The distinction matters because firm size can relate differently to the two decisions. A sample of reported results cannot estimate how many announced programs never started.",
      "Tác giả tách quyết định bắt đầu mua lại khỏi việc hoàn thành kế hoạch vì quy mô công ty có thể liên hệ khác nhau với hai quyết định. Mẫu chỉ gồm báo cáo kết quả không cho biết bao nhiêu kế hoạch chưa từng được triển khai."],
  },
  157: {
    paper: ["The Information Content of the Deferred Tax Valuation Allowance: Evidence from Venture-Capital-Backed IPO Firms","Journal of Risk and Financial Management · 2025","10.3390/jrfm18070384"], journal: jrfm, license: "by",
    analysis: ["The IPO study examines valuation allowances against losses and how limits on their future use matter. A disclosed loss vintage permits an interval for utilization. It does not say whether an associated deferred tax asset was recognized.",
      "Bài báo nghiên cứu khoản điều chỉnh giá trị tài sản thuế trước IPO và giới hạn sử dụng lỗ. Năm phát sinh lỗ giúp xác định khoảng thời gian chuyển hết lỗ, nhưng không cho biết doanh nghiệp đã ghi nhận tài sản thuế hoãn lại hay chưa."],
  },
  158: {
    paper: ["How Capital Leases Affect Firm Performance: An Analysis in the Shipping Industry","Journal of Risk and Financial Management · 2025","10.3390/jrfm18070371"], journal: jrfm, license: "by",
    analysis: ["The shipping study compares lease financing and returns on assets, including differences by leverage. A lease payment schedule reveals timing and scale; undiscounted contractual payments must not simply be added to recognized debt.",
      "Bài báo về vận tải biển liên hệ thuê tài chính với tỷ suất sinh lời trên tài sản theo mức đòn bẩy. Lịch thanh toán cho biết thời điểm và quy mô. Không được cộng thẳng dòng tiền thuê chưa chiết khấu vào nợ đã ghi nhận."],
  },
  159: {
    paper: ["Exchange Rate Volatility and Corporate Cash-Flow Resilience: Firm-Level Evidence from MENA Emerging Markets","Journal of Risk and Financial Management · 2026","10.3390/jrfm19030222"], journal: jrfm, license: "by",
    analysis: ["The MENA study links exchange volatility to corporate cash-flow resilience. Currency translation is an accounting remeasurement, not an operating receipt. Compare a basket and a single currency without treating coefficients as invoice shares.",
      "Bài báo về Trung Đông và Bắc Phi xét khả năng duy trì dòng tiền khi tỷ giá biến động. Chênh lệch quy đổi là khoản mục kế toán, không phải tiền thu từ kinh doanh. Hệ số của từng đồng tiền không phải tỷ trọng hóa đơn xuất khẩu."],
  },
  160: {
    paper: ["Determinants of Goodwill Impairment Recognition and Measurement: New Evidence from Moroccan Listed Firms","Journal of Risk and Financial Management · 2026","10.3390/jrfm19010057"], journal: jrfm, license: "by",
    analysis: ["The Moroccan study separates recognition of goodwill impairment from its size. The binary event is rare and depends on reporting judgment. A large charge in one year can mechanically depress margin used to predict the next.",
      "Nghiên cứu Morocco tách quyết định ghi giảm lợi thế thương mại khỏi số tiền ghi giảm. Sự kiện hiếm và phụ thuộc xét đoán kế toán. Khoản ghi giảm lớn còn có thể làm giảm chính biên lợi nhuận dùng dự báo năm sau."],
  },
  161: {
    paper: ["The effect of foreign ownership on trade receivables","Cogent Business &amp; Management · 2025","10.1080/23311975.2025.2483376"], journal: business, license: "by",
    analysis: ["The ownership paper treats receivables as a financing choice. An aging schedule adds when claims arose, not when they fell overdue. Differences in billing terms can explain an old balance even if customers comply with contracts.",
      "Bài báo về sở hữu nước ngoài xem phải thu như một lựa chọn tài trợ. Bảng tuổi nợ cho biết thời gian từ lúc ghi nhận, chưa chắc là thời gian quá hạn. Điều khoản thanh toán dài có thể giải thích khoản nợ lâu ngày dù khách vẫn trả đúng hạn."],
  },
  162: {
    paper: ["Financial Performance After M&A: A Multi-Horizon Analysis of Indonesian Listed Firms","Journal of Risk and Financial Management · 2026","10.3390/jrfm19110889"], journal: jrfm, license: "by",
    analysis: ["The Indonesian study compares financial indicators at several horizons around acquisitions and acknowledges the absence of matched nonbuyers. Consideration mix can define peer deals before examining outcomes, not a causal effect of cash payment.",
      "Bài báo Indonesia so sánh chỉ tiêu tài chính ở nhiều thời điểm quanh thương vụ và nêu hạn chế thiếu nhóm đối chứng. Cơ cấu thanh toán giúp ghép thương vụ tương đồng trước khi xét kết quả, chưa cho phép kết luận tiền mặt gây giảm thanh khoản."],
  },
  163: {
    paper: ["Working capital management and firm performance: are their effects same in covid 19 compared to financial crisis 2008?","Cogent Economics &amp; Finance · 2022","10.1080/23322039.2022.2101224"], journal: finance, license: "by",
    analysis: ["The paper compares working capital and performance in two crises. Financing costs can move with a firm’s own risk, so a lagged cost interaction tests predictive substitution rather than an exogenous monetary-policy shock.",
      "Bài báo so sánh vốn lưu động và hiệu quả qua hai cuộc khủng hoảng. Chi phí vay có thể tăng do rủi ro riêng của doanh nghiệp. Tương tác có độ trễ giúp dự báo khả năng thay thế vốn chứ không nhận diện cú sốc chính sách tiền tệ."],
  },
  164: {
    paper: ["New Evidence on the Information Content of Earnings Announcements for the Swiss Market","Journal of Risk and Financial Management · 2023","10.3390/jrfm16030156"], journal: jrfm, license: "by",
    analysis: ["The Swiss study evaluates returns around earnings news relative to analyst expectations. Here a prior-year comparison replaces the forecast and volatility replaces price direction. Delayed releases can embed news already priced by investors.",
      "Nghiên cứu Thụy Sĩ đối chiếu tin lợi nhuận với kỳ vọng của nhà phân tích. Đề tài dùng cùng kỳ năm trước làm mốc và đo độ biến động thay vì chiều giá. Nếu công bố muộn, nhà đầu tư có thể đã phản ánh thông tin vào giá."],
  },
  165: {
    paper: ["Corporate Investment Decision: A Review of Literature","Journal of Risk and Financial Management · 2022","10.3390/jrfm15120611"], journal: jrfm, license: "by",
    analysis: ["This literature review organizes competing explanations of investment. Cash-flow coverage is one accounting channel, not the whole investment decision. Releasing inventory can fund spending today without improving recurring generation.",
      "Bài tổng quan hệ thống hóa các lý thuyết về quyết định đầu tư. Khả năng tự tài trợ bằng dòng tiền chỉ là một khía cạnh. Giải phóng tồn kho có thể đủ chi đầu tư hôm nay nhưng không làm tăng khả năng tạo tiền thường xuyên."],
  },
  166: {
    paper: ["Accounting and Non-Financial Information on Firms’ Profitability: Evidence from Greece and Cyprus","Journal of Risk and Financial Management · 2026","10.3390/jrfm19040240"], journal: jrfm, license: "by",
    analysis: ["The Greece–Cyprus study weighs operating information against broader profitability drivers. Sparse factors summarize correlated costs without identifying fixed expenses directly. Compare contractions with recoveries inside the same profile.",
      "Bài báo về Hy Lạp và Síp đối chiếu thông tin vận hành với yếu tố khác giải thích lợi nhuận. Nhân tố thưa tóm tắt chỉ tiêu tương quan, không đo trực tiếp định phí. Cần so thời kỳ giảm và phục hồi doanh thu trong cùng nhóm."],
  },
  167: {
    paper: ["CEO Entrenchment and the Information in Dividend Decreases","Journal of Risk and Financial Management · 2025","10.3390/jrfm18100533"], journal: jrfm, license: "by",
    analysis: ["The authors link hand-collected dividend cuts to executive entrenchment and find a weaker immediate price reaction in some firms. Cuts and suspensions have different later outcomes. Keep announcement and ex-dividend dates separate before testing persistent repricing.",
      "Nhóm tác giả ghép thông tin giảm cổ tức thu thập thủ công với mức độ củng cố quyền lực của tổng giám đốc. Phản ứng giá ban đầu có thể yếu đi, còn giảm và ngừng trả có kết quả dài hạn khác nhau. Cần tách ngày công bố khỏi ngày không hưởng quyền để đo tác động kéo dài."],
  },
  168: {
    paper: ["The Relationship Between Earnings Management and Inventory Management in Emerging Markets: The Case of Moroccan Companies Listed on the Casablanca Stock Exchange","Journal of Risk and Financial Management · 2025","10.3390/jrfm18120711"], journal: jrfm, license: "by",
    analysis: ["The Casablanca study compares turnover, service and coverage measures with discretionary accruals. A stock allowance is a different outcome. Its balance reflects prior charges and reversals, not just this year’s loss.",
      "Bài báo Casablanca đối chiếu vòng quay, khả năng đáp ứng và mức dự trữ với dồn tích tùy ý. Dự phòng tồn kho là biến kết quả khác. Số dư gồm phần trích từ trước và hoàn nhập, không chỉ phản ánh tổn thất trong năm."],
  },
  71: {
    paper: ["Maximum Drawdown, Recovery, and Momentum","Journal of Risk and Financial Management · 2021","10.3390/jrfm14110542"], journal: jrfm, license: "by",
    analysis: ["The paper uses depth and recovery to sort equity portfolios. This separates a fall from a rebound of identical size. Here distance measures similarity of paths, not the profitability of the paper’s selection rules.",
      "Bài báo xếp danh mục theo mức sụt giảm và phục hồi để tách hai diễn biến có cùng độ lớn nhưng ngược chiều. Khoảng cách ở đây đo hình dạng đường giá, không kiểm định lợi nhuận của quy tắc chọn cổ phiếu."],
  },
  72: {
    paper: ["COVID-19 Pandemic and Financial Contagion","Journal of Risk and Financial Management · 2020","10.3390/jrfm13120309"], journal: jrfm, license: "by",
    analysis: ["The pandemic paper joins infection and market records to examine contagion. Common shocks can move both indices without a new transmission channel. This lab isolates joint anomalies, not disease effects.",
      "Bài báo ghép dữ liệu dịch bệnh và thị trường để khảo sát lan truyền. Cú sốc chung có thể khiến hai chỉ số cùng đổi mà không có kênh truyền mới. Bài tập tìm bất thường đồng thời, không đo tác động dịch bệnh."],
  },
  73: {
    paper: ["A Hybrid HAR-LSTM-GARCH Model for Forecasting Volatility in Energy Markets","Journal of Risk and Financial Management · 2026","10.3390/jrfm19010077"], journal: jrfm, license: "by",
    analysis: ["The energy paper combines HAR, sequence learning and conditional variance. Its useful premise is that shocks persist at several horizons. Daily squared returns are a noisier proxy than intraday realized variance.",
      "Bài báo năng lượng kết hợp HAR, học chuỗi và phương sai có điều kiện. Ý chính là cú sốc có thể kéo dài ở nhiều thang thời gian. Lợi suất ngày bình phương nhiễu hơn phương sai tính từ dữ liệu nội phiên."],
  },
  74: {
    paper: ["The GARCH-EVT-Copula Approach to Investigating Dependence and Quantifying Risk in a Portfolio of Bitcoin and the South African Rand","Journal of Risk and Financial Management · 2024","10.3390/jrfm17110504"], journal: jrfm, license: "by",
    analysis: ["The rand and Bitcoin paper combines volatility filtering, extreme values and a copula. It motivates separating marginal losses from joint risk. The FX exercise compares symmetric copulas without fitting its extreme-value margins.",
      "Bài báo về rand và Bitcoin tách biến động, cực trị và cấu trúc phụ thuộc. Nhờ đó phân biệt lỗ riêng với rủi ro chung. Bài tập ngoại tệ so hai copula đối xứng, không khớp phân phối cực trị của bài gốc."],
  },
  76: {
    paper: ["Autoencoder-Based Three-Factor Model for the Yield Curve of Japanese Government Bonds and a Trading Strategy","Journal of Risk and Financial Management · 2020","10.3390/jrfm13040082"], journal: jrfm, license: "by",
    analysis: ["The Japanese yield study learns a nonlinear three-factor representation. Familiar level and slope labels are not guaranteed by a latent model. ICA here instead searches for independent shocks in matched US series.",
      "Bài báo về Nhật Bản học biểu diễn phi tuyến ba nhân tố. Mô hình ẩn không tự cho tên mức và độ dốc. ICA ở đây tìm cú sốc độc lập trong các chuỗi lãi suất Mỹ cùng ngày."],
  },
  77: {
    paper: ["Connectedness between Sectors: The Case of the Polish Stock Market before and during COVID-19","Journal of Risk and Financial Management · 2022","10.3390/jrfm15080322"], journal: jrfm, license: "by",
    analysis: ["The Polish study compares links between stock sectors before and during COVID. It motivates testing instability rather than assuming a fixed network. Here an edge measures shared losses, not directional transmission.",
      "Bài báo Ba Lan so liên kết ngành trước và trong dịch. Mạng lưới có thể thay đổi theo thời kỳ. Cạnh ở đây đo cùng rơi vào đuôi lỗ, không cho biết ngành nào truyền cú sốc sang ngành nào."],
  },
  78: {
    paper: ["Stock Market Volatility and Trading Volume: A Special Case in Hong Kong With Stock Connect Turnover","Journal of Risk and Financial Management · 2018","10.3390/jrfm11040076"], journal: jrfm, license: "by",
    analysis: ["The volume study investigates how activity and volatility move together. Range is informative but thin trading can distort it. The anomaly model evaluates their combination rather than treating every large range as news.",
      "Bài báo phân tích quan hệ giữa giao dịch và biến động. Biên độ có ích nhưng dễ méo khi ít khớp lệnh. Mô hình đánh giá cả hai biến thay vì coi mọi biên độ lớn đều do tin mới."],
  },
  79: {
    paper: ["Commodity Price Forecasting and Risk Dynamics Across Major Commodity Sectors: Evidence from Linear and Tree-Based Machine Learning Models","Journal of Risk and Financial Management · 2026","10.3390/jrfm19090663"], journal: jrfm, license: "by",
    analysis: ["The commodity study compares linear and tree forecasts across sectors. A fixed basket makes exposure explicit and separates changes in prices from substitutions by firms. It is not an observed cost account.",
      "Bài báo so dự báo tuyến tính và cây ở nhiều nhóm hàng hóa. Rổ cố định giúp tách biến động giá khỏi việc doanh nghiệp thay đầu vào. Đây không phải số chi phí kế toán thực tế."],
  },
  80: {
    paper: ["Machine Learning in Futures Markets","Journal of Risk and Financial Management · 2021","10.3390/jrfm14030119"], journal: jrfm, license: "by",
    analysis: ["The futures study examines transfer of equity machine learning to futures. Transfer is not automatic: contract specifications and trader categories differ. These profiles describe positioning rather than tradable returns.",
      "Bài báo kiểm tra khả năng chuyển mô hình học máy cổ phiếu sang hợp đồng tương lai. Quy cách và nhóm giao dịch khác nhau nên không thể áp dụng máy móc. Hồ sơ ở đây mô tả vị thế, không dự báo lợi nhuận."],
  },
  81: {
    paper: ["Stress Spillovers among Financial Markets: Evidence from Spain","Journal of Risk and Financial Management · 2021","10.3390/jrfm14110527"], journal: jrfm, license: "by",
    analysis: ["The Spanish study traces stress across financial segments. It motivates a multivariate bridge but cannot establish the release delay of a US index. The exercise varies a deliberately assumed delay.",
      "Nghiên cứu Tây Ban Nha theo dõi căng thẳng giữa các phân khúc tài chính. Cách tiếp cận gợi ý dùng nhiều biến, không xác định độ trễ công bố tại Mỹ. Bài tập chủ động thay độ trễ giả định."],
  },
  82: {
    paper: ["Large Drawdowns and Long-Term Asset Management","Journal of Risk and Financial Management · 2024","10.3390/jrfm17120552"], journal: jrfm, license: "by",
    analysis: ["The asset-management study asks how to manage large drawdowns despite weak predictability. Estimating a lower quantile addresses severity rather than exact timing. Calibration matters as much as average loss.",
      "Bài báo quản lý tài sản xem cách xử lý sụt giảm lớn khi khó dự báo thời điểm. Phân vị thấp đo mức nghiêm trọng thay vì đoán đúng ngày. Độ hiệu chỉnh quan trọng ngang tổn thất bình quân."],
  },
  83: {
    paper: ["Are Bitcoin and Gold a Safe Haven during COVID-19 and the 2022 Russia–Ukraine War?","Journal of Risk and Financial Management · 2023","10.3390/jrfm16040222"], journal: jrfm, license: "by",
    analysis: ["The paper contrasts Bitcoin and gold against G7 shares during crises. Its relative hedging result is episode-dependent. Monthly gold averages and US month-end closes cannot establish intraday protection.",
      "Bài báo so Bitcoin và vàng với cổ phiếu G7 trong khủng hoảng. Kết quả phòng ngừa phụ thuộc từng giai đoạn. Giá vàng bình quân tháng và giá cổ phiếu cuối tháng không chứng minh bảo vệ nội phiên."],
  },
  84: {
    paper: ["Predicting Inflation—A Holistic Approach","Journal of Risk and Financial Management · 2022","10.3390/jrfm15040151"], journal: jrfm, license: "by",
    analysis: ["The inflation forecasting paper motivates combining several signals. A market breakeven embeds risk and liquidity premia as well as expected prices, so the target here is a quoted spread rather than CPI.",
      "Bài dự báo lạm phát gợi ý kết hợp nhiều tín hiệu. Chênh lệch hòa vốn còn gồm bù rủi ro và thanh khoản. Biến đích là chênh lệch thị trường, không phải CPI."],
  },
  85: {
    paper: ["When Does Pairs Trading Outperform Cross-Sectional Momentum?","Journal of Risk and Financial Management · 2022","10.3390/jrfm15110512"], journal: jrfm, license: "by",
    analysis: ["The pairs paper compares relative-value and momentum strategies. A low historical spread variance is a weaker result than reliable performance. Searching many pairs creates apparent winners even without cointegration.",
      "Bài báo so chiến lược giao dịch cặp và động lượng. Phương sai chênh lệch thấp trong quá khứ yếu hơn bằng chứng hiệu quả ổn định. Tìm nhiều cặp có thể cho kết quả đẹp dù không đồng liên kết."],
  },
  169: {
    paper: ["An Investigation into the Sources of Depreciations in Mongolian Tugrik Exchange Rate: A Structural VAR Approach","Journal of Risk and Financial Management · 2021","10.3390/jrfm14110529"], journal: jrfm, license: "by",
    analysis: ["The tugrik study uses a structural VAR to distinguish depreciation sources. Break dates answer a prior question: did the local slope persist? They cannot identify interventions or a policy response.",
      "Bài về đồng tugrik dùng VAR cấu trúc để tách nguồn mất giá. Điểm gãy trả lời câu hỏi trước đó: xu hướng có kéo dài không? Chúng không tự xác định được can thiệp hay phản ứng chính sách."],
  },
  170: {
    paper: ["Volatility Spillovers among Developed and Developing Countries: The Global Foreign Exchange Markets","Journal of Risk and Financial Management · 2021","10.3390/jrfm14060270"], journal: jrfm, license: "by",
    analysis: ["The global FX study compares spillovers across developed and developing markets against USD. Shared dollar denomination can induce correlation. A time-varying slope tests exposure, not transmission between countries.",
      "Bài ngoại hối toàn cầu so lan truyền ở thị trường phát triển và đang phát triển cùng yết theo USD. Đồng tiền chung có thể tạo tương quan. Hệ số động đo độ nhạy, không xác nhận truyền dẫn giữa các nước."],
  },
  171: {
    paper: ["Dependence Structure and Time–Frequency Impact of Exchange Rates on Crude Oil and Stock Markets of BRICS Countries: Markov-Switching-Based Wavelet Analysis","Journal of Risk and Financial Management · 2023","10.3390/jrfm16070319"], journal: jrfm, license: "by",
    analysis: ["The BRICS paper uses wavelets and regimes to locate exchange-rate and oil dependence by frequency. Global coherence averages over episodes and cannot reproduce the original local regime map.",
      "Nghiên cứu BRICS dùng sóng con và chế độ để xác định liên hệ dầu và ngoại tệ theo tần số. Độ liên kết toàn kỳ lấy bình quân qua nhiều giai đoạn, không tái tạo bản đồ chế độ cục bộ."],
  },
  172: {
    paper: ["On the Realized Risk of Foreign Exchange Rates: A Fractal Perspective","Journal of Risk and Financial Management · 2024","10.3390/jrfm17020079"], journal: jrfm, license: "by",
    analysis: ["The fractal FX study questions stable scaling across horizons. Calendar gaps present a related identification problem: a long closure mechanically accumulates more news, even without a holiday effect.",
      "Bài báo ngoại hối đặt vấn đề độ ổn định theo thang thời gian. Nghỉ dài tích lũy nhiều tin ngay cả khi không có hiệu ứng lễ. Vì vậy cần so những khoảng có độ dài gần nhau trước khi quy cho ngày nghỉ."],
  },
  173: {
    paper: ["Determinants of Dividend Policy: The Case of the Casablanca Stock Exchange","Journal of Risk and Financial Management · 2022","10.3390/jrfm15120548"], journal: jrfm, license: "by",
    analysis: ["The Casablanca study examines why firms distribute dividends. Policy selection matters because payers differ from nonpayers. It does not estimate Vietnam’s ex-date return adjustment; that follows an accounting identity.",
      "Nghiên cứu Casablanca phân tích lý do trả cổ tức. Đặc điểm doanh nghiệp chi trả khác nhóm còn lại nên mẫu có chọn lọc. Điều chỉnh ngày không hưởng quyền tại Việt Nam dựa vào đẳng thức dòng tiền, không phải kết quả bài gốc."],
  },
  174: {
    paper: ["Bayesian Analysis of Intraday Stochastic Volatility Models of High-Frequency Stock Returns with Skew Heavy-Tailed Errors","Journal of Risk and Financial Management · 2021","10.3390/jrfm14040145"], journal: jrfm, license: "by",
    analysis: ["The Bayesian intraday paper models volatility clustering and periodicity in high-frequency returns. Daily opening and closing prices identify two intervals, not the full within-day volatility curve.",
      "Bài Bayes mô hình hóa cụm biến động và tính chu kỳ nội phiên từ dữ liệu tần suất cao. Giá mở cửa và đóng cửa ngày chỉ tách được hai khoảng, không cho biết toàn bộ biến động trong phiên."],
  },
  175: {
    paper: ["Improving Many Volatility Forecasts Using Cross-Sectional Volatility Clusters","Journal of Risk and Financial Management · 2020","10.3390/jrfm13040064"], journal: jrfm, license: "by",
    analysis: ["The cross-sectional forecasting paper uses information shared by many return series to improve conditional variance estimates. Dispersion may proxy disagreement, but can also reflect concentrated sector shocks.",
      "Bài dự báo chéo dùng thông tin chung của nhiều chuỗi để cải thiện ước lượng phương sai. Độ phân tán có thể phản ánh bất đồng hoặc chỉ là cú sốc tập trung ở một ngành."],
  },
  176: {
    paper: ["Forecasting Realized Volatility Using a Nonnegative Semiparametric Model","Journal of Risk and Financial Management · 2019","10.3390/jrfm12030139"], journal: jrfm, license: "by",
    analysis: ["The nonnegative volatility study treats persistence and nonlinear responses as forecast inputs. Return-signed turnover adds a testable signal, but daily signs are not observed buyer-initiated volume.",
      "Nghiên cứu biến động không âm xem độ bền và phản ứng phi tuyến là đầu vào. Giá trị giao dịch gắn dấu lợi suất là tín hiệu có thể kiểm định, không phải khối lượng mua chủ động quan sát được."],
  },
  177: {
    paper: ["International Information Spillovers and Asymmetric Volatility in South Asian Stock Markets","Journal of Risk and Financial Management · 2022","10.3390/jrfm15100471"], journal: jrfm, license: "by",
    analysis: ["The South Asian study investigates cross-market volatility spillovers. Vietnam’s open permits a stricter timing test: a US close with the same civil date would leak future information into the decision.",
      "Bài Nam Á khảo sát lan truyền biến động giữa thị trường. Giờ mở cửa Việt Nam cho phép kiểm tra chặt hơn: dùng giá đóng cửa Mỹ cùng ngày dương lịch sẽ làm lộ thông tin tương lai."],
  },
  178: {
    paper: ["Equity Market Dependence and Hedging Effectiveness Across China, Türkiye, and the United States: Evidence from Market–Clock Alignment, Currency Denomination, and Geopolitical Event Windows","Journal of Risk and Financial Management · 2026","10.3390/jrfm19100742"], journal: jrfm, license: "by",
    analysis: ["The international hedging study varies currency denomination and market clocks. It highlights how an apparent dependence change can come from conversion. A fixed Vietnamese basket isolates the mechanical currency term.",
      "Bài phòng ngừa quốc tế thay đồng tiền đo và giờ thị trường. Thay đổi phụ thuộc có thể đến từ quy đổi. Giữ rổ Việt Nam cố định giúp tách riêng thành phần tỷ giá cơ học."],
  },
  179: {
    paper: ["Stock Split Rule Changes and Stock Liquidity: Evidence from Bursa Malaysia","Journal of Risk and Financial Management · 2021","10.3390/jrfm14090406"], journal: jrfm, license: "by",
    analysis: ["The Malaysian study uses stock-split rule changes to examine liquidity around events. Here the break date is selected from data, not fixed by a rule. Matching a date after estimation is exploratory.",
      "Nghiên cứu Malaysia xét thanh khoản quanh thay đổi quy tắc tách cổ phiếu. Ở đây điểm gãy do dữ liệu chọn chứ không ấn định theo quy định. Ghép ngày sau ước lượng chỉ là thăm dò."],
  },
  180: {
    paper: ["Evidence of Stock Market Contagion during the COVID-19 Pandemic: A Wavelet-Copula-GARCH Approach","Journal of Risk and Financial Management · 2021","10.3390/jrfm14070329"], journal: jrfm, license: "by",
    analysis: ["The pandemic contagion study distinguishes persistent integration from crisis dependence. A rank copula asks whether joint extremes differ by sign after matching market magnitude, not whether one sector causes losses.",
      "Bài lan truyền trong dịch phân biệt liên kết dài hạn với phụ thuộc khi khủng hoảng. Copula hạng so cực trị chung theo chiều sau ghép độ lớn thị trường, không xác định ngành gây lỗ."],
  },
  181: {
    paper: ["Asymmetric Exchange-Rate Pass-Through to Consumer Prices: Short-Run and Long-Run Evidence in Cambodia","Journal of Risk and Financial Management · 2026","10.3390/jrfm19110867"], journal: jrfm, license: "by",
    analysis: ["The Cambodian study considers asymmetric exchange-rate pass-through to consumer prices. Producer prices differ in import exposure and margins. A five-year Vietnam panel cannot establish long-run or asymmetric effects.",
      "Nghiên cứu Campuchia xét truyền dẫn bất đối xứng vào giá tiêu dùng. Giá sản xuất khác về nhập khẩu và biên lợi nhuận. Mẫu Việt Nam năm năm không thể xác lập tác động dài hạn hay bất đối xứng."],
  },
  182: {
    paper: ["South African Government Bond Yields and the Specifications of Affine Term Structure Models","Journal of Risk and Financial Management · 2025","10.3390/jrfm18040204"], journal: jrfm, license: "by",
    analysis: ["The South African study compares three-factor affine specifications across maturities. Negative factor correlations make parallel movements a restrictive assumption. Here weighted PCA reconstructs the Vietnamese curve changes; it does not estimate the paper's risk prices or affine dynamics.",
      "Nghiên cứu Nam Phi so sánh các mô hình affine ba nhân tố theo kỳ hạn. Tương quan âm giữa nhân tố cho thấy giả định mọi kỳ hạn cùng dịch chuyển khá chặt. Bài thực hành dùng PCA có trọng số để tái tạo thay đổi đường cong Việt Nam, không ước lượng giá rủi ro hay động thái affine."],
  },
  183: {
    paper: ["Political Regimes, Stock Liquidity, and Information Asymmetry in a Global Context","Journal of Risk and Financial Management · 2024","10.3390/jrfm17080342"], journal: jrfm, license: "by",
    analysis: ["The liquidity paper links cross-market differences to institutions and information. The composition of observed stocks can itself change the liquidity measure. This pilot isolates dated admissions, not the entire delisting bias.",
      "Bài thanh khoản liên hệ khác biệt thị trường với thể chế và thông tin. Chính tập mã quan sát làm thay đổi chỉ tiêu. Bài thử tách ngày vào sàn, chưa đo toàn bộ thiên lệch hủy niêm yết."],
  },
  184: {
    paper: ["Dynamic and Static Volatility Interruptions: Evidence from the Korean Stock Markets","Journal of Risk and Financial Management · 2022","10.3390/jrfm15030105"], journal: jrfm, license: "by",
    analysis: ["The Korean study compares static and dynamic volatility interruptions. A long Vietnamese suspension is institutionally different. Its value as a proxy lies in the design around reopening, not the duration of interruption.",
      "Bài Hàn Quốc so ngắt giao dịch tĩnh và động. Đình chỉ dài ở Việt Nam khác về thể chế. Điểm tham khảo là thiết kế quanh lúc mở lại, không phải thời gian ngắt."],
  },
  86: {
    paper: ["Global Bank Capital and Liquidity after 30 Years of Basel Accords","Journal of Risk and Financial Management · 2020","10.3390/jrfm13040073"], journal: jrfm, license: "by",
    analysis: ["The Basel review asks whether harmonized standards made international banks safer. Its key warning is that capital and liquidity rules interact. A high capital ratio alone need not identify a resilient system.",
      "Bài tổng kết Basel xem xét liệu chuẩn mực chung có làm ngân hàng an toàn hơn. Quy định vốn và thanh khoản tác động qua lại nên không thể xếp hạng khả năng chống chịu chỉ bằng một tỷ lệ vốn."],
  },
  87: {
    paper: ["Sustaining Economic Growth in Sub-Saharan Africa: Do FDI Inflows and External Debt Count?","Journal of Risk and Financial Management · 2021","10.3390/jrfm14040146"], journal: jrfm, license: "by",
    analysis: ["The African study fits distributed lags of growth, FDI and external borrowing over 1990–2018. Long-run growth coefficients do not identify a near-term payment squeeze. Here the outcome is debt service relative to receipts.",
      "Nghiên cứu tại châu Phi dùng mô hình phân phối trễ để xét tăng trưởng, FDI và nợ nước ngoài giai đoạn 1990–2018. Hệ số dài hạn không cho biết khi nào thiếu ngoại tệ trả nợ. Ở đây ta dự báo gánh nặng trả nợ so với nguồn thu."],
  },
  88: {
    paper: ["Modeling and Simulating Cross Country Banking Contagion Risks","Journal of Risk and Financial Management · 2021","10.3390/jrfm14080351"], journal: jrfm, license: "by",
    analysis: ["The paper studies how banking shocks could propagate through BIS and IMF links. Its scenarios depend on behavioral assumptions. This application uses only observed bilateral stocks to ask which borrowers share lenders.",
      "Bài báo dùng liên kết từ BIS và IMF để phân tích đường lan truyền cú sốc ngân hàng. Kịch bản phụ thuộc giả định hành vi. Bài thực hành chỉ dùng dư nợ song phương quan sát được để xác định những nơi đi vay có chung nguồn vốn."],
  },
  89: {
    paper: ["Bank Credit and Housing Prices in China: Evidence from a TVP-VAR Model with Stochastic Volatility","Journal of Risk and Financial Management · 2018","10.3390/jrfm11040090"], journal: jrfm, license: "by",
    analysis: ["A time-varying VAR for China finds that housing and credit interact differently across lending categories. That motivates tracking two paths together. Alignment can reveal delayed similarity but cannot establish direction of causation.",
      "Mô hình VAR có tham số biến thiên của Trung Quốc cho thấy quan hệ giá nhà và tín dụng thay đổi theo loại khoản vay. Vì vậy cần xét hai đường cùng lúc. Căn chỉnh thời gian giúp thấy chu kỳ lệch pha chứ không chứng minh chiều nhân quả."],
  },
  90: {
    paper: ["Credit Deepening and Bank Asset Quality: Dynamic Early-Warning Evidence from 58 Countries","Journal of Risk and Financial Management · 2026","10.3390/jrfm19080594"], journal: jrfm, license: "by",
    analysis: ["The 58-country panel relates lagged credit depth to subsequent loan deterioration using dynamic effects. NPLs may rise without a banking crisis, so this exercise independently dates first crisis years rather than relabeling high NPLs.",
      "Nghiên cứu 58 nước xét độ sâu tín dụng kỳ trước và chất lượng khoản vay sau đó bằng mô hình động. Nợ xấu có thể tăng mà không có khủng hoảng. Ta dùng năm đầu khủng hoảng từ nguồn riêng thay vì gán nhãn bằng ngưỡng nợ xấu."],
  },
  91: {
    paper: ["Troubles with the Chf Loans in Croatia: The Story of a Case Still Waiting to Be Closed","Journal of Risk and Financial Management · 2021","10.3390/jrfm14020075"], journal: jrfm, license: "by",
    analysis: ["The Croatian CHF loan study relates borrowing choices to interest differentials and exchange risk. One country and one currency cannot measure global dependence. Compare the full three-currency composition, not just the largest amount.",
      "Bài về khoản vay franc Thụy Sĩ tại Croatia phân tích chênh lệch lãi suất và rủi ro tỷ giá. Một nước và một đồng tiền chưa phản ánh mức phụ thuộc toàn cầu. Ta so cơ cấu ba đồng tiền thay vì chỉ nhìn khoản lớn nhất."],
  },
  92: {
    paper: ["Growth and Debt: An Endogenous Smooth Coefficient Approach","Journal of Risk and Financial Management · 2019","10.3390/jrfm12010023"], journal: jrfm, license: "by",
    analysis: ["The smooth-coefficient study allows debt and later growth to vary with institutions. A long growth horizon is useful for structural comparisons but not a near-term financing alarm. We estimate the nominal interest–growth gap instead.",
      "Nghiên cứu cho hệ số nợ và tăng trưởng thay đổi theo thể chế. Tầm nhìn dài hữu ích để so cấu trúc nhưng không trực tiếp cảnh báo chi phí vốn năm tới. Bài này chuyển sang chênh lệch lãi suất và tăng trưởng danh nghĩa."],
  },
  93: {
    paper: ["Global Financial Market Integration: A Literature Survey","Journal of Risk and Financial Management · 2023","10.3390/jrfm16120495"], journal: jrfm, license: "by",
    analysis: ["The review of more than 380 studies shows how market integration depends on the indicator chosen. Net positions compress offsetting assets and liabilities. Gross holdings offer another lens, not evidence of unrestricted capital mobility.",
      "Tổng quan hơn 380 nghiên cứu cho thấy cách đo quyết định cách hiểu hội nhập. Vị thế ròng làm mất các khoản tài sản và nghĩa vụ bù trừ nhau. Số gộp cho góc nhìn khác nhưng không chứng minh vốn tự do dịch chuyển."],
  },
  94: {
    paper: ["A Novel Measure of Political Risk and Foreign Direct Investment Inflows","Journal of Risk and Financial Management · 2021","10.3390/jrfm14100482"], journal: jrfm, license: "by",
    analysis: ["The political-risk study shows that country information can add to conventional FDI regressions. Explaining levels differs from flagging an abrupt decline. The pilot studies net inward FDI only, not a sudden stop in all gross flows.",
      "Bài về rủi ro chính trị cho thấy thông tin quốc gia có thể bổ sung cho hồi quy FDI. Giải thích mức vốn khác với cảnh báo sụt giảm. Mẫu này chỉ xét FDI ròng vào, không gán là dừng đột ngột toàn bộ dòng vốn gộp."],
  },
  95: {
    paper: ["On the Dynamic Relationship between Household Debt and Income Inequality in South Africa","Journal of Risk and Financial Management · 2023","10.3390/jrfm16100427"], journal: jrfm, license: "by",
    analysis: ["A South African error-correction study links household debt to distributional dynamics. It addresses adjustment over decades, whereas debt service can turn quickly as rates reset. This exercise dates changes in payment burden rather than debt balances.",
      "Nghiên cứu Nam Phi dùng mô hình hiệu chỉnh sai số để liên hệ nợ hộ gia đình với bất bình đẳng qua nhiều thập kỷ. Khi lãi suất được điều chỉnh, nghĩa vụ trả nợ có thể đổi nhanh hơn. Ta tìm thời điểm đổi gánh nặng chi trả chứ không xét số dư."],
  },
  96: {
    paper: ["Financial Development, Financial Openness, and Policy Effectiveness","Journal of Risk and Financial Management · 2024","10.3390/jrfm17060230"], journal: jrfm, license: "by",
    analysis: ["The cross-country policy study finds that the influence of financial development depends on its level. Equal current credit depth need not imply equal experience with leverage. Compare trajectories before attributing results to income groups.",
      "Nghiên cứu nhiều nước cho thấy tác động của phát triển tài chính phụ thuộc mức phát triển. Cùng tỷ lệ tín dụng hôm nay chưa chắc có cùng lịch sử tích lũy nợ. Cần so cả quỹ đạo trước khi quy khác biệt cho nhóm thu nhập."],
  },
  97: {
    paper: ["Sovereign Exposures of European Banks: It Is Not All Doom","Journal of Risk and Financial Management · 2022","10.3390/jrfm15020069"], journal: jrfm, license: "by",
    analysis: ["The authors compare sovereign portfolios of 75 European banks across the debt crisis and later years. Risk–return behavior varies by region. The national snapshot measures concentration, not evidence that banks were pressured to buy domestic bonds.",
      "Nhóm tác giả so danh mục trái phiếu chính phủ của 75 ngân hàng châu Âu trong và sau khủng hoảng nợ. Hành vi đánh đổi rủi ro và lợi nhuận khác nhau theo vùng. Ảnh chụp cấp quốc gia chỉ đo tập trung, không chứng minh ngân hàng bị ép mua."],
  },
  98: {
    paper: ["Effects of Global Oil Price on Exchange Rate, Trade Balance, and Reserves in Nigeria: A Frequency Domain Causality Approach","Journal of Risk and Financial Management · 2019","10.3390/jrfm12010043"], journal: jrfm, license: "by",
    analysis: ["The Nigerian study tests whether oil helps predict exchange rates, trade and reserves at particular frequencies. Dependence can vary by horizon. This annual experiment asks about import coverage, which also moves when imports change.",
      "Nghiên cứu Nigeria kiểm tra khả năng dự báo tỷ giá, thương mại và dự trữ của giá dầu theo từng tần số. Quan hệ có thể đổi theo thời hạn. Bài này xét số tháng nhập khẩu được bảo đảm, vốn còn thay đổi theo nhập khẩu."],
  },
  99: {
    paper: ["What Drives Non-Performing Loans? Evidence from Large Corporate Lending in Albania","Journal of Risk and Financial Management · 2026","10.3390/jrfm19110880"], journal: jrfm, license: "by",
    analysis: ["The Albanian study separates corporate lending conditions and information sharing as explanations for bad loans. National NPL paths cannot isolate screening quality. They can identify comparable buildup and cleanup episodes for closer review.",
      "Bài về Albania phân tích điều kiện cho vay doanh nghiệp và chia sẻ thông tin tín dụng để giải thích nợ xấu. Chuỗi quốc gia không tách được chất lượng thẩm định nhưng giúp tìm các đợt tích tụ và xử lý nợ tương đồng để nghiên cứu sâu."],
  },
  100: {
    paper: ["Forecasting Commodity Prices Using the Term Structure","Journal of Risk and Financial Management · 2021","10.3390/jrfm14120585"], journal: jrfm, license: "by",
    analysis: ["The term-structure study tests whether bond yields forecast commodity prices. This application changes direction: known commodity moves may help forecast real exchange rates through trade exposure, not through a presumed yield effect.",
      "Nghiên cứu cấu trúc kỳ hạn kiểm tra lợi suất trái phiếu có dự báo giá hàng hóa không. Ở đây ta đổi hướng: giá nguyên liệu đã biết có thể giúp dự báo tỷ giá thực qua cơ cấu thương mại, không mặc định tác động từ lợi suất."],
  },
  185: {
    paper: ["Monetary Policy via Bank Lending Channel: Evidence from Lending Decomposition","Journal of Risk and Financial Management · 2025","10.3390/jrfm18050249"], journal: jrfm, license: "by",
    analysis: ["The Indonesian study disaggregates lending to identify regional differences in transmission. A national interest rate hides those differences. Here the estimand is the change in the annual average lending rate conditional on observed policy moves.",
      "Bài về Indonesia tách tín dụng theo vùng và loại khoản vay để nhận diện khác biệt truyền dẫn. Lãi suất bình quân cả nước che khuất khác biệt đó. Bài thực hành ước lượng mức thay đổi lãi cho vay bình quân năm khi đã biết động thái điều hành."],
  },
  186: {
    paper: ["The Spillover Effects of the US Unconventional Monetary Policy: New Evidence from Asian Developing Countries","Journal of Risk and Financial Management · 2020","10.3390/jrfm13080165"], journal: jrfm, license: "by",
    analysis: ["The Asian spillover paper studies equities, yields and currencies using a panel VAR with external US shocks. Here the US policy rate is a comparator, not an identified shock. Regional policy changes supply common factors.",
      "Bài về lan tỏa ở châu Á dùng VAR bảng với cú sốc Mỹ ngoại sinh để xét cổ phiếu, lợi suất và tỷ giá. Ở đây lãi suất Mỹ là mốc so chứ không phải cú sốc đã nhận dạng. Các nước khác cung cấp nhân tố chung."],
  },
  187: {
    paper: ["Bank Leverage Restrictions in General Equilibrium: Solving for Sectoral Value Functions","Journal of Risk and Financial Management · 2025","10.3390/jrfm18090519"], journal: jrfm, license: "by",
    analysis: ["The theoretical banking model highlights a stability–efficiency trade-off from limiting leverage after crises. It does not prescribe Vietnam's capital target. Compare the observed capital cushion with peers before considering policy mechanisms.",
      "Mô hình lý thuyết chỉ ra đánh đổi giữa ổn định và hiệu quả khi hạn chế đòn bẩy sau khủng hoảng. Nghiên cứu không ấn định mục tiêu vốn cho Việt Nam. Trước khi bàn cơ chế chính sách cần so bộ đệm vốn thực tế với nhóm tương đồng."],
  },
  188: {
    paper: ["A Panel Study on the Determinants of Profitability of Bulgarian Commercial Banks","Journal of Risk and Financial Management · 2026","10.3390/jrfm19020156"], journal: jrfm, license: "by",
    analysis: ["The Bulgarian panel uses 21 banks to separate short-run ROA and ROE dynamics from long-run profitability. Aggregate ROA cannot reveal individual bank survival. It can show how long a regional compression lasts against a fixed benchmark.",
      "Nghiên cứu 21 ngân hàng Bulgaria tách động thái ROA và ROE ngắn hạn khỏi khả năng sinh lời dài hạn. ROA toàn hệ thống không cho thấy từng ngân hàng tồn tại ra sao nhưng đo được thời gian lợi nhuận bị nén so với mốc cố định."],
  },
  190: {
    paper: ["Relative Geopolitical Positioning and Foreign Direct Investment: Evidence from Cross-Border Capital Allocation","Journal of Risk and Financial Management · 2026","10.3390/jrfm19090669"], journal: jrfm, license: "by",
    analysis: ["The study compares 36 investing countries relative to Vietnam over 2002–2022. Bilateral risk helps explain allocation but does not identify the financing instrument. The pilot uses Australian component flows, never estimated Vietnamese shares.",
      "Bài báo so 36 nước đầu tư với Việt Nam trong giai đoạn 2002–2022. Rủi ro song phương giúp giải thích phân bổ vốn nhưng không xác định công cụ tài trợ. Mẫu dùng dòng vốn từng cấu phần của Úc, không suy diễn tỷ trọng Việt Nam."],
  },
  191: {
    paper: ["The General Equilibrium Effects of Fiscal Policy with Government Debt Maturity","Journal of Risk and Financial Management · 2025","10.3390/jrfm18070396"], journal: jrfm, license: "by",
    analysis: ["The fiscal model shows why debt maturity affects adjustment under different policy regimes. Public maturity in that model differs from the external stock here. The exercise measures shortening across borrowers, not a fiscal multiplier.",
      "Mô hình tài khóa giải thích vì sao kỳ hạn nợ ảnh hưởng điều chỉnh dưới các chế độ khác nhau. Kỳ hạn nợ chính phủ trong bài khác tồn nợ nước ngoài ở đây. Ta đo thay đổi kỳ hạn của các bên đi vay, không ước lượng số nhân tài khóa."],
  },
  192: {
    paper: ["Exchange Rate Volatility and Disaggregated Manufacturing Exports: Evidence from an Emerging Country","Journal of Risk and Financial Management · 2019","10.3390/jrfm12010012"], journal: jrfm, license: "by",
    analysis: ["The export study finds exchange-rate volatility matters differently across products and destinations. A single debt ratio can therefore rise without new borrowing. Keep export and debt changes separate when explaining pressure.",
      "Bài về xuất khẩu cho thấy tác động của biến động tỷ giá khác nhau theo mặt hàng và thị trường. Tỷ lệ nợ có thể tăng dù không vay mới. Khi giải thích áp lực cần tách biến động nợ khỏi biến động nguồn thu xuất khẩu."],
  },
  193: {
    paper: ["Financial Inclusion and Growth Under Banking Fragility: Dynamic Panel Evidence from Latin America","Journal of Risk and Financial Management · 2026","10.3390/jrfm19110888"], journal: jrfm, license: "by",
    analysis: ["The Latin American study compares an inclusion index with income and bank fragility using dynamic panels. Its mixed direction of association cautions against treating account growth as a cause of prosperity. Here branches are an input, not a welfare measure.",
      "Bài về Mỹ Latinh dùng mô hình bảng động để xét tiếp cận tài chính, thu nhập và sức khỏe ngân hàng. Chiều quan hệ chưa rõ nên không thể xem mở tài khoản là nguyên nhân thịnh vượng. Chi nhánh ở đây là đầu vào, không đo phúc lợi."],
  },
  194: {
    paper: ["Breakdown of Government Debt into Components in Euro Area Countries","Journal of Risk and Financial Management · 2022","10.3390/jrfm15020064"], journal: jrfm, license: "by",
    analysis: ["The euro-area decomposition separates growth, budget balances and real rates. Those mechanisms change actual debt dynamics. A revised denominator can change the published debt ratio even with unchanged borrowing, a separate measurement problem.",
      "Bài về khu vực euro tách tăng trưởng, ngân sách và lãi thực để giải thích diễn biến nợ. GDP được sửa lại vẫn làm tỷ lệ công bố thay đổi dù không vay thêm. Đây là vấn đề đo lường khác với cơ chế kinh tế."],
  },
  195: {
    paper: ["Are the Current Account Imbalances on a Sustainable Path?","Journal of Risk and Financial Management · 2020","10.3390/jrfm13090201"], journal: jrfm, license: "by",
    analysis: ["The current-account study tests long-run sustainability through export–import relationships. That evidence concerns transactions, not mark-to-market wealth. Linking the flow accounts to net positions exposes otherwise unexplained movements.",
      "Bài về tài khoản vãng lai kiểm tra tính bền vững dài hạn qua quan hệ xuất nhập khẩu. Kết quả đó nói về giao dịch chứ không phải giá trị tài sản theo giá thị trường. Ghép dòng với vị thế ròng làm rõ phần thay đổi chưa giải thích."],
  },
  196: {
    paper: ["Dynamics of Funding Liquidity and Risk-Taking: Evidence from Commercial Banks","Journal of Risk and Financial Management · 2021","10.3390/jrfm14060281"], journal: jrfm, license: "by",
    analysis: ["The bank-level GMM study relates liquidity to risk taking and tests alternative funding measures. An aggregate comparison cannot recover its causal parameters. It can test whether the choice of liquidity indicators changes Vietnam's peers.",
      "Bài dùng GMM cấp ngân hàng để xét thanh khoản và chấp nhận rủi ro với nhiều thước đo nguồn vốn. So tổng hợp không xác định được hệ số nhân quả đó nhưng kiểm tra được nhóm so sánh của Việt Nam có phụ thuộc chỉ tiêu không."],
  },
  197: {
    paper: ["Causality between Financial Development and Foreign Direct Investment in Asian Developing Countries","Journal of Risk and Financial Management · 2022","10.3390/jrfm15050195"], journal: jrfm, license: "by",
    analysis: ["The Asian analysis uses Granger tests and system GMM to study two-way links between FDI and financial development. Predictive content may not survive out of sample. This lab asks whether adding FDI helps forecast credit, not whether FDI causes lending.",
      "Nghiên cứu châu Á dùng kiểm định Granger và GMM hệ thống để xét quan hệ hai chiều giữa FDI và phát triển tài chính. Quan hệ trong mẫu có thể mất khi dự báo. Ta hỏi thêm FDI có giúp dự báo tín dụng, không kết luận FDI gây ra cho vay."],
  },
  198: {
    paper: ["Financial Inclusion and Economic Growth in Sub-Saharan Africa—A Panel ARDL and Granger Non-Causality Approach","Journal of Risk and Financial Management · 2023","10.3390/jrfm16060299"], journal: jrfm, license: "by",
    analysis: ["The African study combines inclusion indicators and examines their relationship with growth. An index can conceal opposing signals: credit can deepen while account access stagnates. The two dimensions remain separate here.",
      "Bài về châu Phi tổng hợp chỉ tiêu tiếp cận tài chính để xét quan hệ với tăng trưởng. Chỉ số chung có thể che hai chiều trái ngược: tín dụng tăng trong khi độ phủ tài khoản trì trệ. Vì vậy ta giữ riêng hai chiều."],
  },
  199: {
    paper: ["Monetary Policy Shocks in Open Economies and the Inflation Unemployment Trade-Off: The Case of the Euro Area","Journal of Risk and Financial Management · 2022","10.3390/jrfm15040146"], journal: jrfm, license: "by",
    analysis: ["The euro-area VAR study shows why foreign policy interactions matter when identifying monetary shocks. An announced rate change includes anticipated news. This US pilot measures conditional yield associations, not a surprise response for Vietnam.",
      "Bài VAR khu vực euro nêu vai trò của tương tác chính sách quốc tế khi nhận dạng cú sốc. Mức thay đổi lãi suất công bố gồm cả phần đã dự kiến. Mẫu Mỹ chỉ đo liên hệ với lợi suất, không phải phản ứng bất ngờ của Việt Nam."],
  },
  200: {
    paper: ["When Inflation Returned: The Divergence of Life and Non-Life Insurance and the Role of Banks in 44 Economies, 2021–2023","Journal of Risk and Financial Management · 2026","10.3390/jrfm19110934"], journal: jrfm, license: "by",
    analysis: ["The 44-economy study links the post-2021 inflation surge to a weaker life/non-life premium ratio. Our older panel cannot replicate that episode. It tests how often similar shifts appeared before the surge without imposing a date.",
      "Bài nghiên cứu 44 nền kinh tế liên hệ lạm phát sau 2021 với tỷ số phí nhân thọ trên phi nhân thọ giảm. Mẫu cũ không kiểm định lại giai đoạn đó mà hỏi thay đổi tương tự từng xảy ra trước đây không, không ấn định năm."],
  },
  189: cogent("Financial development, inclusion, credit supply and economic growth: an empirical study of East Africa", 2026, "2025.2609348",
    bi("The paper uses annual observations for seven countries over 1990–2023, principal components and dynamic panels with heterogeneous responses. Credit supply matters in the short run; long-run patterns also involve development and inclusion. Compare Vietnam with eligible ASEAN and income peers, estimating index weights in training years only. Distinguish a drop in GDP from a surge in credit before labelling a divergence. The Vietnam chart is descriptive and does not establish the paper’s long-run relationships.",
      "Bài báo dùng dữ liệu năm của bảy nước giai đoạn 1990–2023, phân tích thành phần chính và mô hình bảng động cho phép phản ứng khác nhau. Trong ngắn hạn, cung tín dụng có vai trò nổi bật; dài hạn còn liên quan đến phát triển và bao trùm tài chính. Đối chiếu Việt Nam với các nước ASEAN và nhóm thu nhập tương đồng đủ dữ liệu. Chỉ ước lượng trọng số chỉ số trên các năm huấn luyện. Tách GDP giảm khỏi tín dụng tăng trước khi gắn nhãn lệch nhịp. Đồ thị Việt Nam không xác nhận quan hệ dài hạn của bài báo.")),
};
