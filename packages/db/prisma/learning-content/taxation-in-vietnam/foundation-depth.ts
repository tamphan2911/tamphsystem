import { sourceLink as link } from "./exam-sources";
import { panels, topic } from "./lesson";
import { p, taxSources } from "./sources";
import { paragraphs as ps } from "./vat-rules";

const constitution = link(
  "https://vanban.chinhphu.vn/hien-phap-nam-2013/chuong-ii-quyen-con-nguoi-quyen-va-nghia-vu-co-ban-cua-cong-dan-10053009",
  "Constitution of Vietnam, Art. 47 (duty to pay tax according to law)",
  "Hiến pháp Việt Nam, Điều 47 (nghĩa vụ nộp thuế theo luật định)",
);
const oecd = link(
  "https://www.oecd.org/en/publications/revenue-statistics-2026_a8a96038-en.html",
  "OECD Revenue Statistics, Interpretative Guide: definition and classification",
  "OECD Revenue Statistics, hướng dẫn phương pháp: định nghĩa và phân loại thuế",
);
const data = link(
  "https://www.oecd.org/en/publications/revenue-statistics-in-asia-and-the-pacific-2026_065aa566-en/full-report/tax-levels-and-tax-structure-1990-2024_19909ff5.html",
  "OECD Revenue Statistics in Asia and the Pacific 2026, Chapter 3, Tables 3.1–3.2 (2024 observations)",
  "OECD Revenue Statistics in Asia and the Pacific 2026, Chương 3, Bảng 3.1–3.2 (số liệu năm 2024)",
);
const guide = link(
  taxSources.administration.url,
  "Law 108/2025/QH15 on Tax Administration (generally effective 1 July 2026); check the applicability provision",
  "Luật Quản lý thuế 108/2025/QH15 (có hiệu lực chung từ 01/07/2026); xem điều khoản thi hành",
);

