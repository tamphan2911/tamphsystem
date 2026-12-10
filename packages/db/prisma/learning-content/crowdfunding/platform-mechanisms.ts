import { crowdLesson, t } from "./model";

export const predictionMarketSource = "https://www.nber.org/papers/w10504";

export const readingPlatformMechanisms = crowdLesson({
  key: "distinguish-crowdsourcing-funding-and-prediction",
  title: t(
    "What do you ask the crowd to contribute?",
    "Bạn muốn cộng đồng đóng góp điều gì?",
  ),
  concept: t(
    "Similar-looking sites may aggregate different inputs. Crowdsourcing asks for work, ideas or observations. Crowdfunding channels money to a project or borrower under stated terms. A prediction market aggregates beliefs through claims whose payout depends on an event. Compare each mechanism by the input, output and rule that determines the eventual outcome.",
    "Những trang trông giống nhau có thể tập hợp các loại đóng góp khác nhau. Crowdsourcing mời cộng đồng làm việc, góp ý tưởng hoặc cung cấp quan sát. Crowdfunding tập hợp tiền cho dự án hoặc người vay theo điều khoản công bố. Thị trường dự đoán tổng hợp nhận định qua các hợp đồng trả theo kết quả một sự kiện. Muốn phân biệt, hãy xem người tham gia đưa vào gì, hệ thống tạo ra gì và quy tắc nào quyết định kết quả.",
  ),
  method: t(
    "A bicycle repair cooperative needs a durable tool design, 30 million VND to make the first batch, and a forecast of whether the batch can pass a durability inspection by a specified date. Define a separate activity for each output. The forecast exercise uses teaching points, not money; the inspector and the passing rule are declared before forecasts are made.",
    "Một hợp tác xã sửa xe đạp cần bản thiết kế dụng cụ bền, 30 triệu đồng để làm lô đầu và dự báo lô này có vượt qua kiểm tra độ bền đúng ngày không. Thiết kế hoạt động riêng cho từng mục tiêu. Bài dự báo chỉ dùng điểm mô phỏng, không dùng tiền; người kiểm tra và tiêu chuẩn đạt được công bố trước khi dự báo.",
  ),
  worked: t(
    "| Need | Suitable design | Result to verify |\n| --- | --- | --- |\n| Find a workable design | Invite drawings and prototypes under clear reuse and judging terms | Which submission passes a specified load test |\n| Fund production | Accept pledges conditional on collecting 30 million VND, with stated rewards | How much actually settles, and what backers are owed |\n| Forecast passage by the deadline | Use a simulated claim returning 100 points if the specified batch passes by then, or 0 if it does not | The market's signal and the independent inspection result |\n\nA price of 65 points can be read as roughly 65% under assumptions such as competitive participation and limited risk premia. Thin participation, concentrated holdings, or unclear resolution can distort it. The price does not supply workshop capital and does not prove that manufacturing will be funded or that the inspection will pass.",
    "| Nhu cầu | Cách tổ chức phù hợp | Kết quả cần kiểm tra |\n| --- | --- | --- |\n| Tìm thiết kế dùng được | Mời nộp bản vẽ, nguyên mẫu; nói rõ quyền sử dụng lại và tiêu chí chấm | Bản nào chịu được mức tải quy định |\n| Có tiền sản xuất | Nhận cam kết góp với điều kiện thu đủ 30 triệu, ghi rõ phần thưởng | Thực thu bao nhiêu và còn phải giao gì cho người góp |\n| Dự báo có đạt trước hạn | Dùng hợp đồng mô phỏng trả 100 điểm nếu đúng lô đạt trước hạn, nếu không trả 0 | Tín hiệu từ giá và kết quả kiểm tra độc lập |\n\nCó thể đọc giá 65 điểm như xác suất khoảng 65% nếu chấp nhận các giả định như có cạnh tranh giữa người tham gia và phần bù rủi ro nhỏ. Ít người tham gia, vị thế tập trung hoặc quy tắc phân xử mơ hồ đều có thể làm méo tín hiệu. Mức giá không đem vốn về cho xưởng, cũng không chứng minh xưởng sẽ huy động đủ hoặc lô hàng sẽ đạt.",
  ),
  variationTitle: t(
    "Open participation still has practical limits",
    "Mở cho nhiều người tham gia không có nghĩa ai cũng tiếp cận được",
  ),
  variation: t(
    "If people can submit sketches only in a proprietary CAD format, the call is public but still burdens contributors without the software. Accept a clearly specified accessible format and publish the judging process. In the funding activity, check usable payment methods and fees. In the forecasting activity, track participant breadth and do not treat repeated trades by a few users as many independent opinions.",
    "Nếu chỉ nhận bản vẽ ở định dạng CAD độc quyền, lời mời là công khai nhưng người không có phần mềm vẫn khó tham gia. Hãy nhận một định dạng dễ tiếp cận có yêu cầu rõ ràng và công bố cách chấm. Với gọi vốn, kiểm tra cách thanh toán và phí mà người góp gặp phải. Với dự báo, xem có bao nhiêu người thực sự tham gia; đừng tính nhiều giao dịch của vài người thành nhiều ý kiến độc lập.",
  ),
  practice: [
    t(
      "The cooperative received 50 designs, collected 22 of the required 30 million, and its deadline claim trades at 70 points. Write a three-line status report without merging the mechanisms.",
      "Hợp tác xã nhận 50 bản thiết kế, mới thu 22 trên 30 triệu cần có, còn hợp đồng dự báo đang ở 70 điểm. Viết ba dòng báo cáo mà không gộp ba hoạt động.",
    ),
    t(
      "The design call received 50 entries, not necessarily 50 passing prototypes. Funding has not reached 30 million. The simulated price signals the market's view under assumptions; inspect the actual result at the deadline.",
      "Cuộc mời thiết kế nhận 50 bài, không có nghĩa 50 nguyên mẫu đạt. Kênh gọi vốn chưa đủ 30 triệu. Giá mô phỏng phản ánh nhận định của thị trường theo các giả định đã nêu; đến hạn vẫn phải xem kết quả kiểm tra thật.",
    ),
  ],
  check: [
    t(
      "Which design directly addresses the need for production capital?",
      "Cách nào trực tiếp đáp ứng nhu cầu vốn sản xuất?",
    ),
    t(
      "A campaign collecting settled funds under clearly stated terms.",
      "Chiến dịch thực thu tiền theo điều khoản đã công bố rõ.",
    ),
    t(
      "A vote ranking the most promising drawing.",
      "Bình chọn bản vẽ có triển vọng nhất.",
    ),
    t(
      "A teaching-points contract forecasting inspection passage.",
      "Hợp đồng điểm mô phỏng dự báo kết quả kiểm tra.",
    ),
  ],
  further: t(
    "Read the introduction of [Prediction Markets](" +
      predictionMarketSource +
      ") and identify what makes a market claim's payoff verifiable. Compare it to the promise in Foundry's reward campaign.",
    "Đọc phần mở đầu [Prediction Markets](" +
      predictionMarketSource +
      ") và chỉ ra vì sao có thể kiểm chứng khoản trả theo hợp đồng dự đoán. So với lời hứa giao phần thưởng của Foundry.",
  ),
  minutes: 34,
});
