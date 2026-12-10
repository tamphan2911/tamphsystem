import { item, pairs, type ExamSection } from "./exam-design";

export const functionalExam = {
  "econometrics-forms": {
    cases: [
      item(
        "For log revenue regressed on price in levels, the slope is β, and price rises by exactly two units.|Hồi quy log doanh thu theo giá ở dạng mức cho hệ số β; giá tăng đúng hai đơn vị.",
        "The exact proportional change on the fitted multiplicative scale is exp(2β) − 1.|Mức thay đổi theo tỷ lệ chính xác trên thang nhân là exp(2β) − 1.",
        "Specify that this is a comparison of fitted log outcomes; do not present it as a raw arithmetic-mean forecast.|Nêu đây là phép so sánh dự báo trên thang log; không gọi đó là dự báo trung bình số học trên thang gốc.",
        "The exact proportional change is 2β for any β.|Mức thay đổi theo tỷ lệ chính xác luôn là 2β với mọi β.",
        "Add 2β directly to revenue stated in VND.|Cộng 2β trực tiếp vào doanh thu tính bằng đồng.",
      ),
      item(
        "Demand in units is regressed on log price. A buyer faces a one-off price increase of 10%.|Hồi quy lượng cầu theo log giá. Người mua gặp một đợt tăng giá đúng 10%.",
        "The fitted change is β times log(1.10), in units of demand.|Mức thay đổi dự báo bằng β nhân log(1,10), tính theo đơn vị của lượng cầu.",
        "State the rate as a ratio before taking its logarithm.|Đổi tỷ lệ tăng thành tỷ số giá mới trên giá cũ trước khi lấy log.",
        "The fitted change is 10β percentage points of demand.|Mức thay đổi dự báo bằng 10β điểm phần trăm của lượng cầu.",
        "Replace the log difference with log(10).|Thay chênh lệch log bằng log(10).",
      ),
      item(
        "In log output regressed on log capacity, the estimated coefficient is 0.7.|Hồi quy log sản lượng theo log công suất cho hệ số 0,7.",
        "The slope is an elasticity of the fitted relationship.|Hệ số góc là độ co giãn của quan hệ ước lượng.",
        "For a large capacity change, compute the exact ratio using the capacity ratio raised to 0.7.|Nếu công suất đổi nhiều, tính tỷ số chính xác bằng tỷ số công suất lũy thừa 0,7.",
        "One extra capacity unit always adds 0.7 units of output.|Thêm một đơn vị công suất luôn làm sản lượng tăng 0,7 đơn vị.",
        "Compare a 10-unit and 10-percent change as if they were identical.|Coi tăng 10 đơn vị và tăng 10% là như nhau.",
      ),
      item(
        "Region is a three-level factor with a reference category and an intercept. The analyst switches the reference region.|Vùng là biến phân loại ba mức, có nhóm tham chiếu và hệ số chặn. Nhà phân tích đổi vùng tham chiếu.",
        "Fitted values are unchanged if the specification and rows are unchanged.|Giá trị dự báo không đổi nếu giữ nguyên đặc tả và mẫu.",
        "Compare the same two regions using a fitted contrast after recoding.|Sau khi đổi cách mã hóa, dùng chênh lệch dự báo để so đúng cùng hai vùng.",
        "Changing the reference category always changes the predictions for that region.|Đổi nhóm tham chiếu luôn làm đổi dự báo của nhóm đó.",
        "Read old indicator labels as if they still referred to the same comparison.|Đọc tên biến giả cũ như thể phép so sánh vẫn giữ nguyên.",
      ),
      item(
        "A model contains hours, a weekend indicator, and hours multiplied by weekend.|Mô hình có số giờ, biến giả cuối tuần và tích của hai biến.",
        "The hours coefficient alone is the slope for weekdays if weekend = 0 there.|Nếu ngày thường có biến cuối tuần bằng 0, hệ số của số giờ riêng lẻ là độ dốc ngày thường.",
        "Add the interaction coefficient to the hours coefficient to obtain the weekend slope.|Cộng hệ số tương tác vào hệ số số giờ để tìm độ dốc cuối tuần.",
        "The interaction determines only the intercept of the weekday line.|Tương tác chỉ quyết định hệ số chặn của đường ngày thường.",
        "Apply the hours coefficient unchanged to both groups without testing the interaction.|Áp nguyên hệ số số giờ cho cả hai nhóm mà không xét tương tác.",
      ),
      item(
        "A fitted group difference is reported at x = 0, outside both groups' observed x range; the model includes group × x.|Báo cáo nêu chênh lệch nhóm tại x = 0, ngoài vùng quan sát của cả hai nhóm; mô hình có tương tác nhóm × x.",
        "The indicator by itself is a difference evaluated at an unsupported baseline.|Riêng hệ số biến giả chỉ là chênh lệch tại mốc không có dữ liệu hỗ trợ.",
        "Choose an x within the common observed range and report the fitted group difference there.|Chọn x trong vùng quan sát chung rồi báo chênh lệch dự báo tại đó.",
        "The group difference must be the same at all x values even with the interaction.|Chênh lệch nhóm phải giống nhau ở mọi x dù có tương tác.",
        "Report the zero-x estimate as a directly observed comparison.|Coi ước lượng tại x bằng 0 là phép so sánh đã quan sát trực tiếp.",
      ),
      item(
        "A report exponentiates fitted log delivery cost and labels it expected cost in VND.|Báo cáo lấy hàm mũ của log chi phí giao hàng dự báo rồi gọi kết quả là chi phí kỳ vọng tính bằng đồng.",
        "Exponentiating the fitted log mean generally does not recover the arithmetic conditional mean.|Lấy hàm mũ của trung bình có điều kiện trên thang log thường không cho trung bình số học có điều kiện trên thang gốc.",
        "Use a justified retransformation and evaluate predictions in VND if that mean is the target.|Nếu cần trung bình trên thang gốc, dùng cách chuyển ngược có căn cứ và kiểm tra dự báo theo đơn vị đồng.",
        "Exponentiation always commutes with averaging.|Lấy hàm mũ trước hay sau khi lấy trung bình luôn cho cùng kết quả.",
        "Add the sample variance in VND directly to the log predictor.|Cộng phương sai mẫu tính theo đơn vị tiền trực tiếp vào giá trị dự báo log.",
      ),
      item(
        "One outcome category contains genuine zeros, but an analyst proposes log(y) for every row.|Một nhóm kết quả có giá trị 0 thực, nhưng nhà phân tích muốn lấy log(y) cho mọi dòng.",
        "The proposed transform is not defined for those zeros.|Phép biến đổi này không xác định tại các giá trị 0.",
        "Decide whether to model zero occurrence separately or use a suitable other specification, with the target made explicit.|Nêu rõ mục tiêu rồi quyết định mô hình riêng khả năng xuất hiện số 0 hoặc chọn đặc tả khác phù hợp.",
        "All zeros are data errors simply because the transformation fails.|Mọi số 0 đều là lỗi dữ liệu vì không lấy log được.",
        "Drop the zeros silently and still claim coverage of the original population.|Âm thầm bỏ các giá trị 0 nhưng vẫn tuyên bố mô tả toàn bộ tổng thể cũ.",
      ),
      item(
        "Over the observed range, a quadratic model implies a changing marginal effect of experience.|Trong khoảng đã quan sát, mô hình bậc hai cho tác động cận biên của kinh nghiệm thay đổi.",
        "The linear term alone is not the marginal effect at all experience levels.|Riêng hệ số bậc nhất không phải tác động cận biên ở mọi mức kinh nghiệm.",
        "Evaluate the fitted derivative or a finite fitted change at specified experience levels.|Tính đạo hàm hoặc chênh lệch dự báo hữu hạn tại các mức kinh nghiệm cụ thể.",
        "The quadratic coefficient is itself the constant slope everywhere.|Hệ số bậc hai chính là độ dốc cố định ở mọi nơi.",
        "State a turning point without checking whether it is in the observed range.|Nêu điểm đổi chiều mà không xét điểm đó có nằm trong khoảng quan sát không.",
      ),
      item(
        "An intercept model includes one separate indicator for each of four mutually exclusive and exhaustive categories.|Mô hình có hệ số chặn và một biến giả cho từng nhóm trong bốn nhóm không trùng nhau và bao phủ toàn bộ mẫu.",
        "The four indicators sum to the intercept column, creating exact collinearity.|Bốn cột biến giả cộng lại bằng cột hệ số chặn, gây đa cộng tuyến hoàn hảo.",
        "Choose a reference category or use an explicitly equivalent no-intercept coding.|Chọn nhóm tham chiếu hoặc dùng cách mã hóa tương đương không hệ số chặn.",
        "Exact collinearity disappears whenever every category has observations.|Đa cộng tuyến hoàn hảo biến mất chỉ cần mỗi nhóm đều có quan sát.",
        "Resolve the redundancy by recoding the outcome only.|Chỉ đổi cách mã hóa biến kết quả để xử lý cột dư thừa.",
      ),
    ],
    match: pairs([
      [
        "Both the positive outcome and positive predictor are logged.|Biến kết quả và biến giải thích đều dương và được lấy log.",
        "The slope is an elasticity.|Hệ số là độ co giãn.",
      ],
      [
        "Only the positive outcome is logged.|Chỉ biến kết quả dương được lấy log.",
        "A finite predictor change scales the fitted outcome by an exponential factor.|Thay đổi hữu hạn của biến giải thích làm giá trị dự báo trên thang gốc nhân với một hệ số mũ.",
      ],
      [
        "Only the positive predictor is logged.|Chỉ biến giải thích dương được lấy log.",
        "A price ratio can translate into a change in outcome units.|Tỷ số của biến giải thích có thể quy thành mức thay đổi theo đơn vị của kết quả.",
      ],
      [
        "An intercept model drops one of several category indicators.|Mô hình có hệ số chặn bỏ một trong các biến giả nhóm.",
        "The omitted category is the reference.|Nhóm bị bỏ là nhóm tham chiếu.",
      ],
      [
        "The fitted equation adds a group indicator multiplied by a continuous variable.|Phương trình ước lượng cộng tích giữa biến giả nhóm và biến liên tục.",
        "The continuous slope is allowed to differ by group.|Độ dốc theo biến liên tục có thể khác nhau giữa các nhóm.",
      ],
      [
        "An intercept and squared predictor term accompany the linear term.|Ngoài hệ số chặn và số hạng bậc nhất, mô hình có số hạng bình phương.",
        "The marginal effect can depend on the predictor level.|Tác động cận biên có thể phụ thuộc giá trị của biến giải thích.",
      ],
    ]),
    diagnose: pairs([
      [
        "Some log outcomes are infinite because sales were zero.|Một số log doanh thu vô hạn do doanh thu bằng 0.",
        "Check the domain and retain a clearly defined treatment for true zeros.|Kiểm tra miền xác định và nêu cách xử lý số 0 thực.",
      ],
      [
        "A large estimated log change is reported exactly as a percentage.|Mức thay đổi lớn trên thang log được báo nguyên giá trị như một tỷ lệ phần trăm chính xác.",
        "Compute the exact finite percentage change by exponentiating the change in log predictions.|Tính tỷ lệ phần trăm chính xác bằng hàm mũ của chênh lệch dự báo log.",
      ],
      [
        "The new reference group reverses a coefficient sign.|Đổi nhóm tham chiếu làm một hệ số đổi dấu.",
        "Compare the same ordered fitted contrast under both codings.|So cùng một chênh lệch dự báo, theo cùng chiều, dưới cả hai cách mã hóa.",
      ],
      [
        "Two separate group slopes are reported, but the interaction is omitted.|Báo cáo nêu hai độ dốc theo nhóm nhưng mô hình không có tương tác.",
        "Check whether the specified equation actually permits different slopes.|Kiểm tra phương trình có thực sự cho phép độ dốc khác nhau không.",
      ],
      [
        "The level prediction is intended as an arithmetic mean, not a typical fitted log outcome.|Dự báo ở thang gốc cần là trung bình số học, không phải mức điển hình từ dự báo log.",
        "Assess the retransformation using outcome-scale validation.|Đánh giá cách chuyển ngược bằng kiểm tra trên thang kết quả gốc.",
      ],
      [
        "An indicator's raw comparison is based at an implausible x = 0.|So sánh trực tiếp qua hệ số biến giả dựa trên x = 0 không hợp lý.",
        "Move the comparison to a stated value that both groups support.|Chuyển phép so sánh sang một giá trị được dữ liệu của cả hai nhóm hỗ trợ.",
      ],
    ]),
  },
} satisfies Record<string, ExamSection>;
