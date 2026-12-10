import { examUnit } from "./exam-material";

export const foundationExamMaterial = {
  "data-and-study-design": examUnit(
    [
      [
        "A wholesale register lists line items, but the target is the fraction of invoices returned unpaid.|Sổ bán buôn ghi từng dòng hàng, nhưng cần biết tỷ lệ hóa đơn bị trả lại vì chưa thanh toán.",
        "Count each invoice once using its ID.|Dùng mã để mỗi hóa đơn chỉ được tính một lần.",
      ],
      [
        "A seller's yearly survey invites only users who accepted app notifications.|Khảo sát năm của người bán chỉ mời người đã đồng ý nhận thông báo trên ứng dụng.",
        "The frame excludes part of the customer population.|Khung chọn mẫu bỏ sót một phần tổng thể khách hàng.",
      ],
      [
        "From a complete registry, a poll randomly selects people separately within each of four residence zones.|Từ danh sách đầy đủ, cuộc thăm dò chọn ngẫu nhiên riêng trong mỗi vùng cư trú.",
        "This is stratified random sampling by residence zone.|Đây là lấy mẫu ngẫu nhiên phân tầng theo vùng cư trú.",
      ],
      [
        "An auditor randomly chooses warehouses and inspects every pallet in the chosen warehouses.|Kiểm tra viên chọn ngẫu nhiên một số kho và kiểm mọi pa-lét trong các kho được chọn.",
        "The warehouses are clusters sampled as groups.|Các kho là những cụm được chọn theo nhóm.",
      ],
      [
        "Drivers choose their own routes. One route has shorter average times but also fewer large shipments.|Tài xế tự chọn tuyến. Một tuyến có thời gian trung bình thấp hơn nhưng ít chuyến chở lô lớn hơn.",
        "Shipment size could confound the route and time relationship.|Kích cỡ lô hàng có thể gây nhiễu mối liên hệ giữa tuyến và thời gian.",
      ],
      [
        "Each selected class receives one activity by a random draw, not one draw per student.|Mỗi lớp được phân một hoạt động bằng rút thăm, không rút riêng cho từng học viên.",
        "Class is the unit of random assignment.|Lớp là đơn vị được phân công ngẫu nhiên.",
      ],
      [
        "An intake form records priority as low, medium or high.|Phiếu tiếp nhận ghi mức ưu tiên là thấp, vừa hoặc cao.",
        "Priority is an ordered categorical variable.|Mức ưu tiên là biến phân loại có thứ tự.",
      ],
      [
        "Asset codes such as 014 and 020 identify equipment but encode no rank or quantity.|Các mã như 014 và 020 dùng để nhận diện thiết bị, không biểu thị thứ hạng hay số lượng.",
        "Treat the code as a nominal identifier rather than a measurement.|Coi mã là nhãn định danh, không phải số đo.",
      ],
      [
        "Dropped calls have no recorded completion time; another record shows an immediate transfer at zero seconds.|Cuộc gọi bị ngắt không có thời gian hoàn tất; bản ghi khác ghi chuyển máy ngay ở giây 0.",
        "Missing completion time and an observed zero are not interchangeable.|Thời gian hoàn tất bị thiếu khác với số 0 đã quan sát.",
      ],
      [
        "A random sample receives a paper survey. Most selected units return it, but several refuse and their outcomes are unknown.|Một mẫu ngẫu nhiên được gửi phiếu giấy. Phần lớn gửi lại nhưng một số từ chối và chưa biết kết quả của họ.",
        "Check for nonresponse rather than assume the responses preserve the original sample's representation.|Kiểm tra ảnh hưởng của không phản hồi, đừng mặc định nhóm trả lời còn đại diện như mẫu ban đầu.",
      ],
    ],
    [
      [
        "The complete set of stores whose annual returns are in scope.|Toàn bộ cửa hàng có dữ liệu hàng trả trong năm thuộc phạm vi.",
        "Target population|Tổng thể đích",
      ],
      [
        "The register from which addresses can actually be drawn.|Danh sách địa chỉ thực sự dùng để chọn mẫu.",
        "Sampling frame|Khung chọn mẫu",
      ],
      [
        "One parcel whose weight and destination form a row.|Một kiện có khối lượng và điểm đến tạo thành một dòng.",
        "Observational unit|Đơn vị quan sát",
      ],
      [
        "The selected addresses actually invited to participate.|Các địa chỉ được chọn và thực sự được mời tham gia.",
        "Sample|Mẫu",
      ],
      [
        "The response box measures time using whole minutes.|Ô trả lời ghi thời gian bằng số phút nguyên.",
        "Quantitative variable|Biến định lượng",
      ],
      [
        "A technician draws lots to select an operating condition for each test bench.|Kỹ thuật viên rút thăm để phân điều kiện vận hành cho mỗi bàn thử.",
        "Random assignment|Phân công ngẫu nhiên",
      ],
    ],
    [
      [
        "A voluntary warehouse survey is advertised as representing all workers.|Một khảo sát tự nguyện trong kho được quảng bá là đại diện cho toàn bộ nhân viên.",
        "Use a probability sample from an employee frame for a population claim.|Dùng mẫu xác suất từ danh sách nhân viên để suy rộng ra tổng thể.",
      ],
      [
        "A billing analysis counts one household twice because it has two accounts.|Phân tích hóa đơn đếm một hộ hai lần vì có hai tài khoản.",
        "Use a household identifier to combine qualifying account records.|Dùng mã hộ để gộp các tài khoản đủ điều kiện.",
      ],
      [
        "A survey summarizes district-level rates as evidence about what individual voters did.|Khảo sát dùng tỷ lệ cấp quận làm bằng chứng về hành vi của từng cử tri.",
        "Collect individual data before making a claim at the person level.|Thu dữ liệu cá nhân trước khi kết luận ở cấp cá nhân.",
      ],
      [
        "Customers who chose a faster service are said to have saved time because of that choice.|Có nhận định rằng khách chọn dịch vụ nhanh đã tiết kiệm thời gian chính nhờ lựa chọn đó.",
        "Check baseline differences or use an appropriate randomized comparison before claiming cause.|Kiểm tra khác biệt ban đầu hoặc dùng so sánh ngẫu nhiên phù hợp trước khi kết luận nhân quả.",
      ],
      [
        "A blank date after a missing follow-up is treated as the original appointment date.|Ô ngày trống do thiếu lần theo dõi bị coi là ngày hẹn ban đầu.",
        "Preserve the unknown follow-up rather than fabricate a measurement.|Giữ trạng thái chưa biết thay vì điền một số đo không có thật.",
      ],
      [
        "Only phone users are eligible for the advertised register, but the target includes users without phones.|Danh sách dùng để lấy mẫu chỉ cho người có điện thoại, nhưng tổng thể đích gồm cả người không có điện thoại.",
        "Add a frame that covers the omitted group and account for overlap.|Thêm khung chọn mẫu cho nhóm bị bỏ sót rồi xử lý phần trùng giữa hai khung.",
      ],
    ],
  ),
  "summarizing-data": examUnit(
    [
      [
        "One power outage lasted much longer than the rest. The analyst wants a typical duration resistant to the longest outage.|Một lần mất điện kéo dài hơn hẳn các lần khác. Cần thời lượng điển hình ít bị lần dài nhất kéo lệch.",
        "Report the median duration, alongside a separate description of the tail.|Báo trung vị thời lượng và mô tả riêng phần đuôi.",
      ],
      [
        "Two density panels show dwell time. One has a long sparse tail to the right of its main peak.|Hai hình mật độ cho thời gian lưu. Một hình thưa nhưng kéo dài sang phải so với đỉnh chính.",
        "The second feature describes right skew in that panel.|Dạng kéo dài này cho thấy phân phối ở hình đó lệch phải.",
      ],
      [
        "A graph is needed for nightly temperatures measured on an ordered numerical scale across observations.|Cần biểu đồ cho các nhiệt độ ban đêm đo trên thang định lượng có thứ tự.",
        "A histogram can show their distribution over adjacent numeric intervals.|Biểu đồ tần số có thể cho thấy phân phối qua các khoảng số liền nhau.",
      ],
      [
        "A report compares counts across five named product categories.|Báo cáo so số đếm giữa năm nhóm sản phẩm có tên riêng.",
        "Use separated bars with one bar per product category.|Dùng các cột rời, mỗi cột cho một nhóm sản phẩm.",
      ],
      [
        "A branch has twice the number of requests but the same share marked complex.|Chi nhánh có số yêu cầu gấp đôi nhưng tỷ lệ đánh dấu phức tạp vẫn bằng nhau.",
        "Within-branch percentages and raw volumes answer different questions.|Tỷ lệ trong chi nhánh và số lượng thô trả lời hai câu hỏi khác nhau.",
      ],
      [
        "Values were entered in hours, then entirely converted into minutes using multiplication by 60.|Dữ liệu được ghi bằng giờ rồi đổi toàn bộ ra phút bằng cách nhân 60.",
        "The standard deviation in minutes is 60 times the standard deviation in hours.|Độ lệch chuẩn theo phút bằng 60 lần độ lệch chuẩn theo giờ.",
      ],
      [
        "A box plot uses the common 1.5 IQR convention and has one point past the upper whisker.|Biểu đồ hộp dùng quy ước 1,5 lần IQR và có một điểm ngoài râu trên.",
        "Flag the point for investigation rather than assume an error.|Đánh dấu để kiểm tra thay vì mặc định là lỗi.",
      ],
      [
        "A graph needs to show weekly hours and pay measured for each person.|Cần biểu diễn số giờ làm mỗi tuần và tiền công được đo trên cùng từng người.",
        "Use one point per person with the two measurements as coordinates.|Vẽ một điểm cho mỗi người, dùng hai số đo làm tọa độ.",
      ],
      [
        "One wait-time dataset has all values equal, while the other has both short and long waits.|Một bộ thời gian chờ có mọi giá trị bằng nhau; bộ kia có cả thời gian ngắn lẫn dài.",
        "The first dataset has zero standard deviation.|Bộ thứ nhất có độ lệch chuẩn bằng 0.",
      ],
      [
        "A simulation redistributes test labels many times under a no-effect rule and recalculates a difference each time.|Mô phỏng phân lại nhãn thử nghiệm nhiều lần theo quy tắc không có tác động và tính lại chênh lệch mỗi lần.",
        "The simulated distribution gives a reference for comparing the observed difference under the null.|Phân phối mô phỏng làm căn cứ đối chiếu chênh lệch quan sát khi giả định H₀ đúng.",
      ],
    ],
    [
      [
        "The arithmetic total divided by the number of measured values.|Tổng số đo chia số giá trị đã đo.",
        "Mean|Trung bình",
      ],
      [
        "The 75th percentile minus the 25th percentile.|Phân vị thứ 75 trừ phân vị thứ 25.",
        "Interquartile range|Khoảng tứ phân vị",
      ],
      [
        "A unitless share within the records having a stated group label.|Tỷ trọng không có đơn vị, chỉ tính trong nhóm bản ghi có nhãn đã nêu.",
        "Conditional proportion|Tỷ lệ có điều kiện",
      ],
      [
        "The number of records in each of several equal-width continuous bins.|Số bản ghi trong từng khoảng liên tục cùng độ rộng.",
        "Histogram frequency|Tần số trong biểu đồ tần số",
      ],
      [
        "A graph with a point for each matched pair of numeric observations.|Đồ thị có một điểm cho mỗi cặp số đo tương ứng.",
        "Scatterplot|Biểu đồ phân tán",
      ],
      [
        "Variation around an average reported in the original measurement unit.|Độ phân tán quanh trung bình, báo theo đơn vị đo ban đầu.",
        "Standard deviation|Độ lệch chuẩn",
      ],
    ],
    [
      [
        "The two sample histograms use different bin boundaries and are compared bar by bar.|Hai biểu đồ tần số dùng ranh giới khác nhau nhưng được so theo từng cột.",
        "Align the bin boundaries and the vertical scale before comparing shapes.|Đồng nhất ranh giới khoảng và thang dọc trước khi so hình dạng.",
      ],
      [
        "A branch's tally is divided by the combined sample when the question asks for the risk within that branch.|Số đếm ở một chi nhánh được chia cho cả mẫu dù câu hỏi xét rủi ro riêng tại chi nhánh đó.",
        "Change the denominator to all eligible units in that branch.|Đổi mẫu số thành mọi đơn vị đủ điều kiện của chi nhánh đó.",
      ],
      [
        "A scatterplot combines day and night operations, making a single trend that neither shift shows alone.|Biểu đồ phân tán gộp ca ngày và ca đêm, tạo xu hướng chung không thấy ở riêng từng ca.",
        "Show the shift labels or panels and compare the within-shift trends.|Ghi nhãn hoặc tách hình theo ca rồi so xu hướng trong ca.",
      ],
      [
        "One questionable value raises the arithmetic average substantially, although the center of the bulk has not moved.|Một giá trị đáng kiểm tra kéo trung bình lên nhiều, dù phần lớn giá trị vẫn tập trung ở chỗ cũ.",
        "Compare a resistant center and investigate the extreme using the original records.|So thêm một đại lượng trung tâm ít nhạy với ngoại lai và đối chiếu giá trị cực đoan với bản ghi gốc.",
      ],
      [
        "A duration variance is printed in minutes rather than squared minutes.|Phương sai thời lượng được ghi bằng phút thay cho phút bình phương.",
        "Use squared units for variance or report its square root in minutes.|Dùng đơn vị bình phương cho phương sai hoặc báo căn bậc hai theo phút.",
      ],
      [
        "A table of counts in unequal-width numeric intervals is plotted with heights taken directly from the counts.|Bảng số đếm ở các khoảng có độ rộng khác nhau được vẽ với chiều cao lấy trực tiếp từ số đếm.",
        "Make bar area represent frequency by using density heights, or choose equal-width bins.|Dùng chiều cao mật độ để diện tích cột biểu thị tần số, hoặc chọn khoảng bằng nhau.",
      ],
    ],
  ),
} as const;
