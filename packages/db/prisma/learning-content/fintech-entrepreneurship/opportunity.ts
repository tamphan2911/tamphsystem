import { fintechLesson, source, sources, t } from "./model";

export const opportunity = [
  fintechLesson({
    key: "separate-a-market-trend-from-local-demand",
    title: t(
      "Separate a market trend from local demand",
      "Tách xu hướng thị trường khỏi nhu cầu tại địa bàn thử",
    ),
    concept: t(
      "A market trend summarizes a change across a defined population and period. It can suggest a hypothesis but does not identify how many target customers face a specific problem or can adopt a solution. An enabling condition, such as reliable access to files, makes a product possible. A driver of demand, such as frequent costly exceptions, makes a customer more likely to want it. Neither role is proved merely by correlation with market growth.",
      "Xu hướng thị trường tóm tắt thay đổi trong một nhóm và giai đoạn xác định. Nó gợi ý giả thuyết, nhưng không cho biết có bao nhiêu khách mục tiêu gặp đúng vấn đề hoặc có thể dùng giải pháp. Điều kiện hỗ trợ, chẳng hạn lấy được tệp ổn định, giúp sản phẩm có thể hoạt động. Yếu tố tạo nhu cầu, như sai lệch thường xuyên gây tốn công, làm khách có lý do muốn dùng. Chỉ thấy cùng tăng với thị trường chưa chứng minh vai trò nào.",
    ),
    method: t(
      "Before comparing regions, record each indicator's definition, denominator and time window. Separate stores accepting digital payments from stores exporting compatible statements and stores with a recurring reconciliation problem. For a pilot, measure their intersection. Do not multiply unrelated marginal proportions unless you have a defensible relationship or a directly observed joint count.",
      "Trước khi so khu vực, ghi định nghĩa, mẫu số và kỳ đo của mỗi chỉ số. Tách quầy nhận thanh toán số, quầy xuất được bảng kê tương thích và quầy thường xuyên gặp vấn đề đối soát. Với đợt thử, đếm giao của các nhóm. Không nhân các tỷ lệ riêng lẻ nếu chưa có căn cứ về quan hệ giữa chúng hoặc chưa quan sát được số cùng thỏa điều kiện.",
    ),
    worked: t(
      "A fictional district lists 200 eligible shops. Records show 110 accept digital payments. Of those, 70 can export a compatible statement; 26 of those 70 had at least three unresolved matches in the last four weeks. The observed candidate intersection is 26/200 = 13% of listed shops. The 26 are candidates for interviews, not confirmed sales. A higher growth rate in another region says nothing about its intersection without comparable records.",
      "Một địa bàn giả định có danh sách 200 quầy đủ điều kiện. Có 110 quầy nhận thanh toán số. Trong số đó, 70 quầy xuất được bảng kê tương thích; 26 trong 70 quầy có ít nhất ba giao dịch chưa khớp trong bốn tuần qua. Nhóm cùng thỏa điều kiện quan sát được là 26/200 = 13% số quầy trong danh sách. Đây là 26 địa chỉ có thể phỏng vấn, chưa phải doanh số chắc chắn. Khu vực khác tăng nhanh hơn cũng chưa nói lên số cùng thỏa điều kiện nếu không có dữ liệu tương đương.",
    ),
    variation: t(
      "If the 70 compatible shops include any that do not accept digital payments, the counts are not nested as stated. Match by shop ID and measure overlap instead of reusing the nested calculation. A missing statement can also mean the team has not checked compatibility, not that the shop is incompatible.",
      "Nếu trong 70 quầy tương thích có quầy không nhận thanh toán số, các nhóm không còn nằm trong nhau như ví dụ. Hãy ghép theo mã quầy để đo phần giao, không dùng lại phép tính cũ. Thiếu bảng kê cũng có thể do chưa kiểm tra, không có nghĩa quầy không tương thích.",
    ),
    practice: [
      t(
        "Two districts have comparable records. North: 120 eligible shops, 45 compatible exporters, and 18 of those exporters report a recurring problem. South: 180 eligible shops, 60 compatible exporters and 21 of those exporters report the problem. Report candidate share and candidate count for each. For a first test with one recruiter, state a further fact needed before choosing a district.",
        "Hai địa bàn có dữ liệu so được. Bắc: 120 quầy đủ điều kiện, 45 quầy xuất tệp tương thích, trong đó 18 quầy gặp vấn đề thường xuyên. Nam: 180 quầy đủ điều kiện, 60 quầy xuất tệp tương thích, trong đó 21 quầy gặp vấn đề. Ghi số quầy có thể tiếp cận và tỷ lệ trên toàn bộ quầy đủ điều kiện ở mỗi địa bàn. Nếu chỉ có một người tuyển quầy thử, cần thêm thông tin gì trước khi chọn?",
      ),
      t(
        "North has 18 candidates, 18/120 = 15%. South has 21, 21/180 ≈ 11.7%. North has the higher share; South has the higher count. Check how many reachable candidates can participate before the date and the effort required to contact or visit them. Neither statistic alone gives the pilot capacity.",
        "Bắc có 18 quầy, bằng 18/120 = 15%. Nam có 21 quầy, bằng 21/180 ≈ 11,7%. Bắc có tỷ lệ cao hơn, Nam có số quầy nhiều hơn. Cần kiểm xem trước hạn có thể tiếp cận được bao nhiêu quầy chịu thử và tốn bao nhiêu công liên hệ hay đến gặp. Chỉ nhìn một trong hai số chưa biết khả năng tổ chức đợt thử.",
      ),
    ],
    reading: source(
      sources.alternatives,
      "Running Lean, chapter 2: Customer Segments and Early Adopters",
      t(
        "Use the segment discussion to distinguish the district total from shops that meet all three pilot conditions.",
        "Dùng phần về phân khúc để phân biệt toàn bộ quầy trong địa bàn với những quầy đủ ba điều kiện thử.",
      ),
    ),
    check: [
      t(
        "One report gives the percentage of all shops using digital payments. Another gives the percentage of a vendor's customers able to export statements. Can the product of the percentages estimate the number of shops that meet both conditions?",
        "Một báo cáo cho tỷ lệ toàn bộ quầy dùng thanh toán số. Báo cáo khác cho tỷ lệ khách của một nhà cung cấp xuất được bảng kê. Có thể nhân hai tỷ lệ để ước tính số quầy đủ cả hai điều kiện không?",
      ),
      t(
        "No. Check the populations and measure or justify the overlap first.",
        "Không. Kiểm tra hai nhóm quan sát và đo hoặc giải thích căn cứ xác định phần giao trước.",
      ),
      t(
        "Yes, because both measures are percentages.",
        "Có, vì cả hai đều là tỷ lệ phần trăm.",
      ),
      t(
        "Yes, if the smaller percentage is rounded down.",
        "Có, nếu làm tròn xuống tỷ lệ nhỏ hơn.",
      ),
    ],
    explanation: t(
      "The reports have different denominators and supply no conditional rate for the target group. Multiplication would assume an unsupported relationship.",
      "Hai báo cáo dùng mẫu số khác nhau và không cho tỷ lệ có điều kiện trong nhóm mục tiêu. Nhân chúng là thêm một giả định chưa có căn cứ.",
    ),
    minutes: 20,
    workshop: true,
  }),
  fintechLesson({
    key: "track-activation-across-business-and-consumer-channels",
    title: t(
      "Compare distribution channels at the same activation point",
      "So các kênh tiếp cận tại cùng mốc bắt đầu sử dụng",
    ),
    concept: t(
      "A business-to-business channel reaches an organization or its decision maker. A consumer channel reaches an individual buyer or user. For Sổ Quầy, a trade association reaches merchant owners while a public app page may reach many consumers who do not reconcile store payouts. Reach is exposure; activation is a first successful use of a specified workflow. A large flow of impressions may contribute little to the intended business outcome.",
      "Kênh doanh nghiệp tiếp cận tổ chức hoặc người quyết định thay tổ chức. Kênh người tiêu dùng tiếp cận người mua hoặc người dùng cá nhân. Với Sổ Quầy, hiệp hội ngành tiếp cận chủ quầy, còn trang ứng dụng công khai có thể thu hút nhiều người không làm đối soát. Tiếp cận nghĩa là thấy thông tin; bắt đầu sử dụng ở đây nghĩa là hoàn thành được công việc đã nêu lần đầu. Nhiều lượt thấy chưa chắc đem lại kết quả kinh doanh cần đo.",
    ),
    method: t(
      "Define one unique eligible shop, not one impression or device, as the comparison unit. Specify what qualifies as an activation, the observation window, and how duplicate shop IDs are treated. Compare observed activations and the cost per activation, not just raw reach. Do not assume that an early activation is renewal or payment.",
      "Chọn một quầy đủ điều kiện, không phải một lượt xem hay thiết bị, làm đơn vị so sánh. Nêu thế nào là bắt đầu dùng thành công, đo trong bao lâu và xử lý mã quầy trùng ra sao. So số quầy đã bắt đầu dùng và chi phí cho mỗi quầy đó, không chỉ so lượt tiếp cận. Bắt đầu dùng chưa đồng nghĩa gia hạn hay thanh toán.",
    ),
    worked: t(
      "For one fixed week, the association reaches 40 eligible shops and 12 complete a first verified match. The app page reaches 90 eligible shops and nine do so. Activation is 12/40 = 30% versus 9/90 = 10%. If the campaign outlays are 600,000 and 450,000 VND, respectively, both channels cost 50,000 VND per verified activation. Higher reach did not improve this cost.",
      "Trong một tuần cố định, hiệp hội tiếp cận 40 quầy đủ điều kiện và 12 quầy hoàn tất lần ghép đầu đã xác minh. Trang ứng dụng tiếp cận 90 quầy đủ điều kiện và có 9 quầy làm được. Tỷ lệ là 12/40 = 30% so với 9/90 = 10%. Nếu hai kênh lần lượt tốn 600.000 và 450.000 đồng, cả hai đều tốn 50.000 đồng mỗi quầy đã bắt đầu dùng thành công. Tiếp cận rộng hơn không làm chi phí này thấp hơn.",
    ),
    variation: t(
      "Four activated shops report seeing both channels. A comparison of attributed results needs an explicit rule, such as first recorded eligible contact before activation, or a design that assigns shops to nonoverlapping groups. Neither label alone proves which channel caused the use.",
      "Bốn quầy đã dùng cho biết họ thấy cả hai kênh. Muốn phân bổ kết quả, cần nêu rõ quy tắc, chẳng hạn lần tiếp cận đủ điều kiện đầu tiên được ghi trước khi dùng, hoặc bố trí thử với các nhóm quầy không trùng. Dán nhãn cho mỗi lượt chưa chứng minh kênh nào gây ra việc sử dụng.",
    ),
    practice: [
      t(
        "Two comparable channels have no shared shops. A reached 50 eligible shops, 10 completed a first verified match, and campaign outlay was 400,000 VND. B reached 80 eligible shops, 16 completed the match, and cost 960,000 VND. Report the two rates and costs per activation and state which channel has the lower observed cost per activation.",
        "Hai kênh có điều kiện đo như nhau và không trùng quầy. A tiếp cận 50 quầy đủ điều kiện, 10 quầy có lần ghép đầu đã xác minh, tốn 400.000 đồng. B tiếp cận 80 quầy, 16 quầy hoàn tất ghép, tốn 960.000 đồng. Tính hai tỷ lệ và chi phí mỗi quầy hoàn tất lần đầu, rồi chọn kênh có chi phí này thấp hơn.",
      ),
      t(
        "A: 10/50 = 20% and 400,000/10 = 40,000 VND per activation. B: 16/80 = 20% and 960,000/16 = 60,000 VND. A has lower cost per activation; B has more activations at greater spend. The trial cannot decide which gives more paying renewals.",
        "A: 10/50 = 20%, chi phí 400.000/10 = 40.000 đồng mỗi quầy hoàn tất lần đầu. B: 16/80 = 20%, chi phí 960.000/16 = 60.000 đồng. A ít tốn tiền hơn cho mỗi quầy; B có nhiều quầy bắt đầu dùng hơn nhưng chi nhiều hơn. Chưa thể kết luận kênh nào giữ được nhiều khách trả tiền hơn.",
      ),
    ],
    check: [
      t(
        "A channel reaches 100 eligible shops. Twenty start the workflow, but only eight make a verified match. The stated metric is first verified match among shops reached. What is its value?",
        "Một kênh tiếp cận 100 quầy đủ điều kiện. Có 20 quầy bắt đầu, nhưng chỉ 8 quầy ghép thành công và được xác minh. Chỉ số đã nêu là lần ghép đầu được xác minh trong nhóm đã tiếp cận. Giá trị là bao nhiêu?",
      ),
      t("8%", "8%"),
      t("20%", "20%"),
      t("40%", "40%"),
    ],
    explanation: t(
      "Use eight verified completions over all 100 shops reached. Eight divided by 20 answers a different question: completion among starters.",
      "Lấy 8 lượt đạt đã xác minh chia cho 100 quầy được tiếp cận. Chia 8 cho 20 cho biết tỷ lệ hoàn thành trong nhóm đã bắt đầu, là câu hỏi khác.",
    ),
    minutes: 20,
    workshop: true,
  }),
];
