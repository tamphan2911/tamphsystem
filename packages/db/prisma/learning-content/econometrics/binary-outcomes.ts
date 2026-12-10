import { independentPractice, readingSection } from "../reading-structure";
import { check, theory } from "../textbook-path/basic-data-statistics";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";

const open = "https://www.econometrics-with-r.org/";
const lpm = [
  "Hanck et al. §11.1",
  open +
    "11.1-binary-dependent-variables-and-the-linear-probability-model.html",
] as const;
const links = ["Hanck et al. §11.2", open + "11.2-palr.html"] as const;
const inference = [
  "Hanck et al. §11.3",
  open + "11.3-estimation-and-inference-in-the-logit-and-probit-models.html",
] as const;
const comparison = [
  "Hanck et al. §11.4",
  open + "11.4-application-to-the-boston-hmda-data.html",
] as const;

export const binaryOutcomes: TextbookSection = {
  moduleId: "econometrics-binary",
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Wooldridge, *Introductory Econometrics*, 8e, selected binary-response topics from Ch. 17. Open companion: Hanck et al. Ch. 11.",
    "Wooldridge, *Introductory Econometrics*, ấn bản 8, các mục về biến kết quả nhị phân ở chương 17. Tài liệu bổ trợ mở: Hanck và cộng sự, chương 11.",
  ),
  map: p(
    "Define the event and its conditional probability first. Then read the linear probability model, the logit and probit links, and probability contrasts for observed profiles. Finish by checking fit and support before comparing models on the same data.",
    "Trước hết xác định biến cố và xác suất có điều kiện của nó. Sau đó học mô hình xác suất tuyến tính, hàm liên kết logit và probit, và chênh lệch xác suất ở các tổ hợp đầu vào đã quan sát. Cuối chương kiểm tra độ khớp và phạm vi dữ liệu trước khi so các mô hình trên cùng tập quan sát.",
  ),
  concepts: [
    theory(
      "binary-outcome-and-risk-set",
      "introduction",
      p(
        "Define the event, the observation unit, and its risk set",
        "Xác định biến cố, đơn vị quan sát và nhóm đủ điều kiện",
      ),
      lpm,
      p(
        "Explain why the conditional mean of a 0–1 outcome is a probability.",
        "Giải thích vì sao trung bình có điều kiện của biến 0–1 là một xác suất.",
      ),
      [
        "Binary labels must refer to an observed window",
        "Nhãn nhị phân phải gắn với khoảng quan sát",
        "A binary outcome has two possible values. Set Y = 1 for a specific event, such as completing an eligible request within 48 hours, and Y = 0 for a known non-event in that same population and window. A request that has not yet had 48 hours of follow-up does not automatically count as a non-event.",
        "Biến kết quả nhị phân chỉ nhận hai giá trị. Đặt Y = 1 cho một biến cố cụ thể, chẳng hạn hồ sơ đủ điều kiện được hoàn tất trong 48 giờ, và Y = 0 khi biết biến cố không xảy ra trong đúng tổng thể và khoảng đó. Hồ sơ chưa được theo dõi đủ 48 giờ không đương nhiên thuộc nhóm không hoàn tất.",
      ],
      [
        "The conditional mean is an event probability",
        "Trung bình có điều kiện chính là xác suất biến cố",
        "E(Y | X) = 1 × P(Y = 1 | X) + 0 × P(Y = 0 | X), so it equals P(Y = 1 | X). Among observed records with the same profile, the mean of 0 and 1 is the event share. The regression estimates that probability for a specified profile; an individual record still has an outcome of 0 or 1.",
        "E(Y | X) = 1 × P(Y = 1 | X) + 0 × P(Y = 0 | X), nên bằng P(Y = 1 | X). Trong các hồ sơ quan sát có cùng tổ hợp đặc điểm, trung bình của 0 và 1 là tỷ lệ xảy ra biến cố. Hồi quy ước lượng xác suất cho một tổ hợp đầu vào, còn kết quả của từng hồ sơ vẫn là 0 hoặc 1.",
      ],
      [
        "Keep the denominator and labels visible",
        "Ghi rõ mẫu số và cách mã hóa",
        "When comparing models or groups, keep the eligibility rule, observation window, response definition, and predictors aligned. Reversing the label changes which probability you are modeling. A probability difference of 0.08 is eight percentage points, not necessarily an eight percent relative increase.",
        "Khi so các mô hình hoặc các nhóm, giữ thống nhất điều kiện đưa vào mẫu, khoảng theo dõi, định nghĩa kết quả và các biến giải thích. Đảo nhãn làm đổi biến cố có xác suất được mô hình hóa. Chênh lệch xác suất 0,08 là tám điểm phần trăm, không nhất thiết là mức tăng tương đối 8%.",
      ],
    ),
    theory(
      "linear-probability-model",
      "introduction",
      p(
        "The linear probability model: simple slopes, limited range",
        "Mô hình xác suất tuyến tính: hệ số dễ đọc nhưng có giới hạn",
      ),
      lpm,
      p(
        "Identify what its slope measures and why some fitted values may be invalid probabilities.",
        "Xác định hệ số góc đo gì và vì sao một số dự đoán không phải xác suất hợp lệ.",
      ),
      [
        "Fit a constant probability increment",
        "Ước lượng mức thay đổi xác suất không đổi",
        "In the linear probability model, fit a linear regression to the binary outcome. Holding other predictors fixed, an extra unit of a continuous predictor changes the fitted probability by its slope. Switching a zero–one predictor from zero to one gives its coefficient when there is no interaction. Multiply either difference by 100 to express it in percentage points.",
        "Trong mô hình xác suất tuyến tính, ước lượng hồi quy tuyến tính cho Y nhị phân. Khi giữ các biến khác cố định, tăng một đơn vị của biến liên tục làm xác suất dự đoán đổi bằng hệ số góc của nó. Khi không có tương tác, đổi biến chỉ báo từ 0 sang 1 cho mức đổi bằng hệ số của biến đó. Nhân chênh lệch với 100 để đổi sang điểm phần trăm.",
      ],
      [
        "Bounds and error variance",
        "Giới hạn xác suất và phương sai sai số",
        "A straight line does not inherently stay between zero and one. Large extrapolations can produce impossible probabilities, and this can also occur within the sample. For a binary outcome with conditional probability p(X), the conditional variance is p(X)(1 − p(X)); if it varies, conventional equal-variance standard errors are inappropriate.",
        "Đường thẳng không tự nằm trong khoảng từ 0 đến 1. Ngoại suy xa có thể cho xác suất vô lý, và tình trạng này cũng có thể xảy ra ngay trong mẫu. Với Y nhị phân có xác suất có điều kiện p(X), phương sai có điều kiện bằng p(X)(1 − p(X)). Nếu phương sai thay đổi thì sai số chuẩn cổ điển giả định phương sai bằng nhau không phù hợp.",
      ],
      [
        "Use the line as an interpretable benchmark",
        "Dùng mô hình tuyến tính làm mốc dễ diễn giải",
        "An LPM can be useful to summarize a relationship within the observed range or to compare against nonlinear fits. Check the frequency and magnitude of predictions outside [0, 1]. Clipping those predictions does not repair the fitted model or justify interpreting the original slope beyond the range supported by the data.",
        "Mô hình tuyến tính có thể dùng để tóm tắt mối liên hệ trong phạm vi đã quan sát hoặc làm mốc so với mô hình phi tuyến. Kiểm tra dự đoán nằm ngoài [0; 1] thường xuyên đến mức nào và lệch bao nhiêu. Cắt các mức dự đoán đó về 0 hoặc 1 không sửa mô hình đã ước lượng và không biện minh cho việc đọc hệ số ngoài phạm vi dữ liệu.",
      ],
    ),
    theory(
      "logit-probit-and-index",
      "introduction",
      p(
        "Logit and probit: two links from scores to probabilities",
        "Logit và probit: hai cách chuyển điểm số thành xác suất",
      ),
      links,
      p(
        "Compare the response scale and the index scale in the two links.",
        "So sánh thang của xác suất với thang điểm số trong hai hàm liên kết.",
      ),
      [
        "Start with a linear score",
        "Bắt đầu từ một điểm số tuyến tính",
        "Both models combine predictors into a linear score η. Logit converts it to probability by 1/(1 + exp(−η)); the score itself equals the log of the event odds p/(1−p). Probit uses the standard normal cumulative distribution Φ(η). Both produce values strictly between 0 and 1 for finite scores; neither forces individual records' outcomes to be probabilities.",
        "Cả hai mô hình kết hợp các biến giải thích thành điểm số tuyến tính η. Logit chuyển điểm số thành xác suất bằng 1/(1 + exp(−η)); điểm số chính là log của tỷ số khả năng xảy ra so với không xảy ra, p/(1−p). Probit dùng hàm phân phối tích lũy chuẩn tắc Φ(η). Với điểm số hữu hạn, cả hai cho giá trị nằm giữa 0 và 1; kết quả thực của từng hồ sơ vẫn là 0 hoặc 1.",
      ],
      [
        "Do not compare raw coefficients across links",
        "Không so trực tiếp hệ số giữa hai hàm liên kết",
        "A logit slope is a change in log-odds for a unit change in the predictor, conditional on the other predictors; exponentiating it gives an odds ratio for that change in a model without interactions. A probit slope is a change on the normal-index scale. Neither number is a percentage-point effect. Compare predicted probabilities at the same inputs instead.",
        "Hệ số logit đo mức đổi của log tỷ số khả năng khi biến giải thích tăng một đơn vị và các biến khác giữ nguyên. Lấy hàm mũ của hệ số cho tỷ số odds ứng với mức đổi đó nếu mô hình không có tương tác. Hệ số probit đo mức đổi trên thang điểm số chuẩn. Không hệ số nào là mức đổi tính bằng điểm phần trăm; hãy so xác suất dự đoán tại cùng đầu vào.",
      ],
      [
        "Estimation can fail with perfect prediction",
        "Ước lượng có thể gặp lỗi khi dự đoán hoàn hảo",
        "Binary likelihood fitting uses the observed event and non-event labels and their modeled probabilities. If a predictor combination separates those labels perfectly, coefficients can diverge or the solver can produce warnings. Check event counts, overlap, convergence, and whether the model is warranted before reporting effects.",
        "Ước lượng theo hợp lý cực đại dùng các nhãn có và không có biến cố cùng xác suất mô hình gán cho chúng. Nếu một tổ hợp biến giải thích tách hoàn toàn hai loại nhãn, hệ số có thể tăng không giới hạn hoặc bộ giải báo cảnh báo. Kiểm tra số biến cố, mức chồng lấn của dữ liệu, khả năng hội tụ và căn cứ dùng mô hình trước khi báo kết quả.",
      ],
    ),
    theory(
      "marginal-effects-and-profile-contrasts",
      "introduction",
      p(
        "Probability differences, marginal effects, and support",
        "Chênh lệch xác suất, tác động biên và phạm vi dữ liệu",
      ),
      inference,
      p(
        "Choose between a finite contrast for a category and a derivative for a continuous variable.",
        "Chọn giữa so sánh hữu hạn cho biến phân loại và đạo hàm cho biến liên tục.",
      ),
      [
        "Use predicted differences for a switch",
        "Dùng chênh lệch dự đoán khi đổi trạng thái",
        "To compare no reminder with a reminder at a five-day wait, predict at both reminder states with wait fixed at five days and subtract the former probability from the latter. If using a nonlinear link, the difference can change at another wait even without an explicit interaction term. This is an association under the fitted model unless the design supports a causal claim.",
        "Muốn so không nhắc với có nhắc ở thời gian chờ năm ngày, dự đoán cho cả hai trạng thái trong khi giữ thời gian chờ là năm ngày. Sau đó lấy xác suất có nhắc trừ xác suất không nhắc. Với hàm liên kết phi tuyến, chênh lệch có thể khác ở thời gian chờ khác dù không có biến tương tác riêng. Nếu thiết kế chưa hỗ trợ kết luận nhân quả, đây chỉ là mối liên hệ theo mô hình đã ước lượng.",
      ],
      [
        "A derivative is local",
        "Đạo hàm chỉ mô tả thay đổi tại một điểm",
        "For a continuous input in a model without interactions, differentiate the inverse link at that profile and multiply by the input's index slope. For logistic probability, this gives β × p(1−p); in probit it gives β times the standard normal density at the score. For a finite increase, it is often clearer to predict both values rather than assume the derivative stays constant.",
        "Với biến liên tục trong mô hình không có tương tác, lấy đạo hàm của hàm chuyển từ điểm số về xác suất tại tổ hợp đầu vào đang xét, rồi nhân hệ số của biến đó. Với logit, kết quả là β × p(1−p); với probit, nhân β với mật độ chuẩn tắc tại điểm số. Nếu đầu vào tăng một lượng hữu hạn, dự đoán ở cả hai mức thường dễ hiểu hơn giả định đạo hàm không đổi.",
      ],
      [
        "Define which group of profiles is averaged",
        "Xác định những tổ hợp nào được lấy trung bình",
        "An average marginal effect or average discrete contrast is computed across selected profiles, using appropriate weights if needed. It can differ from the effect at the mean predictor values. Report which profiles were used and check that both sides of the comparison have data support.",
        "Tác động biên bình quân hoặc chênh lệch rời rạc bình quân được tính qua các tổ hợp đầu vào đã chọn, có thể dùng quyền số nếu cần. Đại lượng đó có thể khác tác động tại các giá trị trung bình của biến giải thích. Hãy báo đã dùng tổ hợp nào và kiểm tra cả hai phía của phép so sánh có dữ liệu hỗ trợ không.",
      ],
    ),
    theory(
      "binary-comparison-and-extrapolation",
      "introduction",
      p(
        "Compare binary models without overstating their predictions",
        "So mô hình nhị phân mà không diễn giải quá mức",
      ),
      comparison,
      p(
        "Examine how the three models differ when predicting the same profiles.",
        "Xem ba mô hình khác nhau ra sao khi dự đoán cùng một tổ hợp đầu vào.",
      ),
      [
        "Put the predictions on a common scale",
        "Đưa dự đoán về cùng thang xác suất",
        "For a fair probability comparison, fit on the same eligible observations, preserve event coding, and predict the same held-out records. Convert logit and probit scores to the probability scale. Compare probability errors or calibration for the intended population, rather than comparing raw coefficients or claiming that any probability above a threshold is correct.",
        "Để so xác suất công bằng, ước lượng trên cùng các quan sát đủ điều kiện, giữ cách mã hóa biến cố và dự đoán đúng cùng các dòng để riêng. Chuyển điểm số logit và probit về thang xác suất. So sai số xác suất hoặc xem xác suất dự đoán có phù hợp với tỷ lệ thực tế trong tổng thể mục tiêu không; không so riêng hệ số hay coi mọi dự đoán vượt ngưỡng là đúng.",
      ],
      [
        "A bounded output is not proof outside the data",
        "Xác suất trong giới hạn chưa chứng minh dự đoán ngoài mẫu đáng tin",
        "A link can produce a number between zero and one far beyond observed waits, but that is mathematical behavior, not evidence the probability is reliable there. Examine the observed ranges of each group, not just the full sample range. Calibration or performance claims need evidence collected for comparable profiles.",
        "Hàm liên kết có thể trả số giữa 0 và 1 ở thời gian chờ vượt xa dữ liệu đã quan sát, nhưng đó chỉ là tính chất toán học, không phải bằng chứng xác suất đáng tin ở đó. Hãy xem phạm vi quan sát của từng nhóm, không chỉ phạm vi chung cả mẫu. Muốn nhận xét về độ khớp của xác suất dự đoán hay chất lượng dự báo, cần bằng chứng từ các tổ hợp đầu vào tương đương.",
      ],
      [
        "Keep inference and decisions separate",
        "Tách suy diễn khỏi quyết định sử dụng mô hình",
        "Different costs of missed and unnecessary alerts may lead to different operational thresholds. That choice does not change a fitted probability contrast. In an empirical report, separately state the observation window, probability comparison, uncertainty, and any assumptions needed to interpret an association as causal.",
        "Chi phí khác nhau giữa bỏ sót và cảnh báo thừa có thể dẫn đến các ngưỡng vận hành khác nhau. Việc chọn ngưỡng không làm đổi chênh lệch xác suất đã ước lượng. Trong báo cáo thực nghiệm, nêu riêng khoảng theo dõi, phép so xác suất, độ bất định và giả định cần thiết nếu diễn giải mối liên hệ thành tác động nhân quả.",
      ],
    ),
  ],
  review: [
    check(
      "A request was submitted an hour ago; completion within 24 hours is the outcome. Why is it premature to label it 0?",
      "Hồ sơ mới gửi một giờ; biến kết quả là hoàn tất trong 24 giờ. Vì sao gán nhãn 0 ngay là quá sớm?",
      "You have not observed the full window, so a later completion within it could still occur. Exclude or handle incomplete follow-up explicitly rather than calling the event absent.",
      "Chưa quan sát hết khoảng 24 giờ nên hồ sơ vẫn có thể hoàn tất đúng hạn. Cần loại hoặc xử lý rõ việc chưa theo dõi đủ, không coi như biến cố không xảy ra.",
    ),
    check(
      "What is the meaning of an LPM coefficient of −0.06 per extra day of wait?",
      "Hệ số −0,06 cho mỗi ngày chờ tăng thêm trong mô hình xác suất tuyến tính có nghĩa gì?",
      "Conditional on the other included variables, fitted event probability declines by six percentage points per extra day. It is not necessarily a six percent relative decrease.",
      "Khi giữ các biến khác trong mô hình không đổi, thêm một ngày chờ đi kèm xác suất dự đoán giảm sáu điểm phần trăm. Đó không nhất thiết là mức giảm tương đối 6%.",
    ),
    check(
      "A logit coefficient is 0.4 for a binary input. Why is 40 percentage points not the probability contrast?",
      "Hệ số logit của biến nhị phân là 0,4. Vì sao chênh lệch xác suất không phải 40 điểm phần trăm?",
      "The coefficient changes the log-odds. Convert the two index values to probabilities and subtract; the result depends on the other input values.",
      "Hệ số làm đổi log tỷ số khả năng. Chuyển hai điểm số thành xác suất rồi trừ; kết quả phụ thuộc các đầu vào còn lại.",
    ),
    check(
      "How do you compare the reminder and no-reminder profiles at the same five-day wait?",
      "So hồ sơ có nhắc và không nhắc tại cùng mức chờ năm ngày như thế nào?",
      "Predict both profiles with the same other inputs and subtract the no-reminder probability from the reminder probability.",
      "Dự đoán cả hai tổ hợp với đầu vào còn lại giống nhau rồi lấy xác suất có nhắc trừ xác suất không nhắc.",
    ),
    check(
      "The sample reaches nine days, but a fitted probit outputs 0.04 at 20 days. Is that enough to rely on it?",
      "Mẫu chỉ đến chín ngày, nhưng probit dự đoán 0,04 tại 20 ngày. Có thể dựa vào số này chưa?",
      "No. The bounded link returns a probability-like value mathematically. Check support and validate for such long waits before relying on it.",
      "Chưa. Hàm liên kết có giới hạn nên về toán học vẫn trả giá trị dạng xác suất. Cần xem phạm vi dữ liệu và kiểm chứng ở thời gian chờ dài như vậy trước khi sử dụng.",
    ),
  ],
  reviewLinks: [
    [
      "Hanck et al. §11.5: binary-response exercises",
      open + "11.5-exercises-11.html",
    ],
  ],
  practiceSource: p(
    "Choose exercises that compare LPM, logit, and probit predictions using the same inputs. The companion examples use different data; the lab above requires only base R and its embedded synthetic grid.",
    "Chọn các bài so xác suất dự đoán của mô hình tuyến tính, logit và probit tại cùng đầu vào. Sách bổ trợ dùng dữ liệu khác; bài thực hành trên chỉ cần R cơ bản và bảng giả lập có sẵn trong tệp.",
  ),
};

