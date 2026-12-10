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
      "Two offers cost 20 million each. A recovers 20 at the first year-end and nothing later. B recovers 15 at each of two year-ends. At 10%, choose the earlier payback and higher NPV.",
      "Hai phương án cùng chi 20 triệu. A thu 20 cuối năm đầu, sau đó không thu thêm. B thu 15 cuối mỗi năm trong hai năm. Với 10%, chọn phương án hoàn vốn sớm hơn và phương án có NPV cao hơn.",
    ),
    t("A pays back earlier.", "A hoàn vốn sớm hơn."),
    t("B has the higher NPV.", "B có NPV cao hơn."),
    t("B pays back earlier.", "B hoàn vốn sớm hơn."),
    t("A has the higher NPV.", "A có NPV cao hơn."),
  ),
  both(
    t(
      "A new provider charges 8 upfront, 7 per year and 5 to export records after year two, in million VND. Pick the total before discounting and one condition to verify.",
      "Nhà cung cấp mới thu tám triệu ban đầu, bảy triệu mỗi năm và năm triệu xuất dữ liệu sau năm hai. Chọn tổng chưa chiết khấu và một điều cần kiểm.",
    ),
    t("Two-year total is 27 million VND.", "Tổng hai năm là 27 triệu đồng."),
    t(
      "Verify that the exported audit records are usable after exit.",
      "Kiểm dữ liệu lịch sử xuất ra còn dùng được khi dừng dịch vụ.",
    ),
    t("Two-year total is 22 million VND.", "Tổng hai năm là 22 triệu đồng."),
    t(
      "Ignore record export because it is not charged on day one.",
      "Bỏ phí xuất dữ liệu vì ngày đầu chưa phải trả.",
    ),
  ),
  both(
    t(
      "Option A scores 9 and 3; B scores 5 and 7 on the same two criteria. Weight the first criterion by w and the other by 1 − w. Choose the tie and winner at w = 0.75.",
      "A được 9 và 3 điểm; B được 5 và 7 trên cùng hai tiêu chí. Trọng số tiêu chí đầu là w, tiêu chí kia là 1 − w. Chọn điểm bằng nhau và phương án thắng lúc w = 0,75.",
    ),
    t("The options tie at w = 0.50.", "Hai cách bằng nhau tại w = 0,50."),
    t("A wins at w = 0.75.", "A hơn tại w = 0,75."),
    t("The options tie at w = 0.25.", "Hai cách bằng nhau tại w = 0,25."),
    t("B wins at w = 0.75.", "B hơn tại w = 0,75."),
  ),
  both(
    t(
      "Among 20 comparable due requests, A records 14 confirmed successes and two unknown; B records 11 successes and one unknown. Threshold is at least 75%. Select both warranted conclusions.",
      "Trong 20 hồ sơ đã đến hạn ở mỗi luồng, A có 14 đạt đã xác nhận, hai chưa rõ; B có 11 đạt, một chưa rõ. Ngưỡng ít nhất 75%. Chọn hai kết luận có căn cứ.",
    ),
    t(
      "A stays ahead even if both unknowns fail and B's unknown succeeds.",
      "A vẫn hơn ngay cả khi hai ca chưa rõ của A trượt còn ca của B đạt.",
    ),
    t(
      "A's compliance with the threshold is not established.",
      "Chưa chứng minh A qua ngưỡng bắt buộc.",
    ),
    t(
      "B could overtake A solely because of the recorded unknowns.",
      "Chỉ phần chưa rõ đã ghi cũng có thể làm B vượt A.",
    ),
    t("A passes by virtue of being ranked first.", "A qua ngưỡng vì đứng đầu."),
  ),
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
      "There are three required checks at 20 minutes and four routine checks at 8 minutes; 12 minutes are reserved. Budget is 88 minutes and all items are in scope. Pick the shortage and a valid response.",
      "Có ba mục bắt buộc mỗi mục 20 phút, bốn mục thường mỗi mục tám phút và dự phòng 12 phút. Chỉ có 88 phút và phải làm đủ. Chọn mức thiếu và cách xử lý.",
    ),
    t("The shortage is 16 minutes.", "Thiếu 16 phút."),
    t(
      "Escalate the capacity shortfall instead of marking unchecked work reviewed.",
      "Báo thiếu thời gian thay vì đánh dấu đã rà phần chưa làm.",
    ),
    t("The shortage is four minutes.", "Thiếu bốn phút."),
    t(
      "Drop a mandatory check without updating the approved plan.",
      "Bỏ một mục bắt buộc mà không cập nhật kế hoạch đã duyệt.",
    ),
  ),
  both(
    t(
      "Support receives a requirement register but cannot open the decision history needed to resolve disputes. Choose two actions.",
      "Hỗ trợ nhận sổ yêu cầu nhưng không mở được lịch sử quyết định cần để xử lý tranh chấp. Chọn hai việc.",
    ),
    t(
      "Keep a named interim owner until handover is accepted.",
      "Giữ người chịu trách nhiệm tạm thời tới khi bên nhận xác nhận.",
    ),
    t(
      "Check that authorized access supports tracing a real issue or synthetic example.",
      "Kiểm quyền được cấp đủ để truy một vấn đề liên quan hoặc một ca giả lập.",
    ),
    t(
      "Treat the sent email as proof that responsibility transferred.",
      "Coi email đã gửi là bằng chứng chuyển trách nhiệm.",
    ),
    t(
      "Publish all restricted records so anyone can help.",
      "Công bố mọi bản ghi hạn chế để ai cũng hỗ trợ được.",
    ),
  ),
  both(
    t(
      "A report filter might wait until the next cycle; a payout check is mandatory for the proposed release. Pick two valid planning choices.",
      "Bộ lọc báo cáo có thể lùi sang kỳ sau; ca kiểm chi trả bắt buộc cho bản phát hành. Chọn hai cách lập kế hoạch hợp lý.",
    ),
    t(
      "Give a deferred filter an owner and observable revisit trigger.",
      "Giao người phụ trách bộ lọc đã hoãn và nêu mốc xem lại có thể kiểm.",
    ),
    t(
      "Keep payout out of the release if its mandatory check cannot be verified.",
      "Không đưa phần chi trả vào bản này nếu bước kiểm bắt buộc chưa xác minh được.",
    ),
    t(
      "Defer the payout check and release the dependent workflow anyway.",
      "Hoãn bước kiểm chi rồi vẫn mở luồng phụ thuộc.",
    ),
    t(
      "Remove the filter from the register so the plan is shorter.",
      "Xóa bộ lọc khỏi sổ để kế hoạch ngắn hơn.",
    ),
  ),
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
