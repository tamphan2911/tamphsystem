import { bi as b } from "./fields";
import { proposal, type Topic } from "./model";
import { references as p } from "./papers";
import {
  disclosures,
  enterprise,
  enterpriseProfile,
  source,
  wdi,
} from "./sources";

const banking = b("Commercial banking", "Ngân hàng thương mại");
const markets = b("Capital markets", "Thị trường vốn");
export const financeTopics = [
  {
    slug: "bank-financing-by-firm-size",
    subfield: b("Credit access", "Tiếp cận tín dụng"),
    title: b(
      "How much do Vietnamese firms rely on banks to finance investment?",
      "Doanh nghiệp Việt Nam dựa vào vốn ngân hàng để đầu tư ở mức nào?",
    ),
    idea: b(
      "Compare published survey estimates by firm size and distinguish how many firms use banks from how much investment banks finance.",
      "So ước lượng khảo sát theo quy mô, phân biệt bao nhiêu doanh nghiệp dùng vốn ngân hàng với bao nhiêu vốn đầu tư do ngân hàng tài trợ.",
    ),
    question: b(
      "How large is the small–large firm gap in the reported use of bank finance for investment?",
      "Tỷ lệ dùng vốn ngân hàng để đầu tư chênh bao nhiêu giữa doanh nghiệp nhỏ và lớn?",
    ),
    objective: b(
      "Reproduce two survey indicators and explain why a financing-use gap is not a loan-rejection gap.",
      "Tái lập hai chỉ tiêu khảo sát và giải thích vì sao chênh lệch sử dụng vốn không phải chênh lệch bị từ chối vay.",
    ),
    scope: b(
      "Vietnam Enterprise Survey 2023 profile appendix, four published groups, with 1,028 interviews in the full survey. Small: 5–19 employees; medium: 20–99; large: 100+. The valid count for each indicator cannot be read from these aggregate rows.",
      "Phụ lục hồ sơ Khảo sát doanh nghiệp Việt Nam 2023, gồm bốn nhóm đã công bố; toàn khảo sát có 1.028 cuộc phỏng vấn. Nhỏ: 5–19 lao động; vừa: 20–99; lớn: từ 100. Các dòng gộp không cho biết số quan sát hợp lệ của từng chỉ tiêu.",
    ),
    sources: [
      enterpriseProfile(
        "In the appendix, under Finance, use the two rows on use of banks for investment and the bank-financed share. Use only Vietnam columns.",
        "Trong phụ lục mục Finance, dùng hai dòng về doanh nghiệp dùng vốn ngân hàng và tỷ trọng đầu tư do ngân hàng tài trợ. Chỉ dùng các cột Việt Nam.",
      ),
    ],
    model: b(
      "Subtract the small-firm percentage from the large-firm percentage separately for each indicator, using the printed estimates at one decimal.",
      "Lấy tỷ lệ nhóm lớn trừ nhóm nhỏ riêng cho từng chỉ tiêu, dùng số công bố đến một chữ số thập phân.",
    ),
    steps: [
      b(
        "Enter the four Vietnam group labels in column A of a workbook and the printed percentages in columns B and C.",
        "Nhập bốn nhóm Việt Nam ở cột A của bảng tính và hai tỷ lệ công bố vào cột B, C.",
      ),
      b(
        "With All, Small, Medium and Large in rows 2–5, use =B5-B3 and =C5-C3. Enter values as numbers like 44.4, so the formulas give percentage points directly.",
        "Với thứ tự toàn bộ, nhỏ, vừa, lớn ở dòng 2–5, dùng =B5-B3 và =C5-C3. Nhập dưới dạng số như 44,4 để công thức trả thẳng điểm phần trăm.",
      ),
    ],
    output: {
      status: "worked",
      result: b(
        "Large firms were 27.0 percentage points more likely than small firms to use banks to finance investment in the published estimates (44.4% minus 17.4%). The difference in the second indicator was 19.5 points.",
        "Theo ước lượng đã công bố, tỷ lệ dùng vốn ngân hàng để đầu tư ở nhóm lớn cao hơn nhóm nhỏ 27,0 điểm phần trăm (44,4% trừ 17,4%). Chỉ tiêu thứ hai chênh 19,5 điểm.",
      ),
      table: {
        columns: [
          b("Firm size", "Quy mô"),
          b("Firms using banks (%)", "Doanh nghiệp dùng vốn ngân hàng (%)"),
          b(
            "Investment financed by banks (%)",
            "Đầu tư do ngân hàng tài trợ (%)",
          ),
        ],
        rows: [
          [b("All", "Toàn bộ"), b("29.2", "29,2"), b("15.7", "15,7")],
          [b("Small", "Nhỏ"), b("17.4", "17,4"), b("8.1", "8,1")],
          [b("Medium", "Vừa"), b("34.9", "34,9"), b("18.6", "18,6")],
          [b("Large", "Lớn"), b("44.4", "44,4"), b("27.6", "27,6")],
        ],
      },
    },
    conclusion: b(
      "Bank use and the bank-financed investment share both rise across the published size groups. The natural extension is to examine demand, applications and approvals separately in the microdata.",
      "Cả tỷ lệ dùng ngân hàng và tỷ trọng đầu tư do ngân hàng tài trợ đều tăng theo nhóm quy mô. Có thể mở rộng bằng dữ liệu vi mô để tách nhu cầu, nộp hồ sơ và phê duyệt.",
    ),
    limit: b(
      "The source table does not show sampling uncertainty here. Industry mix and demand may differ by size; the gaps are not rejection rates or causal effects.",
      "Bảng nguồn không thể hiện độ bất định lấy mẫu tại đây. Cơ cấu ngành và nhu cầu vốn có thể khác theo quy mô; các chênh lệch không phải tỷ lệ bị từ chối hay tác động nhân quả.",
    ),
    papers: [p.constraints, p.formalCredit],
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
    subfield: b("Credit access", "Tiếp cận tín dụng"),
    title: b(
      "Which Vietnamese firms face barriers to formal credit?",
      "Doanh nghiệp Việt Nam nào gặp trở ngại khi tiếp cận vốn chính thức?",
    ),
    idea: b(
      "Separate firms that do not need credit from firms that want it but do not apply.",
      "Tách doanh nghiệp không cần vốn vay khỏi doanh nghiệp có nhu cầu nhưng không nộp hồ sơ.",
    ),
    question: b(
      "How do reported application, discouragement and rejection rates vary with firm size?",
      "Tỷ lệ nộp hồ sơ, thôi không nộp vì trở ngại và bị từ chối khác nhau thế nào theo quy mô?",
    ),
    objective: b(
      "Identify which stage accounts for the largest observed gap across firm-size groups.",
      "Xác định bước nào tạo ra chênh lệch quan sát lớn nhất giữa các nhóm quy mô.",
    ),
    scope: b(
      "Vietnam Enterprise Survey 2023, one row per responding establishment. Use the survey definitions and eligible subsamples, not all Vietnamese businesses.",
      "Khảo sát doanh nghiệp Việt Nam 2023, một dòng cho mỗi cơ sở trả lời. Dùng định nghĩa và mẫu đủ điều kiện của khảo sát, không suy rộng sang mọi doanh nghiệp tại Việt Nam.",
    ),
    sources: [
      enterprise(
        "Download the questionnaire and request microdata to check application, outcome, and reasons for not applying.",
        "Tải bảng hỏi và làm thủ tục lấy dữ liệu vi mô để kiểm tra hồ sơ, kết quả và lý do không nộp.",
      ),
      wdi(
        "Use country aggregates only as context, not as firm-level inputs.",
        "Chỉ dùng số liệu gộp cấp quốc gia làm bối cảnh, không ghép làm dữ liệu cấp doanh nghiệp.",
      ),
    ],
    model: b(
      "Survey-weighted sequential rates, followed by a logit or linear probability model with sector and region controls. Use an eligible denominator at each stage.",
      "Tính tỷ lệ theo từng bước có trọng số khảo sát, rồi dùng logit hoặc mô hình xác suất tuyến tính kiểm soát ngành và vùng. Dùng mẫu số đủ điều kiện riêng cho mỗi bước.",
    ),
    steps: [
      b(
        "Map skip patterns and separate missing answers from non-applicants.",
        "Đọc luồng nhảy câu, tách phản hồi thiếu khỏi trường hợp không nộp.",
      ),
      b(
        "Report unweighted counts and weighted percentages for every stage by size.",
        "Báo số đếm chưa gán trọng số và tỷ lệ có trọng số từng bước theo quy mô.",
      ),
    ],
    output: proposal(
      b(
        "A credit-access flow table with stage-specific denominators and an adjusted comparison by size.",
        "Bảng luồng tiếp cận tín dụng có mẫu số từng bước và phép so đã điều chỉnh theo quy mô.",
      ),
    ),
    conclusion: b(
      "Describe whether the gap is mostly in application, rejection, or self-reported reasons; avoid calling all non-borrowers constrained.",
      "Mô tả chênh lệch chủ yếu xảy ra lúc nộp, lúc xét duyệt hay trong lý do doanh nghiệp nêu; không coi tất cả trường hợp không vay là bị hạn chế.",
    ),
    limit: b(
      "Self-reported barriers are not bank underwriting records. The survey excludes informal firms and establishments outside its scope.",
      "Trở ngại do doanh nghiệp tự báo không phải hồ sơ thẩm định của ngân hàng. Khảo sát không gồm cơ sở phi chính thức và cơ sở ngoài phạm vi mẫu.",
    ),
    papers: [p.formalCredit, p.constraints],
  },
] satisfies readonly Topic[];
