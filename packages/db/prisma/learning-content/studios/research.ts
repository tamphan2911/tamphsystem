import { pair as p, topic as t, type Studio } from "./model";
import { journalSources } from "../research-methods/journals";

type Case = [string, string, number, number, number];
type Labels = Parameters<typeof t>[3];
function research(
  id: string,
  en: string,
  vi: string,
  definition: ReturnType<typeof p>,
  labels: Labels,
  labelsVi: Labels,
  rule: ReturnType<typeof p>,
  [a, b, c]: [Case, Case, Case],
  note: ReturnType<typeof p>,
  calculate: Studio["calculate"],
  transfer: ReturnType<typeof p>,
): Studio {
  const scenario = ([en, vi, a, b, c]: Case) => [p(en, vi), [a, b, c]] as const;
  return {
    ...t(
      `research-${id}`,
      p(en, vi),
      definition,
      labels,
      labelsVi,
      rule,
      [scenario(a), scenario(b), scenario(c)],
      note,
      calculate,
    ),
    transfer,
  };
}

export const researchStudios = [
  [
    research(
      "unit",
      "Specify the unit of analysis",
      "Xác định đơn vị phân tích",
      p(
        "A unit of analysis is the entity your claim is about. A bank-month data file may have many rows for the same bank, so a bank-level conclusion cannot treat each row as a new institution.",
        "Đơn vị phân tích là thực thể mà kết luận hướng tới. Tệp ngân hàng-tháng có nhiều hàng cùng ngân hàng, nên kết luận cấp ngân hàng không thể coi mỗi hàng là một tổ chức mới.",
      ),
      [
        "Banks in panel",
        "Months per bank",
        "Unrelated branch files",
        "Expected bank-month rows",
      ],
      [
        "Ngân hàng trong bảng",
        "Số tháng mỗi ngân hàng",
        "Tệp chi nhánh không liên quan",
        "Số hàng ngân hàng-tháng kỳ vọng",
      ],
      p(
        "For a balanced panel, multiply the number of banks by the number of months. Ignore branch-level files.",
        "Với bảng cân bằng, nhân số ngân hàng với số tháng. Không dùng tệp cấp chi nhánh.",
      ),
      [
        ["Year of branch reporting", "Một năm báo cáo", 12, 12, 66],
        ["Longer observation window", "Cửa sổ dài hơn", 12, 18, 66],
        ["Regional study", "Nghiên cứu vùng", 9, 8, 44],
      ],
      p(
        "More months yield more rows, but not necessarily more independent units. Identify the bank and the month in your codebook.",
        "Nhiều tháng tạo nhiều hàng, không nhất thiết nhiều đơn vị độc lập. Ghi rõ ngân hàng và tháng trong sổ mã.",
      ),
      (a, b) => a * b,
      p(
        "Write your proposal question twice, once at customer level and once at bank level. List a suitable outcome and data source for each.",
        "Viết câu hỏi đề cương ở cấp khách hàng rồi cấp ngân hàng. Liệt kê kết cục và nguồn phù hợp cho từng câu.",
      ),
    ),
    research(
      "scope",
      "Narrow a question without changing its meaning",
      "Thu hẹp câu hỏi mà không đổi ý nghĩa",
      p(
        "An answerable question states population, period, and outcome. Narrowing its scope can make data collection feasible; changing the outcome instead makes it a different question.",
        "Câu hỏi trả lời được nêu quần thể, giai đoạn và kết cục. Thu hẹp phạm vi giúp thu thập khả thi; đổi kết cục thì đổi câu hỏi.",
      ),
      [
        "Eligible districts",
        "Excluded before data access",
        "Excluded after documented feasibility check",
        "Districts still in scope",
      ],
      [
        "Quận đủ điều kiện",
        "Loại trước khi tiếp cận dữ liệu",
        "Loại sau kiểm tra khả thi có ghi nhận",
        "Quận còn trong phạm vi",
      ],
      p(
        "Subtract the two disjoint exclusions from the eligible frame.",
        "Trừ hai nhóm loại không trùng nhau khỏi khung đủ điều kiện.",
      ),
      [
        ["Feasible district plan", "Phương án quận khả thi", 18, 4, 3],
        ["More permissions obtained", "Có thêm quyền tiếp cận", 18, 4, 1],
        ["Narrower pilot", "Thí điểm hẹp hơn", 13, 2, 6],
      ],
      p(
        "Do not choose exclusions after looking at which results are favorable. Log the reasons and dates.",
        "Không chọn loại sau khi xem kết quả nào thuận. Ghi lý do và ngày.",
      ),
      (a, b, c) => a - b - c,
      p(
        "Draft an inclusion statement, identify a tempting but unjustified exclusion, and explain why you would reject it.",
        "Soạn điều kiện đưa vào, nêu một loại trừ hấp dẫn nhưng thiếu căn cứ và lý do bác bỏ.",
      ),
    ),
  ],
  [
    research(
      "attrition",
      "Measure attrition before interpreting a follow-up",
      "Đo mất theo dõi trước khi diễn giải",
      p(
        "Attrition is loss after enrollment into a study. If loss relates to outcomes or differs across groups, comparisons among those retained can be biased.",
        "Mất theo dõi xảy ra sau khi vào nghiên cứu. Nếu mất liên quan kết cục hoặc khác giữa nhóm, so sánh người còn lại có thể sai lệch.",
      ),
      [
        "Enrolled at baseline",
        "Lost before follow-up",
        "Excluded before enrollment",
        "Attrition (%)",
      ],
      [
        "Đã vào ở ban đầu",
        "Mất trước tái đo",
        "Loại trước tuyển vào",
        "Mất theo dõi (%)",
      ],
      p(
        "Divide those lost after enrollment by the enrolled baseline count. Multiply by 100; do not add pre-enrollment exclusions.",
        "Chia mất sau tuyển cho số đã vào ban đầu. Nhân 100; không cộng loại trước tuyển.",
      ),
      [
        ["High retention", "Giữ mẫu tốt", 120, 12, 30],
        ["Unequal loss", "Mất nhiều hơn", 120, 36, 30],
        ["Smaller follow-up", "Tái đo nhỏ hơn", 75, 15, 20],
      ],
      p(
        "Compare baseline characteristics for retained and lost participants; report the reasons known and unknown.",
        "So đặc điểm ban đầu của người còn và mất. Báo lý do đã biết và chưa biết.",
      ),
      (a, b) => (100 * b) / a,
      p(
        "Add a participant flow to your design. Specify when a record is missing and one sensitivity comparison.",
        "Thêm luồng người tham gia vào thiết kế. Nêu khi nào một bản ghi bị thiếu và một so sánh độ nhạy.",
      ),
    ),
    research(
      "overlap",
      "Check overlap before comparing groups",
      "Kiểm tra vùng chồng lấp trước khi so nhóm",
      p(
        "Overlap means comparable units from each group exist over the covariate values being compared. A loan program applied only to one risk category has weak support for across-category causal comparisons.",
        "Chồng lấp nghĩa là có đơn vị tương đương của mỗi nhóm tại vùng giá trị biến so sánh. Chương trình vay chỉ áp dụng một hạng rủi ro ít có cơ sở cho so nhân quả xuyên hạng.",
      ),
      [
        "Eligible treated units",
        "Treated units without comparators",
        "Comparator-group size",
        "Treated units in overlap",
      ],
      [
        "Đơn vị can thiệp đủ điều kiện",
        "Can thiệp thiếu đối chứng",
        "Cỡ nhóm so sánh",
        "Đơn vị can thiệp trong vùng chồng lấp",
      ],
      p(
        "Subtract treated units without comparators from the treated count. The control count alone does not tell you which treated units overlap.",
        "Trừ số can thiệp thiếu đối chứng khỏi tổng can thiệp. Chỉ cỡ nhóm đối chứng không cho biết đơn vị nào chồng lấp.",
      ),
      [
        ["Good support", "Chồng lấp tốt", 80, 9, 120],
        ["Controls all in one segment", "Đối chứng tập trung", 80, 49, 120],
        ["Pilot site", "Điểm thí điểm", 35, 12, 52],
      ],
      p(
        "Restricting to common support changes the population your conclusion applies to. It does not eliminate all unmeasured confounding.",
        "Giới hạn vùng chồng lấp đổi quần thể mà kết luận áp dụng. Không loại hết yếu tố nhiễu chưa đo.",
      ),
      (a, b) => a - b,
      p(
        "Sketch one covariate distribution for each group. Shade where comparison is feasible and rewrite your target population.",
        "Vẽ phân bố một biến cho hai nhóm. Tô vùng so sánh được rồi viết lại quần thể đích.",
      ),
    ),
  ],
  [
    research(
      "search-union",
      "Use OR across overlapping search terms",
      "Dùng OR giữa các từ khóa chồng lấp",
      p(
        "OR broadens the set of records within one concept. A record can match several synonyms, so adding hit counts double-counts the overlap.",
        "OR mở rộng tập kết quả trong một khái niệm. Một bản ghi có thể khớp nhiều từ đồng nghĩa nên cộng số lượt sẽ đếm trùng.",
      ),
      [
        "Hits for term A",
        "Hits for term B",
        "Hits found by both",
        "Unique hits for A OR B",
      ],
      [
        "Kết quả từ A",
        "Kết quả từ B",
        "Khớp cả hai từ",
        "Kết quả phân biệt A OR B",
      ],
      p(
        "Add the two hit counts and subtract hits counted in both, on the same database snapshot.",
        "Cộng hai số kết quả rồi trừ phần được đếm ở cả hai, trên cùng ảnh chụp cơ sở dữ liệu.",
      ),
      [
        ["Overlapping synonyms", "Đồng nghĩa trùng", 120, 75, 40],
        [
          "Different wording reaches more papers",
          "Cách gọi khác tìm được thêm",
          120,
          75,
          10,
        ],
        ["Bilingual search", "Tìm song ngữ", 92, 50, 17],
      ],
      p(
        "In a real search, the displayed hit counts may be estimated. Save your exact query and export date rather than treating estimates as an audit trail.",
        "Trong tìm thật, số kết quả hiển thị có thể ước tính. Lưu truy vấn đúng và ngày xuất thay vì coi ước tính là dấu vết kiểm toán.",
      ),
      (a, b, c) => a + b - c,
      p(
        "Write one OR block for digital credit and one for financial inclusion, then join the blocks with AND. Log field restrictions.",
        "Viết một cụm OR cho tín dụng số và một cụm cho tài chính toàn diện, rồi nối cụm bằng AND. Ghi trường tìm kiếm.",
      ),
    ),
    research(
      "screen-yield",
      "Diagnose search precision with a screened sample",
      "Chẩn đoán độ chính xác tìm kiếm qua mẫu sàng lọc",
      p(
        "Screened precision is the share of inspected results that meet eligibility rules. It does not measure recall unless you know the relevant records your search missed.",
        "Độ chính xác sàng lọc là tỷ lệ kết quả đã xem đạt tiêu chí. Không đo độ bao phủ nếu chưa biết tài liệu liên quan bị bỏ lỡ.",
      ),
      [
        "Screened records",
        "Eligible among screened",
        "Unscreened hits",
        "Screened precision (%)",
      ],
      [
        "Tài liệu đã sàng lọc",
        "Đủ tiêu chí trong số đã đọc",
        "Kết quả chưa sàng lọc",
        "Độ chính xác sàng lọc (%)",
      ],
      p(
        "Divide eligible records by screened records and multiply by 100. Do not count unscreened records as failures.",
        "Chia số đủ tiêu chí cho số đã sàng lọc rồi nhân 100. Không tính hồ sơ chưa đọc là thất bại.",
      ),
      [
        ["Broad sample", "Mẫu tìm rộng", 50, 15, 240],
        ["Narrower terms", "Từ khóa hẹp", 50, 29, 120],
        ["Small blinded sample", "Mẫu nhỏ làm mù", 24, 9, 86],
      ],
      p(
        "High precision can come at the cost of missing an important strand of the literature. Test known relevant papers as a separate check.",
        "Độ chính xác cao có thể làm sót một nhánh tài liệu. Thử với các bài liên quan đã biết như kiểm tra riêng.",
      ),
      (a, b) => (100 * b) / a,
      p(
        "Label why five pilot records are eligible or not. Revise one term, noting what relevant papers it might exclude.",
        "Ghi lý do năm hồ sơ thử đủ hay không đủ. Chỉnh một từ khóa và ghi nhóm bài liên quan có thể bị loại.",
      ),
    ),
  ],
  [
    research(
      "endnote-dedupe",
      "Audit duplicate imports in an EndNote library",
      "Kiểm tra nhập trùng trong thư viện EndNote",
      p(
        "One article can be imported from multiple databases. Match persistent identifiers where available, then inspect title, authors, year, and version for candidates that lack reliable identifiers.",
        "Một bài có thể nhập từ nhiều cơ sở dữ liệu. So mã định danh bền vững nếu có, rồi kiểm tra nhan đề, tác giả, năm và phiên bản ở hồ sơ thiếu mã chắc chắn.",
      ),
      [
        "Initial library records",
        "New imported records",
        "Verified duplicate copies",
        "Unique records after review",
      ],
      [
        "Bản ghi thư viện đầu",
        "Bản ghi nhập thêm",
        "Bản sao trùng đã xác minh",
        "Bản ghi phân biệt sau rà soát",
      ],
      p(
        "Add both counts and subtract extra copies already verified. Do not subtract a pair’s original record.",
        "Cộng hai số rồi trừ bản sao thừa đã xác minh. Không trừ bản gốc của cặp.",
      ),
      [
        ["Two database exports", "Hai tệp xuất", 45, 30, 8],
        ["High overlap", "Trùng nhiều", 45, 30, 20],
        ["New subject collection", "Bộ chủ đề mới", 60, 21, 3],
      ],
      p(
        "A preprint and a journal version may be related but not interchangeable. Document which version your review cites.",
        "Bản tiền ấn phẩm và bản tạp chí liên quan nhưng không luôn thay thế nhau. Ghi phiên bản được trích.",
      ),
      (a, b, c) => a + b - c,
      p(
        "In a copy of your EndNote library, export a group before deduplication, then record two decisions with reasons.",
        "Trên bản sao thư viện EndNote, xuất một nhóm trước khi khử trùng rồi ghi hai quyết định kèm lý do.",
      ),
    ),
    research(
      "metadata",
      "Audit citation metadata before export",
      "Kiểm tra siêu dữ liệu trích dẫn trước xuất",
      p(
        "A formatted bibliography is generated from underlying fields. A wrong reference type or a missing year will not be fixed just by switching output styles.",
        "Danh mục định dạng được tạo từ các trường nguồn. Loại tài liệu sai hoặc thiếu năm không hết chỉ nhờ đổi kiểu xuất.",
      ),
      [
        "Distinct records audited",
        "Records missing a required field",
        "Records with the wrong type, already counted in field errors",
        "Records without the flagged errors",
      ],
      [
        "Bản ghi phân biệt đã kiểm",
        "Thiếu trường bắt buộc",
        "Sai loại và đã tính trong nhóm lỗi trường",
        "Bản ghi không có lỗi đã gắn cờ",
      ],
      p(
        "In these examples every wrong-type record is already in the missing-field group. Subtract the missing-field group just once.",
        "Trong ví dụ, mọi bản ghi sai loại đã nằm trong nhóm thiếu trường. Chỉ trừ nhóm thiếu trường một lần.",
      ),
      [
        ["First metadata pass", "Vòng rà soát đầu", 28, 9, 4],
        ["Corrected the journal fields", "Đã sửa trường tạp chí", 28, 3, 1],
        ["Small evidence set", "Bộ bằng chứng nhỏ", 15, 4, 2],
      ],
      p(
        "Audit the types and fields relevant to your sources. Grouping defects by record prevents double-counting.",
        "Kiểm các loại và trường phù hợp với nguồn. Gộp lỗi theo bản ghi tránh đếm trùng.",
      ),
      (a, b) => a - b,
      p(
        "Pick a book chapter, journal article, and working paper. Check the required EndNote fields and inspect the three exported references.",
        "Chọn một chương sách, bài tạp chí và tài liệu làm việc. Kiểm trường cần có trong EndNote rồi xem ba mục đã xuất.",
      ),
    ),
  ],
  [
    research(
      "reverse-scale",
      "Reverse-code an item on a five-point scale",
      "Đảo mã một mục thang đo năm điểm",
      p(
        "Reverse coding makes a negatively worded item point in the same conceptual direction as positive items before combining them. It does not make the item valid by itself.",
        "Đảo mã đưa câu diễn đạt ngược về cùng chiều khái niệm với câu thuận trước khi gộp. Việc đảo mã không tự làm mục đo hợp lệ.",
      ),
      [
        "Raw score",
        "Minimum scale value",
        "Maximum scale value",
        "Reversed score",
      ],
      ["Điểm thô", "Giá trị thấp nhất", "Giá trị cao nhất", "Điểm đã đảo"],
      p(
        "For a valid observed score, subtract it from the sum of the minimum and maximum. Do not reverse missing values as though they were data.",
        "Với điểm hợp lệ, lấy tổng cận dưới và cận trên trừ điểm đó. Không đảo mã thiếu như thể là dữ liệu.",
      ),
      [
        [
          "High agreement on a negative item",
          "Đồng ý mạnh với mục ngược",
          5,
          1,
          5,
        ],
        ["Neutral response", "Trung lập", 3, 1, 5],
        ["Low agreement", "Ít đồng ý", 2, 1, 5],
      ],
      p(
        "For the 1–5 scale, endpoints swap and the midpoint stays. Verify each item’s wording before applying the mapping.",
        "Ở thang 1–5, hai biên đổi chỗ, điểm giữa giữ nguyên. Kiểm câu chữ từng mục trước khi áp ánh xạ.",
      ),
      (a, b, c) => b + c - a,
      p(
        "Draft a measurement table with construct, item, response scale, direction, and missing code. Explain why one apparently similar item may measure a different construct.",
        "Soạn bảng khái niệm, mục hỏi, thang, chiều và mã thiếu. Giải thích vì sao một mục có vẻ giống lại có thể đo khái niệm khác.",
      ),
    ),
    research(
      "code-agreement",
      "Read raw agreement between two coders",
      "Đọc tỷ lệ đồng thuận thô giữa hai người mã hóa",
      p(
        "Raw agreement is the share of double-coded units assigned the same label. Chance agreement can be high for an imbalanced label, so raw agreement alone is not evidence of strong reliability.",
        "Đồng thuận thô là phần đơn vị được hai người gán cùng nhãn. Đồng thuận ngẫu nhiên có thể cao khi nhãn lệch mạnh, nên chỉ số thô chưa chứng minh độ tin cậy cao.",
      ),
      [
        "Double-coded units",
        "Both labeled positive",
        "Both labeled negative",
        "Raw agreement (%)",
      ],
      [
        "Đơn vị mã hóa đôi",
        "Cả hai gán dương",
        "Cả hai gán âm",
        "Đồng thuận thô (%)",
      ],
      p(
        "Add both agreement cells, divide by the double-coded count, then multiply by 100.",
        "Cộng hai ô đồng thuận, chia cho tổng mã hóa đôi rồi nhân 100.",
      ),
      [
        ["Pilot coding", "Mã hóa thử", 40, 8, 28],
        ["More coding disagreements", "Bất đồng nhiều hơn", 40, 8, 19],
        ["Rare category", "Nhãn hiếm", 50, 2, 44],
      ],
      p(
        "Inspect where the disagreements occurred. Define examples and counterexamples rather than simply forcing consensus.",
        "Kiểm tra nơi phát sinh bất đồng. Định nghĩa ví dụ và phản ví dụ thay vì bắt buộc nhất trí.",
      ),
      (a, b, c) => (100 * (b + c)) / a,
      p(
        "Write an inclusion example, an exclusion example, and a borderline case for a theme in your study.",
        "Viết một ví dụ đưa vào, một ví dụ loại và một ca biên cho một chủ đề nghiên cứu.",
      ),
    ),
  ],
  [
    research(
      "stratum",
      "Use transparent stratum weights",
      "Dùng trọng số tầng minh bạch",
      p(
        "Stratification divides a target population into groups before analysis. A stratified estimator combines group means using target population shares, not whichever group was easiest to sample.",
        "Phân tầng chia quần thể đích thành nhóm trước phân tích. Ước lượng phân tầng gộp trung bình nhóm theo tỷ trọng quần thể đích, không theo nhóm dễ lấy mẫu.",
      ),
      [
        "Urban estimate (%)",
        "Rural estimate (%)",
        "Target rural share (%)",
        "Population-weighted estimate (%)",
      ],
      [
        "Ước lượng đô thị (%)",
        "Ước lượng nông thôn (%)",
        "Tỷ trọng nông thôn đích (%)",
        "Ước lượng theo trọng số quần thể (%)",
      ],
      p(
        "Weight the rural estimate by rural share and the urban estimate by the remainder. Divide the weighted sum by 100.",
        "Nhân ước lượng nông thôn với tỷ trọng nông thôn và đô thị với phần còn lại. Chia tổng tích cho 100.",
      ),
      [
        ["Urban-heavy frame", "Khung thiên đô thị", 70, 40, 25],
        ["More rural units", "Nhiều đơn vị nông thôn hơn", 70, 40, 60],
        ["New target population", "Quần thể đích mới", 55, 50, 40],
      ],
      p(
        "Weights correct the modeled composition, not biases within each stratum. Record where the target shares came from.",
        "Trọng số sửa thành phần đã mô hình, không sửa sai lệch trong từng tầng. Ghi nguồn của tỷ trọng đích.",
      ),
      (a, b, c) => (a * (100 - c) + b * c) / 100,
      p(
        "Choose a sampling frame for your proposal and name one kind of unit it undercovers. Decide what supplementary list could help.",
        "Chọn khung mẫu cho đề cương và nêu một loại đơn vị bị thiếu bao phủ. Chọn danh sách bổ sung có thể giúp.",
      ),
    ),
    research(
      "change-control",
      "Compare change with a control group",
      "So thay đổi với nhóm đối chứng",
      p(
        "Difference-in-differences subtracts the control group’s change from the treated group’s change. A causal interpretation requires assumptions such as parallel untreated trends and no spillover.",
        "Sai biệt kép lấy thay đổi của nhóm can thiệp trừ thay đổi nhóm đối chứng. Diễn giải nhân quả cần giả định như xu hướng song song nếu không can thiệp và không lan tỏa.",
      ),
      [
        "Treated group before",
        "Treated group after",
        "Control group change",
        "Difference in changes",
      ],
      [
        "Nhóm can thiệp trước",
        "Nhóm can thiệp sau",
        "Thay đổi nhóm đối chứng",
        "Sai biệt của thay đổi",
      ],
      p(
        "Compute treated after minus treated before, then subtract the signed control change.",
        "Tính sau trừ trước ở nhóm can thiệp rồi trừ thay đổi có dấu của nhóm đối chứng.",
      ),
      [
        ["Growth in both groups", "Cả hai nhóm tăng", 28, 39, 4],
        [
          "Common rise accounts for the change",
          "Tăng chung giải thích hết",
          28,
          39,
          11,
        ],
        ["Controls declined", "Đối chứng giảm", 35, 40, -3],
      ],
      p(
        "Inspect pre-treatment trends and plausible concurrent changes. A numeric difference alone does not prove an effect.",
        "Kiểm xu hướng trước can thiệp và biến cố cùng thời có thể xảy ra. Chênh số không tự chứng minh tác động.",
      ),
      (a, b, c) => b - a - c,
      p(
        "Draw two pre-period lines and show a pattern that would weaken a parallel-trends argument.",
        "Vẽ hai đường trong các kỳ trước và chỉ ra mẫu hình làm yếu lập luận xu hướng song song.",
      ),
    ),
  ],
  [
    research(
      "effect-units",
      "Interpret a coefficient at a useful scale",
      "Diễn giải hệ số theo thang đo hữu ích",
      p(
        "A coefficient in a linear model is a predicted outcome change per unit of the predictor, holding modeled covariates fixed. It is not necessarily an intervention effect.",
        "Hệ số mô hình tuyến tính là thay đổi kết cục dự báo mỗi đơn vị biến giải thích, giữ biến kiểm soát trong mô hình cố định. Không nhất thiết là hiệu ứng can thiệp.",
      ),
      [
        "Change in predictor units",
        "Outcome change per predictor unit",
        "Baseline outcome",
        "Predicted outcome after change",
      ],
      [
        "Mức đổi biến giải thích",
        "Kết cục đổi mỗi đơn vị",
        "Kết cục ban đầu",
        "Kết cục dự báo sau đổi",
      ],
      p(
        "Multiply predictor change by the coefficient and add the baseline outcome.",
        "Nhân thay đổi biến giải thích với hệ số rồi cộng kết cục ban đầu.",
      ),
      [
        ["Three-point increase", "Tăng ba điểm", 3, 4, 40],
        ["Smaller predicted response", "Phản ứng dự báo nhỏ hơn", 3, 2, 40],
        ["Negative coefficient", "Hệ số âm", 5, -3, 75],
      ],
      p(
        "An association can be measured precisely and still be confounded. State the unit, covariates held fixed, and limits of extrapolation.",
        "Liên hệ có thể ước lượng chính xác nhưng vẫn nhiễu. Nêu đơn vị, biến giữ cố định và giới hạn ngoại suy.",
      ),
      (a, b, c) => a * b + c,
      p(
        "Rewrite one coefficient result in everyday units and name a policy claim the result does not support.",
        "Viết lại một kết quả hệ số bằng đơn vị đời thường và nêu một tuyên bố chính sách mà kết quả không ủng hộ.",
      ),
    ),
    research(
      "interval",
      "Use interval width to discuss uncertainty",
      "Dùng độ rộng khoảng để nói về bất định",
      p(
        "A confidence interval gives a range produced by an estimation procedure with a stated coverage property under its assumptions. Width reflects statistical precision, not whether the study design is unbiased.",
        "Khoảng tin cậy do quy trình ước lượng tạo ra với tính chất bao phủ đã nêu dưới giả định. Độ rộng phản ánh độ chính xác thống kê, không chứng minh thiết kế không sai lệch.",
      ),
      ["Lower bound", "Upper bound", "Point estimate", "Interval width"],
      ["Cận dưới", "Cận trên", "Ước lượng điểm", "Độ rộng khoảng"],
      p(
        "Subtract the lower bound from the upper bound. Do not subtract the point estimate; it need not be at the center.",
        "Lấy cận trên trừ cận dưới. Không trừ ước lượng điểm; nó không nhất thiết ở giữa.",
      ),
      [
        ["Wide interval", "Khoảng rộng", -5, 13, 4],
        ["More precision", "Chính xác hơn", 1, 7, 4],
        ["Asymmetric interval", "Khoảng bất đối xứng", -2, 9, 2],
      ],
      p(
        "Ask whether the bounds include practically meaningful effects of both signs. A result may be inconclusive rather than evidence of no effect.",
        "Hỏi các cận có gồm hiệu ứng hai chiều có ý nghĩa thực tiễn không. Kết quả có thể chưa rõ chứ không chứng minh không tác động.",
      ),
      (a, b) => b - a,
      p(
        "State a smallest effect that would matter to your research audience. Discuss what an interval covering zero and that effect would mean.",
        "Nêu mức tác động nhỏ nhất đáng quan tâm với người đọc. Thảo luận nếu khoảng chứa cả 0 và mức đó.",
      ),
    ),
  ],
  [
    research(
      "journal-window",
      "Compare like-for-like citation windows",
      "So cửa sổ trích dẫn cùng điều kiện",
      p(
        "Journal-level indicators count citations and items under a specified database, window, and item definition. A classroom ratio is not an official Impact Factor or CiteScore.",
        "Chỉ số cấp tạp chí đếm trích dẫn và tài liệu theo cơ sở dữ liệu, cửa sổ và loại tài liệu xác định. Tỷ số lớp học không phải Impact Factor hay CiteScore chính thức.",
      ),
      [
        "Citations inside the chosen window",
        "Eligible items",
        "Citations outside window",
        "Illustrative citations per eligible item",
      ],
      [
        "Trích dẫn trong cửa sổ",
        "Tài liệu đủ điều kiện",
        "Trích dẫn ngoài cửa sổ",
        "Trích dẫn minh họa mỗi tài liệu",
      ],
      p(
        "Divide citations in the specified window by eligible items. Leave out citations from other years.",
        "Chia trích dẫn trong cửa sổ cho tài liệu đủ điều kiện. Không tính trích dẫn ngoài kỳ.",
      ),
      [
        [
          "Fictional economics journal",
          "Tạp chí kinh tế giả định",
          135,
          50,
          60,
        ],
        ["More eligible papers", "Nhiều bài đủ điều kiện", 135, 75, 60],
        ["Alternative educational example", "Ví dụ học tập khác", 96, 32, 25],
      ],
      p(
        "Do not use a journal average as a proxy for the quality of a single paper. Compare subject categories and years explicitly.",
        "Không dùng bình quân tạp chí thay chất lượng một bài. Ghi rõ ngành và năm khi so.",
      ),
      (a, b) => a / b,
      p(
        "For two real journal records, save the source, metric name, data year and subject category. Keep Vietnamese scoring rules separate from database metrics.",
        "Với hai tạp chí thật, lưu nguồn, tên chỉ số, năm dữ liệu và ngành. Tách quy định tính điểm Việt Nam khỏi chỉ số cơ sở dữ liệu.",
      ),
    ),
    research(
      "journal-identity",
      "Reconcile a journal shortlist by identity",
      "Đối chiếu danh sách tạp chí theo định danh",
      p(
        "A journal title can be similar to another title, or a journal can change names. Verify identifiers and publisher history in primary sources; inclusion in an index can have date limits.",
        "Tên tạp chí có thể giống nhau hoặc thay đổi. Xác minh mã định danh và lịch sử nhà xuất bản qua nguồn chính thức; chỉ mục có thể giới hạn giai đoạn.",
      ),
      [
        "Journal mentions in one source",
        "Mentions in another source",
        "Verified references to the same journal",
        "Distinct verified journal identities",
      ],
      [
        "Lượt ghi nguồn một",
        "Lượt ghi nguồn hai",
        "Lượt xác minh cùng tạp chí",
        "Định danh tạp chí phân biệt",
      ],
      p(
        "In this toy example sources have unique lists individually. Add their counts and subtract one for each verified cross-source match.",
        "Trong ví dụ, từng nguồn có danh sách không trùng nội bộ. Cộng số mục rồi trừ một với mỗi khớp đã xác minh giữa nguồn.",
      ),
      [
        ["Similar titles inspected", "Đã xem tên tương tự", 12, 9, 3],
        ["A title change verified", "Xác minh đổi tên", 12, 9, 5],
        ["Specialist shortlist", "Danh sách chuyên ngành", 8, 7, 2],
      ],
      p(
        "A similar title or a publisher badge is not proof of indexing. Capture the source record and date you checked.",
        "Tên giống hay biểu trưng nhà xuất bản không chứng minh được chỉ mục. Lưu hồ sơ nguồn và ngày kiểm.",
      ),
      (a, b, c) => a + b - c,
      p(
        `Verify the [VNUHCM Journal of Economics, Business and Law](${journalSources.uel}) associated with UEL. Record its identifier and aims, without claiming an index status you have not verified.`,
        `Xác minh [VNUHCM Journal of Economics, Business and Law](${journalSources.uel}) của UEL. Ghi định danh và phạm vi, không tuyên bố chỉ mục chưa kiểm chứng.`,
      ),
    ),
  ],
  [
    research(
      "evidence-matrix",
      "Map claims to an evidence matrix",
      "Ánh xạ luận điểm vào ma trận bằng chứng",
      p(
        "A literature review synthesizes evidence around claims rather than listing studies. An evidence matrix can surface claims that lack direct evidence or are supported by studies with different populations.",
        "Tổng quan tổng hợp bằng chứng theo luận điểm thay vì liệt kê bài. Ma trận giúp thấy luận điểm thiếu bằng chứng trực tiếp hoặc chỉ có bài từ quần thể khác.",
      ),
      [
        "Claims in draft",
        "Claims with direct evidence",
        "Claims with indirect-only evidence",
        "Claims without any mapped evidence",
      ],
      [
        "Luận điểm trong bản nháp",
        "Có bằng chứng trực tiếp",
        "Chỉ có bằng chứng gián tiếp",
        "Chưa nối bằng chứng nào",
      ],
      p(
        "Treat the two evidence categories as disjoint. Subtract both counts from all claims.",
        "Coi hai nhóm bằng chứng không chồng lặp. Trừ cả hai khỏi tổng luận điểm.",
      ),
      [
        ["First synthesis draft", "Bản tổng hợp đầu", 14, 7, 3],
        ["Added relevant studies", "Bổ sung bài phù hợp", 14, 9, 3],
        ["Shorter focused revision", "Bản sửa tập trung", 11, 7, 2],
      ],
      p(
        "Indirect evidence should be qualified. A well-supported literature review can explicitly say where evidence is inconclusive.",
        "Bằng chứng gián tiếp cần nêu điều kiện. Tổng quan tốt có thể nói rõ nơi bằng chứng chưa kết luận được.",
      ),
      (a, b, c) => a - b - c,
      p(
        "Make a four-column matrix: claim, study and design, result, and limitation. Use it to turn an author-by-author paragraph into a synthesis.",
        "Lập ma trận bốn cột: luận điểm, bài và thiết kế, kết quả, giới hạn. Dùng nó đổi đoạn liệt kê tác giả thành tổng hợp.",
      ),
    ),
    research(
      "proposal-audit",
      "Audit proposal revisions against the rubric",
      "Kiểm bản sửa đề cương theo rubric",
      p(
        "A revision log connects comments to changes. It distinguishes questions answered with evidence from comments deferred because access or a methodological decision is still pending.",
        "Nhật ký chỉnh sửa nối góp ý với thay đổi. Nó phân biệt ý đã xử lý bằng bằng chứng với ý hoãn vì chờ truy cập dữ liệu hay quyết định phương pháp.",
      ),
      [
        "Actionable comments",
        "Closed with evidence",
        "Deferred with a written rationale",
        "Unresolved, not yet documented",
      ],
      [
        "Góp ý có thể xử lý",
        "Đã đóng với bằng chứng",
        "Hoãn có ghi lý do",
        "Chưa xử lý và chưa ghi",
      ],
      p(
        "Subtract the resolved and documented-deferred comments from actionable comments. Each comment has one status.",
        "Trừ góp ý đã giải quyết và hoãn có ghi khỏi góp ý có thể xử lý. Mỗi ý có một trạng thái.",
      ),
      [
        ["First revision", "Vòng sửa đầu", 12, 6, 2],
        ["After methods discussion", "Sau trao đổi phương pháp", 12, 8, 3],
        ["Final check", "Kiểm trước nộp", 9, 7, 2],
      ],
      p(
        "A deferred item is documented, not resolved. A reader should still see its effect on feasibility and the plan to address it.",
        "Ý hoãn đã ghi, chưa giải quyết. Người đọc vẫn cần thấy ảnh hưởng tới tính khả thi và kế hoạch xử lý.",
      ),
      (a, b, c) => a - b - c,
      p(
        "Review your proposal package against the rubric. For each required artifact, record its filename, version, and one check a reviewer can reproduce.",
        "Đối chiếu bộ đề cương với rubric. Với mỗi tệp bắt buộc, ghi tên, phiên bản và một kiểm tra mà người chấm có thể tái lập.",
      ),
    ),
    research(
      "proposal-feasibility",
      "Build a realistic pilot timeline",
      "Lập tiến độ thí điểm khả thi",
      p(
        "A feasibility plan distinguishes parallel work from dependencies. When two activities can start together but both must finish before the pilot, the slower one sets the earliest pilot start.",
        "Kế hoạch khả thi phân biệt việc song song với phụ thuộc. Hai việc cùng bắt đầu nhưng phải xong cả hai trước thí điểm thì việc chậm hơn quyết định mốc sớm nhất.",
      ),
      [
        "Approval lead time (days)",
        "Materials preparation (days)",
        "Pilot work after both (days)",
        "Earliest finish (days)",
      ],
      [
        "Chờ duyệt (ngày)",
        "Chuẩn bị tài liệu (ngày)",
        "Thí điểm sau cả hai (ngày)",
        "Hoàn thành sớm nhất (ngày)",
      ],
      p(
        "Take the longer of the first two activities, then add pilot days. Assume approval and materials can start together; no data collection starts before approval.",
        "Lấy thời lượng lớn hơn của hai hoạt động đầu, rồi cộng số ngày thí điểm. Giả sử chuẩn bị được song song chờ duyệt; không thu thập trước khi được duyệt.",
      ),
      [
        [
          "Approval on the critical path",
          "Chờ duyệt trên đường găng",
          14,
          8,
          5,
        ],
        ["Preparation takes longer", "Chuẩn bị lâu hơn", 14, 19, 5],
        ["Faster pilot", "Thí điểm nhanh hơn", 10, 11, 3],
      ],
      p(
        "A real proposal should include slack and a contingency for access or ethics review. Never treat expedited arithmetic as permission to begin recruitment.",
        "Đề cương thật cần dự phòng thời gian và phương án nếu tiếp cận hoặc duyệt đạo đức chậm. Phép tính nhanh không phải phép bắt đầu tuyển.",
      ),
      (a, b, c) => Math.max(a, b) + c,
      p(
        "Draw a four-stage schedule with approvals, pilot, recruitment and analysis. Name one fallback and the decision date for triggering it.",
        "Vẽ lịch bốn giai đoạn gồm duyệt, thí điểm, tuyển và phân tích. Nêu một phương án dự phòng và ngày quyết định kích hoạt.",
      ),
    ),
  ],
] as const;
