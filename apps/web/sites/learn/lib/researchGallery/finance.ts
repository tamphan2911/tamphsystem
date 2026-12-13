import { bi as b } from "./fields";
import { proposal, type Topic } from "./model";
import { references as p } from "./papers";
import {
  disclosures,
  source,
  wdi,
} from "./sources";

const banking = b("Commercial banking", "Ngân hàng thương mại");
const markets = b("Capital markets", "Thị trường vốn");
export const financeTopics = [
  {
    slug: "bank-financing-by-firm-size",
    subfield: b("Bank credit and deposits", "Tín dụng và huy động vốn"),
    title: b("Vietnam's credit and funding growth, 2019–2023", "Tăng trưởng tín dụng và huy động vốn tại Việt Nam, 2019–2023"),
    idea: b("Use published banking figures to compare growth in outstanding credit with growth in funds raised by credit institutions.", "Dùng số liệu đã công bố để so tốc độ tăng dư nợ tín dụng với tốc độ tăng vốn huy động của các tổ chức tín dụng."),
    question: b("When did credit grow faster than funding, and by how many percentage points?", "Tín dụng tăng nhanh hơn huy động vốn vào những năm nào và chênh bao nhiêu điểm phần trăm?"),
    objective: b("Distinguish a gap between growth rates from a gap between the underlying balance levels.", "Phân biệt chênh lệch giữa hai tốc độ tăng với chênh lệch giữa hai số dư."),
    scope: b("Vietnamese credit institutions, five calendar years. Use the reported year-on-year rates in Figure 15 of the ADB report; the underlying source is the State Bank of Vietnam.", "Các tổ chức tín dụng Việt Nam trong 5 năm. Lấy tốc độ tăng so với năm trước ở Hình 15 của báo cáo ADB; nguồn số liệu gốc là Ngân hàng Nhà nước Việt Nam."),
    sources: [
      source(
        "ADB, Viet Nam’s Financial Markets (Figure 15)",
        "https://www.adb.org/sites/default/files/publication/1032456/viet-nam-financial-markets-2023-outlook-2024.pdf#page=37",
        "public",
        "Use the two growth series from the same chart and publication vintage.",
        "Lấy cả hai chuỗi tốc độ tăng từ cùng biểu đồ và cùng bản công bố.",
      ),
    ],
    model: b("Subtract the funding growth rate from the credit growth rate for each year.", "Lấy tốc độ tăng tín dụng trừ tốc độ tăng vốn huy động cho từng năm."),
    steps: [
      b("Enter the two rates as reported, retaining the precision shown in the source.", "Nhập hai tốc độ tăng theo đúng số chữ số trong nguồn."),
      b("In Excel enter =C2-B2 and fill down; with the rates entered as numbers such as 14.18, the difference is in percentage points.", "Trong Excel nhập =C2-B2 rồi kéo xuống. Nếu nhập tốc độ tăng dưới dạng số như 14,18, chênh lệch tính bằng điểm phần trăm."),
      b("Compare the largest positive and negative gaps and explain what a negative sign means.", "So năm có chênh lệch dương lớn nhất và năm có chênh lệch âm lớn nhất; giải thích ý nghĩa của dấu âm."),
    ],
    output: {
      status: "worked",
      result: b("Credit growth exceeded funding growth in 2021–2023. The largest gap was 6.18 percentage points in 2022; it narrowed to 0.58 in 2023.", "Tín dụng tăng nhanh hơn huy động vốn trong giai đoạn 2021–2023. Chênh lệch lớn nhất là 6,18 điểm phần trăm năm 2022, rồi giảm còn 0,58 điểm năm 2023."),
      table: {
        columns: [b("Year", "Năm"), b("Funding growth (%)", "Tăng vốn huy động (%)"), b("Credit growth (%)", "Tăng tín dụng (%)"), b("Gap (pp)", "Chênh lệch (điểm %)")],
        rows: [
          [b("2019", "2019"), b("14.10", "14,10"), b("13.70", "13,70"), b("-0.40", "-0,40")],
          [b("2020", "2020"), b("13.00", "13,00"), b("12.10", "12,10"), b("-0.90", "-0,90")],
          [b("2021", "2021"), b("9.20", "9,20"), b("13.60", "13,60"), b("4.40", "4,40")],
          [b("2022", "2022"), b("8.00", "8,00"), b("14.18", "14,18"), b("6.18", "6,18")],
          [b("2023", "2023"), b("13.20", "13,20"), b("13.78", "13,78"), b("0.58", "0,58")],
        ],
      },
    },
    conclusion: b("State which series grew faster and how the gap changed from one year to the next.", "Nêu chuỗi nào tăng nhanh hơn và chênh lệch thay đổi thế nào qua từng năm."),
    limit: b("The figures are system aggregates. They do not identify individual banks, funding shortages, firm-size differences or causal effects.", "Đây là số liệu tổng hợp toàn hệ thống. Không thể dùng để xác định ngân hàng nào thiếu vốn, so sánh theo quy mô doanh nghiệp hay suy ra quan hệ nhân quả."),
    papers: [p.vietnamLoanGrowth],
  },
  {
    slug: "bank-funding-and-loan-growth",
    subfield: banking,
    title: b(
      "Does funding structure change how Vietnamese banks lend?",
      "Cơ cấu nguồn vốn có làm thay đổi cách ngân hàng Việt Nam cho vay?",
    ),
    idea: b(
      "Compare loan growth after policy-rate changes at banks with different reliance on customer deposits.",
      "So sánh tăng trưởng tín dụng sau các lần đổi lãi suất điều hành giữa ngân hàng phụ thuộc vào tiền gửi khách hàng ở các mức khác nhau.",
    ),
    question: b(
      "Following a policy tightening, do banks with a smaller pre-existing deposit share report weaker loan growth?",
      "Sau khi chính sách thắt chặt, các ngân hàng có tỷ trọng tiền gửi thấp từ trước có ghi nhận tăng trưởng tín dụng yếu hơn không?",
    ),
    objective: b(
      "Estimate how lending responses differ by prior funding structure rather than estimating a national policy multiplier.",
      "Ước lượng sự khác nhau trong phản ứng tín dụng theo cơ cấu vốn ban đầu, không nhằm tính số nhân chính sách cho cả nước.",
    ),
    scope: b(
      "Proposed bank-quarter panel for 2015–2024: consistently reported consolidated loans and deposits, in billion VND. Use stable bank IDs, date policy decisions and handle mergers explicitly.",
      "Dự kiến dữ liệu ngân hàng theo quý 2015–2024: dư nợ và tiền gửi hợp nhất được báo cáo nhất quán, đơn vị tỷ đồng. Dùng mã ngân hàng ổn định, xác định ngày quyết định chính sách và xử lý rõ trường hợp sáp nhập.",
    ),
    sources: [
      disclosures(
        "Collect quarterly consolidated bank statements and check bank reporting archives for gaps.",
        "Thu báo cáo tài chính hợp nhất quý của ngân hàng, đối chiếu kho báo cáo từng ngân hàng khi thiếu.",
      ),
      source(
        "IMF dissemination metadata: Vietnam interest rates",
        "https://dsbb.imf.org/egdds/dqaf-base/country/VNM/category/INR00",
        "public",
        "Use the metadata to select a consistent rate and verify dated SBV policy decisions separately.",
        "Dùng mô tả dữ liệu để chọn chuỗi lãi suất nhất quán và xác minh riêng ngày quyết định của Ngân hàng Nhà nước.",
      ),
    ],
    model: b(
      "Bank and quarter fixed effects with a policy-change × pre-period deposit-share interaction. Quarter effects absorb the common national rate change, leaving a differential response.",
      "Hồi quy hiệu ứng cố định theo ngân hàng và quý, với tương tác giữa thay đổi lãi suất và tỷ trọng tiền gửi trước kỳ. Hiệu ứng quý hấp thụ thay đổi lãi suất chung; hệ số tương tác cho biết mức phản ứng chênh lệch.",
    ),
    steps: [
      b(
        "Build an issuer-date dictionary and reconcile loans with the prior report.",
        "Lập danh mục ngân hàng và ngày, đối chiếu dư nợ với báo cáo liền trước.",
      ),
      b(
        "Lag the funding measure and test different tightening windows and pre-period trends.",
        "Dùng cơ cấu vốn kỳ trước; thử các cửa sổ thắt chặt khác nhau và kiểm tra xu hướng trước đó.",
      ),
      b(
        "Report clustered uncertainty and a sensitivity check for the number of banks.",
        "Báo độ bất định theo cụm ngân hàng và kiểm tra độ nhạy với số ngân hàng trong mẫu.",
      ),
    ],
    output: proposal(
      b(
        "Coefficient plot of differential loan growth with confidence intervals and coverage by quarter.",
        "Biểu đồ hệ số chênh lệch tăng trưởng tín dụng kèm khoảng tin cậy và số quan sát theo quý.",
      ),
    ),
    conclusion: b(
      "Report whether the differential is distinguishable from zero and how sensitive it is to the policy period and funding definition.",
      "Nêu có phân biệt được chênh lệch với 0 không và kết luận nhạy thế nào với giai đoạn chính sách và định nghĩa nguồn vốn.",
    ),
    limit: b(
      "Loan demand may vary across banks and policy changes react to the economy. The interaction does not by itself identify credit supply or a causal national effect.",
      "Cầu tín dụng có thể khác giữa các ngân hàng, còn chính sách phản ứng với nền kinh tế. Chỉ riêng hệ số tương tác chưa xác định được cung tín dụng hay tác động nhân quả trên cả nước.",
    ),
    papers: [p.bankLending, p.bankTransmission],
  },
  {
    slug: "bank-efficiency-benchmarks",
    subfield: banking,
    title: b(
      "Do bank efficiency rankings survive a change in measurement?",
      "Thứ hạng hiệu quả ngân hàng có giữ nguyên khi đổi cách đo?",
    ),
    idea: b(
      "Compare a transparent cost-to-income ratio with a multi-input efficiency frontier.",
      "So sánh tỷ lệ chi phí trên thu nhập dễ kiểm tra với đường biên hiệu quả dùng nhiều đầu vào.",
    ),
    question: b(
      "Which Vietnamese banks move most when the model switches from a cost ratio to an intermediation model?",
      "Ngân hàng Việt Nam nào đổi hạng nhiều nhất khi chuyển từ tỷ lệ chi phí sang mô hình trung gian tài chính?",
    ),
    objective: b(
      "Separate stable patterns from rankings driven by definitions, sample membership and scale.",
      "Tách mẫu hình ổn định khỏi thứ hạng phụ thuộc định nghĩa, mẫu và quy mô.",
    ),
    scope: b(
      "Target bank-year records for 2018–2024. Record operating expenses, deposits, loans and income from consistently consolidated statements.",
      "Dự kiến dữ liệu ngân hàng theo năm 2018–2024. Ghi chi phí hoạt động, tiền gửi, dư nợ và thu nhập từ báo cáo hợp nhất có cách trình bày nhất quán.",
    ),
    sources: [
      disclosures(
        "Use audited annual statements and record changes in consolidation or reporting definitions.",
        "Dùng báo cáo đã kiểm toán và lưu thay đổi về phạm vi hợp nhất hoặc định nghĩa.",
      ),
    ],
    model: b(
      "Start with operating expenses divided by operating income for positive denominators. If the sample is large enough, compare input-oriented DEA under constant and variable returns to scale.",
      "Bắt đầu bằng chi phí hoạt động chia thu nhập hoạt động khi mẫu số dương. Nếu mẫu đủ lớn, so phân tích bao dữ liệu định hướng đầu vào theo hiệu suất không đổi và thay đổi theo quy mô.",
    ),
    steps: [
      b(
        "Harmonize units and check unusual or nonpositive inputs before any ranking.",
        "Chuẩn hóa đơn vị và kiểm tra đầu vào bất thường hoặc không dương trước khi xếp hạng.",
      ),
      b(
        "Compare within-year ranks and rerun after removing one influential frontier bank.",
        "So thứ hạng trong cùng năm và tính lại khi bỏ một ngân hàng có ảnh hưởng lớn trên đường biên.",
      ),
    ],
    output: proposal(
      b(
        "A ranked comparison with signed rank changes and a robustness table.",
        "Bảng so thứ hạng, mức và chiều thay đổi cùng bảng kiểm tra độ vững.",
      ),
    ),
    conclusion: b(
      "Identify which banks look similar across specifications and which should not be ranked confidently.",
      "Chỉ ra ngân hàng giữ vị trí tương tự qua các cách đo và ngân hàng chưa đủ căn cứ xếp hạng.",
    ),
    limit: b(
      "DEA measures relative efficiency in the chosen sample. It is not a rating of bank safety and is sensitive to atypical banks and accounting choices.",
      "Phân tích bao dữ liệu đo hiệu quả tương đối trong mẫu, không phải xếp hạng an toàn. Kết quả nhạy với ngân hàng khác biệt và lựa chọn kế toán.",
    ),
    papers: [p.bankEfficiency, p.efficiencyMethods],
  },
  {
    slug: "liquidity-and-stock-returns",
    subfield: markets,
    title: b(
      "Is there a liquidity premium in Vietnamese equities?",
      "Cổ phiếu Việt Nam kém thanh khoản có đem lại phần bù sinh lợi?",
    ),
    idea: b(
      "Measure how next-month returns differ between liquid and illiquid shares on HOSE and HNX.",
      "Đo chênh lệch tỷ suất sinh lợi tháng sau giữa cổ phiếu thanh khoản cao và thấp trên HOSE, HNX.",
    ),
    question: b(
      "Does the return spread survive size controls and plausible round-trip costs?",
      "Chênh lệch tỷ suất sinh lợi còn lại không sau khi xét quy mô và chi phí mua bán hợp lý?",
    ),
    objective: b(
      "Distinguish an asset-pricing pattern from an implementable strategy.",
      "Phân biệt quy luật định giá với chiến lược có thể thực hiện.",
    ),
    scope: b(
      "Target daily stock records, 2016–2024, with adjusted prices, turnover, market capitalization, listing dates and delistings. Keep nontrading days distinct from missing records.",
      "Dự kiến dữ liệu cổ phiếu hằng ngày 2016–2024 gồm giá điều chỉnh, giá trị giao dịch, vốn hóa, ngày niêm yết và hủy niêm yết. Tách ngày không có giao dịch khỏi ngày thiếu dữ liệu.",
    ),
    sources: [
      source(
        "SSI FastConnect market-data documentation",
        "https://guide.ssi.com.vn/ssi-products/fastconnect-data/api-specs",
        "license",
        "Verify access and historical coverage of both exchanges; audit corporate actions and delisted securities. No vendor files are bundled.",
        "Xác minh quyền truy cập và độ phủ lịch sử cả hai sàn; kiểm tra sự kiện doanh nghiệp và mã hủy niêm yết. Không đính kèm dữ liệu của nhà cung cấp.",
      ),
    ],
    model: b(
      "Sort monthly on lagged turnover or Amihud illiquidity, compare value-weighted returns and repeat within size groups. Use time-series uncertainty estimates suited to autocorrelation.",
      "Chia danh mục theo vòng quay hoặc độ kém thanh khoản Amihud từ kỳ trước, so tỷ suất theo trọng số vốn hóa và làm lại theo nhóm quy mô. Dùng sai số phù hợp với tự tương quan.",
    ),
    steps: [
      b(
        "Align measurement and holding months with no look-ahead, and record the coverage of delisted shares.",
        "Tách tháng đo và tháng nắm giữ để không dùng dữ liệu tương lai, ghi độ phủ cổ phiếu đã hủy niêm yết.",
      ),
      b(
        "Recalculate under alternate weighting, smaller-stock exclusions and fee/slippage assumptions.",
        "Tính lại với trọng số khác, loại cổ phiếu vốn hóa rất nhỏ và đổi giả định phí, trượt giá.",
      ),
    ],
    output: proposal(
      b(
        "Monthly spreads before and after assumed costs, with gross returns and portfolio turnover shown separately.",
        "Chênh lệch theo tháng trước và sau chi phí giả định, trình bày riêng lợi nhuận gộp và vòng quay danh mục.",
      ),
    ),
    conclusion: b(
      "If the net spread is unstable or small, report it even if the gross spread appears positive.",
      "Nếu chênh lệch ròng thiếu ổn định hoặc nhỏ, vẫn báo rõ dù chênh lệch gộp dương.",
    ),
    limit: b(
      "A paper portfolio may be infeasible to trade, especially on the illiquid side. This is research, not investment advice.",
      "Danh mục mô phỏng có thể khó giao dịch thật, nhất là phía kém thanh khoản. Đây là đề tài nghiên cứu, không phải khuyến nghị đầu tư.",
    ),
    papers: [p.factors, p.liquidity],
  },
  {
    slug: "small-firm-credit-constraints",
    subfield: b("Firm lending", "Tín dụng doanh nghiệp"),
    title: b("Do smaller firms lose more credit when a bank faces tighter capital requirements?", "Doanh nghiệp nhỏ có bị giảm tín dụng nhiều hơn khi ngân hàng phải đáp ứng yêu cầu vốn chặt hơn?"),
    idea: b("Use de-identified loan records rather than business questionnaires to measure actual credit supply.", "Dùng hồ sơ cho vay đã loại thông tin nhận dạng để đo tín dụng thực cấp thay vì hỏi ý kiến doanh nghiệp."),
    question: b("After a documented capital requirement change, do smaller firms receive less credit from affected banks than from their other lenders?", "Sau một thay đổi yêu cầu vốn có mốc rõ ràng, doanh nghiệp nhỏ có nhận ít tín dụng hơn từ ngân hàng bị tác động so với các ngân hàng khác đang cho cùng doanh nghiệp vay hay không?"),
    objective: b("Separate changes in lenders' willingness to supply credit from changes in the firms' demand for borrowing.", "Phân biệt việc ngân hàng điều chỉnh lượng vốn sẵn sàng cho vay với thay đổi nhu cầu vay của doanh nghiệp."),
    scope: b("Proposed Vietnamese firm–lender panel with loan balances or new commitments, dated supervisory changes and firm-size indicators from administrative records.", "Dự kiến bảng doanh nghiệp–ngân hàng ở Việt Nam, gồm dư nợ hoặc cam kết cấp tín dụng mới, ngày thay đổi yêu cầu giám sát và chỉ tiêu quy mô từ hồ sơ hành chính."),
    sources: [
      source(
        "Loan-register study and reference design",
        "https://doi.org/10.1016/j.jcorpfin.2019.101518",
        "request",
        "The paper uses Belgian records; request a permitted Vietnamese extract from a lender or supervisory partner.",
        "Bài báo dùng hồ sơ của Bỉ; cần xin trích xuất được cấp phép từ ngân hàng hoặc cơ quan giám sát ở Việt Nam.",
      ),
    ],
    model: b("If several banks lend to the same firm and dates overlap, compare affected and less affected lenders within each borrower and reporting period.", "Nếu một doanh nghiệp vay nhiều ngân hàng và các kỳ trùng nhau, so ngân hàng chịu tác động mạnh và nhẹ hơn trong cùng doanh nghiệp và kỳ báo cáo."),
    steps: [
      b("Verify the actual effective date and which banks were exposed. Do not infer exposure from reported lending changes.", "Xác minh ngày hiệu lực và ngân hàng nào chịu tác động. Không suy ngược mức tác động từ biến động cho vay."),
      b("Define firm size before the change. Report new commitments separately from drawn balances.", "Xác định quy mô doanh nghiệp trước thay đổi. Báo cáo cam kết cấp tín dụng mới riêng với dư nợ đã giải ngân."),
      b("Check pre-event trends and repeat the comparison at placebo dates.", "Kiểm tra xu hướng trước sự kiện và lặp lại phép so sánh với các mốc giả định."),
    ],
    output: proposal(b("A table by firm size and lender exposure, or a clearly labeled design if records cannot be obtained.", "Bảng kết quả theo quy mô doanh nghiệp và mức tác động lên ngân hàng, hoặc đề cương ghi rõ là dự kiến nếu không xin được dữ liệu.")),
    conclusion: b("Distinguish substitution toward another bank from a reduction in total credit to the firm.", "Phân biệt chuyển sang vay ngân hàng khác với tổng tín dụng doanh nghiệp nhận được giảm."),
    limit: b("Credit records may omit rejected applications and do not represent necessarily informal firms. An unmatched comparison cannot isolate supply.", "Hồ sơ tín dụng có thể thiếu hồ sơ bị từ chối và không nhất thiết đại diện cho cơ sở phi chính thức. So sánh không ghép theo người vay không tách được tác động lên nguồn cung."),
    papers: [p.capitalCredit],
  },
] satisfies readonly Topic[];