export const foundationTopics = [
  topic(
    "tax-definition-and-characteristics",
    p(
      "What is a tax? Characteristics and boundaries",
      "Thuế là gì? Bản chất và dấu hiệu nhận biết",
    ),
    ps(
      p(
        "A tax is a compulsory payment to the state under law, without a direct exchange for a specific service of equivalent value. A person can still benefit from schools, flood protection or public health; the point is that access to those benefits is not calculated from that person's tax bill. Compulsion means a liability arises when the facts meet the legal rule, not whenever an official asks for money. In Vietnam, Article 47 of the Constitution connects the duty to pay tax to the law. A statute must supply the relevant scope and the other elements of liability.",
        "Thuế là khoản nộp bắt buộc cho Nhà nước theo quy định của pháp luật. Khoản nộp này không đổi trực tiếp lấy một dịch vụ cụ thể có giá trị tương đương. Người nộp thuế vẫn có thể hưởng lợi từ trường học, công trình chống ngập hay y tế công cộng; mức hưởng không tính theo số thuế họ đã nộp. Tính bắt buộc có nghĩa là nghĩa vụ phát sinh khi sự việc đáp ứng điều kiện luật định, chứ không phải cứ cơ quan nhà nước yêu cầu nộp tiền thì đó là thuế. Điều 47 Hiến pháp ghi nhận nghĩa vụ nộp thuế theo luật định. Muốn biết có phát sinh nghĩa vụ hay không, phải đối chiếu các yếu tố do luật quy định.",
      ),
      constitution,
      oecd,
    ),
    ps(
      p(
        "Start with the event that makes the payment due and ask whether the payer requests a service, has broken a rule, or has carried out an activity within a tax law. Earmarking some revenue for a purpose does not create a direct exchange with the individual. Conversely, a fee does not become a tax merely because paying it is compulsory once the service or procedure is requested. For international statistics, the OECD may count compulsory social contributions in its tax totals even where the domestic legal category is different; state which classification you are using.",
        "Hãy bắt đầu từ sự kiện làm phát sinh khoản nộp: người nộp đang yêu cầu một dịch vụ, đã vi phạm quy định, hay vừa thực hiện hoạt động thuộc phạm vi một luật thuế? Dành nguồn thu cho một mục tiêu không biến khoản thu thành giá của dịch vụ mà từng người nộp nhận được. Ngược lại, một khoản phí không trở thành thuế chỉ vì phải nộp khi yêu cầu thực hiện một thủ tục hay dịch vụ. Khi thống kê quốc tế, OECD có thể tính các khoản đóng góp an sinh bắt buộc vào tổng thu thuế dù pháp luật trong nước gọi theo nhóm khác. Vì vậy, cần nói rõ đang dùng cách phân loại nào.",
      ),
      panels(
        [
          p("Payment", "Khoản nộp"),
          p("What triggers it?", "Sự kiện làm phát sinh"),
          p("How to tell", "Dấu hiệu phân biệt"),
        ],
        [
          [
            p("Personal income tax", "Thuế thu nhập cá nhân"),
            p("Income within the statute", "Có thu nhập thuộc phạm vi luật"),
            p(
              "No equivalent public service is assigned to the payer",
              "Không có dịch vụ công tương ứng với số thuế đã nộp",
            ),
          ],
          [
            p("Administrative fee/charge", "Phí hoặc lệ phí hành chính"),
            p(
              "Specific service or administrative act",
              "Có dịch vụ hoặc công việc hành chính cụ thể",
            ),
            p(
              "Check the fee schedule and the legal act",
              "Đối chiếu biểu phí, lệ phí và văn bản quy định",
            ),
          ],
          [
            p("Administrative fine", "Tiền phạt vi phạm hành chính"),
            p("Violation", "Có hành vi vi phạm"),
            p("Sanction, not the tax itself", "Chế tài, không phải tiền thuế"),
          ],
        ],
      ),
    ),
    p(
      "A print shop pays VAT on taxable sales, a charge for a replacement official document and a fine for a filing violation. All are recorded as payments in its cash records, but the liabilities stem from different legal events. Paying the fine does not settle any outstanding VAT.",
      "Một cơ sở in nộp thuế GTGT từ doanh thu bán hàng chịu thuế, nộp một khoản khi xin cấp lại giấy tờ và nộp phạt do vi phạm về kê khai. Sổ tiền ghi cả ba khoản chi, nhưng căn cứ phát sinh của từng khoản khác nhau. Nộp phạt không làm hết nghĩa vụ nộp thuế GTGT còn thiếu.",
    ),
    p(
      "A city plans a compulsory charge on every litre of a product sold. The receipts support drainage works, but the seller is not entitled to an individual drainage service. Explain whether earmarking alone makes it a fee, and what you would verify before calling it a tax.",
      "Thành phố dự kiến thu bắt buộc theo mỗi lít sản phẩm bán ra, dùng tiền để làm công trình thoát nước. Người bán không được hưởng dịch vụ thoát nước riêng tương ứng. Việc dành nguồn thu như vậy có đủ để gọi đây là phí không? Cần kiểm tra gì trước khi kết luận là thuế?",
    ),
    p(
      "No. Earmarking describes how money is spent, not what triggers payment. Verify the legal authority, covered sale, liable person and charge formula; a policy proposal alone does not create a tax.",
      "Không. Mục đích sử dụng tiền không phải căn cứ phát sinh khoản nộp. Hãy kiểm tra thẩm quyền, giao dịch thuộc phạm vi thu, người có nghĩa vụ nộp và cách tính. Đề xuất chính sách chưa tạo ra nghĩa vụ thuế.",
    ),
  ),
  topic(
    "tax-policy-roles",
    p(
      "Why governments tax: revenue, distribution and behaviour",
      "Vai trò của thuế: nguồn thu, phân phối và điều tiết hành vi",
    ),
    ps(
      p(
        "The fiscal role is to finance expenditure, including services that cannot easily be sold to each beneficiary, such as flood protection. A reliable base and predictable collections let government plan services. The distributional role concerns how the tax-and-transfer system changes resources across households. Horizontal equity asks whether people in comparable circumstances are treated alike; vertical equity asks how treatment changes with ability to pay. A progressive PIT schedule is one tool, but distribution must be assessed after considering consumption taxes, reliefs and transfers as well.",
        "Vai trò tài khóa của thuế là tạo nguồn chi, trong đó có các dịch vụ khó thu tiền riêng của từng người hưởng lợi, chẳng hạn công trình chống ngập. Cơ sở thu ổn định và nguồn thu dự báo được giúp Nhà nước lập kế hoạch chi. Vai trò phân phối thể hiện ở cách thuế và trợ cấp làm thay đổi nguồn lực giữa các hộ. Công bằng theo chiều ngang đặt câu hỏi liệu người có hoàn cảnh tương đương có được đối xử như nhau không. Công bằng theo chiều dọc hỏi nghĩa vụ thay đổi thế nào khi khả năng đóng góp khác nhau. Biểu thuế TNCN lũy tiến chỉ là một công cụ; đánh giá phân phối còn phải xét thuế tiêu dùng, miễn giảm và trợ cấp.",
      ),
      p(
        "Taxes can also change incentives. A charge per kilogram creates a cost for using one more kilogram and can encourage substitution. A selective tax may seek both revenue and lower consumption, but a smaller tax base can reduce collections. Stabilization is another role: receipts from profit and wages can fall in a downturn without a law changing. Distinguish that automatic response from a deliberate temporary tax reduction.",
        "Thuế còn tác động đến quyết định của người nộp. Khoản thu tính theo ki-lô-gam làm tăng chi phí khi dùng thêm một ki-lô-gam, có thể khiến người mua chọn vật liệu khác. Thuế đánh chọn lọc có thể vừa tạo nguồn thu vừa hạn chế tiêu dùng, nhưng khi lượng tiêu thụ giảm, số thu có thể giảm theo. Thuế cũng có vai trò ổn định kinh tế: khi suy giảm, số thu từ lợi nhuận và tiền lương có thể tự giảm dù luật không đổi. Phản ứng tự động này khác với quyết định chủ động giảm thuế trong một thời gian.",
      ),
    ),
    ps(
      p(
        "To evaluate an option, state the objective and measurable outcome first. Assess who bears the burden, whether comparable cases receive equal treatment, whether a marginal decision changes, and what information the authorities need. Certainty makes obligations predictable; convenience and administrative economy concern the cost and difficulty of meeting and enforcing them. A narrow relief can fit a policy goal but impose high verification costs.",
        "Khi đánh giá một phương án, nêu mục tiêu và kết quả có thể đo lường trước. Sau đó xem ai gánh chi phí, các trường hợp tương tự có được đối xử như nhau không, quyết định ở biên thay đổi ra sao và cơ quan thuế cần thông tin gì. Tính rõ ràng giúp người nộp dự đoán nghĩa vụ; tính thuận tiện và tiết kiệm liên quan đến chi phí kê khai, kiểm tra và thu. Một ưu đãi có thể đúng mục tiêu nhưng rất tốn công xác minh.",
      ),
      link(
        "https://vanban.chinhphu.vn/?docid=205686&pageid=27160",
        "Decision 508/QĐ-TTg (2022): tax reform strategy to 2030, not a current rate schedule",
        "Quyết định 508/QĐ-TTg (2022): chiến lược cải cách hệ thống thuế đến năm 2030, không phải biểu thuế đang áp dụng",
      ),
    ),
    p(
      "Suppose a city compares a uniform tax of 2,000 dong per bag with a fee just for collecting large commercial waste loads. The bag tax reaches purchases and gives a reason to bring reusable bags; it does not precisely meter each shop's waste. The collection fee relates more closely to the service, but it can miss lightweight bags entering drains. The better instrument depends on the target and observed behaviour.",
      "Giả sử thành phố so sánh thuế 2.000 đồng trên mỗi túi với phí thu gom chỉ áp dụng cho lượng rác lớn từ cơ sở kinh doanh. Thuế tác động ngay lúc mua và khuyến khích mang túi dùng lại, nhưng không đo chính xác lượng rác của từng cửa hàng. Phí gắn sát hơn với hoạt động thu gom, nhưng có thể không tác động đến túi nhẹ trôi xuống cống. Phương án phù hợp phụ thuộc vào mục tiêu và hành vi quan sát được.",
    ),
    p(
      "A province wants both predictable revenue and lower use of disposable packaging. Give one indicator for each objective, explain a possible conflict, and identify one piece of evidence about household burden.",
      "Một tỉnh vừa muốn ổn định nguồn thu, vừa muốn giảm dùng bao bì một lần. Nêu một chỉ tiêu cho mỗi mục tiêu, giải thích một điểm có thể mâu thuẫn và nêu một loại thông tin cần có để đánh giá gánh nặng của hộ gia đình.",
    ),
    p(
      "Track quarterly receipts and kilograms sold per 1,000 residents. If buyers switch products, sales and revenue may fall together. Compare retail price changes and packaging expenditure as a share of income across household groups rather than inferring who pays from the filing rule.",
      "Có thể theo dõi số thu mỗi quý và số ki-lô-gam bán ra trên 1.000 dân. Nếu người mua chuyển sang hàng khác, sản lượng và nguồn thu có thể cùng giảm. Hãy so sánh biến động giá bán lẻ và tỷ trọng chi cho bao bì trong thu nhập của các nhóm hộ, thay vì nhìn người kê khai rồi suy ra người chịu thuế.",
    ),
  ),
  topic(
    "direct-indirect-and-tax-bases",
    p(
      "Direct and indirect taxes: who remits and who bears the burden?",
      "Thuế trực thu và gián thu: ai nộp, ai chịu gánh nặng?",
    ),
    ps(
      p(
        "A direct tax normally assesses the income, profit or property of a person or entity; PIT and CIT are examples. An indirect tax is usually collected on a transaction, product or import and can be transmitted through prices. VAT, excise and customs duty are examples. This describes the legal design and collection mechanism, not the final distribution of income. An employer withholds PIT on a worker's behalf, but wages remain the worker's income and PIT remains a direct tax. Conversely a VAT seller records and remits tax, but how much the buyer bears depends on the market.",
        "Thuế trực thu thường đánh vào thu nhập, lợi nhuận hoặc tài sản của cá nhân, tổ chức; TNCN và TNDN là hai ví dụ. Thuế gián thu thường thu qua giao dịch, hàng hóa hoặc khâu nhập khẩu; gánh nặng có thể chuyển qua giá. Thuế GTGT, TTĐB và thuế nhập khẩu là các ví dụ. Đây là cách phân loại theo thiết kế và cơ chế thu, không phải kết luận cuối cùng về phân phối thu nhập. Doanh nghiệp khấu trừ TNCN thay người lao động, nhưng tiền lương vẫn là thu nhập của người lao động và TNCN vẫn là thuế trực thu. Với GTGT, bên bán kê khai, nộp thuế; bên mua thực sự gánh bao nhiêu còn tùy thị trường.",
      ),
      oecd,
    ),
    ps(
      p(
        "Classify a tax on two separate axes: the collection mechanism (direct or indirect) and the observable base (income, profit, consumption, property, quantity or import value). A rate can be a percentage of value (ad valorem), an amount per unit (specific), or tiered across slices of a base. The marginal rate is what applies to an additional unit; the average rate is total tax divided by the base. For a new tax wedge, compare changes in the buyer's gross price and the seller's net price with the no-tax price. The less responsive side often bears more in a standard competitive market, but do not infer the split without price or elasticity information.",
        "Phân loại theo hai tiêu chí riêng: cách thu (trực thu hay gián thu) và đại lượng làm căn cứ (thu nhập, lợi nhuận, tiêu dùng, tài sản, số lượng hoặc trị giá nhập khẩu). Thuế có thể tính theo tỷ lệ phần trăm trên giá trị, theo số tiền trên một đơn vị, hoặc theo từng bậc của căn cứ. Thuế suất biên áp dụng cho phần tăng thêm; thuế suất bình quân bằng tổng thuế chia cho căn cứ. Khi một khoản thu tạo chênh lệch, so giá người mua thực trả và giá người bán thực nhận với giá trước thuế. Trong mô hình cạnh tranh đơn giản, phía ít thay đổi lượng mua hoặc bán hơn thường chịu phần lớn hơn; không thể kết luận tỷ lệ chia nếu chưa biết giá hoặc độ co giãn.",
      ),
      panels(
        [
          p("Instrument", "Khoản thu"),
          p("Observable base", "Căn cứ quan sát"),
          p("Typical collection point", "Khâu thường thu"),
        ],
        [
          [
            p("PIT on wages", "TNCN từ tiền lương"),
            p(
              "Taxable wage income after eligible deductions",
              "Thu nhập tính thuế từ lương sau các khoản giảm trừ đủ điều kiện",
            ),
            p(
              "Employer withholding or individual filing",
              "Khấu trừ tại đơn vị trả lương hoặc cá nhân kê khai",
            ),
          ],
          [
            p("VAT under the credit method", "GTGT theo phương pháp khấu trừ"),
            p(
              "Value of taxable supplies; eligible input credit",
              "Giá tính thuế của hàng hóa, dịch vụ chịu thuế; khấu trừ đầu vào đủ điều kiện",
            ),
            p("Business supply or import", "Khâu cung ứng hoặc nhập khẩu"),
          ],
          [
            p(
              "Environmental tax on eligible bags",
              "Thuế BVMT đối với túi thuộc diện chịu thuế",
            ),
            p("Taxable kilograms", "Số ki-lô-gam chịu thuế"),
            p(
              "Production or import under the statute",
              "Khâu sản xuất hoặc nhập khẩu theo luật",
            ),
          ],
        ],
      ),
    ),
    p(
      "Before a hypothetical unit tax, both sides trade at 100. After a tax of 12 remitted by sellers, the buyer pays 109 and the seller keeps 97 after remitting. The buyer bears 9 and the seller 3 per unit relative to the original price. A seller's statutory remittance of 12 does not imply an economic burden of 12.",
      "Trước một khoản thuế giả định, giá giao dịch là 100. Khi áp thuế 12 do người bán nộp, người mua trả 109 và người bán còn 97 sau khi nộp. So với ban đầu, người mua gánh 9, người bán gánh 3 trên mỗi đơn vị. Người bán nộp đủ 12 theo luật nhưng không nhất thiết chịu cả 12.",
    ),
    p(
      "At a pre-tax price of 80 a product trades normally. A tax of 10 per unit is remitted by sellers; the new gross price is 84. Calculate both burdens and classify the tax. Would employer withholding make PIT indirect?",
      "Giá trước thuế là 80. Người bán nộp thuế 10 trên mỗi đơn vị; giá người mua trả tăng lên 84. Tính phần gánh của mỗi bên và phân loại thuế. Việc đơn vị trả lương khấu trừ TNCN có biến TNCN thành thuế gián thu không?",
    ),
    p(
      "Buyers bear 4; sellers receive 84 − 10 = 74, so they bear 6. This is a specific indirect tax on the product. Employer withholding is a collection mechanism; it does not change PIT's classification.",
      "Người mua gánh 4; người bán thực nhận 84 − 10 = 74 nên gánh 6. Đây là thuế gián thu tính theo số tiền trên đơn vị hàng. Khấu trừ qua đơn vị trả lương là cách thu, không làm đổi tính chất trực thu của TNCN.",
    ),
  ),
  topic(
    "tax-history-and-institutions",
    p(
      "How tax systems evolved: from land and trade to income and VAT",
      "Lịch sử thuế: từ đất đai, thương mại đến thu nhập và GTGT",
    ),
    ps(
      p(
        "The history of tax is also the history of what governments could observe. Land and goods passing a checkpoint are comparatively visible; annual net income is harder to measure without company accounts and third-party records. A turnover tax is simpler to charge at each sale, but can tax the same underlying inputs repeatedly through several stages. A credit VAT still uses transactions, while invoice-based credits can remove that cascade if the credit chain works. These instruments can coexist; this is not a universal timeline in which one replaced every earlier tax.",
        "Lịch sử thuế cũng là lịch sử của khả năng quan sát và ghi nhận thông tin. Ruộng đất và hàng qua cửa khẩu tương đối dễ nhận biết; thu nhập ròng cả năm khó xác định hơn nếu thiếu sổ sách và thông tin từ bên thứ ba. Thuế doanh thu dễ tính trên từng lần bán nhưng có thể đánh lặp lên cùng phần đầu vào qua nhiều khâu. Thuế GTGT vẫn dựa vào giao dịch, song cơ chế khấu trừ theo hóa đơn có thể tránh đánh chồng nếu chuỗi hóa đơn và quyền khấu trừ hoạt động đúng. Các loại thuế này có thể cùng tồn tại; không phải mọi nước đều thay hết thuế cũ theo một lộ trình giống nhau.",
      ),
      panels(
        [
          p("Milestone", "Mốc"),
          p("What changed", "Thay đổi"),
          p("What it illustrates", "Ý nghĩa"),
        ],
        [
          [
            p("Britain, 1799", "Anh, 1799"),
            p(
              "Income tax introduced in a wartime context",
              "Đưa vào thuế thu nhập trong bối cảnh chiến tranh",
            ),
            p(
              "Fiscal needs prompt a new base",
              "Nhu cầu ngân sách thúc đẩy mở rộng căn cứ thu",
            ),
          ],
          [
            p("France, 1954", "Pháp, 1954"),
            p(
              "Early producer-stage VAT",
              "Thuế GTGT giai đoạn đầu, áp dụng ở khâu sản xuất",
            ),
            p(
              "A credit mechanism responds to cascading taxes",
              "Cơ chế khấu trừ giúp xử lý thuế đánh chồng",
            ),
          ],
          [
            p("Vietnam, 1990; 1997 → 1999", "Việt Nam, 1990; 1997 → 1999"),
            p(
              "Early market-transition tax package; VAT and CIT adopted in 1997 and operating from 1999",
              "Cải cách thuế đầu thời kỳ chuyển đổi; luật GTGT và TNDN được thông qua năm 1997, áp dụng từ năm 1999",
            ),
            p(
              "Different dates for adoption and application",
              "Phân biệt năm ban hành và năm áp dụng",
            ),
          ],
          [
            p("Vietnam, 2022 onward", "Việt Nam, từ 2022"),
            p(
              "A reform strategy through 2030",
              "Chiến lược cải cách đến năm 2030",
            ),
            p(
              "A strategy sets direction; a law supplies liability",
              "Chiến lược nêu định hướng; nghĩa vụ phải căn cứ luật",
            ),
          ],
        ],
      ),
      link(
        "https://www.parliament.uk/about/living-heritage/transformingsociety/private-lives/taxation/keydates/",
        "UK Parliament, taxation timeline",
        "Nghị viện Anh, dòng thời gian về thuế",
      ),
      link(
        "https://www.oecd.org/content/dam/oecd/en/publications/reports/1998/07/value-added-taxes-in-central-and-eastern-european-countries_g1ghg902/9789264163492-en.pdf#page=10",
        "OECD, history of VAT (France)",
        "OECD, lịch sử thuế GTGT tại Pháp",
      ),
      link(
        "https://documents1.worldbank.org/curated/en/557511468338947998/pdf/AUS16710WP0P1400cover0report0number.pdf#page=7",
        "World Bank, Tax Policy in Vietnam, reform background",
        "Ngân hàng Thế giới, Tax Policy in Vietnam, bối cảnh cải cách",
      ),
    ),
    ps(
      p(
        "Compare stages using the same goods and pre-tax prices. Under a simple turnover tax, add tax on the entire selling value at each stage. Under a credit VAT, calculate output tax minus eligible input tax at each stage; total net remittances then equal the tax on the last sale if all stages are taxable at the same rate and all inputs are creditable. This comparison isolates the mechanism and does not estimate the effects of the historical reforms.",
        "Muốn so hai cách thu, giữ nguyên hàng hóa và giá chưa thuế qua từng khâu. Với thuế doanh thu đơn giản, tính thuế trên toàn bộ giá bán tại mỗi khâu rồi cộng lại. Với GTGT khấu trừ, lấy thuế đầu ra trừ đầu vào đủ điều kiện ở mỗi khâu. Khi các khâu cùng chịu một mức thuế suất và đầu vào được khấu trừ đầy đủ, tổng thu bằng thuế trên lần bán cuối. So sánh này chỉ minh họa cơ chế, không phải ước tính tác động của cải cách trong lịch sử.",
      ),
      guide,
    ),
    p(
      "A manufacturer sells at 100; a retailer resells at 160. At a hypothetical 10% on both stages, turnover tax totals 10 + 16 = 26. With full VAT credit, the manufacturer remits 10 and the retailer 16 − 10 = 6, for 16 altogether. Neither the difference of 10 nor the assumed rate is a claim about Vietnam's pre-1999 rates.",
      "Nhà sản xuất bán giá 100, nhà bán lẻ bán giá 160. Cùng lấy mức giả định 10% cho mỗi khâu: thuế doanh thu là 10 + 16 = 26. Nếu áp dụng GTGT và được khấu trừ đầy đủ, nhà sản xuất nộp 10, nhà bán lẻ nộp 16 − 10 = 6, tổng cộng 16. Chênh lệch 10 và thuế suất giả định không phải số liệu thuế ở Việt Nam trước năm 1999.",
    ),
    p(
      "Add a distributor selling at 125 between the original producer and retailer. Recalculate total tax under each design. Which design produces a higher total just because the supply chain gained a stage?",
      "Thêm nhà phân phối bán giá 125 giữa nhà sản xuất và nhà bán lẻ. Tính lại tổng số thu theo hai cách. Cách nào làm tăng tổng số thu chỉ vì chuỗi có thêm một khâu?",
    ),
    p(
      "Turnover: 10 + 12.5 + 16 = 38.5. Credit VAT: 10 + (12.5 − 10) + (16 − 12.5) = 16. Only turnover tax increases here. The VAT conclusion depends on the complete credit chain.",
      "Thuế doanh thu: 10 + 12,5 + 16 = 38,5. Thuế GTGT khấu trừ: 10 + (12,5 − 10) + (16 − 12,5) = 16. Trong ví dụ, chỉ thuế doanh thu tăng. Kết quả của GTGT phụ thuộc vào việc các khâu được khấu trừ đầy đủ.",
    ),
  ),
  topic(
    "compare-tax-systems-and-read-laws",
    p(
      "Comparing tax systems and reading a tax law",
      "So sánh hệ thống thuế và cách đọc một luật thuế",
    ),
    ps(
      p(
        "Comparing two rates is not comparing two systems. Identify government level, taxable event, taxpayer, base, schedule, exclusions, relief and method of collection before comparing. An empirical comparison asks another question: total tax revenue as a percentage of GDP measures collections relative to economic output. It is not anyone's effective rate, and a gap may reflect the tax mix, social contributions, resource revenues not classified as taxes, compliance or the structure of the economy.",
        "So hai mức thuế suất không phải là so hai hệ thống thuế. Trước hết hãy xác định cấp quản lý, sự kiện chịu thuế, người nộp, căn cứ, biểu thuế, các trường hợp ngoài phạm vi, ưu đãi và cách thu. Khi phân tích số liệu, tỷ lệ thu thuế trên GDP cho biết tổng số thu so với quy mô nền kinh tế. Đó không phải thuế suất thực nộp của một người. Chênh lệch có thể do cơ cấu sắc thuế, các khoản đóng góp an sinh, nguồn thu tài nguyên không xếp vào thuế, mức tuân thủ hoặc cấu trúc kinh tế.",
      ),
      p(
        "::reading-figure tax-asia-revenue-comparison",
        "::reading-figure tax-asia-revenue-comparison",
      ),
      data,
      p(
        "The OECD includes compulsory social contributions where reported and notes partial data for Vietnam. Compare the same year and statistical series; do not attribute a difference to one rate. A legal comparison can instead follow how a business files: Vietnamese e-invoice obligations and periodic returns are distinct; Singapore's IRAS provides GST rules and returns; Australia's BAS is a reporting form that can cover GST and PAYG withholding. An invoice and a return are not interchangeable.",
        "OECD tính các khoản đóng góp an sinh bắt buộc khi có số liệu và lưu ý dữ liệu của Việt Nam chưa đầy đủ. Hãy so cùng năm, cùng bộ số liệu; không quy chênh lệch cho một mức thuế suất. Khi so về pháp luật, có thể theo chân một doanh nghiệp lúc kê khai: hóa đơn điện tử và tờ khai định kỳ ở Việt Nam là hai nghĩa vụ khác nhau; IRAS Singapore hướng dẫn về GST và tờ khai GST; BAS của Úc là biểu mẫu báo cáo có thể dùng cho cả GST và khấu trừ PAYG. Hóa đơn không thay được tờ khai.",
      ),
    ),
    ps(
      p(
        "Read a new tax using a record with nine fields: date and jurisdiction; object or taxable event; person liable; non-taxable cases; exemptions or other relief; tax base and units; rate and formula; supporting documents; payment/filing and any reconciliation. Locate the relevant article and clause, then verify amendments, effective dates, transitional rules and delegated schedules. If a required fact is missing, state which document would resolve it rather than guessing the tax rate.",
        "Khi đọc một luật thuế mới, hãy lập phiếu gồm chín mục: ngày và địa bàn áp dụng; đối tượng hoặc sự kiện chịu thuế; người nộp; trường hợp không chịu thuế; miễn thuế hoặc ưu đãi khác; căn cứ và đơn vị tính; mức thu và công thức; chứng từ; kê khai, nộp và đối chiếu nếu có. Tìm đúng điều, khoản rồi kiểm tra văn bản sửa đổi, ngày có hiệu lực, quy định chuyển tiếp và biểu thuế được giao ban hành. Nếu thiếu dữ kiện bắt buộc, nêu tài liệu cần bổ sung thay vì đoán thuế suất.",
      ),
      guide,
      link(
        "https://www.iras.gov.sg/taxes/goods-services-tax-%28gst%29/basics-of-gst/current-gst-rates",
        "IRAS, Singapore GST rates and source rules",
        "IRAS, mức và quy định GST Singapore",
      ),
      link(
        "https://www.ato.gov.au/businesses-and-organisations/preparing-lodging-and-paying/business-activity-statements-bas/pay-as-you-go-payg-withholding",
        "Australian Taxation Office, BAS and PAYG withholding",
        "Cơ quan thuế Úc, BAS và khấu trừ PAYG",
      ),
    ),
    p(
      "Korea records 25.3% and Vietnam 17.2% in the OECD's 2024 series: a gap of 8.1 percentage points. It is correct to say the measured ratio was higher in Korea. It is not correct to say a Vietnamese worker paid 17.2% PIT, or that the entire gap arose from a difference in PIT.",
      "Trong bộ số liệu OECD năm 2024, Hàn Quốc đạt 25,3% và Việt Nam 17,2%, chênh 8,1 điểm phần trăm. Có thể kết luận tỷ lệ thu thuế trên GDP được ghi nhận ở Hàn Quốc cao hơn. Không thể nói người lao động Việt Nam nộp TNCN 17,2%, cũng không thể quy toàn bộ chênh lệch cho TNCN.",
    ),
    p(
      "Thailand records 17.1% and Singapore 13.4% in the same OECD series. Calculate the gap. Then name three fields you would check before comparing the VAT/GST burden of a particular invoice in Vietnam and Singapore.",
      "Thái Lan đạt 17,1% và Singapore 13,4% trong cùng bộ số liệu OECD. Tính chênh lệch. Sau đó nêu ba thông tin cần kiểm tra trước khi so nghĩa vụ GTGT/GST của một hóa đơn cụ thể tại Việt Nam và Singapore.",
    ),
    p(
      "The gap is 3.7 percentage points. Check, for example, the transaction date, legal treatment of the specific supply and tax-exclusive base; the seller's filing status and buyer's credit entitlement may matter too. The macro ratio does not answer the invoice question.",
      "Chênh lệch là 3,7 điểm phần trăm. Có thể kiểm tra ngày giao dịch, cách xếp đúng hàng hóa hoặc dịch vụ theo luật và giá chưa thuế; tư cách kê khai của bên bán và quyền khấu trừ của bên mua cũng có thể quan trọng. Tỷ lệ vĩ mô không trả lời được câu hỏi của một hóa đơn.",
    ),
  ),
] as const;
