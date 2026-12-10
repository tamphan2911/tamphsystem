export const econometricsCapstoneId = "econometrics-branch-study-capstone";

export const econometricsCapstone = {
  id: econometricsCapstoneId,
  type: "PROJECT" as const,
  estimatedMinutes: 120,
  title: "Capstone: Audit a branch performance comparison",
  titleVi: "Bài tổng hợp: kiểm chứng phép so sánh kết quả giữa các chi nhánh",
  content: `## Decision and data

A fictional operations team wants to know whether training hours are associated with more completed requests and better service. Open [the data starter](/course-materials/practice/econometrics/branch-study.r) in RStudio and run the whole file. It creates branch_study in memory; no packages or downloads besides this file are needed.

Each row covers one branch in one year. The fields are branch_id, calendar year, mean opening hours per week (open_hours_week), annual training hours per staff member (training_hours_staff), average completed requests per week (completed_week), and a separate 0–1 indicator for meeting the service target that year (target_met). A missing training value means unknown, not zero.

## Use R to produce the evidence

1. Verify the branch-year key, coverage, missing values and binary labels. For model estimation, make a complete-case sample with 2019–2023 data and keep 2024 separate. Report included and excluded rows and why. Check that changing the input order does not change your results.
2. Use identical estimation rows to regress completed_week on training_hours_staff and open_hours_week with pooled OLS, and then with branch and year indicators. Report both training slopes in units. Explain differences without calling them causal. On another copy, remove B07's 2021 row, refit both models, and document what happened to the common sample and estimates.
3. Forecast average weekly completions in 2024 from the training-period pooled model using the observed predictors as supplied scenario inputs, not as evidence they were known at an earlier forecast date. Compare MAE with a baseline that predicts each branch's last observed completed_week before 2024. Keep the same scored branches. Explain why you cannot use the fitted coefficient for a 2024 year indicator from a model estimated only through 2023.
4. In 2019–2023, fit an LPM and a logit to target_met using the opening and training predictors on identical rows. Predict at 38 opening hours a week with 10 and with 15 training hours per staff member. Check the input range and report the two five-hour probability contrasts in percentage points, not log-odds. Say what information would be needed before using these as causal effects. Use observed predictor ranges to qualify the contrasts; do not silently cap or round predictions before subtraction.

## Submit

Submit two PDFs: a short analytical report and a separate reproducibility appendix. The appendix must show your complete R code as selectable text, with actual console or table output and the steps to run it. The report must identify the comparison, units, common sample, holdout result and limits. Do not include real records or secrets.

The instructor assesses data integrity, regression interpretation and sensitivity, forecast evaluation, probability comparison, and reproducibility and limits, with two points for each criterion.`,
  contentVi: `## Câu hỏi và dữ liệu

Một bộ phận vận hành giả lập muốn biết số giờ đào tạo có liên hệ với số hồ sơ hoàn tất và kết quả dịch vụ tốt hơn hay không. Mở [tệp tạo dữ liệu có chú thích tiếng Việt](/course-materials/practice/econometrics/branch-study-vi.r) trong RStudio rồi chạy cả tệp. Tệp tạo bảng branch_study trong bộ nhớ. Không cần cài gói hoặc tải thêm dữ liệu.

Mỗi dòng ghi một chi nhánh trong một năm. Các trường gồm mã chi nhánh (branch_id), năm lịch, số giờ mở cửa bình quân mỗi tuần (open_hours_week), số giờ đào tạo trong năm trên mỗi nhân viên (training_hours_staff), số hồ sơ hoàn tất bình quân mỗi tuần (completed_week), và chỉ báo 0–1 riêng cho việc đạt mục tiêu dịch vụ trong năm (target_met). Giá trị đào tạo bị thiếu là chưa biết, không phải bằng 0.

## Dùng R để tạo kết quả

1. Kiểm tra khóa chi nhánh–năm, phạm vi quan sát, giá trị thiếu và nhãn nhị phân. Lập mẫu đủ dữ liệu giai đoạn 2019–2023 để ước lượng, tách riêng năm 2024. Báo dòng nào được giữ, dòng nào bị loại và vì sao. Kiểm tra rằng đổi thứ tự dòng đầu vào không làm đổi kết quả.
2. Dùng đúng cùng các dòng để hồi quy completed_week theo training_hours_staff và open_hours_week. So OLS gộp với mô hình thêm chỉ báo chi nhánh và năm. Báo hệ số đào tạo kèm đơn vị và giải thích chênh lệch, không diễn giải nhân quả. Trong một bản sao khác, bỏ dòng B07 năm 2021 rồi ước lượng lại cả hai. Ghi tác động của thay đổi đó lên mẫu chung và các hệ số.
3. Dùng mô hình gộp ước lượng trước năm 2024 để dự báo số hồ sơ hoàn tất bình quân mỗi tuần trong năm 2024. Coi các biến giải thích năm 2024 là đầu vào kịch bản được cung cấp, không coi chúng là thông tin chắc chắn đã có từ trước. So MAE với cách dự báo bằng completed_week quan sát gần nhất trước năm 2024 của từng chi nhánh. Chấm cả hai trên cùng nhóm chi nhánh. Giải thích vì sao không dùng được hệ số chỉ báo năm 2024 từ mô hình chỉ ước lượng đến hết 2023.
4. Trên cùng các dòng 2019–2023, ước lượng mô hình xác suất tuyến tính và logit cho target_met theo số giờ mở cửa và đào tạo. Dự đoán khi mở cửa 38 giờ/tuần, lần lượt với 10 và 15 giờ đào tạo mỗi nhân viên. Kiểm tra phạm vi đầu vào, rồi báo chênh lệch xác suất khi tăng năm giờ theo điểm phần trăm, không phải log odds. Nêu cần thêm bằng chứng gì nếu muốn đọc chênh lệch thành tác động nhân quả. Không cắt hay làm tròn xác suất trước khi lấy hiệu.

## Nộp bài

Nộp hai tệp PDF: báo cáo phân tích ngắn và phụ lục tái lập riêng. Trong phụ lục, đưa toàn bộ mã R dưới dạng văn bản có thể chọn, kèm kết quả chạy thực tế và các bước thực hiện. Báo cáo phải nêu phép so sánh, đơn vị đo, mẫu chung, kết quả trên dữ liệu để riêng và giới hạn. Không kèm hồ sơ thật hoặc thông tin bí mật.

Giảng viên chấm năm mục: chất lượng dữ liệu, diễn giải hồi quy và độ nhạy, đánh giá dự báo, so sánh xác suất, và khả năng tái lập cùng các giới hạn. Mỗi mục hai điểm.`,
};
