import { baLesson, t } from "./model";

export const feasibilityForecastRisk = [
  baLesson({
    key: "compare-forecast-bias-with-the-size-of-errors",
    title: t(
      "Tell persistent underforecasting from ordinary error",
      "Phân biệt dự báo thường xuyên thấp với sai số thông thường",
    ),
    minutes: 28,
    concept: t(
      "A signed error records the direction of error. With error defined as actual minus forecast, a positive mean error indicates underforecasting in the observed sample. Mean absolute error (MAE) measures the typical error size without letting opposite signs cancel. Neither describes how often the service breaches a specific staffing limit.",
      "Sai số có dấu cho biết dự báo lệch về phía nào. Nếu quy ước sai số bằng thực tế trừ dự báo, sai số trung bình dương nghĩa là trong mẫu, dự báo có xu hướng thấp hơn thực tế. Sai số tuyệt đối trung bình (MAE) đo mức sai lệch, không để số dương và âm triệt tiêu. Cả hai đều không cho biết dịch vụ vượt một giới hạn nhân sự cụ thể bao nhiêu lần.",
    ),
    method: t(
      "Compare methods on the same weeks, using forecasts saved before those weeks started. Compute actual minus forecast on every row. Take the arithmetic mean for direction and the mean of absolute values for size. Split the errors by relevant operating condition before deciding whether to adjust all forecasts.",
      "So các phương pháp trên cùng các tuần và chỉ dùng dự báo đã lưu trước khi tuần bắt đầu. Mỗi dòng lấy thực tế trừ dự báo. Lấy trung bình các sai số để biết hướng lệch; lấy trung bình trị tuyệt đối để biết độ lớn. Tách sai số theo điều kiện vận hành liên quan trước khi quyết nâng hay hạ mọi dự báo.",
    ),
    worked: t(
      "Four weeks have actual counts 40, 55, 60 and 45. Method A forecasts 35, 50, 55 and 40. Errors are +5 every week, so bias and MAE are both 5 claims. Method B forecasts 36, 61, 56 and 51. Errors are +4, −6, +4 and −6: mean −1, MAE 5. The methods are equally far from the observations by MAE, but A missed demand in the same direction every time. Ask whether the four weeks represent the schedule you must staff before adding five to every forecast.",
      "Bốn tuần lần lượt có 40, 55, 60 và 45 hồ sơ. Cách A dự báo 35, 50, 55 và 40. Tuần nào sai số cũng +5, nên sai số trung bình và MAE cùng bằng 5 hồ sơ. Cách B dự báo 36, 61, 56 và 51. Sai số là +4, −6, +4, −6: trung bình −1, MAE bằng 5. Hai cách lệch thực tế như nhau theo MAE, nhưng A tuần nào cũng dự báo thiếu. Trước khi cộng năm vào mọi dự báo, hãy xem bốn tuần đó có đại diện cho kỳ cần xếp người không.",
    ),
    variation: t(
      "If +5 occurred only on enrollment weeks and ordinary weeks had mixed errors around zero, a blanket correction could overstaff ordinary weeks while still understaffing peaks. Use a separate benchmark for enrollment weeks.",
      "Nếu chỉ các tuần nhập học mới liên tục lệch +5, còn tuần thường lúc thừa lúc thiếu quanh 0, cộng đồng loạt có thể làm thừa người ở tuần thường mà tuần cao điểm vẫn thiếu. Hãy dùng mốc so sánh riêng cho tuần nhập học.",
    ),
    practice: [
      t(
        "For errors −8, 0, +8 and 0 claims, report signed mean and MAE. Explain why the zero mean is not evidence of perfect forecasting.",
        "Với sai số −8, 0, +8, 0 hồ sơ, tính trung bình có dấu và MAE. Giải thích vì sao trung bình bằng 0 không có nghĩa là dự báo luôn đúng.",
      ),
      t(
        "Signed mean is zero; MAE is (8 + 0 + 8 + 0)/4 = 4. Equal positive and negative errors cancel in the first calculation, not the second.",
        "Trung bình có dấu bằng 0; MAE là (8 + 0 + 8 + 0)/4 = 4. Sai số âm và dương triệt tiêu nhau ở phép tính đầu, nhưng không ở phép tính thứ hai.",
      ),
    ],
    check: [
      t(
        "Two methods have the same MAE. What additional statistic shows which one tends to underforecast under the stated sign rule?",
        "Hai cách có MAE bằng nhau. Với quy ước dấu đã nêu, chỉ số nào cho biết cách nào hay dự báo thấp?",
      ),
      t(
        "The mean of actual minus forecast.",
        "Trung bình của thực tế trừ dự báo.",
      ),
      t("The count of data columns.", "Số cột dữ liệu."),
      t(
        "The mean of the actual values alone.",
        "Trung bình chỉ của các giá trị thực tế.",
      ),
    ],
  }),
  baLesson({
    key: "detect-when-the-forecast-no-longer-fits-the-service",
    title: t(
      "Recognize when a policy change breaks a forecast comparison",
      "Nhận ra khi đổi quy định làm dự báo cũ không còn phù hợp",
    ),
    minutes: 29,
    concept: t(
      "Seasonality is a recurring pattern tied to the calendar or service cycle. A structural break is a change in how demand is generated, often after a policy or eligibility change. Old observations can still explain the prior system, but pooling them blindly with new observations can hide a changed demand level. Two unusual weeks alone do not prove a break.",
      "Tính mùa vụ là mẫu lặp lại theo lịch hoặc chu kỳ phục vụ. Thay đổi cấu trúc xảy ra khi cách phát sinh nhu cầu đã khác, thường sau khi đổi quy định hay điều kiện tham gia. Số liệu cũ vẫn mô tả được cách cũ, nhưng gộp thẳng với dữ liệu mới có thể che khuất mức nhu cầu đã đổi. Hai tuần bất thường chưa đủ chứng minh có đứt gãy.",
    ),
    method: t(
      "Record the known change date and affected groups. Compare equivalent calendar periods and check that the measured unit did not change. Compare the new observations with a baseline and, if available, an unaffected group under the same calendar. Do not infer a causal effect from the difference alone; use scenarios for planning until the pattern stabilizes.",
      "Ghi mốc thay đổi đã biết và các nhóm chịu tác động. So những kỳ tương đương và kiểm có đổi đơn vị đếm không. So số mới với mốc cũ và, nếu có, với nhóm không chịu thay đổi trong cùng kỳ. Chênh lệch chưa chứng minh quan hệ nhân quả; dùng một khoảng kịch bản để xếp nguồn lực cho đến khi mẫu rõ hơn.",
    ),
    worked: t(
      "Normal comparison weeks before the change averaged 40 River claims and 25 at an unaffected campus. River then opens eligibility to postgraduate tutors; the next three comparable weeks average 62 at River and 26 elsewhere. River is +22 relative to its baseline; the comparison campus is +1. That is a signal to re-plan, not proof the policy created exactly 21 claims per week. Check an updated definition and unusual local events. For immediate scheduling use a 50–70 claim range rather than reporting 62 as a guaranteed forecast.",
      "Các tuần thường dùng để so trước thay đổi có trung bình 40 hồ sơ tại River và 25 tại cơ sở không đổi quy định. Sau khi River mở điều kiện cho trợ giảng sau đại học, ba tuần tương đương có trung bình 62 tại River và 26 ở cơ sở kia. River tăng 22 so với mốc, cơ sở so sánh tăng 1. Đây là dấu hiệu cần xếp lại nhân lực, không phải bằng chứng chính sách tạo ra đúng 21 hồ sơ mỗi tuần. Kiểm định nghĩa đã cập nhật và sự kiện bất thường tại River. Tạm xếp lịch theo khoảng 50–70 hồ sơ, không coi 62 là mức chắc chắn.",
    ),
    variation: t(
      "If the old report counts unique claims and the new report counts submissions including retries, treat the change first as a measurement problem. Recalculate using stable claim IDs before drawing a conclusion about demand.",
      "Nếu báo cáo cũ đếm hồ sơ khác nhau nhưng báo cáo mới đếm cả lượt nộp lại, trước hết phải xử lý đây là vấn đề đo lường. Tính lại theo mã hồ sơ ổn định rồi mới kết luận nhu cầu có đổi không.",
    ),
    practice: [
      t(
        "Both campuses see a similar rise this week and both recently opened registration. Which explanation is still plausible, and what should be compared next?",
        "Tuần này cả hai cơ sở tăng gần giống nhau và đều vừa mở đăng ký. Cách giải thích nào vẫn có thể đúng, và nên so thêm gì?",
      ),
      t(
        "A calendar peak or shared change remains plausible. Compare the same weeks in previous terms and check cohort and counting definitions. This is not strong evidence of a change unique to River.",
        "Có thể là cao điểm theo lịch hoặc thay đổi chung. So cùng tuần ở các kỳ trước, kiểm nhóm hồ sơ và cách đếm. Chưa có căn cứ mạnh để quy mức tăng riêng cho River.",
      ),
    ],
    check: [
      t(
        "What should you check before attributing a jump to a service change?",
        "Trước khi quy mức tăng cho thay đổi dịch vụ, phải kiểm gì?",
      ),
      t(
        "The calendar, measured unit and affected cohorts are comparable.",
        "Kỳ so sánh, đơn vị đếm và nhóm hồ sơ phải tương đương.",
      ),
      t(
        "The new estimate has more decimal places.",
        "Ước tính mới có nhiều chữ số thập phân hơn.",
      ),
      t(
        "The latest point is drawn in a different color.",
        "Điểm mới nhất có được vẽ bằng màu khác không.",
      ),
    ],
  }),
];
