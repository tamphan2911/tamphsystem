import { bi as b } from "./fields";
import { proposal, type Topic } from "./model";
import { references as p } from "./papers";
import { enterprise, enterpriseProfile, source } from "./sources";

export const businessTopics = [
  {
    slug: "export-channels-by-firm-size",
    subfield: b("Export strategy", "Chiến lược xuất khẩu"),
    title: b(
      "What does indirect exporting add to Vietnam's export participation?",
      "Xuất khẩu gián tiếp bổ sung gì vào tỷ lệ tham gia xuất khẩu ở Việt Nam?",
    ),
    idea: b(
      "Use published estimates to compare a direct-only definition with one that includes indirect channels.",
      "Dùng ước lượng công bố để so cách đo chỉ tính trực tiếp với cách đo tính cả kênh gián tiếp.",
    ),
    question: b(
      "Does allowing indirect exports change measured participation similarly across firm sizes?",
      "Tính thêm xuất khẩu gián tiếp có làm thay đổi tỷ lệ tham gia như nhau giữa các nhóm quy mô không?",
    ),
    objective: b(
      "Quantify how the export definition changes the published estimates and identify a question for establishment-level follow-up.",
      "Định lượng việc đổi định nghĩa làm ước lượng thay đổi thế nào, rồi xác định câu hỏi nghiên cứu tiếp ở cấp cơ sở.",
    ),
    scope: b(
      "Vietnam Enterprise Survey 2023 country profile appendix, all firms and three size groups for the formal, eligible survey sectors. Both published indicators use a threshold of at least 10% of sales.",
      "Phụ lục hồ sơ Khảo sát doanh nghiệp Việt Nam 2023, toàn bộ và ba nhóm quy mô trong các ngành chính thức thuộc phạm vi khảo sát. Hai chỉ tiêu công bố đều dùng ngưỡng ít nhất 10% doanh thu.",
    ),
    sources: [
      enterpriseProfile(
        "In the appendix under Trade, locate the direct-only and direct-or-indirect rows. Use only Vietnam columns.",
        "Trong phụ lục mục Trade, tìm dòng chỉ xuất khẩu trực tiếp và dòng trực tiếp hoặc gián tiếp. Chỉ dùng cột Việt Nam.",
      ),
    ],
    model: b(
      "Take the difference in percentage points between the broader and narrower published measures. The gap is not identical to an indirect-only share.",
      "Lấy chênh lệch điểm phần trăm giữa chỉ tiêu rộng và hẹp đã công bố. Chênh lệch không đồng nhất với tỷ lệ chỉ xuất khẩu gián tiếp.",
    ),
    steps: [
      b(
        "Enter four group labels in column A, direct exports in B and the broader measure in C, using printed numbers like 5.4.",
        "Nhập bốn nhóm ở cột A, số xuất khẩu trực tiếp ở B và chỉ tiêu rộng ở C, dùng trị số công bố như 5,4.",
      ),
      b(
        "Enter =C2-B2 in D2, fill down, and check each result independently against the original profile.",
        "Nhập =C2-B2 ở D2, kéo xuống và đối chiếu từng kết quả với hồ sơ gốc.",
      ),
    ],
    output: {
      status: "worked",
      result: b(
        "The broader measure increases the all-firm estimate from 5.4% to 8.2% (+2.8 percentage points). The difference is 1.9 points for small firms and 10.0 points for large firms.",
        "Chỉ tiêu rộng tăng ước lượng toàn bộ từ 5,4% lên 8,2% (+2,8 điểm phần trăm). Chênh lệch là 1,9 điểm ở nhóm nhỏ và 10,0 điểm ở nhóm lớn.",
      ),
      table: {
        columns: [
          b("Firm size", "Quy mô"),
          b("Direct (%)", "Trực tiếp (%)"),
          b("Direct or indirect (%)", "Trực tiếp hoặc gián tiếp (%)"),
          b("Difference (pp)", "Chênh lệch (điểm %)"),
        ],
        rows: [
          [
            b("All", "Toàn bộ"),
            b("5.4", "5,4"),
            b("8.2", "8,2"),
            b("2.8", "2,8"),
          ],
          [
            b("Small", "Nhỏ"),
            b("0.8", "0,8"),
            b("2.7", "2,7"),
            b("1.9", "1,9"),
          ],
          [
            b("Medium", "Vừa"),
            b("8.3", "8,3"),
            b("11.1", "11,1"),
            b("2.8", "2,8"),
          ],
          [
            b("Large", "Lớn"),
            b("30.8", "30,8"),
            b("40.8", "40,8"),
            b("10.0", "10,0"),
          ],
        ],
      },
    },
    conclusion: b(
      "Choice of definition changes the estimated participation for every size group. A next study could classify firms by reported direct and indirect export shares with the microdata.",
      "Cách định nghĩa làm đổi tỷ lệ tham gia ước lượng ở mọi nhóm. Nghiên cứu tiếp có thể dùng dữ liệu vi mô để phân nhóm theo tỷ trọng xuất khẩu trực tiếp và gián tiếp.",
    ),
    limit: b(
      "The published differences do not show which individual firms cross the cutoff or whether a channel improves firm performance.",
      "Chênh lệch công bố không cho biết cơ sở nào vượt ngưỡng hay một kênh xuất khẩu có cải thiện kết quả kinh doanh không.",
    ),
    papers: [p.exports],
  },
  {
    slug: "innovation-and-sme-productivity",
    subfield: b("Productivity", "Năng suất"),
    title: b(
      "Are innovative Vietnamese firms more productive?",
      "Doanh nghiệp đổi mới ở Việt Nam có năng suất cao hơn không?",
    ),
    idea: b(
      "Compare labor productivity across firms that report product or process innovation.",
      "So năng suất lao động giữa các doanh nghiệp có và không báo đổi mới sản phẩm hoặc quy trình.",
    ),
    question: b(
      "Does the productivity difference persist within industries and comparable size groups?",
      "Chênh lệch năng suất có còn trong cùng ngành và nhóm quy mô tương đương không?",
    ),
    objective: b(
      "Separate raw productivity differences from associations after adjustment, and distinguish product from process innovation.",
      "Tách chênh lệch năng suất thô khỏi liên hệ sau điều chỉnh, đồng thời phân biệt đổi mới sản phẩm và quy trình.",
    ),
    scope: b(
      "One establishment in Vietnam WBES 2023. Start with manufacturing; use sales per worker for the same reference fiscal year and report the effect of excluding invalid or missing values.",
      "Một cơ sở trong WBES Việt Nam 2023. Bắt đầu với ngành chế biến, chế tạo; dùng doanh thu trên lao động cùng năm tài chính tham chiếu và báo ảnh hưởng khi loại số liệu thiếu hoặc không hợp lệ.",
    ),
    sources: [
      enterprise(
        "Check innovation wording, fiscal year, sales, employees and weights before defining the comparison.",
        "Kiểm tra cách hỏi về đổi mới, năm tài chính, doanh thu, lao động và trọng số trước khi định phép so.",
      ),
    ],
    model: b(
      "Weighted medians by group; then regress log positive sales per worker on the separate innovation indicators with size, industry and region controls.",
      "Tính trung vị có trọng số theo nhóm; sau đó hồi quy log doanh thu dương trên lao động theo từng biến đổi mới, kiểm soát quy mô, ngành và vùng.",
    ),
    steps: [
      b(
        "Audit innovation definitions and check the sample loss from requiring positive sales and employment.",
        "Đối chiếu định nghĩa đổi mới và kiểm tra số quan sát mất khi yêu cầu doanh thu và lao động dương.",
      ),
      b(
        "Compare specifications and show a sensitivity analysis for heavily skewed sales.",
        "So các đặc tả và kiểm tra độ nhạy khi doanh thu lệch mạnh.",
      ),
    ],
    output: proposal(
      b(
        "Productivity distributions, a regression table and a sample-loss flow.",
        "Phân phối năng suất, bảng hồi quy và sơ đồ số bước mất quan sát.",
      ),
    ),
    conclusion: b(
      "State whether the association holds within sectors and which measurement decisions matter most.",
      "Nêu mối liên hệ còn trong từng ngành không và quyết định đo lường nào ảnh hưởng nhất.",
    ),
    limit: b(
      "Sales per worker is not value added or total factor productivity. More productive firms may be more able to innovate.",
      "Doanh thu trên lao động không phải giá trị gia tăng hay năng suất nhân tố tổng hợp. Doanh nghiệp năng suất cao có thể có nhiều khả năng đổi mới hơn.",
    ),
    papers: [p.innovation],
  },
  {
    slug: "export-readiness-and-performance",
    subfield: b("Export strategy", "Chiến lược xuất khẩu"),
    title: b(
      "What distinguishes Vietnamese firms that export directly?",
      "Điều gì phân biệt doanh nghiệp Việt Nam xuất khẩu trực tiếp?",
    ),
    idea: b(
      "Compare observable capabilities among direct exporters, indirect exporters and firms serving domestic buyers.",
      "So năng lực quan sát được giữa doanh nghiệp xuất khẩu trực tiếp, gián tiếp và chỉ phục vụ thị trường trong nước.",
    ),
    question: b(
      "Are quality certification and employee training associated with direct export status among Vietnamese manufacturers?",
      "Chứng nhận chất lượng và đào tạo nhân viên có liên hệ với xuất khẩu trực tiếp của doanh nghiệp chế biến, chế tạo Việt Nam không?",
    ),
    objective: b(
      "Identify capability measures worth collecting in a follow-up study instead of treating exporter status as proof of readiness.",
      "Tìm chỉ tiêu năng lực đáng thu thập ở nghiên cứu tiếp theo thay vì coi tình trạng xuất khẩu là bằng chứng doanh nghiệp đã sẵn sàng.",
    ),
    scope: b(
      "Vietnam WBES 2023 manufacturing establishments. Distinguish percentage of sales exported directly and indirectly; state the sample's industry and size coverage.",
      "Các cơ sở chế biến, chế tạo trong WBES Việt Nam 2023. Tách tỷ trọng doanh thu xuất khẩu trực tiếp và gián tiếp; nêu độ phủ về ngành và quy mô.",
    ),
    sources: [
      enterprise(
        "Use the export, quality certification and training questions after confirming definitions and skip patterns.",
        "Dùng câu hỏi xuất khẩu, chứng nhận chất lượng và đào tạo sau khi kiểm tra định nghĩa và luồng nhảy câu.",
      ),
    ],
    model: b(
      "Survey-weighted descriptives and a binary model of any direct exports. Use an intensity comparison among exporters separately.",
      "Dùng mô tả có trọng số và mô hình nhị phân cho việc có xuất khẩu trực tiếp. Phân tích mức độ xuất khẩu riêng trong nhóm đã xuất khẩu.",
    ),
    steps: [
      b(
        "Define exporter groups and handle firms in both direct and indirect channels explicitly.",
        "Định nghĩa nhóm xuất khẩu và quy định rõ cách xếp cơ sở dùng cả kênh trực tiếp lẫn gián tiếp.",
      ),
      b(
        "Report predicted probabilities by capability with industry and firm size kept comparable.",
        "Báo xác suất dự đoán theo năng lực sau khi điều chỉnh để so sánh cùng ngành và quy mô.",
      ),
    ],
    output: proposal(
      b(
        "An exporter comparison table and a short audit of proxy measures.",
        "Bảng so sánh nhóm xuất khẩu và kiểm tra ngắn về các chỉ tiêu đại diện.",
      ),
    ),
    conclusion: b(
      "Describe which measures discriminate groups and which require a more direct survey of export-specific investment.",
      "Mô tả chỉ tiêu nào phân biệt được các nhóm và chỉ tiêu nào cần khảo sát trực tiếp hơn về đầu tư phục vụ xuất khẩu.",
    ),
    limit: b(
      "Certification may follow export entry rather than precede it. General training is not necessarily investment for export markets.",
      "Chứng nhận có thể xuất hiện sau khi bắt đầu xuất khẩu. Đào tạo chung không nhất thiết là đầu tư riêng cho thị trường xuất khẩu.",
    ),
    papers: [p.exports],
  },
  {
    slug: "provincial-business-environment",
    subfield: b("Business environment", "Môi trường kinh doanh"),
    title: b(
      "Do reported business costs move with provincial firm activity?",
      "Chi phí kinh doanh được ghi nhận có biến động cùng hoạt động doanh nghiệp cấp tỉnh?",
    ),
    idea: b(
      "Combine provincial competitiveness measures with official firm totals and test whether rankings conceal changes in the underlying indicators.",
      "Kết hợp chỉ tiêu năng lực cạnh tranh cấp tỉnh với số doanh nghiệp chính thức và xem thứ hạng có che thay đổi của chỉ tiêu gốc không.",
    ),
    question: b(
      "Within a province, are changes in the PCI informal-charges component associated with changes in the number of active firms?",
      "Trong cùng một tỉnh, biến động chỉ số thành phần chi phí không chính thức của PCI có liên hệ với thay đổi số doanh nghiệp đang hoạt động không?",
    ),
    objective: b(
      "Build a reproducible province-year panel and clarify what a survey index can and cannot measure.",
      "Lập bảng theo tỉnh và năm có thể tái lập, làm rõ chỉ số khảo sát đo được và không đo được gì.",
    ),
    scope: b(
      "Target 2016–2024 under historical province boundaries. Use subindex scores and comparable active-enterprise counts, not province ranks or observations after a boundary change unless reconciled.",
      "Dự kiến 2016–2024 theo địa giới tỉnh lịch sử. Dùng điểm chỉ số thành phần và số doanh nghiệp hoạt động có thể so được, không dùng thứ hạng hay dữ liệu sau đổi địa giới khi chưa đối chiếu.",
    ),
    sources: [
      source(
        "Vietnam Chamber of Commerce and Industry: PCI downloads",
        "https://pcivietnam.vn/en/pci-data",
        "public",
        "Verify scale direction and changes in methodology for every included release.",
        "Kiểm tra chiều thang điểm và thay đổi phương pháp ở mỗi bản dùng.",
      ),
      source(
        "National Statistics Office of Vietnam: statistical yearbooks",
        "https://www.gso.gov.vn/en/statistic-book/",
        "public",
        "Check whether enterprise counts come from the same reporting concept and reference date.",
        "Kiểm tra số doanh nghiệp có cùng cách thống kê và mốc tham chiếu không.",
      ),
    ],
    model: b(
      "Plot changes first, then compare within-province associations using province and year effects and standard errors clustered by province.",
      "Vẽ biến động trước, rồi so liên hệ trong tỉnh bằng mô hình hiệu ứng tỉnh và năm, dùng sai số theo cụm tỉnh.",
    ),
    steps: [
      b(
        "Build a province code concordance; document mismatched names or missing years.",
        "Lập bảng đối chiếu mã tỉnh; ghi tên không khớp hoặc năm thiếu.",
      ),
      b(
        "Check whether estimates change after omitting years with redesigned indicators or the largest cities.",
        "Kiểm tra ước lượng có đổi khi bỏ năm đổi cách đo hoặc các thành phố lớn nhất không.",
      ),
    ],
    output: proposal(
      b(
        "A merge audit, within-province plot, and estimates showing how the result changes across reasonable samples.",
        "Bảng kiểm tra ghép, đồ thị trong tỉnh và ước lượng theo các mẫu có căn cứ khác nhau.",
      ),
    ),
    conclusion: b(
      "Describe the link as a measure of covariation. A firm-level follow-up would need a different data source and design.",
      "Mô tả kết quả là sự đồng biến hoặc nghịch biến. Nghiên cứu tiếp ở cấp doanh nghiệp cần nguồn và thiết kế khác.",
    ),
    limit: b(
      "PCI responses and firm totals reflect different samples. A provincial association cannot identify individual firms' behavior or an effect of governance reform.",
      "Phản hồi PCI và tổng số doanh nghiệp phản ánh hai phạm vi khác nhau. Liên hệ cấp tỉnh không xác định được hành vi từng doanh nghiệp hay tác động của cải cách quản trị.",
    ),
    papers: [p.institutions],
  },
  {
    slug: "household-business-suspension-and-exit",
    subfield: b("Entrepreneurship", "Khởi nghiệp"),
    title: b(
      "When is a household business closed rather than paused?",
      "Khi nào hộ kinh doanh đã đóng cửa thay vì chỉ tạm ngừng?",
    ),
    idea: b(
      "Study return to business separately from permanent closure in a small local follow-up survey.",
      "Tách việc quay lại kinh doanh khỏi đóng cửa hẳn trong một khảo sát theo dõi tại địa phương.",
    ),
    question: b(
      "Among sampled household businesses that stop trading, how often does trading resume within six months?",
      "Trong các hộ được khảo sát từng ngừng bán, bao nhiêu hộ hoạt động lại trong sáu tháng?",
    ),
    objective: b(
      "Produce a reproducible status definition and distinguish recovery, permanent closure and unknown outcomes.",
      "Tạo định nghĩa trạng thái có thể dùng lại và tách mở lại, đóng cửa hẳn và chưa biết kết quả.",
    ),
    scope: b(
      "One consented business-month for a target district or city. Follow the cohort for six months and retain a state for lost contact.",
      "Một hộ theo từng tháng có đồng thuận tại địa bàn được chọn. Theo dõi nhóm sáu tháng và giữ riêng trạng thái mất liên lạc.",
    ),
    sources: [
      source(
        "Local follow-up survey; published design reference",
        "https://doi.org/10.1093/wber/lhaf038",
        "collect",
        "Collect only the dates and status needed; the paper's administrative records are not bundled or assumed public.",
        "Chỉ thu ngày và trạng thái cần thiết; hồ sơ hành chính của bài báo không được kèm theo và không mặc định công khai.",
      ),
    ],
    model: b(
      "Monthly transition counts; estimate the cumulative share reopening, and report unknown outcomes or censoring separately. Consider competing risks only if the sample supports it.",
      "Đếm chuyển trạng thái từng tháng; tính tỷ lệ mở lại tích lũy và báo riêng trường hợp chưa rõ hoặc chưa theo dõi đủ. Chỉ dùng mô hình rủi ro cạnh tranh nếu mẫu cho phép.",
    ),
    steps: [
      b(
        "Agree on definitions for seasonal pauses, closure and resumed operations before fieldwork.",
        "Thống nhất cách phân loại nghỉ theo mùa, đóng cửa và mở lại trước khi khảo sát.",
      ),
      b(
        "Keep the original roster and report upper and lower bounds that treat losses to follow-up differently.",
        "Giữ danh sách ban đầu và báo cận trên, cận dưới theo các giả định khác nhau về trường hợp mất theo dõi.",
      ),
    ],
    output: proposal(
      b(
        "State-transition table, six-month reopening estimate and sensitivity to unknown outcomes.",
        "Bảng chuyển trạng thái, ước lượng mở lại sáu tháng và độ nhạy với trường hợp chưa biết.",
      ),
    ),
    conclusion: b(
      "Consider whether a single survey date overstates closures in the target locality; report seasonal variation separately.",
      "Xem một mốc khảo sát duy nhất có làm số đóng cửa tại địa bàn trông cao hơn không; trình bày riêng biến động theo mùa.",
    ),
    limit: b(
      "A convenience cohort cannot represent every household business in Vietnam. Failure to contact a business is not evidence of exit.",
      "Mẫu thuận tiện không đại diện cho mọi hộ kinh doanh ở Việt Nam. Không liên hệ được chưa chứng minh hộ đã rút khỏi thị trường.",
    ),
    papers: [p.exit],
  },
] satisfies readonly Topic[];
