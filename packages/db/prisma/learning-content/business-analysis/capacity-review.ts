import { both } from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

const millions = (n: number) => t(`${n} million VND`, `${n} triệu đồng`);

export const liquidityReview = [1, 2, 3, 4].map((i) => {
  const opening = 35 + 3 * i;
  const reserve = 5 + i;
  const first = 19 + 3 * i;
  const second = 15 + i;
  const receipt = 30 + i;
  const gap = reserve - (opening - first - second);
  return both(
    t(
      `A maintenance trial starts with ${opening} million VND and must retain at least ${reserve}. It pays ${first} on Monday and ${second} on Wednesday; the only receipt of ${receipt} clears Friday. Select the largest reserve shortfall and when the cash is needed.`,
      `Đợt thử bảo trì có ${opening} triệu đồng, phải giữ tối thiểu ${reserve} triệu. Thứ Hai chi ${first} triệu, thứ Tư chi ${second} triệu và thứ Sáu mới thu ${receipt} triệu. Chọn mức thiếu dự trữ lớn nhất và lúc phải có tiền bù.`,
    ),
    millions(gap),
    t("Before the Wednesday payment.", "Trước lúc thanh toán thứ Tư."),
    millions(gap + 5),
    t("Only after the Friday receipt.", "Chỉ sau khi thu tiền thứ Sáu."),
  );
});

export const forecastRiskReview = [
  both(
    t(
      "Forecast errors (actual minus forecast) are +6, −2, +6 and −2 jobs. Select the mean signed error and the mean absolute error.",
      "Sai số dự báo (thực tế trừ dự báo) là +6, −2, +6 và −2 việc. Chọn trung bình có dấu và trung bình trị tuyệt đối.",
    ),
    t("Mean signed error: +2 jobs.", "Trung bình có dấu: +2 việc."),
    t("Mean absolute error: 4 jobs.", "Trung bình trị tuyệt đối: 4 việc."),
    t("Mean signed error: +4 jobs.", "Trung bình có dấu: +4 việc."),
    t("Mean absolute error: 2 jobs.", "Trung bình trị tuyệt đối: 2 việc."),
  ),
  both(
    t(
      "A booking portal opens weekend access and demand rises. The export also starts counting each retry separately. Before calling the increase a shift in demand, choose two checks.",
      "Cổng đặt lịch mở thêm cuối tuần và số đếm tăng. Tệp xuất cũng bắt đầu đếm từng lượt gửi lại. Trước khi kết luận nhu cầu đã tăng, chọn hai việc cần kiểm.",
    ),
    t(
      "Rebuild the count using consistent booking IDs.",
      "Tính lại số lượt đặt theo mã nhất quán.",
    ),
    t(
      "Compare equivalent calendar periods and affected groups.",
      "So các kỳ cùng điều kiện lịch và nhóm chịu tác động.",
    ),
    t(
      "Assume all retry events are new customers.",
      "Coi mỗi lượt gửi lại là một khách mới.",
    ),
    t(
      "Use the newest week as proof of the effect's exact size.",
      "Lấy tuần mới nhất làm bằng chứng về mức tác động chính xác.",
    ),
  ),
  both(
    t(
      "Immediate installation yields +50 or −28 million VND; staging yields +23 or −7. Each state is equally likely, and losses beyond 15 million are prohibited. Select both correct statements.",
      "Lắp ngay cho +50 hoặc −28 triệu đồng; làm từng giai đoạn cho +23 hoặc −7. Hai tình huống có xác suất ngang nhau và không được lỗ quá 15 triệu. Chọn hai nhận định đúng.",
    ),
    t(
      "Immediate installation has expected value of 11 million VND.",
      "Lắp ngay có giá trị kỳ vọng 11 triệu đồng.",
    ),
    t(
      "Only staging meets the mandatory loss limit.",
      "Chỉ chi theo giai đoạn đáp ứng giới hạn lỗ bắt buộc.",
    ),
    t(
      "Staging has expected value of 15 million VND.",
      "Chi theo giai đoạn có kỳ vọng 15 triệu đồng.",
    ),
    t(
      "The loss limit can be ignored because expected values are positive.",
      "Bỏ qua giới hạn lỗ vì giá trị kỳ vọng đều dương.",
    ),
  ),
];

