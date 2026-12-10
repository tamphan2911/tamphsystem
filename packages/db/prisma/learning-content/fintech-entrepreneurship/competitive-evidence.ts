import { fintechLesson, source, sources, t } from "./model";

const forces =
  "https://www.isc.hbs.edu/strategy/business-strategy/Pages/the-five-forces.aspx";

export const competitiveEvidence = [
  fintechLesson({
    key: "compare-substitutes-on-total-work-not-subscription-price",
    title: t(
      "Compare substitutes on the full cost of doing the job",
      "So phương án thay thế theo toàn bộ chi phí làm việc",
    ),
    concept: t(
      "A substitute meets the same need by a different method. A free template may have no subscription price yet require staff time and repeated review. Total operating cost combines the cash fees with comparable time and correction costs. A one-time setup cost belongs in the period in which it is incurred, rather than being silently treated as monthly.",
      "Phương án thay thế đáp ứng cùng nhu cầu bằng cách khác. Mẫu miễn phí không mất tiền thuê bao nhưng có thể tốn giờ nhân viên và công kiểm tra lại. Tổng chi phí vận hành gồm phí trả bằng tiền, giá trị thời gian và công sửa sai trên cùng cơ sở so sánh. Khoản cài đặt một lần nên ghi đúng kỳ phát sinh, không tự tính thành phí hằng tháng.",
    ),
    method: t(
      "Define the output first, including the accuracy check. Multiply directly measured staff hours by the same hourly value in both alternatives. Include fees and only incremental costs; list costs input by assumption separately. Compare the first month with an ongoing month on the same workload.",
      "Trước hết nêu kết quả cần đạt và bước kiểm độ chính xác. Lấy số giờ nhân viên đo được nhân cùng một đơn giá giờ cho hai phương án. Cộng phí và những chi phí phát sinh thêm, ghi riêng số nào chỉ là giả định. So tháng đầu và tháng vận hành đều đặn trên cùng khối lượng công việc.",
    ),
    worked: t(
      "A paper ledger requires 11 hours per month including follow-up, and an app needs 4 hours for the same verified output. At 70,000 VND per hour the ledger costs 770,000; the app costs 280,000 in time plus a 290,000 subscription. A one-time 250,000 setup makes its first month 820,000 and later months 570,000. A free price does not mean zero cost, and a cheaper ongoing month does not make onboarding free.",
      "Sổ giấy cần 11 giờ mỗi tháng kể cả xử lý sai lệch; ứng dụng cần 4 giờ để cho cùng kết quả đã kiểm. Định giá 70.000 đồng/giờ, sổ giấy tốn 770.000; ứng dụng tốn 280.000 tiền công và 290.000 phí tháng. Thêm 250.000 cài đặt một lần, tháng đầu dùng ứng dụng tốn 820.000, các tháng sau 570.000. Không thu phí không có nghĩa không tốn chi; tháng sau rẻ hơn không có nghĩa cài đặt miễn phí.",
    ),
    variation: t(
      "If the cheaper workflow misses important entries, include the cost of bringing it up to the same checked standard or state that the workflows are not equivalent. Do not hide unverified work in an average completion time.",
      "Nếu cách rẻ hơn bỏ sót giao dịch quan trọng, tính thêm công để đạt cùng chuẩn kiểm tra hoặc nói rõ hai cách chưa cho kết quả tương đương. Đừng gộp việc chưa kiểm xong vào thời gian hoàn tất trung bình.",
    ),
    practice: [
      t(
        "A cooperative values time at 80,000 VND per hour. A spreadsheet takes 9 hours each month; a service needs 3 hours plus a 380,000 VND monthly fee and 210,000 one-time setup. Outputs meet the same checks. Compare both first months and an ongoing month, and say when cumulative app cost first becomes lower if conditions remain unchanged.",
        "Hợp tác xã tính thời gian 80.000 đồng/giờ. Bảng tính cần 9 giờ mỗi tháng; dịch vụ cần 3 giờ, phí tháng 380.000 đồng và cài đặt một lần 210.000. Hai cách đều đạt cùng tiêu chí kiểm. So chi phí tháng đầu và tháng thường, rồi tìm tháng đầu tiên tổng chi lũy kế của dịch vụ thấp hơn nếu các điều kiện không đổi.",
      ),
      t(
        "The spreadsheet costs 720,000 VND per month. The service costs 830,000 in month one and 620,000 later. Cumulative through month two: 1,450,000 versus 1,440,000 for the spreadsheet. Through month three: 2,070,000 versus 2,160,000, so the service is first cheaper in month three.",
        "Bảng tính tốn 720.000 đồng mỗi tháng. Dịch vụ tốn 830.000 tháng đầu và 620.000 các tháng sau. Hết tháng hai: dịch vụ 1.450.000, bảng tính 1.440.000. Hết tháng ba: dịch vụ 2.070.000, bảng tính 2.160.000, nên đến tháng ba dịch vụ mới rẻ hơn về lũy kế.",
      ),
    ],
    reading: source(
      forces,
      "Harvard ISC, Five Forces: Threat of Substitute Products or Services",
      t(
        "Use the price-performance comparison to explain why the paid and unpaid workflows can still compete.",
        "Dựa vào phần so giá và kết quả để giải thích vì sao cách có phí và không phí vẫn cạnh tranh với nhau.",
      ),
    ),
    check: [
      t(
        "An app is cheaper per month than a manual workflow after installation. Can the team conclude it costs less during month one?",
        "Sau khi cài, ứng dụng rẻ hơn cách làm tay theo tháng. Có thể kết luận tháng đầu cũng rẻ hơn không?",
      ),
      t(
        "Not until one-time costs are included in month one.",
        "Chưa thể kết luận nếu chưa tính chi phí một lần ở tháng đầu.",
      ),
      t(
        "Yes; lower recurring cost guarantees lower cost at every date.",
        "Có; chi đều đặn thấp hơn thì mọi kỳ đều thấp hơn.",
      ),
      t(
        "Yes; staff time counts only for the manual alternative.",
        "Có; chỉ cách làm tay mới cần tính giờ nhân viên.",
      ),
    ],
    explanation: t(
      "Onboarding is an additional cost in the first period. The recurring advantage can offset it only after enough periods.",
      "Cài đặt làm phát sinh chi phí trong kỳ đầu. Phần tiết kiệm hằng tháng cần thời gian để bù lại chi phí đó.",
    ),
    minutes: 25,
  }),
  fintechLesson({
    key: "calculate-how-much-volume-depends-on-one-upstream-source",
    title: t(
      "Map shared suppliers behind different vendor names",
      "Tìm nguồn phụ thuộc chung sau các tên nhà cung cấp",
    ),
    concept: t(
      "Supplier dependence comes from the input a service cannot replace by the required time. Concentration is the share of a relevant workload dependent on a common source. Two contracts do not automatically yield two independent supply routes: both direct vendors may depend on the same processor or data provider.",
      "Phụ thuộc nhà cung cấp xuất hiện khi không thể thay một đầu vào trong thời hạn cần thiết. Mức tập trung là tỷ trọng công việc dựa vào một nguồn chung. Có hai hợp đồng chưa chắc có hai đường cung cấp độc lập: cả hai bên ký trực tiếp có thể cùng dựa vào một đơn vị xử lý hoặc nguồn dữ liệu.",
    ),
    method: t(
      "Map eligible volume once per route, then record the actual upstream source for each route. Add volumes sharing a source without counting redundant copies of the same work twice. For an outage, list service that remains independent and check whether it has enough verified capacity. The share measures exposure to a disruption, not its probability.",
      "Ghi khối lượng đủ điều kiện một lần cho mỗi đường xử lý, rồi xác định nguồn phía sau. Cộng lượng của các đường cùng nguồn, không đếm hai lần nếu chỉ là bản sao của cùng công việc. Khi nguồn gián đoạn, nêu đường nào còn độc lập và công suất đã thử có đủ không. Tỷ trọng phản ánh mức bị ảnh hưởng nếu gián đoạn, không phải xác suất gián đoạn.",
    ),
    worked: t(
      "Sổ Quầy processes 100 batches: 45 through Vendor K and 30 through Vendor L share source X; 25 through Vendor M use source Y. Dependence on X is 75/100 = 75%, not K's 45%. If X fails and M can absorb 12 additional batches, 63 remain uncovered by the tested routes. Do not treat a provider with a new label but the same source as an extra recovery path.",
      "Sổ Quầy xử lý 100 lô: 45 qua K và 30 qua L cùng dùng nguồn X; 25 qua M dùng nguồn Y. Phụ thuộc X là 75/100 = 75%, không phải 45% của riêng K. Nếu X lỗi và M xử lý thêm được 12 lô, vẫn còn 63 lô chưa có đường đã thử để thay thế. Đổi tên nhà cung cấp nhưng không đổi nguồn không tạo thêm cách khôi phục.",
    ),
    variation: t(
      "If an external route and an internal manual route rely on the same inaccessible record, they share the same failure for that task. Compare at the step that actually blocks release, rather than labeling all in-house work as independent.",
      "Nếu đường đối tác và đường làm tay nội bộ đều cần cùng hồ sơ đang không lấy được, chúng cùng vướng một lỗi ở việc đó. Hãy so tại bước làm nghẽn kết quả, không mặc định mọi thứ làm nội bộ đều độc lập.",
    ),
    practice: [
      t(
        "A total of 150 distinct batches is routed 48 to D, 57 to E and 45 to F. D and E share a data origin; F is independent and can accept 18 extra batches before closing. Compute the common-source share and remaining uncovered batches if the common source goes down. What evidence would justify raising F's assumed capacity?",
        "Có 150 lô khác nhau: D nhận 48, E nhận 57, F nhận 45. D và E cùng nguồn dữ liệu; F độc lập và nhận thêm tối đa 18 lô trước giờ chốt. Tính tỷ trọng phụ thuộc chung và số lô còn chưa có đường xử lý nếu nguồn chung mất. Cần chứng từ gì mới nâng được công suất giả định của F?",
      ),
      t(
        "Common source: (48 + 57)/150 = 70%. Of the 105 affected batches, only 18 can move in time, leaving 87 uncovered. Verify a timed drill at realistic load with accepted outcomes from the independent source, not just successful downloads or a sales estimate.",
        "Nguồn chung: (48 + 57)/150 = 70%. Trong 105 lô bị ảnh hưởng, chỉ chuyển kịp 18, còn 87 chưa xử lý được. Cần diễn tập có giới hạn thời gian với lượng việc thực tế và đếm kết quả đã kiểm từ nguồn độc lập, không chỉ đếm lượt tải được hay dùng công suất do bên bán báo.",
      ),
    ],
    reading: source(
      "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/20",
      "Basel ORR20, paragraphs 20.25–20.31: dependencies and substitution",
      t(
        "Identify one dependency that a map of contract names would miss. This is a banking benchmark, not a rule for the exercise.",
        "Chỉ ra một mắt xích mà danh sách tên trên hợp đồng có thể bỏ sót. Đây là chuẩn tham chiếu cho ngân hàng, không phải quy tắc của bài.",
      ),
    ),
    check: [
      t(
        "Vendors A and B are separately owned but use the same statement issuer. Can B handle an outage at that issuer just because it has a different contract?",
        "A và B khác chủ sở hữu nhưng dùng cùng đơn vị phát hành bảng kê. Khi đơn vị đó lỗi, chỉ vì B ký hợp đồng riêng nên B xử lý thay được không?",
      ),
      t(
        "No; test a path that can actually obtain the required records independently.",
        "Không; cần thử đường thực sự lấy được hồ sơ cần thiết từ nguồn độc lập.",
      ),
      t(
        "Yes; separate ownership guarantees a different source.",
        "Có; khác chủ sở hữu bảo đảm khác nguồn.",
      ),
      t(
        "Yes; the outage only affects the company named first.",
        "Có; gián đoạn chỉ ảnh hưởng công ty được ghi trước.",
      ),
    ],
    explanation: t(
      "The failure affects an upstream dependency shared by both contracts. The operational path, not the purchase agreement, determines whether records are still available.",
      "Lỗi nằm ở nguồn phía sau mà hai hợp đồng cùng dùng. Hồ sơ còn lấy được hay không phụ thuộc đường xử lý thực tế, không phụ thuộc số hợp đồng đã ký.",
    ),
    minutes: 24,
  }),
  fintechLesson({
    key: "compare-pilot-exclusivity-before-discount-commitment",
    title: t(
      "Price exclusivity without treating demand as guaranteed",
      "Tính đổi chác của độc quyền khi nhu cầu chưa chắc chắn",
    ),
    concept: t(
      "An exclusivity term restricts alternatives for specified services, territory, customers, or time. A discount is an observable cash benefit; forgone sales or the loss of a fallback are separate effects to estimate and test. Separating those items keeps a headline saving from standing in for the entire choice.",
      "Điều khoản độc quyền giới hạn lựa chọn khác đối với dịch vụ, khu vực, nhóm khách hoặc thời gian nhất định. Giảm phí là khoản tiết kiệm thấy được; doanh số có thể mất hoặc việc không còn đường dự phòng là ảnh hưởng khác cần ước tính và kiểm. Tách các mục này để một con số giảm phí không thay cho toàn bộ quyết định.",
    ),
    method: t(
      "State exactly which alternative a draft clause would block. Compare the discount and the other route's foregone contribution under low, base, and high volumes. Keep obligations during failure and after exit in separate rows. If the downside depends on an unverified sales assumption, propose a short reversible test before a longer commitment.",
      "Nêu rõ dự thảo điều khoản chặn lựa chọn nào. So tiền giảm phí với mức đóng góp bị mất từ kênh kia ở sản lượng thấp, cơ sở và cao. Ghi riêng nghĩa vụ khi có sự cố và sau khi rời đối tác. Nếu kết quả bất lợi phụ thuộc dự báo doanh số chưa kiểm, đề xuất thử ngắn có thể quay lại trước khi cam kết dài.",
    ),
    worked: t(
      "A three-month exclusive contract saves 500,000 VND per month and blocks a referral route. If that route would bring 12 paid stalls per month earning 55,000 contribution each after direct costs, it would contribute 660,000 per month. Under that scenario the discount leaves the venture 160,000 worse off per month before continuity effects. The conclusion depends on whether the excluded sales would actually be incremental.",
      "Hợp đồng độc quyền ba tháng giảm 500.000 đồng mỗi tháng nhưng chặn một kênh giới thiệu. Nếu kênh đó mang thêm 12 quầy trả phí mỗi tháng, mỗi quầy đóng góp 55.000 sau chi trực tiếp, tổng đóng góp là 660.000. Theo kịch bản đó, nhận giảm phí vẫn thiệt 160.000 mỗi tháng, chưa xét gián đoạn. Kết quả phụ thuộc số quầy ấy có thực sự là khách tăng thêm hay không.",
    ),
    variation: t(
      "A narrow exclusivity clause may allow existing backup or emergency sourcing. Check actual scope instead of assuming all alternative access is blocked, and test any allowed fallback separately from the marketing channel.",
      "Điều khoản độc quyền hẹp có thể vẫn cho giữ nguồn dự phòng cũ hoặc lấy nguồn khẩn cấp. Đọc đúng phạm vi thay vì mặc định chặn mọi cách khác, rồi kiểm đường dự phòng được phép tách khỏi kênh tìm khách.",
    ),
    practice: [
      t(
        "A vendor discounts 900,000 VND over three months if the team drops another referral program. Each incremental customer through the other program would contribute 75,000 VND over the same period. Find the number of lost customers that makes the cash items equal. Compare a low loss of 8 and a high loss of 16; name a noncash risk still to verify.",
        "Nhà cung cấp giảm 900.000 đồng trong ba tháng nếu nhóm bỏ chương trình giới thiệu khác. Mỗi khách tăng thêm từ chương trình kia đóng góp 75.000 đồng trong cùng kỳ. Tính số khách mất làm hai khoản tiền bằng nhau. So trường hợp mất 8 và 16 khách, rồi nêu một rủi ro ngoài tiền cần kiểm.",
      ),
      t(
        "The amounts are equal at 900,000/75,000 = 12 customers. At 8, lost contribution is 600,000, leaving a 300,000 saving. At 16, it is 1,200,000, which exceeds the discount by 300,000. Verify whether the clause also prevents a reliable alternative during outage or exit.",
        "Bằng nhau khi mất 900.000/75.000 = 12 khách. Mất 8 khách thì giảm đóng góp 600.000, vẫn tiết kiệm 300.000. Mất 16 thì giảm 1.200.000, cao hơn phần giảm phí 300.000. Kiểm điều khoản có cấm dùng nguồn thay thế đáng tin khi gián đoạn hoặc rời bên cũ không.",
      ),
    ],
    reading: source(
      sources.alternatives,
      "Running Lean, chapter 2: existing alternatives",
      t(
        "List the specific alternative given up, and identify which assumption about it still needs a test.",
        "Nêu rõ lựa chọn bị từ bỏ và giả định nào về lựa chọn đó vẫn phải thử.",
      ),
    ),
    check: [
      t(
        "A discount offsets expected lost sales in the base case but blocks the only tested fallback. What does the price calculation establish?",
        "Khoản giảm phí bù phần doanh số mất trong kịch bản cơ sở nhưng chặn đường dự phòng duy nhất đã thử. Phép tính giá xác nhận được gì?",
      ),
      t(
        "It compares modeled cash terms, not whether the remaining service can recover.",
        "Nó chỉ so các khoản tiền trong mô hình, không xác nhận dịch vụ còn lại khôi phục được.",
      ),
      t(
        "It establishes service continuity because the savings are positive.",
        "Nó xác nhận dịch vụ vẫn chạy vì số tiết kiệm dương.",
      ),
      t(
        "It proves customers cannot leave.",
        "Nó chứng minh khách không thể rời đi.",
      ),
    ],
    explanation: t(
      "Continuity is a separate constraint. A positive saving does not supply an independent path or prove a recovery result.",
      "Duy trì hoạt động là điều kiện riêng. Tiết kiệm tiền không tạo nguồn độc lập và không chứng minh khôi phục được.",
    ),
    minutes: 24,
  }),
];
