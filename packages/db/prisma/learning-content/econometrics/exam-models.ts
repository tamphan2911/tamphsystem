import { item, pairs, type ExamSection } from "./exam-design";

export const modelExams = {
  "econometrics-multiple": {
    cases: [
      item(
        "Fuel use is regressed on distance and payload; the distance coefficient is 0.08 liters per km.|Hồi quy lượng nhiên liệu theo quãng đường và tải trọng cho hệ số quãng đường 0,08 lít/km.",
        "At a fixed payload, another kilometer raises fitted fuel use by 0.08 liters.|Giữ tải trọng không đổi, thêm 1 km làm lượng nhiên liệu dự báo tăng 0,08 lít.",
        "Report the unit and what is held fixed.|Ghi đơn vị và yếu tố đang giữ cố định.",
        "The coefficient measures the difference between trips with heavier and lighter payloads.|Hệ số cho biết chênh lệch giữa chuyến chở nặng và chuyến chở nhẹ.",
        "Drop payload from the description of the partial slope.|Không nhắc đến tải trọng khi diễn giải hệ số riêng phần.",
      ),
      item(
        "The no-control model uses 200 rows. Adding floor area drops 28 rows with missing area and changes the rent slope.|Mô hình không có biến kiểm soát dùng 200 dòng. Thêm diện tích sàn làm mất 28 dòng thiếu diện tích và hệ số tiền thuê thay đổi.",
        "The comparison combines a sample change and a specification change.|Phép so sánh thay đổi cả mẫu lẫn đặc tả mô hình.",
        "Refit the simpler model on the same 172 rows.|Ước lượng lại mô hình đơn giản trên cùng 172 dòng.",
        "All of the shift is caused by controlling for floor area.|Toàn bộ chênh lệch do đưa diện tích vào mô hình.",
        "Compare the two coefficients without checking which rows entered the models.|So hai hệ số mà không kiểm tra các dòng được dùng.",
      ),
      item(
        "Bigger warehouses tend to have newer equipment. Size and newer equipment both raise throughput at otherwise similar sites.|Kho lớn thường có thiết bị mới hơn. Quy mô và thiết bị mới đều làm công suất xử lý tăng khi các yếu tố khác tương đương.",
        "With these signs, omitting equipment can push the simple size slope upward.|Với các hướng tác động trên, bỏ thiết bị có thể làm hệ số quy mô trong hồi quy đơn lệch lên.",
        "State both signs before explaining the direction of the omitted-variable bias.|Nêu cả hai hướng tác động trước khi giải thích chiều chệch do bỏ sót biến.",
        "A positive association between size and equipment implies downward bias here.|Tương quan dương giữa quy mô và thiết bị cho thấy hệ số sẽ chệch xuống trong trường hợp này.",
        "Infer the direction only from the variance of warehouse size.|Suy chiều chệch chỉ từ phương sai quy mô kho.",
      ),
      item(
        "Downtown leases tend to be smaller. Floor area has a positive partial relationship with rent in this model.|Mặt bằng ở trung tâm thường nhỏ hơn. Trong mô hình này, diện tích có quan hệ riêng phần dương với tiền thuê.",
        "A rent regression omitting area may understate the downtown premium compared with the model that includes it.|Hồi quy tiền thuê bỏ qua diện tích có thể ước tính chênh lệch giá thuê ở trung tâm thấp hơn mô hình có diện tích.",
        "Compare downtown and other leases at a common area where both groups have data.|So mặt bằng trung tâm và khu khác tại mức diện tích có dữ liệu cho cả hai nhóm.",
        "Omitting area must overstate the premium because the area coefficient is positive.|Bỏ diện tích nhất định làm chênh lệch giá thuê bị thổi phồng vì hệ số diện tích dương.",
        "Compare only the biggest city lease with the smallest suburban lease.|Chỉ so mặt bằng trung tâm lớn nhất với mặt bằng ngoại ô nhỏ nhất.",
      ),
      item(
        "A model includes capacity measured in liters and the same capacity in milliliters along with an intercept.|Mô hình có cả dung tích tính bằng lít và cùng dung tích tính bằng mililít, cùng hệ số chặn.",
        "The two columns cannot have separately identified slopes.|Không thể xác định riêng hệ số của hai cột.",
        "Keep one unit and check the rank of the revised design.|Giữ một đơn vị và kiểm tra hạng của ma trận biến giải thích sau khi sửa.",
        "Changing units creates a second independent measure of capacity.|Đổi đơn vị tạo ra thước đo dung tích độc lập thứ hai.",
        "Collect additional identical conversions to identify both slopes.|Thu thêm quan sát quy đổi y hệt để xác định cả hai hệ số.",
      ),
      item(
        "Two cost indexes nearly coincide but not exactly. Both slope intervals become wide after adding them together.|Hai chỉ số chi phí gần trùng nhưng không hoàn toàn. Khoảng tin cậy của cả hai hệ số rộng ra khi đưa vào cùng mô hình.",
        "There may be little independent variation to separate the two slopes.|Có thể có quá ít biến thiên riêng để tách hai hệ số.",
        "Check the variation remaining after predicting one index from the other regressors.|Kiểm tra mức biến thiên còn lại sau khi hồi quy một chỉ số theo các biến giải thích khác.",
        "Wide intervals establish perfect collinearity.|Khoảng tin cậy rộng chứng minh đa cộng tuyến hoàn hảo.",
        "Exclude all coefficient uncertainty because both indexes move together.|Bỏ qua bất định của hệ số vì hai chỉ số biến động cùng chiều.",
      ),
      item(
        "A weather column is added to an OLS model on exactly the same observed rows. Ordinary R² rises; adjusted R² falls.|Thêm cột thời tiết vào hồi quy OLS trên đúng cùng các dòng. R² thường tăng nhưng R² hiệu chỉnh giảm.",
        "The extra in-sample fit did not outweigh the adjustment for another regressor.|Phần độ khớp tăng thêm không đủ bù mức điều chỉnh do thêm biến giải thích.",
        "Use common validation data if prediction is the goal.|Nếu mục tiêu là dự báo, hãy dùng cùng một tập kiểm tra.",
        "Rising ordinary R² proves the weather column improves future prediction.|R² thường tăng chứng minh cột thời tiết giúp dự báo tương lai tốt hơn.",
        "Select the model solely by the number of predictors.|Chọn mô hình chỉ dựa vào số lượng biến giải thích.",
      ),
      item(
        "To examine the association of training hours with sales after controls, analysts residualize both variables on region and tenure.|Để xem mối liên hệ giữa giờ đào tạo và doanh số sau khi kiểm soát vùng và thâm niên, nhà phân tích lấy phần dư của cả hai biến theo vùng và thâm niên.",
        "On the same rows, regressing these residuals gives the training coefficient from full OLS.|Trên cùng các dòng, hồi quy hai phần dư cho hệ số đào tạo như hồi quy OLS đầy đủ.",
        "Use the same controls and complete rows in both residual regressions.|Dùng đúng các biến kiểm soát và các dòng đầy đủ như nhau để tính hai phần dư.",
        "Regressing the sales residual on raw hours must give the same coefficient.|Hồi quy phần dư doanh số theo số giờ chưa lấy phần dư nhất định cho cùng hệ số.",
        "Skip checking whether the samples agree.|Không cần kiểm tra hai mẫu có trùng nhau hay không.",
      ),
      item(
        "A model includes both yearly price changes and an average price change calculated using future years.|Mô hình dùng cả biến động giá từng năm và mức biến động bình quân được tính từ các năm tương lai.",
        "This predictor is not available for a forecast made at the earlier date.|Biến đó chưa có tại thời điểm cần dự báo.",
        "Recompute predictors from information known when each forecast would be made.|Tính lại biến giải thích chỉ từ dữ liệu đã biết lúc ra từng dự báo.",
        "A statistically significant coefficient makes future data usable at forecast time.|Hệ số có ý nghĩa thống kê khiến dữ liệu tương lai dùng được lúc dự báo.",
        "Choose the forecasting inputs solely by maximizing training R².|Chọn biến dự báo chỉ để tối đa hóa R² trên tập huấn luyện.",
      ),
      item(
        "The hourly-pay slope differs between two reported models. One model includes occupation; the other does not.|Hệ số lương theo giờ khác nhau giữa hai mô hình được báo cáo. Một mô hình kiểm soát nghề nghiệp, mô hình kia không.",
        "Their partial comparisons differ, so the coefficient change need not be an error.|Hai mô hình so sánh trong điều kiện khác nhau, nên hệ số đổi chưa chắc do lỗi.",
        "Describe the comparison in each model before using either result in an argument.|Nêu phép so sánh của từng mô hình trước khi dùng kết quả để lập luận.",
        "One estimate must be a computational error.|Một trong hai hệ số nhất định bị tính sai.",
        "Average both slopes without first deciding what question should be answered.|Lấy trung bình hai hệ số trước khi xác định câu hỏi cần trả lời.",
      ),
    ],
    match: pairs([
      [
        "Price differs while product size is held fixed|Giá khác nhau trong khi giữ nguyên kích thước sản phẩm",
        "Partial comparison|So sánh riêng phần",
      ],
      [
        "Two regressions use every identical product row|Hai hồi quy dùng đúng cùng các dòng sản phẩm",
        "Common-sample comparison|So sánh trên cùng mẫu",
      ],
      [
        "Two columns are constant multiples of one another|Một cột luôn bằng một bội số cố định của cột kia",
        "Exact collinearity|Đa cộng tuyến hoàn hảo",
      ],
      [
        "Remaining wood use after prediction by volume and shape|Mức dùng gỗ còn lại sau khi dự báo theo thể tích và hình dạng",
        "Residualized regressor|Phần dư của biến giải thích",
      ],
      [
        "Better ordinary fit is offset by a penalty for an additional variable|Độ khớp thường tăng nhưng có điều chỉnh do thêm biến",
        "Adjusted R² comparison|So sánh R² hiệu chỉnh",
      ],
      [
        "A simple slope absorbs an excluded determinant correlated with x|Hệ số hồi quy đơn phản ánh cả yếu tố bị bỏ sót có tương quan với x",
        "Omitted-variable bias mechanism|Cơ chế chệch do bỏ sót biến",
      ],
    ]),
    diagnose: pairs([
      [
        "Rows with missing education disappear only after adding education.|Các dòng thiếu học vấn chỉ biến mất khi thêm biến học vấn.",
        "Refit the simpler specification on the restricted sample.|Ước lượng lại mô hình đơn giản trên mẫu thu hẹp.",
      ],
      [
        "Distance in meters and its conversion to kilometers are entered together.|Đưa cả khoảng cách tính bằng mét và khoảng cách đã đổi sang kilômét.",
        "Remove the redundant unit conversion before interpreting slopes.|Bỏ cột quy đổi dư thừa trước khi diễn giải hệ số.",
      ],
      [
        "More urban firms are larger, and size is a plausible determinant of sales.|Doanh nghiệp thành thị có xu hướng lớn hơn, và quy mô có thể ảnh hưởng doanh thu.",
        "Check both links before assigning a direction to omitted-size bias.|Kiểm tra cả hai mối liên hệ trước khi xác định hướng chệch do bỏ quy mô.",
      ],
      [
        "Ordinary R² improves but test error has never been examined.|R² thường tăng nhưng chưa xem sai số trên tập kiểm tra.",
        "Compare predictions on identical held-out rows.|So dự báo trên đúng cùng các dòng được giữ lại.",
      ],
      [
        "Reported coefficient units are missing.|Báo cáo không ghi đơn vị của hệ số.",
        "Recover predictor and outcome scales before explaining the slope.|Xác định thang đo của biến giải thích và kết quả trước khi diễn giải hệ số.",
      ],
      [
        "Available inputs include an approval date after the prediction deadline.|Biến đầu vào có ngày duyệt xuất hiện sau hạn dự báo.",
        "Restrict features to those known by the forecast date.|Chỉ giữ biến đã biết tại thời điểm cần dự báo.",
      ],
    ]),
  },
} satisfies Record<string, ExamSection>;