export const planningCapacityReview = [
  both(
    t(
      "A specialist has four hours Monday and three Tuesday. A fixed three-hour test is on Monday; a separate four-hour evidence check can be split and is due Tuesday. Pick a defensible allocation and implication.",
      "Một chuyên viên có bốn giờ thứ Hai, ba giờ thứ Ba. Ca thử cố định ba giờ vào thứ Hai; phần đối chiếu bằng chứng độc lập cần bốn giờ, có thể chia và đến hạn thứ Ba. Chọn lịch và nhận định phù hợp.",
    ),
    t(
      "Use three test hours and one evidence hour Monday, then three evidence hours Tuesday.",
      "Thứ Hai thử ba giờ và đối chiếu một giờ; thứ Ba đối chiếu ba giờ còn lại.",
    ),
    t(
      "No specialist hours remain to absorb extra work.",
      "Không còn giờ dự phòng để nhận thêm việc.",
    ),
    t(
      "Make the evidence check a logical prerequisite for Monday's test.",
      "Coi đối chiếu bằng chứng là điều kiện bắt buộc của ca thử thứ Hai.",
    ),
    t(
      "There are two extra hours because the tasks are independent.",
      "Có thêm hai giờ vì hai việc độc lập.",
    ),
  ),
  both(
    t(
      "A decision session is Friday at noon, but the approved packet cutoff is 16:00 Thursday. Assembling takes 50 minutes after the last input. Select the latest start and how to respond if the input is promised for 15:30.",
      "Họp chốt trưa thứ Sáu, nhưng phải gửi hồ sơ chậm nhất 16:00 thứ Năm. Tổng hợp cần 50 phút sau khi có đầu vào cuối. Chọn giờ bắt đầu muộn nhất và cách xử lý nếu đầu vào hẹn 15:30.",
    ),
    t("Latest start is Thursday at 15:10.", "Bắt đầu muộn nhất 15:10 thứ Năm."),
    t(
      "Report the missed cutoff and seek an authorized fallback.",
      "Báo sẽ trễ hạn và xin phương án dự phòng được duyệt.",
    ),
    t(
      "Start any time before Friday at noon.",
      "Bắt đầu lúc nào trước trưa thứ Sáu cũng được.",
    ),
    t(
      "Omit checks without telling the decision owner.",
      "Bỏ bước kiểm mà không báo người chốt.",
    ),
  ),
  both(
    t(
      "A closed batch had 18 of 24 verified trace links and six reworks. A new batch has 21 of 28 verified links and three reworks so far. Select both warranted conclusions.",
      "Đợt đã đóng có 18 trên 24 liên kết truy vết đúng và sáu mục bị trả sửa. Đợt mới có 21 trên 28 liên kết đúng, đến nay ba mục bị trả. Chọn hai kết luận có căn cứ.",
    ),
    t(
      "Both batches have 75% verified trace coverage.",
      "Hai đợt cùng có 75% liên kết truy vết đúng.",
    ),
    t(
      "Compare rework only after a comparable observation window.",
      "Chỉ so tỷ lệ trả sửa sau khi theo dõi trong khoảng tương đương.",
    ),
    t(
      "The newer batch necessarily has better trace coverage.",
      "Đợt mới chắc chắn có tỷ lệ truy vết cao hơn.",
    ),
    t(
      "The lower partial rework count proves the quality improved.",
      "Số bị trả sửa tạm thời ít hơn đã chứng minh chất lượng tăng.",
    ),
  ),
  both(
    t(
      "The eligibility owner has not chosen between two routes. Pick two actions that keep work moving without binding customers or staff to either route.",
      "Người có quyền chưa chọn một trong hai luồng xét điều kiện. Chọn hai việc có thể làm tiếp mà không ràng buộc khách hàng hay nhân viên vào luồng nào.",
    ),
    t(
      "Draft neutral criteria shared by both routes.",
      "Soạn các tiêu chí trung lập dùng chung cho hai luồng.",
    ),
    t(
      "Time-box both walkthroughs and use only synthetic records.",
      "Giới hạn thời gian diễn thử cả hai luồng và chỉ dùng hồ sơ giả lập.",
    ),
    t(
      "Publish a notice committing to the route preferred by the analyst.",
      "Công bố cam kết dùng luồng mà người phân tích thích hơn.",
    ),
    t(
      "Disable the unchosen route in the service while users are applying.",
      "Tắt một luồng ở hệ thống thật khi người dùng đang nộp hồ sơ.",
    ),
  ),
  both(
    t(
      "A backup export covers authorized reviewers but omits who handles alerts during absences. Pick two defensible actions.",
      "Tệp dự phòng cho biết người có quyền xét nhưng không ghi ai xử lý cảnh báo khi người ấy vắng mặt. Chọn hai việc có căn cứ.",
    ),
    t(
      "Use the export for the decisions it can support.",
      "Dùng tệp cho những quyết định có đủ căn cứ.",
    ),
    t(
      "Keep the absence rule open and ask its owner for authorized evidence.",
      "Chưa chốt quy tắc lúc vắng mặt và hỏi người có quyền về căn cứ phù hợp.",
    ),
    t(
      "Assume the most senior employee may handle every alert.",
      "Coi người có chức vụ cao nhất được xử lý mọi cảnh báo.",
    ),
    t(
      "Close the issue because the export contains many rows.",
      "Đóng vấn đề vì tệp có nhiều dòng.",
    ),
  ),
];
