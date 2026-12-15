# Commerce Analytics and Experimentation / Phân tích dữ liệu và thử nghiệm trong thương mại điện tử

Draft for author review. Use Jupyter Notebook as the primary environment and link the existing Introduction to Python setup lessons. Main text: Diez, Çetinkaya-Rundel and Barr, [OpenIntro Statistics, 4th ed.](https://www.openintro.org/book/os/), §2.2 for conditional proportions, §1.4 before experimental assignment, §§6.1–6.2 for inference. Use the section number when publisher pagination varies.

Author review files: [English starter](notebooks/checkout-experiment-starter-en.ipynb), [English solution](notebooks/checkout-experiment-solution-en.ipynb), [bản bài tập tiếng Việt](notebooks/checkout-experiment-starter-vi.ipynb), [bản lời giải tiếng Việt](notebooks/checkout-experiment-solution-vi.ipynb).

## Opening Lesson (EN): Count people before testing the checkout

The **grain** of a dataset is what one row represents. If a record is a page event, it is not a person, an order or a conversion. Counting purchase events instead of people can count retry messages, legitimate repeat orders, or both. Decide the unit of analysis before transforming data. For a checkout experiment, record assignment once per eligible user. Define the outcome as at least one purchase inside a fixed follow-up window. Multiple purchase events from that user still produce one binary outcome. Do not aggregate events before checking an experiment assignment is unique and all outcome events map to at most one assigned user.

| Layer | Key | Output used next |
| --- | --- | --- |
| Assignment table | One row per `user_id` | Eligible denominator and group |
| Event stream | Many rows per `user_id` | Purchase flags; retries are checked |
| User-level outcome | One row per assigned user | 0/1 observation within the window |
| Experiment summary | One row per treatment arm | Count, rate, absolute lift and uncertainty |

Use a left join or an equivalent lookup anchored on assignment. An inner join only on purchasers drops users who did not convert and can force conversion to 100%. The intention-to-treat contrast in the example compares groups as assigned even if a visitor never saw the revised page; restricting the analysis to those who loaded it can introduce selection bias. Estimate the absolute difference in percentage points and report the two denominators. For an approximate confidence interval for independent proportions, use an unpooled standard error and check that each group has enough conversions and nonconversions. Small or very imbalanced arms call for a different method. A positive difference does not by itself prove the change is safe to roll out: examine uncertainty, refund effects, latency, and the minimum practically useful effect.

**Worked example.** 100 buyers convert out of 500 assigned to control; 125 out of 500 convert in treatment. The rates are 20% and 25%, respectively. Absolute change is 5 percentage points; relative change is 25%. They are not interchangeable. The approximate 95% interval for the absolute difference is about −0.2 to +10.2 points. The result is compatible with no improvement, so it does not meet a release requirement for clear positive lift. This is a fictional set of counts, not a real platform experiment.

**Notebook task.** In the provided Jupyter exercise, build a user-level purchase flag by joining assignment to observed purchases. Do not take the length of the event list as the numerator. Run the assertions, report treatment minus control in points, and explain what changes if the purchase event occurs after the window. Keep `user_id` and ISO-style synthetic dates unchanged across English and Vietnamese.

<details><summary>Expected interpretation after running the notebook</summary>

The fixture has 100 eligible users in each arm. A duplicate control event does not add a purchaser, and an out-of-window treatment event does not count. The exercise should produce 20/100 and 27/100, a difference of 7 percentage points. The interval still crosses zero; it is not evidence sufficient for an unconditional rollout. With an outcome after closing, do not silently extend only one arm's window. Change the protocol for both arms in a separately identified sensitivity analysis.

</details>

## Bài Mở Đầu (VI): Đếm đúng người trước khi thử thay đổi bước đặt hàng

**Đơn vị của một dòng dữ liệu** là thứ dòng đó đại diện. Một dòng ghi sự kiện trên trang không phải một người, một đơn hay một lượt chuyển đổi. Đếm sự kiện mua thay cho khách mua có thể tính cả sự kiện gửi lại hoặc đơn mua tiếp theo của cùng người. Chọn đơn vị phân tích trước khi xử lý. Với thử nghiệm đặt hàng, mỗi người đủ điều kiện chỉ được phân một lần. Kết quả được định nghĩa là có ít nhất một lượt mua trong thời gian theo dõi cố định. Nhiều sự kiện mua của một người vẫn cho một giá trị có/không. Đừng gộp dữ liệu trước khi bảo đảm phân nhóm là duy nhất và mỗi sự kiện chỉ khớp với tối đa một người đã phân.

| Lớp dữ liệu | Khóa | Kết quả đầu ra |
| --- | --- | --- |
| Bảng phân nhóm | Một dòng mỗi `user_id` | Mẫu số người đủ điều kiện và nhóm |
| Nhật ký sự kiện | Nhiều dòng mỗi `user_id` | Dấu hiệu mua, có kiểm tra gửi lại |
| Kết quả từng người | Một dòng mỗi người đã phân | Giá trị 0/1 trong kỳ |
| Tổng hợp thử nghiệm | Một dòng mỗi nhóm | Số người, tỷ lệ, chênh lệch và độ bất định |

Lấy bảng phân nhóm làm gốc, ghép trái hoặc dùng cơ chế tra cứu tương đương. Ghép trong chỉ với người mua sẽ loại người chưa mua và có thể làm tỷ lệ thành 100%. Cách phân tích theo nhóm được chỉ định so mọi người theo nhóm ban đầu, kể cả người chưa nhìn thấy giao diện sửa. Chỉ lấy người đã tải trang có thể làm lệch kết quả. Cần ghi chênh lệch tuyệt đối theo điểm phần trăm và hai mẫu số. Muốn lập khoảng tin cậy xấp xỉ cho hai tỷ lệ độc lập, dùng sai số chuẩn không gộp tỷ lệ và kiểm tra mỗi nhóm có đủ ca mua và không mua. Mẫu quá nhỏ hoặc chênh lệch lớn cần phương pháp khác. Chênh lệch dương chưa đủ để triển khai: còn phải xét độ bất định, tỷ lệ hoàn, tốc độ và mức cải thiện tối thiểu đáng để áp dụng.

**Ví dụ.** Nhóm đối chứng có 100/500 người mua, nhóm thử có 125/500. Hai tỷ lệ là 20% và 25%. Chênh lệch tuyệt đối 5 điểm phần trăm; thay đổi tương đối 25%. Không được dùng thay nhau. Khoảng tin cậy xấp xỉ 95% cho chênh lệch tuyệt đối từ khoảng −0,2 đến +10,2 điểm. Kết quả vẫn có thể phù hợp với không cải thiện, chưa đạt tiêu chí triển khai cần mức tăng dương rõ. Đây là số giả định, không phải thử nghiệm của sàn thật.

**Bài notebook.** Trong notebook Jupyter, nối bảng phân nhóm với sự kiện mua để tạo cờ mua theo người. Không lấy độ dài danh sách sự kiện làm tử số. Chạy các kiểm tra, ghi chênh lệch nhóm thử trừ nhóm đối chứng theo điểm phần trăm và giải thích nếu sự kiện mua xảy ra sau mốc. Hai bản ngôn ngữ dùng cùng `user_id` và ngày giả lập dạng ISO.

<details><summary>Kết quả để đối chiếu sau khi chạy</summary>

Mỗi nhóm có 100 người đủ điều kiện. Sự kiện trùng của nhóm đối chứng không làm tăng số khách; sự kiện ngoài kỳ của nhóm thử không được tính. Bài cho 20/100 và 27/100, chênh 7 điểm phần trăm. Khoảng tin cậy vẫn chứa 0; chưa đủ cơ sở triển khai không điều kiện. Không tự kéo dài kỳ cho riêng một nhóm; nếu cần, đổi giống nhau cho cả hai trong một phân tích độ nhạy ghi rõ là riêng biệt.

</details>
