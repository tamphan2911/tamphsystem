import { t } from "./model";
import { passage, reference, transfer } from "./transfer";

export const platformTransfer = [
  transfer({
    key: "compare-direct-matching-with-an-intermediated-market",
    title: t(
      "Compare direct matching with an intermediary that bears risk",
      "So sánh ghép trực tiếp với mô hình trung gian chịu rủi ro",
    ),
    minutes: 24,
    concept: t(
      "Online access removes some search and geographic barriers; it does not remove intermediation. A marketplace may only introduce the parties, or it may also fund transactions and bear nonpayment. Identify who holds the claim, who services it and who bears the loss. A digital interface alone answers none of those questions.",
      "Tiếp cận trực tuyến giúp bớt chi phí tìm kiếm và bớt phụ thuộc vào địa điểm, nhưng không làm khâu trung gian biến mất. Nền tảng có thể chỉ ghép các bên, hoặc còn ứng vốn và chịu mất tiền khi bên mua không trả. Hãy xác định ai có quyền đòi tiền, ai theo dõi và thu nợ, và ai chịu lỗ. Chỉ nhìn giao diện thì không biết được những điều đó.",
    ),
    method: t(
      "Draw four columns: origination, funding, servicing and loss. Enter the responsible party for each contract. Compare the costs and benefits separately: direct matching can widen choice but leaves verification and collection work; funded intermediation can bridge time but adds a financing need and risk.",
      "Lập bốn cột: tiếp nhận giao dịch, cấp vốn, theo dõi thu tiền và chịu lỗ. Ghi bên chịu trách nhiệm ở mỗi cột theo hợp đồng. So riêng lợi ích và chi phí: ghép trực tiếp có thể tăng lựa chọn nhưng vẫn phải xác minh và thu tiền; trung gian ứng vốn giúp bù chênh lệch thời gian nhưng cần tiền ứng và có thể chịu lỗ.",
    ),
    assignedReading: passage(
      4,
      "lending business models",
      t(
        "Compare marketplace lending with balance-sheet lending. Identify who funds the loan in each description.",
        "So mô hình kết nối bên vay với bên cấp vốn và mô hình dùng vốn trên bảng cân đối. Ai cấp vốn trong mỗi mô hình?",
      ),
    ),
    worked: t(
      "On a 20 million VND order, a matching platform collects a fixed fee and the seller carries the buyer's receivable. The buyer pays 14 after a dispute; the seller absorbs the 6 shortfall under these terms. A second platform buys the same claim upfront for 18 without recourse. It receives the same 14 and loses 4 relative to the 18 it paid; the seller retains 18.",
      "Đơn hàng trị giá 20 triệu đồng. Nền tảng ghép bên mua và bên bán chỉ thu phí cố định; khoản phải thu vẫn thuộc người bán. Sau tranh chấp, người mua trả 14 triệu; theo điều khoản này người bán thiếu 6 triệu. Nền tảng thứ hai mua đứt khoản phải thu với giá 18 triệu. Nền tảng thu lại 14 triệu nên lỗ 4 triệu so với giá mua; người bán giữ 18 triệu.",
    ),
    variationTitle: t(
      "Recourse moves risk back",
      "Quyền truy đòi có thể chuyển rủi ro về người bán",
    ),
    variation: t(
      "If the second contract requires the seller to repurchase the unpaid 6 at face value, the seller's net receipt becomes 12 and the platform receives 20 in total before costs. The clause, not the website's label, changes who ultimately carries the unpaid claim.",
      "Nếu hợp đồng thứ hai buộc người bán mua lại phần chưa trả theo mệnh giá 6 triệu, người bán thực giữ 12 triệu và nền tảng thu tổng cộng 20 triệu trước chi phí. Chính điều khoản, không phải tên gọi trên trang, quyết định ai còn giữ khoản chưa thu.",
    ),
    practice: [
      t(
        "A platform pays 27 million without recourse for a claim with face value 30. The customer pays 25. Find the platform's cash result and the original seller's receipt.",
        "Nền tảng mua đứt khoản phải thu mệnh giá 30 triệu với giá 27 triệu. Khách trả 25 triệu. Tính chênh lệch tiền của nền tảng và số người bán ban đầu thực nhận.",
      ),
      t(
        "The platform collects 2 million less than it paid. The seller still receives 27 million. The discount to face value is not a second payment by the seller.",
        "Nền tảng thu ít hơn giá mua 2 triệu. Người bán vẫn nhận 27 triệu. Phần chênh so với mệnh giá không phải khoản người bán phải trả thêm.",
      ),
    ],
    check: [
      t(
        "A marketplace buys a 15 million VND claim for 12 without recourse and later collects 9. Ignore fees. Who bears the loss relative to the purchase price, and how much?",
        "Nền tảng mua đứt khoản phải thu 15 triệu với giá 12 triệu, sau đó thu được 9 triệu. Bỏ qua phí. Ai lỗ so với giá mua và lỗ bao nhiêu?",
      ),
      t("The platform loses 3 million.", "Nền tảng lỗ 3 triệu đồng."),
      t("The seller must cover 6 million.", "Người bán phải bù 6 triệu đồng."),
      t(
        "No party loses because a digital platform arranged it.",
        "Không bên nào lỗ vì giao dịch thực hiện trên nền tảng số.",
      ),
    ],
  }),
  transfer({
    key: "compare-price-time-and-equal-share-allocation",
    title: t(
      "Compare market rules at a common supply limit",
      "So các quy tắc phân bổ với cùng giới hạn nguồn cung",
    ),
    minutes: 26,
    concept: t(
      "A clearing rule determines which compatible requests receive scarce units. Price priority selects stronger bids; time priority breaks ties by arrival. Proportional division can spread access among ties but may require rounding and favors larger requested quantities. A clearing rule allocates a fixed supply; it does not create more units.",
      "Quy tắc khớp quyết định yêu cầu nào được nhận hàng khi số lượng có hạn. Ưu tiên giá chọn mức đặt cao hơn; nếu ngang giá, có thể ưu tiên ai đến trước. Chia theo tỷ lệ giúp nhiều bên cùng được nhận, nhưng có thể phải làm tròn và người đặt nhiều sẽ được nhiều hơn. Quy tắc khớp chỉ chia số hàng sẵn có, không tạo thêm hàng.",
    ),
    method: t(
      "List price, quantity and timestamp separately. Fill all higher bids before the marginal price. At the marginal price either fill in timestamp order or divide the remaining units in proportion to requested quantities. State the integer tie-break before inspecting who benefits.",
      "Ghi riêng giá, số lượng và giờ đặt. Cấp đủ cho các mức giá cao hơn trước khi xét giá biên. Tại giá biên, cấp theo thứ tự giờ hoặc chia số còn lại theo tỷ lệ số lượng đặt. Nếu cần chia số nguyên, công bố cách xử lý phần lẻ trước khi xem ai được lợi.",
    ),
    worked: t(
      "Supply is 12 units. A bids for 4 at 110 thousand VND each; B and C each request 8 at 100 thousand, with B earlier. A gets 4. Price-time allocates the remaining 8 to B; proportional allocation gives B 4 and C 4. Both clear 12 units; three people receive a unit under the second rule and two under the first.",
      "Có 12 đơn vị. A đặt 4 ở giá 110 nghìn đồng một đơn vị; B và C mỗi bên đặt 8 ở giá 100 nghìn, B đến trước. A nhận 4. Ưu tiên giá rồi đến giờ thì B nhận cả 8 còn lại; chia theo tỷ lệ thì B và C mỗi bên nhận 4. Hai cách cùng phân hết 12, nhưng cách thứ hai có ba người nhận thay vì hai.",
    ),
    variationTitle: t(
      "Separate the price paid from priority",
      "Tách giá phải trả khỏi thứ tự được nhận",
    ),
    variation: t(
      "If the rule charges everyone the lowest accepted bid, A pays 100 thousand per unit despite bidding 110. A still has priority. Under pay-as-bid, A instead pays 110. The allocation is the same in this fixed-bid comparison, but bids can change once users know the rule.",
      "Nếu mọi người trả theo mức đặt thấp nhất đã được nhận, A trả 100 nghìn mỗi đơn vị dù đặt 110. A vẫn được ưu tiên. Nếu ai đặt giá nào trả giá đó, A trả 110. Với các lệnh cố định ở đây, hàng được chia giống nhau; khi biết quy tắc, người mua có thể đổi mức giá đặt.",
    ),
    practice: [
      t(
        "Supply is 10. A requests 4 at the higher price. At the next price, B requests 6 and C requests 3; C arrives earlier. Compare time priority with proportional allocation.",
        "Có 10 đơn vị. A đặt 4 ở mức giá cao hơn. Ở mức giá kế tiếp, B đặt 6, C đặt 3 và C đến trước. So cách ưu tiên theo giờ với cách chia theo tỷ lệ.",
      ),
      t(
        "A receives 4 either way. Time priority gives C 3 then B 3. Proportional allocation gives B 4 and C 2 because the requested ratio is 2:1 and six remain.",
        "A đều nhận 4. Theo giờ, C nhận 3 rồi B nhận 3. Theo tỷ lệ, B nhận 4 và C nhận 2 vì tỷ lệ đặt là 2:1 và còn 6 đơn vị.",
      ),
    ],
    check: [
      t(
        "Six units remain at a tied price. The early request is for 8 and the late request is for 4. What is the early/late allocation under proportional allocation?",
        "Còn 6 đơn vị ở cùng mức giá. Người đến trước đặt 8, người đến sau đặt 4. Chia theo tỷ lệ thì người đến trước và sau lần lượt nhận bao nhiêu?",
      ),
      t("4 / 2 units.", "4 / 2 đơn vị."),
      t("6 / 0 units.", "6 / 0 đơn vị."),
      t("3 / 3 units.", "3 / 3 đơn vị."),
    ],
  }),
  transfer({
    key: "interpret-a-binary-prediction-quote-with-a-spread",
    title: t(
      "Interpret an event quote without calling it a forecast guarantee",
      "Đọc báo giá theo sự kiện mà không coi đó là dự báo chắc chắn",
    ),
    minutes: 25,
    concept: t(
      "A binary prediction contract pays a fixed amount if a specified event is verified, and zero otherwise. It trades exposure to an outcome rather than funding the project that causes it. A normalized transaction price can suggest market beliefs under assumptions about risk, participation and frictions. Wide bid-ask spreads or few trades weaken that interpretation.",
      "Hợp đồng dự đoán nhị phân trả một khoản cố định nếu sự kiện quy định được xác nhận, và trả 0 nếu không xảy ra. Giao dịch là mua quyền nhận tiền theo kết quả, không phải cấp vốn cho dự án tạo ra kết quả đó. Tỷ số giá giao dịch trên khoản chi trả có thể gợi ý kỳ vọng thị trường nếu các giả định về rủi ro, người tham gia và chi phí phù hợp. Chênh giá mua bán lớn hoặc giao dịch thưa làm cách diễn giải này kém tin cậy.",
    ),
    method: t(
      "Read the event definition, resolution time and verifier. Divide the bid and ask by the payoff to express an indicative range; a midpoint is descriptive, not necessarily a trade or a calibrated probability. Keep this a classroom simulation with no cash stakes.",
      "Đọc định nghĩa sự kiện, thời điểm chốt và nguồn xác nhận. Chia giá mua và giá bán cho số tiền chi trả để có khoảng giá chuẩn hóa. Điểm giữa chỉ tóm tắt báo giá, không nhất thiết là giá đã khớp hay xác suất đã được kiểm định. Bài chỉ mô phỏng, không dùng tiền thật.",
    ),
    assignedReading: reference(
      "https://www.frbsf.org/wp-content/uploads/wp06-11bk.pdf#page=4",
      "Wolfers and Zitzewitz, Interpreting Prediction Market Prices as Probabilities, §2",
      t(
        "Find the binary payoff rule and the assumptions the authors make about traders before interpreting prices.",
        "Tìm quy tắc chi trả nhị phân và các giả định về người giao dịch trước khi diễn giải giá.",
      ),
    ),
    worked: t(
      "A synthetic contract pays 100 points if a delivery is verified by Friday. Bid is 56 and ask is 72; the normalized range is 0.56–0.72 and midpoint 0.64. A student wishing to buy immediately faces 72, not 64. A pledge of 72 to help deliver the parcel would be a different transaction.",
      "Hợp đồng giả lập trả 100 điểm nếu xác nhận giao hàng trước hạn thứ Sáu. Giá đặt mua 56, giá chào bán 72; khoảng chuẩn hóa là 0,56–0,72, điểm giữa 0,64. Muốn mua ngay thì phải chấp nhận giá 72 chứ không phải 64. Góp 72 điểm để giúp giao hàng là một giao dịch khác.",
    ),
    variationTitle: t(
      "Equal midpoints can conceal different quote quality",
      "Cùng điểm giữa nhưng mức độ chắc chắn của báo giá khác nhau",
    ),
    variation: t(
      "Bid 62 and ask 66 give the same midpoint and a much narrower spread. Check quote size and timestamps before concluding the contract is liquid. Neither quote tells you whether the scheduled delivery changes the causal effect of a platform policy.",
      "Giá mua 62 và giá bán 66 cho cùng điểm giữa nhưng chênh lệch hẹp hơn nhiều. Xem thêm khối lượng chào và thời điểm ghi giá trước khi kết luận thị trường dễ giao dịch.",
    ),
    practice: [
      t(
        "A contract pays 200 points. Compare quotes A: 110/150 and B: 125/135. Compute both normalized spreads and say which reports a narrower price range.",
        "Hợp đồng trả 200 điểm. So giá mua/bán A: 110/150 và B: 125/135. Tính độ rộng chuẩn hóa của mỗi khoảng và xác định khoảng nào hẹp hơn.",
      ),
      t(
        "Both midpoints are 0.65. A's normalized spread is 40/200 = 0.20, while B's is 10/200 = 0.05. B is narrower; this alone does not validate forecasts.",
        "Điểm giữa đều là 0,65. Khoảng A rộng 40/200 = 0,20; khoảng B rộng 10/200 = 0,05. B hẹp hơn, nhưng chỉ vậy chưa đủ để kiểm định độ chính xác dự báo.",
      ),
    ],
    check: [
      t(
        "A binary contract pays 200 points. Bid/ask is 100/140. What does the midpoint show?",
        "Hợp đồng nhị phân trả 200 điểm. Giá mua/bán là 100/140. Điểm giữa cho biết gì?",
      ),
      t(
        "It is 120 points, or 0.60 of payoff, not proof the event has a 60% chance.",
        "Điểm giữa là 120, bằng 0,60 khoản chi trả; không chứng minh xác suất sự kiện là 60%.",
      ),
      t(
        "It is a guaranteed 60% probability.",
        "Đó là xác suất chắc chắn bằng 60%.",
      ),
      t(
        "It is 100 points because bids always set the midpoint.",
        "Điểm giữa bằng 100 vì luôn lấy giá mua.",
      ),
    ],
  }),
];
