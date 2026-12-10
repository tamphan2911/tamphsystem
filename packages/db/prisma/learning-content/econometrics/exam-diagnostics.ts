import { item, pairs, type ExamSection } from "./exam-design";

export const diagnosticsExam = {
  "econometrics-diagnostics": {
    cases: [
      item(
        "Independent shop records show a fan-shaped residual plot with no obvious curvature.|Các bản ghi cửa hàng độc lập cho đồ thị phần dư loe rộng và không thấy dạng cong rõ.",
        "The pattern suggests nonconstant variance; it does not by itself identify a biased slope.|Dạng loe gợi ý phương sai thay đổi nhưng không tự chứng minh hệ số bị chệch.",
        "Compare conventional and heteroskedasticity-robust standard errors on the same fitted model.|So sai số chuẩn thường với sai số chuẩn vững trước phương sai thay đổi trên cùng mô hình.",
        "A fan shape proves the conditional relationship must be quadratic.|Dạng loe chứng minh quan hệ có điều kiện chắc chắn là bậc hai.",
        "Drop every high-prediction row before checking its data quality.|Bỏ mọi dòng có giá trị dự báo cao trước khi kiểm tra chất lượng dữ liệu.",
      ),
      item(
        "After switching from conventional to HC1 inference, an analyst's R coefficient table shows exactly the same estimates.|Sau khi chuyển từ suy diễn thông thường sang HC1, bảng hệ số trong R vẫn có đúng các ước lượng cũ.",
        "HC1 changes estimated uncertainty, not the OLS fit.|HC1 đổi cách ước tính độ bất định, không đổi kết quả khớp OLS.",
        "Compare standard errors or intervals rather than expecting changes in coefficients.|So sai số chuẩn hoặc khoảng tin cậy, không chờ hệ số đổi.",
        "The lack of a coefficient change means HC1 was not applied.|Hệ số không đổi chứng tỏ chưa áp dụng HC1.",
        "Refit with a different outcome and call the change the HC1 effect.|Ước lượng lại với biến kết quả khác rồi gọi chênh lệch là tác động của HC1.",
      ),
      item(
        "Ramsey RESET rejects the fitted model on a dataset with independent rows. The report claims the missing term must be x².|RESET bác bỏ đặc tả hồi quy trên dữ liệu có các dòng độc lập. Báo cáo khẳng định chắc chắn còn thiếu x².",
        "Rejection is evidence against the tested specification, not an identification of the missing variable or term.|Bác bỏ là bằng chứng chống lại đặc tả đã kiểm tra, không xác định biến hay số hạng nào bị thiếu.",
        "Use theory, residual evidence and comparable fits to investigate plausible alternative forms.|Dựa vào lý thuyết, phần dư và các hồi quy có thể so sánh để xem xét những dạng hàm khác.",
        "RESET uniquely identifies x² as the missing term.|RESET xác định duy nhất x² là số hạng bị thiếu.",
        "Ignore units and economic mechanisms because the test has already identified the correct model.|Bỏ qua đơn vị và cơ chế kinh tế vì kiểm định đã chỉ ra mô hình đúng.",
      ),
      item(
        "RESET does not reject, but lending officers selected applicants using unrecorded repayment information.|RESET không bác bỏ, nhưng nhân viên tín dụng chọn hồ sơ dựa vào thông tin trả nợ không có trong dữ liệu.",
        "Non-rejection does not establish exogeneity or remove concerns about selection.|Không bác bỏ không xác nhận tính ngoại sinh hay loại bỏ lo ngại về chọn mẫu.",
        "Investigate the selection process before treating the fitted slope as causal.|Tìm hiểu quy trình chọn hồ sơ trước khi coi hệ số là tác động nhân quả.",
        "A non-rejected RESET test proves the selection process did not matter.|RESET không bác bỏ chứng minh việc chọn hồ sơ không ảnh hưởng.",
        "Treat a larger p-value as stronger evidence of random assignment.|Coi p-value lớn hơn là bằng chứng mạnh hơn của phân nhóm ngẫu nhiên.",
      ),
      item(
        "Residuals from a large independent sample are skewed. No information about selection of units or regressors is reported.|Phần dư của mẫu lớn gồm các quan sát độc lập bị lệch. Báo cáo không nêu cách chọn đối tượng hay biến giải thích.",
        "The shape alone does not show whether the disturbance has mean zero conditional on predictors.|Chỉ nhìn dạng phân phối không cho biết trung bình sai số có điều kiện theo biến giải thích có bằng 0 không.",
        "Separate distributional assumptions for inference from assumptions about the regression's conditional mean.|Tách giả định phân phối để suy diễn khỏi giả định về trung bình có điều kiện của hồi quy.",
        "Skewness alone proves the regressors are endogenous.|Chỉ cần phần dư bị lệch là chứng minh biến giải thích nội sinh.",
        "Use a normality test as the only evidence of causality.|Chỉ dùng kiểm định chuẩn để làm bằng chứng nhân quả.",
      ),
      item(
        "Multiple transactions come from each branch, and transactions at the same branch share local shocks.|Mỗi chi nhánh có nhiều giao dịch; giao dịch cùng chi nhánh chịu các cú sốc địa phương chung.",
        "Treating all transactions as independent can misstate uncertainty.|Coi mọi giao dịch là độc lập có thể làm sai ước tính độ bất định.",
        "Check the dependence structure and number of branches before choosing cluster-based inference.|Xem cấu trúc phụ thuộc và số chi nhánh trước khi chọn suy diễn theo cụm.",
        "HC1 automatically corrects arbitrary within-branch dependence.|HC1 tự xử lý mọi dạng phụ thuộc trong chi nhánh.",
        "Count transactions as independent clusters just because their IDs differ.|Đếm mỗi giao dịch là một cụm độc lập chỉ vì mã giao dịch khác nhau.",
      ),
      item(
        "Two predictors are nearly proportional, but the residual spread looks constant across fitted values.|Hai biến giải thích gần tỷ lệ thuận, nhưng độ phân tán phần dư có vẻ không đổi theo giá trị dự báo.",
        "Weak variation for separating slopes can exist without unequal conditional variance.|Thiếu biến thiên để tách hệ số có thể xảy ra dù phương sai có điều kiện không thay đổi.",
        "Check collinearity and coefficient precision separately from residual spread.|Kiểm tra đa cộng tuyến và độ chính xác của hệ số riêng với độ phân tán phần dư.",
        "Near-collinearity is another name for heteroskedasticity.|Gần đa cộng tuyến là tên khác của phương sai thay đổi.",
        "Choose a variance correction as the sole remedy for redundant predictors.|Chỉ đổi cách tính phương sai để xử lý các biến giải thích chồng lấn.",
      ),
      item(
        "A secondhand-price model has systematic residuals by vehicle age and forecasts cars from the same age range poorly.|Mô hình giá xe cũ có phần dư thay đổi có hệ thống theo tuổi xe, và dự báo kém với xe trong cùng khoảng tuổi.",
        "The pattern motivates rechecking the conditional mean as well as forecast performance.|Dấu hiệu này cho thấy cần xem lại dạng trung bình có điều kiện và chất lượng dự báo.",
        "Compare a justified alternative on the same training rows and score both models on the same held-out vehicles.|So một đặc tả khác có căn cứ trên cùng tập huấn luyện rồi đánh giá cả hai trên cùng nhóm xe giữ lại.",
        "Changing to robust standard errors alone changes the fitted predictions.|Chỉ đổi sang sai số chuẩn vững sẽ làm dự báo thay đổi.",
        "Choose the higher in-sample fit without looking at validation errors.|Chọn mô hình khớp trong mẫu tốt hơn mà không xem sai số kiểm tra.",
      ),
      item(
        "A new interaction lowers residual error on training data but has higher error on a fixed validation set.|Tương tác mới giảm sai số phần dư trên tập huấn luyện nhưng sai số lại cao hơn trên tập kiểm tra cố định.",
        "The added flexibility did not improve measured out-of-sample prediction.|Thêm độ linh hoạt không cải thiện chất lượng dự báo ngoài mẫu đã đo.",
        "State the prediction objective and compare errors on the same named validation set.|Nêu mục tiêu dự báo và so sai số trên đúng cùng tập kiểm tra đã xác định.",
        "Lower training error always establishes better generalization.|Sai số huấn luyện thấp hơn luôn chứng minh khả năng dự báo ngoài mẫu tốt hơn.",
        "Pick a different validation set for each model, based on which produces lower error.|Chọn tập kiểm tra khác cho từng mô hình theo tập nào cho sai số thấp hơn.",
      ),
      item(
        "A mistaken decimal separator created a single unusually expensive transaction in the file.|Dấu thập phân bị đọc sai khiến một giao dịch trong tệp có giá trị cao bất thường.",
        "This is a data validation problem, not evidence that expensive transactions should all be excluded.|Đây là lỗi kiểm tra dữ liệu, không có nghĩa nên loại mọi giao dịch có giá trị lớn.",
        "Correct the source parsing and document how the verified value affected the estimates.|Sửa cách đọc dữ liệu gốc và ghi rõ giá trị đã xác minh làm các ước lượng thay đổi thế nào.",
        "Any extreme residual should be removed without checking the source.|Mọi phần dư cực đoan đều nên bị loại mà không cần kiểm tra nguồn.",
        "Replace transactions above the mean with the median by default.|Mặc định thay mọi giao dịch trên trung bình bằng trung vị.",
      ),
    ],
    match: pairs([
      [
        "Residual variance grows with firm size.|Phương sai phần dư tăng theo quy mô doanh nghiệp.",
        "Unequal conditional variance|Phương sai có điều kiện không đồng nhất",
      ],
      [
        "A predicted-value expansion detects an omitted pattern in the tested mean specification.|Mở rộng đặc tả bằng các số hạng của giá trị dự báo phát hiện mẫu hình bị bỏ sót.",
        "RESET addresses specification, not causal identification.|RESET xét đặc tả, không xác định được quan hệ nhân quả.",
      ],
      [
        "Changes in hiring depend on a productivity shock not recorded by the researcher.|Thay đổi tuyển dụng phụ thuộc cú sốc năng suất không có trong dữ liệu.",
        "Potential violation of a conditional-mean assumption|Điều kiện trung bình sai số có thể bị vi phạm",
      ],
      [
        "The same fit is retained while variance is computed from squared residuals using a degrees-of-freedom adjustment.|Giữ nguyên kết quả khớp, tính lại phương sai từ bình phương phần dư với điều chỉnh bậc tự do.",
        "HC1 covariance estimate|Ước tính hiệp phương sai HC1",
      ],
      [
        "Almost all changes in one regressor are shared with a second.|Gần như mọi biến động của một biến giải thích cũng xuất hiện ở biến kia.",
        "Limited independent variation for separate slopes|Ít biến thiên riêng để tách hai hệ số",
      ],
      [
        "Transactions at one institution share a common shock.|Các giao dịch tại một tổ chức chịu cùng cú sốc.",
        "Dependence inside groups|Sự phụ thuộc trong nhóm",
      ],
    ]),
    diagnose: pairs([
      [
        "A ranking was based entirely on a narrow model interval.|Xếp hạng chỉ dựa trên khoảng tin cậy hẹp của mô hình.",
        "Verify the design and conditional-mean assumptions before making a causal claim.|Xem thiết kế và giả định về trung bình có điều kiện trước khi kết luận nhân quả.",
      ],
      [
        "The next report requires inference for repeated observations within each site.|Báo cáo sau cần suy diễn với quan sát lặp lại trong mỗi cơ sở.",
        "Check clustering and number of independent sites before choosing uncertainty estimates.|Kiểm tra cấu trúc cụm và số cơ sở độc lập trước khi chọn cách ước tính độ bất định.",
      ],
      [
        "The strongest departure is widening residual spread on independent observations.|Dấu hiệu rõ nhất là phần dư loe rộng giữa các quan sát độc lập.",
        "Check the effect of switching to heteroskedasticity-robust inference on that same fit.|Kiểm tra suy diễn đổi thế nào khi dùng cách vững trước phương sai thay đổi trên cùng hồi quy.",
      ],
      [
        "Fitted values miss an economic threshold suggested by theory.|Giá trị dự báo bỏ qua một ngưỡng có căn cứ kinh tế.",
        "Test a justified feature or functional form and reassess residuals.|Thử thêm biến hoặc dạng hàm có căn cứ rồi xem lại phần dư.",
      ],
      [
        "A fit adds a cost index nearly collinear with another variable.|Mô hình thêm chỉ số chi phí gần cộng tuyến với biến khác.",
        "Inspect residualized variation and precision before interpreting either slope separately.|Xem biến thiên riêng còn lại sau khi lấy phần dư và độ chính xác trước khi diễn giải từng hệ số.",
      ],
      [
        "A high-residual point appears after values change scale during import.|Một điểm có phần dư lớn xuất hiện sau khi dữ liệu đổi thang đo trong quá trình nhập.",
        "Verify raw records and parsing before deciding whether to retain the observation.|Kiểm tra bản ghi gốc và cách nhập trước khi quyết định giữ hay bỏ quan sát.",
      ],
    ]),
  },
} satisfies Record<string, ExamSection>;