export function binaryOutcomesRows() {
  const { texts, review } = lessonRows(binaryOutcomes);
  const lab = (lang: 0 | 1) =>
    [
      readingSection(
        p(
          "Use one sample and one probability scale",
          "Dùng chung mẫu và chung thang xác suất",
        ),
        lang
          ? "Mở [mã R chú thích tiếng Việt](/course-materials/practice/econometrics/binary-probability-vi.r) trong RStudio và chạy cả tệp. Dữ liệu có 300 hồ sơ giả lập, với số ngày chờ, có hoặc không có lời nhắc, và biến hoàn tất nhận 0 hoặc 1. Ba mô hình dùng đúng cùng các dòng. Cột chênh lệch là xác suất có nhắc trừ xác suất không nhắc, nhân 100 để ra điểm phần trăm."
          : "Open [the annotated R script](/course-materials/practice/econometrics/binary-probability.r) in RStudio and run the whole file. The synthetic dataset has 300 requests, with a wait in days, a reminder flag, and a 0–1 completion outcome. All three models use exactly the same rows. The gap is the reminder probability minus the no-reminder probability, times 100 for percentage points.",
        lang,
      ),
      independentPractice(
        [
          p(
            "Use the two printed profiles to compare the probability differences at waits of three and seven days. Then predict at a 15-day wait and identify the range warning and any impossible prediction. Do not interpret a bounded logit or probit prediction at 15 days as supported just because it is between zero and one.",
            "Dùng hai tổ hợp được in để so chênh lệch xác suất tại thời gian chờ ba ngày và bảy ngày. Sau đó dự đoán tại 15 ngày, xác định cảnh báo về phạm vi và dự đoán nào không thể là xác suất. Không coi kết quả logit hay probit ở 15 ngày là có căn cứ chỉ vì nó nằm giữa 0 và 1.",
          ),
          p(
            "At three days, the differences are about 14.67, 14.03, and 14.29 points for LPM, logit, and probit. At seven days, they are 14.67, 17.02 and 16.60 points. Run `compare_probabilities(fit, 15)`. The waiting time is outside both observed ranges and the LPM prediction for no reminder is about −0.093. The nonlinear predictions are bounded but still extrapolate. The table is fictional; none of these differences is independently verified as a reminder effect.",
            "Tại ba ngày, chênh lệch lần lượt khoảng 14,67; 14,03 và 14,29 điểm phần trăm với mô hình tuyến tính, logit và probit. Tại bảy ngày, các mức là 14,67; 17,02 và 16,60 điểm phần trăm. Chạy `compare_probabilities(fit, 15)`: mức chờ nằm ngoài phạm vi của cả hai nhóm và xác suất tuyến tính ở nhóm không nhắc khoảng −0,093. Hai mô hình phi tuyến cho số trong giới hạn nhưng vẫn ngoại suy. Dữ liệu là giả lập; không chênh lệch nào tự chứng minh tác động của lời nhắc.",
          ),
        ],
        lang,
      ),
    ].join("\n\n");
  return {
    introduction: {
      key: binaryOutcomes.introKey,
      type: "LESSON_INTRODUCTION" as const,
      title: "Binary outcomes: concepts and sequence",
      titleVi: "Biến kết quả nhị phân: nội dung và trình tự học",
      content: textbookMap(binaryOutcomes, 0),
      contentVi: textbookMap(binaryOutcomes, 1),
      estimatedMinutes: 5,
    },
    readings: texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    lab: {
      key: "binary-probability-r-lab",
      type: "LESSON_WORKSHOP" as const,
      title: "R lab: Compare linear, logit, and probit probabilities",
      titleVi: "Thực hành R: so xác suất tuyến tính, logit và probit",
      content: lab(0),
      contentVi: lab(1),
      estimatedMinutes: 24,
    },
    practice: { ...review, type: "LESSON_EXPLORATION" as const },
  };
}
